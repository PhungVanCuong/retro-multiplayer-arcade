// Authoritative engine + Bot AI for Khai Hoang (Catan)
import { KhSeatState } from '../../../shared/src/schemas.js';

const RESOURCES = ['wood', 'brick', 'wool', 'grain', 'ore'];
const TERRAIN_RES = { forest: 'wood', hills: 'brick', pasture: 'wool', fields: 'grain', mountains: 'ore', desert: null };
const COSTS = {
  road: { wood: 1, brick: 1, wool: 0, grain: 0, ore: 0 },
  settlement: { wood: 1, brick: 1, wool: 1, grain: 1, ore: 0 },
  city: { wood: 0, brick: 0, wool: 0, grain: 2, ore: 3 },
  dev: { wood: 0, brick: 0, wool: 1, grain: 1, ore: 1 },
};
const PIECE_LIMITS = { road: 15, settlement: 5, city: 4 };
const DEV_COUNTS = { knight: 14, roads: 2, plenty: 2, monopoly: 2, point: 5 };
const PORT_COAST_IDXS = [0, 3, 7, 10, 13, 17, 20, 23, 27];
const PORT_KINDS = ['any', 'wool', 'any', 'any', 'brick', 'wood', 'any', 'grain', 'ore'];
const BOT_NAMES = ['Bot Khai Phá', 'Bot Thương Buôn', 'Bot Địa Chủ', 'Bot Kiến Trúc'];

const emptyHand = () => ({ wood: 0, brick: 0, wool: 0, grain: 0, ore: 0 });
const handTotal = (h) => RESOURCES.reduce((s, r) => s + (h[r] || 0), 0);
const hasRes = (h, cost) => RESOURCES.every((r) => (h[r] || 0) >= (cost[r] || 0));

function buildHexTopology() {
  const axial = [];
  for (let r = -2; r <= 2; r++) {
    for (let q = -2; q <= 2; q++) {
      if (Math.abs(q + r) <= 2) axial.push({ q, r });
    }
  }
  const S3 = Math.sqrt(3);
  const vMap = new Map();
  const vertices = [];
  const eMap = new Map();
  const edges = [];

  const cornerOffset = (idx) => {
    const a = (Math.PI / 180) * (60 * idx - 90);
    return { x: Math.cos(a), y: Math.sin(a) };
  };

  const tiles = axial.map(({ q, r }, tIdx) => {
    const cx = S3 * (q + r / 2);
    const cy = 1.5 * r;
    const corners = Array.from({ length: 6 }, (_, i) => {
      const o = cornerOffset(i);
      const x = cx + o.x;
      const y = cy + o.y;
      const key = `${Math.round(x * 1e3)},${Math.round(y * 1e3)}`;
      let vid = vMap.get(key);
      if (vid === undefined) {
        vid = vertices.length;
        vMap.set(key, vid);
        vertices.push({ id: vid, x, y, tiles: [], edges: [], neighbors: [] });
      }
      vertices[vid].tiles.push(tIdx);
      return vid;
    });
    const sides = corners.map((v1, i) => {
      const v2 = corners[(i + 1) % 6];
      const key = v1 < v2 ? `${v1}-${v2}` : `${v2}-${v1}`;
      let eid = eMap.get(key);
      if (eid === undefined) {
        eid = edges.length;
        eMap.set(key, eid);
        edges.push({ id: eid, a: Math.min(v1, v2), b: Math.max(v1, v2), tiles: [] });
        vertices[v1].edges.push(eid);
        vertices[v2].edges.push(eid);
        vertices[v1].neighbors.push(v2);
        vertices[v2].neighbors.push(v1);
      }
      edges[eid].tiles.push(tIdx);
      return eid;
    });
    return { id: tIdx, q, r, corners, sides };
  });

  const mid = (e) => ({ x: (vertices[e.a].x + vertices[e.b].x) / 2, y: (vertices[e.a].y + vertices[e.b].y) / 2 });
  const coast = edges
    .filter((e) => e.tiles.length === 1)
    .sort((e1, e2) => Math.atan2(mid(e1).y, mid(e1).x) - Math.atan2(mid(e2).y, mid(e2).x))
    .map((e) => e.id);

  return { tiles, vertices, edges, coast };
}

const TOPO = buildHexTopology();

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const roomMeta = new WeakMap();
const getMeta = (room) => {
  let m = roomMeta.get(room);
  if (!m) { m = {}; roomMeta.set(room, m); }
  return m;
};

function getHumanSeats(state) {
  const arr = [];
  for (const [, p] of state.players.entries()) {
    if (p.seat && !p.left) arr.push(p.seat);
  }
  return arr.sort((a, b) => Number(a) - Number(b));
}

function syncKhLobbySeats(state) {
  const humans = getHumanSeats(state);
  const pool = ['1', '2', '3', '4'].filter((s) => !humans.includes(s));
  const order = [...humans, ...pool.slice(0, state.bots.length)].sort((a, b) => Number(a) - Number(b));
  state.seatOrder = order.join(',');
  state.seats.clear();
  for (const s of order) {
    const seatObj = new KhSeatState();
    const isBot = !humans.includes(s);
    if (isBot) {
      const botIdx = pool.indexOf(s);
      seatObj.name = state.bots[botIdx] || `Bot ${s}`;
      seatObj.bot = true;
    } else {
      for (const [, hp] of state.players.entries()) {
        if (hp.seat === s) seatObj.name = hp.name;
      }
      seatObj.bot = false;
    }
    state.seats.set(s, seatObj);
  }
}

