// Pure deterministic O An Quan rules (matches client gameCatalog-Bd1Q9Qsu.js lines 527-633 1:1)
export const OAQ_DEFAULTS = { turnSeconds: 45, quanNon: true, quanValue: 10 };
export const OAQ_CELLS = { S: [1, 2, 3, 4, 5], N: [7, 8, 9, 10, 11] };

export const seatIndex = (seat) => (seat === 'S' ? 0 : 1);
export const oppositeSeat = (seat) => (seat === 'S' ? 'N' : 'S');
export const cellOwner = (cell) => (cell >= 1 && cell <= 5 ? 'S' : cell >= 7 && cell <= 11 ? 'N' : null);
export const isQuanCell = (cell) => cell === 0 || cell === 6;

export function createInitialOAQPosition() {
  return {
    cells: Array.from({ length: 12 }, (_, i) => (isQuanCell(i) ? 0 : 5)),
    quan: [true, true],
    captured: [0, 0],
    quanCaptured: [0, 0],
    borrowed: [0, 0],
  };
}

export function validateOAQSow(pos, seat, cell) {
  if (cellOwner(cell) !== seat) return 'NOT_YOUR_CELL';
  if ((pos.cells[cell] ?? 0) <= 0) return 'EMPTY_CELL';
  return null;
}

export function computeOAQScores(pos, quanValue = 10) {
  const scoreFor = (idx) =>
    (pos.captured[idx] ?? 0) +
    quanValue * (pos.quanCaptured[idx] ?? 0) -
    (pos.borrowed[idx] ?? 0) +
    (pos.borrowed[1 - idx] ?? 0);
  return [scoreFor(0), scoreFor(1)];
}

export function applyOAQSow(pos, seat, startCell, direction, rules = OAQ_DEFAULTS) {
  const cells = [...pos.cells];
  const quan = [...pos.quan];
  const captured = [...pos.captured];
  const quanCaptured = [...pos.quanCaptured];
  const borrowed = [...pos.borrowed];
  const events = [];
  const dIdx = seatIndex(seat);
  const f = (c) => cells[c] ?? 0;
  const add = (arr, idx, amt) => { arr[idx] = (arr[idx] ?? 0) + amt; };
  const step = (c) => (c + direction + 12) % 12;
  const hasQuanStone = (c) => (c === 0 ? quan[0] : c === 6 && quan[1]);
  const hasAny = (c) => f(c) > 0 || hasQuanStone(c);

  let cur = startCell;
  let held = 0;
  const pickup = (c) => {
    held = f(c);
    cells[c] = 0;
    cur = c;
    events.push({ type: 'pickup', cell: c, count: held });
  };

  pickup(startCell);
  for (let loop = 1; ; loop++) {
    while (held > 0) {
      cur = step(cur);
      add(cells, cur, 1);
      held--;
      events.push({ type: 'sow', cell: cur });
    }
    const nxt = step(cur);
    if (isQuanCell(nxt) && hasAny(nxt)) break;
    if (f(nxt) > 0) {
      if (loop >= 120) break;
      pickup(nxt);
      continue;
    }
    let checkEmpty = nxt;
    for (;;) {
      const capCell = step(checkEmpty);
      if (!hasAny(capCell) || (rules.quanNon && hasQuanStone(capCell) && f(capCell) < 5)) break;
      const gotQuan = hasQuanStone(capCell);
      const gotStones = f(capCell);
      add(captured, dIdx, gotStones);
      cells[capCell] = 0;
      if (gotQuan) {
        quan[capCell === 0 ? 0 : 1] = false;
        add(quanCaptured, dIdx, 1);
      }
      events.push({ type: 'capture', cell: capCell, empty: checkEmpty, seat, stones: gotStones, quan: gotQuan });
      checkEmpty = step(capCell);
      if (hasAny(checkEmpty)) break;
    }
    break;
  }

  const wrap = (next, end) => ({
    position: { cells, quan, captured, quanCaptured, borrowed },
    events,
    next,
    end,
  });

  const sweepRemaining = () => {
    for (const s of ['S', 'N']) {
      const total = OAQ_CELLS[s].reduce((acc, c) => acc + f(c), 0);
      for (const c of OAQ_CELLS[s]) cells[c] = 0;
      add(captured, seatIndex(s), total);
      events.push({ type: 'sweep', seat: s, stones: total });
    }
  };

  if (!hasAny(0) && !hasAny(6)) {
    sweepRemaining();
    return wrap(null, 'quan');
  }

  const nextSeat = oppositeSeat(seat);
  const nextCells = OAQ_CELLS[nextSeat];
  if (nextCells.some((c) => f(c) > 0)) return wrap(nextSeat, null);

  const oppIdx = seatIndex(nextSeat);
  const ownUsed = Math.min(captured[oppIdx] ?? 0, nextCells.length);
  const borrowNeed = nextCells.length - ownUsed;
  if (borrowNeed > (captured[dIdx] ?? 0)) {
    sweepRemaining();
    return wrap(null, 'no-stones');
  }

  add(captured, oppIdx, -ownUsed);
  add(captured, dIdx, -borrowNeed);
  add(borrowed, oppIdx, borrowNeed);
  for (const c of nextCells) cells[c] = 1;
  events.push({ type: 'refill', seat: nextSeat, borrowed: borrowNeed });
  return wrap(nextSeat, null);
}
