import React from 'react';

export function SmudgesHouse() {
  return (
    <group>
      {/* 1. Mirrored Twin Duplex: 6010 Stoneridge Road (Closed block - exterior only) */}
      <group position={[-16, 0, 0]}>
        {/* Exterior Duplex Block */}
        <mesh position={[0, 4, 0]} castShadow>
          <boxGeometry args={[14, 8, 16]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.7} />
        </mesh>
        {/* Roof */}
        <mesh position={[0, 8.5, 0]} rotation={[0, 0, 0.25]} castShadow>
          <boxGeometry args={[16, 1.5, 17]} />
          <meshStandardMaterial color="#475569" roughness={0.9} />
        </mesh>
        {/* Mirror Carport */}
        <mesh position={[4, 2, 7.5]} castShadow>
          <boxGeometry args={[6, 4, 1]} />
          <meshStandardMaterial color="#94a3b8" />
        </mesh>
      </group>

      {/* 2. Smudge's Duplex: 6030 Stoneridge Road (Open, detailed playable interior) */}
      <group position={[0, 0, 0]}>
        {/* Ground Floor Concrete Slab */}
        <mesh position={[0, 0.05, 0]} receiveShadow>
          <boxGeometry args={[16, 0.1, 20]} />
          <meshStandardMaterial color="#334155" roughness={0.9} />
        </mesh>

        {/* --- MAIN LEVEL WALLS & CORRIDORS (Playable Interior) --- */}
        {/* Central Firewall between 6010 and 6030 */}
        <mesh position={[-8, 4, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.4, 8, 20]} />
          <meshStandardMaterial color="#f1f5f9" roughness={0.8} />
        </mesh>
        
        {/* East Side Wall (Exterior Windowed Wall) */}
        <mesh position={[8, 4, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.4, 8, 20]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
        </mesh>

        {/* Front Exterior Wall (carport & foyer side) */}
        {/* Left Foyer wall block */}
        <mesh position={[-4, 4, -9.8]} castShadow receiveShadow>
          <boxGeometry args={[7.6, 8, 0.4]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
        </mesh>
        {/* Right carport support post */}
        <mesh position={[6, 2.5, -9.8]} castShadow>
          <boxGeometry args={[0.6, 5, 0.6]} />
          <meshStandardMaterial color="#475569" roughness={0.5} />
        </mesh>
        {/* Foyer Door entry space */}
        <mesh position={[1, 2, -9.8]}>
          <boxGeometry args={[2, 4, 0.4]} />
          <meshStandardMaterial color="#854d0e" roughness={0.8} />
        </mesh>

        {/* Rear Wall (patio sliding door side) */}
        {/* Left rear wall */}
        <mesh position={[-5, 4, 9.8]} castShadow receiveShadow>
          <boxGeometry args={[6, 8, 0.4]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
        </mesh>
        {/* Right rear wall */}
        <mesh position={[5, 4, 9.8]} castShadow receiveShadow>
          <boxGeometry args={[6, 8, 0.4]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.8} />
        </mesh>
        {/* Sliding glass door aperture frame (Center of rear wall) */}
        <mesh position={[0, 2, 9.8]}>
          <boxGeometry args={[4, 4, 0.2]} />
          <meshStandardMaterial color="#38bdf8" transparent opacity={0.3} roughness={0.1} />
        </mesh>

        {/* --- LIVING AREA INTERIOR (Foyer, Fireplace hearth) --- */}
        
        {/* Elevated Living Room Floor (Y: 0.15, spans X: [-7.5, 3], Z: [-5, 9.5]) */}
        <mesh position={[-2.25, 0.15, 2.25]} receiveShadow>
          <boxGeometry args={[11.5, 0.2, 14.5]} />
          <meshStandardMaterial color="#d97706" roughness={0.9} /> {/* Golden oak wood floors */}
        </mesh>

        {/* Area Rug (Marshmallow rollout spawn region) */}
        <mesh position={[-5, 0.26, -2]} receiveShadow>
          <boxGeometry args={[5, 0.02, 6]} />
          <meshStandardMaterial color="#fef08a" roughness={0.95} /> {/* Soft yellow retro shag rug */}
        </mesh>

        {/* Brick Fireplace & Chimney (Where Smudge Spawns!) */}
        <group position={[-7.5, 0, -2]}>
          {/* Main Chimney Column */}
          <mesh position={[0.4, 4, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.8, 8, 2.5]} />
            <meshStandardMaterial color="#991b1b" roughness={0.9} /> {/* Fireplace bricks */}
          </mesh>
          {/* Fireplace Hearth Base (Spawn pad: Y: 0.4) */}
          <mesh position={[1.0, 0.3, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.2, 0.4, 3.2]} />
            <meshStandardMaterial color="#7f1d1d" roughness={0.8} />
          </mesh>
          {/* Small decorative mantle */}
          <mesh position={[1.0, 1.8, 0]} castShadow>
            <boxGeometry args={[1.1, 0.1, 3.0]} />
            <meshStandardMaterial color="#78350f" roughness={0.7} />
          </mesh>
        </group>

        {/* --- KITCHEN AREA & CURVED BREAKFAST BAR --- */}
        {/* Elevated Kitchen Tile Floor (Y: 0.15, spans X: [3, 7.5], Z: [-4, 5]) */}
        <mesh position={[5.25, 0.15, 0.5]} receiveShadow>
          <boxGeometry args={[4.5, 0.2, 9]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.6} /> {/* Ceramic tiles */}
        </mesh>

        {/* The Curved Kitchen Breakfast Bar Peninsula */}
        {/* We build this using a curved box layout separating kitchen X[3] from living room X[0] */}
        <group position={[3.0, 0.2, 0.5]}>
          {/* Lower Counter Base */}
          <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.6, 1.0, 5]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.8} />
          </mesh>
          {/* Upper Bar Countertop (Peninsula) */}
          <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.8, 0.08, 5.4]} />
            <meshStandardMaterial color="#475569" roughness={0.4} /> {/* Granite gray top */}
          </mesh>
        </group>

        {/* --- VAULTED CEDAR-BEAM CEILING --- */}
        <group position={[0, 7.5, 0]}>
          {/* Central Ridge Beam */}
          <mesh position={[0, 0.3, 0]} castShadow>
            <boxGeometry args={[0.8, 0.6, 20.4]} />
            <meshStandardMaterial color="#451a03" roughness={0.9} /> {/* Deep dark cedar */}
          </mesh>
          {/* Vaulted Rafter Beams (crossing every 3 meters) */}
          {[-8, -5, -2, 1, 4, 7].map((zOffset, index) => (
            <group key={index} position={[0, 0, zOffset]}>
              {/* West slope beam */}
              <mesh position={[-4, -0.4, 0]} rotation={[0, 0, 0.2]} castShadow>
                <boxGeometry args={[8.4, 0.15, 0.3]} />
                <meshStandardMaterial color="#78350f" roughness={0.9} />
              </mesh>
              {/* East slope beam */}
              <mesh position={[4, -0.4, 0]} rotation={[0, 0, -0.2]} castShadow>
                <boxGeometry args={[8.4, 0.15, 0.3]} />
                <meshStandardMaterial color="#78350f" roughness={0.9} />
              </mesh>
            </group>
          ))}
        </group>

        {/* --- EXTERIOR FEATURES --- */}

        {/* Carport Driveway (Concrete slab on the Front East: X[2, 7.5], Z[-15, -9.8]) */}
        <mesh position={[4.75, 0.02, -12.4]} receiveShadow>
          <boxGeometry args={[6.5, 0.04, 5.2]} />
          <meshStandardMaterial color="#64748b" roughness={0.95} />
        </mesh>

        {/* Raised Wooden Patio Deck (Rear: X[-4, 4], Z[9.8, 13]) */}
        <group position={[0, 0, 11.4]}>
          {/* Deck floor (Elevated matching living room door Y: 0.15) */}
          <mesh position={[0, 0.75, 0]} receiveShadow castShadow>
            <boxGeometry args={[8, 0.2, 3.2]} />
            <meshStandardMaterial color="#b45309" roughness={0.9} /> {/* Red cedar deck */}
          </mesh>
          {/* Support posts */}
          <mesh position={[-3.8, 0.37, 1.4]} castShadow>
            <boxGeometry args={[0.2, 0.75, 0.2]} />
            <meshStandardMaterial color="#78350f" />
          </mesh>
          <mesh position={[3.8, 0.37, 1.4]} castShadow>
            <boxGeometry args={[0.2, 0.75, 0.2]} />
            <meshStandardMaterial color="#78350f" />
          </mesh>
        </group>

        {/* Backyard Green Lawn & Fence */}
        <group position={[0, 0, 15]}>
          {/* Lawn */}
          <mesh position={[0, 0.02, 2]} receiveShadow>
            <boxGeometry args={[16, 0.04, 7.2]} />
            <meshStandardMaterial color="#4ade80" roughness={0.9} /> {/* Grass */}
          </mesh>
          {/* Wooden fence surrounding the yard */}
          {/* Left fence (West side) */}
          <mesh position={[-8, 0.9, 2]} castShadow>
            <boxGeometry args={[0.1, 1.8, 7.2]} />
            <meshStandardMaterial color="#a16207" roughness={0.9} />
          </mesh>
          {/* Right fence (East side) */}
          <mesh position={[8, 0.9, 2]} castShadow>
            <boxGeometry args={[0.1, 1.8, 7.2]} />
            <meshStandardMaterial color="#a16207" roughness={0.9} />
          </mesh>
          {/* Rear boundary fence with slide-out gate backing onto the CVT path */}
          <mesh position={[-4, 0.9, 5.6]} castShadow>
            <boxGeometry args={[8, 1.8, 0.1]} />
            <meshStandardMaterial color="#a16207" roughness={0.9} />
          </mesh>
          <mesh position={[4, 0.9, 5.6]} castShadow>
            <boxGeometry args={[8, 1.8, 0.1]} />
            <meshStandardMaterial color="#854d0e" roughness={0.95} /> {/* The gate */}
          </mesh>
        </group>

      </group>
    </group>
  );
}
