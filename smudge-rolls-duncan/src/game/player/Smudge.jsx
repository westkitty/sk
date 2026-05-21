import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { COLORS, PLAYER } from '../constants.js';

const tempBack = new THREE.Vector3();
const tempPos = new THREE.Vector3();
const up = new THREE.Vector3(0, 1, 0);

export default function Smudge({ playerRef }) {
  const rootRef = useRef();
  const bodyRef = useRef();
  const headRef = useRef();
  const tailRef = useRef();
  const legRefs = [useRef(), useRef(), useRef(), useRef()];
  const pawRefs = [useRef(), useRef(), useRef(), useRef()];

  const materials = useMemo(() => ({
    cream: new THREE.MeshStandardMaterial({ color: COLORS.cream, roughness: 0.9 }),
    point: new THREE.MeshStandardMaterial({ color: COLORS.smudgePoint, roughness: 0.88 }),
    pointDark: new THREE.MeshStandardMaterial({ color: COLORS.smudgePointDark, roughness: 0.9 }),
    eye: new THREE.MeshStandardMaterial({ color: COLORS.smudgeEye, roughness: 0.25, metalness: 0.02 }),
    black: new THREE.MeshStandardMaterial({ color: '#171515', roughness: 0.8 }),
    whisker: new THREE.MeshBasicMaterial({ color: '#f5f3e9' })
  }), []);

  useFrame((state, dt) => {
    const player = playerRef.current;
    if (!player || !rootRef.current) return;

    tempBack.copy(player.heading).multiplyScalar(-1);
    if (tempBack.lengthSq() < 0.001) tempBack.set(0, 0, 1);
    tempBack.normalize();

    const offset = player.radius + 0.23 + player.radius * 0.04;
    tempPos.copy(player.position).addScaledVector(tempBack, offset);
    tempPos.y = 0;
    rootRef.current.position.lerp(tempPos, 1 - Math.exp(-dt * 14));
    rootRef.current.rotation.y = Math.atan2(player.heading.x, player.heading.z);

    const speed = player.velocity.length();
    const time = state.clock.elapsedTime;
    const push = Math.min(1, speed / 3.2);
    bodyRef.current.position.y = 0.115 + Math.sin(time * 12) * 0.006 * push;
    bodyRef.current.rotation.x = -0.16 * push;
    headRef.current.rotation.x = -0.1 * push + Math.sin(time * 1.8) * 0.025;
    headRef.current.position.z = 0.135 + 0.03 * push;
    tailRef.current.rotation.x = -0.35 + Math.sin(time * 5) * 0.08;
    tailRef.current.rotation.y = Math.sin(time * 3.2) * 0.2;

    for (let i = 0; i < legRefs.length; i += 1) {
      const phase = time * 11 + (i % 2 === 0 ? 0 : Math.PI);
      const swing = Math.sin(phase) * 0.16 * push;
      legRefs[i].current.rotation.x = swing;
      pawRefs[i].current.position.z = (i < 2 ? 0.095 : -0.095) + Math.max(0, swing) * 0.02;
    }
  });

  return (
    <group ref={rootRef} name="Smudge-cat" position={[0, 0, 0]}>
      <group scale={PLAYER.SMUDGE_HEIGHT_M / 0.254}>
        <mesh ref={bodyRef} material={materials.cream} castShadow receiveShadow position={[0, 0.115, -0.025]} scale={[0.105, 0.082, 0.165]}>
          <sphereGeometry args={[1, 18, 12]} />
        </mesh>
        <mesh ref={headRef} material={materials.cream} castShadow receiveShadow position={[0, 0.205, 0.14]} scale={[0.078, 0.066, 0.07]}>
          <sphereGeometry args={[1, 18, 12]} />
        </mesh>
        <mesh material={materials.point} castShadow receiveShadow position={[0, 0.203, 0.188]} scale={[0.061, 0.052, 0.034]}>
          <sphereGeometry args={[1, 16, 10]} />
        </mesh>
        <mesh material={materials.pointDark} position={[-0.042, 0.266, 0.135]} rotation={[0.22, 0.0, -0.35]} scale={[0.026, 0.05, 0.018]} castShadow>
          <coneGeometry args={[1, 1, 3]} />
        </mesh>
        <mesh material={materials.pointDark} position={[0.042, 0.266, 0.135]} rotation={[0.22, 0.0, 0.35]} scale={[0.026, 0.05, 0.018]} castShadow>
          <coneGeometry args={[1, 1, 3]} />
        </mesh>
        <mesh material={materials.eye} position={[-0.026, 0.214, 0.198]} scale={[0.012, 0.014, 0.008]}>
          <sphereGeometry args={[1, 12, 8]} />
        </mesh>
        <mesh material={materials.eye} position={[0.026, 0.214, 0.198]} scale={[0.012, 0.014, 0.008]}>
          <sphereGeometry args={[1, 12, 8]} />
        </mesh>
        <mesh material={materials.black} position={[0, 0.196, 0.214]} scale={[0.011, 0.007, 0.006]}>
          <sphereGeometry args={[1, 8, 6]} />
        </mesh>
        <Whiskers material={materials.whisker} />
        <Tail refObject={tailRef} material={materials.point} />
        <Legs legRefs={legRefs} pawRefs={pawRefs} materials={materials} />
      </group>
    </group>
  );
}

