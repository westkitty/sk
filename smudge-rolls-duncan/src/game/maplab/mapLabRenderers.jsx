import { useMemo } from 'react';
import * as THREE from 'three';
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
  blue: '#2563eb',
  orange: '#f97316',
  pink: '#ec4899'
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

function Label({ position, children }) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const context = canvas.getContext('2d');
    context.fillStyle = 'rgba(255, 248, 231, 0.92)';
    context.strokeStyle = 'rgba(23, 32, 42, 0.35)';
    context.lineWidth = 6;
    context.beginPath();
    context.roundRect(8, 8, 496, 112, 16);
    context.fill();
    context.stroke();
    context.fillStyle = '#17202a';
    context.font = '700 28px system-ui, sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    const words = String(children).split(' ');
    const lines = [''];
    for (const word of words) {
      const candidate = `${lines[lines.length - 1]} ${word}`.trim();
      if (context.measureText(candidate).width > 440 && lines.length < 3) {
        lines.push(word);
      } else {
        lines[lines.length - 1] = candidate;
      }
    }
    lines.forEach((line, index) => {
      context.fillText(line, 256, 44 + index * 30);
    });
    const nextTexture = new THREE.CanvasTexture(canvas);
    nextTexture.needsUpdate = true;
    return nextTexture;
  }, [children]);

  return (
    <sprite position={[position[0], 24, position[1] + 38]} scale={[185, 46, 1]}>
      <spriteMaterial map={texture} transparent depthWrite={false} />
    </sprite>
  );
}

export function MapLabPlanningGeometry() {
  const boundsPoints = MAPLAB_BOUNDS.points;
  const minX = Math.min(...boundsPoints.map(([x]) => x));
  const maxX = Math.max(...boundsPoints.map(([x]) => x));
  const minZ = Math.min(...boundsPoints.map(([, z]) => z));
  const maxZ = Math.max(...boundsPoints.map(([, z]) => z));
  const center = [(minX + maxX) / 2, (minZ + maxZ) / 2];

  return (
    <group name="smores-map-lab-clean-planning-scene">
      <mesh position={[center[0], -0.08, center[1]]} receiveShadow>
        <boxGeometry args={[maxX - minX + 180, 0.06, maxZ - minZ + 180]} />
        <meshStandardMaterial color="#e7e3d5" roughness={0.96} />
      </mesh>

      <Polygon points={boundsPoints} y={0} color="#f8fafc" opacity={0.42} />
      <Polyline points={[...boundsPoints, boundsPoints[0]]} width={12} y={1.2} color="#111827" opacity={0.86} height={1.8} />

      <group name="maplab-zones">
        {MAPLAB_ZONES.map((zone) => (
          <mesh key={zone.id} position={[zone.center[0], 0.18, zone.center[1]]}>
            <boxGeometry args={[zone.size[0], 0.06, zone.size[1]]} />
            <meshStandardMaterial color="#f4d06f" transparent opacity={zone.sourceStatus === 'osm' ? 0.16 : 0.1} roughness={0.9} />
          </mesh>
        ))}
      </group>

      <group name="maplab-water">
        {MAPLAB_WATER.map((water) => (
          <group key={water.id}>
            {water.points.length >= 3 && <Polygon points={water.points} y={0.28} color="#4aa8db" opacity={0.34} />}
            <Polyline points={water.points} width={9} y={0.55} color="#1d75aa" opacity={0.7} height={0.08} />
          </group>
        ))}
      </group>

      <group name="maplab-parks">
        {MAPLAB_PARKS.map((park) => (
          <group key={park.id}>
            <Polygon points={park.points} y={0.42} color="#6fae6c" opacity={0.36} />
            <Polyline points={[...park.points, park.points[0]]} width={4} y={0.72} color="#2f7d4b" opacity={0.82} height={0.08} />
          </group>
        ))}
      </group>

      <group name="maplab-roads">
        {MAPLAB_ROADS.map((road) => (
          <group key={road.id}>
            <Polyline points={road.points} width={road.width} y={0.95} color={road.sourceStatus === 'osm' ? '#4b5563' : '#7c6f64'} opacity={0.88} height={0.1} />
          </group>
        ))}
      </group>

      <group name="maplab-routes">
        {MAPLAB_ROUTES.map((route) => (
          <group key={route.id} name={`maplab-route-${route.color}`}>
            <Polyline points={route.points} width={18} y={1.45} color={ROUTE_COLORS[route.color]} opacity={0.72} height={0.16} />
          </group>
        ))}
      </group>

      <group name="maplab-landmarks">
        {MAPLAB_LANDMARKS.map((landmark) => (
          <group key={landmark.id} position={[landmark.center[0], 2.1, landmark.center[1]]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[landmark.size[0], landmark.sourceStatus === 'osm' ? 5 : 3, landmark.size[1]]} />
              <meshStandardMaterial color={landmark.sourceStatus === 'osm' ? '#e0b342' : '#d7a36c'} transparent opacity={0.92} roughness={0.82} />
            </mesh>
          </group>
        ))}
      </group>

      {MAPLAB_LANDMARKS.map((landmark) => (
        <Label key={`label-${landmark.id}`} position={landmark.center}>
          {landmark.label}
        </Label>
      ))}
    </group>
  );
}
