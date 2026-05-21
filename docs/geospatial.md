# Geospatial Boundaries & Maps Service Developer Guide

The `GeospatialService` is a lightweight, reliable, offline-first geospatial analytics and boundaries management service designed for S'mores'Katamari. It facilitates deterministic spatial querying—such as geocoding, containment checks, adjacency checks, and GeoJSON validation—without relying on heavy, non-portable, or slow native GIS libraries (e.g., GDAL, Turf.js, Proj4).

---

## Architecture & How It Works

The service acts as a dual-layer geographic resolver:
1.  **Local Cache / Baseline Layer:** An offline-first baseline dataset containing high-fidelity local GeoJSON shapes (e.g., Canada, British Columbia, Duncan) and coordinates (e.g., starting level coordinates for 6030 Stoneridge Rd). Queries matched against this layer are processed completely offline, guaranteeing instant response times (usually <1ms) and 100% deterministic results.
2.  **External Adapter Layer (Optional):** When a boundary or coordinate query is not found locally, the service automatically delegates to external providers like **OpenStreetMap Nominatim** or **geoBoundaries** APIs, subject to rate-limiting and user configuration.

### Containment Mechanics (Ray-Casting)
To perform point-in-polygon checks without external libraries, the service implements a custom ray-casting algorithm (Jordan Curve Theorem) in vanilla JavaScript. It traces a horizontal ray from the coordinate to the right and counts the number of intersections with polygon edges:
-   An odd number of intersections indicates the point is **inside** the boundary.
-   An even number of intersections indicates the point is **outside** the boundary.
-   The algorithm correctly handles **multi-polygons** and **interior rings (holes)** (e.g., holes in administrative boundaries).

---

## Configuration Options

To instantiate `GeospatialService`, pass a configuration object to the constructor:

```javascript
import { GeospatialService } from './services/geospatial.js';

const geoService = new GeospatialService({
  userAgent: 'SmoresKatamari/1.0 (geospatial-service@smoreskatamari.com)', // Recommended custom header for Nominatim API
  nominatimEndpoint: 'https://nominatim.openstreetmap.org',              // Override base API endpoint if using self-hosted Nominatim
  geoboundariesEndpoint: 'https://www.geoboundaries.org/api/current/gbOpen', // geoBoundaries base endpoint
  allowExternal: true                                                    // Set to false to enforce 100% offline local-only lookups
});
```

### Configuration Parameters
| Parameter | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `userAgent` | `String` | `'SmoresKatamari/1.0...'` | Identification header sent to external API providers. |
| `nominatimEndpoint` | `String` | `'https://nominatim.openstreetmap.org'` | The server address used for external searches. |
| `geoboundariesEndpoint`| `String` | `'https://www.geoboundaries.org/...'` | The server address used for external administrative boundaries. |
| `allowExternal` | `Boolean`| `true` | When `false`, completely disables external network fetch requests (safe for strict offline mode). |

---

## Key Service Methods

### 1. `lookupBoundary(query, options)`
Resolves a search query (e.g., country, state, city) to full GeoJSON boundary shapes.

*   **Arguments:**
    *   `query` *(String)*: Name of the region to look up.
    *   `options.forceExternal` *(Boolean, default: false)*: Enforce external API request even if matching local data exists.
*   **Response Schema:**
```json
{
  "ok": true,
  "query": "Canada",
  "resultType": "boundary",
  "results": [
    {
      "type": "Feature",
      "properties": {
        "name": "Canada",
        "iso_a2": "CA",
        "iso_a3": "CAN",
        "admin_level": 2,
        "source": "Natural Earth / Local Baseline",
        "license": "Public Domain"
      },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [-141.0, 41.7],
            [-52.6, 41.7],
            [-52.6, 83.1],
            [-141.0, 83.1],
            [-141.0, 41.7]
          ]
        ]
      }
    }
  ],
  "source": {
    "name": "Natural Earth / Local Baseline",
    "url": "local",
    "version": "1.0.0",
    "license": "Public Domain"
  },
  "confidence": 1.0,
  "warnings": []
}
```

---

### 2. `geocodePlace(query, options)`
Resolves textual place names or addresses (e.g., `"Evans Park"`, `"6030 Stoneridge Rd"`) into geographic coordinates.

*   **Arguments:**
    *   `query` *(String)*: Address or landmark name.
    *   `options.forceExternal` *(Boolean, default: false)*: Enforce external Nominatim geocoding request.
*   **Response Schema:**
```json
{
  "ok": true,
  "query": "6030 Stoneridge Rd",
  "resultType": "place",
  "results": [
    {
      "name": "6030 Stoneridge Rd",
      "lat": 48.790595,
      "lon": -123.738125,
      "metadata": {
        "type": "strata_residence",
        "locality": "Duncan",
        "region": "British Columbia",
        "country": "Canada",
        "postal_code": "V9L 0B1"
      }
    }
  ],
  "source": {
    "name": "Local Places Dataset",
    "url": "local",
    "version": "1.0.0",
    "license": "Public Domain"
  },
  "confidence": 1.0,
  "warnings": []
}
```

---

### 3. `pointInBoundary({ lat, lon }, options)`
Performs precise ray-casting edge containment checks to determine which administrative levels contain a given coordinate.

*   **Arguments:**
    *   `coordinates` *(Object)*: `{ lat: Number, lon: Number }`
    *   `options.forceExternal` *(Boolean, default: false)*: Bypasses local containment calculation and uses Nominatim reverse geocoding to resolve borders.
