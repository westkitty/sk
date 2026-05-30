import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ITEM_DEFINITIONS, createGeometry } from './items/itemCatalog.js';
import { collectDynamicItem } from '../physics/collectionSystem.js';

const trafficRoutes = [
  { id: 'downtown-loop-1', x: -48, z0: -82, z1: 88, lane: -2.2, speed: 10.5, color: '#dc5d4c' },
  { id: 'downtown-loop-2', x: -34, z0: 90, z1: -76, lane: 2.2, speed: 8.8, color: '#4f83a7' },
  { id: 'centre-loop-1', x: 86, z0: -118, z1: 48, lane: -2.4, speed: 9.4, color: '#e5b94f' },
  { id: 'centre-loop-2', x: 112, z0: 42, z1: -126, lane: 2.4, speed: 7.9, color: '#7b6db5' },
  { id: 'station-loop', x: 24, z0: 124, z1: -32, lane: -2, speed: 6.8, color: '#66a06f' }
];

const tempPos = new THREE.Vector3();

export default function MovingTraffic({ playerRef, itemsRef, onCollect }) {
  const carGeometry = useMemo(() => createGeometry('car'), []);
  const carsRef = useRef(trafficRoutes.map((route, index) => ({
    ...route,
    phase: index * 0.19,
    collected: false
  })));

  useFrame((_, dt) => {
    const player = playerRef.current;
    if (!player) return;
    const carDef = ITEM_DEFINITIONS.parked_car;

    for (const car of carsRef.current) {
      if (car.collected) continue;
      car.phase = (car.phase + dt * car.speed / Math.abs(car.z1 - car.z0)) % 1;
      const z = THREE.MathUtils.lerp(car.z0, car.z1, car.phase);
      const direction = car.z1 > car.z0 ? 0 : Math.PI;
      const x = car.x + car.lane;
      const dx = x - player.position.x;
      const dz = z - player.position.z;
      const range = player.radius + carDef.radius + 0.45;

      if (Math.hypot(dx, dz) <= range && carDef.radius <= player.radius * carDef.collectRatio) {
        const item = {
          id: `moving_${car.id}`,
          type: 'moving_car',
          name: 'slow-moving Duncan car',
          tier: carDef.tier,
          radius: carDef.radius,
          volumeContribution: carDef.volume,
          meshKey: carDef.meshKey,
          color: car.color,
          position: [x, 0, z],
          rotation: [0, direction, 0],
          scale: [1, 1, 1],
          collected: false,
          collectRatio: carDef.collectRatio
        };
        if (collectDynamicItem(player, item)) {
          car.collected = true;
          itemsRef.current.push(item);
          onCollect?.([item]);
        }
      }
    }
  });

  return (
    <group name="moving-traffic">
      {carsRef.current.map((car) => (
        <TrafficCar key={car.id} car={car} geometry={carGeometry} />
      ))}
    </group>
  );
}

function TrafficCar({ car, geometry }) {
  const ref = useRef();
  const material = useMemo(() => new THREE.MeshStandardMaterial({ color: car.color, roughness: 0.58, metalness: 0.08 }), [car.color]);

  useFrame(() => {
    if (!ref.current) return;
    if (car.collected) {
      ref.current.visible = false;
      return;
    }
    const z = THREE.MathUtils.lerp(car.z0, car.z1, car.phase);
    tempPos.set(car.x + car.lane, 0.02, z);
    ref.current.position.copy(tempPos);
    ref.current.rotation.y = car.z1 > car.z0 ? 0 : Math.PI;
  });

  return <mesh ref={ref} geometry={geometry} material={material} castShadow receiveShadow />;
}
