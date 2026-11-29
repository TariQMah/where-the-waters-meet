# Redação do projeto Onde as Águas se Encontram

[English](../../AGENTS.md)

Estas regras valem em todo o repositório. Aplique-as à documentação, à interface, às mensagens da aplicação, aos comentários, aos testes e às mensagens de commit.

Use inglês como idioma principal, inclusive nos commits. Mantenha a documentação para o usuário e a interface também em português brasileiro. Escreva com clareza nos dois idiomas. Preserve a acentuação e a pontuação. Descreva o que o leitor precisa saber ou fazer. Evite frases promocionais, exageros, adjetivos desnecessários e construções artificiais, como repetir a mesma introdução em vários parágrafos.

Não use emojis, travessões curtos ou longos, separadores horizontais decorativos nem sequências de traços como enfeite. Use parágrafos e títulos para organizar o texto.

Mantenha os hífens gramaticais, a sintaxe Markdown (inclusive os delimitadores de tabelas), os identificadores técnicos, os comandos e os símbolos necessários ao código. Preserve integralmente os textos oficiais de licenças, os avisos obrigatórios de terceiros e os materiais que exigem reprodução fiel.

## Identidade Git

Antes de cada commit, confira a identidade efetiva do autor com `git var GIT_AUTHOR_IDENT` e a do committer com `git var GIT_COMMITTER_IDENT`. Ambas devem indicar Kayo Willian e o e-mail `135951118+kayo-willian@users.noreply.github.com`.

Verifique se variáveis de ambiente, especialmente `GIT_AUTHOR_NAME`, `GIT_AUTHOR_EMAIL`, `GIT_COMMITTER_NAME` e `GIT_COMMITTER_EMAIL`, sobrescrevem a configuração local. Se houver divergência, corrija a origem e confira novamente as duas identidades antes de criar o commit.
