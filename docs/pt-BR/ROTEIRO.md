# Roteiro

[English](../ROADMAP.md)

Esta sequência é provisória e não estabelece prazos de lançamento.

1. Validar o mapa experimental v0.0.1 no Firefox e na Intel HD Graphics 4000 do ambiente de destino.
2. Investigar registros reais de estações hidrológicas e fontes candidatas de superfícies dos rios perto de Santarém no QGIS. Conferir licença, escala e período antes da adoção.
3. Adicionar superfícies verificadas e limites oficiais em camadas separadas.
4. Expandir a cobertura pela bacia do Tapajós e validar a conectividade da rede hidrográfica. Avaliar Rust para construção e percurso do grafo quando houver tarefa concreta.
5. Desenvolver Seguir o Rio da confluência do Juruena e do Teles Pires até a foz em Santarém. Avaliar posteriormente relevo, visualização de fluxo e outras observações ambientais.

## Recorte geográfico

A área inicial de estudo abrange Santarém, os rios Tapajós, Amazonas e Arapiuns, Alter do Chão, Belterra, Mojuí dos Campos e ilhas, praias, lagos e comunidades próximas. A cobertura e a escala dependem dos dados disponíveis e verificados.

## Investigações de longo prazo

- Superfícies da água em diferentes escalas e períodos sazonais.
- Bacias conectadas, afluentes, confluências, limites, relevo e visualização da direção do fluxo.
- Estações hidrológicas, níveis, vazões, séries temporais, cheias e secas.
- Precipitação, imagens de satélite, queimadas, fumaça e qualidade do ar.
- Globo interativo, acesso parcial sem conexão e possível aplicação para computador.

GeoJSON, QGIS e Mapshaper são candidatos à preparação geoespacial. PMTiles, Three.js, GLSL, WebAssembly, Tauri, SQLite e Python poderão ser avaliados apenas quando houver necessidade concreta. Fluxo simulado não equivale a vazão medida.

Não há garantia de funcionalidades ou dados futuros. Consulte as [fontes de dados](FONTES_DE_DADOS.md) e a [arquitetura](ARQUITETURA.md).
