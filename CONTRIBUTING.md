# Contributing

[Português (Brasil)](docs/pt-BR/CONTRIBUINDO.md)

Contributions are welcome, subject to review by the maintainer.

## Propose a change

Open an issue before making a substantial change. For bugs, include reproduction steps, expected and actual behavior, browser and operating system. For datasets, describe their geographic coverage and limitations. Remove sensitive information from logs and screenshots. Report vulnerabilities privately according to the [security policy](SECURITY.md).

## Development

Follow the [getting started guide](docs/GETTING_STARTED.md) using Node.js 24 LTS and npm. Tests on Linux distributions other than Ubuntu are welcome; report the actual environment rather than assuming compatibility. Run:

```sh
npm ci
npm run typecheck
npm test
npm run build
```

External contributors should fork the repository, create a focused branch and submit a pull request using their own Git identity. Describe the changes, tests performed and remaining limitations.

Use English for code and commit messages. Maintain the interface and user documentation in English and Brazilian Portuguese. Follow the writing guidelines in [AGENTS.md](AGENTS.md).

Never commit credentials or include secret values in Vite client variables such as `VITE_*`. These values are bundled into public browser code. Use placeholders in examples and a server-side boundary if a future API requires a confidential key. Check staged changes before committing. If a secret is exposed, revoke or rotate it immediately and notify the maintainer privately.

## Data and licensing

Record dataset provenance, license, resolution, scale, reference period and limitations in [data sources](docs/DATA_SOURCES.md). Record required attribution in [third-party notices](docs/THIRD_PARTY_NOTICES.md). Do not substitute zero for missing measurements or present simulations as observations.

Contribute original code under [GPL-3.0-only](LICENSE). Submit only material you have the right to contribute, preserve applicable notices and disclose relevant AI assistance. Proposed additional attribution terms remain pending approval.

Follow the [code of conduct](CODE_OF_CONDUCT.md).
