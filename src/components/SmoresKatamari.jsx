import React, { useRef, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Marshmallow, GrahamCracker, ChocolateBlock, CatSlipper } from './Collectibles';

export function SmoresKatamari({ position, collectibles, onCollect, activeLoop, setActiveLoop }) {
  const sphereRef = useRef();
  const groupRef = useRef();
  
  const { camera } = useThree();

  // Local state for Katamari size and rolling physics
  const [size, setSize] = useState(0.05); // Radius starts at 5cm (0.05m)
  const [rolledUp, setRolledUp] = useState([]); // Array of { type, offsetPosition, scale, id }
  const [speed, setSpeed] = useState(0);

  // Key state tracking
  const keysPressed = useRef({
    w: false, a: false, s: false, d: false,
    ArrowUp: false, ArrowLeft: false, ArrowDown: false, ArrowRight: false,
    r: false
  });

  // Track position manually with a vector for high-speed physics calculations
  const katamariPosition = useRef(new THREE.Vector3(...position));
  const velocity = useRef(new THREE.Vector3(0, 0, 0));
  
  // Setup keyboard event listeners
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key in keysPressed.current) {
        keysPressed.current[e.key] = true;
      }
    };
    const handleKeyUp = (e) => {
      if (e.key in keysPressed.current) {
        keysPressed.current[e.key] = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current || !sphereRef.current) return;

    // --- 1. USER INPUTS & ACCELERATION ---
    const speedMultiplier = 15.0; // Acceleration force
    const moveVector = new THREE.Vector3(0, 0, 0);

    if (keysPressed.current.w || keysPressed.current.ArrowUp) moveVector.z -= 1;
    if (keysPressed.current.s || keysPressed.current.ArrowDown) moveVector.z += 1;
    if (keysPressed.current.a || keysPressed.current.ArrowLeft) moveVector.x -= 1;
    if (keysPressed.current.d || keysPressed.current.ArrowRight) moveVector.x += 1;

    // Reset Katamari if 'R' is pressed
    if (keysPressed.current.r) {
      katamariPosition.current.set(...position);
      velocity.current.set(0, 0, 0);
      setSize(0.05);
      setRolledUp([]);
      if (onCollect) onCollect('reset');
      setActiveLoop('Spawn');
      return;
    }

    // Apply acceleration force
    if (moveVector.lengthSq() > 0) {
      moveVector.normalize();
      velocity.current.addScaledVector(moveVector, speedMultiplier * delta);
    }

    // Apply friction/drag to slow down naturally
    velocity.current.multiplyScalar(Math.exp(-4.0 * delta));

    // Cap maximum speed based on size (larger Katamari rolls slightly slower but has more inertia)
    const maxSpeed = 15.0 + (size * 5.0);
    if (velocity.current.length() > maxSpeed) {
      velocity.current.setLength(maxSpeed);
    }

    // --- 2. POSITION UPDATE & BORDER COLLISIONS ---
    const nextPos = katamariPosition.current.clone().addScaledVector(velocity.current, delta);

    // Enforce our active Playable Corridor bounds in-engine (Soft-Bounds coordinates)
    // Floor is Y: 35 inside Smudge's starting house X:[-810, -780], Z:[-210, -180]
    // Outside the house, height drops to Y: 0
    let currentFloor = 35.15;

    // Is the player still in the starting neighborhood?
    const isNearHouse = nextPos.distanceTo(new THREE.Vector3(-800, 35, -200)) < 30.0;
    if (!isNearHouse) {
      currentFloor = 0.05;
      
      // Dynamic loop tracking based on coordinates
      if (nextPos.x > -500 && nextPos.x < 500 && nextPos.z > -200 && nextPos.z < 200) {
        setActiveLoop('Hub');
      } else if (nextPos.x < -300) {
        setActiveLoop('Orange');
      } else if (nextPos.z < -400) {
        setActiveLoop('Blue');
      } else if (nextPos.z > 400 || nextPos.x > 500) {
        setActiveLoop('Pink');
      }
    } else {
      setActiveLoop('Spawn');
    }

    // Smooth gravity drop to floor
    nextPos.y = currentFloor;

    // Update coordinates
    katamariPosition.current.copy(nextPos);
    groupRef.current.position.copy(katamariPosition.current);

    // Update speed HUD state
    setSpeed(velocity.current.length());

    // --- 3. VISUAL ROTATION (Based on rolling movement) ---
    const speedVal = velocity.current.length();
    if (speedVal > 0.01) {
      // Rotation angle is proportional to distance rolled / radius
      const rotationAngle = (speedVal * delta) / size;
      
      // Axis of rotation is perpendicular to both the movement vector and UP vector
      const rollDirection = velocity.current.clone().normalize();
      const rotationAxis = new THREE.Vector3(0, 1, 0).cross(rollDirection).normalize();
      
      const q = new THREE.Quaternion().setFromAxisAngle(rotationAxis, rotationAngle);
      sphereRef.current.quaternion.premultiply(q);
    }

    // --- 4. ITEM COLLISION & ROLL-UP MECHANIC ---
    // Check distance with uncollected items
    collectibles.forEach((item) => {
      const itemPos = new THREE.Vector3(...item.position);
      const dist = katamariPosition.current.distanceTo(itemPos);
      
      // Collision threshold: Katamari radius + item bounds radius
      const reach = size + item.size;

      if (dist < reach) {
        // Collect!
        // 1. Calculate relative offset position in the Katamari's local rotating frame
        const globalOffset = itemPos.clone().sub(katamariPosition.current);
        const localOffset = globalOffset.clone().applyQuaternion(sphereRef.current.quaternion.clone().invert());
        
        // 2. Parents the item inside the Katamari mesh
        setRolledUp((prev) => [
          ...prev,
          {
            id: item.id,
            type: item.type,
            offsetPosition: [localOffset.x, localOffset.y, localOffset.z],
            scale: item.meshScale
          }
        ]);

        // 3. Scale up the Katamari size
        setSize((prevSize) => {
          const newSize = prevSize + (0.01 * item.meshScale);
          if (onCollect) onCollect(item.id, newSize);
          return newSize;
        });
      }
    });

    // --- 5. THIRD-PERSON CAMERA TRACKING (Smooth Lerp) ---
    // Target position is offset behind the player
    const backOffset = velocity.current.clone().normalize();
    if (backOffset.lengthSq() === 0) {
      backOffset.set(0, 0, 1); // Default camera angle
    }
    
    // Zoom camera back proportionally as Katamari grows
    const cameraDist = 3.0 + (size * 12.0);
    const cameraHeight = 1.5 + (size * 6.0);

    const targetCameraPos = katamariPosition.current.clone()
      .addScaledVector(backOffset, -cameraDist)
      .add(new THREE.Vector3(0, cameraHeight, 0));

    // Smoothly interpolate the camera position
    camera.position.lerp(targetCameraPos, 0.1);
    
    // Make the camera look at the center of the Katamari
    camera.lookAt(katamariPosition.current.clone().add(new THREE.Vector3(0, size * 0.5, 0)));
  });

  // Render collectible meshes parented to the rotating Katamari
  const renderRolledUpItem = (item, index) => {
    const props = {
      key: index,
      position: item.offsetPosition,
      scale: item.scale
    };

    switch (item.type) {
      case 'marshmallow':
        return <Marshmallow {...props} />;
      case 'cracker':
        return <GrahamCracker {...props} />;
      case 'chocolate':
        return <ChocolateBlock {...props} />;
      case 'slipper':
        return <CatSlipper {...props} />;
      default:
        return null;
    }
  };

  return (
    <group ref={groupRef}>
      {/* Visual Rotating Katamari Core */}
      <group ref={sphereRef}>
        {/* The Base Sphere (Colorful multi-toned studded style) */}
        <mesh castShadow>
          <sphereGeometry args={[size, 32, 32]} />
          <meshStandardMaterial color="#ec4899" roughness={0.4} metalness={0.1} /> {/* Vibrant Katamari Pink */}
        </mesh>
        
        {/* Katamari classic rounded nubs/studs surrounding the sphere */}
        <group>
          {[-0.8, -0.4, 0, 0.4, 0.8].map((lat, latIdx) => 
            [-0.8, -0.4, 0, 0.4, 0.8].map((lon, lonIdx) => {
              const nubPos = new THREE.Vector3(
                Math.sin(lon) * Math.cos(lat),
                Math.sin(lat),
                Math.cos(lon) * Math.cos(lat)
              ).multiplyScalar(size);
              
              return (
                <mesh key={`${latIdx}-${lonIdx}`} position={[nubPos.x, nubPos.y, nubPos.z]}>
                  <sphereGeometry args={[size * 0.28, 8, 8]} />
                  <meshStandardMaterial color="#facc15" roughness={0.5} /> {/* Golden nubs */}
                </mesh>
              );
            })
          )}
        </group>

        {/* Dynamic Rolled-Up Collectibles rotated inside the ball */}
        {rolledUp.map(renderRolledUpItem)}
      </group>
      
      {/* Dynamic light pointing down on the Katamari for legibility */}
      <spotLight 
        position={[0, 10, 0]} 
        angle={0.6} 
        penumbra={0.5} 
        intensity={1.5} 
        castShadow 
      />
    </group>
  );
}
