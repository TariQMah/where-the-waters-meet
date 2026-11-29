# Data sources

[Português (Brasil)](docs/pt-BR/FONTES_DE_DADOS.md)

## Experimental basemap

The map requests standard OpenStreetMap raster tiles from `https://tile.openstreetmap.org/{z}/{x}/{y}.png`. The OpenStreetMap Foundation operates the service using contributor data licensed under ODbL 1.0. The map displays attribution linked to the [copyright page](https://www.openstreetmap.org/copyright).

The 256 × 256 pixel tiles use Web Mercator (EPSG:3857). Ground resolution depends on latitude and zoom. The browser requests visible tiles and uses its HTTP cache. Tiles have no common observation date or guaranteed update interval. They provide geographic context and cannot establish the current extent of a river.

Local interactive use requires no key or payment. Keep attribution visible, send the browser referrer and respect caching headers. Bulk downloads and offline area preparation are prohibited. Availability depends on shared resources. See the [tile usage policy](https://operations.osmfoundation.org/policies/tiles/).

## Sources under consideration

Check provenance, license, coverage and reference period before incorporating a dataset.

| Subject | Candidates | Assessment |
| --- | --- | --- |
| Boundaries | IBGE digital territorial meshes | Official municipal and state boundaries, identifiers, year and scale |
| River network | ANA, SNIRH, Base Hidrográfica Ottocodificada | Reach connectivity and direction, confluences and Tapajós basin coverage |
| Water surfaces | ANA water bodies, IBGE continuous cartography, JRC Global Surface Water, Landsat, Sentinel-2 | Compare polygons with satellite observations by season, resolution and river conditions |
| Hydrological measurements | ANA, Hidroweb, Serviço Geológico do Brasil (SGB) | Stations, levels, discharge, units, gaps and consistency |
| Weather and environment | INPE, INMET, CEMADEN, NASA, NASA FIRMS, Copernicus, MapBiomas | Precipitation, fires, smoke and air quality. Identify what each product measures or estimates |
| Elevation and supplementary mapping | SRTM, OpenStreetMap, Natural Earth, NOAA ETOPO | Coverage, scale and suitability of elevation models and reference maps |

Raster cells represent sampled values. Vector points, lines and polygons represent features. A river centerline can describe connectivity but cannot delineate water extent. Check suitability for banks, beaches and islands near Santarém. Nationwide coverage alone does not ensure sufficient detail at the Encontro das Águas.

Water extent varies between floods and droughts. Static geometries can be outdated. Clouds obscure optical imagery and vegetation can affect elevation estimates. Simplifying adjacent municipalities separately can leave gaps and overlaps, so check shared boundaries. Record missing values as missing. Treating them as zero changes the meaning of a series. Cartographic animation alone is not a hydrodynamic simulation. Identify the time reference before presenting information as current.

For each incorporated dataset record its name, responsible institution, official URL, license, acquisition date, observation period, update frequency, resolution, scale, coordinate reference system, units, processing and limitations as applicable. Preserve dates in cached copies and record attribution in the [third-party notices](THIRD_PARTY_NOTICES.md).
