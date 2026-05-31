export const CAMERA_BOOKMARKS = [
  {
    name: '01-spawn-overhead',
    label: 'Spawn / Stoneridge',
    position: [-105, 45, 110],
    lookAt: [-105, 0, 58]
  },
  {
    name: '02-downtown-overhead',
    label: 'Downtown core',
    position: [16, 55, -5],
    lookAt: [16, 0, -62]
  },
  {
    name: '03-station-overhead',
    label: 'Station area',
    position: [-36, 45, -10],
    lookAt: [-36, 0, -55]
  },
  {
    name: '04-market-overhead',
    label: 'Market / commercial strip',
    position: [22, 50, -40],
    lookAt: [22, 0, -82]
  },
  {
    name: '05-landmark-overhead',
    label: 'Hockey Landmark',
    position: [112, 55, -20],
    lookAt: [112, 8.2, -67.5]
  },
  {
    name: '06-osm-overview-overhead',
    label: 'OSM extents overview',
    position: [0, 180, 160],
    lookAt: [0, 0, -20]
  }
];

export function resolveCameraBookmarkIndex(event) {
  if (!event) return undefined;

  if (typeof event.code === 'string' && event.code.startsWith('Digit')) {
    const digitIndex = Number(event.code.slice('Digit'.length)) - 1;
    if (digitIndex >= 0 && digitIndex < CAMERA_BOOKMARKS.length) return digitIndex;
  }

  if (typeof event.key === 'string' && /^[1-6]$/.test(event.key)) {
    return Number(event.key) - 1;
  }

  return undefined;
}

export function resolveCameraBookmarkIndexFromSearch(search = '') {
  const params = new URLSearchParams(search);
  const value = params.get('devBookmark');
  if (!value) return undefined;

  const bookmarkIndex = Number(value) - 1;
  if (Number.isInteger(bookmarkIndex) && bookmarkIndex >= 0 && bookmarkIndex < CAMERA_BOOKMARKS.length) {
    return bookmarkIndex;
  }

  return undefined;
}
