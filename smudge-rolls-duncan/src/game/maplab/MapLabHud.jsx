import { MAPLAB_SOURCE_STATUS } from './mapLabData.js';

export default function MapLabHud() {
  return (
    <div className="maplab-hud" data-maplab-hud="active">
      <div className="maplab-badge">S'mores'Katamari Map Lab</div>
      <dl>
        <div>
          <dt>Mode</dt>
          <dd>Map Lab active</dd>
        </div>
        <div>
          <dt>Old World</dt>
          <dd>Hidden</dd>
        </div>
        <div>
          <dt>Collectibles</dt>
          <dd>Disabled</dd>
        </div>
        <div>
          <dt>Source</dt>
          <dd>{MAPLAB_SOURCE_STATUS.rawSourcePath}</dd>
        </div>
        <div>
          <dt>Placeholders</dt>
          <dd>Marked and awaiting verification</dd>
        </div>
      </dl>
    </div>
  );
}
