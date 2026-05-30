import { useMemo } from 'react';
import {
  MAPLAB_SOURCE_STATUS,
  MAPLAB_BOUNDS,
  MAPLAB_ROUTES,
  MAPLAB_ROADS,
  MAPLAB_WATER,
  MAPLAB_PARKS,
  MAPLAB_LANDMARKS,
  MAPLAB_ZONES
} from './mapLabData.js';

export default function MapLabHud() {
  const stats = useMemo(() => {
    const allGroups = [
      MAPLAB_BOUNDS,
      ...MAPLAB_ROUTES,
      ...MAPLAB_ROADS,
      ...MAPLAB_WATER,
      ...MAPLAB_PARKS,
      ...MAPLAB_LANDMARKS,
      ...MAPLAB_ZONES
    ];
    const verified = allGroups.filter(item => item.sourceStatus === 'osm').length;
    const placeholders = allGroups.filter(item => item.sourceStatus === 'placeholder').length;
    const total = allGroups.length;
    const pct = Math.round((verified / total) * 100);

    const roadStats = getGroupStats(MAPLAB_ROADS);
    const landmarkStats = getGroupStats(MAPLAB_LANDMARKS);
    const parkWaterStats = getGroupStats([...MAPLAB_PARKS, ...MAPLAB_WATER]);
    const routeStats = getGroupStats(MAPLAB_ROUTES);

    return { verified, placeholders, total, pct, roadStats, landmarkStats, parkWaterStats, routeStats };
  }, []);

  function getGroupStats(arr) {
    const v = arr.filter(item => item.sourceStatus === 'osm').length;
    return { verified: v, total: arr.length, pct: Math.round((v / arr.length) * 100) };
  }

  return (
    <div className="maplab-hud" data-maplab-hud="active">
      <div className="maplab-badge">S'mores'Katamari Map Lab</div>

      <div className="maplab-section-title">Verification Dashboard</div>

      <div className="maplab-stats-grid">
        <div className="stat-card main-pct">
          <div className="stat-value">{stats.pct}%</div>
          <div className="stat-label">Verified Data</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.verified} / {stats.total}</div>
          <div className="stat-label">Total Sourced Elements</div>
        </div>
      </div>

      <div className="maplab-section-title">Diagnostic Metrics</div>
      <dl className="maplab-metrics-list">
        <div>
          <dt>Roads & Trails</dt>
          <dd>
            <span className="count">{stats.roadStats.verified} / {stats.roadStats.total} verified</span>
            <div className="hud-mini-bar"><div className="fill" style={{ width: `${stats.roadStats.pct}%` }} /></div>
          </dd>
        </div>
        <div>
          <dt>Landmarks</dt>
          <dd>
            <span className="count">{stats.landmarkStats.verified} / {stats.landmarkStats.total} verified</span>
            <div className="hud-mini-bar"><div className="fill" style={{ width: `${stats.landmarkStats.pct}%` }} /></div>
          </dd>
        </div>
        <div>
          <dt>Parks & Water</dt>
          <dd>
            <span className="count">{stats.parkWaterStats.verified} / {stats.parkWaterStats.total} verified</span>
            <div className="hud-mini-bar"><div className="fill" style={{ width: `${stats.parkWaterStats.pct}%` }} /></div>
          </dd>
        </div>
        <div>
          <dt>Routes (Composite)</dt>
          <dd>
            <span className="count">{stats.routeStats.verified} / {stats.routeStats.total} GPX verified</span>
            <div className="hud-mini-bar"><div className="fill danger-fill" style={{ width: `${stats.routeStats.pct}%` }} /></div>
          </dd>
        </div>
      </dl>

      <div className="maplab-section-title">Workspace Warnings</div>
      <div className="maplab-warnings-box">
        <p className="warning-heading">Awaiting Verification (Placeholders):</p>
        <ul>
          <li>Stoneridge Road spawn corridor segment</li>
          <li>Cowichan Community Centre building footprint</li>
          <li>E&N Train Station & Cowichan Museum footprint</li>
          <li>City Square / Farmers' Market plaza borders</li>
        </ul>
      </div>

      <div className="maplab-hud-footer">
        <div>
          <span className="footer-label">Source Extract:</span>
          <span className="footer-val">{MAPLAB_SOURCE_STATUS.rawSourcePath.split('/').pop()}</span>
        </div>
        <div>
          <span className="footer-label">Playable Bounds:</span>
          <span className="footer-val">Gated planning box</span>
        </div>
      </div>

      <div className="maplab-compass">
        <svg viewBox="0 0 100 100" className="compass-svg">
          <circle cx="50" cy="50" r="45" className="compass-ring" />
          <line x1="50" y1="10" x2="50" y2="90" className="compass-axis" />
          <line x1="10" y1="50" x2="90" y2="50" className="compass-axis" />
          <polygon points="50,15 42,50 50,45" className="needle-north" />
          <polygon points="50,85 42,50 50,45" className="needle-south" />
          <polygon points="50,15 58,50 50,45" className="needle-north-light" />
          <polygon points="50,85 58,50 50,45" className="needle-south-light" />
          <text x="50" y="27" className="compass-text">N</text>
        </svg>
      </div>
    </div>
  );
}
