import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { COLORS } from '../../constants.js';
import { createSeededRng } from '../items/itemGenerator.js';
import { TREE_BANDS, ZONES } from '../mapLayout.js';

const trunkGeometry = new THREE.CylinderGeometry(0.16, 0.22, 1, 7);
const oakGeometry = new THREE.SphereGeometry(1, 10, 8);
const firGeometry = new THREE.ConeGeometry(1, 2.4, 8, 3);
const arbutusGeometry = new THREE.SphereGeometry(1, 9, 7);

const trunkMaterial = new THREE.MeshStandardMaterial({ color: COLORS.oakBark, roughness: 0.92 });
const oakMaterial = new THREE.MeshStandardMaterial({ color: COLORS.oak, roughness: 0.95 });
const firMaterial = new THREE.MeshStandardMaterial({ color: COLORS.fir, roughness: 0.96 });
const arbutusTrunkMaterial = new THREE.MeshStandardMaterial({ color: COLORS.arbutusBark, roughness: 0.86 });
const arbutusLeafMaterial = new THREE.MeshStandardMaterial({ color: '#2f6c3c', roughness: 0.92 });

const matrix = new THREE.Matrix4();
const pos = new THREE.Vector3();
const quat = new THREE.Quaternion();
const scale = new THREE.Vector3();

export default function Trees() {
  const trees = useMemo(() => buildTrees(), []);
  const oakTrees = trees.filter((tree) => tree.type === 'garryOak');
  const firTrees = trees.filter((tree) => tree.type === 'douglasFir');
  const arbutusTrees = trees.filter((tree) => tree.type === 'arbutus');
  return (
    <group name="cowichan-valley-native-tree-mix">
      <TreeInstances trees={oakTrees} trunkMat={trunkMaterial} crownMat={oakMaterial} crownGeometry={oakGeometry} crownScale={[1.25, 0.65, 1.15]} trunkHeight={2.2} crownHeight={2.65} />
      <TreeInstances trees={firTrees} trunkMat={trunkMaterial} crownMat={firMaterial} crownGeometry={firGeometry} crownScale={[0.75, 1.25, 0.75]} trunkHeight={2.5} crownHeight={3.3} />
      <TreeInstances trees={arbutusTrees} trunkMat={arbutusTrunkMaterial} crownMat={arbutusLeafMaterial} crownGeometry={arbutusGeometry} crownScale={[0.9, 0.65, 0.85]} trunkHeight={2.0} crownHeight={2.45} />
    </group>
  );
}

function TreeInstances({ trees, trunkMat, crownMat, crownGeometry, crownScale, trunkHeight, crownHeight }) {
  const trunkRef = useRef();
  const crownRef = useRef();
  useLayoutEffect(() => {
    trees.forEach((tree, index) => {
      pos.set(tree.x, trunkHeight / 2, tree.z);
      quat.setFromEuler(new THREE.Euler(0, tree.rotation, 0));
      scale.set(tree.s * 0.6, trunkHeight * tree.s, tree.s * 0.6);
      matrix.compose(pos, quat, scale);
      trunkRef.current.setMatrixAt(index, matrix);

      pos.set(tree.x, crownHeight * tree.s, tree.z);
      scale.set(crownScale[0] * tree.s, crownScale[1] * tree.s, crownScale[2] * tree.s);
      matrix.compose(pos, quat, scale);
      crownRef.current.setMatrixAt(index, matrix);
    });
    trunkRef.current.instanceMatrix.needsUpdate = true;
    crownRef.current.instanceMatrix.needsUpdate = true;
  }, [trees, crownScale, trunkHeight, crownHeight]);

  if (!trees.length) return null;
  return (
    <group>
      <instancedMesh ref={trunkRef} args={[trunkGeometry, trunkMat, trees.length]} castShadow receiveShadow />
      <instancedMesh ref={crownRef} args={[crownGeometry, crownMat, trees.length]} castShadow receiveShadow />
    </group>
  );
}

function buildTrees() {
  const rng = createSeededRng(919171);
  const trees = [];
  for (const band of TREE_BANDS) {
    const zone = ZONES[band.zone];
    const [cx, , cz] = zone.center;
    const [sx, sz] = zone.size;
    for (let i = 0; i < band.count; i += 1) {
      const edgeBias = rng() < 0.68;
      const x = edgeBias ? cx + (rng() < 0.5 ? -sx / 2 - rng() * 8 : sx / 2 + rng() * 8) : cx + (rng() - 0.5) * sx;
      const z = cz + (rng() - 0.5) * sz;
      trees.push({ type: band.type, x, z, s: 0.85 + rng() * 0.7, rotation: rng() * Math.PI * 2 });
    }
  }
  for (let i = 0; i < 70; i += 1) {
    trees.push({ type: i % 3 === 0 ? 'arbutus' : 'douglasFir', x: 180 + rng() * 85, z: -165 + rng() * 120, s: 1.2 + rng() * 1.8, rotation: rng() * Math.PI * 2 });
  }
  return trees;
}
