import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Sky } from '@react-three/drei';
import { SmoresKatamari } from './SmoresKatamari';
import { SmudgesHouse } from './SmudgesHouse';
import { MapEnvironment } from './MapEnvironment';
import { INITIAL_COLLECTIBLES, Marshmallow, GrahamCracker, ChocolateBlock, CatSlipper } from './Collectibles';
import { HUD } from './HUD';

export default function GameScene() {
  // Game metrics state
  const [size, setSize] = useState(0.05); // Katamari starting radius (5cm)
  const [speed, setSpeed] = useState(0);
  const [activeLoop, setActiveLoop] = useState('Spawn');
  const [score, setScore] = useState(0);
  const [targetScore, setTargetScore] = useState(0.60); // Roll up enough items to clear Stoneridge drive! (60cm)

  // Track collectibles state in the scene
  const [collectibles, setCollectibles] = useState(INITIAL_COLLECTIBLES);
  const [rolledUpCount, setRolledUpCount] = useState(0);

  // Spawning coordinates matching West Spoke duplex starting hearth
  const spawnPosition = [-805.0, 35.25, -202.0];

  // Callback when player rolls over a marshmallow/cookie
  const handleCollect = (collectedId, newSize) => {
    if (collectedId === 'reset') {
      // Full game reset
      setCollectibles(INITIAL_COLLECTIBLES);
      setRolledUpCount(0);
      setSize(0.05);
      setScore(0);
      return;
    }

    // Filter out the collected item from the ground scene
    setCollectibles((prev) => prev.filter((item) => item.id !== collectedId));
    
    // Update score metrics
    setRolledUpCount((prev) => prev + 1);
    if (newSize) {
      setSize(newSize);
      setScore((prev) => prev + 10);
    }
  };

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', background: '#0f172a' }}>
      
      {/* 1. THREE.JS 3D CANVAS */}
      <Canvas
        shadows
        camera={{ position: [-808, 37, -195], fov: 60 }}
        dpr={[1, 1.5]} // Performance optimized device pixel ratio cap
        style={{ width: '100%', height: '100%' }}
      >
        {/* Environment Sky & Stars background */}
        <Sky 
          distance={450000} 
          sunPosition={[-800, 300, -200]} 
          inclination={0} 
          azimuth={0.25} 
          mieCoefficient={0.005}
          mieDirectionalG={0.8}
          rayleigh={3}
        />
        <Stars 
          radius={100} 
          depth={50} 
          count={5000} 
          factor={4} 
          saturation={0.5} 
          fade 
          speed={1} 
        />

        {/* Global Lights */}
        <ambientLight intensity={0.6} color="#e0f2fe" />
        <directionalLight
          position={[-820, 60, -180]}
          intensity={1.2}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-far={100}
          shadow-camera-left={-20}
          shadow-camera-right={20}
          shadow-camera-top={20}
          shadow-camera-bottom={-20}
        />

        {/* Playable starting house duplex parented at West Spoke [-800, 35, -200] */}
        <group position={[-800, 35, -200]}>
          <SmudgesHouse />
        </group>

        {/* Open World Landmark Exteriors & Loop splines */}
        <MapEnvironment />

        {/* Spawn individual uncollected items on the floor */}
        {collectibles.map((item) => {
          let ItemComponent;
          if (item.type === 'marshmallow') ItemComponent = Marshmallow;
          else if (item.type === 'cracker') ItemComponent = GrahamCracker;
          else if (item.type === 'chocolate') ItemComponent = ChocolateBlock;
          else ItemComponent = CatSlipper;

          return (
            <group key={item.id} position={item.position}>
              <ItemComponent scale={item.meshScale} />
            </group>
          );
        })}

        {/* Playable Rolling Katamari Sphere */}
        <SmoresKatamari
          position={spawnPosition}
          collectibles={collectibles}
          onCollect={handleCollect}
          activeLoop={activeLoop}
          setActiveLoop={setActiveLoop}
        />
      </Canvas>

      {/* 2. GAME HUD STATE LAYER */}
      <HUD
        size={size}
        speed={speed}
        activeLoop={activeLoop}
        score={score}
        targetScore={targetScore}
        collectiblesCount={rolledUpCount}
      />
    </div>
  );
}
