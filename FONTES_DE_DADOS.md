# Fontes de dados

Este registro reúne candidatos à investigação cartográfica e científica. Ainda não há integração confirmada. Antes de incorporar um produto, será preciso verificar sua procedência, licença, cobertura, período de referência e adequação ao uso pretendido.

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

A data de obtenção informa quando o arquivo foi adquirido. O período representado informa a que época pertencem suas observações. Registre ambos, inclusive em cópias locais, e mantenha as atribuições nos [créditos de terceiros](CREDITOS_DE_TERCEIROS.md).
