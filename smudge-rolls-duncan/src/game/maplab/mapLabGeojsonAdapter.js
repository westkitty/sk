import { convertToLocalMeters } from '../world/geoAnchors.js';

export function overpassGeometryToLine(geometry = []) {
  return geometry
    .filter((point) => Number.isFinite(point.lat) && Number.isFinite(point.lon))
    .map((point) => {
      const local = convertToLocalMeters(point.lat, point.lon);
      return [local.x, local.z];
    });
}

export function makeSourceMetadata({ sourceStatus, needsVerification, sourceNote, gameplayRole }) {
  return {
    sourceStatus,
    needsVerification,
    sourceNote,
    gameplayRole
  };
}
