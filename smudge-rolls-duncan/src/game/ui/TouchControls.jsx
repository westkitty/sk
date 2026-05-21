import { useRef, useState } from 'react';
import { setTouchVector } from '../player/controls.js';

export default function TouchControls({ inputRef, enabled }) {
  const padRef = useRef(null);
  const [stick, setStick] = useState({ x: 0, y: 0, active: false });
  if (!enabled) return null;

  const updateTouch = (event) => {
    const rect = padRef.current.getBoundingClientRect();
    const touch = event.touches?.[0] ?? event;
    const dx = touch.clientX - (rect.left + rect.width / 2);
    const dy = touch.clientY - (rect.top + rect.height / 2);
    const max = rect.width * 0.36;
    const length = Math.hypot(dx, dy);
    const scale = length > max ? max / length : 1;
    const x = (dx * scale) / max;
    const y = (dy * scale) / max;
    setStick({ x: dx * scale, y: dy * scale, active: true });
    setTouchVector(inputRef.current, x, y);
    event.preventDefault();
  };

  const clearTouch = () => {
    setStick({ x: 0, y: 0, active: false });
    setTouchVector(inputRef.current, 0, 0);
  };

  return (
    <div
      ref={padRef}
      className="touch-pad"
      aria-label="Touch movement control"
      onPointerDown={updateTouch}
      onPointerMove={(event) => { if (stick.active) updateTouch(event); }}
      onPointerUp={clearTouch}
      onPointerCancel={clearTouch}
      onTouchStart={updateTouch}
      onTouchMove={updateTouch}
      onTouchEnd={clearTouch}
    >
      <span className="touch-stick" style={{ transform: `translate(${stick.x}px, ${stick.y}px)` }} />
    </div>
  );
}
