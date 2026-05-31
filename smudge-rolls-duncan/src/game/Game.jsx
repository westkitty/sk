import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import TitleScreen from './ui/TitleScreen.jsx';
import TouchControls from './ui/TouchControls.jsx';
import HUD from './ui/HUD.jsx';
import MapLabScene from './maplab/MapLabScene.jsx';
import { isMapLabEnabled } from './maplab/mapLabData.js';
import DuncanWorld from './world/DuncanWorld.jsx';
import MovingTraffic from './world/MovingTraffic.jsx';
import RouteMarkers from './world/RouteMarkers.jsx';
import CollectibleInstances from './world/items/CollectibleInstances.jsx';
import { generateCollectibles } from './world/items/itemGenerator.js';
import { resolveZoneName, WORLD_BOUNDS, getTerrainHeight } from './world/mapLayout.js';
import { YELLOW_FOOTPRINT_ROUTE } from './world/routeLayout.js';
import { createRouteProgressState, updateRouteProgress } from './world/routeProgress.js';
import { SpatialHash } from './physics/spatialHash.js';
import { createPlayerState, stepKinematicPlayer } from './physics/kinematicPhysics.js';
import { collectNearbyItems } from './physics/collectionSystem.js';
import Katamari from './player/Katamari.jsx';
import Smudge from './player/Smudge.jsx';
import CameraRig from './player/cameraRig.js';
import FreeFlyCamera from './player/FreeFlyCamera.jsx';
import { getMoveVector, useKeyboardInput } from './player/controls.js';
import { AudioEngine, SOUNDTRACK } from './audio/audioEngine.js';
import { getOsmDebugSettings } from './debug/osmDebugSettings.js';
import { OSM_DUNCAN_LAYOUT } from './world/generated/osmDuncanLayout.js';
import { resolveCameraBookmarkIndexFromSearch } from './devMode/cameraBookmarks.js';

