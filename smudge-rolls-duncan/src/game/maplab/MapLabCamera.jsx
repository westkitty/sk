import { OrbitControls } from '@react-three/drei';
import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { MAPLAB_BOUNDS } from './mapLabData.js';

export default function MapLabCamera() {
  const { camera, size } = useThree();
  const xs = MAPLAB_BOUNDS.points.map(([x]) => x);
  const zs = MAPLAB_BOUNDS.points.map(([, z]) => z);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minZ = Math.min(...zs);
  const maxZ = Math.max(...zs);

  const mapWidth = maxX - minX;
  const mapHeight = maxZ - minZ;
  const center = [(minX + maxX) / 2, (minZ + maxZ) / 2];

  useEffect(() => {
    // 15% padding so the map is centered and fits beautifully
    const padding = 1.15;
    const zoomX = size.width / (mapWidth * padding);
    const zoomY = size.height / (mapHeight * padding);
    const optimalZoom = Math.min(zoomX, zoomY);

    camera.position.set(center[0], 2450, center[1]);
    camera.zoom = optimalZoom;
    camera.lookAt(center[0], 0, center[1]);
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height, center[0], center[1], mapWidth, mapHeight]);

  return (
    <OrbitControls
      target={[center[0], 0, center[1]]}
      enableDamping
      enablePan
      enableRotate={false}
      minZoom={0.02}
      maxZoom={2.0}
    />
  );
}
