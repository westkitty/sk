import { useMemo } from 'react';
import * as THREE from 'three';

export default function OsmDebugLayer({ layout, settings }) {
  if (!layout || !settings) return null;

  // Render nothing unless at least one visual debug option is enabled
  const hasActiveDebug = settings.showBuildings || settings.showRoads || settings.showFootprints;
  if (!hasActiveDebug) return null;

  // 1. Memoize building boxes to display (restricted by osmLimit and visually calibrated)
  const visibleBoxes = useMemo(() => {
    if (!settings.showBuildings || !layout.staticColliderBoxes) return [];

    const limited = layout.staticColliderBoxes.slice(0, settings.limit);
    const angle = ((settings.rotateDeg || 0) * Math.PI) / 180;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const scale = settings.scale ?? 1.0;
    const offsetX = settings.offsetX ?? 0;
    const offsetZ = settings.offsetZ ?? 0;

    return limited.map((box) => {
      const px = box.position[0];
      const pz = box.position[2];

      // Scale around origin
      const sx = px * scale;
      const sz = pz * scale;
      // Rotate around origin
      const rx = sx * cos - sz * sin;
      const rz = sx * sin + sz * cos;
      // Translate
      const tx = rx + offsetX;
      const tz = rz + offsetZ;

      return {
        id: box.id,
        position: [tx, box.position[1], tz],
        dimensions: [box.dimensions[0] * scale, box.dimensions[1], box.dimensions[2] * scale],
        rotation: angle
      };
    });
  }, [layout.staticColliderBoxes, settings.showBuildings, settings.limit, settings.scale, settings.rotateDeg, settings.offsetX, settings.offsetZ]);

  // 2. Memoize roads into a single LineSegments buffer geometry (extremely performant single draw call!)
  const roadGeometry = useMemo(() => {
    if (!settings.showRoads || !layout.roadWaypoints) return null;

    const angle = ((settings.rotateDeg || 0) * Math.PI) / 180;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const scale = settings.scale ?? 1.0;
    const offsetX = settings.offsetX ?? 0;
    const offsetZ = settings.offsetZ ?? 0;

    const vertices = [];
    for (const road of layout.roadWaypoints) {
      if (!road.points || road.points.length < 2) continue;
      for (let i = 0; i < road.points.length - 1; i++) {
        const p1 = road.points[i];
        const p2 = road.points[i + 1];

        // Transform point 1: scale, rotate, offset
        const p1x = p1[0] * scale;
        const p1z = p1[1] * scale;
        const t1x = p1x * cos - p1z * sin + offsetX;
        const t1z = p1x * sin + p1z * cos + offsetZ;

        // Transform point 2: scale, rotate, offset
        const p2x = p2[0] * scale;
        const p2z = p2[1] * scale;
        const t2x = p2x * cos - p2z * sin + offsetX;
        const t2z = p2x * sin + p2z * cos + offsetZ;

        vertices.push(t1x, settings.yOffset, t1z);
        vertices.push(t2x, settings.yOffset, t2z);
      }
    }

    if (vertices.length === 0) return null;

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    return geometry;
  }, [layout.roadWaypoints, settings.showRoads, settings.yOffset, settings.scale, settings.rotateDeg, settings.offsetX, settings.offsetZ]);

  // 3. Memoize footprints into a single LineSegments buffer geometry (extremely performant!)
  const footprintGeometry = useMemo(() => {
    if (!settings.showFootprints || !layout.buildingFootprints) return null;

    const angle = ((settings.rotateDeg || 0) * Math.PI) / 180;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const scale = settings.scale ?? 1.0;
    const offsetX = settings.offsetX ?? 0;
    const offsetZ = settings.offsetZ ?? 0;

    const vertices = [];
    const limitedFootprints = layout.buildingFootprints.slice(0, settings.limit);

    for (const bldg of limitedFootprints) {
      if (!bldg.points || bldg.points.length < 2) continue;
      for (let i = 0; i < bldg.points.length - 1; i++) {
        const p1 = bldg.points[i];
        const p2 = bldg.points[i + 1];

        // Transform point 1: scale, rotate, offset
        const p1x = p1[0] * scale;
        const p1z = p1[1] * scale;
        const t1x = p1x * cos - p1z * sin + offsetX;
        const t1z = p1x * sin + p1z * cos + offsetZ;

        // Transform point 2: scale, rotate, offset
        const p2x = p2[0] * scale;
        const p2z = p2[1] * scale;
        const t2x = p2x * cos - p2z * sin + offsetX;
        const t2z = p2x * sin + p2z * cos + offsetZ;

        vertices.push(t1x, settings.yOffset, t1z);
        vertices.push(t2x, settings.yOffset, t2z);
      }
    }

    if (vertices.length === 0) return null;

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    return geometry;
  }, [layout.buildingFootprints, settings.showFootprints, settings.limit, settings.yOffset, settings.scale, settings.rotateDeg, settings.offsetX, settings.offsetZ]);

  return (
    <group name="osm-debug-layer">
      {/* Building Boxes (Teal Wireframes) */}
      {settings.showBuildings && visibleBoxes.map((box) => (
        <mesh key={box.id} position={box.position} rotation={[0, box.rotation || 0, 0]}>
          <boxGeometry args={box.dimensions} />
          <meshBasicMaterial
            color="#00ffcc"
            wireframe
            transparent
            opacity={settings.opacity}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Road Networks (Yellow LineSegments) */}
      {settings.showRoads && roadGeometry && (
        <lineSegments geometry={roadGeometry}>
          <lineBasicMaterial
            color="#ffcc00"
            transparent
            opacity={0.6}
            depthWrite={false}
          />
        </lineSegments>
      )}

      {/* Building Outlines (Magenta LineSegments) */}
      {settings.showFootprints && footprintGeometry && (
        <lineSegments geometry={footprintGeometry}>
          <lineBasicMaterial
            color="#ff00ff"
            transparent
            opacity={0.6}
            depthWrite={false}
          />
        </lineSegments>
      )}
    </group>
  );
}
