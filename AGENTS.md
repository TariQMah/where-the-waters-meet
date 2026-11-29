# Project guidelines

Use English for source code, comments, tests and commit messages. Maintain the interface and all user documentation in English and Brazilian Portuguese. Keep Brazilian place names in their original form.

Write clear, factual prose. Preserve accents and punctuation. Avoid promotional claims, needless adjectives and repetitive introductions. Do not use emojis, en or em dashes, decorative rules or repeated hyphens as ornaments. Preserve grammatical hyphens, Markdown table delimiters, commands, technical identifiers, official license texts and mandatory third-party notices.

For automated commits made on behalf of the repository owner, before every commit, run `git var GIT_AUTHOR_IDENT` and `git var GIT_COMMITTER_IDENT`. Both must resolve to Kayo Willian with the address `135951118+kayo-willian@users.noreply.github.com`. Check for environment overrides, including `GIT_AUTHOR_NAME`, `GIT_AUTHOR_EMAIL`, `GIT_COMMITTER_NAME` and `GIT_COMMITTER_EMAIL`. Resolve discrepancies at their source and verify both identities again before committing.

Never commit real credentials, tokens, API keys or private datasets. Treat Vite client variables, including `VITE_*`, as public. Keep examples sanitized, inspect staged files for secrets and do not paste credentials into logs or issues. Do not enable automatic dependency version-update pull requests without the owner's explicit approval.
