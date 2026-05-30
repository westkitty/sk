# ASSET_MANIFEST

This project is offline at runtime. No remote textures, models, sounds, maps, or CDNs are fetched by the game.

## Summary

Most assets are procedural code assets: Three.js primitives, generated merged geometries, generated item data, WebAudio synthesis, and seeded layout data. No third-party 3D models were downloaded because a redistributable cat mesh with clearly suitable licensing was not needed and would add licensing risk.

## User-provided reference asset

| Asset | Source | License status | Local path | Runtime use |
|---|---|---|---|---|
| Smudge character reference sheet | Uploaded by user in chat | User-provided reference; no public redistribution license claimed by this project | `public/assets/reference/smudge-reference-sheet.jpg` | Not rendered in gameplay; used as character art reference |

## User-provided title asset

| Asset | Source | License status | Local path | Runtime use |
|---|---|---|---|---|
| S'mores Katamari title card | User-provided title-card image placed in the project folder | User-provided; no public redistribution license claimed by this project | `public/assets/title/smores-title-card.png` | Yes; rendered as the full-screen title/menu background |

## Generated audio assets

Generated locally by `scripts/generate_audio_assets.py`. These are original procedural waveforms created for this project.

| Asset | Source | License status | Local path | Runtime use |
|---|---|---|---|---|
| Collect pop WAV | Procedural sine sweep | Project-generated | `public/assets/audio/collect-pop.wav` | Optional future fallback; runtime currently uses WebAudio synthesis |
| Collect thunk WAV | Procedural low triangle/sine hit | Project-generated | `public/assets/audio/collect-thunk.wav` | Optional future fallback; runtime currently uses WebAudio synthesis |
| Smudge chirp WAV | Procedural oscillator chirp | Project-generated | `public/assets/audio/smudge-chirp.wav` | Optional future fallback; runtime currently uses WebAudio synthesis |
| Ambient wind loop WAV | Procedural filtered noise | Project-generated | `public/assets/audio/ambient-wind-loop.wav` | Optional future fallback; runtime currently uses WebAudio synthesis |

## User-provided soundtrack assets

Copied from the sibling `game soundtracks/` folder into the Vite public asset tree so the game remains offline at runtime.

| Asset | Source | License status | Local path | Runtime use |
|---|---|---|---|---|
| S'mores Katamari 01 | User-provided MP3 soundtrack | User-provided; no public redistribution license claimed by this project | `public/assets/audio/music/smores-katamari-01.mp3` | Yes |
| S'mores Katamari 02 | User-provided MP3 soundtrack | User-provided; no public redistribution license claimed by this project | `public/assets/audio/music/smores-katamari-02.mp3` | Yes |
| S'mores Katamari 03 | User-provided MP3 soundtrack | User-provided; no public redistribution license claimed by this project | `public/assets/audio/music/smores-katamari-03.mp3` | Yes |
| S'mores Katamari 04 | User-provided MP3 soundtrack | User-provided; no public redistribution license claimed by this project | `public/assets/audio/music/smores-katamari-04.mp3` | Yes |
| S'mores Katamari 05 | User-provided MP3 soundtrack | User-provided; no public redistribution license claimed by this project | `public/assets/audio/music/smores-katamari-05.mp3` | Yes |
| S'mores Katamari 06 | User-provided MP3 soundtrack | User-provided; no public redistribution license claimed by this project | `public/assets/audio/music/smores-katamari-06.mp3` | Yes |
| S'mores Katamari 07 | User-provided MP3 soundtrack | User-provided; no public redistribution license claimed by this project | `public/assets/audio/music/smores-katamari-07.mp3` | Yes |
| S'mores Katamari 08 | User-provided MP3 soundtrack | User-provided; no public redistribution license claimed by this project | `public/assets/audio/music/smores-katamari-08.mp3` | Yes |

## Runtime synthesized audio

| Asset | Source | License status | Local path | Runtime use |
|---|---|---|---|---|
| Collect pop | `AudioEngine.playCollect('small')` oscillator synthesis | Project-generated | `src/game/audio/audioEngine.js` | Yes |
| Large collect thunk | `AudioEngine.playCollect('large')` oscillator synthesis | Project-generated | `src/game/audio/audioEngine.js` | Yes |
| Ambient wind | Lowpass filtered noise buffer | Project-generated | `src/game/audio/audioEngine.js` | Yes |
| Smudge chirp | Oscillator sweep | Project-generated | `src/game/audio/audioEngine.js` | Yes |
| Soundtrack playlist | `AudioEngine.startSoundtrack()` HTML audio playback | User-provided MP3 soundtrack files | `src/game/audio/audioEngine.js` | Yes |

## Procedural model and geometry assets

