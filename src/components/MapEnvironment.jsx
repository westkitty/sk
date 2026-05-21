import React from 'react';

// 1. Central Spoke Hub: Cowichan Community Centre & Giant Hockey Stick
function CommunityCentreHub() {
  return (
    <group>
      {/* Stadium/Rec Centre main building block (Exterior only) */}
      <mesh position={[0, 5, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[25, 27, 10, 32]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.6} />
      </mesh>
      {/* Stadium dome cap */}
      <mesh position={[0, 10, 0]} castShadow>
        <sphereGeometry args={[26, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.25]} />
        <meshStandardMaterial color="#334155" roughness={0.5} />
      </mesh>

      {/* --- WORLD'S LARGEST HOCKEY STICK & PUCK --- */}
      {/* The Stick Shaft (Leans diagonally: ~62 meters in scale!) */}
      <group position={[0, 0, 8]} rotation={[0.4, 0, 0.6]}>
        <mesh castShadow>
          <boxGeometry args={[2.5, 62, 1.8]} />
          <meshStandardMaterial color="#d97706" roughness={0.8} /> {/* Pine wood shaft */}
        </mesh>
        {/* Hockey Stick Blade (Curved foot) */}
        <mesh position={[-4, -30, 0.5]} rotation={[0, 0, -0.6]} castShadow>
          <boxGeometry args={[14, 2.5, 1.6]} />
          <meshStandardMaterial color="#debe90" roughness={0.7} />
        </mesh>
        {/* Blade wrapping tape detail */}
        <mesh position={[-2, -30, 0.5]} rotation={[0, 0, -0.6]}>
          <boxGeometry args={[5, 2.7, 1.8]} />
          <meshStandardMaterial color="#111" roughness={0.9} />
        </mesh>
      </group>

      {/* The Giant Puck (Resting in the plaza courtyard) */}
      <mesh position={[-6, 1.5, 15]} castShadow receiveShadow>
        <cylinderGeometry args={[5, 5, 3, 24]} />
        <meshStandardMaterial color="#1e293b" roughness={0.9} metalness={0.1} /> {/* Vulcanized rubber */}
      </mesh>
    </group>
  );
}

// 2. North Spoke: École Mount Prevost & Evans Park Fields
function SomenosNorthSpoke() {
  return (
    <group>
      {/* Main School Building Block */}
      <mesh position={[0, 3.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[30, 7, 15]} />
        <meshStandardMaterial color="#ea580c" roughness={0.8} /> {/* Orange brick siding */}
      </mesh>
      {/* School Gymnasium roof */}
      <mesh position={[0, 7, 0]}>
        <boxGeometry args={[31, 0.5, 16]} />
        <meshStandardMaterial color="#475569" />
      </mesh>
      
      {/* Soccer Goals in Evans Park field */}
      <group position={[-20, 0.1, 15]}>
        <mesh position={[0, 1.5, 0]} castShadow>
          {/* Simple Goal structure */}
          <boxGeometry args={[6, 3, 0.2]} />
          <meshStandardMaterial color="#fff" wireframe />
        </mesh>
        <mesh position={[0, 0.05, 0]} receiveShadow>
          <boxGeometry args={[15, 0.1, 20]} />
          <meshStandardMaterial color="#22c55e" roughness={0.95} /> {/* Grass */}
        </mesh>
      </group>
    </group>
  );
}

// 3. East Spoke: Duncan Sportsplex
function EastSpokeSportsplex() {
  return (
    <group>
      {/* Sportsplex Stadium Stands (Exterior Wedge shape) */}
      <mesh position={[0, 3, -12]} rotation={[0.25, 0, 0]} castShadow>
        <boxGeometry args={[25, 6, 8]} />
        <meshStandardMaterial color="#64748b" roughness={0.5} />
      </mesh>
      {/* Bleacher roof */}
      <mesh position={[0, 7.5, -13]} rotation={[0.1, 0, 0]} castShadow>
        <boxGeometry args={[27, 0.3, 10]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>

      {/* Red Athletics Running Track Oval */}
      <mesh position={[0, 0.05, 12]} receiveShadow>
        <ringGeometry args={[15, 20, 32]} />
        <meshStandardMaterial color="#b91c1c" roughness={0.9} /> {/* Terracotta track */}
      </mesh>
      {/* Inner Track Lawn */}
      <mesh position={[0, 0.04, 12]} receiveShadow>
        <circleGeometry args={[14.8, 32]} />
        <meshStandardMaterial color="#22c55e" roughness={0.95} />
      </mesh>
    </group>
  );
}

// 4. South Spoke: Downtown Duncan Grid & Totem Poles
function SouthSpokeDowntown() {
  return (
    <group>
      {/* Boutique retail storefront buildings in a grid row */}
      {[-25, -12, 0, 12, 25].map((xOffset, index) => (
        <group key={index} position={[xOffset, 0, 0]}>
          <mesh position={[0, 4.5, 0]} castShadow receiveShadow>
            <boxGeometry args={[10, 9, 12]} />
            <meshStandardMaterial 
              color={index % 2 === 0 ? '#7f1d1d' : '#451a03'} // Red brick vs dark brown facades
              roughness={0.8} 
            />
          </mesh>
          {/* Shop signage box */}
          <mesh position={[0, 6, 6.1]} castShadow>
            <boxGeometry args={[8, 1.2, 0.3]} />
            <meshStandardMaterial color="#fef08a" roughness={0.3} />
          </mesh>
        </group>
      ))}

      {/* Decorative Lampposts and Totem Pole Cylinders */}
      {[-20, -5, 5, 20].map((xOffset, index) => (
        <group key={index} position={[xOffset, 0, 10]}>
          {/* Totem Pole */}
          <mesh position={[0, 3.5, 0]} castShadow>
            <cylinderGeometry args={[0.5, 0.5, 7, 12]} />
            <meshStandardMaterial color="#ea580c" roughness={0.7} /> {/* Illustrated cedar texture */}
          </mesh>
          {/* Heritage green lamppost */}
          <mesh position={[1.5, 2.5, 0]} castShadow>
            <cylinderGeometry args={[0.08, 0.08, 5, 8]} />
            <meshStandardMaterial color="#166534" roughness={0.5} /> {/* Historic forest green */}
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function MapEnvironment() {
  return (
    <group>
      {/* 1. Global Terrain / Ground Grid (Realistic Duncan basin) */}
      {/* High-quality rolling hills terrain */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2400, 2400]} />
        <meshStandardMaterial color="#1b4332" roughness={0.95} /> {/* Deep PNW evergreen green */}
      </mesh>

      {/* 2. Waterways: The Cowichan Riverbed spline */}
      {/* Positioned in the South X: [-1000, 1000], Z: [500, 900] */}
      <mesh position={[0, 0.1, 600]} rotation={[-Math.PI / 2, 0, 0.05]} receiveShadow>
        <planeGeometry args={[2000, 80]} />
        <meshStandardMaterial color="#1d4ed8" roughness={0.3} metalness={0.8} />
      </mesh>

      {/* 3. The Central Hub Spoke [0, 0, 0] */}
      <group position={[0, 0.1, 0]}>
        <CommunityCentreHub />
      </group>

      {/* 4. North Spoke - École Mount Prevost & Evans Park [200, 10, -700] */}
      <group position={[200, 10, -700]}>
        <SomenosNorthSpoke />
      </group>

      {/* 5. East Spoke - Sportsplex [800, 5, 200] */}
      <group position={[800, 5, 200]}>
        <EastSpokeSportsplex />
      </group>

      {/* 6. South Spoke - Downtown Duncan [0, 0, 700] */}
      <group position={[0, 0.1, 700]}>
        <SouthSpokeDowntown />
      </group>

      {/* --- THE THREE GLOWING NEON LOOPS --- */}
      {/* Orange Loop Line: West Starting hills down Skinner Rd to Central Hub */}
      <mesh position={[-400, 0.2, -100]} rotation={[-Math.PI / 2, 0, -Math.PI / 12]}>
        <planeGeometry args={[840, 2.5]} />
        <meshBasicMaterial color="#ff7e33" />
      </mesh>

      {/* Blue Loop Spline: Connecting North Spoke & Marsh to Hub */}
      <mesh position={[100, 0.2, -350]} rotation={[-Math.PI / 2, 0, Math.PI / 5]}>
        <planeGeometry args={[800, 2.5]} />
        <meshBasicMaterial color="#3399ff" />
      </mesh>

      {/* Pink Loop Line: Connecting Sportsplex, River, & Downtown to Hub */}
      <mesh position={[400, 0.2, 450]} rotation={[-Math.PI / 2, 0, -Math.PI / 4]}>
        <planeGeometry args={[950, 2.5]} />
        <meshBasicMaterial color="#ff33aa" />
      </mesh>
    </group>
  );
}
