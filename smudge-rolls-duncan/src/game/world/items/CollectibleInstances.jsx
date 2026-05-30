import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { createGeometry, createMaterial } from './itemCatalog.js';

const tempMatrix = new THREE.Matrix4();
const tempPosition = new THREE.Vector3();
const tempQuaternion = new THREE.Quaternion();
const tempScale = new THREE.Vector3();
const tempEuler = new THREE.Euler();
const tempColor = new THREE.Color();

export default function CollectibleInstances({ itemsRef, version }) {
  const groups = useMemo(() => groupItems(itemsRef.current.filter((item) => !item.collected)), [itemsRef, version]);
  return (
    <group name="uncollected-collectibles">
      {Object.entries(groups).map(([meshKey, items]) => (
        <InstancedItemGroup key={`${meshKey}-${version}`} meshKey={meshKey} items={items} />
      ))}
    </group>
  );
}

export function WeldedObjects({ itemsRef, version }) {
  const groups = useMemo(() => groupItems(itemsRef.current.filter((item) => item.collected && item.localMatrix)), [itemsRef, version]);
  return (
    <group name="katamari-welded-objects">
      {Object.entries(groups).map(([meshKey, items]) => (
        <InstancedItemGroup key={`welded-${meshKey}-${version}`} meshKey={meshKey} items={items} useLocalMatrix />
      ))}
    </group>
  );
}

function InstancedItemGroup({ meshKey, items, useLocalMatrix = false }) {
  const meshRef = useRef();
  const geometry = useMemo(() => createGeometry(meshKey), [meshKey]);
  const material = useMemo(() => createMaterial(meshKey), [meshKey]);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    items.forEach((item, index) => {
      if (useLocalMatrix && item.localMatrix) {
        tempMatrix.fromArray(item.localMatrix);
      } else {
        tempPosition.fromArray(item.position);
        tempEuler.set(...(item.rotation ?? [0, 0, 0]));
        tempQuaternion.setFromEuler(tempEuler);
        tempScale.fromArray(item.scale ?? [1, 1, 1]);
        tempMatrix.compose(tempPosition, tempQuaternion, tempScale);
      }
      mesh.setMatrixAt(index, tempMatrix);
      tempColor.set(item.color ?? '#ffffff');
      mesh.setColorAt(index, tempColor);
    });
    mesh.count = items.length;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [items, useLocalMatrix]);

  if (items.length === 0) return null;
  return <instancedMesh ref={meshRef} args={[geometry, material, items.length]} frustumCulled={false} castShadow receiveShadow />;
}

function groupItems(items) {
  const groups = {};
  for (const item of items) {
    if (!groups[item.meshKey]) groups[item.meshKey] = [];
    groups[item.meshKey].push(item);
  }
  return groups;
}
