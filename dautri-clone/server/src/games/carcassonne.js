import { CarcSeatState } from '../../../shared/src/schemas.js';

const TILE_TYPES = {
  A: { count: 2, edges: 'FFRF', shield: false, regions: [{ kind: 'road', ports: [7] }, { kind: 'monastery', ports: [] }, { kind: 'field', ports: [0, 2, 3, 5, 6, 8, 9, 11], cities: [] }] },
  B: { count: 4, edges: 'FFFF', shield: false, regions: [{ kind: 'monastery', ports: [] }, { kind: 'field', ports: [0, 2, 3, 5, 6, 8, 9, 11], cities: [] }] },
  C: { count: 1, edges: 'CCCC', shield: true, regions: [{ kind: 'city', ports: [1, 4, 7, 10] }] },
  D: { count: 4, edges: 'CRFR', shield: false, regions: [{ kind: 'city', ports: [1] }, { kind: 'road', ports: [4, 10] }, { kind: 'field', ports: [3, 11], cities: [0] }, { kind: 'field', ports: [5, 6, 8, 9], cities: [] }] },
  E: { count: 5, edges: 'CFFF', shield: false, regions: [{ kind: 'city', ports: [1] }, { kind: 'field', ports: [3, 5, 6, 8, 9, 11], cities: [0] }] },
  F: { count: 2, edges: 'FCFC', shield: true, regions: [{ kind: 'city', ports: [4, 10] }, { kind: 'field', ports: [0, 2], cities: [0] }, { kind: 'field', ports: [6, 8], cities: [0] }] },
  G: { count: 1, edges: 'CFCF', shield: false, regions: [{ kind: 'city', ports: [1, 7] }, { kind: 'field', ports: [3, 5], cities: [0] }, { kind: 'field', ports: [9, 11], cities: [0] }] },
  H: { count: 3, edges: 'FCFC', shield: false, regions: [{ kind: 'city', ports: [4] }, { kind: 'city', ports: [10] }, { kind: 'field', ports: [0, 2, 6, 8], cities: [0, 1] }] },
  I: { count: 2, edges: 'CCFF', shield: false, regions: [{ kind: 'city', ports: [1] }, { kind: 'city', ports: [4] }, { kind: 'field', ports: [6, 8, 9, 11], cities: [0, 1] }] },
  J: { count: 3, edges: 'CRRF', shield: false, regions: [{ kind: 'city', ports: [1] }, { kind: 'road', ports: [4, 7] }, { kind: 'field', ports: [5, 6], cities: [] }, { kind: 'field', ports: [3, 8, 9, 11], cities: [0] }] },
  K: { count: 3, edges: 'CFRR', shield: false, regions: [{ kind: 'city', ports: [1] }, { kind: 'road', ports: [7, 10] }, { kind: 'field', ports: [8, 9], cities: [] }, { kind: 'field', ports: [3, 5, 6, 11], cities: [0] }] },
  L: { count: 3, edges: 'CRRR', shield: false, regions: [{ kind: 'city', ports: [1] }, { kind: 'road', ports: [4] }, { kind: 'road', ports: [7] }, { kind: 'road', ports: [10] }, { kind: 'field', ports: [3, 11], cities: [0] }, { kind: 'field', ports: [5, 6], cities: [] }, { kind: 'field', ports: [8, 9], cities: [] }] },
  M: { count: 2, edges: 'CFFC', shield: true, regions: [{ kind: 'city', ports: [1, 10] }, { kind: 'field', ports: [3, 5, 6, 8], cities: [0] }] },
  N: { count: 3, edges: 'CFFC', shield: false, regions: [{ kind: 'city', ports: [1, 10] }, { kind: 'field', ports: [3, 5, 6, 8], cities: [0] }] },
  O: { count: 2, edges: 'CRRC', shield: true, regions: [{ kind: 'city', ports: [1, 10] }, { kind: 'road', ports: [4, 7] }, { kind: 'field', ports: [5, 6], cities: [] }, { kind: 'field', ports: [3, 8], cities: [0] }] },
  P: { count: 3, edges: 'CRRC', shield: false, regions: [{ kind: 'city', ports: [1, 10] }, { kind: 'road', ports: [4, 7] }, { kind: 'field', ports: [5, 6], cities: [] }, { kind: 'field', ports: [3, 8], cities: [0] }] },
  Q: { count: 1, edges: 'CCFC', shield: true, regions: [{ kind: 'city', ports: [1, 4, 10] }, { kind: 'field', ports: [6, 8], cities: [0] }] },
  R: { count: 3, edges: 'CCFC', shield: false, regions: [{ kind: 'city', ports: [1, 4, 10] }, { kind: 'field', ports: [6, 8], cities: [0] }] },
  S: { count: 2, edges: 'CCRC', shield: true, regions: [{ kind: 'city', ports: [1, 4, 10] }, { kind: 'road', ports: [7] }, { kind: 'field', ports: [6], cities: [0] }, { kind: 'field', ports: [8], cities: [0] }] },
  T: { count: 1, edges: 'CCRC', shield: false, regions: [{ kind: 'city', ports: [1, 4, 10] }, { kind: 'road', ports: [7] }, { kind: 'field', ports: [6], cities: [0] }, { kind: 'field', ports: [8], cities: [0] }] },
  U: { count: 8, edges: 'RFRF', shield: false, regions: [{ kind: 'road', ports: [1, 7] }, { kind: 'field', ports: [2, 3, 5, 6], cities: [] }, { kind: 'field', ports: [8, 9, 11, 0], cities: [] }] },
  V: { count: 9, edges: 'FFRR', shield: false, regions: [{ kind: 'road', ports: [7, 10] }, { kind: 'field', ports: [8, 9], cities: [] }, { kind: 'field', ports: [0, 2, 3, 5, 6, 11], cities: [] }] },
  W: { count: 4, edges: 'FRRR', shield: false, regions: [{ kind: 'road', ports: [4] }, { kind: 'road', ports: [7] }, { kind: 'road', ports: [10] }, { kind: 'field', ports: [11, 0, 2, 3], cities: [] }, { kind: 'field', ports: [5, 6], cities: [] }, { kind: 'field', ports: [8, 9], cities: [] }] },
  X: { count: 1, edges: 'RRRR', shield: false, regions: [{ kind: 'road', ports: [1] }, { kind: 'road', ports: [4] }, { kind: 'road', ports: [7] }, { kind: 'road', ports: [10] }, { kind: 'field', ports: [2, 3], cities: [] }, { kind: 'field', ports: [5, 6], cities: [] }, { kind: 'field', ports: [8, 9], cities: [] }, { kind: 'field', ports: [11, 0], cities: [] }] },
};