function parseVertices(state) {
  try {
    return JSON.parse(state.vertices).map((s) => (s ? { seat: s[0], city: s.endsWith('c') } : null));
  } catch { return Array(54).fill(null); }
}

function parseEdges(state) {
  try { return JSON.parse(state.edges).map((s) => s || null); }
  catch { return Array(72).fill(null); }
}

function writePieceArrays(state, verts, eds) {
  state.vertices = JSON.stringify(verts.map((v) => (v ? `${v.seat}${v.city ? 'c' : ''}` : '')));
  state.edges = JSON.stringify(eds.map((e) => e || ''));
}

function settlementErr(verts, eds, seat, vId, setupMode) {
  const v = TOPO.vertices[vId];
  if (!v || verts[vId]) return 'OCCUPIED';
  if (v.neighbors.some((n) => verts[n])) return 'TOO_CLOSE';
  if (!setupMode && !v.edges.some((e) => eds[e] === seat)) return 'NOT_CONNECTED';
  return null;
}

function roadErr(verts, eds, seat, eId, mustTouchVertex = undefined) {
  const e = TOPO.edges[eId];
  if (!e || eds[eId]) return 'OCCUPIED';
  if (mustTouchVertex !== undefined) {
    return e.a === mustTouchVertex || e.b === mustTouchVertex ? null : 'NOT_CONNECTED';
  }
  const hasEnd = (vid) => {
    const v = verts[vid];
    if (v) return v.seat === seat;
    return TOPO.vertices[vid].edges.some((oe) => oe !== eId && eds[oe] === seat);
  };
  return hasEnd(e.a) || hasEnd(e.b) ? null : 'NOT_CONNECTED';
}

function cityErr(verts, seat, vId) {
  const v = verts[vId];
  if (!v || v.seat !== seat) return 'NOT_YOURS';
  if (v.city) return 'OCCUPIED';
  return null;
}

function countOwnedPieces(verts, eds, seat) {
  return {
    road: eds.filter((e) => e === seat).length,
    settlement: verts.filter((v) => v?.seat === seat && !v.city).length,
    city: verts.filter((v) => v?.seat === seat && v.city).length,
  };
}

function calcLongestRoadForSeat(verts, eds, seat) {
  const myEdges = [];
  for (let eid = 0; eid < eds.length; eid++) {
    if (eds[eid] === seat) myEdges.push(eid);
  }
  if (myEdges.length === 0) return 0;

  let best = 0;
  const used = new Set();

  function dfs(vid, len) {
    if (len > best) best = len;
    const occ = verts[vid];
    if (len > 0 && occ && occ.seat !== seat) return;
    for (const eid of TOPO.vertices[vid].edges) {
      if (eds[eid] !== seat || used.has(eid)) continue;
      used.add(eid);
      const edge = TOPO.edges[eid];
      const nxt = edge.a === vid ? edge.b : edge.a;
      dfs(nxt, len + 1);
      used.delete(eid);
    }
  }

  for (const eid of myEdges) {
    const e = TOPO.edges[eid];
    dfs(e.a, 0);
    dfs(e.b, 0);
  }
  return best;
}

function portRatesForSeat(boardObj, verts, seat) {
  const rates = { wood: 4, brick: 4, wool: 4, grain: 4, ore: 4 };
  for (const port of boardObj.ports) {
    const e = TOPO.edges[port.edge];
    if (verts[e.a]?.seat === seat || verts[e.b]?.seat === seat) {
      for (const r of RESOURCES) {
        const rate = port.kind === 'any' ? 3 : port.kind === r ? 2 : 4;
        rates[r] = Math.min(rates[r], rate);
      }
    }
  }
  return rates;
}

function sendKhPrivate(room, client) {
  const state = room.state;
  const meta = getMeta(room);
  const p = state.players.get(client.sessionId);
  if (!p || !meta.hands) return;
  let lastEvents = [];
  try { lastEvents = JSON.parse(state.stepEvents || '[]'); } catch {}
  client.send('khai-hoang:hand', {
    game: state.game,
    stepSeq: state.stepSeq,
    hand: meta.hands.get(p.seat) || emptyHand(),
    dev: meta.devHands?.get(p.seat) || [],
    events: lastEvents,
  });
}

function broadcastKhPrivate(room) {
  for (const c of room.clients) sendKhPrivate(room, c);
}

