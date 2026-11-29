# Contribuindo

[English](../../CONTRIBUTING.md)

Contribuições são bem-vindas, mediante revisão do responsável.

## Propor uma alteração

Abra uma issue antes de realizar alterações substanciais. Para erros, inclua passos de reprodução, comportamento esperado e observado, navegador e sistema operacional. Para conjuntos de dados, descreva a cobertura geográfica e as limitações. Remova informações sensíveis de registros e capturas de tela. Comunique vulnerabilidades em particular conforme a [política de segurança](SEGURANCA.md).

## Desenvolvimento

Siga o [guia de primeiros passos](PRIMEIROS_PASSOS.md) utilizando Node.js 24 LTS e npm. Testes em outras distribuições Linux são bem-vindos; registre o ambiente real em vez de presumir compatibilidade. Execute:

```sh
npm ci
npm run typecheck
npm test
npm run build
```

Colaboradores externos devem fazer um fork, criar uma branch dedicada e enviar um pull request com sua própria identidade Git. Descreva as alterações, os testes realizados e as limitações restantes.

Utilize inglês no código e nas mensagens de commit. Mantenha a interface e a documentação do usuário em inglês e português brasileiro. Siga as orientações de escrita do [AGENTS.md](../../AGENTS.md).

Nunca versione credenciais nem inclua segredos em variáveis do cliente Vite, como `VITE_*`. Esses valores são incorporados ao código público do navegador. Utilize valores fictícios em exemplos e mantenha futuras chaves confidenciais de APIs em um ambiente de servidor. Confira as alterações preparadas para commit. Se um segredo vazar, revogue-o ou rotacione-o imediatamente e informe o responsável em particular.

## Dados e licenciamento

Registre procedência, licença, resolução, escala, período de referência e limitações dos conjuntos de dados nas [fontes de dados](FONTES_DE_DADOS.md). Registre atribuições obrigatórias nos [créditos de terceiros](CREDITOS_DE_TERCEIROS.md). Não substitua medições ausentes por zero nem apresente simulações como observações.

Contribua com código autoral sob a [GPL-3.0-only](../../LICENSE). Envie somente materiais que tenha direito de compartilhar, preserve avisos aplicáveis e informe assistência relevante de IA. Os termos adicionais de atribuição permanecem pendentes de aprovação.

Siga o [código de conduta](CODIGO_DE_CONDUTA.md).