const TILES = [];
for (const [type, def] of Object.entries(TILE_TYPES)) {
  for (let i = 1; i <= def.count; i++) TILES.push({ id: `${type}${i}`, type });
}
const START_TILE_INDEX = TILES.findIndex((t) => t.id === 'D1'); // 7

const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const cellKey = (x, y) => `${x},${y}`;
const nodeKey = (x, y, r) => `${x},${y}:${r}`;
const tileDef = (tileIdx) => TILE_TYPES[TILES[tileIdx].type];
const rotPort = (p, rot) => (p + 3 * rot) % 12;
const edgeChar = (tileIdx, rot, dir) => tileDef(tileIdx).edges[(dir - rot + 8) % 4];
const oppPort = (p) => {
  const dir = Math.floor(p / 3);
  return { dir, port: ((dir + 2) % 4) * 3 + (2 - (p % 3)) };
};
const regionAtPort = (tileIdx, rot, port) => {
  const local = (port - 3 * rot + 24) % 12;
  return tileDef(tileIdx).regions.findIndex((r) => r.ports.includes(local));
};

function boardMap(board) {
  return new Map(board.map((t) => [cellKey(t.x, t.y), t]));
}

function canPlace(map, tileIdx, x, y, rot) {
  if (map.has(cellKey(x, y))) return false;
  let neighbors = 0;
  for (let d = 0; d < 4; d++) {
    const [dx, dy] = DIRS[d];
    const nb = map.get(cellKey(x + dx, y + dy));
    if (nb) {
      neighbors++;
      if (edgeChar(tileIdx, rot, d) !== edgeChar(nb.tile, nb.rot, (d + 2) % 4)) return false;
    }
  }
  return neighbors > 0;
}