function updateAllSeatsAndCheckWin(room, events) {
  const state = room.state;
  const meta = getMeta(room);
  const verts = parseVertices(state);
  const eds = parseEdges(state);
  const order = state.seatOrder.split(',').filter(Boolean);

  let maxRoadLen = 4;
  let curLR = state.longestRoad;
  if (curLR) maxRoadLen = Math.max(4, calcLongestRoadForSeat(verts, eds, curLR));

  // Recalculate longest road owner
  const lengths = new Map();
  for (const s of order) {
    lengths.set(s, calcLongestRoadForSeat(verts, eds, s));
  }
  if (curLR && lengths.get(curLR) < 5) {
    curLR = '';
  }
  const bestLen = Math.max(...lengths.values());
  if (bestLen >= 5) {
    const contenders = order.filter((s) => lengths.get(s) === bestLen);
    if (!curLR || (!contenders.includes(curLR) && bestLen > (lengths.get(curLR) || 0))) {
      curLR = contenders.length === 1 ? contenders[0] : (contenders.includes(state.turnSeat) ? state.turnSeat : contenders[0]);
    }
  }
  state.longestRoad = curLR;

  // Largest army (>= 3 knights, strictly > previous)
  let curLA = state.largestArmy;
  const curLAk = curLA ? (state.seats.get(curLA)?.knights || 0) : 2;
  for (const s of order) {
    const k = state.seats.get(s)?.knights || 0;
    if (k >= 3 && k > curLAk && s !== curLA) {
      curLA = s;
    }
  }
  state.largestArmy = curLA;

  const ptsMap = {};
  for (const s of order) {
    const sObj = state.seats.get(s);
    if (!sObj) continue;
    const pieces = countOwnedPieces(verts, eds, s);
    const devList = meta.devHands?.get(s) || [];
    const h = meta.hands?.get(s) || emptyHand();
    const vpCards = devList.filter((d) => d.card === 'point').length;
    const lrPts = state.longestRoad === s ? 2 : 0;
    const laPts = state.largestArmy === s ? 2 : 0;
    const totalPts = pieces.settlement + pieces.city * 2 + lrPts + laPts + vpCards;

    sObj.cards = handTotal(h);
    sObj.devCards = devList.length;
    sObj.roadLength = lengths.get(s) || 0;
    sObj.points = totalPts;
    ptsMap[s] = totalPts;
  }

  state.bank = JSON.stringify(meta.bank);
  state.devDeck = meta.devDeck.length;

  // Check victory (>= target VPs on active player's turn after setup)
  if (state.phase !== 'setup') {
    const turnPts = ptsMap[state.turnSeat] || 0;
    if (turnPts >= state.victoryPoints) {
      events.push({ kind: 'end', points: ptsMap });
      state.stepSeq += 1;
      state.stepEvents = JSON.stringify(events);
      state.winner = state.turnSeat;
      state.secondsLeft = -1;
      broadcastKhPrivate(room);
      room.finishMatch({ winner: state.turnSeat, reason: `Đạt ${turnPts} điểm chiến thắng` });
      return true;
    }
  }

  state.stepSeq += 1;
  state.stepEvents = JSON.stringify(events);
  broadcastKhPrivate(room);
  return false;
}

function advanceMainTurn(room) {
  const state = room.state;
  const meta = getMeta(room);
  const order = state.seatOrder.split(',').filter(Boolean);
  const idx = order.indexOf(state.turnSeat);
  const nxt = order[(idx + 1) % order.length];
  if (order.indexOf(nxt) <= idx) state.round += 1;
  state.turnNumber += 1;
  state.turnSeat = nxt;
  state.actorSeats = nxt;
  state.phase = 'roll';
  state.devPlayed = false;
  state.freeRoads = 0;
  state.trade = '';
  state.victims = '';
  state.owed = '{}';
  // Newly bought dev cards from previous turns become ready!
  for (const d of meta.devHands?.get(nxt) || []) d.ready = true;
  state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
  updateAllSeatsAndCheckWin(room, [{ kind: 'turn', seat: nxt }]);
  room.scheduleBotTurnIfNeeded();
}

function produceResources(room, rollSum, events) {
  const state = room.state;
  const meta = getMeta(room);
  const verts = parseVertices(state);
  const { terrains, numbers } = meta.board;
  const gainedBySeat = {};

  for (let tId = 0; tId < TOPO.tiles.length; tId++) {
    if (tId === state.robber || numbers[tId] !== rollSum) continue;
    const res = TERRAIN_RES[terrains[tId]];
    if (!res) continue;
    for (const vId of TOPO.tiles[tId].corners) {
      const occ = verts[vId];
      if (!occ) continue;
      const amt = occ.city ? 2 : 1;
      gainedBySeat[occ.seat] = gainedBySeat[occ.seat] || {};
      gainedBySeat[occ.seat][res] = (gainedBySeat[occ.seat][res] || 0) + amt;
    }
  }

  for (const [seat, map] of Object.entries(gainedBySeat)) {
    const h = meta.hands.get(seat);
    if (!h) continue;
    for (const [res, amt] of Object.entries(map)) {
      const given = Math.min(amt, meta.bank[res] || 0);
      if (given > 0) {
        meta.bank[res] -= given;
        h[res] += given;
      }
    }
  }
  events.push({ kind: 'produce', number: rollSum, gained: gainedBySeat });
}