export default function Game() {
  if (typeof window !== 'undefined' && isMapLabEnabled(window.location.search)) {
    return <MapLabScene />;
  }

  const generatedItems = useMemo(() => generateCollectibles(), []);
  const itemsRef = useRef(generatedItems);
  const playerRef = useRef(createPlayerState());
  const spatialHashRef = useRef(new SpatialHash(7));
  const inputRef = useKeyboardInput();
  const audioRef = useRef(null);
  const initialDevLaunch = useMemo(() => {
    if (typeof window === 'undefined') return { devMode: false, bookmarkIndex: undefined };
    const params = new URLSearchParams(window.location.search);
    const bookmarkIndex = resolveCameraBookmarkIndexFromSearch(window.location.search);
    return {
      devMode: params.get('devMode') === '1' || bookmarkIndex !== undefined,
      bookmarkIndex
    };
  }, []);
  const [version, setVersion] = useState(0);
  const [music, setMusic] = useState({ title: 'Press a movement key to start music', index: 0, total: SOUNDTRACK.length, playing: false });
  const [hud, setHud] = useState(() => makeHud(playerRef.current, generatedItems.length));
  const [screen, setScreen] = useState(() => initialDevLaunch.devMode ? 'playing' : 'title');
  const [options, setOptions] = useState({ touchControls: false, muted: false, musicVolume: 0.34, effectsVolume: 1 });
  const [devMode, setDevMode] = useState(() => initialDevLaunch.devMode);
  const osmSettings = useMemo(() => {
    if (typeof window === 'undefined') return getOsmDebugSettings('');
    return getOsmDebugSettings(window.location.search);
  }, []);
  const [showApprovedMapPreview, setShowApprovedMapPreview] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('approvedMapPreview') === '1';
  });
  const [activeBookmark, setActiveBookmark] = useState(null);

  useEffect(() => {
    const handleBookmark = (e) => setActiveBookmark(e.detail);
    window.addEventListener('osm-bookmark-changed', handleBookmark);
    return () => window.removeEventListener('osm-bookmark-changed', handleBookmark);
  }, []);

  useEffect(() => {
    spatialHashRef.current.build(itemsRef.current);
    audioRef.current = new AudioEngine(setMusic);
    return () => audioRef.current?.dispose();
  }, []);

  useEffect(() => {
    audioRef.current?.setOptions(options);
  }, [options]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const params = new URLSearchParams(window.location.search);
    const isDebugAllowed =
      params.get('debugApi') === '1' ||
      params.get('osmDebug') === '1' ||
      params.get('showStaticColliders') === '1';

    if (isDebugAllowed) {
      window.__smoresTestApi = {
        setShowApprovedMapPreview,
        showApprovedMapPreview,
        teleportPlayer: (coords) => {
          if (Array.isArray(coords) && coords.length >= 2) {
            const x = coords[0];
            const z = coords[2] ?? coords[1];
            const y = coords.length === 3 ? coords[1] : null;

            const player = playerRef.current;
            player.position.x = x;
            player.position.z = z;
            if (y !== null) {
              player.position.y = y;
            } else {
              player.position.y = getTerrainHeight(x, z) + player.radius;
            }
            player.velocity.set(0, 0, 0);
          }
        },
        getPlayerPosition: () => {
          const player = playerRef.current;
          return { x: player.position.x, y: player.position.y, z: player.position.z };
        },
        getDebugState: () => ({
          showApprovedMapPreview,
          devMode
        })
      };
    } else {
      delete window.__smoresTestApi;
    }

    return () => {
      delete window.__smoresTestApi;
    };
  }, [showApprovedMapPreview, devMode]);

  const updateOptions = (next) => setOptions((current) => ({ ...current, ...next }));
  const clearPlayerInput = () => {
    Object.assign(inputRef.current, { forward: false, backward: false, left: false, right: false, touchX: 0, touchZ: 0 });
  };
  const startGame = () => {
    inputRef.current.audioUnlocked = true;
    audioRef.current?.ensure();
    setScreen('playing');
  };
  const enterDevMode = () => {
    clearPlayerInput();
    setDevMode(true);
    setScreen('playing');
  };
  const exitDevMode = () => {
    clearPlayerInput();
    setDevMode(false);
  };

  return (
    <div className="game-shell">
      {screen === 'playing' && (
        <>
          <div className="canvas-wrap">
            <Canvas shadows dpr={[1, 1.5]} camera={{ position: [0, 2.4, 5], fov: 58, near: 0.03, far: 620 }} gl={{ antialias: true, powerPreference: 'high-performance' }}>
              <color attach="background" args={['#1a2436']} />
              <fog attach="fog" args={['#1a2436', 95, 360]} />
              <hemisphereLight args={['#dff5ff', '#7e765f', 1.55]} />
              <directionalLight position={[42, 58, 24]} intensity={2.1} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-90} shadow-camera-right={90} shadow-camera-top={90} shadow-camera-bottom={-90} shadow-camera-near={5} shadow-camera-far={170} />
              <GameScene
                playerRef={playerRef}
                itemsRef={itemsRef}
                spatialHashRef={spatialHashRef}
                inputRef={inputRef}
                audioRef={audioRef}
                version={version}
                setVersion={setVersion}
                setHud={setHud}
                devMode={devMode}
                onExitDevMode={exitDevMode}
                osmSettings={osmSettings}
                showApprovedMapPreview={showApprovedMapPreview}
                initialBookmarkIndex={initialDevLaunch.bookmarkIndex}
              />
            </Canvas>
          </div>
          <HUD hud={hud} music={music} />
          <TouchControls inputRef={inputRef} enabled={options.touchControls && !devMode} />
          {devMode && <div className="dev-mode-indicator">DEV MODE</div>}
          {osmSettings.showStats && (
            <div className="osm-stats-overlay">
              <div className="osm-stats-header">OSM LAYOUT DIAGNOSTICS</div>
              <div className="osm-stats-badge">DEBUG REFERENCE ONLY</div>
              <div className="osm-stats-grid">
                {activeBookmark && (
                  <div className="osm-stats-row" style={{ borderBottom: '1px solid rgba(0, 255, 204, 0.2)', paddingBottom: '6px', marginBottom: '4px' }}>
                    <span className="osm-stats-label" style={{ color: '#00ffcc', fontWeight: '800' }}>Bookmark:</span>
                    <span className="osm-stats-value" style={{ color: '#00ffcc', fontWeight: '800' }}>{activeBookmark.label}</span>
                  </div>
                )}
                <div className="osm-stats-row">
                  <span className="osm-stats-label">Colliders:</span>
                  <span className="osm-stats-value">{OSM_DUNCAN_LAYOUT.staticColliderBoxes.length}</span>
                </div>
                <div className="osm-stats-row">
                  <span className="osm-stats-label">Road Waypoints:</span>
                  <span className="osm-stats-value">{OSM_DUNCAN_LAYOUT.roadWaypoints.length}</span>
                </div>
                <div className="osm-stats-row">
                  <span className="osm-stats-label">Footprints:</span>
                  <span className="osm-stats-value">{OSM_DUNCAN_LAYOUT.buildingFootprints.length}</span>
                </div>
                <div className="osm-stats-row">
                  <span className="osm-stats-label">Limit Clamp:</span>
                  <span className="osm-stats-value">{osmSettings.limit}</span>
                </div>
                <div className="osm-stats-row">
                  <span className="osm-stats-label">Y Offset:</span>
                  <span className="osm-stats-value">{osmSettings.yOffset.toFixed(2)}m</span>
                </div>
                <div className="osm-stats-row">
                  <span className="osm-stats-label">Calib Offset:</span>
                  <span className="osm-stats-value">[{osmSettings.offsetX.toFixed(1)}, {osmSettings.offsetZ.toFixed(1)}]m</span>
                </div>
                <div className="osm-stats-row">
                  <span className="osm-stats-label">Calib Scale:</span>
                  <span className="osm-stats-value">{osmSettings.scale.toFixed(2)}x</span>
                </div>
                <div className="osm-stats-row">
                  <span className="osm-stats-label">Calib Rotation:</span>
                  <span className="osm-stats-value">{osmSettings.rotateDeg.toFixed(1)}°</span>
                </div>
                <div className="osm-stats-row">
                  <span className="osm-stats-label">Opacity:</span>
                  <span className="osm-stats-value">{osmSettings.opacity.toFixed(2)}</span>
                </div>
              </div>
              <div className="osm-stats-warning">⚠ Not active physics or collision. Reference only.</div>
            </div>
          )}
        </>
      )}
      {screen !== 'playing' && (
        <TitleScreen
          mode={screen}
          music={music}
          options={options}
          onStart={startGame}
          onOpenOptions={() => setScreen('options')}
          onCloseOptions={() => setScreen('title')}
          onOptionsChange={updateOptions}
          onDevMode={enterDevMode}
        />
      )}
      {hud.victory && (
        <div className="victory">
          <h2>Smudge has rolled Duncan.</h2>
          <p>Landmark scale reached, iconic object collected, dignity unavailable.</p>
        </div>
      )}
    </div>
  );
}

