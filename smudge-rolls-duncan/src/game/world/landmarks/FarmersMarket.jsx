import * as THREE from 'three';
import { FARMERS_MARKET_LAYOUT } from '../marketLayout.js';

const tableMat = new THREE.MeshStandardMaterial({ color: '#8b5a2b', roughness: 0.86 });
const crateMat = new THREE.MeshStandardMaterial({ color: '#b8793e', roughness: 0.9 });
const produceMat = new THREE.MeshStandardMaterial({ color: '#3f8f3f', roughness: 0.82 });
const tomatoMat = new THREE.MeshStandardMaterial({ color: '#c53030', roughness: 0.76 });
const flowerMat = new THREE.MeshStandardMaterial({ color: '#d946ef', roughness: 0.72 });
const muffinMat = new THREE.MeshStandardMaterial({ color: '#b7791f', roughness: 0.84 });
const laneMat = new THREE.MeshStandardMaterial({ color: '#d8bf8f', roughness: 0.94, transparent: true, opacity: 0.34 });
const foldedMat = new THREE.MeshStandardMaterial({ color: '#6b7280', roughness: 0.72 });
const legMat = new THREE.MeshStandardMaterial({ color: '#4b5563', roughness: 0.65, metalness: 0.08 });

export default function FarmersMarket() {
  return (
    <group name="station-street-farmers-market" position={[0, 0, 0]}>
      <MarketLaneGuides />
      {FARMERS_MARKET_LAYOUT.tents.map((tent) => (
        <MarketTent key={tent.id} tent={tent} />
      ))}
      {FARMERS_MARKET_LAYOUT.tableRows.map((row) => (
        <TableRow key={row.id} row={row} />
      ))}
      {FARMERS_MARKET_LAYOUT.rewardAlcoves.map((alcove) => (
        <RewardAlcove key={alcove.id} alcove={alcove} />
      ))}
    </group>
  );
}

function MarketLaneGuides() {
  return (
    <group name="readable-market-lanes">
      {FARMERS_MARKET_LAYOUT.lanes.map((lane) => (
        <mesh key={lane.id} receiveShadow position={[lane.center[0], 0.035, lane.center[2]]} rotation={[-Math.PI / 2, 0, lane.rotation]} material={laneMat}>
          <boxGeometry args={[lane.width, lane.length, 0.03]} />
        </mesh>
      ))}
    </group>
  );
}

function MarketTent({ tent }) {
  const canopyMat = new THREE.MeshStandardMaterial({ color: tent.color, roughness: 0.78 });
  return (
    <group position={tent.position} rotation={[0, tent.folded ? 0.28 : 0, 0]}>
      <mesh castShadow position={[0, 2.1, 0]} rotation={[0, Math.PI / 4, 0]} material={tent.folded ? foldedMat : canopyMat}>
        <coneGeometry args={[2.2, tent.folded ? 0.22 : 1.0, 4]} />
      </mesh>
      {!tent.folded && (
        <mesh castShadow position={[0, 1.58, 0]} material={canopyMat}>
          <boxGeometry args={[3.2, 0.12, 3.2]} />
        </mesh>
      )}
      {[-1.45, 1.45].map((x) => [-1.45, 1.45].map((z) => (
        <mesh key={`${x}-${z}`} castShadow position={[x, 0.72, z]} material={legMat}>
          <cylinderGeometry args={[0.045, 0.06, 1.45, 5]} />
        </mesh>
      )))}
    </group>
  );
}

function TableRow({ row }) {
  return (
    <group name={row.id}>
      {Array.from({ length: row.count }, (_, index) => {
        const x = row.start[0] + row.step[0] * index;
        const z = row.start[2] + row.step[2] * index;
        return <MarketTable key={index} position={[x, 0, z]} type={row.type} />;
      })}
    </group>
  );
}

function MarketTable({ position, type }) {
  const toppingMat = type === 'produce' ? produceMat : type === 'flowers' ? flowerMat : muffinMat;
  return (
    <group position={position}>
      <mesh castShadow receiveShadow position={[0, 0.68, 0]} material={tableMat}>
        <boxGeometry args={[2.4, 0.16, 1.05]} />
      </mesh>
      {[-0.95, 0.95].map((x) => [-0.38, 0.38].map((z) => (
        <mesh key={`${x}-${z}`} castShadow position={[x, 0.34, z]} material={legMat}>
          <boxGeometry args={[0.08, 0.68, 0.08]} />
        </mesh>
      )))}
      {[-0.75, 0, 0.75].map((x, index) => (
        <mesh key={x} castShadow position={[x, 0.88, index % 2 === 0 ? -0.2 : 0.22]} material={toppingMat}>
          {type === 'bakery' ? <sphereGeometry args={[0.22, 8, 6]} /> : <boxGeometry args={[0.36, 0.28, 0.36]} />}
        </mesh>
      ))}
      {type === 'produce' && (
        <mesh castShadow position={[0.42, 0.96, 0.22]} material={tomatoMat}>
          <sphereGeometry args={[0.18, 8, 6]} />
        </mesh>
      )}
    </group>
  );
}

function RewardAlcove({ alcove }) {
  return (
    <group name={alcove.id} position={alcove.center}>
      <mesh receiveShadow position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]} material={laneMat}>
        <circleGeometry args={[2.0, 16]} />
      </mesh>
      {[-0.7, 0.15, 0.9].map((x, index) => (
        <mesh key={x} castShadow position={[x, 0.32 + index * 0.08, index % 2 === 0 ? -0.45 : 0.4]} material={materialForReward(alcove.rewardType)}>
          {alcove.rewardType === 'market_muffin'
            ? <sphereGeometry args={[0.28, 8, 6]} />
            : <boxGeometry args={[0.58, 0.5, 0.58]} />}
        </mesh>
      ))}
    </group>
  );
}

function materialForReward(rewardType) {
  if (rewardType === 'market_muffin') return muffinMat;
  if (rewardType === 'flower_bucket') return flowerMat;
  return crateMat;
}
