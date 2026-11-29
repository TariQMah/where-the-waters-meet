# Onde as Águas se Encontram

![ Ilustração conceitual do encontro das águas](../assets/cover.png)

[![Bacia do Tapajós](https://img.shields.io/badge/Foco-Bacia%20do%20Tapaj%C3%B3s-126C70?style=flat-square)](https://github.com/kayo-willian/where-the-waters-meet/blob/main/docs/pt-BR/ROTEIRO.md) [![Origem](https://img.shields.io/badge/Origem-Santar%C3%A9m%2C%20Brasil-267758?style=flat-square)](https://github.com/kayo-willian/where-the-waters-meet/blob/main/docs/pt-BR/AUTORES.md) [![Experimental](https://img.shields.io/badge/Fase-Experimental-9A7136?style=flat-square)](https://github.com/kayo-willian/where-the-waters-meet/blob/main/docs/pt-BR/HISTORICO_DE_ALTERACOES.md) [![Idiomas](https://img.shields.io/badge/Idiomas-EN%20%7C%20PT--BR-526475?style=flat-square)](https://github.com/kayo-willian/where-the-waters-meet/blob/main/README.md)

[![GPL-3.0-only](https://img.shields.io/badge/License-GPL--3.0--only-236749?style=flat-square)](https://github.com/kayo-willian/where-the-waters-meet/blob/main/LICENSE) [![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://github.com/kayo-willian/where-the-waters-meet/blob/main/package.json) [![MapLibre GL JS](https://img.shields.io/badge/MapLibre%20GL%20JS-5.24-396CB2?style=flat-square)](https://github.com/kayo-willian/where-the-waters-meet/blob/main/package.json) [![WebGL](https://img.shields.io/badge/Rendering-WebGL-990000?style=flat-square&logo=webgl&logoColor=white)](https://github.com/kayo-willian/where-the-waters-meet/blob/main/docs/ARCHITECTURE.md) [![CI](https://img.shields.io/github/actions/workflow/status/kayo-willian/where-the-waters-meet/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/kayo-willian/where-the-waters-meet/actions/workflows/ci.yml)

[English](../../README.md)

Onde as Águas se Encontram é um projeto independente de exploração geográfica, hidrológica e ambiental das águas amazônicas, com foco inicial no rio Tapajós. O nome do projeto remete ao encontro do Tapajós com o Amazonas.

O mapa experimental da futura `v0.0.1` abre em Santarém. É possível percorrer a região, ajustar o zoom e girar o mapa. A bússola alinha o mapa ao norte. O botão **Voltar à visão inicial** retorna a Santarém. Durante a navegação, o mapa exibe a escala, as coordenadas do centro e os créditos cartográficos.

O seletor de idioma alterna entre inglês e português brasileiro e salva a preferência neste navegador. A troca reabre o mapa na visão inicial. Os nomes no mapa fazem parte dos blocos cartográficos.

## Executar no Ubuntu

Requisitos: Git, Node.js 24 LTS, npm e Firefox com WebGL disponível. A instalação e a cartografia online precisam de internet.

```sh
git clone https://github.com/kayo-willian/where-the-waters-meet.git
cd where-the-waters-meet
npm ci
npm run dev
```

Abra o endereço local indicado pelo Vite (normalmente `http://localhost:5173`). Use `npm run typecheck` para conferir os tipos, `npm test` para os testes, `npm run build` para gerar a pasta `dist/` e `npm run preview` para servir essa compilação localmente.

## Teste gráfico no Firefox

O proprietário confirmou que o mapa carregou no Firefox no Ubuntu. O desempenho e o uso de aceleração gráfica ainda não foram verificados.

1. Consulte a seção **Gráficos** de `about:support` e anote a versão do Firefox, o protocolo de janela, a composição e os renderizadores WebGL informados. No Ubuntu de destino, confira se a sessão usa Wayland.
2. Abra o projeto Onde as Águas se Encontram e confirme que Santarém, o Tapajós e o Amazonas aparecem. Abra **Diagnóstico gráfico**. Registre o contexto usado, o renderizador disponível e a resolução. O navegador pode ocultar o modelo da GPU.
3. Arraste para mover o mapa. Para girá-lo, mantenha o botão direito pressionado enquanto arrasta. Com o foco no mapa, use as setas para navegar, as teclas de mais e menos para ajustar o zoom e Shift com a seta esquerda ou direita para girar. Confira a escala e as coordenadas. Clique na bússola e depois em **Voltar à visão inicial**.
4. Com o diagnóstico aberto, arraste continuamente por alguns segundos e observe a última estimativa de quadros por segundo. Repita com a mesma área de janela e zoom. A amostra cobre quadros renderizados durante o movimento, em intervalos de pelo menos meio segundo. Anote travamentos, falhas de carregamento ou mensagens gráficas. Essas medidas ficam no navegador.

O MapLibre 5.24.1 tenta WebGL2 e depois WebGL1. O mapa usa um pixel de renderização por pixel CSS para limitar a carga gráfica em telas de alta densidade. O resultado depende do navegador, driver e GPU. Para identificar o renderizador em uso na Intel HD Graphics 4000, consulte o diagnóstico. O carregamento de blocos fora do cache depende da conexão.

## De Santarém à bacia do Tapajós

A investigação cartográfica começará em Santarém, Pará. O recorte poderá abranger os rios Tapajós, Amazonas e Arapiuns, o Encontro das Águas, Alter do Chão, Belterra, Mojuí dos Campos e os lagos, ilhas, praias e comunidades próximas. A delimitação dependerá da cobertura e da escala dos dados disponíveis.

A expansão acompanhará a bacia do Tapajós através das divisas estaduais. A funcionalidade futura **Seguir o Rio** terá o Tapajós como primeiro percurso, desde sua formação na confluência do Juruena com o Teles Pires até a foz no Amazonas, em Santarém. Para identificar origem, foz, trechos conectados, afluentes, confluências, direção do fluxo, distâncias, territórios atravessados e estações hidrológicas, será preciso validar as conexões da rede hidrográfica.

## Etapas previstas

Após a validação da primeira versão, serão investigados os registros reais de uma estação hidrológica, as superfícies dos rios e os limites territoriais oficiais, considerando qualidade das geometrias, escala, resolução e período de referência.

A visão de longo prazo inclui:

- Mapa interativo em diferentes escalas, com superfícies dos rios, margens, praias, ilhas e representação do Encontro das Águas.
- Exploração de bacias e redes hidrográficas, com afluentes, confluências, limites municipais e estaduais oficiais, relevo tridimensional e animação da direção do fluxo.
- Estações hidrológicas, níveis e vazões, séries temporais e histórico de cheias e secas.
- Precipitação, imagens de satélite, queimadas, dispersão de fumaça e qualidade do ar.
- Globo terrestre interativo e avaliação de funcionamento parcial sem conexão e de uma aplicação para computador.

## Direção tecnológica

A interface usa TypeScript, HTML e CSS. Vite fornece o ambiente local e compila a aplicação. MapLibre GL JS exibe a cartografia do OpenStreetMap. A avaliação de desempenho no computador de destino orientará a continuidade dessa escolha.

O projeto prevê testar Rust na construção e validação do grafo hidrográfico de **Seguir o Rio**. Cada trecho deverá ter suas conexões verificadas antes de compor percursos ou calcular distâncias ao longo do rio. GeoJSON é um formato candidato para os vetores. Mapshaper poderá simplificar limites compartilhados e QGIS auxiliará a inspeção e a comparação visual das geometrias. PMTiles, Three.js, GLSL, WebAssembly, Tauri, SQLite e Python poderão ser avaliados conforme necessidades concretas.

## Autoria, licença e citação

Kayo Willian criou o projeto Onde as Águas se Encontram em Santarém, Pará, Brasil. Copyright © 2026 Kayo Willian. O código autoral será distribuído sob a GNU GPL versão 3 exclusivamente (`GPL-3.0-only`). Materiais de terceiros conservam suas próprias licenças. Consulte a [autoria](AUTORES.md), a [licença integral](../../LICENSE), os [avisos legais](AVISOS_LEGAIS.md) e a [proposta de termos adicionais, pendente de aprovação](TERMOS_ADICIONAIS.md).

Ao utilizar o projeto Onde as Águas se Encontram em pesquisa, artigo, apresentação ou outro trabalho, cite Kayo Willian, o título do projeto e o repositório conforme os [metadados de citação](../../CITATION.cff). O inglês é o idioma principal. A documentação e a interface também estão disponíveis em português brasileiro.

## Dados e responsabilidade

O projeto tem finalidade informativa e educacional. Para navegação fluvial, alertas e decisões de segurança, consulte os serviços oficiais competentes. Veja a [isenção de responsabilidade](ISENCAO_DE_RESPONSABILIDADE.md), as [fontes de dados em investigação](FONTES_DE_DADOS.md) e o [registro de créditos de terceiros](CREDITOS_DE_TERCEIROS.md). As [regras do Git](../../.gitignore) separam arquivos locais dos materiais destinados ao versionamento.

## Contribuição e segurança

O repositório é público e aberto a contribuições. Consulte as [issues abertas](https://github.com/kayo-willian/where-the-waters-meet/issues) para tarefas delimitadas ou utilize as [discussões](https://github.com/kayo-willian/where-the-waters-meet/discussions) para dúvidas e ideias. O projeto permanece experimental, sem versão estável ou aplicação hospedada anunciada.

Consulte o [guia de contribuição](CONTRIBUINDO.md), o [código de conduta](CODIGO_DE_CONDUTA.md) e a [política de segurança](SEGURANCA.md).

A integração contínua verifica tipos, testes e compilação em pushes e pull requests. CodeQL e Dependency Review estão configurados para o repositório público. Atualizações de dependências são revisadas manualmente, sem abertura automática de PRs de versão. Nunca inclua credenciais em commits, capturas de tela, relatos ou configurações do lado do cliente. Consulte a [política de segurança](SEGURANCA.md) e a [privacidade](PRIVACIDADE.md).

Consulte também o [histórico de alterações](HISTORICO_DE_ALTERACOES.md), o [roteiro](ROTEIRO.md), a [arquitetura](ARQUITETURA.md) e as [informações de privacidade](PRIVACIDADE.md).

### Assistência de Inteligência Artificial

Onde as Águas se Encontram foi idealizado por Kayo Willian como um projeto independente dedicado à exploração geográfica, hidrológica e ambiental das águas amazônicas.

Embora a ideia original, a direção criativa e as decisões finais pertençam ao seu idealizador, uma parte substancial do planejamento, da implementação, da documentação, dos testes e das revisões técnicas tem sido realizada com assistência de inteligência artificial.

- ChatGPT Plus (GPT-6.2): planejamento do projeto, discussões arquiteturais, orientação e revisão técnica.
- OpenAI Codex (Astra GPT-6.2): implementação do software, testes, documentação e manutenção do repositório.
- Claude (Sonnet 5.5): análise técnica independente, revisão crítica e recomendações.

Essas ferramentas auxiliam o processo de desenvolvimento e não implicam vínculo institucional, patrocínio ou endosso.

O projeto teve como inspiração inicial [Where the Water Goes](https://github.com/thecrownjoel/where-the-water-goes), um projeto de código aberto licenciado sob a Apache 2.0.
