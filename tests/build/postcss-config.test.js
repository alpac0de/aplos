import { describe, expect, it } from 'bun:test';
import { createRequire } from 'node:module';
import postcss from 'postcss';

const require = createRequire(import.meta.url);

describe('default PostCSS config', () => {
    it('loads every plugin and unwraps nested rules', async () => {
        const { plugins } = require('../../postcss.config.cjs');

        const { css } = await postcss(plugins).process(
            '.card { color: red; &:hover { color: blue } .title { color: green } }',
            { from: undefined },
        );

        expect(css).toContain('.card:hover');
        expect(css).toContain('.card .title');
        expect(css).not.toContain('&');
    });
});
