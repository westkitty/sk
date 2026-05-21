export const FARMERS_MARKET_LAYOUT = {
  id: 'station-street-farmers-market',
  center: [34, 0, -46],
  lanes: [
    { id: 'main-market-corridor', center: [34, 0, -46], width: 3.4, length: 24, rotation: Math.PI / 2 },
    { id: 'north-produce-lane', center: [34, 0, -53], width: 3.1, length: 18, rotation: Math.PI / 2 },
    { id: 'south-flower-lane', center: [34, 0, -39], width: 3.2, length: 18, rotation: Math.PI / 2 },
    { id: 'folded-table-return', center: [44, 0, -46], width: 3.5, length: 14, rotation: 0 }
  ],
  rewardAlcoves: [
    { id: 'jam-crate-pocket', center: [23, 0, -54], connectsToLaneId: 'north-produce-lane', rewardType: 'produce_crate' },
    { id: 'flower-bucket-pocket', center: [45, 0, -38], connectsToLaneId: 'south-flower-lane', rewardType: 'flower_bucket' },
    { id: 'muffin-table-pocket', center: [50, 0, -46], connectsToLaneId: 'folded-table-return', rewardType: 'market_muffin' }
  ],
  tents: [
    { id: 'red-soft-gate-west', position: [24, 0, -48.5], color: '#dc2626', folded: false },
    { id: 'blue-produce-tent', position: [30, 0, -55.5], color: '#2563eb', folded: false },
    { id: 'green-flower-tent', position: [38, 0, -36.5], color: '#16a34a', folded: false },
    { id: 'yellow-folded-return', position: [46, 0, -50.5], color: '#facc15', folded: true },
    { id: 'cream-late-pickups', position: [47, 0, -41.5], color: '#f4e2b8', folded: true }
  ],
  tableRows: [
    { id: 'produce-north-row', start: [24, 0, -51.5], count: 5, step: [4.2, 0, 0], type: 'produce' },
    { id: 'bakery-middle-row', start: [26, 0, -45.5], count: 4, step: [4.4, 0, 0], type: 'bakery' },
    { id: 'flower-south-row', start: [28, 0, -40.5], count: 4, step: [4.2, 0, 0], type: 'flowers' }
  ]
};

export function getMinimumLaneWidth(layout) {
  return Math.min(...layout.lanes.map((lane) => lane.width));
}
