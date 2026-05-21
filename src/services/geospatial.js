import { localBoundaries, localPlaces, localAdjacency } from './localData.js';

export class GeospatialService {
  constructor(config = {}) {
    // Allows custom user-agent or base endpoints via environment/config
    this.userAgent = config.userAgent || 'SmoresKatamari/1.0 (geospatial-service@smoreskatamari.com)';
    this.nominatimEndpoint = config.nominatimEndpoint || 'https://nominatim.openstreetmap.org';
    this.geoboundariesEndpoint = config.geoboundariesEndpoint || 'https://www.geoboundaries.org/api/current/gbOpen';
    this.allowExternal = config.allowExternal !== false; // defaults to true unless explicitly disabled
  }

  /**
   * Helper to perform fetch requests with rate-limiting & custom User-Agent headers
   */
  async _fetchApi(url) {
    if (!this.allowExternal) {
      throw new Error('External network providers are disabled in service configuration.');
    }

    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': this.userAgent,
          'Accept': 'application/json'
        }
      });

      if (response.status === 429) {
        throw new Error('Rate limit exceeded (HTTP 429). Please wait before requesting again.');
      }

      if (!response.ok) {
        throw new Error(`HTTP Error ${response.status}: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      throw new Error(`External provider unavailable: ${error.message}`);
    }
  }

  /**
   * 1. Boundary Lookup
   * Resolves query to structured GeoJSON boundary data
   */
  async lookupBoundary(query, options = {}) {
    const cleanQuery = query ? query.trim() : '';
    if (!cleanQuery) {
      return this._buildError(query, 'boundary', 'Query parameter is required.');
    }

    // Try Local Match first
    const localKeys = Object.keys(localBoundaries);
    const matchedKey = localKeys.find(key => key.toLowerCase() === cleanQuery.toLowerCase());

    if (matchedKey && !options.forceExternal) {
      const feature = localBoundaries[matchedKey];
      return {
        ok: true,
        query: cleanQuery,
        resultType: 'boundary',
        results: [feature],
        source: {
          name: feature.properties.source || 'Local Static Dataset',
          url: 'local',
          version: '1.0.0',
          license: feature.properties.license || 'Proprietary'
        },
        confidence: 1.0,
        warnings: []
      };
    }

    // Attempt External Resolution via geoBoundaries / Nominatim
    if (this.allowExternal && (options.forceExternal || !matchedKey)) {
      try {
        // We use Nominatim to search with polygon details
        const url = `${this.nominatimEndpoint}/search?q=${encodeURIComponent(cleanQuery)}&polygon_geojson=1&format=jsonv2&limit=5`;
        const data = await this._fetchApi(url);

        if (!data || data.length === 0) {
          return this._buildError(cleanQuery, 'boundary', `No boundaries found externally for place: ${cleanQuery}`);
        }

        // Format Nominatim results as GeoJSON features
        const results = data.map(item => {
          return {
            type: 'Feature',
            properties: {
              name: item.display_name,
              category: item.category,
              type: item.type,
              osm_id: item.osm_id,
              osm_type: item.osm_type,
              admin_level: item.address_type === 'administrative' ? 8 : null,
              source: 'OpenStreetMap Nominatim',
              license: 'ODbL'
            },
            geometry: item.geojson
          };
        }).filter(item => item.geometry !== undefined);

        if (results.length === 0) {
          return this._buildError(cleanQuery, 'boundary', `Found place, but no GeoJSON geometry was available for: ${cleanQuery}`);
        }

        return {
          ok: true,
          query: cleanQuery,
          resultType: 'boundary',
          results,
          source: {
            name: 'OpenStreetMap / Nominatim',
            url: 'https://nominatim.openstreetmap.org',
            version: 'V2',
            license: 'ODbL'
          },
          confidence: 0.85,
          warnings: ['Polygons from Nominatim are crowdsourced and may have varying geometric complexity.']
        };
      } catch (error) {
        return this._buildError(cleanQuery, 'boundary', `External provider lookup failed: ${error.message}`);
      }
    }

    return this._buildError(cleanQuery, 'boundary', `No boundary dataset found locally for: ${cleanQuery}`);
  }

  /**
   * 2. Coordinate & Place Lookup (Geocoding)
   * Resolves place name to latitude/longitude and metadata
   */
  async geocodePlace(query, options = {}) {
    const cleanQuery = query ? query.trim() : '';
    if (!cleanQuery) {
      return this._buildError(query, 'place', 'Query parameter is required.');
    }

    // Try Local Match
    const matchedPlaces = localPlaces.filter(p => 
      p.name.toLowerCase().includes(cleanQuery.toLowerCase())
    );

    if (matchedPlaces.length > 0 && !options.forceExternal) {
      const results = matchedPlaces.map(p => ({
        name: p.name,
        lat: p.lat,
        lon: p.lon,
        metadata: p.metadata
      }));

      return {
        ok: true,
        query: cleanQuery,
        resultType: 'place',
        results,
        source: {
          name: 'Local Places Dataset',
          url: 'local',
          version: '1.0.0',
          license: 'Public Domain'
        },
        confidence: results.length === 1 ? 1.0 : 0.7,
        warnings: results.length > 1 ? [`Multiple local matches found for query: ${cleanQuery}`] : []
      };
    }

    // Try External Resolution via Nominatim
    if (this.allowExternal && (options.forceExternal || matchedPlaces.length === 0)) {
      try {
        const url = `${this.nominatimEndpoint}/search?q=${encodeURIComponent(cleanQuery)}&format=jsonv2&limit=5`;
        const data = await this._fetchApi(url);

        if (!data || data.length === 0) {
          return this._buildError(cleanQuery, 'place', `No geocoding results found externally for: ${cleanQuery}`);
        }

        const results = data.map(item => ({
          name: item.display_name,
          lat: parseFloat(item.lat),
          lon: parseFloat(item.lon),
          metadata: {
            importance: item.importance,
            category: item.category,
            type: item.type,
            osm_id: item.osm_id
          }
        }));

        return {
          ok: true,
          query: cleanQuery,
          resultType: 'place',
          results,
          source: {
            name: 'OpenStreetMap / Nominatim',
            url: 'https://nominatim.openstreetmap.org',
            version: 'V2',
            license: 'ODbL'
          },
          confidence: results[0].metadata.importance || 0.6,
          warnings: []
        };
      } catch (error) {
        return this._buildError(cleanQuery, 'place', `External provider geocoding failed: ${error.message}`);
      }
    }

    return this._buildError(cleanQuery, 'place', `No places resolved locally for query: ${cleanQuery}`);
  }

  /**
   * 3. Point-in-Boundary Query
   * Detects which boundary contains the given { lat, lon }
   */
  async pointInBoundary(coordinates, options = {}) {
    const { lat, lon } = coordinates || {};
    if (lat === undefined || lon === undefined || isNaN(lat) || isNaN(lon)) {
      return this._buildError(`${lat}, ${lon}`, 'containment', 'Valid lat and lon numeric coordinates are required.');
    }

    const point = [parseFloat(lon), parseFloat(lat)];
    const containingBoundaries = [];

    // Loop through local boundaries
    for (const [name, feature] of Object.entries(localBoundaries)) {
      const geometry = feature.geometry;
      let isContained = false;

      if (geometry.type === 'Polygon') {
        isContained = this._pointInPolygon(point, geometry.coordinates);
      } else if (geometry.type === 'MultiPolygon') {
        isContained = this._pointInMultiPolygon(point, geometry.coordinates);
      }

      if (isContained) {
        containingBoundaries.push({
          name: feature.properties.name,
          properties: feature.properties
        });
      }
    }

    // Sort by admin level (higher levels like 8 (locality) come first before country 2)
    containingBoundaries.sort((a, b) => {
      const levelA = a.properties.admin_level || 99;
      const levelB = b.properties.admin_level || 99;
      return levelB - levelA; // Locality first, country last
    });

    if (containingBoundaries.length > 0 && !options.forceExternal) {
      return {
        ok: true,
        query: `${lat}, ${lon}`,
        resultType: 'containment',
        results: containingBoundaries,
        source: {
          name: 'Local Boundaries Ray-Casting',
          url: 'local',
          version: '1.0.0',
          license: 'CC-BY-4.0 / ODbL'
        },
        confidence: 0.95,
        warnings: []
      };
    }

    // Try Reverse Geocoding externally
    if (this.allowExternal && (options.forceExternal || containingBoundaries.length === 0)) {
      try {
        const url = `${this.nominatimEndpoint}/reverse?lat=${lat}&lon=${lon}&format=jsonv2`;
        const data = await this._fetchApi(url);

        if (!data || !data.address) {
          return this._buildError(`${lat}, ${lon}`, 'containment', `Reverse geocoding yielded no administrative boundaries.`);
        }

        const externalResults = [
          {
            name: data.display_name,
            properties: {
              name: data.name || data.display_name,
              address: data.address,
              osm_type: data.osm_type,
              osm_id: data.osm_id
            }
          }
        ];

        return {
          ok: true,
          query: `${lat}, ${lon}`,
          resultType: 'containment',
          results: externalResults,
          source: {
            name: 'OpenStreetMap / Nominatim Reverse Geocoding',
            url: 'https://nominatim.openstreetmap.org',
            version: 'V2',
            license: 'ODbL'
          },
          confidence: 0.8,
          warnings: ['External reverse geocoding uses text match and bounding shapes instead of precise ray-casting.']
        };
      } catch (error) {
        return this._buildError(`${lat}, ${lon}`, 'containment', `External reverse geocoding failed: ${error.message}`);
      }
    }

    return {
      ok: true,
      query: `${lat}, ${lon}`,
      resultType: 'containment',
      results: [],
      source: {
        name: 'Local Boundaries Ray-Casting',
        url: 'local',
        version: '1.0.0',
        license: 'CC-BY-4.0'
      },
      confidence: 1.0,
      warnings: ['Coordinates fall outside all locally defined polygons.']
    };
  }

  /**
   * 4. Border Adjacency Query
   * Returns bordering regions
   */
  async getAdjacentBoundaries(query, options = {}) {
    const cleanQuery = query ? query.trim() : '';
    if (!cleanQuery) {
      return this._buildError(query, 'adjacency', 'Query parameter is required.');
    }

    const localKeys = Object.keys(localAdjacency);
    const matchedKey = localKeys.find(key => key.toLowerCase() === cleanQuery.toLowerCase());

    if (matchedKey) {
      const neighbors = localAdjacency[matchedKey];
      return {
        ok: true,
        query: cleanQuery,
        resultType: 'adjacency',
        results: neighbors,
        source: {
          name: 'Local Adjacency Matrix',
          url: 'local',
          version: '1.0.0',
          license: 'Public Domain'
        },
        confidence: 0.95,
        warnings: ['Adjacency listings are based on static, simplified administrative databases.']
      };
    }

    return this._buildError(
      cleanQuery, 
      'adjacency', 
      `No adjacency listings found locally for: ${cleanQuery}. External topological border checks are not supported currently.`
    );
  }

  /**
   * 5. GeoJSON Asset Handling & Validation
   * Validates that the GeoJSON object is well-formed
   */
  validateGeoJson(fileOrObject) {
    if (!fileOrObject || typeof fileOrObject !== 'object') {
      return { ok: false, error: 'GeoJSON must be a valid, non-null Javascript Object.' };
    }

    const type = fileOrObject.type;
    const validTypes = [
      'FeatureCollection', 'Feature', 'GeometryCollection',
      'Point', 'MultiPoint', 'LineString', 'MultiLineString', 'Polygon', 'MultiPolygon'
    ];

    if (!type || !validTypes.includes(type)) {
      return { ok: false, error: `Invalid GeoJSON type. Expected one of: ${validTypes.join(', ')}` };
    }

    if (type === 'FeatureCollection') {
      if (!Array.isArray(fileOrObject.features)) {
        return { ok: false, error: 'FeatureCollection must contain a "features" array.' };
      }
      for (const feature of fileOrObject.features) {
        const validation = this.validateGeoJson(feature);
        if (!validation.ok) return validation;
      }
    }

    if (type === 'Feature') {
      if (!fileOrObject.geometry || typeof fileOrObject.geometry !== 'object') {
        return { ok: false, error: 'Feature must contain a valid "geometry" object.' };
      }
      const geomValidation = this.validateGeoJson(fileOrObject.geometry);
      if (!geomValidation.ok) return geomValidation;
    }

    if (type === 'Polygon') {
      const coords = fileOrObject.coordinates;
      if (!Array.isArray(coords)) {
        return { ok: false, error: 'Polygon must contain a "coordinates" array.' };
      }
      if (coords.length === 0 || !Array.isArray(coords[0])) {
        return { ok: false, error: 'Polygon coordinates must contain at least one linear ring array.' };
      }
      for (const ring of coords) {
        if (!Array.isArray(ring) || ring.length < 4) {
          return { ok: false, error: 'Polygon rings must contain at least 4 coordinate pairs.' };
        }
        for (const coord of ring) {
          if (!Array.isArray(coord) || coord.length < 2 || isNaN(coord[0]) || isNaN(coord[1])) {
            return { ok: false, error: 'Geometry coordinates must contain valid [longitude, latitude] number arrays.' };
          }
          const [lon, lat] = coord;
          if (lon < -180 || lon > 180 || lat < -90 || lat > 90) {
            return { ok: false, error: `Coordinates out of range: longitude must be [-180, 180], latitude [-90, 90]. Found [${lon}, ${lat}]` };
          }
        }
        // Verify ring is closed
        const first = ring[0];
        const last = ring[ring.length - 1];
        if (first[0] !== last[0] || first[1] !== last[1]) {
          return { ok: false, error: 'Polygon linear rings must be closed (first and last coordinate coordinates must match).' };
        }
      }
    }

    if (type === 'MultiPolygon') {
      const coords = fileOrObject.coordinates;
      if (!Array.isArray(coords)) {
        return { ok: false, error: 'MultiPolygon must contain a nested "coordinates" array.' };
      }
      for (const polygonCoords of coords) {
        const polyMock = { type: 'Polygon', coordinates: polygonCoords };
        const validation = this.validateGeoJson(polyMock);
        if (!validation.ok) return validation;
      }
    }

    return { ok: true };
  }

  /**
   * 6. List Datasets
   * Returns list of offline pre-loaded datasets
   */
  listAvailableDatasets() {
    return {
      ok: true,
      query: 'all',
      resultType: 'datasets',
      results: Object.keys(localBoundaries).map(name => {
        const boundary = localBoundaries[name];
        return {
          name,
          admin_level: boundary.properties.admin_level,
          iso_code: boundary.properties.iso_a2 || null,
          source: boundary.properties.source,
          license: boundary.properties.license
        };
      }),
      source: {
        name: 'Local Database index',
        url: 'local',
        version: '1.0.0',
        license: 'Public Domain'
      },
      confidence: 1.0,
      warnings: []
    };
  }

  // Ray-Casting algorithm for Polygon containment
  _pointInPolygon(point, polygonCoords) {
    const exterior = polygonCoords[0];
    if (!this._pointInRing(point, exterior)) {
      return false;
    }
    // Check interior rings (holes)
    for (let i = 1; i < polygonCoords.length; i++) {
      if (this._pointInRing(point, polygonCoords[i])) {
        return false; // falls in a hole
      }
    }
    return true;
  }

  _pointInMultiPolygon(point, multiPolygonCoords) {
    for (const polygonCoords of multiPolygonCoords) {
      if (this._pointInPolygon(point, polygonCoords)) {
        return true;
      }
    }
    return false;
  }

  _pointInRing(point, ring) {
    const [x, y] = point;
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i];
      const [xj, yj] = ring[j];
      const intersect = ((yi > y) !== (yj > y))
          && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  // Formats error messages in a structured machine-readable shape
  _buildError(query, resultType, message) {
    return {
      ok: false,
      query,
      resultType,
      results: [],
      source: {
        name: 'GeospatialService Error Handler',
        url: 'local',
        version: '1.0.0'
      },
      confidence: 0.0,
      warnings: [message]
    };
  }
}
