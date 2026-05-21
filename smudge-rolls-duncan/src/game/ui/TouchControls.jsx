import { useEffect, useRef, useState } from 'react';
import { setTouchVector } from '../player/controls.js';

export default function TouchControls({ inputRef, enabled }) {
  const padRef = useRef(null);
  const [stick, setStick] = useState({ x: 0, y: 0 });
  const activeRef = useRef(false);
  const coordRef = useRef({ x: 0, y: 0 });
  const decayRef = useRef(null);

  useEffect(() => {
    return () => {
      if (decayRef.current) cancelAnimationFrame(decayRef.current);
    };
  }, []);

  if (!enabled) return null;

  const updateTouch = (event) => {
    if (decayRef.current) {
      cancelAnimationFrame(decayRef.current);
      decayRef.current = null;
    }
    
    if (!padRef.current) return;
    const rect = padRef.current.getBoundingClientRect();
    
    // Unified PointerEvents client coords
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    
    const max = rect.width * 0.36;
    const length = Math.hypot(dx, dy);
    const scale = length > max ? max / length : 1;
    const x = (dx * scale) / max;
    const y = (dy * scale) / max;
    
    const stickX = dx * scale;
    const stickY = dy * scale;
    
    coordRef.current = { x: stickX, y: stickY };
    activeRef.current = true;
    
    setStick({ x: stickX, y: stickY });
    setTouchVector(inputRef.current, x, y);
    
    if (event.cancelable) event.preventDefault();
  };

  const clearTouch = () => {
    activeRef.current = false;
    if (decayRef.current) cancelAnimationFrame(decayRef.current);
    
    const decay = () => {
      coordRef.current.x *= 0.88;
      coordRef.current.y *= 0.88;
      
      const currentX = coordRef.current.x;
      const currentY = coordRef.current.y;
      
      if (!padRef.current) {
        setStick({ x: 0, y: 0 });
        setTouchVector(inputRef.current, 0, 0);
        return;
      }
      
      const rect = padRef.current.getBoundingClientRect();
      const max = rect.width * 0.36;
      const x = currentX / max;
      const y = currentY / max;
      
      if (Math.hypot(currentX, currentY) < 1.0) {
        coordRef.current = { x: 0, y: 0 };
        setStick({ x: 0, y: 0 });
        setTouchVector(inputRef.current, 0, 0);
        decayRef.current = null;
      } else {
        setStick({ x: currentX, y: currentY });
        setTouchVector(inputRef.current, x, y);
        decayRef.current = requestAnimationFrame(decay);
      }
    };
    
    decayRef.current = requestAnimationFrame(decay);
  };

  return (
    <div
      ref={padRef}
      className="touch-pad"
      aria-label="Touch movement control"
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        updateTouch(event);
      }}
      onPointerMove={(event) => {
        if (activeRef.current) {
          updateTouch(event);
        }
      }}
      onPointerUp={(event) => {
        try {
          event.currentTarget.releasePointerCapture(event.pointerId);
        } catch (err) {
          // ignore if release fails on unmount/re-parent
        }
        clearTouch();
      }}
      onPointerCancel={(event) => {
        try {
          event.currentTarget.releasePointerCapture(event.pointerId);
        } catch (err) {
          // ignore if release fails
        }
        clearTouch();
      }}
    >
      <span className="touch-stick" style={{ transform: `translate(${stick.x}px, ${stick.y}px)` }} />
    </div>
  );
}