function frontier(map) {
  const seen = new Set();
  const out = [];
  for (const t of map.values()) {
    for (const [dx, dy] of DIRS) {
      const k = cellKey(t.x + dx, t.y + dy);
      if (!map.has(k) && !seen.has(k)) {
        seen.add(k);
        out.push({ x: t.x + dx, y: t.y + dy });
      }
    }
  }
  return out;
}

function legalPlacements(map, tileIdx) {
  const out = [];
  for (const { x, y } of frontier(map)) {
    for (let rot = 0; rot < 4; rot++) {
      if (canPlace(map, tileIdx, x, y, rot)) out.push({ tile: tileIdx, x, y, rot });
    }
  }
  return out;
}

function analyzeBoard(map) {
  const parent = new Map();
  const find = (k) => {
    let cur = k;
    while (parent.get(cur) !== cur) cur = parent.get(cur);
    parent.set(k, cur);
    return cur;
  };
  const openNodes = new Set();
  for (const t of map.values()) {
    tileDef(t.tile).regions.forEach((_, idx) => {
      const nk = nodeKey(t.x, t.y, idx);
      parent.set(nk, nk);
    });
  }
  for (const t of map.values()) {
    tileDef(t.tile).regions.forEach((reg, idx) => {
      const nk = nodeKey(t.x, t.y, idx);
      for (const p of reg.ports) {
        const { dir, port } = oppPort(rotPort(p, t.rot));
        const [dx, dy] = DIRS[dir];
        const nb = map.get(cellKey(t.x + dx, t.y + dy));
        if (!nb) {
          openNodes.add(nk);
          continue;
        }
        const nbReg = regionAtPort(nb.tile, nb.rot, port);
        if (nbReg >= 0) parent.set(find(nk), find(nodeKey(nb.x, nb.y, nbReg)));
      }
    });
  }

  const byRoot = new Map();
  const ofNode = new Map();
  const features = [];
  const tileSets = new Map();
  const incompleteFeat = new Set();

  for (const t of map.values()) {
    const def = tileDef(t.tile);
    def.regions.forEach((reg, idx) => {
      const nk = nodeKey(t.x, t.y, idx);
      const root = find(nk);
      let feat = byRoot.get(root);
      if (!feat) {
        feat = { id: features.length, kind: reg.kind, nodes: [], tiles: 0, shields: 0, complete: false, cities: [] };
        byRoot.set(root, feat);
        features.push(feat);
        tileSets.set(feat.id, new Set());
      }
      feat.nodes.push({ x: t.x, y: t.y, region: idx });
      ofNode.set(nk, feat.id);
      const ts = tileSets.get(feat.id);
      const ck = cellKey(t.x, t.y);
      if (!ts.has(ck)) {
        ts.add(ck);
        if (reg.kind === 'city' && def.shield) feat.shields++;
      }
      if (openNodes.has(nk)) incompleteFeat.add(feat.id);
    });
  }

  for (const feat of features) {
    if (feat.kind === 'monastery') {
      const { x, y } = feat.nodes[0];
      let adj = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if ((dx || dy) && map.has(cellKey(x + dx, y + dy))) adj++;
        }
      }
      feat.tiles = 1 + adj;
      feat.complete = adj === 8;
    } else {
      feat.tiles = tileSets.get(feat.id).size;
      feat.complete = feat.kind !== 'field' && !incompleteFeat.has(feat.id);
    }
  }

  for (const feat of features) {
    if (feat.kind !== 'field') continue;
    const cs = new Set();
    for (const nd of feat.nodes) {
      const reg = tileDef(map.get(cellKey(nd.x, nd.y)).tile).regions[nd.region];
      for (const c of reg.cities ?? []) cs.add(ofNode.get(nodeKey(nd.x, nd.y, c)));
    }
    feat.cities = [...cs].sort((a, b) => a - b);
  }

  return { features, of: ofNode };
}

function featurePoints(feat, analysis, finalCount) {
  switch (feat.kind) {
    case 'road':
      return feat.complete || finalCount ? feat.tiles : 0;
    case 'city':
      return feat.complete ? 2 * (feat.tiles + feat.shields) : finalCount ? feat.tiles + feat.shields : 0;
    case 'monastery':
      return feat.complete || finalCount ? feat.tiles : 0;
    case 'field':
      return finalCount ? 3 * feat.cities.filter((id) => analysis.features[id].complete).length : 0;
    default:
      return 0;
  }
}

