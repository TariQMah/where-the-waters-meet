# Contribuindo

[English](../../CONTRIBUTING.md)

Contribuições serão bem-vindas quando o repositório estiver publicamente acessível, mediante revisão do responsável.

## Propor uma alteração

Abra uma issue antes de realizar alterações substanciais. Para erros, inclua passos de reprodução, comportamento esperado e observado, navegador e sistema operacional. Para conjuntos de dados, descreva a cobertura geográfica e as limitações. Remova informações sensíveis de registros e capturas de tela. Comunique vulnerabilidades em particular conforme a [política de segurança](SEGURANCA.md).

## Desenvolvimento

Siga o [README](README.md) utilizando Node.js 24 LTS e npm. Execute:

```sh
npm ci
npm run typecheck
npm test
npm run build
```

Colaboradores externos devem fazer um fork quando disponível, criar uma branch dedicada e enviar um pull request com sua própria identidade Git. Descreva as alterações, os testes realizados e as limitações restantes.

Utilize inglês no código e nas mensagens de commit. Mantenha a interface e a documentação do usuário em inglês e português brasileiro. Siga as orientações de escrita do [AGENTS.md](../../AGENTS.md).

## Dados e licenciamento

Registre procedência, licença, resolução, escala, período de referência e limitações dos conjuntos de dados nas [fontes de dados](FONTES_DE_DADOS.md). Registre atribuições obrigatórias nos [créditos de terceiros](CREDITOS_DE_TERCEIROS.md). Não substitua medições ausentes por zero nem apresente simulações como observações.

Contribua com código autoral sob a [GPL-3.0-only](../../LICENSE). Envie somente materiais que tenha direito de compartilhar, preserve avisos aplicáveis e informe assistência relevante de IA. Os termos adicionais de atribuição permanecem pendentes de aprovação.

Siga o [código de conduta](CODIGO_DE_CONDUTA.md).