function Legs({ legRefs, pawRefs, materials }) {
  const legPositions = [
    [-0.054, 0.075, 0.095], [0.054, 0.075, 0.095], [-0.056, 0.075, -0.105], [0.056, 0.075, -0.105]
  ];
  return legPositions.map((position, index) => (
    <group key={index} ref={legRefs[index]} position={position}>
      <mesh material={materials.point} castShadow receiveShadow scale={[0.022, 0.07, 0.024]} position={[0, -0.025, 0]}>
        <sphereGeometry args={[1, 10, 8]} />
      </mesh>
      <mesh ref={pawRefs[index]} material={materials.pointDark} castShadow receiveShadow scale={[0.028, 0.016, 0.036]} position={[0, -0.083, index < 2 ? 0.095 : -0.095]}>
        <sphereGeometry args={[1, 10, 8]} />
      </mesh>
    </group>
  ));
}

function Tail({ refObject, material }) {
  return (
    <group ref={refObject} position={[0, 0.135, -0.18]}>
      {Array.from({ length: 6 }).map((_, index) => (
        <mesh key={index} material={material} castShadow receiveShadow position={[0, 0.01 * index, -0.035 * index]} rotation={[0.25, 0, 0]} scale={[0.022 - index * 0.0015, 0.02 - index * 0.0012, 0.043]}>
          <sphereGeometry args={[1, 10, 8]} />
        </mesh>
      ))}
    </group>
  );
}

function Whiskers({ material }) {
  const whiskers = [
    [-0.025, 0.2, 0.215, -0.068, 0.206, 0.262],
    [-0.024, 0.192, 0.215, -0.07, 0.188, 0.255],
    [-0.021, 0.207, 0.211, -0.064, 0.224, 0.248],
    [0.025, 0.2, 0.215, 0.068, 0.206, 0.262],
    [0.024, 0.192, 0.215, 0.07, 0.188, 0.255],
    [0.021, 0.207, 0.211, 0.064, 0.224, 0.248]
  ];
  return whiskers.map((line, index) => {
    const start = new THREE.Vector3(line[0], line[1], line[2]);
    const end = new THREE.Vector3(line[3], line[4], line[5]);
    const mid = start.clone().lerp(end, 0.5);
    const direction = end.clone().sub(start);
    const length = direction.length();
    const quat = new THREE.Quaternion().setFromUnitVectors(up, direction.normalize());
    return (
      <mesh key={index} material={material} position={mid} quaternion={quat}>
        <cylinderGeometry args={[0.0012, 0.0012, length, 5]} />
      </mesh>
    );
  });
}