function finishRobberMove(room, seat, tileIdx, evs = []) {
  const state = room.state;
  const meta = getMeta(room);
  const verts = parseVertices(state);
  state.robber = tileIdx;
  evs.push({ kind: 'robber', seat, tile: tileIdx });

  const candidates = [...new Set(
    TOPO.tiles[tileIdx].corners
      .map((v) => verts[v]?.seat)
      .filter((s) => s && s !== seat && handTotal(meta.hands.get(s) || {}) > 0),
  )];

  if (candidates.length === 1) {
    // Auto-steal when only 1 target!
    executeSteal(room, seat, candidates[0], evs);
  } else if (candidates.length > 1) {
    state.phase = 'steal';
    state.victims = candidates.join(',');
    state.actorSeats = seat;
    state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
    updateAllSeatsAndCheckWin(room, evs);
    room.scheduleBotTurnIfNeeded();
  } else {
    state.phase = state.dice1 + state.dice2 === 0 ? 'roll' : 'main';
    state.victims = '';
    state.actorSeats = state.turnSeat;
    state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
    updateAllSeatsAndCheckWin(room, evs);
    room.scheduleBotTurnIfNeeded();
  }
}

function executeSteal(room, seat, victimSeat, evs = []) {
  const state = room.state;
  const meta = getMeta(room);
  const vh = meta.hands.get(victimSeat);
  const mh = meta.hands.get(seat);
  if (vh && mh) {
    const pool = RESOURCES.flatMap((r) => Array(vh[r] || 0).fill(r));
    if (pool.length > 0) {
      const card = pool[Math.floor(Math.random() * pool.length)];
      vh[card] -= 1;
      mh[card] += 1;
      evs.push({ kind: 'steal', seat, from: victimSeat, resource: card });
    }
  }
  state.victims = '';
  state.phase = meta.robberOriginPhase || 'main';
  meta.robberOriginPhase = null;
  state.actorSeats = state.turnSeat;
  state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
  updateAllSeatsAndCheckWin(room, evs);
  room.scheduleBotTurnIfNeeded();
}

