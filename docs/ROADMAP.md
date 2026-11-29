# Roadmap

[Português (Brasil)](pt-BR/ROTEIRO.md)

This is a tentative sequence, not a release schedule.

1. Validate the experimental v0.0.1 map on the target Firefox and Intel HD Graphics 4000 environment.
2. Inspect real hydrological station records and candidate water surface datasets near Santarém using QGIS. Check license, scale and observation period before adopting them.
3. Add verified water surfaces and official boundaries as separate layers.
4. Expand coverage along the Tapajós basin and validate river network connectivity. Evaluate Rust for graph construction and traversal when the task warrants it.
5. Develop Follow the River from the Juruena and Teles Pires confluence to the mouth at Santarém. Evaluate terrain, flow visualization and further environmental observations later.

## Geographic scope

The initial study area includes Santarém, the Tapajós, Amazonas and Arapiuns rivers, Alter do Chão, Belterra, Mojuí dos Campos and nearby islands, beaches, lakes and communities. Coverage and scale depend on available verified data.

## Longer-term research

- Water surfaces at different scales and seasonal reference periods.
- Connected drainage basins, tributaries, confluences, boundaries, terrain and flow direction visualization.
- Hydrological stations, levels, discharge, time series, floods and droughts.
- Precipitation, satellite imagery, fires, smoke and air quality.
- An interactive globe, partial offline access and a possible desktop application.

GeoJSON, QGIS and Mapshaper are candidates for geospatial preparation. PMTiles, Three.js, GLSL, WebAssembly, Tauri, SQLite and Python may be evaluated only when a concrete requirement warrants them. No simulated flow is a measured discharge.

No future feature or dataset is guaranteed. See [data sources](DATA_SOURCES.md) and [architecture](ARCHITECTURE.md).
