import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { CAMERA_BOOKMARKS, resolveCameraBookmarkIndex } from '../devMode/cameraBookmarks.js';

const DEV_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'ShiftLeft', 'ShiftRight', 'Escape']);
const FREE_FLY_BASE_SPEED = 42;
const move = new THREE.Vector3();
const forward = new THREE.Vector3();
const right = new THREE.Vector3();
const up = new THREE.Vector3(0, 1, 0);
const euler = new THREE.Euler(0, 0, 0, 'YXZ');

export default function FreeFlyCamera({ enabled, onExit, initialBookmarkIndex }) {
  const { camera, gl } = useThree();
  const keysRef = useRef(new Set());
  const draggingRef = useRef(false);
  const yawRef = useRef(0);
  const pitchRef = useRef(0);

  useEffect(() => {
    if (!enabled) {
      keysRef.current.clear();
      draggingRef.current = false;
      return;
    }

    const initialBookmark = CAMERA_BOOKMARKS[initialBookmarkIndex];
    if (initialBookmark) {
      camera.position.set(...initialBookmark.position);
      camera.lookAt(new THREE.Vector3(...initialBookmark.lookAt));
      window.dispatchEvent(new CustomEvent('osm-bookmark-changed', { detail: initialBookmark }));
    } else {
      camera.position.set(-103, 7.8, 71.5);
      camera.lookAt(-103, 0.95, 65.5);
    }

    euler.setFromQuaternion(camera.quaternion, 'YXZ');
    pitchRef.current = euler.x;
    yawRef.current = euler.y;

    const canvas = gl.domElement;
    const stopDevKey = (event) => {
      if (!DEV_KEYS.has(event.code)) return false;
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation?.();
      return true;
    };
    const onKeyDown = (event) => {
      const bookmarkIdx = resolveCameraBookmarkIndex(event);
      if (bookmarkIdx !== undefined) {
        const bookmark = CAMERA_BOOKMARKS[bookmarkIdx];
        camera.position.set(...bookmark.position);
        camera.lookAt(new THREE.Vector3(...bookmark.lookAt));

        euler.setFromQuaternion(camera.quaternion, 'YXZ');
        pitchRef.current = euler.x;
        yawRef.current = euler.y;

        event.preventDefault();
        event.stopPropagation();

        window.dispatchEvent(new CustomEvent('osm-bookmark-changed', { detail: bookmark }));
        return;
      }

      if (!stopDevKey(event)) return;
      if (event.code === 'Escape') {
        document.exitPointerLock?.();
        onExit?.();
        return;
      }
      keysRef.current.add(event.code);
    };
    const onKeyUp = (event) => {
      if (!stopDevKey(event)) return;
      keysRef.current.delete(event.code);
    };
    const onPointerDown = (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      if (event.button !== 0) return;
      draggingRef.current = true;
      canvas.requestPointerLock?.();
    };
    const onPointerUp = () => {
      draggingRef.current = false;
    };
    const onMouseMove = (event) => {
      const locked = document.pointerLockElement === canvas;
      if (!locked && !draggingRef.current) return;
      yawRef.current -= event.movementX * 0.0022;
      pitchRef.current = THREE.MathUtils.clamp(pitchRef.current - event.movementY * 0.0022, -Math.PI / 2 + 0.05, Math.PI / 2 - 0.05);
    };
    const onPointerLockChange = () => {
      if (document.pointerLockElement !== canvas) draggingRef.current = false;
    };

    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('keyup', onKeyUp, true);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('pointerlockchange', onPointerLockChange);
    canvas.addEventListener('pointerdown', onPointerDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('keyup', onKeyUp, true);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      canvas.removeEventListener('pointerdown', onPointerDown);
      if (document.pointerLockElement === canvas) document.exitPointerLock?.();
      keysRef.current.clear();
      draggingRef.current = false;
    };
  }, [camera, enabled, gl, initialBookmarkIndex, onExit]);

  useFrame((_, dt) => {
    if (!enabled) return;

    euler.set(pitchRef.current, yawRef.current, 0, 'YXZ');
    camera.quaternion.setFromEuler(euler);

    move.set(0, 0, 0);
    const keys = keysRef.current;
    if (keys.has('KeyW')) move.z -= 1;
    if (keys.has('KeyS')) move.z += 1;
    if (keys.has('KeyA')) move.x -= 1;
    if (keys.has('KeyD')) move.x += 1;
    if (keys.has('Space')) move.y += 1;
    if (keys.has('ShiftLeft') || keys.has('ShiftRight')) move.y -= 1;
    if (move.lengthSq() === 0) return;

    forward.set(0, 0, -1).applyQuaternion(camera.quaternion);
    right.set(1, 0, 0).applyQuaternion(camera.quaternion);
    const distance = FREE_FLY_BASE_SPEED * Math.min(dt, 0.05);
    const delta = forward.multiplyScalar(-move.z)
      .add(right.multiplyScalar(move.x))
      .addScaledVector(up, move.y)
      .normalize()
      .multiplyScalar(distance);
    camera.position.add(delta);
  });

  return null;
}
