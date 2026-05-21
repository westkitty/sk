import React from 'react';

export function HUD({ size, speed, activeLoop, score, targetScore, collectiblesCount }) {
  // Format size for user presentation
  const formatSize = (meters) => {
    if (meters < 1.0) {
      return `${(meters * 100).toFixed(1)} cm`;
    }
    return `${meters.toFixed(2)} m`;
  };

  // Get active loop color scheme
  const getLoopDetails = () => {
    switch (activeLoop) {
      case 'Orange':
        return { name: 'Orange Loop: Skinner Suburban Descent', color: '#ff7e33' };
      case 'Blue':
        return { name: 'Blue Loop: Somenos Trail & Marsh', color: '#3399ff' };
      case 'Pink':
        return { name: 'Pink Loop: Riverbed & Downtown Core', color: '#ff33aa' };
      default:
        return { name: 'Spawn Zone: 6030 Stoneridge Road', color: '#ffcc00' };
    }
  };

  const loop = getLoopDetails();

  return (
    <div className="game-hud-container" style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      fontFamily: '"Outfit", "Inter", sans-serif',
      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '24px',
      boxSizing: 'border-box',
      zIndex: 10
    }}>
      {/* Top Header Row */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        width: '100%'
      }}>
        {/* Left Side: Size Widget */}
        <div style={{
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(12px)',
          borderRadius: '16px',
          padding: '16px 24px',
          border: `2px solid ${loop.color}`,
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          pointerEvents: 'auto',
          transition: 'all 0.3s ease'
        }}>
          <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '2px', color: 'rgba(255, 255, 255, 0.6)' }}>
            Katamari Size
          </span>
          <span style={{ fontSize: '38px', fontWeight: 800, color: loop.color, textShadow: `0 0 10px ${loop.color}44`, lineHeight: '1.2' }}>
            {formatSize(size)}
          </span>
          <span style={{ fontSize: '12px', marginTop: '4px', color: '#a0aec0' }}>
            Goal: {formatSize(targetScore)}
          </span>
        </div>

        {/* Center: Title / Logo */}
        <div style={{
          background: 'linear-gradient(135deg, #1e293b, #0f172a)',
          borderRadius: '24px',
          padding: '8px 24px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
        }}>
          <span style={{ fontSize: '20px' }}>🐱</span>
          <span style={{ fontWeight: 800, letterSpacing: '1px', fontSize: '14px', textTransform: 'uppercase' }}>
            S'mores'Katamari
          </span>
        </div>

        {/* Right Side: Collectibles Checklist */}
        <div style={{
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(12px)',
          borderRadius: '16px',
          padding: '16px 20px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          display: 'flex',
          flexDirection: 'column',
          width: '200px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          pointerEvents: 'auto'
        }}>
          <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: 'rgba(255, 255, 255, 0.6)', marginBottom: '8px' }}>
            Spawn Zone Rollout
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: size >= 0.08 ? '#48bb78' : '#fff' }}>
              <span>🍬 Marshmallows</span>
              <span>{size >= 0.08 ? '✓' : '0/4'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: size >= 0.15 ? '#48bb78' : '#fff' }}>
              <span>🍪 Graham Crackers</span>
              <span>{size >= 0.15 ? '✓' : '0/2'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: size >= 0.25 ? '#48bb78' : '#fff' }}>
              <span>🍫 Chocolate Blocks</span>
              <span>{size >= 0.25 ? '✓' : '0/1'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: size >= 0.40 ? '#48bb78' : '#fff' }}>
              <span>👟 Cat Slippers</span>
              <span>{size >= 0.40 ? '✓' : '0/1'}</span>
            </div>
          </div>
          <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', marginTop: '8px', paddingTop: '8px', fontSize: '11px', color: '#a0aec0', display: 'flex', justifyContent: 'space-between' }}>
            <span>Total Items:</span>
            <span style={{ fontWeight: 'bold', color: '#fff' }}>{collectiblesCount} rolled</span>
          </div>
        </div>
      </div>

      {/* Bottom Interface Row */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        width: '100%'
      }}>
        {/* Bottom Left: Controls Guide */}
        <div style={{
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(12px)',
          borderRadius: '12px',
          padding: '12px 16px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          fontSize: '11px',
          color: '#cbd5e1',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
        }}>
          <div style={{ fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px', color: '#fff' }}>
            Smudge's Controls
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            <div><span style={{ background: '#334155', padding: '2px 6px', borderRadius: '4px', marginRight: '4px' }}>W A S D</span> / <span style={{ background: '#334155', padding: '2px 6px', borderRadius: '4px', marginRight: '4px' }}>Arrows</span> to Roll Katamari</div>
            <div style={{ marginTop: '2px' }}><span style={{ background: '#334155', padding: '2px 6px', borderRadius: '4px', marginRight: '4px' }}>R</span> Reset to Fireplace Hearth</div>
          </div>
        </div>

        {/* Bottom Center: Traversal Loop Indicator */}
        <div style={{
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(12px)',
          borderRadius: '24px',
          padding: '10px 28px',
          border: `2px solid ${loop.color}`,
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          boxShadow: '0 4px 24px rgba(0, 0, 0, 0.4)'
        }}>
          <div style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            backgroundColor: loop.color,
            boxShadow: `0 0 10px ${loop.color}`
          }} />
          <span style={{ fontWeight: 600, fontSize: '13px', letterSpacing: '0.5px' }}>
            {loop.name}
          </span>
        </div>

        {/* Bottom Right: Speed HUD */}
        <div style={{
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(12px)',
          borderRadius: '16px',
          padding: '12px 20px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          alignItems: 'baseline',
          gap: '4px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
        }}>
          <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'rgba(255, 255, 255, 0.6)' }}>Speed:</span>
          <span style={{ fontSize: '20px', fontWeight: 800 }}>{(speed * 30).toFixed(0)}</span>
          <span style={{ fontSize: '11px', color: '#cbd5e1' }}>km/h</span>
        </div>
      </div>
    </div>
  );
}
