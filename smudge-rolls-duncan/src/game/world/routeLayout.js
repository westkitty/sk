export const YELLOW_FOOTPRINT_ROUTE = {
  id: 'yellow-footprint-downtown-route',
  name: 'Yellow Footprint Trail',
  activationRadius: 2.2,
  recoveryRadius: 8.5,
  markers: [
    { id: 'start-stoneridge-descent', position: [-78, 0.1, 18], kind: 'main' },
    { id: 'skinny-road-bend', position: [-68, 0.1, 8], kind: 'main' },
    { id: 'transition-corner', position: [-58, 0.1, -8], kind: 'main' },
    { id: 'trail-to-canada-avenue', position: [-48, 0.1, -26], kind: 'main' },
    { id: 'station-approach-west', position: [-40, 0.1, -43], kind: 'main' },
    { id: 'train-station-front', position: [-33, 0.1, -54], kind: 'main' },
    { id: 'station-street-crossing', position: [-20, 0.1, -54], kind: 'main' },
    { id: 'plaza-entry', position: [-6, 0.1, -54], kind: 'main' },
    { id: 'mural-read-before-risk', position: [8, 0.1, -54], kind: 'main' },
    { id: 'shopfront-middle', position: [22, 0.1, -54], kind: 'main' },
    { id: 'market-mouth', position: [34, 0.1, -50], kind: 'main' },
    { id: 'plaza-recovery-loop', position: [24, 0.1, -42], kind: 'recovery' },
    { id: 'station-return-sightline', position: [6, 0.1, -44], kind: 'main' }
  ],
  shortcutBranches: [
    {
      id: 'guided-chaos-alley-branch',
      unlockAfterMarkerId: 'station-street-crossing',
      markers: [
        { id: 'bonus-alley-mouth', position: [-12, 0.1, -68], kind: 'bonus' },
        { id: 'bonus-dumpster-pocket', position: [-4, 0.1, -78], kind: 'bonus' },
        { id: 'bonus-canada-return', position: [-8, 0.1, -91], kind: 'bonus' }
      ]
    }
  ]
};

export function getMarkerHeading(route, markerIndex, markerList = route.markers) {
  const current = markerList[markerIndex];
  const next = markerList[markerIndex + 1] ?? route.markers[route.markers.length - 1];
  if (!current || !next) return 0;
  const dx = next.position[0] - current.position[0];
  const dz = next.position[2] - current.position[2];
  return Math.atan2(dx, dz);
}
