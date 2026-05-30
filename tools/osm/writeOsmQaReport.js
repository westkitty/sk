import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { OSM_DUNCAN_LAYOUT } from '../../smudge-rolls-duncan/src/game/world/generated/osmDuncanLayout.js';

function generateReport() {
  console.log('Generating Advanced OSM Visual QA HTML Dashboard...');

  const boxes = OSM_DUNCAN_LAYOUT.staticColliderBoxes || [];
  const roads = OSM_DUNCAN_LAYOUT.roadWaypoints || [];
  const footprints = OSM_DUNCAN_LAYOUT.buildingFootprints || [];

  // Footprint area calculation & sorting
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

  const sortedBoxes = [...analyzedBoxes].sort((a, b) => b.footprintArea - a.footprintArea);
  const top10 = sortedBoxes.slice(0, 10);

  // Statistics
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

  // Retrieve current Git commit hash
  let commitHash = 'unknown';
  try {
    commitHash = execSync('git rev-parse --short HEAD', { encoding: 'utf-8' }).trim();
  } catch (e) {}

  // Check screenshot presence on local disk
  const screenshotNames = [
    '01-spawn-overhead.png',
    '02-downtown-overhead.png',
    '03-station-overhead.png',
    '04-market-overhead.png',
    '05-landmark-overhead.png',
    '06-osm-overview-overhead.png'
  ];

  const screenshotDir = '/tmp/smores-osm-stage4';
  const screenshotsStatus = screenshotNames.map((name) => {
    const fullPath = path.join(screenshotDir, name);
    const exists = fs.existsSync(fullPath);
    return { name, exists, relativePath: `../smores-osm-stage4/${name}` };
  });

  // Check if all are present
  const allPresent = screenshotsStatus.every((s) => s.exists);

  // Read active QA metadata if present
  let urlFlags = '?osmDebug=1&osmRoads=1&osmFootprints=1&osmStats=1';
  let calibration = { offsetX: 0, offsetZ: 0, scale: 1.0, rotateDeg: 0 };
  let backgroundColor = '#1a2436';
  let visualClassification = 'PARTIAL'; // Default classification

  const metadataPath = path.join(screenshotDir, 'qa-metadata.json');
  if (fs.existsSync(metadataPath)) {
    try {
      const meta = JSON.parse(fs.readFileSync(metadataPath, 'utf-8'));
      if (meta.urlFlags) urlFlags = meta.urlFlags;
      if (meta.calibration) calibration = meta.calibration;
      if (meta.backgroundColor) backgroundColor = meta.backgroundColor;
      if (meta.classification) visualClassification = meta.classification;
    } catch (e) {
      console.error('Failed to parse qa-metadata.json:', e);
    }
  }

  // Validate classification value
  const validClassifications = ['GOOD', 'PARTIAL', 'BAD', 'NOT VERIFIED'];
  if (!validClassifications.includes(visualClassification)) {
    visualClassification = 'PARTIAL';
  }

  // Select badge class
  let badgeClass = 'badge-partial';
  if (visualClassification === 'GOOD') badgeClass = 'badge-good';
  else if (visualClassification === 'BAD') badgeClass = 'badge-bad';
  else if (visualClassification === 'NOT VERIFIED') badgeClass = 'badge-not-verified';


  // Render Table Rows
  const tableRows = top10.map((box, index) => `
    <tr>
      <td class="cell-rank">${index + 1}</td>
      <td class="cell-id"><code>${box.id}</code></td>
      <td class="cell-area">${box.footprintArea.toFixed(1)} m²</td>
      <td class="cell-dims">W: ${box.dimensions[0].toFixed(1)}m × D: ${box.dimensions[2].toFixed(1)}m × H: ${box.dimensions[1].toFixed(1)}m</td>
      <td class="cell-pos">[ ${box.position[0].toFixed(1)}, ${box.position[1].toFixed(1)}, ${box.position[2].toFixed(1)} ]</td>
    </tr>
  `).join('');

  // Render Screenshots Grid & Checklist
  const checklistHtml = screenshotsStatus.map((s) => `
    <div class="chk-item ${s.exists ? 'chk-present' : 'chk-missing'}">
      <span class="chk-icon">${s.exists ? '✓' : '✗'}</span>
      <span class="chk-name">${s.name}</span>
      <span class="chk-status">${s.exists ? 'PRESENT' : 'MISSING'}</span>
    </div>
  `).join('');

  const gridHtml = screenshotsStatus.map((s) => `
    <div class="grid-card">
      <div class="grid-card-title">${s.name}</div>
      ${s.exists
        ? `<img class="grid-img" src="${s.relativePath}" alt="${s.name}" />`
        : `<div class="grid-card-placeholder">
             <div class="placeholder-icon">📷</div>
             <div>Awaiting visual capture</div>
             <div style="font-size:0.75rem; color:var(--text-slate); margin-top:4px;">Expected under /tmp/smores-osm-stage4/</div>
           </div>`
      }
    </div>
  `).join('');

  // HTML content
  const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Advanced OSM Visual QA Dashboard - Project S'mores Katamari</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg-dark: #0f172a;
      --bg-slate: #1e293b;
      --bg-slate-light: #334155;
      --text-white: #f8fafc;
      --text-slate: #94a3b8;
      --cyan: #06b6d4;
      --cyan-light: #22d3ee;
      --magenta: #d946ef;
      --yellow: #eab308;
      --green: #10b981;
      --red: #ef4444;
      --border: rgba(255, 255, 255, 0.08);
      --glass: rgba(15, 23, 42, 0.6);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Outfit', -apple-system, sans-serif;
      background-color: var(--bg-dark);
      color: var(--text-white);
      line-height: 1.5;
      padding: 2.5rem 1.5rem;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    header {
      margin-bottom: 2.5rem;
      border-bottom: 1px solid var(--border);
      padding-bottom: 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      flex-wrap: wrap;
      gap: 1.5rem;
    }

    h1 {
      font-size: 2.5rem;
      font-weight: 800;
      letter-spacing: -0.03em;
      background: linear-gradient(135deg, #22d3ee 0%, #d946ef 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .subtitle {
      color: var(--text-slate);
      font-size: 1.1rem;
      margin-top: 0.25rem;
      font-weight: 300;
    }

    .meta-badges {
      display: flex;
      gap: 0.75rem;
      flex-wrap: wrap;
    }

    .meta-badge {
      background: var(--bg-slate);
      border: 1px solid var(--border);
      padding: 0.5rem 1rem;
      border-radius: 9999px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.85rem;
      color: var(--cyan-light);
    }

    .classification-badge {
      font-family: 'Outfit', sans-serif;
      font-weight: 800;
      color: var(--text-white);
      letter-spacing: 0.05em;
    }
    .badge-good {
      background: rgba(16, 185, 129, 0.2);
      border-color: var(--green);
      color: #6ee7b7;
    }
    .badge-partial {
      background: rgba(234, 179, 8, 0.2);
      border-color: var(--yellow);
      color: #fde047;
    }
    .badge-bad {
      background: rgba(239, 68, 68, 0.2);
      border-color: var(--red);
      color: #fca5a5;
    }
    .badge-not-verified {
      background: rgba(148, 163, 184, 0.2);
      border-color: var(--text-slate);
      color: var(--text-slate);
    }

    /* Stats Grid */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1.5rem;
      margin-bottom: 3rem;
    }

    .stat-card {
      background: var(--bg-slate);
      border: 1px solid var(--border);
      padding: 1.5rem;
      border-radius: 1rem;
      transition: transform 0.2s, border-color 0.2s;
    }

    .stat-card:hover {
      transform: translateY(-2px);
      border-color: rgba(6, 182, 212, 0.4);
    }

    .stat-label {
      font-size: 0.85rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--text-slate);
      margin-bottom: 0.5rem;
    }

    .stat-value {
      font-size: 2rem;
      font-weight: 800;
      color: var(--text-white);
      line-height: 1;
    }

    .stat-subtext {
      font-size: 0.85rem;
      color: var(--text-slate);
      margin-top: 0.5rem;
      font-family: 'JetBrains Mono', monospace;
    }

    /* Layout Split */
    .dashboard-layout {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 2rem;
      align-items: start;
    }

    @media (max-width: 950px) {
      .dashboard-layout {
        grid-template-columns: 1fr;
      }
    }

    /* Cards & Panels */
    .panel {
      background: var(--bg-slate);
      border: 1px solid var(--border);
      border-radius: 1rem;
      padding: 1.75rem;
      margin-bottom: 2rem;
    }

    .panel-title {
      font-size: 1.25rem;
      font-weight: 600;
      margin-bottom: 1.25rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      border-bottom: 1px solid rgba(255,255,255,0.05);
      padding-bottom: 0.75rem;
    }

    .panel-title::before {
      content: '';
      display: inline-block;
      width: 4px;
      height: 1.25rem;
      background-color: var(--cyan);
      border-radius: 2px;
    }

    /* Checklist */
    .checklist-wrap {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .chk-item {
      display: flex;
      align-items: center;
      padding: 0.75rem 1rem;
      border-radius: 0.5rem;
      font-size: 0.9rem;
      font-family: 'JetBrains Mono', monospace;
      border: 1px solid var(--border);
    }

    .chk-present {
      background: rgba(16, 185, 129, 0.05);
      border-color: rgba(16, 185, 129, 0.2);
    }
    .chk-missing {
      background: rgba(239, 68, 68, 0.05);
      border-color: rgba(239, 68, 68, 0.2);
    }

    .chk-icon {
      font-weight: bold;
      margin-right: 0.75rem;
      font-size: 1.1rem;
    }
    .chk-present .chk-icon { color: var(--green); }
    .chk-missing .chk-icon { color: var(--red); }

    .chk-name {
      flex-grow: 1;
      color: var(--text-white);
    }

    .chk-status {
      font-size: 0.75rem;
      font-weight: bold;
      padding: 0.15rem 0.5rem;
      border-radius: 4px;
    }
    .chk-present .chk-status { background: rgba(16, 185, 129, 0.15); color: #6ee7b7; }
    .chk-missing .chk-status { background: rgba(239, 68, 68, 0.15); color: #fca5a5; }

    /* Tables */
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.9rem;
    }

    th {
      text-align: left;
      color: var(--text-slate);
      font-weight: 600;
      padding: 0.75rem 0.5rem;
      border-bottom: 2px solid var(--border);
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    td {
      padding: 0.85rem 0.5rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.04);
      vertical-align: middle;
    }

    .cell-rank {
      font-weight: 800;
      color: var(--text-slate);
    }

    .cell-id code {
      font-family: 'JetBrains Mono', monospace;
      color: var(--cyan-light);
      background: rgba(6, 182, 212, 0.1);
      padding: 0.15rem 0.4rem;
      border-radius: 4px;
    }

    .cell-area {
      font-weight: 600;
      color: var(--text-white);
    }

    .cell-dims, .cell-pos {
      font-family: 'JetBrains Mono', monospace;
      color: var(--text-slate);
      font-size: 0.8rem;
    }

    /* Visual Screenshot Grid */
    .visual-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 1.5rem;
      margin-top: 2rem;
    }

    .grid-card {
      background: var(--bg-slate);
      border: 1px solid var(--border);
      border-radius: 0.75rem;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .grid-card-title {
      font-size: 0.85rem;
      font-family: 'JetBrains Mono', monospace;
      padding: 0.5rem 1rem;
      background: rgba(0,0,0,0.2);
      border-bottom: 1px solid var(--border);
      color: var(--text-slate);
    }

    .grid-img {
      width: 100%;
      height: 200px;
      object-fit: cover;
      display: block;
      border: 0;
      background: #000;
    }

    .grid-card-placeholder {
      height: 200px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      color: var(--text-slate);
      font-size: 0.9rem;
      background: rgba(0,0,0,0.15);
      border: 2px dashed rgba(255,255,255,0.05);
      padding: 1rem;
    }

    .placeholder-icon {
      font-size: 2.2rem;
      margin-bottom: 0.5rem;
      opacity: 0.4;
    }

    /* Parameter Table */
    .param-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .param-row {
      display: flex;
      justify-content: space-between;
      font-size: 0.9rem;
      border-bottom: 1px solid rgba(255,255,255,0.05);
      padding-bottom: 4px;
    }

    .param-label {
      color: var(--text-slate);
    }

    .param-value {
      font-family: 'JetBrains Mono', monospace;
      font-weight: 600;
      color: var(--cyan-light);
    }

    .footer {
      margin-top: 5rem;
      text-align: center;
      font-size: 0.85rem;
      color: var(--text-slate);
      border-top: 1px solid var(--border);
      padding-top: 1.5rem;
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <div>
        <h1>Advanced OSM Visual QA Dashboard</h1>
        <div class="subtitle">Phase 4 Visual Alignment and Calibration diagnostics</div>
      </div>
      <div class="meta-badges">
        <div class="meta-badge">commit: ${commitHash}</div>
        <div class="meta-badge classification-badge ${badgeClass}">
          classification: ${visualClassification}
        </div>
      </div>
    </header>

    <!-- Stats Grid -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">Static Colliders</div>
        <div class="stat-value">${boxes.length}</div>
        <div class="stat-subtext">Teal wireframe boxes</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Road Waypoints</div>
        <div class="stat-value">${roads.length}</div>
        <div class="stat-subtext">Yellow centerline paths</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Footprints (Outlines)</div>
        <div class="stat-value">${footprints.length}</div>
        <div class="stat-subtext">Magenta outline paths</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Avg Footprint Area</div>
        <div class="stat-value">${avgArea.toFixed(1)} m²</div>
        <div class="stat-subtext">Clamped H: 12.0m</div>
      </div>
    </div>

    <!-- Main split layout -->
    <div class="dashboard-layout">
      <!-- Left Column: Geometry and Top Table -->
      <div>
        <div class="panel">
          <h2 class="panel-title">Authored World Configuration</h2>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:1.5rem;">
            <div>
              <h3 style="font-size:0.95rem; color:var(--text-slate); margin-bottom:0.75rem;">Gameplay Parameters</h3>
              <div class="param-list">
                <div class="param-row"><span class="param-label">Acceleration:</span> <span class="param-value">12.5 m/s²</span></div>
                <div class="param-row"><span class="param-label">Turn Smoothing:</span> <span class="param-value">15.5</span></div>
                <div class="param-row"><span class="param-label">Collection Ratio:</span> <span class="param-value">0.92</span></div>
                <div class="param-row"><span class="param-label">Camera Follow Rig:</span> <span class="param-value">7.2x</span></div>
              </div>
            </div>
            <div>
              <h3 style="font-size:0.95rem; color:var(--text-slate); margin-bottom:0.75rem;">Visual Parameters</h3>
              <div class="param-list">
                <div class="param-row"><span class="param-label">Clear Color:</span> <span class="param-value">#1a2436</span></div>
                <div class="param-row"><span class="param-label">Fog Color:</span> <span class="param-value">#1a2436</span></div>
                <div class="param-row"><span class="param-label">Status Override:</span> <span class="param-value">devMode only</span></div>
                <div class="param-row"><span class="param-label">Reference Only:</span> <span class="param-value">True (no collision)</span></div>
              </div>
            </div>
          </div>
        </div>

        <div class="panel">
          <h2 class="panel-title">Largest Building Boxes by Footprint Area</h2>
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>OSM ID</th>
                <th>Footprint Area</th>
                <th>Dimensions</th>
                <th>Center (X, Y, Z)</th>
              </tr>
            </thead>
            <tbody>
              ${tableRows}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Right Column: QA Checklist & Active Calibration Controls -->
      <div>
        <div class="panel">
          <h2 class="panel-title">Bookmark Screenshot Checklist</h2>
          <div class="checklist-wrap">
            ${checklistHtml}
          </div>
        </div>

        <div class="panel">
          <h2 class="panel-title">Active Verification Session Metadata</h2>
          <div class="param-list">
            <div class="param-row"><span class="param-label">URL Flags:</span> <span class="param-value" style="font-size:0.75rem; word-break:break-all;">${urlFlags}</span></div>
            <div class="param-row"><span class="param-label">Background Color:</span> <span class="param-value"><code>${backgroundColor}</code></span></div>
            <div class="param-row"><span class="param-label">Calibration Offset X:</span> <span class="param-value">${calibration.offsetX}m</span></div>
            <div class="param-row"><span class="param-label">Calibration Offset Z:</span> <span class="param-value">${calibration.offsetZ}m</span></div>
            <div class="param-row"><span class="param-label">Calibration Scale:</span> <span class="param-value">${calibration.scale}x</span></div>
            <div class="param-row"><span class="param-label">Calibration Rotation:</span> <span class="param-value">${calibration.rotateDeg}°</span></div>
          </div>
          <div style="font-size:0.8rem; color:var(--text-slate); margin-top:1rem; line-height:1.4;">
            Active parameters used during visual calibration and recorded during screenshot capture.
          </div>
        </div>
      </div>
    </div>

    <!-- Visual Screenshots Section -->
    <div class="panel">
      <h2 class="panel-title">Overhead Verification Screenshots</h2>
      <div class="visual-grid">
        ${gridHtml}
      </div>
    </div>

    <div class="footer">
      <p>Project S'mores Katamari © 2026. Data compiled under Open Database License (ODbL).</p>
    </div>
  </div>
</body>
</html>`;

  const outputDir = '/tmp/smores-osm-visual-qa';
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const outputPath = path.join(outputDir, 'index.html');
  fs.writeFileSync(outputPath, htmlContent, 'utf-8');
  console.log(`Advanced Visual QA HTML report dashboard successfully written to: ${outputPath}`);
}

generateReport();
