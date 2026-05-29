import { OrbitControls } from '@react-three/drei';
import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { MAPLAB_BOUNDS } from './mapLabData.js';

export default function MapLabCamera() {
  const { camera } = useThree();
  const xs = MAPLAB_BOUNDS.points.map(([x]) => x);
  const zs = MAPLAB_BOUNDS.points.map(([, z]) => z);
  const center = [
    (Math.min(...xs) + Math.max(...xs)) / 2,
    (Math.min(...zs) + Math.max(...zs)) / 2
  ];

  useEffect(() => {
    camera.position.set(center[0], 2450, center[1] + 35);
    camera.zoom = 0.16;
    camera.lookAt(center[0], 0, center[1]);
    camera.updateProjectionMatrix();
  }, [camera, center]);

  return (
    <OrbitControls
      target={[center[0], 0, center[1]]}
      enableDamping
      enablePan
      enableRotate={false}
      minZoom={0.08}
      maxZoom={0.9}
    />
  );
}
