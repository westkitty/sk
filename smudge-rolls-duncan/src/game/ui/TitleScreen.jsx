import { useEffect, useState } from 'react';
import { createClickWindowCounter } from '../devMode/devModeTrigger.js';

const devTrigger = createClickWindowCounter({ requiredClicks: 5, windowMs: 3000 });

export default function TitleScreen({ mode, options, onStart, onOpenOptions, onCloseOptions, onOptionsChange, onDevMode }) {
  const [launching, setLaunching] = useState(false);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.code === 'Enter' && mode !== 'options') {
        event.preventDefault();
        beginStart();
      }
      if (event.code === 'Escape' && mode === 'options') {
        event.preventDefault();
        onCloseOptions();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const beginStart = () => {
    if (launching) return;
    setLaunching(true);
    window.setTimeout(onStart, 780);
  };

  const handleDevStarClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (devTrigger.recordClick()) onDevMode?.();
  };

  return (
    <div className={`title-screen ${launching ? 'is-launching' : ''}`}>
      <img className="title-art" src="/assets/title/smores-title-card.png" alt="S'mores Katamari title art" />
      <button
        className="dev-star-trigger"
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={handleDevStarClick}
      />
      <Sparkles />
      <div className="title-menu" aria-label="Main menu">
        <button className="menu-button primary" type="button" onClick={beginStart}>Adventure</button>
        <button className="menu-button" type="button" disabled>Collection</button>
        <button className="menu-button" type="button" onClick={onOpenOptions}>Options</button>
        <div className="press-enter">Enter starts Adventure</div>
        <div className="title-objective">
          Roll through Duncan, gather small clutter first, grow into cars and landmarks, then take the city with minimal dignity.
        </div>
      </div>
      <div className="title-smudge-run" aria-hidden="true">
        <span className="runner-cat" />
        <span className="runner-ball" />
      </div>
      {mode === 'options' && (
        <div className="options-panel" role="dialog" aria-label="Options">
          <h2>Options</h2>
          <label className="option-row">
            <span>Touch Controls</span>
            <input
              type="checkbox"
              checked={options.touchControls}
              onChange={(event) => onOptionsChange({ touchControls: event.target.checked })}
            />
          </label>
          <label className="option-row">
            <span>Mute Audio</span>
            <input
              type="checkbox"
              checked={options.muted}
              onChange={(event) => onOptionsChange({ muted: event.target.checked })}
            />
          </label>
          <label className="option-stack">
            <span>Music Volume</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={options.musicVolume}
              onChange={(event) => onOptionsChange({ musicVolume: Number(event.target.value) })}
            />
          </label>
          <label className="option-stack">
            <span>Effects Volume</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={options.effectsVolume}
              onChange={(event) => onOptionsChange({ effectsVolume: Number(event.target.value) })}
            />
          </label>
          <button className="menu-button primary compact" type="button" onClick={onCloseOptions}>Done</button>
        </div>
      )}
    </div>
  );
}

function Sparkles() {
  return (
    <div className="sparkles" aria-hidden="true">
      {Array.from({ length: 18 }, (_, index) => <i key={index} />)}
    </div>
  );
}
