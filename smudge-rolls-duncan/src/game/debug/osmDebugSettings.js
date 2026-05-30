export function getOsmDebugSettings(search = '') {
  const params = new URLSearchParams(search);

  const osmDebug = params.get('osmDebug') === '1';
  const osmRoads = params.get('osmRoads') === '1';
  const osmFootprints = params.get('osmFootprints') === '1';
  const osmStats = params.get('osmStats') === '1';

  // Parse limit (clamp to [0, 5000], default 2500)
  let limit = 2500;
  const limitStr = params.get('osmLimit');
  if (limitStr !== null) {
    const val = parseInt(limitStr, 10);
    if (!isNaN(val)) {
      limit = Math.max(0, Math.min(5000, val));
    }
  }

  // Parse opacity (clamp to [0.05, 0.8], default 0.25)
  let opacity = 0.25;
  const opacityStr = params.get('osmOpacity');
  if (opacityStr !== null) {
    const val = parseFloat(opacityStr);
    if (!isNaN(val)) {
      opacity = Math.max(0.05, Math.min(0.8, val));
    }
  }

  // Parse yOffset (clamp to [0.01, 2.0], default 0.15)
  let yOffset = 0.15;
  const yOffsetStr = params.get('osmYOffset');
  if (yOffsetStr !== null) {
    const val = parseFloat(yOffsetStr);
    if (!isNaN(val)) {
      yOffset = Math.max(0.01, Math.min(2.0, val));
    }
  }

  return {
    showBuildings: osmDebug,
    showRoads: osmRoads,
    showFootprints: osmFootprints,
    showStats: osmStats,
    limit,
    opacity,
    yOffset
  };
}
