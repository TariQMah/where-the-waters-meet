# Pérola — Onde as Águas se Encontram

O Pérola é um projeto independente de exploração geográfica, hidrológica e ambiental das águas amazônicas, com foco inicial no rio Tapajós. O nome vem de “Pérola do Tapajós”, como Santarém é conhecida. O subtítulo remete ao encontro do Tapajós com o Amazonas.

**Estado atual:** fundação documental. Ainda não há aplicação funcional. A água orientará a experiência de exploração. Cidades e limites administrativos servirão de referência para localizar rios, comunidades e estações ao longo de seus percursos.

## De Santarém à bacia do Tapajós

A investigação cartográfica começará em Santarém, Pará. O recorte poderá abranger os rios Tapajós, Amazonas e Arapiuns, o Encontro das Águas, Alter do Chão, Belterra, Mojuí dos Campos e os lagos, ilhas, praias e comunidades próximas. A delimitação dependerá da cobertura e da escala dos dados disponíveis.

A expansão acompanhará a bacia do Tapajós através das divisas estaduais. A funcionalidade futura **Seguir o Rio** terá o Tapajós como primeiro percurso, desde sua formação na confluência do Juruena com o Teles Pires até a foz no Amazonas, em Santarém. Para identificar origem, foz, trechos conectados, afluentes, confluências, direção do fluxo, distâncias, territórios atravessados e estações hidrológicas, será preciso validar as conexões da rede hidrográfica.

## Etapas previstas

A primeira versão planejada, `v0.0.1`, terá apenas uma base cartográfica interativa centrada em Santarém. Servirá para verificar navegação, aproximação, afastamento, rotação, compatibilidade gráfica, desempenho em Linux e viabilidade da tecnologia escolhida. Depois serão investigados os registros reais de uma estação hidrológica, as superfícies dos rios na região e os limites territoriais oficiais, considerando qualidade das geometrias, escala, resolução e período de referência.

A visão de longo prazo inclui:

- Mapa interativo em diferentes escalas, com superfícies dos rios, margens, praias, ilhas e representação do Encontro das Águas.
- Exploração de bacias e redes hidrográficas, com afluentes, confluências, limites municipais e estaduais oficiais, relevo tridimensional e animação da direção do fluxo.
- Estações hidrológicas, níveis e vazões, séries temporais e histórico de cheias e secas.
- Precipitação, imagens de satélite, queimadas, dispersão de fumaça e qualidade do ar.
- Globo terrestre interativo e avaliação de funcionamento parcial sem conexão e de uma aplicação para computador.

## Direção tecnológica

TypeScript é a linguagem prevista para a interface e a navegação. HTML e CSS cuidarão da estrutura, acessibilidade, responsividade e identidade visual. Vite é considerado para desenvolvimento e compilação. MapLibre GL JS é o principal candidato para exibir camadas, polígonos, linhas e relevo. Sua adoção dependerá de testes de compatibilidade e desempenho.

Rust é uma escolha de experimentação para construir e validar o grafo hidrográfico de **Seguir o Rio**. Cada trecho deverá ter suas conexões verificadas antes de compor percursos ou calcular distâncias ao longo do rio. GeoJSON é um formato candidato para os vetores. Mapshaper poderá simplificar limites compartilhados e QGIS auxiliará a inspeção e a comparação visual das geometrias. PMTiles, Three.js, GLSL, WebAssembly, Tauri, SQLite e Python poderão ser avaliados conforme necessidades concretas.

## Autoria, licença e citação

Concebido por Kayo Willian em Santarém, Pará, Brasil. Copyright © 2026 Kayo Willian. O código autoral será distribuído sob a GNU GPL versão 3 exclusivamente (`GPL-3.0-only`). Materiais de terceiros conservam suas próprias licenças. Consulte a [autoria](AUTORES.md), a [licença integral](LICENSE), os [avisos legais](AVISOS_LEGAIS.md) e a [proposta de termos adicionais, pendente de aprovação](TERMOS_ADICIONAIS.md).

Ao utilizar o Pérola em pesquisa, artigo, apresentação ou outro trabalho, cite Kayo Willian, o título do projeto e o repositório conforme os [metadados de citação](CITATION.cff). A documentação técnica e as futuras interfaces, issues e solicitações de integração terão o português brasileiro como idioma principal.

## Dados e responsabilidade

O projeto tem finalidade informativa e educacional. Para navegação fluvial, alertas e decisões de segurança, consulte os serviços oficiais competentes. Veja a [isenção de responsabilidade](ISENCAO_DE_RESPONSABILIDADE.md), as [fontes de dados em investigação](FONTES_DE_DADOS.md) e o [registro de créditos de terceiros](CREDITOS_DE_TERCEIROS.md). As [regras do Git](.gitignore) separam arquivos locais dos materiais destinados ao versionamento.