| Asset group | Source | License status | Local path |
|---|---|---|---|
| Smudge cat model | Procedural primitives based on user reference image | Project-generated | `src/game/player/Smudge.jsx` |
| Katamari ball | Procedural sphere and torus seams | Project-generated | `src/game/player/Katamari.jsx` |
| Terrain/road/sidewalk textures | Procedural CanvasTexture generation | Project-generated | `src/game/world/proceduralTextures.js` |
| Moving traffic cars | Procedural car geometry animated on local routes | Project-generated | `src/game/world/MovingTraffic.jsx` |
| Collectible objects | Procedural primitives and merged Three.js geometries | Project-generated | `src/game/world/items/itemCatalog.js` |
| 500+ collectible placements | Seeded local generation | Project-generated | `src/game/world/items/itemGenerator.js` |
| Townhouses | Procedural primitive architecture | Project-generated | `src/game/world/landmarks/Townhouses.jsx` |
| Cowichan Community Centre massing | Procedural primitive architecture informed by research | Project-generated | `src/game/world/landmarks/HockeyStick.jsx` |
| World hockey stick and puck collectible meshes | Procedural geometry informed by researched dimensions | Project-generated | `src/game/world/items/itemCatalog.js` |
| E&N Duncan Train Station | Procedural primitive architecture informed by HistoricPlaces.ca and local research | Project-generated | `src/game/world/landmarks/TrainStation.jsx` |
| Duncan Garage | Procedural primitive architecture informed by Duncan Garage Cafe history and local research | Project-generated | `src/game/world/landmarks/DuncanGarage.jsx` |
| Abstract totems | Procedural respectful abstract columns; no named pole designs copied | Project-generated | `src/game/world/landmarks/TotemPoles.jsx` |
| Garry oaks, Douglas-firs, arbutus | Procedural instanced trees | Project-generated | `src/game/world/landmarks/Trees.jsx` |
| Mount Tzouhalem backdrop | Procedural ridge shape and tree silhouettes | Project-generated | `src/game/world/landmarks/MountainBackdrop.jsx` |
| Roads, parking lots, sidewalks, ground | Procedural primitives | Project-generated | `src/game/world/DuncanWorld.jsx` |

## Research and data sources used for visual/layout decisions

These sources informed dimensions, visual treatment, location context, and cultural handling. They are not copied into runtime assets.

| Source | Use | URL |
|---|---|---|
| Guinness World Records | Largest hockey stick length, weight, Douglas-fir/steel-reinforced construction | https://www.guinnessworldrecords.com/world-records/largest-hockey-stick |
| VancouverIsland.com | Hockey stick removal date, Cowichan Community Centre address, historic summary | https://vancouverisland.com/things-to-do-and-see/attractions/worlds-largest-hockey-stick-puck/ |
| Cowichan Capitals | Cowichan Community Centre context and east-side hockey stick placement | https://www.cowichancapitals.com/cowichan-community-centre |
| HistoricPlaces.ca | Train station description: two-storey wooden station, low hip roofs, broad eaves, windows | https://www.historicplaces.ca/en/rep-reg/place-lieu.aspx?id=15463&pid=0 |
| Cowichan Valley Museum | Current museum in historic E&N station, Charles Hoey Park setting | https://cvmuseum.ca/ |
| Duncan Garage Cafe | Duncan Garage origin/history at 330 Duncan Street | https://duncangaragecafe.ca/pages/garage-history |
| City of Duncan Totems Tour | Over 40 totems, interpretive signage, copyright/respect guidance | https://duncan.ca/visitors/totems-tour/ |
| BC Parks | Mount Tzuhalem ecological reserve and Garry oak/wildflower stand preservation | https://bcparks.ca/mount-tzuhalem-ecological-reserve/ |
| Wild Coast Publishing | Mount Tzouhalem vegetation mix context: Garry oak, meadows, Douglas-fir, arbutus | https://www.wildcoast.ca/pages/explore-cowichan-mount-tzuhalem |
| OpenStreetMap Wiki | Approximate Duncan center coordinate | https://wiki.openstreetmap.org/wiki/Duncan |
| Redfin | Stoneridge Road townhouse context | https://www.redfin.ca/bc/north-cowichan/6030-Stoneridge-Rd-V9L-0B1/home/155355302 |
| Canada Postal Code lookup | Stoneridge Road / V9L 0B1 North Cowichan postal context | https://can.youbianku.com/postcode/V9L_0B1 |
| User-supplied PDFs | Environmental design brief and procedural parameter set | Local uploaded files in chat |

## Excluded assets

- No downloaded cat model.
- No downloaded city mesh.
- No copied totem-pole imagery.
- No remote map tiles.
- No external texture packs.
- No CDN font or model dependencies.
