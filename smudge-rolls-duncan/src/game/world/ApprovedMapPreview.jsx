import React from 'react';
import * as THREE from 'three';
import {
  APPROVED_PLAYABLE_BOUNDS,
  APPROVED_ROAD_CENTERLINES,
  APPROVED_ROUTE_POLYLINES,
  APPROVED_LANDMARK_FOOTPRINTS,
  APPROVED_PARK_POLYGONS,
  APPROVED_WATER_POLYGONS,
  APPROVED_PREVIEW_RENDER_GROUPS
} from './approvedMapGeometry.js';

// Helper to draw a box segment between two XZ points
function Segment({ start, end, width = 1, height = 0.05, y = 0.05, color = '#6b7280', opacity = 0.6 }) {
  const [x1, z1] = start;
  const [x2, z2] = end;
  const dx = x2 - x1;
  const dz = z2 - z1;
  const length = Math.hypot(dx, dz);
  if (length < 0.001) return null;

  const angle = Math.atan2(dz, dx);
  const midX = (x1 + x2) / 2;
  const midZ = (z1 + z2) / 2;

  return (
    <mesh position={[midX, y, midZ]} rotation={[0, -angle, 0]}>
      <boxGeometry args={[length, height, width]} />
      <meshStandardMaterial color={color} opacity={opacity} transparent roughness={0.9} />
    </mesh>
  );
}

export default function ApprovedMapPreview() {
  const config = APPROVED_PREVIEW_RENDER_GROUPS;

  return (
    <group name="approved-1to1-map-preview">
      {/* 1. Playable Bounds Box */}
      {config.bounds.enabled && (
        <group name="preview-bounds">
          {/* Transparent filled boundary base */}
          <mesh position={[
            (APPROVED_PLAYABLE_BOUNDS.nw[0] + APPROVED_PLAYABLE_BOUNDS.se[0]) / 2,
            0.01,
            (APPROVED_PLAYABLE_BOUNDS.nw[1] + APPROVED_PLAYABLE_BOUNDS.se[1]) / 2
          ]}>
            <boxGeometry args={[
              Math.abs(APPROVED_PLAYABLE_BOUNDS.se[0] - APPROVED_PLAYABLE_BOUNDS.nw[0]),
              0.02,
              Math.abs(APPROVED_PLAYABLE_BOUNDS.se[1] - APPROVED_PLAYABLE_BOUNDS.nw[1])
            ]} />
            <meshStandardMaterial color={config.bounds.color} opacity={config.bounds.opacity} transparent roughness={0.9} />
          </mesh>

          {/* Outer Boundary Edges */}
          {APPROVED_PLAYABLE_BOUNDS.corners.map((corner, i) => {
            const next = APPROVED_PLAYABLE_BOUNDS.corners[(i + 1) % 4];
            return (
              <Segment
                key={`bounds-edge-${i}`}
                start={corner}
                end={next}
                width={8}
                height={1.0}
                y={0.5}
                color={config.bounds.color}
                opacity={0.7}
              />
            );
          })}
        </group>
      )}

      {/* 2. Road Centerlines */}
      {config.roads.enabled && (
        <group name="preview-roads">
          {APPROVED_ROAD_CENTERLINES.map((road) => (
            <group key={`road-group-${road.id}`}>
              {road.points.map((pt, idx) => {
                if (idx === road.points.length - 1) return null;
                const next = road.points[idx + 1];
                return (
                  <Segment
                    key={`road-seg-${road.id}-${idx}`}
                    start={pt}
                    end={next}
                    width={road.width}
                    color={config.roads.color}
                    opacity={config.roads.opacity}
                    y={0.06}
                  />
                );
              })}
            </group>
          ))}
        </group>
      )}

      {/* 3. Progression Route Trails */}
      {config.routes.enabled && (
        <group name="preview-routes">
          {Object.values(APPROVED_ROUTE_POLYLINES).map((route) => (
            <group key={`route-group-${route.id}`}>
              {route.points.map((pt, idx) => {
                if (idx === route.points.length - 1) return null;
                const next = route.points[idx + 1];
                return (
                  <Segment
                    key={`route-seg-${route.id}-${idx}`}
                    start={pt}
                    end={next}
                    width={3.0}
                    height={0.1}
                    color={route.color === 'blue' ? '#3b82f6' : route.color === 'orange' ? '#f97316' : '#ec4899'}
                    opacity={config.routes.opacity}
                    y={0.12}
                  />
                );
              })}
            </group>
          ))}
        </group>
      )}

      {/* 4. Landmark Footprints */}
      {config.landmarks.enabled && (
        <group name="preview-landmarks">
          {APPROVED_LANDMARK_FOOTPRINTS.map((landmark) => (
            <group key={`landmark-group-${landmark.id}`} position={[landmark.center[0], 0.2, landmark.center[1]]}>
              <mesh>
                <boxGeometry args={[landmark.size[0], 0.3, landmark.size[1]]} />
                <meshStandardMaterial color={config.landmarks.color} opacity={config.landmarks.opacity} transparent roughness={0.8} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* 5. Parks Polygons */}
      {config.parks.enabled && (
        <group name="preview-parks">
          {APPROVED_PARK_POLYGONS.map((park) => (
            <group key={`park-group-${park.id}`}>
              {park.points.map((pt, idx) => {
                const next = park.points[(idx + 1) % park.points.length];
                return (
                  <Segment
                    key={`park-edge-${park.id}-${idx}`}
                    start={pt}
                    end={next}
                    width={1.5}
                    color={config.parks.color}
                    opacity={config.parks.opacity}
                    y={0.08}
                  />
                );
              })}
            </group>
          ))}
        </group>
      )}

      {/* 6. Water Boundaries */}
      {config.water.enabled && (
        <group name="preview-water">
          {APPROVED_WATER_POLYGONS.map((water) => (
            <group key={`water-group-${water.id}`}>
              {water.points.map((pt, idx) => {
                const next = water.points[(idx + 1) % water.points.length];
                return (
                  <Segment
                    key={`water-edge-${water.id}-${idx}`}
                    start={pt}
                    end={next}
                    width={2.0}
                    color={config.water.color}
                    opacity={config.water.opacity}
                    y={0.07}
                  />
                );
              })}
            </group>
          ))}
        </group>
      )}
    </group>
  );
}
