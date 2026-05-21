import { useEffect, useRef } from 'react';

const KEY_MAP = {
  KeyW: 'forward',
  ArrowUp: 'forward',
  KeyS: 'backward',
  ArrowDown: 'backward',
  KeyA: 'left',
  ArrowLeft: 'left',
  KeyD: 'right',
  ArrowRight: 'right'
};

export function useKeyboardInput() {
  const inputRef = useRef({ forward: false, backward: false, left: false, right: false, audioUnlocked: false });

  useEffect(() => {
    const setKey = (event, isDown) => {
      const mapped = KEY_MAP[event.code];
      if (!mapped) return;
      inputRef.current[mapped] = isDown;
      inputRef.current.audioUnlocked = true;
      event.preventDefault();
    };
    const down = (event) => setKey(event, true);
    const up = (event) => setKey(event, false);
    window.addEventListener('keydown', down, { passive: false });
    window.addEventListener('keyup', up, { passive: false });
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  return inputRef;
}

export function getMoveVector(inputState) {
  const x = (inputState.right ? 1 : 0) - (inputState.left ? 1 : 0);
  const z = (inputState.backward ? 1 : 0) - (inputState.forward ? 1 : 0);
  const length = Math.hypot(x, z);
  if (length > 1) return { x: x / length, z: z / length };
  return { x, z };
}
