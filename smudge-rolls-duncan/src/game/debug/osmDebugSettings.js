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

  // Parse offsetX (clamp to [-200, 200], default 0)
  let offsetX = 0;
  const offsetXStr = params.get('osmOffsetX');
  if (offsetXStr !== null) {
    const val = parseFloat(offsetXStr);
    if (!isNaN(val)) {
      offsetX = Math.max(-200, Math.min(200, val));
    }
  }

  // Parse offsetZ (clamp to [-200, 200], default 0)
  let offsetZ = 0;
  const offsetZStr = params.get('osmOffsetZ');
  if (offsetZStr !== null) {
    const val = parseFloat(offsetZStr);
    if (!isNaN(val)) {
      offsetZ = Math.max(-200, Math.min(200, val));
    }
  }

  // Parse scale (clamp to [0.5, 2.0], default 1.0)
  let scale = 1.0;
  const scaleStr = params.get('osmScale');
  if (scaleStr !== null) {
    const val = parseFloat(scaleStr);
    if (!isNaN(val)) {
      scale = Math.max(0.5, Math.min(2.0, val));
    }
  }

  // Parse rotateDeg (clamp to [-180, 180], default 0)
  let rotateDeg = 0;
  const rotateDegStr = params.get('osmRotateDeg');
  if (rotateDegStr !== null) {
    const val = parseFloat(rotateDegStr);
    if (!isNaN(val)) {
      rotateDeg = Math.max(-180, Math.min(180, val));
    }
  }

  return {
    showBuildings: osmDebug,
    showRoads: osmRoads,
    showFootprints: osmFootprints,
    showStats: osmStats,
    limit,
    opacity,
    yOffset,
    offsetX,
    offsetZ,
    scale,
    rotateDeg
  };
}
