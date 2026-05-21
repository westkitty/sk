export class SpatialHash {
  constructor(cellSize = 6) {
    this.cellSize = cellSize;
    this.cells = new Map();
  }

  clear() {
    this.cells.clear();
  }

  keyFor(x, z) {
    const cx = Math.floor(x / this.cellSize);
    const cz = Math.floor(z / this.cellSize);
    return `${cx},${cz}`;
  }

  coordsFor(x, z) {
    return [Math.floor(x / this.cellSize), Math.floor(z / this.cellSize)];
  }

  insert(item) {
    const [cx, cz] = this.coordsFor(item.position[0], item.position[2]);
    const key = `${cx},${cz}`;
    let bucket = this.cells.get(key);
    if (!bucket) {
      bucket = [];
      this.cells.set(key, bucket);
    }
    bucket.push(item);
  }

  build(items) {
    this.clear();
    for (const item of items) {
      if (!item.collected) this.insert(item);
    }
  }

  query(x, z, radius) {
    const [minX, minZ] = this.coordsFor(x - radius, z - radius);
    const [maxX, maxZ] = this.coordsFor(x + radius, z + radius);
    const result = [];
    for (let cx = minX; cx <= maxX; cx += 1) {
      for (let cz = minZ; cz <= maxZ; cz += 1) {
        const bucket = this.cells.get(`${cx},${cz}`);
        if (bucket) result.push(...bucket);
      }
    }
    return result;
  }
}
