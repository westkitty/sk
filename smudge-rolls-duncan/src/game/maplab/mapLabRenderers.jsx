import { useMemo } from 'react';
import * as THREE from 'three';
import { Html } from '@react-three/drei';
import {
  MAPLAB_BOUNDS,
  MAPLAB_LANDMARKS,
  MAPLAB_PARKS,
  MAPLAB_ROADS,
  MAPLAB_ROUTES,
  MAPLAB_WATER,
  MAPLAB_ZONES
} from './mapLabData.js';

const ROUTE_COLORS = {
  blue: '#00e5ff',
  orange: '#ff6a00',
  pink: '#ff007f'
};

function Segment({ start, end, width, y, color, opacity = 1, height = 0.08 }) {
  const [x1, z1] = start;
  const [x2, z2] = end;
  const dx = x2 - x1;
  const dz = z2 - z1;
  const length = Math.hypot(dx, dz);
  if (length < 0.001) return null;

  return (
    <mesh position={[(x1 + x2) / 2, y, (z1 + z2) / 2]} rotation={[0, -Math.atan2(dz, dx), 0]}>
      <boxGeometry args={[length, height, width]} />
      <meshStandardMaterial color={color} transparent opacity={opacity} roughness={0.86} />
    </mesh>
  );
}

function Polyline({ points, width, y, color, opacity, height }) {
  return points.slice(0, -1).map((start, index) => (
    <Segment
      key={`${start[0]}-${start[1]}-${index}`}
      start={start}
      end={points[index + 1]}
      width={width}
      y={y}
      color={color}
      opacity={opacity}
      height={height}
    />
  ));
}

function polygonGeometry(points) {
  const shape = new THREE.Shape(points.map(([x, z]) => new THREE.Vector2(x, z)));
  return new THREE.ShapeGeometry(shape);
}

function Polygon({ points, y, color, opacity }) {
  const geometry = polygonGeometry(points);
  return (
    <mesh geometry={geometry} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
      <meshStandardMaterial color={color} transparent opacity={opacity} side={THREE.DoubleSide} roughness={0.9} />
    </mesh>
  );
}

function Label({ position, children, landmark, isDebug }) {
  const isPlaceholder = landmark.sourceStatus === 'placeholder';
  return (
    <Html
      position={[position[0], 8, position[1]]}
      center
      distanceFactor={800}
      style={{ pointerEvents: 'none' }}
    >
      <div className={`maplab-3d-label ${isPlaceholder ? 'is-placeholder' : 'is-verified'}`}>
        <div className="label-title">
          {children}
          {isPlaceholder && <span className="placeholder-badge">?</span>}
        </div>
        {isDebug && (
          <div className="label-debug-box">
            <div>ID: <code>{landmark.id}</code></div>
            <div>Role: <code>{landmark.gameplayRole}</code></div>
            <div>Source: {landmark.sourceStatus.toUpperCase()}</div>
            <div>Coord: {position[0].toFixed(0)}m, {position[1].toFixed(0)}m</div>
          </div>
        )}
      </div>
    </Html>
  );
}

