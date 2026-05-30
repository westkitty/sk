import * as THREE from 'three';
import { getMarkerHeading } from './routeLayout.js';

const activeMat = new THREE.MeshStandardMaterial({ color: '#ffd84a', emissive: '#ffd84a', emissiveIntensity: 1.1, roughness: 0.45 });
const completedMat = new THREE.MeshStandardMaterial({ color: '#9a7c2a', emissive: '#3a2e08', emissiveIntensity: 0.22, roughness: 0.8, transparent: true, opacity: 0.48 });
const futureMat = new THREE.MeshStandardMaterial({ color: '#f4c84a', emissive: '#5f4909', emissiveIntensity: 0.35, roughness: 0.65, transparent: true, opacity: 0.72 });
const recoveryMat = new THREE.MeshStandardMaterial({ color: '#fff5a8', emissive: '#fff0a0', emissiveIntensity: 1.75, roughness: 0.28 });
const bonusMat = new THREE.MeshStandardMaterial({ color: '#f59e0b', emissive: '#f59e0b', emissiveIntensity: 0.85, roughness: 0.5, transparent: true, opacity: 0.82 });
const shadowMat = new THREE.MeshStandardMaterial({ color: '#5a4210', roughness: 0.9, transparent: true, opacity: 0.32 });

export default function RouteMarkers({ route, progressState, version }) {
  const state = progressState.current;
  return (
    <group name="yellow-footprint-trail-route" userData={{ version }}>
      {route.markers.map((marker, index) => (
        <FootprintMarker
          key={marker.id}
          marker={marker}
          heading={getMarkerHeading(route, index)}
          status={getMarkerStatus(state, marker, index)}
          scale={index === state.activeMarkerIndex ? 1.14 : 1}
        />
      ))}
      {route.shortcutBranches?.map((branch) => (
        <ShortcutBranch key={branch.id} branch={branch} route={route} state={state} />
      ))}
    </group>
  );
}

function ShortcutBranch({ branch, route, state }) {
  if (!state.completedMarkerIds.has(branch.unlockAfterMarkerId)) return null;
  return (
    <group name={branch.id}>
      {branch.markers.map((marker, index) => (
        <FootprintMarker
          key={marker.id}
          marker={marker}
          heading={getMarkerHeading(route, index, branch.markers)}
          status="bonus"
          scale={0.82}
        />
      ))}
    </group>
  );
}

function FootprintMarker({ marker, heading, status, scale }) {
  const mat = materialForStatus(status);
  return (
    <group position={marker.position} rotation={[0, heading, 0]} scale={scale}>
      <mesh receiveShadow position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} material={shadowMat}>
        <circleGeometry args={[1.08, 16]} />
      </mesh>
      <group position={[0, 0.035, 0]}>
        <mesh position={[-0.34, 0, -0.18]} rotation={[-Math.PI / 2, 0, 0]} material={mat}>
          <circleGeometry args={[0.24, 12]} />
        </mesh>
        <mesh position={[0.34, 0, -0.18]} rotation={[-Math.PI / 2, 0, 0]} material={mat}>
          <circleGeometry args={[0.24, 12]} />
        </mesh>
        <mesh position={[0, 0, 0.16]} rotation={[-Math.PI / 2, 0, 0]} material={mat}>
          <circleGeometry args={[0.36, 14]} />
        </mesh>
        <mesh position={[0, 0.02, 0.72]} rotation={[Math.PI / 2, 0, Math.PI / 4]} material={mat}>
          <coneGeometry args={[0.28, 0.72, 4]} />
        </mesh>
      </group>
    </group>
  );
}

function getMarkerStatus(state, marker, index) {
  if (state.completedMarkerIds.has(marker.id)) return 'completed';
  if (state.recoveryMarkerId === marker.id) return 'recovery';
  if (index === state.activeMarkerIndex) return 'active';
  return 'future';
}

function materialForStatus(status) {
  if (status === 'completed') return completedMat;
  if (status === 'recovery') return recoveryMat;
  if (status === 'bonus') return bonusMat;
  if (status === 'active') return activeMat;
  return futureMat;
}
