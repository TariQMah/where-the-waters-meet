# Fontes de dados

[English](../../DATA_SOURCES.md)

## Base utilizada no mapa experimental

O projeto Onde as Águas se Encontram consulta a camada raster padrão do OpenStreetMap em `https://tile.openstreetmap.org/{z}/{x}/{y}.png`. A OpenStreetMap Foundation opera o serviço com dados dos colaboradores do OpenStreetMap, licenciados sob a ODbL 1.0. A atribuição aparece no mapa com link para os [direitos autorais](https://www.openstreetmap.org/copyright).

Os blocos de 256 × 256 pixels usam a grade Web Mercator (EPSG:3857). A resolução no terreno depende da latitude e do zoom. O navegador solicita os blocos necessários à visualização e utiliza o cache HTTP. O mapa consulta o serviço durante a navegação. Os blocos não têm uma data de referência única nem frequência garantida de atualização. A camada auxilia a orientação geográfica no teste e não determina a extensão atual dos rios.

O uso interativo local dispensa chave e pagamento. A política exige atribuição visível, envio do referenciador pelo navegador e respeito aos cabeçalhos de cache. Proíbe baixar áreas em massa e preparar mapas offline com esse serviço. A disponibilidade depende de recursos compartilhados, sem garantia. Consulte a [política oficial de uso](https://operations.osmfoundation.org/policies/tiles/).

## Fontes candidatas

Antes de usar uma das fontes a seguir, confira sua procedência, licença, cobertura e período de referência. A tabela indica o que avaliar em cada caso.

| Tema | Fontes candidatas | O que investigar |
| --- | --- | --- |
| Divisões territoriais | Instituto Brasileiro de Geografia e Estatística (IBGE), malhas territoriais digitais | Limites municipais e estaduais oficiais, identificadores territoriais, ano e escala da malha. |
| Rede hidrográfica | Agência Nacional de Águas e Saneamento Básico (ANA), Sistema Nacional de Informações sobre Recursos Hídricos (SNIRH), Base Hidrográfica Ottocodificada | Conectividade e orientação dos trechos, confluências e cobertura da bacia do Tapajós. |
| Superfícies dos rios | Bases de massas d’água da ANA, bases cartográficas contínuas do IBGE, JRC Global Surface Water, Landsat e Sentinel-2 | Comparar polígonos cartográficos e observações por satélite, considerando época, resolução e regime do rio. |
| Medições hidrológicas | ANA, Hidroweb e Serviço Geológico do Brasil (SGB) | Identificação de estações, séries de nível e vazão, unidades, lacunas e consistência dos registros. |
| Meteorologia e monitoramento ambiental | INPE, INMET, CEMADEN, NASA, NASA FIRMS, Copernicus e MapBiomas | Investigar produtos pertinentes a precipitação, queimadas, fumaça e qualidade do ar. Verificar o que cada produto efetivamente mede ou estima. |
| Elevação e cartografia complementar | SRTM, OpenStreetMap, Natural Earth e NOAA ETOPO | Comparar modelos de elevação e referências cartográficas segundo cobertura, escala e finalidade. |

## Interpretação cartográfica

Uma imagem raster distribui valores em uma grade de células. Geometrias vetoriais representam feições por pontos, linhas e polígonos. Uma linha que descreve o percurso de um rio pode ajudar a investigar conexões, mas não delimita a superfície da água. A adequação das fontes para representar margens, praias e ilhas em Santarém ainda precisa ser investigada. A cobertura nacional de uma base não assegura detalhe suficiente no Encontro das Águas.

- A superfície dos rios varia entre cheias e secas. Uma geometria estática pode refletir condições diferentes das atuais.
- Nuvens podem ocultar a superfície em imagens ópticas de satélite e deixar lacunas na cobertura. A vegetação pode influenciar as alturas estimadas em modelos de elevação.
- A simplificação isolada de polígonos municipais pode gerar frestas e sobreposições. A verificação deve incluir as fronteiras compartilhadas.
- Um valor indisponível deve permanecer identificado como ausente. Registrá-lo como zero alteraria a interpretação de uma série.
- Animações cartográficas não equivalem automaticamente a simulações hidrodinâmicas. Para apresentar uma informação como atual, será preciso conhecer e informar sua referência temporal.

## Registro de cada conjunto incorporado

Documentar, quando aplicável:

1. Nome do conjunto, instituição responsável, endereço oficial e licença.
2. Data de obtenção, período representado e frequência de atualização.
3. Resolução espacial, escala cartográfica e sistema de referência de coordenadas.
4. Unidade de medida, método de processamento e limitações conhecidas.

Distinga a data de obtenção do arquivo do período em que as observações foram feitas. Registre ambos, inclusive em cópias locais, e mantenha as atribuições nos [créditos de terceiros](CREDITOS_DE_TERCEIROS.md).
