import { GAME_TITLE, TIERS, WIN_CONDITION } from '../constants.js';

export default function HUD({ hud, music }) {
  const tier = getTier(hud.diameter);
  const progress = Math.min(100, Math.round((hud.diameter / WIN_CONDITION.targetDiameter) * 100));
  return (
    <div className="hud" aria-label="Game status">
      <h1>{GAME_TITLE}</h1>
      <div className="meter" title="Progress toward landmark-rolling scale">
        <div className="meter-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="hud-grid">
        <div>
          <span className="hud-label">Diameter</span>
          <span className="hud-value">{hud.diameter.toFixed(2)} m</span>
        </div>
        <div>
          <span className="hud-label">Items</span>
          <span className="hud-value">{hud.collected} / {hud.total}</span>
        </div>
        <div>
          <span className="hud-label">Tier</span>
          <span className="hud-value">{tier.label}</span>
        </div>
        <div>
          <span className="hud-label">Zone</span>
          <span className="hud-value">{hud.zone}</span>
        </div>
      </div>
      <div>
        <span className="hud-label">Last rolled up</span>
        <span className="hud-value">{hud.lastCollected || 'Nothing yet. Smudge is judging you.'}</span>
      </div>
      <div>
        <span className="hud-label">Soundtrack</span>
        <span className="hud-value">{formatMusic(music)}</span>
      </div>
    </div>
  );
}

function formatMusic(music) {
  if (!music?.playing) return music?.title || 'Press a movement key to start music';
  return `${music.title} (${music.index}/${music.total})`;
}

function getTier(diameter) {
  let current = TIERS[0];
  for (const tier of TIERS) {
    if (diameter >= tier.minDiameter) current = tier;
  }
  return current;
}
