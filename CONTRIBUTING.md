# Contributing to Aplos

Thanks for your interest in improving Aplos. Bug reports, fixes and documentation improvements are all welcome.

## Reporting bugs and requesting features

Open an issue on [GitHub](https://github.com/alpac0de/aplos/issues). For a bug, include your Aplos version, your runtime (Node or Bun) version, and a minimal reproduction if possible.

Security issues must not be reported in public issues: see [SECURITY.md](SECURITY.md).

## Development setup

The project uses [Bun](https://bun.sh) as its package manager and test runner.

```bash
git clone https://github.com/alpac0de/aplos.git
cd aplos
bun install
```

To try your changes in an app, add pages under `src/pages/` at the repository root (this folder is git-ignored) and run:

```bash
bun run dev
```

## Before opening a pull request

Make sure the same checks as CI pass:

```bash
bun run lint
bun test
```

Add or update tests in `tests/` for any behaviour change, and update the [documentation](documentation/) when you change something users rely on.

## Pull requests

- Branch from `main` and keep each pull request focused on one change.
- Write commit messages, code and comments in English.
- Describe what the change does and, when it is not obvious from the diff, why.

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).
