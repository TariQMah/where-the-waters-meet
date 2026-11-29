# Contributing

[Português (Brasil)](docs/pt-BR/CONTRIBUINDO.md)

Contributions are welcome when the repository is publicly accessible, subject to review by the maintainer.

## Propose a change

Open an issue before making a substantial change. For bugs, include reproduction steps, expected and actual behavior, browser and operating system. For datasets, describe their geographic coverage and limitations. Remove sensitive information from logs and screenshots. Report vulnerabilities privately according to the [security policy](SECURITY.md).

## Development

Follow the [README](README.md) using Node.js 24 LTS and npm. Run:

```sh
npm ci
npm run typecheck
npm test
npm run build
```

External contributors should fork the repository when available, create a focused branch and submit a pull request using their own Git identity. Describe the changes, tests performed and remaining limitations.

Use English for code and commit messages. Maintain the interface and user documentation in English and Brazilian Portuguese. Follow the writing guidelines in [AGENTS.md](AGENTS.md).

## Data and licensing

Record dataset provenance, license, resolution, scale, reference period and limitations in [data sources](docs/DATA_SOURCES.md). Record required attribution in [third-party notices](docs/THIRD_PARTY_NOTICES.md). Do not substitute zero for missing measurements or present simulations as observations.

Contribute original code under [GPL-3.0-only](LICENSE). Submit only material you have the right to contribute, preserve applicable notices and disclose relevant AI assistance. Proposed additional attribution terms remain pending approval.

Follow the [code of conduct](CODE_OF_CONDUCT.md).
