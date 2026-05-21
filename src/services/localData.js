// Local, static geographic dataset for offline geocoding and boundary checks
// All coordinates are represented as [longitude, latitude] in GeoJSON format.

export const localBoundaries = {
  "Canada": {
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
          [-141.0, 41.7], // South-west (approx border with US)
          [-52.6, 41.7],  // South-east (approx Atlantic boundary)
          [-52.6, 83.1],  // North-east (approx Alert)
          [-141.0, 83.1], // North-west (approx Yukon/Alaska border)
          [-141.0, 41.7]  // Closing loop
        ]
      ]
    }
  },
  "British Columbia": {
    "type": "Feature",
    "properties": {
      "name": "British Columbia",
      "iso_a2": "CA-BC",
      "admin_level": 4,
      "source": "geoBoundaries / Local Baseline",
      "license": "CC-BY-4.0"
    },
    "geometry": {
      "type": "Polygon",
      "coordinates": [
        [
          [-139.0, 48.0], // Southwest
          [-120.0, 48.0], // Southeast along 49th parallel
          [-120.0, 53.9], // Inward border jog
          [-114.0, 53.9], // Rockies border
          [-114.0, 60.0], // Northeast boundary (60th parallel)
          [-139.0, 60.0], // Northwest boundary
          [-139.0, 48.0]  // Closing loop
        ]
      ]
    }
  },
  "Duncan": {
    "type": "Feature",
    "properties": {
      "name": "Duncan",
      "admin_level": 8,
      "source": "Municipality of North Cowichan / Local Baseline",
      "license": "OdbL"
    },
    "geometry": {
      "type": "Polygon",
      "coordinates": [
        [
          [-123.75, 48.76],
          [-123.68, 48.76],
          [-123.68, 48.81],
          [-123.75, 48.81],
          [-123.75, 48.76] // Closing loop
        ]
      ]
    }
  }
};

export const localPlaces = [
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
  },
  {
    "name": "Evans Park",
    "lat": 48.798,
    "lon": -123.730,
    "metadata": {
      "type": "recreational_park",
      "locality": "Duncan",
      "region": "British Columbia",
      "country": "Canada",
      "address": "6257 Somenos Rd"
    }
  },
  {
    "name": "École Mount Prevost",
    "lat": 48.795,
    "lon": -123.732,
    "metadata": {
      "type": "school",
      "locality": "Duncan",
      "region": "British Columbia",
      "country": "Canada",
      "address": "6177 Somenos Rd"
    }
  },
  {
    "name": "World's Largest Hockey Stick",
    "lat": 48.778,
    "lon": -123.708,
    "metadata": {
      "type": "monument",
      "locality": "Duncan",
      "region": "British Columbia",
      "country": "Canada",
      "facility": "Cowichan Community Centre"
    }
  },
  {
    "name": "Downtown Duncan",
    "lat": 48.778,
    "lon": -123.706,
    "metadata": {
      "type": "city_core",
      "locality": "Duncan",
      "region": "British Columbia",
      "country": "Canada"
    }
  },
  {
    "name": "Vancouver",
    "lat": 49.2827,
    "lon": -123.1207,
    "metadata": {
      "type": "city",
      "region": "British Columbia",
      "country": "Canada"
    }
  },
  {
    "name": "Toronto",
    "lat": 43.6532,
    "lon": -79.3832,
    "metadata": {
      "type": "city",
      "region": "Ontario",
      "country": "Canada"
    }
  }
];

// Simple mock adjacency index (e.g., bordering nations or bordering provinces)
export const localAdjacency = {
  "Canada": ["United States"],
  "British Columbia": ["Alberta", "Yukon", "Northwest Territories", "Montana", "Idaho", "Washington", "Alaska"],
  "Duncan": ["North Cowichan", "Cowichan Valley"]
};
