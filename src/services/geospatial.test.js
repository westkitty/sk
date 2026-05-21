import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GeospatialService } from './geospatial.js';

describe('Geospatial Boundaries & Maps Service Tests', () => {
  let geoService;

  beforeEach(() => {
    // Reset global fetch mocks and instantiate service
    vi.restoreAllMocks();
    geoService = new GeospatialService({ allowExternal: true });
  });

  // Test 1: Known Country Lookup (Local)
  it('should lookup a known local country boundary (Canada)', async () => {
    const response = await geoService.lookupBoundary('Canada');
    expect(response.ok).toBe(true);
    expect(response.resultType).toBe('boundary');
    expect(response.results.length).toBe(1);
    expect(response.results[0].properties.name).toBe('Canada');
    expect(response.results[0].geometry.type).toBe('Polygon');
    expect(response.confidence).toBe(1.0);
  });

  // Test 2: Known State/Province Lookup (Local)
  it('should lookup a known local province boundary (British Columbia)', async () => {
    const response = await geoService.lookupBoundary('British Columbia');
    expect(response.ok).toBe(true);
    expect(response.results.length).toBe(1);
    expect(response.results[0].properties.name).toBe('British Columbia');
    expect(response.results[0].properties.admin_level).toBe(4);
  });

  // Test 3: Ambiguous Place Name Geocoding (Local & Mocked External)
  it('should handle local place resolving and support multiple results', async () => {
    const response = await geoService.geocodePlace('Duncan');
    expect(response.ok).toBe(true);
    expect(response.resultType).toBe('place');
    // "Duncan" matches "6030 Stoneridge Rd" (locality: Duncan), "Evans Park" (locality: Duncan), etc.
    expect(response.results.length).toBeGreaterThanOrEqual(1);
    expect(response.results[0].metadata.locality).toBe('Duncan');
  });

  // Test 4: Invalid Place Name (Local & External Mock)
  it('should gracefully handle completely invalid or unknown place queries', async () => {
    // Mock fetch for external Nominatim to return empty array
    global.fetch = vi.fn().mockImplementation(() =>
      Promise.resolve({
        ok: true,
        status: 200,
        json: () => Promise.resolve([])
      })
    );

    const response = await geoService.geocodePlace('NonexistentPlaceXYZ123');
    expect(response.ok).toBe(false);
    expect(response.results).toEqual([]);
    expect(response.warnings.length).toBeGreaterThan(0);
    expect(response.warnings[0]).toContain('No geocoding results found externally');
  });

  // Test 5: Point-in-Polygon containment (Coordinate inside Canada/BC/Duncan)
  it('should resolve that coordinate for Stoneridge Rd lies inside Duncan, BC, and Canada', async () => {
    // 6030 Stoneridge Rd is: lat: 48.790595, lon: -123.738125
    const response = await geoService.pointInBoundary({ lat: 48.790595, lon: -123.738125 });
    expect(response.ok).toBe(true);
    expect(response.resultType).toBe('containment');
    expect(response.results.length).toBeGreaterThanOrEqual(2); // Should be inside Duncan, BC, and Canada!
    
    const names = response.results.map(r => r.name);
    expect(names).toContain('Duncan');
    expect(names).toContain('British Columbia');
    expect(names).toContain('Canada');
  });

  // Test 6: Point outside known boundaries
  it('should verify coordinates outside Canada fall into no local boundaries', async () => {
    // New York coordinates: lat: 40.7128, lon: -74.0060 (Outside Canada)
    // We disable external lookup in config to test strictly local boundaries
    const localOnlyService = new GeospatialService({ allowExternal: false });
    const response = await localOnlyService.pointInBoundary({ lat: 40.7128, lon: -74.0060 });
    expect(response.ok).toBe(true);
    expect(response.results).toEqual([]);
    expect(response.warnings[0]).toContain('fall outside all locally defined polygons');
  });

  // Test 7: Adjacency Lookup
  it('should retrieve correct border adjacency mapping for Canada', async () => {
    const response = await geoService.getAdjacentBoundaries('Canada');
    expect(response.ok).toBe(true);
    expect(response.resultType).toBe('adjacency');
    expect(response.results).toContain('United States');
  });

  // Test 8: GeoJSON validation (Malformed and Correct Geometries)
  it('should validate and identify well-formed and malformed GeoJSON', () => {
    // 8.1: Well-formed polygon
    const validPolygon = {
      type: 'Polygon',
      coordinates: [
        [
          [-10.0, -10.0],
          [10.0, -10.0],
          [10.0, 10.0],
          [-10.0, 10.0],
          [-10.0, -10.0] // Closed ring
        ]
      ]
    };
    const validResult = geoService.validateGeoJson(validPolygon);
    expect(validResult.ok).toBe(true);

    // 8.2: Malformed (non-closed ring)
    const unclosedPolygon = {
      type: 'Polygon',
      coordinates: [
        [
          [-10.0, -10.0],
          [10.0, -10.0],
          [10.0, 10.0],
          [-10.0, 10.0] // Not closed!
        ]
      ]
    };
    const unclosedResult = geoService.validateGeoJson(unclosedPolygon);
    expect(unclosedResult.ok).toBe(false);
    expect(unclosedResult.error).toContain('must be closed');

    // 8.3: Coordinate out of bounds
    const outOfBoundsPolygon = {
      type: 'Polygon',
      coordinates: [
        [
          [-200.0, -10.0], // Out of bounds longitude!
          [10.0, -10.0],
          [10.0, 10.0],
          [-200.0, 10.0],
          [-200.0, -10.0]
        ]
      ]
    };
    const oobResult = geoService.validateGeoJson(outOfBoundsPolygon);
    expect(oobResult.ok).toBe(false);
    expect(oobResult.error).toContain('longitude must be [-180, 180]');
  });

  // Test 9: External provider failure / Rate Limiting (HTTP 429)
  it('should handle rate limiting (HTTP 429) from external APIs gracefully', async () => {
    global.fetch = vi.fn().mockImplementation(() =>
      Promise.resolve({
        ok: false,
        status: 429,
        statusText: 'Too Many Requests'
      })
    );

    const response = await geoService.lookupBoundary('SomeExternalCountry', { forceExternal: true });
    expect(response.ok).toBe(false);
    expect(response.results).toEqual([]);
    expect(response.warnings[0]).toContain('Rate limit exceeded');
  });

  // Test 10: No-secret leakage in configuration or logs
  it('should verify config variables or endpoints do not leak private details', () => {
    const config = {
      userAgent: 'SmoresKatamari/1.0',
      apiKey: 'SECRET_API_KEY_12345'
    };
    const privateService = new GeospatialService(config);
    expect(privateService.userAgent).toBe('SmoresKatamari/1.0');
    // Confirm service doesn't store API keys in public properties or string representations
    const str = JSON.stringify(privateService);
    expect(str).not.toContain('SECRET_API_KEY_12345');
  });
});
