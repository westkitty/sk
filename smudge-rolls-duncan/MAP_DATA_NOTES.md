# MAP_DATA_NOTES

## Design intent

The level is a stylized, compressed playable map, not a survey-accurate reproduction of Duncan or North Cowichan. The world keeps real landmarks in a geographically informed order:

1. A generalized Stoneridge Road / North Cowichan townhouse starting zone.
2. A compressed road transition with Vancouver Island vegetation cues.
3. Downtown Duncan, the train station, Charles Hoey Park, Duncan Garage, the City of Totems route, and the Cowichan Community Centre as the main arena.
4. A rounded Mount Tzouhalem backdrop east/northeast of town.

Runtime does not call map APIs. The looked-up data was baked into local code.

## Location anchors used

| Location | Research result | Local world treatment |
|---|---|---|
| Duncan, BC center | OpenStreetMap Wiki lists Duncan at approximately 48.7775, -123.6998 | Used as the conceptual center for downtown zone placement |
| 6030 Stoneridge Road, North Cowichan | Redfin confirms a townhouse at 6030 Stoneridge Rd, V9L 0B1; postal-code lookup confirms Stoneridge Road civic numbers in North Cowichan | Modeled as a generalized 1990s townhouse complex with lawns, asphalt, driveways, parked cars, and driveway debris; exact parcel geometry was not copied |
| Downtown Duncan | City sources and Duncan Sightseeing pages identify compact downtown streets including Canada Avenue, Duncan Street, Station Street, Kenneth Street, Craig Street, and Government Street | Compressed into a short-grid arena with narrow roads, sidewalks, storefronts, totems, signs, and market clutter |
| Cowichan Community Centre | Address researched as 2687 James Street; source pages confirm it hosted the World's Largest Hockey Stick & Puck | Modeled as a large simplified arena block on the east side of the playable downtown arena |
| World's Largest Hockey Stick & Puck | Guinness gives 62.48 m length and Douglas-fir/steel-reinforced construction; VancouverIsland.com confirms removal in 2024; Cowichan Capitals source describes east-side placement | Included as a collectible mounted along the Cowichan Community Centre facade because the game request requires iconic Duncan objects |
| E&N Duncan Train Station | HistoricPlaces.ca identifies the former Canadian Pacific / E&N station at 120 Canada Avenue, built 1912, wooden, two storeys, rectangular plan, low hip roofs, deep eaves | Modeled as a cream railway building with central higher block, broad hipped roofs, deep eaves, a single standard-gauge track strip, sleepers, ballast, platform, and park lawn |
| Duncan Garage | Duncan Garage Cafe history confirms the garage at 330 Duncan Street and its automotive history | Modeled as a two-storey bright yellow commercial block with strong red trim and a collectible sign element |
| Totem poles | City of Duncan confirms over 40 totems and provides respect/copyright guidance | Modeled as respectful abstract cedar columns with geometric bands. No named pole, carver-specific design, protected story figure, or photographic design was copied |
| Mount Tzouhalem / Mount Tzuhalem | BC Parks and Wild Coast sources describe Garry oak, wildflower stands, Douglas-fir, arbutus, and the reserve east/northeast of Duncan | Modeled as a rounded, elongated ridge backdrop with dark firs, dry meadow patches, and rock/grass color bands |

## Scale choices

The code treats one Three.js unit as one meter. Some large objects retain researched dimensions while the town layout is compressed.

- Hockey stick mesh length: 62.48 units, matching the researched 62.48 m length.
- Community Centre block: visually compressed to 50 x 44 units, with source dimensions recorded in `mapLayout.js` as 125.93 x 111.55 m.
- Train Station: 35.04 x 19.07 units, matching the supplied parameter set and research brief.
- Duncan Garage: 37.24 x 18.51 units, matching the supplied parameter set and research brief.
- Totems: normal poles around 4 to 6 units high, focal clusters around 7.5 to 9.5 units.
- Smudge: procedural model scale is based on 0.254 m height.

The compression keeps traversal and item collection playable while preserving relative landmark identity.

## Approximation notes

- Exact OSM building footprints and road centerlines were not downloaded into the project because the final game must run fully offline and the requested result is a stylized arena rather than a full city simulation.
- The private Stoneridge Road start location is intentionally generalized. This avoids copying exact private-property layout while preserving the requested townhouse starting-zone feel.
- The hockey stick has been removed in the real world, but it remains in the game as a historical and gameplay landmark.
- Totem treatment is intentionally abstract and respectful. The visual language uses cedar columns, simple stacked bands, and restrained color fields rather than sacred or named imagery.
- The road network uses a compressed loop and grid that lets players move from Stoneridge to downtown to the Community Centre without needing a full-scale highway model.

## Data locations in code

- Main coordinates and local layout: `src/game/world/mapLayout.js`
- Procedural item locations: `src/game/world/items/itemGenerator.js`
- Landmark dimensions and colors: `src/game/constants.js`, `src/game/world/mapLayout.js`, and `src/game/world/landmarks/*`
