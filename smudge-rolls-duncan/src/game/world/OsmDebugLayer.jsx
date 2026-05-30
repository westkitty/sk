import { useMemo } from 'react';
import * as THREE from 'three';

export default function OsmDebugLayer({ layout, settings }) {
  if (!layout || !settings) return null;

  // Render nothing unless at least one visual debug option is enabled
  const hasActiveDebug = settings.showBuildings || settings.showRoads || settings.showFootprints;
  if (!hasActiveDebug) return null;

  // 1. Memoize building boxes to display (restricted by osmLimit)
  const visibleBoxes = useMemo(() => {
    if (!settings.showBuildings || !layout.staticColliderBoxes) return [];
    return layout.staticColliderBoxes.slice(0, settings.limit);
  }, [layout.staticColliderBoxes, settings.showBuildings, settings.limit]);

  // 2. Memoize roads into a single LineSegments buffer geometry (extremely performant single draw call!)
  const roadGeometry = useMemo(() => {
    if (!settings.showRoads || !layout.roadWaypoints) return null;

    const vertices = [];
    for (const road of layout.roadWaypoints) {
      if (!road.points || road.points.length < 2) continue;
      for (let i = 0; i < road.points.length - 1; i++) {
        const p1 = road.points[i];
        const p2 = road.points[i + 1];
        // Convert [x, z] coordinates to [x, y, z] using osmYOffset
        vertices.push(p1[0], settings.yOffset, p1[1]);
        vertices.push(p2[0], settings.yOffset, p2[1]);
      }
    }

    if (vertices.length === 0) return null;

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    return geometry;
  }, [layout.roadWaypoints, settings.showRoads, settings.yOffset]);

  // 3. Memoize footprints into a single LineSegments buffer geometry (extremely performant!)
  const footprintGeometry = useMemo(() => {
    if (!settings.showFootprints || !layout.buildingFootprints) return null;

    const vertices = [];
    const limitedFootprints = layout.buildingFootprints.slice(0, settings.limit);

    for (const bldg of limitedFootprints) {
      if (!bldg.points || bldg.points.length < 2) continue;
      for (let i = 0; i < bldg.points.length - 1; i++) {
        const p1 = bldg.points[i];
        const p2 = bldg.points[i + 1];
        // Convert [x, z] coordinates to [x, y, z] using osmYOffset
        vertices.push(p1[0], settings.yOffset, p1[1]);
        vertices.push(p2[0], settings.yOffset, p2[1]);
      }
    }

    if (vertices.length === 0) return null;

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    return geometry;
  }, [layout.buildingFootprints, settings.showFootprints, settings.limit, settings.yOffset]);

  return (
    <group name="osm-debug-layer">
      {/* Building Boxes (Teal Wireframes) */}
      {settings.showBuildings && visibleBoxes.map((box) => (
        <mesh key={box.id} position={box.position}>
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
