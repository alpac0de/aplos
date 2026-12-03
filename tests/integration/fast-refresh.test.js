import { afterEach, expect, test } from 'bun:test';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { Browser } from 'happy-dom';
import { loadFixture } from '../helpers/fixture.js';

const cli = path.resolve(import.meta.dirname, '../../bin/aplos');
let browser, fixture, server;

afterEach(async () => {
    await browser?.close();
    server?.kill();
    await fixture?.cleanup();
});

async function waitForValue(read, expected) {
    const deadline = Date.now() + 10_000;
    while (read() !== expected && Date.now() < deadline) await delay(25);
    expect(read()).toBe(expected);
}

test('editing a page with meta preserves its counter and updates the document title', async () => {
    fixture = await loadFixture('basic');
    const file = 'src/pages/index.jsx';
    const source = `
        import { useState } from 'react';
        export const meta = { title: 'Before' };
        export default function Counter() {
            const [count, setCount] = useState(0);
            return <button onClick={() => setCount(count + 1)}>Count {count}</button>;
        }
    `;
    await fixture.writeSource(file, source);
    server = spawn(process.execPath, [cli, 'server'], { cwd: fixture.root, stdio: ['ignore', 'pipe', 'inherit'] });
    let output = '';
    server.stdout.on('data', chunk => { output += chunk; });
    const address = () => output.match(/http:\/\/localhost:\d+\//)?.[0];
    await waitForValue(() => Boolean(address()), true);

    browser = new Browser({
        settings: {
            enableJavaScriptEvaluation: true,
            suppressInsecureJavaScriptEnvironmentWarning: true,
        },
    });
    const page = browser.newPage();
    // React records development timings through this optional console API.
    page.console.timeStamp = () => {};
    await page.goto(address());
    const document = page.mainFrame.window.document;
    const label = () => document.querySelector('button')?.textContent;
    await waitForValue(label, 'Count 0');
    document.querySelector('button').click();
    await waitForValue(label, 'Count 1');

    await fixture.writeSource(file, source.replace('Count {count}', 'Total {count}').replace("'Before'", "'After'"));
    await waitForValue(() => document.title, 'After');
    expect(label()).toBe('Total 1');
}, 60_000);