export function MapLabPlanningGeometry() {
  const boundsPoints = MAPLAB_BOUNDS.points;
  const minX = Math.min(...boundsPoints.map(([x]) => x));
  const maxX = Math.max(...boundsPoints.map(([x]) => x));
  const minZ = Math.min(...boundsPoints.map(([, z]) => z));
  const maxZ = Math.max(...boundsPoints.map(([, z]) => z));
  const center = [(minX + maxX) / 2, (minZ + maxZ) / 2];

  const isDebug = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('mapLabDebug') === '1' || params.get('mapLabDebug') === 'true';
  }, []);

  return (
    <group name="smores-map-lab-clean-planning-scene">
      <gridHelper
        args={[Math.max(maxX - minX, maxZ - minZ) + 1000, 60, '#334155', '#1e293b']}
        position={[center[0], 0.01, center[1]]}
      />

      <mesh position={[center[0], -0.08, center[1]]} receiveShadow>
        <boxGeometry args={[maxX - minX + 500, 0.06, maxZ - minZ + 500]} />
        <meshStandardMaterial color="#0b0f17" roughness={0.96} />
      </mesh>

      <Polygon points={boundsPoints} y={0.05} color="#0f172a" opacity={0.5} />

      <Polyline points={[...boundsPoints, boundsPoints[0]]} width={18} y={1.2} color="#00f0ff" opacity={0.8} height={2.2} />

      <group position={[0, 0.1, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[14, 16, 32]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.8} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2, 4, 32]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.9} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[120, 0.05, 1.2]} />
          <meshBasicMaterial color="#ef4444" transparent opacity={0.6} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.2, 0.05, 120]} />
          <meshBasicMaterial color="#3b82f6" transparent opacity={0.6} />
        </mesh>
      </group>

      <group name="maplab-zones">
        {MAPLAB_ZONES.map((zone) => (
          <mesh key={zone.id} position={[zone.center[0], 0.18, zone.center[1]]}>
            <boxGeometry args={[zone.size[0], 0.06, zone.size[1]]} />
            <meshStandardMaterial color={zone.sourceStatus === 'osm' ? '#1e293b' : '#334155'} transparent opacity={0.25} roughness={0.9} />
          </mesh>
        ))}
      </group>

      <group name="maplab-water">
        {MAPLAB_WATER.map((water) => (
          <group key={water.id}>
            {water.points.length >= 3 && <Polygon points={water.points} y={0.28} color="#0284c7" opacity={0.34} />}
            <Polyline points={water.points} width={12} y={0.55} color="#0284c7" opacity={0.7} height={0.08} />
          </group>
        ))}
      </group>

      <group name="maplab-parks">
        {MAPLAB_PARKS.map((park) => (
          <group key={park.id}>
            <Polygon points={park.points} y={0.42} color="#047857" opacity={0.3} />
            <Polyline points={[...park.points, park.points[0]]} width={6} y={0.72} color="#059669" opacity={0.8} height={0.08} />
          </group>
        ))}
      </group>

      <group name="maplab-roads">
        {MAPLAB_ROADS.map((road) => {
          const isOsm = road.sourceStatus === 'osm';
          return (
            <group key={road.id}>
              <Polyline
                points={road.points}
                width={road.width}
                y={0.95}
                color={isOsm ? '#334155' : '#475569'}
                opacity={isOsm ? 0.9 : 0.55}
                height={0.1}
              />
            </group>
          );
        })}
      </group>

      <group name="maplab-routes">
        {MAPLAB_ROUTES.map((route) => (
          <group key={route.id} name={`maplab-route-${route.color}`}>
            <Polyline points={route.points} width={26} y={1.45} color={ROUTE_COLORS[route.color]} opacity={0.8} height={0.18} />
          </group>
        ))}
      </group>

      <group name="maplab-landmarks">
        {MAPLAB_LANDMARKS.map((landmark) => {
          const isOsm = landmark.sourceStatus === 'osm';
          const color = isOsm ? '#10b981' : '#f97316';
          const height = isOsm ? 8 : 4;
          return (
            <group key={landmark.id} position={[landmark.center[0], height / 2, landmark.center[1]]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[landmark.size[0], height, landmark.size[1]]} />
                <meshStandardMaterial
                  color={color}
                  transparent
                  opacity={isOsm ? 0.35 : 0.2}
                  roughness={0.8}
                />
              </mesh>
              <mesh>
                <boxGeometry args={[landmark.size[0] + 0.5, height + 0.5, landmark.size[1] + 0.5]} />
                <meshBasicMaterial
                  color={color}
                  wireframe
                  transparent
                  opacity={0.85}
                />
              </mesh>
            </group>
          );
        })}
      </group>

      <group position={[minX + 350, 0.1, maxZ - 120]}>
        <mesh>
          <boxGeometry args={[500, 0.4, 10]} />
          <meshBasicMaterial color="#1e293b" />
        </mesh>
        <mesh position={[-250, 0.3, 0]}>
          <boxGeometry args={[4, 1.4, 12]} />
          <meshBasicMaterial color="#00f0ff" />
        </mesh>
        <mesh position={[250, 0.3, 0]}>
          <boxGeometry args={[4, 1.4, 12]} />
          <meshBasicMaterial color="#00f0ff" />
        </mesh>
        <mesh position={[0, 0.3, 0]}>
          <boxGeometry args={[4, 1.4, 12]} />
          <meshBasicMaterial color="#00f0ff" />
        </mesh>
        <Html center position={[0, 4, 0]}>
          <div className="maplab-scale-label">500 METERS</div>
        </Html>
      </group>

      {MAPLAB_LANDMARKS.map((landmark) => (
        <Label
          key={`label-${landmark.id}`}
          position={landmark.center}
          landmark={landmark}
          isDebug={isDebug}
        >
          {landmark.label}
        </Label>
      ))}
    </group>
  );
}
