export function createRouteProgressState(route) {
  return {
    activeMarkerIndex: 0,
    completedMarkerIds: new Set(),
    comboCount: 0,
    recoveryMarkerId: route.markers[0]?.id ?? null,
    routeCompleted: false
  };
}

export function updateRouteProgress(state, route, playerPosition) {
  if (state.routeCompleted) {
    return { advanced: false, routeCompleted: true };
  }

  const activeMarker = route.markers[state.activeMarkerIndex];
  if (!activeMarker) {
    state.routeCompleted = true;
    state.recoveryMarkerId = null;
    return { advanced: false, routeCompleted: true };
  }

  const activationRadius = route.activationRadius ?? 1.4;
  if (distance2D(playerPosition, activeMarker.position) <= activationRadius) {
    state.completedMarkerIds.add(activeMarker.id);
    state.comboCount += 1;
    state.activeMarkerIndex += 1;
    const nextMarker = route.markers[state.activeMarkerIndex];
    state.recoveryMarkerId = nextMarker?.id ?? null;
    state.routeCompleted = state.activeMarkerIndex >= route.markers.length;
    return { advanced: true, routeCompleted: state.routeCompleted };
  }

  const recoveryRadius = route.recoveryRadius ?? activationRadius * 2.5;
  state.recoveryMarkerId = distance2D(playerPosition, activeMarker.position) > recoveryRadius ? activeMarker.id : null;
  return { advanced: false, routeCompleted: false };
}

function distance2D(playerPosition, markerPosition) {
  const dx = markerPosition[0] - playerPosition.x;
  const dz = markerPosition[2] - playerPosition.z;
  return Math.hypot(dx, dz);
}