export const khaiHoangEngine = {
  hasNativeBots: true,
  seatPool: () => ['1', '2', '3', '4'],
  applySettings(state, rules) {
    if ([0, 30, 60, 90].includes(Number(rules.turnSeconds))) state.turnSeconds = Number(rules.turnSeconds);
    if ([8, 9, 10, 11, 12].includes(Number(rules.victoryPoints))) state.victoryPoints = Number(rules.victoryPoints);
    if (['pixel', 'classic'].includes(rules.look)) state.look = rules.look;
  },
  onPlayerJoin(room) {
    if (room.state.status === 'waiting') syncKhLobbySeats(room.state);
  },
  sendPrivate: sendKhPrivate,
  startMatch(room) {
    const state = room.state;
    const meta = getMeta(room);

    while (state.players.size + state.bots.length < 3) {
      const n = BOT_NAMES.find((b) => !state.bots.includes(b)) || `Bot ${state.bots.length + 1}`;
      state.bots.push(n);
    }
    syncKhLobbySeats(state);

    const terrains = shuffle([
      ...Array(4).fill('forest'),
      ...Array(4).fill('pasture'),
      ...Array(4).fill('fields'),
      ...Array(3).fill('hills'),
      ...Array(3).fill('mountains'),
      'desert',
    ]);
    const tokens = shuffle([2, 3, 3, 4, 4, 5, 5, 6, 6, 8, 8, 9, 9, 10, 10, 11, 11, 12]);
    let desertIdx = 0;
    const numbers = terrains.map((t, i) => (t === 'desert' ? ((desertIdx = i), null) : tokens.pop()));
    const portShuf = shuffle(PORT_KINDS);
    const ports = PORT_COAST_IDXS.map((ci, idx) => ({ edge: TOPO.coast[ci], kind: portShuf[idx] }));

    meta.board = { terrains, numbers, ports };
    meta.bank = { wood: 19, brick: 19, wool: 19, grain: 19, ore: 19 };
    meta.devDeck = shuffle(Object.entries(DEV_COUNTS).flatMap(([k, c]) => Array(c).fill(k)));
    meta.hands = new Map();
    meta.devHands = new Map();
    meta.nextDevId = 1;
    meta.tradeSeq = 1;

    const order = state.seatOrder.split(',').filter(Boolean);
    for (const s of order) {
      meta.hands.set(s, emptyHand());
      meta.devHands.set(s, []);
    }
    meta.setupOrder = [...order, ...[...order].reverse()];
    meta.setupIdx = 0;

    state.game += 1;
    state.board = JSON.stringify(meta.board);
    writePieceArrays(state, Array(54).fill(null), Array(72).fill(null));
    state.robber = desertIdx;
    state.phase = 'setup';
    state.turnSeat = meta.setupOrder[0];
    state.actorSeats = meta.setupOrder[0];
    state.setupSettlement = -1;
    state.owed = '{}';
    state.victims = '';
    state.freeRoads = 0;
    state.devPlayed = false;
    state.dice1 = 0;
    state.dice2 = 0;
    state.round = 1;
    state.turnNumber = 1;
    state.longestRoad = '';
    state.largestArmy = '';
    state.trade = '';
    state.winner = '';
    state.endReason = '';
    state.stepSeq = 0;
    state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;

    updateAllSeatsAndCheckWin(room, [{ kind: 'turn', seat: state.turnSeat }]);
    room.scheduleBotTurnIfNeeded();
  },
  handleAction(room, client, action, forcedSeat = null) {
    const state = room.state;
    const meta = getMeta(room);

    if (action.type === 'ADD_BOT') {
      if (state.players.size + state.bots.length >= 4) { client.send('game:rejected', { reason: 'TABLE_FULL' }); return; }
      const n = BOT_NAMES.find((b) => !state.bots.includes(b)) || `Bot ${state.bots.length + 1}`;
      state.bots.push(n);
      syncKhLobbySeats(state);
      return;
    }
    if (action.type === 'REMOVE_BOT') {
      const idx = typeof action.index === 'number' ? action.index : state.bots.length - 1;
      if (idx < 0 || idx >= state.bots.length) { client.send('game:rejected', { reason: 'NO_BOT' }); return; }
      state.bots.splice(idx, 1);
      syncKhLobbySeats(state);
      return;
    }

    if (state.status !== 'playing') { client.send('game:rejected', { reason: 'MATCH_NOT_PLAYING' }); return; }
    const seat = forcedSeat || state.players.get(client.sessionId)?.seat;
    if (!seat) return;
    const verts = parseVertices(state);
    const eds = parseEdges(state);

    // Multi-player trade replies during main phase
    if (action.type === 'ANSWER_TRADE') {
      if (!state.trade) return;
      const tr = JSON.parse(state.trade);
      if (tr.id !== action.id || seat === tr.from) return;
      tr.replies[seat] = { answer: action.answer === 'accept' ? 'accept' : 'decline' };
      state.trade = JSON.stringify(tr);
      return;
    }
    if (action.type === 'COUNTER_TRADE') {
      if (!state.trade) return;
      const tr = JSON.parse(state.trade);
      if (tr.id !== action.id || seat === tr.from) return;
      tr.replies[seat] = { answer: 'counter', give: action.give, take: action.take };
      state.trade = JSON.stringify(tr);
      return;
    }

    // Discard phase when 7 rolled
    if (action.type === 'DISCARD') {
      if (state.phase !== 'discard') return;
      const owed = JSON.parse(state.owed || '{}');
      const need = owed[seat] || 0;
      const list = Array.isArray(action.cards) ? action.cards : [];
      if (need <= 0 || list.length !== need) return;
      const h = meta.hands.get(seat);
      const copy = { ...h };
      for (const r of list) {
        if (!copy[r] || copy[r] <= 0) return;
        copy[r] -= 1;
      }
      for (const r of list) { h[r] -= 1; meta.bank[r] += 1; }
      delete owed[seat];
      state.owed = JSON.stringify(owed);
      const remSeats = Object.keys(owed);
      state.actorSeats = remSeats.join(',');
      if (remSeats.length === 0) {
        state.phase = 'robber';
        state.actorSeats = state.turnSeat;
      }
      state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
      updateAllSeatsAndCheckWin(room, [{ kind: 'discard', seat, count: list.length }]);
      room.scheduleBotTurnIfNeeded();
      return;
    }

    const actors = state.actorSeats.split(',').filter(Boolean);
    if (!actors.includes(seat)) {
      client.send('game:rejected', { reason: 'NOT_YOUR_TURN' });
      return;
    }

    if (action.type === 'BUILD') {
      const piece = action.piece;
      const at = Number(action.at);
      const h = meta.hands.get(seat);

      if (state.phase === 'setup') {
        if (state.setupSettlement < 0 && piece === 'settlement') {
          if (settlementErr(verts, eds, seat, at, true)) return;
          verts[at] = { seat, city: false };
          state.setupSettlement = at;
          writePieceArrays(state, verts, eds);
          // Second setup settlement grants starting adjacent resources!
          if (meta.setupIdx >= state.seatOrder.split(',').length) {
            for (const tId of TOPO.vertices[at].tiles) {
              const res = TERRAIN_RES[meta.board.terrains[tId]];
              if (res && meta.bank[res] > 0) { meta.bank[res] -= 1; h[res] += 1; }
            }
          }
          updateAllSeatsAndCheckWin(room, [{ kind: 'build', seat, piece: 'settlement', at }]);
          room.scheduleBotTurnIfNeeded();
        } else if (state.setupSettlement >= 0 && piece === 'road') {
          if (roadErr(verts, eds, seat, at, state.setupSettlement)) return;
          eds[at] = seat;
          state.setupSettlement = -1;
          writePieceArrays(state, verts, eds);
          meta.setupIdx += 1;
          if (meta.setupIdx >= meta.setupOrder.length) {
            state.phase = 'roll';
            state.turnSeat = state.seatOrder.split(',')[0];
            state.actorSeats = state.turnSeat;
          } else {
            const nxt = meta.setupOrder[meta.setupIdx];
            state.turnSeat = nxt;
            state.actorSeats = nxt;
          }
          state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
          updateAllSeatsAndCheckWin(room, [{ kind: 'build', seat, piece: 'road', at }]);
          room.scheduleBotTurnIfNeeded();
        }
        return;
      }

      if (state.phase !== 'main') return;
      const owned = countOwnedPieces(verts, eds, seat);

      if (piece === 'road') {
        const free = state.freeRoads > 0;
        if (!free && !hasRes(h, COSTS.road)) return;
        if (owned.road >= PIECE_LIMITS.road || roadErr(verts, eds, seat, at)) return;
        if (free) state.freeRoads -= 1;
        else for (const r of RESOURCES) { h[r] -= COSTS.road[r]; meta.bank[r] += COSTS.road[r]; }
        eds[at] = seat;
        writePieceArrays(state, verts, eds);
        updateAllSeatsAndCheckWin(room, [{ kind: 'build', seat, piece: 'road', at }]);
      } else if (piece === 'settlement') {
        if (!hasRes(h, COSTS.settlement) || owned.settlement >= PIECE_LIMITS.settlement || settlementErr(verts, eds, seat, at, false)) return;
        for (const r of RESOURCES) { h[r] -= COSTS.settlement[r]; meta.bank[r] += COSTS.settlement[r]; }
        verts[at] = { seat, city: false };
        writePieceArrays(state, verts, eds);
        updateAllSeatsAndCheckWin(room, [{ kind: 'build', seat, piece: 'settlement', at }]);
      } else if (piece === 'city') {
        if (!hasRes(h, COSTS.city) || owned.city >= PIECE_LIMITS.city || cityErr(verts, seat, at)) return;
        for (const r of RESOURCES) { h[r] -= COSTS.city[r]; meta.bank[r] += COSTS.city[r]; }
        verts[at] = { seat, city: true };
        writePieceArrays(state, verts, eds);
        updateAllSeatsAndCheckWin(room, [{ kind: 'build', seat, piece: 'city', at }]);
      } else if (piece === 'dev') {
        if (!hasRes(h, COSTS.dev) || meta.devDeck.length === 0) return;
        for (const r of RESOURCES) { h[r] -= COSTS.dev[r]; meta.bank[r] += COSTS.dev[r]; }
        const card = meta.devDeck.pop();
        meta.devHands.get(seat).push({ id: meta.nextDevId++, card, ready: card === 'point' });
        updateAllSeatsAndCheckWin(room, [{ kind: 'build', seat, piece: 'dev' }]);
      }
      return;
    }

    if (action.type === 'SKIP_ROADS') {
      if (state.phase === 'main') state.freeRoads = 0;
      return;
    }

    if (action.type === 'ROLL') {
      if (state.phase !== 'roll') return;
      const d1 = 1 + Math.floor(Math.random() * 6);
      const d2 = 1 + Math.floor(Math.random() * 6);
      const sum = d1 + d2;
      state.dice1 = d1;
      state.dice2 = d2;
      const evs = [{ kind: 'roll', seat, dice: [d1, d2] }];

      if (sum === 7) {
        const owed = {};
        for (const s of state.seatOrder.split(',').filter(Boolean)) {
          const tot = handTotal(meta.hands.get(s) || {});
          if (tot > 7) owed[s] = Math.floor(tot / 2);
        }
        if (Object.keys(owed).length > 0) {
          state.phase = 'discard';
          state.owed = JSON.stringify(owed);
          state.actorSeats = Object.keys(owed).join(',');
        } else {
          state.phase = 'robber';
          state.actorSeats = seat;
        }
        meta.robberOriginPhase = 'main';
      } else {
        produceResources(room, sum, evs);
        state.phase = 'main';
        state.actorSeats = seat;
      }
      state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
      updateAllSeatsAndCheckWin(room, evs);
      room.scheduleBotTurnIfNeeded();
      return;
    }

    if (action.type === 'MOVE_ROBBER') {
      if (state.phase !== 'robber') return;
      const tId = Number(action.tile);
      if (tId < 0 || tId >= TOPO.tiles.length || tId === state.robber) return;
      finishRobberMove(room, seat, tId);
      return;
    }

    if (action.type === 'STEAL') {
      if (state.phase !== 'steal') return;
      const list = state.victims.split(',').filter(Boolean);
      if (!list.includes(action.from)) return;
      executeSteal(room, seat, action.from);
      return;
    }

    if (action.type === 'PLAY_KNIGHT') {
      if ((state.phase !== 'roll' && state.phase !== 'main') || state.devPlayed) return;
      const dList = meta.devHands.get(seat) || [];
      const idx = dList.findIndex((d) => d.card === 'knight' && d.ready);
      if (idx < 0) return;
      dList.splice(idx, 1);
      state.devPlayed = true;
      state.seats.get(seat).knights += 1;
      meta.robberOriginPhase = state.phase;
      state.phase = 'robber';
      state.actorSeats = seat;
      state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
      updateAllSeatsAndCheckWin(room, [{ kind: 'knight', seat }]);
      return;
    }

    if (action.type === 'PLAY_ROADS') {
      if (state.phase !== 'main' || state.devPlayed) return;
      const dList = meta.devHands.get(seat) || [];
      const idx = dList.findIndex((d) => d.card === 'roads' && d.ready);
      if (idx < 0) return;
      dList.splice(idx, 1);
      state.devPlayed = true;
      state.freeRoads = Math.min(2, PIECE_LIMITS.road - countOwnedPieces(verts, eds, seat).road);
      updateAllSeatsAndCheckWin(room, []);
      return;
    }

    if (action.type === 'PLAY_PLENTY') {
      if (state.phase !== 'main' || state.devPlayed) return;
      const dList = meta.devHands.get(seat) || [];
      const idx = dList.findIndex((d) => d.card === 'plenty' && d.ready);
      if (idx < 0) return;
      const take = Array.isArray(action.take) ? action.take.slice(0, 2) : [];
      if (take.length !== 2) return;
      dList.splice(idx, 1);
      state.devPlayed = true;
      const h = meta.hands.get(seat);
      for (const r of take) {
        if (RESOURCES.includes(r) && meta.bank[r] > 0) { meta.bank[r] -= 1; h[r] += 1; }
      }
      updateAllSeatsAndCheckWin(room, [{ kind: 'plenty', seat, take }]);
      return;
    }

    if (action.type === 'PLAY_MONOPOLY') {
      if (state.phase !== 'main' || state.devPlayed) return;
      const r = action.resource;
      if (!RESOURCES.includes(r)) return;
      const dList = meta.devHands.get(seat) || [];
      const idx = dList.findIndex((d) => d.card === 'monopoly' && d.ready);
      if (idx < 0) return;
      dList.splice(idx, 1);
      state.devPlayed = true;
      const h = meta.hands.get(seat);
      let taken = 0;
      for (const [otherSeat, oh] of meta.hands.entries()) {
        if (otherSeat !== seat && oh[r] > 0) { taken += oh[r]; oh[r] = 0; }
      }
      h[r] += taken;
      updateAllSeatsAndCheckWin(room, [{ kind: 'monopoly', seat, resource: r, taken }]);
      return;
    }

    if (action.type === 'BANK_TRADE') {
      if (state.phase !== 'main') return;
      const rates = portRatesForSeat(meta.board, verts, seat);
      const give = action.give || {};
      const take = action.take || {};
      const h = meta.hands.get(seat);
      let credits = 0;
      for (const r of RESOURCES) {
        const g = Number(give[r] || 0);
        if (g > 0) {
          if (g > h[r] || g % rates[r] !== 0) return;
          credits += g / rates[r];
        }
      }
      const wantTotal = RESOURCES.reduce((s, r) => s + Number(take[r] || 0), 0);
      if (credits <= 0 || wantTotal !== credits) return;
      if (!RESOURCES.every((r) => meta.bank[r] >= Number(take[r] || 0))) return;
      for (const r of RESOURCES) {
        const g = Number(give[r] || 0);
        const tk = Number(take[r] || 0);
        h[r] = h[r] - g + tk;
        meta.bank[r] = meta.bank[r] + g - tk;
      }
      updateAllSeatsAndCheckWin(room, [{ kind: 'bankTrade', seat }]);
      return;
    }

    if (action.type === 'OFFER_TRADE') {
      if (state.phase !== 'main') return;
      const id = meta.tradeSeq++;
      const replies = {};
      for (const s of state.seatOrder.split(',').filter((x) => x && x !== seat)) {
        // Bots decide immediately whether trade is beneficial or fair!
        if (!getHumanSeats(state).includes(s)) {
          const bh = meta.hands.get(s) || emptyHand();
          const canFulfill = RESOURCES.every((r) => bh[r] >= (action.take?.[r] || 0));
          const giveSum = handTotal(action.give || {});
          const takeSum = handTotal(action.take || {});
          replies[s] = { answer: canFulfill && giveSum >= takeSum ? 'accept' : 'decline' };
        }
      }
      state.trade = JSON.stringify({ id, from: seat, give: action.give, take: action.take, replies });
      return;
    }
    if (action.type === 'CANCEL_TRADE') { state.trade = ''; return; }
    if (action.type === 'CONFIRM_TRADE') {
      if (!state.trade) return;
      const tr = JSON.parse(state.trade);
      if (tr.from !== seat) return;
      const partner = action.with;
      const give = action.give || tr.give;
      const take = action.take || tr.take;
      const h1 = meta.hands.get(seat);
      const h2 = meta.hands.get(partner);
      if (h1 && h2 && hasRes(h1, give) && hasRes(h2, take)) {
        for (const r of RESOURCES) {
          h1[r] = h1[r] - (give[r] || 0) + (take[r] || 0);
          h2[r] = h2[r] - (take[r] || 0) + (give[r] || 0);
        }
      }
      state.trade = '';
      updateAllSeatsAndCheckWin(room, []);
      return;
    }

    if (action.type === 'END_TURN') {
      if (state.phase !== 'main') return;
      advanceMainTurn(room);
    }
  },
  onTick(room) {
    const state = room.state;
    const meta = getMeta(room);
    if (state.status !== 'playing' || state.turnSeconds <= 0) return;
    if (state.secondsLeft > 0) {
      state.secondsLeft -= 1;
      if (state.secondsLeft === 0) {
        for (const s of state.actorSeats.split(',').filter(Boolean)) {
          this.stepBotsForSeat(room, s);
        }
      }
    }
  },
  stepBotsForSeat(room, seat) {
    const state = room.state;
    const meta = getMeta(room);
    const verts = parseVertices(state);
    const eds = parseEdges(state);
    const act = (a) => this.handleAction(room, { sessionId: null, send() {} }, a, seat);

    if (state.phase === 'setup') {
      if (state.setupSettlement < 0) {
        // Score vertex spots by pip probability (6/8 > 5/9 > 4/10)
        const pip = { 2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 8: 5, 9: 4, 10: 3, 11: 2, 12: 1 };
        const legalV = TOPO.vertices.filter((v) => !settlementErr(verts, eds, seat, v.id, true));
        legalV.sort((a, b) => {
          const sa = a.tiles.reduce((acc, tid) => acc + (pip[meta.board.numbers[tid]] || 0), 0);
          const sb = b.tiles.reduce((acc, tid) => acc + (pip[meta.board.numbers[tid]] || 0), 0);
          return sb - sa;
        });
        if (legalV[0]) act({ type: 'BUILD', piece: 'settlement', at: legalV[0].id });
      } else {
        const legalE = TOPO.vertices[state.setupSettlement].edges.filter((eId) => !roadErr(verts, eds, seat, eId, state.setupSettlement));
        if (legalE.length > 0) act({ type: 'BUILD', piece: 'road', at: legalE[0] });
      }
      return;
    }

    if (state.phase === 'discard') {
      const owed = JSON.parse(state.owed || '{}');
      const need = owed[seat] || 0;
      if (need > 0) {
        const h = meta.hands.get(seat) || emptyHand();
        const cards = RESOURCES.flatMap((r) => Array(h[r]).fill(r)).slice(0, need);
        act({ type: 'DISCARD', cards });
      }
      return;
    }

    if (state.phase === 'robber') {
      const tile = TOPO.tiles.findIndex((t, i) => i !== state.robber && t.corners.some((v) => verts[v] && verts[v].seat !== seat))
        ?? (state.robber === 0 ? 1 : 0);
      act({ type: 'MOVE_ROBBER', tile: tile >= 0 ? tile : (state.robber + 1) % 19 });
      return;
    }

    if (state.phase === 'steal') {
      const list = state.victims.split(',').filter(Boolean);
      if (list[0]) act({ type: 'STEAL', from: list[0] });
      return;
    }

    if (state.phase === 'roll') {
      act({ type: 'ROLL' });
      return;
    }

    if (state.phase === 'main') {
      const h = meta.hands.get(seat);
      const owned = countOwnedPieces(verts, eds, seat);

      if (state.freeRoads > 0) {
        const legalE = TOPO.edges.findIndex((e) => !roadErr(verts, eds, seat, e.id));
        if (legalE >= 0) { act({ type: 'BUILD', piece: 'road', at: legalE }); room.scheduleBotTurnIfNeeded(); return; }
        act({ type: 'SKIP_ROADS' });
      }

      if (hasRes(h, COSTS.city) && owned.city < PIECE_LIMITS.city) {
        const vId = TOPO.vertices.findIndex((v) => !cityErr(verts, seat, v.id));
        if (vId >= 0) { act({ type: 'BUILD', piece: 'city', at: vId }); room.scheduleBotTurnIfNeeded(); return; }
      }
      if (hasRes(h, COSTS.settlement) && owned.settlement < PIECE_LIMITS.settlement) {
        const vId = TOPO.vertices.findIndex((v) => !settlementErr(verts, eds, seat, v.id, false));
        if (vId >= 0) { act({ type: 'BUILD', piece: 'settlement', at: vId }); room.scheduleBotTurnIfNeeded(); return; }
      }
      if (hasRes(h, COSTS.road) && owned.road < PIECE_LIMITS.road && Math.random() < 0.7) {
        const eId = TOPO.edges.findIndex((e) => !roadErr(verts, eds, seat, e.id));
        if (eId >= 0) { act({ type: 'BUILD', piece: 'road', at: eId }); room.scheduleBotTurnIfNeeded(); return; }
      }
      if (hasRes(h, COSTS.dev) && meta.devDeck.length > 0 && Math.random() < 0.5) {
        act({ type: 'BUILD', piece: 'dev' });
      }

      // Bank trade if holding >= 4 of one resource for needed piece
      const rates = portRatesForSeat(meta.board, verts, seat);
      for (const r of RESOURCES) {
        if (h[r] >= rates[r] + 1) {
          const need = RESOURCES.find((x) => h[x] === 0 && meta.bank[x] > 0);
          if (need) {
            act({ type: 'BANK_TRADE', give: { [r]: rates[r] }, take: { [need]: 1 } });
            break;
          }
        }
      }

      act({ type: 'END_TURN' });
    }
  },
  stepBots(room) {
    const state = room.state;
    if (state.status !== 'playing') return false;
    const humans = getHumanSeats(state);
    const botActor = state.actorSeats.split(',').find((s) => s && !humans.includes(s));
    if (!botActor) return false;
    this.stepBotsForSeat(room, botActor);
    return false;
  },
  onPlayerLeaveDuringMatch(room, _sid, player) {
    const state = room.state;
    const sObj = state.seats.get(player.seat);
    if (sObj) sObj.gone = true;
    const aliveHumans = getHumanSeats(state);
    if (aliveHumans.length === 0) {
      room.finishMatch({ winner: '', reason: 'Người chơi rời phòng' });
    }
  },
};