function meeplesOnFeature(feat, analysis, meeples) {
  return meeples.filter((m) => analysis.of.get(nodeKey(m.x, m.y, m.region)) === feat.id);
}

function featureWinners(onFeat, seatOrder) {
  const counts = new Map();
  for (const m of onFeat) counts.set(m.seat, (counts.get(m.seat) ?? 0) + 1);
  const max = Math.max(0, ...counts.values());
  return max ? seatOrder.filter((s) => counts.get(s) === max) : [];
}

function legalMeepleSpots(map, meeples, placed, supply, farmers) {
  if (supply <= 0) return [];
  const analysis = analyzeBoard(map);
  return tileDef(placed.tile).regions
    .map((_, idx) => idx)
    .filter((idx) => {
      const kind = tileDef(placed.tile).regions[idx]?.kind;
      if (!kind) return false;
      if (kind === 'field' && !farmers) return false;
      const feat = analysis.features[analysis.of.get(nodeKey(placed.x, placed.y, idx))];
      return meeplesOnFeature(feat, analysis, meeples).length === 0;
    });
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const ALL_SEATS = ['1', '2', '3', '4', '5'];

function getRuntime(room) {
  if (!room._carc) {
    room._carc = { deck: [], board: [], meeples: [], discarded: [] };
  }
  return room._carc;
}

function emitEvents(room, events) {
  room.state.stepSeq = (room.state.stepSeq || 0) + 1;
  room.state.stepEvents = JSON.stringify(events);
}

function drawNextTile(room, rt, seat, events) {
  while (rt.deck.length > 0) {
    const tile = rt.deck.shift();
    room.state.deckLeft = rt.deck.length;
    const map = boardMap(rt.board);
    const legal = legalPlacements(map, tile);
    events.push({ kind: 'draw', tile, seat });
    if (legal.length > 0) {
      room.state.tile = tile;
      room.state.phase = 'place';
      return true;
    }
    rt.discarded.push(tile);
    room.state.discarded = JSON.stringify(rt.discarded);
    events.push({ kind: 'discard', tile });
  }
  room.state.tile = -1;
  return false;
}

function advanceTurn(room, rt, events) {
  const seatOrder = (room.state.seatOrder || '').split(',').filter(Boolean);
  const idx = seatOrder.indexOf(room.state.turnSeat);
  let nextIdx = (idx + 1) % seatOrder.length;
  for (let i = 0; i < seatOrder.length; i++) {
    const candidate = seatOrder[(idx + 1 + i) % seatOrder.length];
    const seatState = room.state.seats.get(candidate);
    if (seatState && !seatState.gone) {
      nextIdx = (idx + 1 + i) % seatOrder.length;
      break;
    }
  }
  const nextSeat = seatOrder[nextIdx];
  room.state.turnSeat = nextSeat;
  room.state.selection = '';
  room.state.secondsLeft = room.state.turnSeconds || 60;
  events.push({ kind: 'turn', seat: nextSeat });
  if (!drawNextTile(room, rt, nextSeat, events)) {
    finishCarc(room, rt, events, seatOrder);
  }
}

function scoreCompleted(room, rt, events, seatOrder) {
  const map = boardMap(rt.board);
  const analysis = analyzeBoard(map);
  const scoredIds = new Set();
  for (const m of rt.meeples) {
    const fid = analysis.of.get(nodeKey(m.x, m.y, m.region));
    if (fid !== undefined) scoredIds.add(fid);
  }
  const toRemove = new Set();
  for (const fid of scoredIds) {
    const feat = analysis.features[fid];
    if (!feat.complete) continue;
    const onFeat = meeplesOnFeature(feat, analysis, rt.meeples);
    if (!onFeat.length) continue;
    const winners = featureWinners(onFeat, seatOrder);
    const points = featurePoints(feat, analysis, false);
    for (const w of winners) {
      const st = room.state.seats.get(w);
      if (st) st.score += points;
    }
    const returned = [];
    for (const m of onFeat) {
      const st = room.state.seats.get(m.seat);
      if (st) st.meeples = Math.min(7, st.meeples + 1);
      returned.push(m);
      toRemove.add(nodeKey(m.x, m.y, m.region) + ':' + m.seat);
    }
    events.push({
      kind: 'score',
      feature: feat.kind,
      nodes: feat.nodes,
      winners,
      points,
      returned,
      cities: feat.cities,
      final: false,
    });
  }
  if (toRemove.size > 0) {
    rt.meeples = rt.meeples.filter((m) => !toRemove.has(nodeKey(m.x, m.y, m.region) + ':' + m.seat));
    room.state.meeples = JSON.stringify(rt.meeples);
  }
}

function finishCarc(room, rt, events, seatOrder) {
  events.push({ kind: 'finalCount' });
  const map = boardMap(rt.board);
  const analysis = analyzeBoard(map);
  const scoredIds = new Set();
  for (const m of rt.meeples) {
    const fid = analysis.of.get(nodeKey(m.x, m.y, m.region));
    if (fid !== undefined) scoredIds.add(fid);
  }
  for (const fid of scoredIds) {
    const feat = analysis.features[fid];
    if (feat.kind === 'field' && !room.state.farmers) continue;
    const onFeat = meeplesOnFeature(feat, analysis, rt.meeples);
    if (!onFeat.length) continue;
    const winners = featureWinners(onFeat, seatOrder);
    const points = featurePoints(feat, analysis, true);
    if (points > 0) {
      for (const w of winners) {
        const st = room.state.seats.get(w);
        if (st) st.score += points;
      }
      events.push({
        kind: 'score',
        feature: feat.kind,
        nodes: feat.nodes,
        winners,
        points,
        returned: onFeat,
        cities: feat.cities,
        final: true,
      });
    }
  }

  let bestScore = -1;
  for (const s of seatOrder) {
    const st = room.state.seats.get(s);
    if (st && st.score > bestScore) bestScore = st.score;
  }
  const winners = seatOrder.filter((s) => room.state.seats.get(s)?.score === bestScore);
  events.push({ kind: 'end', winners });
  emitEvents(room, events);
  room.state.phase = 'ended';
  room.state.winner = winners.length === 1 ? winners[0] : '';
  room.state.endReason = winners.length === 1 ? 'score' : 'draw';
  room.state.secondsLeft = -1;
  room.finishMatch({ winner: winners.length === 1 ? winners[0] : '', reason: winners.length === 1 ? 'score' : 'draw' });
}

export const carcassonneEngine = {
  seatPool: () => ALL_SEATS,
  hasNativeBots: true,
  needsContinuousBotPoll: true,
  extraMessages: {
    'carcassonne:try': (room, client, payload) => carcassonneEngine.handleAction(room, client, { type: 'carcassonne:try', selection: payload }),
    'carcassonne:ping': (room, client, payload) => carcassonneEngine.handleAction(room, client, { type: 'carcassonne:ping', ...payload }),
  },

  applySettings(state, settings) {
    if (typeof settings?.turnSeconds === 'number' && [30, 45, 60, 90].includes(settings.turnSeconds)) {
      state.turnSeconds = settings.turnSeconds;
    }
    if (typeof settings?.farmers === 'boolean') {
      state.farmers = settings.farmers;
    }
  },

  startMatch(room) {
    const rt = getRuntime(room);
    room.state.seats.clear();
    const humans = [];
    for (const p of room.state.players.values()) humans.push(p);
    const botIds = [...room.state.bots];
    if (humans.length === 1 && botIds.length === 0) {
      botIds.push('bot-1');
      room.state.bots.push('bot-1');
    }
    const order = [];
    for (let i = 0; i < humans.length; i++) {
      const p = humans[i];
      const seat = p.seat;
      order.push(seat);
      const st = new CarcSeatState();
      st.name = p.name;
      st.score = 0;
      st.meeples = 7;
      st.gone = false;
      st.bot = false;
      room.state.seats.set(seat, st);
    }
    for (let i = 0; i < botIds.length && order.length < 5; i++) {
      const seat = ALL_SEATS.find((s) => !order.includes(s));
      if (!seat) break;
      order.push(seat);
      const st = new CarcSeatState();
      st.name = `Máy ${i + 1}`;
      st.score = 0;
      st.meeples = 7;
      st.gone = false;
      st.bot = true;
      room.state.seats.set(seat, st);
    }
    room.state.seatOrder = order.join(',');

    const remainingIndices = [];
    for (let i = 0; i < TILES.length; i++) {
      if (i !== START_TILE_INDEX) remainingIndices.push(i);
    }
    rt.deck = shuffle(remainingIndices);
    const startPlacement = { tile: START_TILE_INDEX, x: 0, y: 0, rot: 0 };
    rt.board = [startPlacement];
    rt.meeples = [];
    rt.discarded = [];

    room.state.board = JSON.stringify(rt.board);
    room.state.meeples = '[]';
    room.state.discarded = '[]';
    room.state.selection = '';
    room.state.game = (room.state.game || 0) + 1;
    room.state.turnSeat = order[0];
    room.state.secondsLeft = room.state.turnSeconds || 60;
    room.state.winner = '';
    room.state.endReason = '';

    const events = [{ kind: 'start', placement: startPlacement }];
    events.push({ kind: 'turn', seat: order[0] });
    drawNextTile(room, rt, order[0], events);
    emitEvents(room, events);
  },

  onPlayerLeaveDuringMatch(room, _sid, player) {
    const st = room.state.seats.get(player.seat);
    if (st) st.gone = true;
    const aliveHumans = [...room.state.seats.values()].filter((s) => !s.bot && !s.gone).length;
    if (aliveHumans === 0) {
      room.finishMatch({ winner: '', reason: 'abandoned' });
      return true;
    }
    if (room.state.turnSeat === player.seat && room.state.status === 'playing') {
      const rt = getRuntime(room);
      const events = [];
      advanceTurn(room, rt, events);
      if (room.state.status === 'playing') emitEvents(room, events);
    }
    return false;
  },

  handleAction(room, client, action, forcedSeat = null) {
    if (action?.type === 'ADD_BOT') {
      if (room.state.status === 'waiting' && room.state.players.size + room.state.bots.length < 5) {
        room.state.bots.push(`bot-${room.state.bots.length + 1}`);
      }
      return;
    }
    if (action?.type === 'REMOVE_BOT') {
      if (room.state.status === 'waiting' && room.state.bots.length > 0) {
        const idx = typeof action.index === 'number' ? action.index : room.state.bots.length - 1;
        if (idx >= 0 && idx < room.state.bots.length) room.state.bots.splice(idx, 1);
      }
      return;
    }
    if (action?.type === 'carcassonne:try') {
      const seat = forcedSeat || room.findPlayer(client?.sessionId)?.seat;
      if (room.state.status === 'playing' && seat === room.state.turnSeat) {
        room.state.selection = typeof action.selection === 'string' ? action.selection : JSON.stringify(action);
      }
      return;
    }
    if (action?.type === 'carcassonne:ping') {
      const seat = room.findPlayer(client?.sessionId)?.seat;
      if (seat) room.broadcast('carcassonne:ping', { seat, x: action.x, y: action.y });
      return;
    }

    const player = forcedSeat ? null : room.findPlayer(client?.sessionId);
    const seat = forcedSeat || player?.seat;
    if (!seat || room.state.status !== 'playing') return;
    if (seat !== room.state.turnSeat) return room.reject(client, 'NOT_YOUR_TURN');

    const rt = getRuntime(room);
    const seatOrder = (room.state.seatOrder || '').split(',').filter(Boolean);

    if (action.type === 'PLACE_TILE') {
      if (room.state.phase !== 'place') return room.reject(client, 'BAD_PHASE');
      const tileIdx = room.state.tile;
      const x = Number(action.x);
      const y = Number(action.y);
      const rot = Number(action.rot) & 3;
      const map = boardMap(rt.board);
      if (!canPlace(map, tileIdx, x, y, rot)) return room.reject(client, 'ILLEGAL_MOVE');

      const placement = { tile: tileIdx, x, y, rot };
      rt.board.push(placement);
      room.state.board = JSON.stringify(rt.board);
      room.state.selection = '';
      room.state.lastAction = `place:${seat}:${x},${y}`;

      const events = [{ kind: 'place', tile: tileIdx, x, y, rot, seat, auto: Boolean(action.auto) }];
      const newMap = boardMap(rt.board);
      const st = room.state.seats.get(seat);
      const spots = legalMeepleSpots(newMap, rt.meeples, placement, st?.meeples ?? 0, room.state.farmers);

      if (spots.length > 0 && !action.auto) {
        room.state.phase = 'meeple';
        room.state.secondsLeft = Math.min(20, room.state.turnSeconds || 60);
        emitEvents(room, events);
      } else {
        scoreCompleted(room, rt, events, seatOrder);
        advanceTurn(room, rt, events);
        if (room.state.status === 'playing') emitEvents(room, events);
      }
      return;
    }

    if (action.type === 'PLACE_MEEPLE') {
      if (room.state.phase !== 'meeple') return room.reject(client, 'BAD_PHASE');
      const placed = rt.board[rt.board.length - 1];
      const st = room.state.seats.get(seat);
      const events = [];

      if (action.region !== null && action.region !== undefined) {
        const reg = Number(action.region);
        const map = boardMap(rt.board);
        const spots = legalMeepleSpots(map, rt.meeples, placed, st?.meeples ?? 0, room.state.farmers);
        if (!spots.includes(reg)) return room.reject(client, 'ILLEGAL_MOVE');
        const meeple = { seat, x: placed.x, y: placed.y, region: reg };
        rt.meeples.push(meeple);
        if (st) st.meeples = Math.max(0, st.meeples - 1);
        room.state.meeples = JSON.stringify(rt.meeples);
        events.push({ kind: 'meeple', meeple });
      }

      scoreCompleted(room, rt, events, seatOrder);
      advanceTurn(room, rt, events);
      if (room.state.status === 'playing') emitEvents(room, events);
      return;
    }

    if (action.type === 'DRAW_TILE') {
      const events = [];
      if (room.state.phase === 'place' && room.state.tile < 0) {
        if (!drawNextTile(room, rt, seat, events)) {
          finishCarc(room, rt, events, seatOrder);
          return;
        }
        emitEvents(room, events);
      }
    }
  },

  onTick(room) {
    if (room.state.status !== 'playing') return;
    if (room.state.secondsLeft > 0) room.state.secondsLeft--;
    if (room.state.secondsLeft === 0) {
      const rt = getRuntime(room);
      const seat = room.state.turnSeat;
      if (room.state.phase === 'place') {
        const legal = legalPlacements(boardMap(rt.board), room.state.tile);
        if (legal.length > 0) {
          const mv = legal[0];
          this.handleAction(room, null, { type: 'PLACE_TILE', x: mv.x, y: mv.y, rot: mv.rot, auto: true }, seat);
        }
      } else if (room.state.phase === 'meeple') {
        this.handleAction(room, null, { type: 'PLACE_MEEPLE', region: null }, seat);
      }
    }
  },

  stepBots(room) {
    if (room.state.status !== 'playing') return;
    const seat = room.state.turnSeat;
    const st = room.state.seats.get(seat);
    if (!st || (!st.bot && !st.gone)) return;
    const rt = getRuntime(room);

    if (room.state.phase === 'place') {
      const map = boardMap(rt.board);
      const legal = legalPlacements(map, room.state.tile);
      if (!legal.length) return;
      let best = legal[Math.floor(Math.random() * legal.length)];
      let bestScore = -1;
      for (const mv of legal.slice(0, 24)) {
        const nextMap = boardMap([...rt.board, mv]);
        const analysis = analyzeBoard(nextMap);
        let sc = Math.random() * 0.5;
        for (const f of analysis.features) {
          if (f.complete && meeplesOnFeature(f, analysis, rt.meeples).some((m) => m.seat === seat)) sc += 10;
        }
        if (sc > bestScore) {
          bestScore = sc;
          best = mv;
        }
      }
      this.handleAction(room, null, { type: 'PLACE_TILE', x: best.x, y: best.y, rot: best.rot, auto: true }, seat);
      return;
    }

    if (room.state.phase === 'meeple') {
      const placed = rt.board[rt.board.length - 1];
      const spots = legalMeepleSpots(boardMap(rt.board), rt.meeples, placed, st.meeples, room.state.farmers);
      let chosen = null;
      if (spots.length > 0 && st.meeples >= 2) {
        const defs = tileDef(placed.tile).regions;
        const prio = ['monastery', 'city', 'road', 'field'];
        for (const kind of prio) {
          const hit = spots.find((idx) => defs[idx]?.kind === kind && (kind !== 'field' || st.meeples >= 4));
          if (hit !== undefined) {
            chosen = hit;
            break;
          }
        }
      }
      this.handleAction(room, null, { type: 'PLACE_MEEPLE', region: chosen }, seat);
    }
  },
};
