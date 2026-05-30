import fs from 'node:fs';
import path from 'node:path';
import { XMLParser } from 'fast-xml-parser';

const CONFIG = {
  sourceFile: path.join('tools', 'osm', 'downtown_duncan.osm'),
  outputFile: path.join('smudge-rolls-duncan', 'src', 'game', 'world', 'generated', 'osmDuncanLayout.js'),
  compressionFactor: 2.5,
  origin: { lat: 48.7787, lon: -123.7079 },
  allowedHighways: ['primary', 'secondary', 'tertiary', 'residential', 'service', 'pedestrian', 'footway']
};

function localTangentPlaneProjection(lat, lon, origin) {
  const EARTH_RADIUS = 6371000;
  const deltaLat = (lat - origin.lat) * (Math.PI / 180);
  const deltaLon = (lon - origin.lon) * (Math.PI / 180);

  const z = deltaLat * EARTH_RADIUS;
  const x = deltaLon * EARTH_RADIUS * Math.cos(origin.lat * Math.PI / 180);

  return [x / CONFIG.compressionFactor, z / CONFIG.compressionFactor];
}

function toArray(value) {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function getTags(entity) {
  return toArray(entity.tag);
}

function compile() {
  if (!fs.existsSync(CONFIG.sourceFile)) {
    console.error(`Error: Source file missing at ${CONFIG.sourceFile}. Place a local Duncan OSM XML extract there before running this compiler.`);
    process.exit(1);
  }

  const rawXml = fs.readFileSync(CONFIG.sourceFile, 'utf8');
  const parser = new XMLParser({ ignoreAttributes: false });
  const jsonObj = parser.parse(rawXml);

  const nodes = {};
  const staticColliderBoxes = [];
  const roadWaypoints = [];
  const buildingFootprints = [];

  const report = {
    compiledWaysBuildings: 0,
    compiledRoadSegments: 0,
    skippedRelationsBuildings: 0,
    skippedMalformedWays: 0
  };

  for (const node of toArray(jsonObj?.osm?.node)) {
    const lat = parseFloat(node['@_lat']);
    const lon = parseFloat(node['@_lon']);

    if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;

    const [x, z] = localTangentPlaneProjection(lat, lon, CONFIG.origin);
    nodes[node['@_id']] = { x, z };
  }

  for (const way of toArray(jsonObj?.osm?.way)) {
    const tags = getTags(way);
    const isBuilding = tags.some((tag) => tag['@_k'] === 'building');
    const highwayTag = tags.find((tag) => tag['@_k'] === 'highway');

    const nodeRefs = toArray(way.nd);
    const points = nodeRefs.map((nd) => nodes[nd['@_ref']]).filter(Boolean);

    if (points.length === 0) {
      report.skippedMalformedWays++;
      continue;
    }

    if (isBuilding) {
      const xs = points.map((point) => point.x);
      const zs = points.map((point) => point.z);

      const minX = Math.min(...xs);
      const maxX = Math.max(...xs);
      const minZ = Math.min(...zs);
      const maxZ = Math.max(...zs);

      const width = maxX - minX;
      const depth = maxZ - minZ;

      if (width < 1 || depth < 1) {
        report.skippedMalformedWays++;
        continue;
      }

      buildingFootprints.push({
        id: `footprint_${way['@_id']}`,
        points: points.map((point) => [point.x, point.z])
      });

      staticColliderBoxes.push({
        id: `osm_bldg_box_${way['@_id']}`,
        type: 'BOX',
        position: [minX + width / 2, 6.0, minZ + depth / 2],
        dimensions: [width, 12.0, depth]
      });

      report.compiledWaysBuildings++;
    } else if (highwayTag && CONFIG.allowedHighways.includes(highwayTag['@_v'])) {
      roadWaypoints.push({
        id: `osm_road_${way['@_id']}`,
        type: highwayTag['@_v'],
        points: points.map((point) => [point.x, point.z])
      });

      report.compiledRoadSegments++;
    }
  }

  for (const relation of toArray(jsonObj?.osm?.relation)) {
    const tags = getTags(relation);

    if (tags.some((tag) => tag['@_k'] === 'building')) {
      report.skippedRelationsBuildings++;
    }
  }

  const outputDir = path.dirname(CONFIG.outputFile);
  fs.mkdirSync(outputDir, { recursive: true });

  const layout = {
    metadata: {
      generated: true,
      sourceFile: CONFIG.sourceFile,
      compressionFactor: CONFIG.compressionFactor,
      origin: CONFIG.origin
    },
    staticColliderBoxes,
    buildingFootprints,
    roadWaypoints,
    skippedFeatureReport: report
  };

  const outputContent = `// Generated automatically from local OSM data. Do not hand-edit.
// Data Source: © OpenStreetMap contributors under Open Database License (ODbL).

export const OSM_DUNCAN_LAYOUT = ${JSON.stringify(layout, null, 2)};
`;

  fs.writeFileSync(CONFIG.outputFile, outputContent);
  console.log(`Success! Data compiled to ${CONFIG.outputFile}`);
  console.log(JSON.stringify(report, null, 2));
}

compile();
