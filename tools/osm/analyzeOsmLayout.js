import fs from 'fs';
import path from 'path';
import { OSM_DUNCAN_LAYOUT } from '../../smudge-rolls-duncan/src/game/world/generated/osmDuncanLayout.js';

function analyze() {
  console.log('Running OSM Layout Analyzer...');

  const boxes = OSM_DUNCAN_LAYOUT.staticColliderBoxes || [];
  const roads = OSM_DUNCAN_LAYOUT.roadWaypoints || [];
  const footprints = OSM_DUNCAN_LAYOUT.buildingFootprints || [];

  // 1. Calculate footprint area for each building box: area = width * depth
  // Dimensions are: [width, height, depth]
  const analyzedBoxes = boxes.map((box) => {
    const width = box.dimensions[0];
    const depth = box.dimensions[2];
    const footprintArea = width * depth;
    return {
      id: box.id,
      position: box.position,
      dimensions: box.dimensions,
      footprintArea
    };
  });

  // Sort descending by footprint area
  const sortedBoxes = [...analyzedBoxes].sort((a, b) => b.footprintArea - a.footprintArea);
  const top10 = sortedBoxes.slice(0, 10);

  // 2. Aggregate statistics
  let totalArea = 0;
  let minArea = Infinity;
  let maxArea = -Infinity;

  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;

  for (const box of analyzedBoxes) {
    totalArea += box.footprintArea;
    if (box.footprintArea < minArea) minArea = box.footprintArea;
    if (box.footprintArea > maxArea) maxArea = box.footprintArea;

    const halfW = box.dimensions[0] / 2;
    const halfD = box.dimensions[2] / 2;
    const x = box.position[0];
    const z = box.position[2];

    if (x - halfW < minX) minX = x - halfW;
    if (x + halfW > maxX) maxX = x + halfW;
    if (z - halfD < minZ) minZ = z - halfD;
    if (z + halfD > maxZ) maxZ = z + halfD;
  }

  const avgArea = boxes.length > 0 ? totalArea / boxes.length : 0;

  // Road stats
  let totalRoadPoints = 0;
  for (const r of roads) {
    totalRoadPoints += r.points ? r.points.length : 0;
  }

  // Footprint stats
  let totalFootprintPoints = 0;
  for (const f of footprints) {
    totalFootprintPoints += f.points ? f.points.length : 0;
  }

  // Generate Report content
  const reportLines = [
    '========================================================================',
    '                  OSM DOWNTOWN DUNCAN LAYOUT ANALYSIS REPORT',
    '========================================================================',
    `Timestamp: ${new Date().toISOString()}`,
    `Source OSM File: ${OSM_DUNCAN_LAYOUT.metadata?.sourceFile || 'unknown'}`,
    `Origin Latitude: ${OSM_DUNCAN_LAYOUT.metadata?.origin?.lat || 'unknown'}`,
    `Origin Longitude: ${OSM_DUNCAN_LAYOUT.metadata?.origin?.lon || 'unknown'}`,
    '------------------------------------------------------------------------',
    'SUMMARY METRICS:',
    `- Total Static Building Boxes: ${boxes.length}`,
    `- Total Building Footprints (outlines): ${footprints.length}`,
    `- Total Road Segments: ${roads.length}`,
    `- Combined Building Bounding Extents:`,
    `    X Range: [${minX.toFixed(2)}, ${maxX.toFixed(2)}] (Width: ${(maxX - minX).toFixed(2)}m)`,
    `    Z Range: [${minZ.toFixed(2)}, ${maxZ.toFixed(2)}] (Depth: ${(maxZ - minZ).toFixed(2)}m)`,
    '------------------------------------------------------------------------',
    'FOOTPRINT AREA DIAGNOSTICS (fixed height = 12.0):',
    `- Total Footprint Area: ${totalArea.toFixed(2)} sq meters`,
    `- Average Footprint Area: ${avgArea.toFixed(2)} sq meters`,
    `- Minimum Footprint Area: ${boxes.length > 0 ? minArea.toFixed(2) : 0} sq meters`,
    `- Maximum Footprint Area: ${boxes.length > 0 ? maxArea.toFixed(2) : 0} sq meters`,
    '------------------------------------------------------------------------',
    'TOP 10 LARGEST BUILDING BOXES BY FOOTPRINT AREA:',
  ];

  top10.forEach((box, index) => {
    reportLines.push(
      ` ${index + 1}. ID: ${box.id}`,
      `    Footprint Area: ${box.footprintArea.toFixed(2)} sq m`,
      `    Dimensions: [w=${box.dimensions[0].toFixed(2)}, h=${box.dimensions[1].toFixed(2)}, d=${box.dimensions[2].toFixed(2)}]`,
      `    Center Position: [x=${box.position[0].toFixed(2)}, y=${box.position[1].toFixed(2)}, z=${box.position[2].toFixed(2)}]`
    );
  });

  reportLines.push(
    '------------------------------------------------------------------------',
    'GEOMETRY DENSITY:',
    `- Total Road Waypoints processed: ${totalRoadPoints}`,
    `- Total Building Footprint Waypoints processed: ${totalFootprintPoints}`,
    '========================================================================'
  );

  const reportContent = reportLines.join('\n');

  // Create target directory if it doesn't exist
  const outputDir = '/tmp/smores-osm-visual-qa';
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const outputPath = path.join(outputDir, 'osm-layout-analysis.txt');
  fs.writeFileSync(outputPath, reportContent, 'utf-8');
  console.log(`Layout analysis report successfully written to: ${outputPath}`);
  console.log(reportContent);
}

analyze();