*   **Response Schema:**
```json
{
  "ok": true,
  "query": "48.790595, -123.738125",
  "resultType": "containment",
  "results": [
    {
      "name": "Duncan",
      "properties": {
        "name": "Duncan",
        "admin_level": 8,
        "source": "Municipality of North Cowichan / Local Baseline",
        "license": "OdbL"
      }
    },
    {
      "name": "British Columbia",
      "properties": {
        "name": "British Columbia",
        "iso_a2": "CA-BC",
        "admin_level": 4,
        "source": "geoBoundaries / Local Baseline",
        "license": "CC-BY-4.0"
      }
    },
    {
      "name": "Canada",
      "properties": {
        "name": "Canada",
        "iso_a2": "CA",
        "iso_a3": "CAN",
        "admin_level": 2,
        "source": "Natural Earth / Local Baseline",
        "license": "Public Domain"
      }
    }
  ],
  "source": {
    "name": "Local Boundaries Ray-Casting",
    "url": "local",
    "version": "1.0.0",
    "license": "CC-BY-4.0 / ODbL"
  },
  "confidence": 0.95,
  "warnings": []
}
```

---

### 4. `getAdjacentBoundaries(query, options)`
Returns bordering administrative units or countries based on the adjacency matrix.

*   **Arguments:**
    *   `query` *(String)*: Region name.
*   **Response Schema:**
```json
{
  "ok": true,
  "query": "Canada",
  "resultType": "adjacency",
  "results": [
    "United States"
  ],
  "source": {
    "name": "Local Adjacency Matrix",
    "url": "local",
    "version": "1.0.0",
    "license": "Public Domain"
  },
  "confidence": 0.95,
  "warnings": []
}
```

---

### 5. `validateGeoJson(fileOrObject)`
A helper utility validating custom GeoJSON structures before saving or importing. It verifies:
1.  Correct type hierarchies (`FeatureCollection`, `Feature`, `Polygon`, `MultiPolygon`, etc.).
2.  Coordinate range limits: longitude must be inside `[-180, 180]`, latitude inside `[-90, 90]`.
3.  Closed linear rings: checks if the first coordinate matches the final coordinate of the ring.
4.  Rings must have at least 4 coordinate pairs (3 vertices + 1 closing point).

*   **Response Schema:**
```javascript
// On Success
{ ok: true }

// On Failure
{ ok: false, error: 'Polygon linear rings must be closed (first and last coordinate coordinates must match).' }
```

---

## Guidelines for Updating Geospatial Datasets

All offline dataset configurations are stored inside [src/services/localData.js](file:///Users/andrew/S'more'sKatamari/src/services/localData.js). To extend coverage (e.g., adding bordering suburbs, streets, or new custom regions):

### Adding a New Boundary
1.  Obtain or simplify a GeoJSON polygon from [geoBoundaries](https://www.geoboundaries.org) or standard sources.
2.  Add a entry mapping under `localBoundaries` inside `localData.js`:
```javascript
export const localBoundaries = {
  // ...
  "MyNewSubdivision": {
    "type": "Feature",
    "properties": {
      "name": "MyNewSubdivision",
      "admin_level": 10,
      "source": "Local Baseline Survey",
      "license": "Proprietary"
    },
    "geometry": {
      "type": "Polygon",
      "coordinates": [
        [
          [-123.74, 48.78],
          [-123.73, 48.78],
          [-123.73, 48.79],
          [-123.74, 48.79],
          [-123.74, 48.78] // Make sure this is CLOSED!
        ]
      ]
    }
  }
};
```

### Adding a New Landmark / Point of Interest
Add a entry mapping under `localPlaces` array inside `localData.js`:
```javascript
export const localPlaces = [
  // ...
  {
    "name": "Duncan Farmer's Market",
    "lat": 48.7785,
    "lon": -123.7072,
    "metadata": {
      "type": "community_market",
      "locality": "Duncan",
      "region": "British Columbia",
      "country": "Canada",
      "address": "200 Craig St"
    }
  }
];
```

---

## Integration and Usage Example

Below is a standard React component integrating `GeospatialService` to perform live geocoding containment checks for level coordinates:

```jsx
import React, { useState } from 'react';
import { GeospatialService } from './services/geospatial';

const service = new GeospatialService();

export function LevelBoundariesChecker() {
  const [coords, setCoords] = useState({ lat: '48.790595', lon: '-123.738125' });
  const [result, setResult] = useState(null);

  const handleCheck = async () => {
    const latVal = parseFloat(coords.lat);
    const lonVal = parseFloat(coords.lon);
    
    const response = await service.pointInBoundary({ lat: latVal, lon: lonVal });
    setResult(response);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'system-ui' }}>
      <h3>S'mores'Katamari Geospatial Inspector</h3>
      <div>
        <label>Latitude: </label>
        <input value={coords.lat} onChange={e => setCoords({ ...coords, lat: e.target.value })} />
        <br />
        <label>Longitude: </label>
        <input value={coords.lon} onChange={e => setCoords({ ...coords, lon: e.target.value })} />
      </div>
      <button onClick={handleCheck} style={{ marginTop: '10px' }}>Verify Level Boundaries</button>

      {result && (
        <div style={{ marginTop: '20px' }}>
          <h4>Result Source: {result.source.name}</h4>
          {result.ok ? (
            <ul>
              {result.results.map((r, i) => (
                <li key={i}>
                  <strong>{r.name}</strong> (Admin Level: {r.properties.admin_level || 'N/A'})
                </li>
              ))}
              {result.results.length === 0 && <li>Coordinates fall outside all known maps!</li>}
            </ul>
          ) : (
            <p style={{ color: 'red' }}>Error: {result.warnings.join(', ')}</p>
          )}
        </div>
      )}
    </div>
  );
}
```
