# Arquitetura

[English](../ARCHITECTURE.md)

A aplicação atual é um projeto TypeScript executado no navegador e compilado pelo Vite. Não possui servidor de aplicação próprio nem banco de dados.

| Componente | Responsabilidade |
| --- | --- |
| [index.html](../../index.html) | Interface e controles acessíveis |
| [main.ts](../../src/main.ts) | Inicialização, controles e tratamento de erros |
| [cartography.ts](../../src/cartography.ts) | Câmera inicial, estilo raster e formatação de coordenadas |
| [language.ts](../../src/language.ts) | Traduções e preferência local de idioma |
| [diagnostics.ts](../../src/diagnostics.ts) | Diagnóstico WebGL e estimativas de quadros locais |
| [style.css](../../src/style.css) | Apresentação responsiva |
| [testes](../../tests) | Verificações automatizadas de cartografia |

MapLibre GL JS consulta blocos raster visíveis do OpenStreetMap por HTTPS. O navegador gerencia cache e renderização. Os blocos não constituem um conjunto de dados hidrológicos. Ainda não existem grafo hidrográfico, polígonos próprios, relevo ou integração de estações.

O trabalho futuro separará superfícies dos rios, redes conectadas e observações hidrológicas. Consulte o [roteiro](ROTEIRO.md), a [privacidade](PRIVACIDADE.md) e as [fontes de dados](FONTES_DE_DADOS.md).