function GameScene({ playerRef, itemsRef, spatialHashRef, inputRef, audioRef, version, setVersion, setHud, devMode, onExitDevMode, osmSettings, showApprovedMapPreview, initialBookmarkIndex }) {
  const hudTimerRef = useRef(0);
  const routeProgressRef = useRef(createRouteProgressState(YELLOW_FOOTPRINT_ROUTE));
  const [routeVersion, setRouteVersion] = useState(0);

  useFrame((state, dt) => {
    const player = playerRef.current;
    if (devMode) {
      if (inputRef.current.audioUnlocked && audioRef.current) audioRef.current.ensure();
      return;
    }
    const input = getMoveVector(inputRef.current);
    stepKinematicPlayer(player, input, dt);
    constrainToWorld(player);
    player.zoneName = resolveZoneName(player.position.x, player.position.z);
    const routeResult = updateRouteProgress(routeProgressRef.current, YELLOW_FOOTPRINT_ROUTE, player.position);
    if (routeResult.advanced) setRouteVersion((current) => current + 1);

    const collected = collectNearbyItems({
      player,
      items: itemsRef.current,
      spatialHash: spatialHashRef.current,
      onCollect: (newItems) => {
        const largest = newItems.reduce((max, item) => Math.max(max, item.radius), 0);
        audioRef.current?.playCollect(largest > 1.2 ? 'large' : 'small');
        if (newItems.some((item) => item.iconic) || player.collectedCount % 70 === 0) audioRef.current?.playMeow();
      }
    });

    if (collected.length > 0) setVersion((v) => v + 1);

    hudTimerRef.current += dt;
    if (hudTimerRef.current > 0.08 || collected.length > 0) {
      hudTimerRef.current = 0;
      setHud(makeHud(player, itemsRef.current.length));
    }

    if (inputRef.current.audioUnlocked && audioRef.current) audioRef.current.ensure();
  });

  return (
    <>
      <DuncanWorld showApprovedMapPreview={showApprovedMapPreview} settings={osmSettings} devMode={devMode} />
      <RouteMarkers route={YELLOW_FOOTPRINT_ROUTE} progressState={routeProgressRef} version={routeVersion} />
      <MovingTraffic
        playerRef={playerRef}
        itemsRef={itemsRef}
        onCollect={(newItems) => {
          audioRef.current?.playCollect('large');
          setVersion((v) => v + 1);
          setHud(makeHud(playerRef.current, itemsRef.current.length));
          if (newItems.some((item) => item.iconic) || playerRef.current.collectedCount % 70 === 0) audioRef.current?.playMeow();
        }}
      />
      <CollectibleInstances itemsRef={itemsRef} version={version} />
      <Katamari playerRef={playerRef} itemsRef={itemsRef} version={version} />
      <Smudge playerRef={playerRef} />
      <CameraRig playerRef={playerRef} enabled={!devMode} />
      <FreeFlyCamera enabled={devMode} onExit={onExitDevMode} initialBookmarkIndex={initialBookmarkIndex} />
    </>
  );
}

function constrainToWorld(player) {
  const margin = 8;
  const minX = WORLD_BOUNDS.minX + margin;
  const maxX = WORLD_BOUNDS.maxX - margin;
  const minZ = WORLD_BOUNDS.minZ + margin;
  const maxZ = WORLD_BOUNDS.maxZ - margin;
  let hit = false;
  if (player.position.x < minX) { player.position.x = minX; hit = true; }
  if (player.position.x > maxX) { player.position.x = maxX; hit = true; }
  if (player.position.z < minZ) { player.position.z = minZ; hit = true; }
  if (player.position.z > maxZ) { player.position.z = maxZ; hit = true; }
  if (hit) player.velocity.multiplyScalar(-0.18);
}

function makeHud(player, total) {
  return {
    diameter: player.radius * 2,
    collected: player.collectedCount,
    total,
    zone: player.zoneName,
    lastCollected: player.lastCollectedName,
    victory: player.victory
  };
}
