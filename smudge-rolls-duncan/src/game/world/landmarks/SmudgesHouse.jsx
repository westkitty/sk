import * as THREE from 'three';
import { COLORS } from '../../constants.js';

const firewallMat = new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.8 });
const extWallMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.8 });
const extRoofMat = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.9 });
const carportMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.7 });
const postMat = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.5 });
const floorMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.9 });

// Living area interior
const oakFloorMat = new THREE.MeshStandardMaterial({ color: '#d97706', roughness: 0.9 }); // Golden oak wood floors
const rugMat = new THREE.MeshStandardMaterial({ color: '#fef08a', roughness: 0.95 }); // Soft yellow retro shag rug
const brickMat = new THREE.MeshStandardMaterial({ color: '#991b1b', roughness: 0.9 }); // Fireplace bricks
const hearthMat = new THREE.MeshStandardMaterial({ color: '#7f1d1d', roughness: 0.8 });
const mantelMat = new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.7 });

// Kitchen area
const tileMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.6 }); // Ceramic tiles
const counterBaseMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.8 });
const counterTopMat = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.4 }); // Granite gray top

// Ceiling and beams
const ridgeBeamMat = new THREE.MeshStandardMaterial({ color: '#451a03', roughness: 0.9 }); // Deep dark cedar
const rafterBeamMat = new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.9 });

// Patio and Backyard
const deckMat = new THREE.MeshStandardMaterial({ color: '#b45309', roughness: 0.9 }); // Red cedar deck
const deckPostMat = new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.8 });
const backLawnMat = new THREE.MeshStandardMaterial({ color: '#4ade80', roughness: 0.9 }); // Grass
const fenceMat = new THREE.MeshStandardMaterial({ color: '#a16207', roughness: 0.9 }); // Wooden fence
const gateMat = new THREE.MeshStandardMaterial({ color: '#854d0e', roughness: 0.95 }); // Slide-out gate

