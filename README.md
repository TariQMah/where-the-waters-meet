# Where the Waters Meet

![ Conceptual illustration of the meeting of the waters](docs/assets/cover.png)

[![Tapajós basin](https://img.shields.io/badge/Focus-Tapaj%C3%B3s%20Basin-126C70?style=flat-square)](https://github.com/kayo-willian/where-the-waters-meet/blob/main/docs/ROADMAP.md) [![Origin](https://img.shields.io/badge/Origin-Santar%C3%A9m%2C%20Brazil-267758?style=flat-square)](https://github.com/kayo-willian/where-the-waters-meet/blob/main/docs/AUTHORS.md) [![Experimental](https://img.shields.io/badge/Stage-Experimental-9A7136?style=flat-square)](https://github.com/kayo-willian/where-the-waters-meet/blob/main/CHANGELOG.md) [![Languages](https://img.shields.io/badge/Languages-EN%20%7C%20PT--BR-526475?style=flat-square)](https://github.com/kayo-willian/where-the-waters-meet/blob/main/docs/pt-BR/README.md)

[![GPL-3.0-only](https://img.shields.io/badge/License-GPL--3.0--only-236749?style=flat-square)](https://github.com/kayo-willian/where-the-waters-meet/blob/main/LICENSE) [![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://github.com/kayo-willian/where-the-waters-meet/blob/main/package.json) [![MapLibre GL JS](https://img.shields.io/badge/MapLibre%20GL%20JS-5.24-396CB2?style=flat-square)](https://github.com/kayo-willian/where-the-waters-meet/blob/main/package.json) [![WebGL](https://img.shields.io/badge/Rendering-WebGL-990000?style=flat-square&logo=webgl&logoColor=white)](https://github.com/kayo-willian/where-the-waters-meet/blob/main/docs/ARCHITECTURE.md) [![CI](https://img.shields.io/github/actions/workflow/status/kayo-willian/where-the-waters-meet/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/kayo-willian/where-the-waters-meet/actions/workflows/ci.yml)

[Português (Brasil)](docs/pt-BR/README.md)

Where the Waters Meet is an independent project for geographic, hydrological and environmental exploration of Amazonian waters. Its name refers to the meeting of the Tapajós and Amazonas rivers in Santarém, Pará, Brazil.

The experimental map for the planned `v0.0.1` opens in Santarém. Pan, zoom and rotate to explore. Click the compass to face north or **Return to initial view** to restore the starting camera. The map shows metric scale, center coordinates and attribution. Choose English or Português (Brasil) in the header. Switching reloads the initial view and saves your preference in this browser. Place names printed on raster tiles come from the map provider.

## Run locally on Ubuntu

Use Git, Node.js 24 LTS, npm and a WebGL-capable browser. Installation and online cartography require internet access.

```sh
git clone https://github.com/kayo-willian/where-the-waters-meet.git
cd where-the-waters-meet
npm ci
npm run dev
```

Open the local address printed by Vite, usually `http://localhost:5173`. Use `npm run typecheck` for type checking, `npm test` for tests, `npm run build` to create `dist/` and `npm run preview` to serve the build locally.

## Graphics testing in Firefox

The owner confirmed that the map loaded in Firefox on Ubuntu. Performance and hardware acceleration have yet to be verified.

1. Open Graphics in `about:support`. Record the Firefox version, window protocol, compositor and WebGL renderers. Check whether Wayland is active.
2. Locate Santarém, the Tapajós and the Amazonas. Open **Graphics diagnostics** to check the context, renderer and resolution. The browser may hide the GPU model.
3. Drag to pan or hold the right mouse button and drag to rotate. With the map focused, use arrow keys to pan, plus and minus to zoom and Shift with a lateral arrow to rotate. Check the coordinates, scale, compass and return control.
4. With diagnostics open, drag continuously for a few seconds. Compare the latest frame estimates at the same window size and zoom. Samples count rendered frames during movement over intervals of at least half a second. Record stalls, tile failures and graphics errors. Diagnostics stay in the browser.

MapLibre 5.24.1 tries WebGL2 and falls back to WebGL1. One rendering pixel per CSS pixel limits the load on high-density displays. Check the renderer when testing the Intel HD Graphics 4000. Uncached tiles require a connection.

## Geographic scope and plans

Initial investigations cover Santarém and may include the Tapajós, Amazonas and Arapiuns, the Encontro das Águas, Alter do Chão, Belterra, Mojuí dos Campos and nearby lakes, islands, beaches and communities. Coverage and scale will guide the study area.

Expansion will follow the Tapajós basin across state boundaries. The planned **Follow the River** feature will start with the Tapajós, from the confluence of the Juruena and Teles Pires to its mouth at Santarém. Identifying origins, mouths, tributaries, distances, flow direction, territories and stations requires validated connections between reaches.

After validation, the project will investigate real station records, river surfaces, geometry quality and official boundaries, including scale, resolution and reference period. Longer-term goals include:

- River surfaces, banks, beaches, islands and the Encontro das Águas at different scales.
- Drainage basins, tributaries, confluences, official municipal and state boundaries, 3D terrain and flow direction animation.
- Hydrological stations, levels, discharge, time series and flood and drought history.
- Precipitation, satellite imagery, fires, smoke dispersion and air quality.
- An interactive globe and evaluation of partial offline use and a desktop application.

## Technology

TypeScript, HTML and CSS form the interface. Vite serves and builds it. MapLibre GL JS renders OpenStreetMap tiles. Testing on the target computer will inform future choices.

Rust is under consideration for building and validating the river network graph before tracing routes or measuring distances. GeoJSON is a candidate vector format, Mapshaper could simplify shared boundaries and QGIS could support visual inspection. PMTiles, Three.js, GLSL, WebAssembly, Tauri, SQLite and Python may be evaluated as specific needs arise.

## Authorship, citation and responsible use

Kayo Willian conceived the project in Santarém, Pará, Brazil. Copyright © 2026 Kayo Willian. Original code is licensed under GNU GPL version 3 only (`GPL-3.0-only`). External materials retain their own terms. See [authorship](docs/AUTHORS.md), the [license](LICENSE), [legal notice](docs/NOTICE.md) and [proposed additional terms pending approval](docs/ADDITIONAL_TERMS.md).

When using the project in research, articles, presentations or other work, cite the author, project title and repository using the [citation metadata](CITATION.cff). English is the primary language. User documentation and the interface are also available in Brazilian Portuguese.

The map serves informational and educational purposes. Consult official services for river navigation, warnings and safety decisions. See the [disclaimer](docs/DISCLAIMER.md), [data sources](docs/DATA_SOURCES.md), [third-party notices](docs/THIRD_PARTY_NOTICES.md) and [Git exclusion rules](.gitignore).

## Contributing and security

The repository is public and open to contributions. Browse [open issues](https://github.com/kayo-willian/where-the-waters-meet/issues) for scoped tasks or use [Discussions](https://github.com/kayo-willian/where-the-waters-meet/discussions) for questions and ideas. The project remains experimental; no stable release or hosted application is announced.

See the [contribution guide](CONTRIBUTING.md), [code of conduct](CODE_OF_CONDUCT.md) and [security policy](SECURITY.md).

CI checks types, tests and builds on pushes and pull requests. CodeQL and dependency review are configured for the public repository. Dependency version updates are reviewed manually rather than opened automatically. Never include credentials in commits, screenshots, issue reports or client-side configuration. See [security guidance](SECURITY.md) and [privacy information](docs/PRIVACY.md).

See also the [changelog](CHANGELOG.md), [roadmap](docs/ROADMAP.md), [architecture](docs/ARCHITECTURE.md) and [privacy information](docs/PRIVACY.md).

### AI Assistance

Where the Waters Meet was conceived by Kayo Willian as an independent project focused on the geographic, hydrological and environmental exploration of Amazonian waters.

While the original idea, creative direction and final decisions belong to its creator, a substantial part of the planning, implementation, documentation, testing and technical review has been carried out with the assistance of artificial intelligence.

- ChatGPT Plus (GPT-6.2): project planning, architectural discussions, technical guidance and review.
- OpenAI Codex (Astra GPT-6.2): software implementation, testing, documentation and repository maintenance.
- Claude (Sonnet 5.5): independent technical analysis, critical review and recommendations.

These tools assist the development process and do not imply institutional affiliation, sponsorship or endorsement.

The project draws initial inspiration from [Where the Water Goes](https://github.com/thecrownjoel/where-the-water-goes), an open-source project licensed under Apache 2.0.
