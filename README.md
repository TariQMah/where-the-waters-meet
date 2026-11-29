# Pérola — Onde as Águas se Encontram

O Pérola é um projeto independente de exploração geográfica, hidrológica e ambiental das águas amazônicas, com foco inicial no rio Tapajós. O nome vem de “Pérola do Tapajós”, como Santarém é conhecida. O subtítulo remete ao encontro do Tapajós com o Amazonas.

**Estado atual:** primeira implementação experimental da futura `v0.0.1`, pronta para validação física. O mapa começa em Santarém e permite deslocar, aproximar, afastar e girar. A bússola orienta ao norte e o botão de retorno restaura a câmera inicial. A escala métrica, as coordenadas do centro e a atribuição acompanham a navegação.

## Executar no Ubuntu

Requisitos: Git com acesso ao repositório privado, Node.js 24 LTS, npm e Firefox com WebGL disponível. A instalação e a cartografia online precisam de internet.

```sh
git clone https://github.com/kayo-willian/onde-as-aguas-se-encontram.git
cd onde-as-aguas-se-encontram
npm ci
npm run dev
```

Abra o endereço local indicado pelo Vite (normalmente `http://localhost:5173`). Use `npm run verificar` para conferir os tipos, `npm test` para os testes, `npm run build` para gerar a pasta `dist/` e `npm run preview` para servir essa compilação localmente.

## Teste gráfico no Firefox

1. Consulte a seção **Gráficos** de `about:support` e anote a versão do Firefox, o protocolo de janela, a composição e os renderizadores WebGL informados. No Ubuntu de destino, confira se a sessão usa Wayland.
2. Abra o Pérola e confirme que Santarém, o Tapajós e o Amazonas aparecem. Abra **Diagnóstico gráfico**. Registre o contexto usado, o renderizador disponível e a resolução. O navegador pode ocultar o modelo da GPU.
3. Arraste o mapa, altere o zoom e gire arrastando com o botão direito. Pelo teclado, focalize o mapa e use as setas para mover, +/− para zoom e Shift com seta lateral para girar. Confira a escala e as coordenadas. Clique na bússola e depois em **Voltar à visão inicial**.
4. Com o diagnóstico aberto, arraste continuamente por alguns segundos e observe a última estimativa de quadros por segundo. Repita com a mesma área de janela e zoom. A amostra cobre quadros renderizados durante o movimento, em intervalos de pelo menos meio segundo. Anote travamentos, falhas de carregamento ou mensagens gráficas. Essas medidas ficam no navegador.
5. O MapLibre 5.24.1 tenta WebGL2 e depois WebGL1. O mapa usa um pixel de renderização por pixel CSS para limitar a carga gráfica em telas de alta densidade. O resultado depende do navegador, driver e GPU. A compatibilidade da Intel HD Graphics 4000 requer teste físico. Blocos cartográficos exigem conexão e podem falhar ou estar em cache.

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

Rust é uma escolha de experimentação para construir e validar o grafo hidrográfico de **Seguir o Rio**. Cada trecho deverá ter suas conexões verificadas antes de compor percursos ou calcular distâncias ao longo do rio. GeoJSON é um formato candidato para os vetores. Mapshaper poderá simplificar limites compartilhados e QGIS auxiliará a inspeção e a comparação visual das geometrias. PMTiles, Three.js, GLSL, WebAssembly, Tauri, SQLite e Python poderão ser avaliados conforme necessidades concretas.

## Autoria, licença e citação

Concebido por Kayo Willian em Santarém, Pará, Brasil. Copyright © 2026 Kayo Willian. O código autoral será distribuído sob a GNU GPL versão 3 exclusivamente (`GPL-3.0-only`). Materiais de terceiros conservam suas próprias licenças. Consulte a [autoria](AUTORES.md), a [licença integral](LICENSE), os [avisos legais](AVISOS_LEGAIS.md) e a [proposta de termos adicionais, pendente de aprovação](TERMOS_ADICIONAIS.md).

Ao utilizar o Pérola em pesquisa, artigo, apresentação ou outro trabalho, cite Kayo Willian, o título do projeto e o repositório conforme os [metadados de citação](CITATION.cff). A documentação técnica e as futuras interfaces, issues e solicitações de integração terão o português brasileiro como idioma principal.

## Dados e responsabilidade

O projeto tem finalidade informativa e educacional. Para navegação fluvial, alertas e decisões de segurança, consulte os serviços oficiais competentes. Veja a [isenção de responsabilidade](ISENCAO_DE_RESPONSABILIDADE.md), as [fontes de dados em investigação](FONTES_DE_DADOS.md) e o [registro de créditos de terceiros](CREDITOS_DE_TERCEIROS.md). As [regras do Git](.gitignore) separam arquivos locais dos materiais destinados ao versionamento.