export default function SmudgesHouse() {
  return (
    <group name="smudges-house-landmark">
      {/* 1. Mirrored Twin Duplex: 6010 Stoneridge Road (Closed block - exterior only) */}
      <group position={[-16, 0, 0]}>
        {/* Exterior Duplex Block */}
        <mesh position={[0, 4, 0]} castShadow material={extWallMat}>
          <boxGeometry args={[14, 8, 16]} />
        </mesh>
        {/* Roof */}
        <mesh position={[0, 8.5, 0]} rotation={[0, 0, 0.25]} castShadow material={extRoofMat}>
          <boxGeometry args={[16, 1.5, 17]} />
        </mesh>
        {/* Mirror Carport */}
        <mesh position={[4, 2, 7.5]} castShadow material={carportMat}>
          <boxGeometry args={[6, 4, 1]} />
        </mesh>
      </group>

      {/* 2. Smudge's Duplex: 6030 Stoneridge Road (Open, detailed playable interior) */}
      <group position={[0, 0, 0]}>
        {/* Ground Floor Concrete Slab */}
        <mesh position={[0, 0.05, 0]} receiveShadow material={floorMat}>
          <boxGeometry args={[16, 0.1, 20]} />
        </mesh>

        {/* --- MAIN LEVEL WALLS & CORRIDORS (Playable Interior) --- */}
        {/* Central Firewall between 6010 and 6030 */}
        <mesh position={[-8, 4, 0]} castShadow receiveShadow material={firewallMat}>
          <boxGeometry args={[0.4, 8, 20]} />
        </mesh>
        
        {/* East Side Wall (Exterior Windowed Wall) */}
        <mesh position={[8, 4, 0]} castShadow receiveShadow material={extWallMat}>
          <boxGeometry args={[0.4, 8, 20]} />
        </mesh>

        {/* Front Exterior Wall (carport & foyer side) */}
        {/* Left Foyer wall block */}
        <mesh position={[-4, 4, -9.8]} castShadow receiveShadow material={extWallMat}>
          <boxGeometry args={[7.6, 8, 0.4]} />
        </mesh>
        {/* Right carport support post */}
        <mesh position={[6, 2.5, -9.8]} castShadow material={postMat}>
          <boxGeometry args={[0.6, 5, 0.6]} />
        </mesh>
        {/* Foyer Door entry space */}
        <mesh position={[1, 2, -9.8]} material={gateMat}>
          <boxGeometry args={[2, 4, 0.4]} />
        </mesh>

        {/* Rear Wall (patio sliding door side) */}
        {/* Left rear wall */}
        <mesh position={[-5, 4, 9.8]} castShadow receiveShadow material={extWallMat}>
          <boxGeometry args={[6, 8, 0.4]} />
        </mesh>
        {/* Right rear wall */}
        <mesh position={[5, 4, 9.8]} castShadow receiveShadow material={extWallMat}>
          <boxGeometry args={[6, 8, 0.4]} />
        </mesh>
        {/* Sliding glass door aperture frame (Center of rear wall) */}
        <mesh position={[0, 2, 9.8]}>
          <boxGeometry args={[4, 4, 0.2]} />
          <meshStandardMaterial color="#38bdf8" transparent opacity={0.3} roughness={0.1} />
        </mesh>

        {/* --- LIVING AREA INTERIOR (Foyer, Fireplace hearth) --- */}
        
        {/* Elevated Living Room Floor (Y: 0.15, spans X: [-7.5, 3], Z: [-5, 9.5]) */}
        <mesh position={[-2.25, 0.15, 2.25]} receiveShadow material={oakFloorMat}>
          <boxGeometry args={[11.5, 0.2, 14.5]} />
        </mesh>

        {/* Area Rug (Marshmallow rollout spawn region) */}
        <mesh position={[-5, 0.26, -2]} receiveShadow material={rugMat}>
          <boxGeometry args={[5, 0.02, 6]} />
        </mesh>

        {/* Smudge's Cozy Bed */}
        <group position={[-4.5, 0.25, 5.5]}>
          {/* Wooden Bed Frame */}
          <mesh castShadow receiveShadow material={new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.8 })}>
            <boxGeometry args={[2.2, 0.35, 3.2]} />
          </mesh>
          {/* Headboard */}
          <mesh castShadow position={[0, 0.6, -1.5]} material={new THREE.MeshStandardMaterial({ color: '#451a03', roughness: 0.85 })}>
            <boxGeometry args={[2.2, 0.9, 0.18]} />
          </mesh>
          {/* Soft Mattress */}
          <mesh castShadow receiveShadow position={[0, 0.3, 0]} material={new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.9 })}>
            <boxGeometry args={[2.02, 0.38, 2.92]} />
          </mesh>
          {/* Fluffy Pillow */}
          <mesh castShadow position={[0, 0.54, -1.05]} material={new THREE.MeshStandardMaterial({ color: '#fef08a', roughness: 0.92 })}>
            <boxGeometry args={[1.5, 0.18, 0.72]} />
          </mesh>
          {/* Folded Plaid Blanket / Quilt */}
          <mesh castShadow receiveShadow position={[0, 0.44, 0.45]} material={new THREE.MeshStandardMaterial({ color: '#0d9488', roughness: 0.85 })}>
            <boxGeometry args={[2.04, 0.15, 1.95]} />
          </mesh>
        </group>

        {/* Brick Fireplace & Chimney (Where Smudge Spawns!) */}
        <group position={[-7.5, 0, -2]}>
          {/* Main Chimney Column */}
          <mesh position={[0.4, 4, 0]} castShadow receiveShadow material={brickMat}>
            <boxGeometry args={[0.8, 8, 2.5]} />
          </mesh>
          {/* Fireplace Hearth Base (Spawn pad: Y: 0.4) */}
          <mesh position={[1.0, 0.3, 0]} castShadow receiveShadow material={hearthMat}>
            <boxGeometry args={[1.2, 0.4, 3.2]} />
          </mesh>
          {/* Small decorative mantle */}
          <mesh position={[1.0, 1.8, 0]} castShadow material={mantelMat}>
            <boxGeometry args={[1.1, 0.1, 3.0]} />
          </mesh>
        </group>

        {/* --- KITCHEN AREA & CURVED BREAKFAST BAR --- */}
        {/* Elevated Kitchen Tile Floor (Y: 0.15, spans X: [3, 7.5], Z: [-4, 5]) */}
        <mesh position={[5.25, 0.15, 0.5]} receiveShadow material={tileMat}>
          <boxGeometry args={[4.5, 0.2, 9]} />
        </mesh>

        {/* The Curved Kitchen Breakfast Bar Peninsula */}
        <group position={[3.0, 0.2, 0.5]}>
          {/* Lower Counter Base */}
          <mesh position={[0, 0.5, 0]} castShadow receiveShadow material={counterBaseMat}>
            <boxGeometry args={[0.6, 1.0, 5]} />
          </mesh>
          {/* Upper Bar Countertop (Peninsula) */}
          <mesh position={[0, 1.05, 0]} castShadow receiveShadow material={counterTopMat}>
            <boxGeometry args={[0.8, 0.08, 5.4]} />
          </mesh>
        </group>

        {/* --- VAULTED CEDAR-BEAM CEILING --- */}
        <group position={[0, 7.5, 0]}>
          {/* Central Ridge Beam */}
          <mesh position={[0, 0.3, 0]} castShadow material={ridgeBeamMat}>
            <boxGeometry args={[0.8, 0.6, 20.4]} />
          </mesh>
          {/* Vaulted Rafter Beams (crossing every 3 meters) */}
          {[-8, -5, -2, 1, 4, 7].map((zOffset, index) => (
            <group key={index} position={[0, 0, zOffset]}>
              {/* West slope beam */}
              <mesh position={[-4, -0.4, 0]} rotation={[0, 0, 0.2]} castShadow material={rafterBeamMat}>
                <boxGeometry args={[8.4, 0.15, 0.3]} />
              </mesh>
              {/* East slope beam */}
              <mesh position={[4, -0.4, 0]} rotation={[0, 0, -0.2]} castShadow material={rafterBeamMat}>
                <boxGeometry args={[8.4, 0.15, 0.3]} />
              </mesh>
            </group>
          ))}
        </group>

        {/* --- EXTERIOR FEATURES --- */}

        {/* Carport Driveway (Concrete slab on the Front East: X[2, 7.5], Z[-15, -9.8]) */}
        <mesh position={[4.75, 0.02, -12.4]} receiveShadow material={carportMat}>
          <boxGeometry args={[6.5, 0.04, 5.2]} />
        </mesh>

        {/* Raised Wooden Patio Deck (Rear: X[-4, 4], Z[9.8, 13]) */}
        <group position={[0, 0, 11.4]}>
          {/* Deck floor (Elevated matching living room door Y: 0.15) */}
          <mesh position={[0, 0.75, 0]} receiveShadow castShadow material={deckMat}>
            <boxGeometry args={[8, 0.2, 3.2]} />
          </mesh>
          {/* Support posts */}
          <mesh position={[-3.8, 0.37, 1.4]} castShadow material={deckPostMat}>
            <boxGeometry args={[0.2, 0.75, 0.2]} />
          </mesh>
          <mesh position={[3.8, 0.37, 1.4]} castShadow material={deckPostMat}>
            <boxGeometry args={[0.2, 0.75, 0.2]} />
          </mesh>
        </group>

        {/* Backyard Green Lawn & Fence */}
        <group position={[0, 0, 15]}>
          {/* Lawn */}
          <mesh position={[0, 0.02, 2]} receiveShadow material={backLawnMat}>
            <boxGeometry args={[16, 0.04, 7.2]} />
          </mesh>
          {/* Wooden fence surrounding the yard */}
          {/* Left fence (West side) */}
          <mesh position={[-8, 0.9, 2]} castShadow material={fenceMat}>
            <boxGeometry args={[0.1, 1.8, 7.2]} />
          </mesh>
          {/* Right fence (East side) */}
          <mesh position={[8, 0.9, 2]} castShadow material={fenceMat}>
            <boxGeometry args={[0.1, 1.8, 7.2]} />
          </mesh>
          {/* Rear boundary fence with slide-out gate backing onto the CVT path */}
          <mesh position={[-4, 0.9, 5.6]} castShadow material={fenceMat}>
            <boxGeometry args={[8, 1.8, 0.1]} />
          </mesh>
          <mesh position={[4, 0.9, 5.6]} castShadow material={gateMat}>
            <boxGeometry args={[8, 1.8, 0.1]} />
          </mesh>
        </group>

      </group>
    </group>
  );
}
