import { Canvas } from '@react-three/fiber';
import { useEffect } from 'react';
import MapLabCamera from './MapLabCamera.jsx';
import MapLabHud from './MapLabHud.jsx';
import { MapLabPlanningGeometry } from './mapLabRenderers.jsx';

export default function MapLabScene() {
  useEffect(() => {
    document.title = "S'mores'Katamari Map Lab";
  }, []);

  return (
    <div className="game-shell maplab-shell" data-maplab-active="true">
      <div className="canvas-wrap" data-maplab-canvas="clean">
        <Canvas
          orthographic
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [0, 2450, 0], zoom: 0.16, near: 0.1, far: 6000 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <color attach="background" args={['#0b0f19']} />
          <ambientLight intensity={1.15} />
          <directionalLight position={[220, 420, 160]} intensity={1.4} />
          <MapLabPlanningGeometry />
          <MapLabCamera />
        </Canvas>
      </div>
      <MapLabHud />
    </div>
  );
}
