import fs from 'fs';
import path from 'path';
import { OSM_DUNCAN_LAYOUT } from '../../smudge-rolls-duncan/src/game/world/generated/osmDuncanLayout.js';

function generateReport() {
  console.log('Generating OSM Visual QA HTML Dashboard...');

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

  // HTML content
  const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>OSM Visual QA Dashboard - Project S'mores Katamari</title>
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
      max-width: 1100px;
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

    .meta-badge {
      background: var(--bg-slate);
      border: 1px solid var(--border);
      padding: 0.5rem 1rem;
      border-radius: 9999px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.85rem;
      color: var(--cyan-light);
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

    /* Grid Layout */
    .dashboard-layout {
      display: grid;
      grid-template-columns: 3fr 2fr;
      gap: 2rem;
      align-items: start;
    }

    @media (max-width: 900px) {
      .dashboard-layout {
        grid-template-columns: 1fr;
      }
    }

    /* Cards */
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

    tr:hover td {
      background-color: rgba(255,255,255,0.02);
    }

    .cell-rank {
      font-weight: 800;
      color: var(--text-slate);
      width: 30px;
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

    /* Testing Guide & URL flags */
    .param-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .param-item {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      border-left: 3px solid var(--bg-slate-light);
      padding-left: 0.75rem;
    }

    .param-item.enabled-cyan {
      border-left-color: var(--cyan);
    }
    .param-item.enabled-magenta {
      border-left-color: var(--magenta);
    }
    .param-item.enabled-yellow {
      border-left-color: var(--yellow);
    }

    .param-name {
      font-family: 'JetBrains Mono', monospace;
      font-weight: 700;
      font-size: 0.95rem;
      color: var(--text-white);
    }

    .param-name span {
      font-weight: 400;
      font-size: 0.8rem;
      color: var(--text-slate);
    }

    .param-desc {
      font-size: 0.85rem;
      color: var(--text-slate);
    }

    /* Instructions & URL Copy */
    .copy-box {
      background: var(--bg-dark);
      border: 1px solid var(--border);
      border-radius: 0.5rem;
      padding: 1rem;
      margin-top: 1rem;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.85rem;
      position: relative;
    }

    .copy-label {
      font-size: 0.7rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--cyan-light);
      margin-bottom: 0.5rem;
      font-family: 'Outfit', sans-serif;
    }

    .copy-url {
      color: #38bdf8;
      word-break: break-all;
    }

    .step-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      font-size: 0.9rem;
      color: #cbd5e1;
      padding-left: 1.25rem;
      margin-top: 0.75rem;
    }

    .step-list li {
      margin-bottom: 0.25rem;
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
        <h1>OSM Visual QA Dashboard</h1>
        <div class="subtitle">Diagnostic validation for Downtown Duncan debug overlay</div>
      </div>
      <div class="meta-badge">
        source: ${OSM_DUNCAN_LAYOUT.metadata?.sourceFile || 'downtown_duncan.osm'}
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
        <div class="stat-subtext">Yellow line segments</div>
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

    <!-- Dashboard layout split -->
    <div class="dashboard-layout">
      <!-- Left Column: Largest Buildings Table -->
      <div>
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

      <!-- Right Column: QA testing URL flags and instructions -->
      <div>
        <div class="panel">
          <h2 class="panel-title">Debug Query Parameters</h2>
          <div class="param-list">
            <div class="param-item enabled-cyan">
              <div class="param-name">?osmDebug=1 <span>(Boolean)</span></div>
              <div class="param-desc">Renders compiled teal wireframe box colliders for all buildings.</div>
            </div>
            <div class="param-item enabled-yellow">
              <div class="param-name">?osmRoads=1 <span>(Boolean)</span></div>
              <div class="param-desc">Renders yellow road centerline routes compiled from OSM highway data.</div>
            </div>
            <div class="param-item enabled-magenta">
              <div class="param-name">?osmFootprints=1 <span>(Boolean)</span></div>
              <div class="param-desc">Renders magenta outlines representing the raw parsed building footprint paths.</div>
            </div>
            <div class="param-item">
              <div class="param-name">?osmStats=1 <span>(Boolean)</span></div>
              <div class="param-desc">Displays a floating dark glassmorphic diagnostics HUD overlay in the top-right corner.</div>
            </div>
            <div class="param-item">
              <div class="param-name">?osmLimit=[0-5000] <span>(Number, default 2500)</span></div>
              <div class="param-desc">Clamps the total number of rendered building shapes for performance safety.</div>
            </div>
            <div class="param-item">
              <div class="param-name">?osmOpacity=[0.05-0.8] <span>(Number, default 0.25)</span></div>
              <div class="param-desc">Configures the visual opacity of wireframe building boxes.</div>
            </div>
            <div class="param-item">
              <div class="param-name">?osmYOffset=[0.01-2.0] <span>(Number, default 0.15)</span></div>
              <div class="param-desc">Sets the vertical offset above the terrain layer for roads and footprint lines.</div>
            </div>
          </div>
        </div>

        <div class="panel">
          <h2 class="panel-title">Local QA Testing Process</h2>
          <ol class="step-list">
            <li>Ensure the local dev server is running (e.g. <code>npm run dev</code>).</li>
            <li>Copy and open the diagnostic URL below in your web browser.</li>
            <li>Navigate to the secrets-unlocked menu or tap the star badges to trigger <strong>Dev Mode</strong>.</li>
            <li>Use the tripled fly camera speed (<strong>WASD / mouse drag</strong>) to quickly glide through the world and audit the overlay center alignment relative to manually authored buildings.</li>
          </ol>

          <div class="copy-box">
            <div class="copy-label">Diagnostic URL (all debug layers active)</div>
            <span class="copy-url">http://localhost:5173/?osmDebug=1&osmRoads=1&osmFootprints=1&osmStats=1</span>
          </div>
        </div>
      </div>
    </div>

    <div class="footer">
      <p>Project S'mores Katamari © 2026. Data extracted and compiled under Open Database License (ODbL).</p>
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
  console.log(`Visual QA HTML report dashboard successfully written to: ${outputPath}`);
}

generateReport();
