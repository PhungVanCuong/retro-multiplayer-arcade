// Pure Battleship validation and fleet helpers
export const SHIP_LENGTHS = { 8: [4, 3, 3, 2], 10: [5, 4, 3, 3, 2] };

export function shipCells(ship) {
  return Array.from({ length: ship.length }, (_, n) => ({
    x: ship.x + (ship.horizontal ? n : 0),
    y: ship.y + (ship.horizontal ? 0 : n),
  }));
}

export function normalizeFleet(raw, gridSize) {
  const expected = SHIP_LENGTHS[gridSize] || SHIP_LENGTHS[10];
  if (!Array.isArray(raw) || raw.length !== expected.length) return null;
  return raw.map((s, idx) => ({
    x: Number(s.x),
    y: Number(s.y),
    horizontal: Boolean(s.horizontal),
    length: expected[idx],
  }));
}

export function encodeFleetFlat(ships) {
  const out = [];
  for (const s of ships) {
    out.push(s.x, s.y, s.horizontal ? 1 : 0, s.length);
  }
  return out;
}

export function isFleetValid(ships, { gridSize, allowTouching }) {
  if (!Array.isArray(ships)) return false;
  const occupied = new Map();
  for (let i = 0; i < ships.length; i++) {
    for (const { x, y } of shipCells(ships[i])) {
      if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || y < 0 || x >= gridSize || y >= gridSize) {
        return false;
      }
      const key = y * gridSize + x;
      if (occupied.has(key)) return false;
      occupied.set(key, i);
    }
  }
  if (allowTouching) return true;
  for (const [key, idx] of occupied) {
    const x = key % gridSize;
    const y = Math.floor(key / gridSize);
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || nx >= gridSize || ny < 0 || ny >= gridSize) continue;
        const other = occupied.get(ny * gridSize + nx);
        if (other !== undefined && other !== idx) return false;
      }
    }
  }
  return true;
}

export function generateRandomFleet(settings, rand = Math.random) {
  const { gridSize } = settings;
  const lengths = SHIP_LENGTHS[gridSize] || SHIP_LENGTHS[10];
  for (;;) {
    const placed = [];
    let ok = true;
    for (const len of lengths) {
      let found = false;
      for (let t = 0; t < 200; t++) {
        const horizontal = rand() < 0.5;
        const x = Math.floor(rand() * (gridSize - (horizontal ? len - 1 : 0)));
        const y = Math.floor(rand() * (gridSize - (horizontal ? 0 : len - 1)));
        const cand = { x, y, horizontal, length: len };
        if (isFleetValid([...placed, cand], settings)) {
          placed.push(cand);
          found = true;
          break;
        }
      }
      if (!found) {
        ok = false;
        break;
      }
    }
    if (ok && placed.length === lengths.length) return placed;
  }
}
