// Authoritative engines + Bot AIs for Batch 3: domino, uno, tien-len, poker
import {
  DominoTileState,
  UnoCardState,
  UnoBotSeatState,
} from '../../../shared/src/schemas.js';

const roomMeta = new WeakMap();
const getMeta = (room) => {
  let m = roomMeta.get(room);
  if (!m) {
    m = {};
    roomMeta.set(room, m);
  }
  return m;
};

function clearTimers(meta) {
  if (meta.timer) {
    clearTimeout(meta.timer);
    meta.timer = null;
  }
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getActiveHumanSeats(state) {
  const arr = [];
  for (const [, p] of state.players.entries()) {
    if (p.seat && !p.left) arr.push(p.seat);
  }
  return arr.sort((a, b) => Number(a) - Number(b));
}

function getPlayerBySeat(state, seat) {
  for (const [sid, p] of state.players.entries()) {
    if (p.seat === seat) return { sid, player: p };
  }
  return null;
}

function isBotSeat(state, seat) {
  const f = getPlayerBySeat(state, seat);
  return Boolean(f && f.sid.startsWith('bot-'));
}

// ============================================================================
// 1. DOMINO
// ============================================================================
function createDominoDeck() {
  const tiles = [];
  for (let a = 0; a <= 6; a++) {
    for (let b = a; b <= 6; b++) tiles.push({ a, b });
  }
  return shuffle(tiles);
}

const sameTile = (x, y) => (x.a === y.a && x.b === y.b) || (x.a === y.b && x.b === y.a);
const tilePips = (t) => t.a + t.b;

function getChainEnds(chain) {
  if (!chain || chain.length === 0) return null;
  return { left: chain[0].a, right: chain[chain.length - 1].b };
}

function getPlayableSides(chain, mustOpen, tile) {
  if (mustOpen) return sameTile(tile, mustOpen) ? ['right'] : [];
  const ends = getChainEnds(chain);
  if (!ends) return ['right'];
  const sides = [];
  if (tile.a === ends.left || tile.b === ends.left) sides.push('left');
  if (tile.a === ends.right || tile.b === ends.right) sides.push('right');
  return sides;
}

function parseMustOpen(str) {
  if (!str) return null;
  const [a, b] = str.split(':').map(Number);
  return Number.isInteger(a) && Number.isInteger(b) ? { a, b } : null;
}

function sendDominoHand(room, client) {
  const state = room.state;
  const meta = getMeta(room);
  const p = state.players.get(client.sessionId);
  if (!p || !meta.hands) return;
  const hand = meta.hands.get(p.seat) || [];
  client.send('domino:hand', {
    game: state.game,
    revision: state.revision,
    hand,
  });
}

function broadcastDominoHands(room) {
  for (const c of room.clients) sendDominoHand(room, c);
}

function dealDominoHand(room, isFirst = false) {
  const state = room.state;
  const meta = getMeta(room);
  clearTimers(meta);

  const seats = getActiveHumanSeats(state);
  if (seats.length < 2) return;

  const deck = createDominoDeck();
  const hands = new Map();
  for (const seat of seats) {
    hands.set(seat, deck.splice(0, 7));
    const found = getPlayerBySeat(state, seat);
    if (found) {
      found.player.tileCount = 7;
      found.player.revealed.clear();
    }
  }
  meta.hands = hands;
  meta.stock = deck;
  meta.passes = 0;

  let openerSeat = seats[state.handNumber % seats.length];
  let mustOpenStr = '';
  if (isFirst) {
    // Pick highest double, or highest total pip tile across all hands
    let bestScore = -1;
    let bestTile = null;
    for (const seat of seats) {
      for (const t of hands.get(seat)) {
        const score = (t.a === t.b ? 100 : 0) + t.a + t.b;
        if (score > bestScore) {
          bestScore = score;
          openerSeat = seat;
          bestTile = t;
        }
      }
    }
    if (bestTile) mustOpenStr = `${bestTile.a}:${bestTile.b}`;
  } else if (state.handWinner && seats.includes(state.handWinner)) {
    openerSeat = state.handWinner;
  }

  state.chain.clear();
  state.handNumber += 1;
  state.openerIndex = seats.indexOf(openerSeat);
  state.currentPlayer = openerSeat;
  state.phase = 'turn';
  state.mustOpen = mustOpenStr;
  state.handWinner = '';
  state.handPoints = 0;
  state.stockCount = meta.stock.length;
  state.revision += 1;
  state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;

  broadcastDominoHands(room);
  room.scheduleBotTurnIfNeeded();
}

function finishDominoHand(room, winnerSeat, points, reason) {
  const state = room.state;
  const meta = getMeta(room);

  // Reveal all remaining hands
  for (const [, p] of state.players.entries()) {
    p.revealed.clear();
    const h = meta.hands?.get(p.seat) || [];
    for (const tile of h) {
      const dt = new DominoTileState();
      dt.a = tile.a;
      dt.b = tile.b;
      p.revealed.push(dt);
    }
  }

  state.phase = 'handOver';
  state.handWinner = winnerSeat;
  state.handPoints = points;
  state.secondsLeft = -1;
  state.revision += 1;

  const winPlayer = winnerSeat ? getPlayerBySeat(state, winnerSeat)?.player : null;
  if (winPlayer) {
    winPlayer.score += points;
  }

  if (winPlayer && winPlayer.score >= state.targetScore) {
    state.winner = winnerSeat;
    room.finishMatch({ winner: winnerSeat, reason });
    return;
  }

  meta.timer = setTimeout(() => {
    if (state.status !== 'playing') return;
    dealDominoHand(room, false);
  }, 2400);
}

function executeDominoPlay(room, seat, rawTile, side = 'right') {
  const state = room.state;
  const meta = getMeta(room);
  const hand = meta.hands?.get(seat) || [];
  const tile = hand.find((t) => sameTile(t, rawTile));
  if (!tile) return false;

  const mustOpen = parseMustOpen(state.mustOpen);
  const validSides = getPlayableSides([...state.chain], mustOpen, tile);
  if (validSides.length === 0) return false;
  const chosenSide = validSides.includes(side) ? side : validSides[0];

  const ends = getChainEnds([...state.chain]);
  let oriented = { a: tile.a, b: tile.b };
  if (ends) {
    if (chosenSide === 'left') {
      oriented = tile.b === ends.left ? { a: tile.a, b: tile.b } : { a: tile.b, b: tile.a };
    } else {
      oriented = tile.a === ends.right ? { a: tile.a, b: tile.b } : { a: tile.b, b: tile.a };
    }
  }

  const dt = new DominoTileState();
  dt.a = oriented.a;
  dt.b = oriented.b;
  if (ends && chosenSide === 'left') {
    state.chain.unshift(dt);
  } else {
    state.chain.push(dt);
  }

  const nextHand = hand.filter((t) => t !== tile);
  meta.hands.set(seat, nextHand);
  meta.passes = 0;

  const fp = getPlayerBySeat(state, seat);
  if (fp) fp.player.tileCount = nextHand.length;
  state.mustOpen = '';
  state.lastAction = `${seat}:play`;

  if (nextHand.length === 0) {
    let pts = 0;
    for (const [s, h] of meta.hands.entries()) {
      if (s !== seat) pts += h.reduce((acc, t) => acc + tilePips(t), 0);
    }
    broadcastDominoHands(room);
    finishDominoHand(room, seat, pts, `Hết quân (+${pts} điểm)`);
    return true;
  }

  const seats = getActiveHumanSeats(state);
  const idx = seats.indexOf(seat);
  state.currentPlayer = seats[(idx + 1) % seats.length];
  state.revision += 1;
  state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
  broadcastDominoHands(room);
  room.scheduleBotTurnIfNeeded();
  return true;
}

function executeDominoDraw(room, seat) {
  const state = room.state;
  const meta = getMeta(room);
  if (!meta.stock || meta.stock.length === 0) return false;
  const tile = meta.stock.pop();
  const hand = meta.hands.get(seat) || [];
  hand.push(tile);
  meta.hands.set(seat, hand);
  meta.passes = 0;
  const fp = getPlayerBySeat(state, seat);
  if (fp) fp.player.tileCount = hand.length;
  state.stockCount = meta.stock.length;
  state.revision += 1;
  state.lastAction = `${seat}:draw`;
  broadcastDominoHands(room);
  room.scheduleBotTurnIfNeeded();
  return true;
}

function executeDominoPass(room, seat) {
  const state = room.state;
  const meta = getMeta(room);
  const seats = getActiveHumanSeats(state);
  meta.passes = (meta.passes || 0) + 1;
  state.lastAction = `${seat}:pass`;

  if (meta.passes >= seats.length) {
    // Locked game: lowest pips wins sum of opponents' pips minus own pips (clamped >= 0)
    const totals = seats
      .map((s) => ({ seat: s, pips: (meta.hands.get(s) || []).reduce((acc, t) => acc + tilePips(t), 0) }))
      .sort((a, b) => a.pips - b.pips);
    const minPips = totals[0]?.pips ?? 0;
    const winners = totals.filter((t) => t.pips === minPips);
    if (winners.length === 1) {
      const wSeat = winners[0].seat;
      const pts = totals.filter((t) => t.seat !== wSeat).reduce((acc, t) => acc + t.pips, 0) - minPips;
      finishDominoHand(room, wSeat, Math.max(1, pts), 'Khóa bàn — ít nút nhất');
    } else {
      finishDominoHand(room, '', 0, 'Khóa bàn — hòa điểm');
    }
    return true;
  }

  const idx = seats.indexOf(seat);
  state.currentPlayer = seats[(idx + 1) % seats.length];
  state.revision += 1;
  state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
  room.scheduleBotTurnIfNeeded();
  return true;
}

export const dominoEngine = {
  seatPool: () => ['1', '2', '3', '4'],
  applySettings(state, rules) {
    if ([0, 15, 30, 60].includes(Number(rules.turnSeconds))) state.turnSeconds = Number(rules.turnSeconds);
    if ([50, 100, 150].includes(Number(rules.targetScore))) state.targetScore = Number(rules.targetScore);
  },
  sendPrivate: sendDominoHand,
  startMatch(room) {
    const state = room.state;
    const meta = getMeta(room);
    clearTimers(meta);
    for (const [, p] of state.players.entries()) {
      p.score = 0;
      p.tileCount = 0;
      p.revealed.clear();
      p.left = false;
    }
    state.game += 1;
    state.handNumber = 0;
    state.handWinner = '';
    state.winner = '';
    state.endReason = '';
    dealDominoHand(room, true);
  },
  handleAction(room, client, action) {
    const state = room.state;
    const meta = getMeta(room);
    if (state.status !== 'playing' || state.phase !== 'turn') {
      client.send('game:rejected', { reason: 'MATCH_NOT_PLAYING' });
      return;
    }
    const p = state.players.get(client.sessionId);
    if (!p || p.seat !== state.currentPlayer) {
      client.send('game:rejected', { reason: 'NOT_YOUR_TURN' });
      return;
    }
    const hand = meta.hands?.get(p.seat) || [];
    const mustOpen = parseMustOpen(state.mustOpen);
    const hasMove = hand.some((t) => getPlayableSides([...state.chain], mustOpen, t).length > 0);

    if (action.type === 'PLAY') {
      if (!executeDominoPlay(room, p.seat, { a: Number(action.a), b: Number(action.b) }, action.side)) {
        client.send('game:rejected', { reason: 'ILLEGAL_MOVE' });
      }
      return;
    }
    if (action.type === 'DRAW') {
      if (hasMove || !meta.stock?.length) {
        client.send('game:rejected', { reason: 'ILLEGAL_MOVE' });
        return;
      }
      executeDominoDraw(room, p.seat);
      return;
    }
    if (action.type === 'PASS') {
      if (hasMove || (meta.stock?.length || 0) > 0) {
        client.send('game:rejected', { reason: 'ILLEGAL_MOVE' });
        return;
      }
      executeDominoPass(room, p.seat);
    }
  },
  onTick(room) {
    const state = room.state;
    const meta = getMeta(room);
    if (state.status !== 'playing' || state.phase !== 'turn' || state.turnSeconds <= 0) return;
    if (state.secondsLeft > 0) {
      state.secondsLeft -= 1;
      if (state.secondsLeft === 0) {
        const seat = state.currentPlayer;
        const hand = meta.hands?.get(seat) || [];
        const mustOpen = parseMustOpen(state.mustOpen);
        const playable = hand.find((t) => getPlayableSides([...state.chain], mustOpen, t).length > 0);
        if (playable) {
          const sides = getPlayableSides([...state.chain], mustOpen, playable);
          executeDominoPlay(room, seat, playable, sides[0]);
        } else if ((meta.stock?.length || 0) > 0) {
          executeDominoDraw(room, seat);
        } else {
          executeDominoPass(room, seat);
        }
      }
    }
  },
  stepBots(room) {
    const state = room.state;
    const meta = getMeta(room);
    if (state.status !== 'playing' || state.phase !== 'turn') return false;
    if (!isBotSeat(state, state.currentPlayer)) return false;

    const seat = state.currentPlayer;
    const hand = meta.hands?.get(seat) || [];
    const mustOpen = parseMustOpen(state.mustOpen);
    const candidates = [];
    for (const t of hand) {
      for (const s of getPlayableSides([...state.chain], mustOpen, t)) {
        candidates.push({ tile: t, side: s, score: (t.a === t.b ? 30 : 0) + tilePips(t) });
      }
    }
    if (candidates.length > 0) {
      candidates.sort((a, b) => b.score - a.score);
      executeDominoPlay(room, seat, candidates[0].tile, candidates[0].side);
    } else if ((meta.stock?.length || 0) > 0) {
      executeDominoDraw(room, seat);
    } else {
      executeDominoPass(room, seat);
    }
    return false;
  },
  onPlayerLeaveDuringMatch(room) {
    const active = getActiveHumanSeats(room.state);
    if (active.length === 1) {
      room.finishMatch({ winner: active[0], reason: 'Đối thủ rời phòng' });
    } else if (active.length === 0) {
      room.finishMatch({ winner: '', reason: 'Người chơi rời phòng' });
    }
  },
};

// ============================================================================
// 2. UNO (Elementia)
// ============================================================================
const UNO_COLORS = ['red', 'blue', 'green', 'yellow'];
const UNO_BOT_NAMES = ['Bot Lửa', 'Bot Nước', 'Bot Đất', 'Bot Gió', 'Bot Sấm', 'Bot Băng'];

function buildUnoDeck() {
  const deck = [];
  let id = 0;
  for (const color of UNO_COLORS) {
    deck.push({ id: id++, color, value: '0' });
    for (const val of ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'skip', 'reverse', 'draw2']) {
      deck.push({ id: id++, color, value: val });
      deck.push({ id: id++, color, value: val });
    }
  }
  for (let i = 0; i < 4; i++) {
    deck.push({ id: id++, color: null, value: 'wild' });
    deck.push({ id: id++, color: null, value: 'wild4' });
  }
  return shuffle(deck);
}

const isWildCard = (c) => c.value === 'wild' || c.value === 'wild4';
const isActionCard = (c) => !/^\d$/.test(c.value);
const unoCardPoints = (c) =>
  isWildCard(c) ? 50 : ['skip', 'reverse', 'draw2'].includes(c.value) ? 20 : Number(c.value) || 0;

function unoPlayableCards(hand, topColor, topCard, pendingDraw, noActionFinish, drewThisTurn) {
  let pool = hand;
  if (drewThisTurn && hand.length > 0) {
    pool = [hand[hand.length - 1]];
  }
  if (noActionFinish && hand.length === 1 && isActionCard(hand[0])) return [];
  if (pendingDraw > 0) {
    return pool.filter((c) => c.value === 'wild4' || (c.value === 'draw2' && topCard.value === 'draw2'));
  }
  const hasTopColor = hand.some((c) => c.color === topColor);
  return pool.filter((c) => {
    if (c.value === 'wild4') return !hasTopColor;
    if (c.value === 'wild') return true;
    return c.color === topColor || c.value === topCard.value;
  });
}

function getUnoAllSeats(state) {
  const humanSeats = getActiveHumanSeats(state);
  const botSeats = [...state.botSeats.keys()].sort((a, b) => Number(a) - Number(b));
  return [...new Set([...humanSeats, ...botSeats])].sort((a, b) => Number(a) - Number(b));
}

function sendUnoHand(room, client) {
  const state = room.state;
  const meta = getMeta(room);
  const p = state.players.get(client.sessionId);
  if (!p || !meta.hands) return;
  client.send('uno:hand', {
    game: state.game,
    revision: state.revision,
    hand: meta.hands.get(p.seat) || [],
  });
}

function broadcastUnoHands(room) {
  for (const c of room.clients) sendUnoHand(room, c);
}

function syncUnoBotPreview(state) {
  const humanSeats = getActiveHumanSeats(state);
  const pool = ['1', '2', '3', '4', '5', '6'].filter((s) => !humanSeats.includes(s));
  state.botSeats.clear();
  for (let i = 0; i < state.bots.length && i < pool.length; i++) {
    const bs = new UnoBotSeatState();
    bs.name = state.bots[i];
    bs.cardCount = 0;
    bs.score = 0;
    state.botSeats.set(pool[i], bs);
  }
}

function updateUnoSeatCountAndScore(state, seat, hand, scoreDelta = 0) {
  const hp = getPlayerBySeat(state, seat)?.player;
  if (hp) {
    hp.cardCount = hand.length;
    if (scoreDelta) hp.score += scoreDelta;
  }
  const bs = state.botSeats.get(seat);
  if (bs) {
    bs.cardCount = hand.length;
    if (scoreDelta) bs.score += scoreDelta;
  }
}

function drawUnoFromStock(meta, state, count) {
  const drawn = [];
  for (let i = 0; i < count; i++) {
    if (meta.stock.length === 0 && meta.discard.length > 1) {
      const top = meta.discard.pop();
      meta.stock = shuffle(meta.discard);
      meta.discard = [top];
    }
    if (meta.stock.length > 0) drawn.push(meta.stock.pop());
  }
  state.stockCount = meta.stock.length;
  state.discardCount = meta.discard.length;
  return drawn;
}

function advanceUnoSeat(meta, current, steps = 1) {
  const order = meta.order;
  const idx = order.indexOf(current);
  const n = order.length;
  return order[((idx + steps * meta.dir) % n + n) % n];
}

function finishUnoRound(room, winnerSeat) {
  const state = room.state;
  const meta = getMeta(room);

  let pts = 0;
  for (const s of meta.order) {
    const h = meta.hands.get(s) || [];
    if (s !== winnerSeat) pts += h.reduce((acc, c) => acc + unoCardPoints(c), 0);
    const rev = (getPlayerBySeat(state, s)?.player || state.botSeats.get(s))?.revealed;
    if (rev) {
      rev.clear();
      for (const c of h) {
        const uc = new UnoCardState();
        uc.id = c.id;
        uc.color = c.color || '';
        uc.value = c.value;
        rev.push(uc);
      }
    }
  }

  updateUnoSeatCountAndScore(state, winnerSeat, meta.hands.get(winnerSeat) || [], pts);
  state.phase = 'roundOver';
  state.roundWinner = winnerSeat;
  state.roundPoints = pts;
  state.secondsLeft = -1;
  state.revision += 1;

  const winnerScore =
    getPlayerBySeat(state, winnerSeat)?.player?.score ??
    state.botSeats.get(winnerSeat)?.score ??
    0;

  if (state.targetScore === 0 || winnerScore >= state.targetScore) {
    state.winner = winnerSeat;
    room.finishMatch({
      winner: winnerSeat,
      reason: `Hết bài (+${pts} điểm)`,
    });
    return;
  }

  meta.timer = setTimeout(() => {
    if (state.status !== 'playing') return;
    dealUnoRound(room);
  }, 2600);
}

function dealUnoRound(room) {
  const state = room.state;
  const meta = getMeta(room);
  clearTimers(meta);

  const deck = buildUnoDeck();
  const hands = new Map();
  for (const s of meta.order) {
    const h = deck.splice(0, 7);
    hands.set(s, h);
    const target = getPlayerBySeat(state, s)?.player || state.botSeats.get(s);
    if (target) {
      target.cardCount = 7;
      target.revealed.clear();
    }
  }
  let topIdx = deck.findIndex((c) => !isWildCard(c) && !isActionCard(c));
  if (topIdx < 0) topIdx = 0;
  const [firstTop] = deck.splice(topIdx, 1);

  meta.hands = hands;
  meta.stock = deck;
  meta.discard = [firstTop];
  meta.dir = 1;

  state.round += 1;
  state.phase = 'turn';
  state.topId = firstTop.id;
  state.topColor = firstTop.color || '';
  state.topValue = firstTop.value;
  state.color = firstTop.color || 'red';
  state.direction = 1;
  state.currentPlayer = meta.order[0];
  state.drew = false;
  state.unoExposed = '';
  state.pendingDraw = 0;
  state.roundWinner = '';
  state.roundPoints = 0;
  state.playedBy = '';
  state.stockCount = meta.stock.length;
  state.discardCount = meta.discard.length;
  state.revision += 1;
  state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;

  broadcastUnoHands(room);
  room.scheduleBotTurnIfNeeded();
}

function emitUnoEvent(state, kind, seat, target = '', count = 0, color = '') {
  state.eventSeq += 1;
  state.eventKind = kind;
  state.eventSeat = seat;
  state.eventTarget = target;
  state.eventCount = count;
  state.eventColor = color;
}

function executeUnoPlay(room, seat, cardId, chosenColor = null) {
  const state = room.state;
  const meta = getMeta(room);
  const hand = meta.hands.get(seat) || [];
  const card = hand.find((c) => c.id === cardId);
  if (!card) return false;

  const topCard = { id: state.topId, color: state.topColor || null, value: state.topValue };
  const legal = unoPlayableCards(
    hand,
    state.color,
    topCard,
    state.pendingDraw,
    state.noActionFinish,
    state.drew,
  );
  if (!legal.some((c) => c.id === cardId)) return false;

  const nextHand = hand.filter((c) => c.id !== cardId);
  meta.hands.set(seat, nextHand);
  meta.discard.push(card);

  const nextColor = isWildCard(card)
    ? UNO_COLORS.includes(chosenColor)
      ? chosenColor
      : 'red'
    : card.color;

  state.topId = card.id;
  state.topColor = card.color || '';
  state.topValue = card.value;
  state.color = nextColor;
  state.playedBy = seat;
  state.drew = false;
  state.stockCount = meta.stock.length;
  state.discardCount = meta.discard.length;
  state.unoExposed = nextHand.length === 1 ? seat : '';

  updateUnoSeatCountAndScore(state, seat, nextHand);

  if (nextHand.length === 0) {
    broadcastUnoHands(room);
    finishUnoRound(room, seat);
    return true;
  }

  let step = 1;
  if (card.value === 'reverse') {
    if (meta.order.length === 2) {
      step = 2;
      const skipped = advanceUnoSeat(meta, seat, 1);
      emitUnoEvent(state, 'reverse', seat, skipped, 0, nextColor);
    } else {
      meta.dir = -meta.dir;
      state.direction = meta.dir;
      emitUnoEvent(state, 'reverse', seat, '', 0, nextColor);
    }
  } else if (card.value === 'skip') {
    step = 2;
    const skipped = advanceUnoSeat(meta, seat, 1);
    emitUnoEvent(state, 'skip', seat, skipped, 0, nextColor);
  } else if (card.value === 'draw2' || card.value === 'wild4') {
    const add = card.value === 'wild4' ? 4 : 2;
    const nxt = advanceUnoSeat(meta, seat, 1);
    if (state.stacking) {
      state.pendingDraw += add;
      emitUnoEvent(state, card.value, seat, nxt, state.pendingDraw, nextColor);
    } else {
      const targetHand = meta.hands.get(nxt) || [];
      const drawn = drawUnoFromStock(meta, state, add);
      targetHand.push(...drawn);
      meta.hands.set(nxt, targetHand);
      updateUnoSeatCountAndScore(state, nxt, targetHand);
      state.drawSeq += 1;
      state.drawSeat = nxt;
      state.drawCount = add;
      emitUnoEvent(state, card.value, seat, nxt, add, nextColor);
      step = 2;
    }
  } else if (card.value === 'wild') {
    emitUnoEvent(state, 'wild', seat, '', 0, nextColor);
  }

  state.currentPlayer = advanceUnoSeat(meta, seat, step);
  state.revision += 1;
  state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
  broadcastUnoHands(room);
  room.scheduleBotTurnIfNeeded();
  return true;
}

function executeUnoDraw(room, seat) {
  const state = room.state;
  const meta = getMeta(room);
  const hand = meta.hands.get(seat) || [];

  if (state.pendingDraw > 0) {
    const cnt = state.pendingDraw;
    const drawn = drawUnoFromStock(meta, state, cnt);
    hand.push(...drawn);
    meta.hands.set(seat, hand);
    updateUnoSeatCountAndScore(state, seat, hand);
    state.pendingDraw = 0;
    state.drew = false;
    state.drawSeq += 1;
    state.drawSeat = seat;
    state.drawCount = drawn.length;
    state.unoExposed = '';
    state.currentPlayer = advanceUnoSeat(meta, seat, 1);
    state.revision += 1;
    state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
    broadcastUnoHands(room);
    room.scheduleBotTurnIfNeeded();
    return true;
  }

  if (state.drew) return false;
  const drawn = drawUnoFromStock(meta, state, 1);
  hand.push(...drawn);
  meta.hands.set(seat, hand);
  updateUnoSeatCountAndScore(state, seat, hand);
  state.drawSeq += 1;
  state.drawSeat = seat;
  state.drawCount = drawn.length;
  state.unoExposed = '';

  const topCard = { id: state.topId, color: state.topColor || null, value: state.topValue };
  const canPlayDrawn = unoPlayableCards(
    hand,
    state.color,
    topCard,
    0,
    state.noActionFinish,
    true,
  ).length > 0;

  if (canPlayDrawn) {
    state.drew = true;
  } else {
    state.drew = false;
    state.currentPlayer = advanceUnoSeat(meta, seat, 1);
  }
  state.revision += 1;
  state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
  broadcastUnoHands(room);
  room.scheduleBotTurnIfNeeded();
  return true;
}

function executeUnoPass(room, seat) {
  const state = room.state;
  const meta = getMeta(room);
  if (!state.drew || state.pendingDraw > 0) return false;
  state.drew = false;
  state.currentPlayer = advanceUnoSeat(meta, seat, 1);
  state.revision += 1;
  state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
  broadcastUnoHands(room);
  room.scheduleBotTurnIfNeeded();
  return true;
}

export const unoEngine = {
  hasNativeBots: true,
  seatPool: () => ['1', '2', '3', '4', '5', '6'],
  applySettings(state, rules) {
    if ([0, 15, 30, 60].includes(Number(rules.turnSeconds))) state.turnSeconds = Number(rules.turnSeconds);
    if ([0, 200, 500].includes(Number(rules.targetScore))) state.targetScore = Number(rules.targetScore);
    if (typeof rules.stacking === 'boolean') state.stacking = rules.stacking;
    if (typeof rules.noActionFinish === 'boolean') state.noActionFinish = rules.noActionFinish;
  },
  extraMessages: {
    'uno:select': (room, client, payload) => {
      const p = room.state.players.get(client.sessionId);
      if (!p) return;
      room.broadcast('uno:select', { seat: p.seat, index: Number(payload?.index ?? -1) });
    },
  },
  onPlayerJoin(room) {
    if (room.state.status === 'waiting') syncUnoBotPreview(room.state);
  },
  sendPrivate: sendUnoHand,
  startMatch(room) {
    const state = room.state;
    const meta = getMeta(room);
    clearTimers(meta);

    if (state.players.size === 1 && state.bots.length === 0) {
      state.bots.push(UNO_BOT_NAMES[0]);
    }
    syncUnoBotPreview(state);

    for (const [, p] of state.players.entries()) {
      p.score = 0;
      p.cardCount = 0;
      p.revealed.clear();
      p.left = false;
    }
    for (const bs of state.botSeats.values()) {
      bs.score = 0;
      bs.cardCount = 0;
      bs.revealed.clear();
    }

    meta.order = getUnoAllSeats(state);
    state.game += 1;
    state.round = 0;
    state.winner = '';
    state.endReason = '';
    state.drawSeq = 0;
    state.unoSeq = 0;
    state.eventSeq = 0;
    dealUnoRound(room);
  },
  handleAction(room, client, action) {
    const state = room.state;
    if (action.type === 'ADD_BOT') {
      if (state.players.size + state.bots.length >= 6) {
        client.send('game:rejected', { reason: 'TABLE_FULL' });
        return;
      }
      const nextName = UNO_BOT_NAMES.find((n) => !state.bots.includes(n)) || `Bot ${state.bots.length + 1}`;
      state.bots.push(nextName);
      syncUnoBotPreview(state);
      return;
    }
    if (action.type === 'REMOVE_BOT') {
      const idx = typeof action.index === 'number' ? action.index : state.bots.length - 1;
      if (idx < 0 || idx >= state.bots.length) {
        client.send('game:rejected', { reason: 'NO_BOT' });
        return;
      }
      state.bots.splice(idx, 1);
      syncUnoBotPreview(state);
      return;
    }
    if (state.status !== 'playing') {
      client.send('game:rejected', { reason: 'MATCH_NOT_PLAYING' });
      return;
    }
    const p = state.players.get(client.sessionId);
    if (!p) return;

    if (action.type === 'CALL_UNO') {
      state.unoSeq += 1;
      state.unoSeat = p.seat;
      if (state.unoExposed === p.seat) state.unoExposed = '';
      return;
    }
    if (action.type === 'CATCH') {
      const meta = getMeta(room);
      const target = action.seat || state.unoExposed;
      if (!target || target !== state.unoExposed || target === p.seat) return;
      const th = meta.hands?.get(target) || [];
      const drawn = drawUnoFromStock(meta, state, 2);
      th.push(...drawn);
      meta.hands.set(target, th);
      updateUnoSeatCountAndScore(state, target, th);
      state.unoExposed = '';
      state.drawSeq += 1;
      state.drawSeat = target;
      state.drawCount = drawn.length;
      state.revision += 1;
      broadcastUnoHands(room);
      return;
    }

    if (state.phase !== 'turn' || p.seat !== state.currentPlayer) {
      client.send('game:rejected', { reason: 'NOT_YOUR_TURN' });
      return;
    }
    if (action.type === 'PLAY') {
      if (!executeUnoPlay(room, p.seat, action.id, action.color)) {
        client.send('game:rejected', { reason: 'ILLEGAL_MOVE' });
      }
    } else if (action.type === 'DRAW') {
      if (!executeUnoDraw(room, p.seat)) client.send('game:rejected', { reason: 'ILLEGAL_MOVE' });
    } else if (action.type === 'PASS') {
      if (!executeUnoPass(room, p.seat)) client.send('game:rejected', { reason: 'ILLEGAL_MOVE' });
    }
  },
  onTick(room) {
    const state = room.state;
    const meta = getMeta(room);
    if (state.status !== 'playing' || state.phase !== 'turn' || state.turnSeconds <= 0) return;
    if (state.secondsLeft > 0) {
      state.secondsLeft -= 1;
      if (state.secondsLeft === 0) {
        const seat = state.currentPlayer;
        if (state.drew) {
          executeUnoPass(room, seat);
        } else {
          executeUnoDraw(room, seat);
        }
      }
    }
  },
  stepBots(room) {
    const state = room.state;
    const meta = getMeta(room);
    if (state.status !== 'playing' || state.phase !== 'turn') return false;
    const seat = state.currentPlayer;
    if (!state.botSeats.has(seat) && !isBotSeat(state, seat)) return false;

    const hand = meta.hands?.get(seat) || [];
    const topCard = { id: state.topId, color: state.topColor || null, value: state.topValue };
    const playable = unoPlayableCards(
      hand,
      state.color,
      topCard,
      state.pendingDraw,
      state.noActionFinish,
      state.drew,
    );

    if (playable.length > 0) {
      playable.sort((a, b) => unoCardPoints(b) - unoCardPoints(a));
      const pick = playable[0];
      // Pick dominant color in remaining hand
      const counts = { red: 0, blue: 0, green: 0, yellow: 0 };
      for (const c of hand) if (c.color && counts[c.color] !== undefined) counts[c.color] += 1;
      const bestColor = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'red';
      if (hand.length === 2) {
        state.unoSeq += 1;
        state.unoSeat = seat;
      }
      executeUnoPlay(room, seat, pick.id, bestColor);
      if (state.status === 'playing' && (meta.hands.get(seat)?.length || 0) === 1) {
        state.unoExposed = '';
      }
    } else if (state.drew) {
      executeUnoPass(room, seat);
    } else {
      executeUnoDraw(room, seat);
    }
    return false;
  },
  onPlayerLeaveDuringMatch(room, _sid, player) {
    const state = room.state;
    const meta = getMeta(room);
    meta.order = meta.order.filter((s) => s !== player.seat);
    const remainingHumans = getActiveHumanSeats(state);
    if (remainingHumans.length === 0 || meta.order.length <= 1) {
      const winner = meta.order[0] || '';
      room.finishMatch({ winner, reason: 'Đối thủ rời phòng' });
    } else if (state.currentPlayer === player.seat) {
      state.currentPlayer = meta.order[0];
      room.scheduleBotTurnIfNeeded();
    }
  },
};

// ============================================================================
// 3. TIEN LEN MIEN NAM
// ============================================================================
const tlRank = (c) => Math.floor(c / 4);
const tlSuit = (c) => c % 4;
const tlIsRed2 = (c) => tlSuit(c) >= 2;

function evaluateTienLenCombo(cards) {
  const s = [...cards].sort((a, b) => a - b);
  const n = s.length;
  if (!n || new Set(s).size !== n || !s.every((c) => Number.isInteger(c) && c >= 0 && c < 52)) {
    return null;
  }
  const ranks = s.map(tlRank);
  const top = s[n - 1];
  if (ranks.every((r) => r === ranks[0])) {
    const kind = ['single', 'pair', 'triple', 'quad'][n - 1];
    return kind ? { kind, size: n, top } : null;
  }
  if (ranks.includes(12)) return null;
  if (n >= 3 && ranks.every((r, idx) => r === ranks[0] + idx)) {
    return { kind: 'straight', size: n, top };
  }
  if (n >= 6 && n % 2 === 0 && ranks.every((r, idx) => r === ranks[0] + Math.floor(idx / 2))) {
    return { kind: 'pairRun', size: n, top };
  }
  return null;
}

const tlIsPigCombo = (combo) => (combo.kind === 'single' || combo.kind === 'pair') && tlRank(combo.top) === 12;
const tlIsBomb = (combo) => combo.kind === 'quad' || combo.kind === 'pairRun';

function tlBeats(challenger, target) {
  if (challenger.kind === target.kind && challenger.size === target.size) {
    return challenger.top > target.top;
  }
  const tSingle2 = target.kind === 'single' && tlRank(target.top) === 12;
  const tPair2 = target.kind === 'pair' && tlRank(target.top) === 12;
  const tThreePairRun = target.kind === 'pairRun' && target.size === 6;

  if (challenger.kind === 'quad') return tSingle2 || tPair2 || tThreePairRun;
  if (challenger.kind === 'pairRun') {
    if (challenger.size === 6) return tSingle2;
    return tSingle2 || tPair2 || target.kind === 'quad' || (target.kind === 'pairRun' && target.size < challenger.size);
  }
  return false;
}

const tlIsChop = (c, t) => tlIsBomb(c) && (tlIsPigCombo(t) || tlIsBomb(t));
const tlOutOfTurnChop = (c, t) => c.kind === 'pairRun' && c.size >= 8 && tlBeats(c, t) && tlIsChop(c, t);

function tlChopStake(playedCards, tableCombo) {
  if (tlIsPigCombo(tableCombo)) {
    return playedCards.reduce((sum, c) => sum + (tlIsRed2(c) ? 2 : 1), 0);
  }
  if (tableCombo.kind === 'quad') return 4;
  if (tableCombo.kind === 'pairRun') return tableCombo.size === 6 ? 3 : 4;
  return 0;
}

function detectTienLenInstantWin(hand) {
  const ranks = new Set(hand.map(tlRank));
  // Sanh rong (3..A)
  let allSeq = true;
  for (let r = 0; r <= 11; r++) {
    if (!ranks.has(r)) { allSeq = false; break; }
  }
  if (allSeq) return 'sanh-rong';
  // Tu quy heo
  if ([48, 49, 50, 51].every((c) => hand.includes(c))) return 'tu-quy-heo';
  // Counts per rank
  const cnt = Array(13).fill(0);
  for (const c of hand) cnt[tlRank(c)] += 1;
  // 5 doi thong
  let run = 0;
  for (let r = 0; r < 12; r++) {
    run = cnt[r] >= 2 ? run + 1 : 0;
    if (run >= 5) return 'nam-doi-thong';
  }
  // 6 doi
  const pairs = cnt.reduce((a, b) => a + Math.floor(b / 2), 0);
  if (pairs >= 6) return 'sau-doi';
  return '';
}

function sendTienLenHand(room, client) {
  const state = room.state;
  const meta = getMeta(room);
  const p = state.players.get(client.sessionId);
  if (!p || !meta.hands) return;
  client.send('tien-len:hand', {
    game: state.game,
    revision: state.revision,
    hand: meta.hands.get(p.seat) || [],
  });
}

function broadcastTienLenHands(room) {
  for (const c of room.clients) sendTienLenHand(room, c);
}

function finishTienLenMatch(room, winnerSeat, instantType = '') {
  const state = room.state;
  const meta = getMeta(room);
  clearTimers(meta);

  const seats = getActiveHumanSeats(state);
  const losers = seats
    .filter((s) => s !== winnerSeat)
    .sort((a, b) => (meta.hands.get(a)?.length || 0) - (meta.hands.get(b)?.length || 0));
  const ranked = [winnerSeat, ...losers];

  let winPts = 0;
  ranked.forEach((s, idx) => {
    const f = getPlayerBySeat(state, s);
    if (!f) return;
    const h = meta.hands.get(s) || [];
    f.player.place = idx + 1;
    f.player.shown.clear();
    for (const c of h) f.player.shown.push(c);
    if (s !== winnerSeat) {
      const isCong = h.length === 13 && !instantType;
      const pen = isCong ? -26 : -h.length;
      f.player.cong = isCong;
      f.player.points = pen;
      f.player.total += pen;
      winPts += -pen;
    }
  });
  const wf = getPlayerBySeat(state, winnerSeat);
  if (wf) {
    wf.player.points = winPts;
    wf.player.total += winPts;
  }

  state.instantWin = instantType;
  state.currentPlayer = '';
  state.winner = winnerSeat;
  state.revision += 1;
  state.secondsLeft = -1;
  broadcastTienLenHands(room);
  room.finishMatch({
    winner: winnerSeat,
    reason: instantType ? `Tới trắng (${instantType})` : 'Hết bài về Nhất',
  });
}

function executeTienLenPlay(room, seat, cards, isOutOfTurnChop = false) {
  const state = room.state;
  const meta = getMeta(room);
  const hand = meta.hands.get(seat) || [];
  if (!cards.every((c) => hand.includes(c))) return false;
  const combo = evaluateTienLenCombo(cards);
  if (!combo) return false;

  const openCard = state.openCard >= 0 ? state.openCard : null;
  if (openCard !== null && !cards.includes(openCard)) return false;

  const tableCards = [...state.table];
  const tableCombo = tableCards.length ? evaluateTienLenCombo(tableCards) : null;

  if (tableCombo) {
    if (isOutOfTurnChop) {
      if (seat === state.tableSeat || !tlOutOfTurnChop(combo, tableCombo)) return false;
    } else if (!tlBeats(combo, tableCombo)) {
      return false;
    }
  }

  const nextHand = hand.filter((c) => !cards.includes(c)).sort((a, b) => a - b);
  meta.hands.set(seat, nextHand);
  const fp = getPlayerBySeat(state, seat);
  if (fp) {
    fp.player.cardCount = nextHand.length;
    fp.player.passed = false;
  }

  if (tableCombo && tlIsChop(combo, tableCombo)) {
    const stake = tlChopStake(tableCards, tableCombo);
    state.chopSeq += 1;
    state.chopSeat = seat;
    state.chopTarget = state.tableSeat;
    state.chopStake = stake;
  }

  state.openCard = -1;
  state.table.clear();
  state.played.clear();
  for (const c of [...cards].sort((a, b) => a - b)) {
    state.table.push(c);
    state.played.push(c);
  }
  state.tableSeat = seat;
  state.playSeat = seat;
  state.playSeq += 1;

  if (nextHand.length === 0) {
    finishTienLenMatch(room, seat);
    return true;
  }

  // Next non-passed player after seat
  const seats = getActiveHumanSeats(state);
  const eligible = seats.filter((s) => s === seat || !(getPlayerBySeat(state, s)?.player?.passed));
  if (isOutOfTurnChop) {
    // Re-open pass state for everyone except previous passed or reset round participants
    for (const s of seats) {
      const sp = getPlayerBySeat(state, s)?.player;
      if (sp) sp.passed = false;
    }
  }
  const activePool = seats.filter((s) => !(getPlayerBySeat(state, s)?.player?.passed));
  const idx = activePool.indexOf(seat);
  state.currentPlayer = activePool[(idx + 1) % activePool.length] || seat;
  state.revision += 1;
  state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
  broadcastTienLenHands(room);
  room.scheduleBotTurnIfNeeded();
  return true;
}

function executeTienLenPass(room, seat) {
  const state = room.state;
  if (state.table.length === 0) return false;
  const fp = getPlayerBySeat(state, seat);
  if (fp) fp.player.passed = true;
  state.passSeq += 1;
  state.passSeat = seat;

  const seats = getActiveHumanSeats(state);
  const remaining = seats.filter((s) => !(getPlayerBySeat(state, s)?.player?.passed));
  if (remaining.length <= 1) {
    const roundWinner = state.tableSeat || remaining[0] || seats[0];
    for (const s of seats) {
      const sp = getPlayerBySeat(state, s)?.player;
      if (sp) sp.passed = false;
    }
    state.table.clear();
    state.tableSeat = '';
    state.roundSeq += 1;
    state.currentPlayer = roundWinner;
  } else {
    const idx = seats.indexOf(seat);
    let nxt = seats[(idx + 1) % seats.length];
    for (let k = 1; k <= seats.length; k++) {
      const cand = seats[(idx + k) % seats.length];
      if (!(getPlayerBySeat(state, cand)?.player?.passed)) {
        nxt = cand;
        break;
      }
    }
    state.currentPlayer = nxt;
  }

  state.revision += 1;
  state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
  room.scheduleBotTurnIfNeeded();
  return true;
}

function findTienLenBotMove(hand, tableCombo, openCard) {
  const candidates = [];
  const sorted = [...hand].sort((a, b) => a - b);

  // Singles
  for (const c of sorted) candidates.push([c]);
  // Group by rank for pairs, triples, quads
  const byRank = new Map();
  for (const c of sorted) {
    const r = tlRank(c);
    if (!byRank.has(r)) byRank.set(r, []);
    byRank.get(r).push(c);
  }
  for (const grp of byRank.values()) {
    if (grp.length >= 2) candidates.push(grp.slice(0, 2));
    if (grp.length >= 3) candidates.push(grp.slice(0, 3));
    if (grp.length === 4) candidates.push([...grp]);
  }
  // Straights len 3..min(12, sorted.length)
  for (let startR = 0; startR <= 9; startR++) {
    let seq = [];
    for (let r = startR; r <= 11; r++) {
      const g = byRank.get(r);
      if (!g) break;
      seq.push(g[0]);
      if (seq.length >= 3) candidates.push([...seq]);
    }
  }
  // 3/4 đôi thông
  for (let startR = 0; startR <= 9; startR++) {
    let pr = [];
    for (let r = startR; r <= 11; r++) {
      const g = byRank.get(r);
      if (!g || g.length < 2) break;
      pr.push(g[0], g[1]);
      if (pr.length >= 6) candidates.push([...pr]);
    }
  }

  const valid = candidates.filter((cards) => {
    if (openCard !== null && !cards.includes(openCard)) return false;
    const combo = evaluateTienLenCombo(cards);
    if (!combo) return false;
    return !tableCombo || tlBeats(combo, tableCombo);
  });

  if (valid.length === 0) return null;
  if (!tableCombo) {
    // Lead longest straight/pair/single prioritizing low ranks (save 2s!)
    valid.sort((a, b) => {
      const ca = evaluateTienLenCombo(a);
      const cb = evaluateTienLenCombo(b);
      const aHas2 = a.some((c) => tlRank(c) === 12) ? 1 : 0;
      const bHas2 = b.some((c) => tlRank(c) === 12) ? 1 : 0;
      if (aHas2 !== bHas2) return aHas2 - bHas2;
      if (b.length !== a.length) return b.length - a.length;
      return ca.top - cb.top;
    });
    return valid[0];
  }
  valid.sort((a, b) => evaluateTienLenCombo(a).top - evaluateTienLenCombo(b).top);
  return valid[0];
}

export const tienLenEngine = {
  seatPool: () => ['1', '2', '3', '4'],
  applySettings(state, rules) {
    if ([0, 15, 20, 30].includes(Number(rules.turnSeconds))) state.turnSeconds = Number(rules.turnSeconds);
  },
  sendPrivate: sendTienLenHand,
  startMatch(room) {
    const state = room.state;
    const meta = getMeta(room);
    clearTimers(meta);

    const seats = getActiveHumanSeats(state);
    const deck = shuffle(Array.from({ length: 52 }, (_, i) => i));
    const hands = new Map();

    for (const s of seats) {
      const h = deck.splice(0, 13).sort((a, b) => a - b);
      hands.set(s, h);
      const fp = getPlayerBySeat(state, s)?.player;
      if (fp) {
        fp.cardCount = h.length;
        fp.passed = false;
        fp.place = 0;
        fp.cong = false;
        fp.points = 0;
        fp.shown.clear();
        fp.left = false;
      }
    }

    meta.hands = hands;
    state.game += 1;
    state.departed.clear();
    state.table.clear();
    state.played.clear();
    state.tableSeat = '';
    state.playSeat = '';
    state.passSeat = '';
    state.chopSeat = '';
    state.chopTarget = '';
    state.instantWin = '';
    state.winner = '';
    state.endReason = '';
    state.playSeq = 0;
    state.passSeq = 0;
    state.chopSeq = 0;
    state.roundSeq = 1;
    state.arranging = true;
    state.currentPlayer = '';

    // Determine starter: holder of lowest card across dealt hands if game 1 or previous winner missing
    let starter = seats[0];
    let lowest = 999;
    for (const s of seats) {
      const firstCard = hands.get(s)[0];
      if (firstCard < lowest) {
        lowest = firstCard;
        starter = s;
      }
    }
    state.openCard = state.game === 1 ? lowest : -1;
    state.revision += 1;

    broadcastTienLenHands(room);

    // Check instant win after brief dealing/arranging window
    meta.timer = setTimeout(() => {
      if (state.status !== 'playing') return;
      state.arranging = false;
      for (const s of seats) {
        const iw = detectTienLenInstantWin(hands.get(s) || []);
        if (iw) {
          finishTienLenMatch(room, s, iw);
          return;
        }
      }
      state.currentPlayer = starter;
      state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
      state.revision += 1;
      room.scheduleBotTurnIfNeeded();
    }, 1100);
  },
  handleAction(room, client, action) {
    const state = room.state;
    const meta = getMeta(room);
    if (state.status !== 'playing' || !state.currentPlayer) {
      client.send('game:rejected', { reason: 'MATCH_NOT_PLAYING' });
      return;
    }
    const p = state.players.get(client.sessionId);
    if (!p) return;

    if (action.type === 'PLAY' && Array.isArray(action.cards)) {
      const cards = action.cards.map(Number);
      const hand = meta.hands?.get(p.seat) || [];
      if (!cards.every((c) => hand.includes(c))) {
        client.send('game:rejected', { reason: 'INVALID_CARDS' });
        return;
      }
      const combo = evaluateTienLenCombo(cards);
      if (!combo) {
        client.send('game:rejected', { reason: 'NOT_A_COMBO' });
        return;
      }
      if (state.openCard >= 0 && !cards.includes(state.openCard)) {
        client.send('game:rejected', { reason: 'MUST_OPEN_WITH' });
        return;
      }
      const isOutOfTurn = p.seat !== state.currentPlayer;
      if (isOutOfTurn) {
        const tCombo = state.table.length ? evaluateTienLenCombo([...state.table]) : null;
        if (!tCombo || p.seat === state.tableSeat || !tlOutOfTurnChop(combo, tCombo)) {
          client.send('game:rejected', { reason: 'NOT_YOUR_TURN' });
          return;
        }
      }
      if (!executeTienLenPlay(room, p.seat, cards, isOutOfTurn)) {
        client.send('game:rejected', { reason: 'CANNOT_BEAT' });
      }
      return;
    }

    if (action.type === 'PASS') {
      if (p.seat !== state.currentPlayer) {
        client.send('game:rejected', { reason: 'NOT_YOUR_TURN' });
        return;
      }
      if (state.table.length === 0) {
        client.send('game:rejected', { reason: 'CANNOT_PASS' });
        return;
      }
      executeTienLenPass(room, p.seat);
    }
  },
  onTick(room) {
    const state = room.state;
    const meta = getMeta(room);
    if (state.status !== 'playing' || !state.currentPlayer || state.turnSeconds <= 0) return;
    if (state.secondsLeft > 0) {
      state.secondsLeft -= 1;
      if (state.secondsLeft === 0) {
        if (state.table.length > 0) {
          executeTienLenPass(room, state.currentPlayer);
        } else {
          const hand = meta.hands?.get(state.currentPlayer) || [];
          const openCard = state.openCard >= 0 ? state.openCard : null;
          const card = openCard !== null && hand.includes(openCard) ? openCard : hand[0];
          if (card !== undefined) executeTienLenPlay(room, state.currentPlayer, [card], false);
        }
      }
    }
  },
  stepBots(room) {
    const state = room.state;
    const meta = getMeta(room);
    if (state.status !== 'playing' || !state.currentPlayer) return false;
    if (!isBotSeat(state, state.currentPlayer)) return false;

    const seat = state.currentPlayer;
    const hand = meta.hands?.get(seat) || [];
    const tCombo = state.table.length ? evaluateTienLenCombo([...state.table]) : null;
    const openCard = state.openCard >= 0 ? state.openCard : null;
    const move = findTienLenBotMove(hand, tCombo, openCard);

    if (move) {
      executeTienLenPlay(room, seat, move, false);
    } else if (state.table.length > 0) {
      executeTienLenPass(room, seat);
    }
    return false;
  },
  onPlayerLeaveDuringMatch(room) {
    const active = getActiveHumanSeats(room.state);
    if (active.length === 1) {
      finishTienLenMatch(room, active[0]);
    } else if (active.length === 0) {
      room.finishMatch({ winner: '', reason: 'Người chơi rời phòng' });
    }
  },
};

// ============================================================================
// 4. POKER (Texas Hold'em No-Limit)
// ============================================================================
const POKER_SUITS = ['C', 'D', 'H', 'S'];
const POKER_RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
const POKER_RANK_VAL = { 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, J: 11, Q: 12, K: 13, A: 14 };
const POKER_BLIND_BASES = [20, 30, 40, 60, 80, 100, 150, 200, 300, 400, 600, 800, 1000, 1500, 2000, 3000, 4000, 6000, 8000, 10000];
const HAND_NAMES_VI = {
  high: 'Mậu thầu',
  pair: 'Đôi',
  twoPair: 'Thú',
  trips: 'Sám cô',
  straight: 'Sảnh',
  flush: 'Thùng',
  fullHouse: 'Cù lũ',
  quads: 'Tứ quý',
  straightFlush: 'Thùng phá sảnh',
};
const HAND_CATS = ['high', 'pair', 'twoPair', 'trips', 'straight', 'flush', 'fullHouse', 'quads', 'straightFlush'];

const pRank = (c) => POKER_RANK_VAL[c.slice(1)] || 0;
const pSuit = (c) => c[0];
const fmtRank = (v) => ({ 11: 'J', 12: 'Q', 13: 'K', 14: 'A', 1: 'A' }[v] || String(v));

function cmpScores(a, b) {
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const d = (a[i] || 0) - (b[i] || 0);
    if (d !== 0) return d > 0 ? 1 : -1;
  }
  return 0;
}

function eval5Poker(cards) {
  const s = [...cards].sort((a, b) => pRank(b) - pRank(a));
  const ranks = s.map(pRank);
  const isFlush = s.every((c) => pSuit(c) === pSuit(s[0]));
  const uniq = [...new Set(ranks)];
  let straightTop = 0;
  if (uniq.length === 5) {
    if (ranks[0] - ranks[4] === 4) straightTop = ranks[0];
    else if (ranks[0] === 14 && ranks[1] === 5) straightTop = 5;
  }
  const byR = new Map();
  for (const c of s) {
    const r = pRank(c);
    if (!byR.has(r)) byR.set(r, []);
    byR.get(r).push(c);
  }
  const groups = [...byR.entries()].sort((a, b) => b[1].length - a[1].length || b[0] - a[0]);
  const pattern = groups.map((g) => g[1].length).join('');
  const gCards = groups.flatMap((g) => g[1]);
  const gRanks = groups.map((g) => g[0]);
  const wheelCards = straightTop === 5 ? [...s.slice(1), s[0]] : s;

  const mk = (cat, tie, best) => ({ category: cat, score: [HAND_CATS.indexOf(cat), ...tie], cards: best });
  if (straightTop && isFlush) return mk('straightFlush', [straightTop], wheelCards);
  if (pattern === '41') return mk('quads', gRanks, gCards);
  if (pattern === '32') return mk('fullHouse', gRanks, gCards);
  if (isFlush) return mk('flush', ranks, s);
  if (straightTop) return mk('straight', [straightTop], wheelCards);
  if (pattern === '311') return mk('trips', gRanks, gCards);
  if (pattern === '221') return mk('twoPair', gRanks, gCards);
  if (pattern === '2111') return mk('pair', gRanks, gCards);
  return mk('high', ranks, s);
}

function evalBestPokerHand(cards) {
  let best = null;
  const n = cards.length;
  for (let a = 0; a < n; a++) {
    for (let b = a + 1; b < n; b++) {
      for (let c = b + 1; c < n; c++) {
        for (let d = c + 1; d < n; d++) {
          for (let e = d + 1; e < n; e++) {
            const ev = eval5Poker([cards[a], cards[b], cards[c], cards[d], cards[e]]);
            if (!best || cmpScores(ev.score, best.score) > 0) best = ev;
          }
        }
      }
    }
  }
  return best;
}

function formatPokerHandName(ev) {
  const [, t = 0, n = 0] = ev.score;
  const name = HAND_NAMES_VI[ev.category];
  if (ev.category === 'twoPair') return `${name} ${fmtRank(t)}-${fmtRank(n)}`;
  if (ev.category === 'straight') return `${name} tới ${fmtRank(t)}`;
  if (ev.category === 'straightFlush') return t === 14 ? 'Thùng phá sảnh lớn' : `${name} tới ${fmtRank(t)}`;
  return `${name} ${fmtRank(t)}`;
}

function pokerBlindsForLevel(level, startingChips) {
  const base = POKER_BLIND_BASES[Math.min(level, POKER_BLIND_BASES.length - 1)];
  const big = Math.max(2, Math.round((base * startingChips) / 1000));
  return { small: Math.max(1, Math.floor(big / 2)), big };
}

function sendPokerHand(room, client) {
  const state = room.state;
  const meta = getMeta(room);
  const p = state.players.get(client.sessionId);
  if (!p || !meta.hole) return;
  client.send('poker:hand', {
    game: state.game,
    hand: state.handNumber,
    cards: meta.hole.get(p.seat) || [],
  });
}

function broadcastPokerHands(room) {
  for (const c of room.clients) sendPokerHand(room, c);
}

function collectBetsIntoPot(state) {
  for (const [, p] of state.players.entries()) {
    if (p.bet > 0) {
      state.pot += p.bet;
      p.bet = 0;
    }
  }
  state.currentBet = 0;
  state.minRaiseTo = state.bigBlind;
  state.collectSeq += 1;
}

function nextActivePokerSeat(seats, afterSeat, pred) {
  const idx = seats.indexOf(afterSeat);
  for (let i = 1; i <= seats.length; i++) {
    const s = seats[(Math.max(-1, idx) + i) % seats.length];
    if (pred(s)) return s;
  }
  return '';
}

function resolvePokerHand(room, foldWinnerSeat = '') {
  const state = room.state;
  const meta = getMeta(room);
  clearTimers(meta);

  collectBetsIntoPot(state);
  const board = [...state.board];
  const alive = meta.handOrder.filter((s) => {
    const p = getPlayerBySeat(state, s)?.player;
    return p && p.inHand && !p.folded;
  });

  if (foldWinnerSeat || alive.length === 1) {
    const winSeat = foldWinnerSeat || alive[0];
    const winPlayer = getPlayerBySeat(state, winSeat)?.player;
    if (winPlayer) {
      winPlayer.chips += state.pot;
      winPlayer.won = state.pot;
    }
    state.foldWin = true;
    state.phase = 'showdown';
    state.winner = winSeat;
  } else {
    // Evaluate & settle side pots by total committed chips this hand
    while (state.board.length < 5 && meta.deck.length > 0) {
      state.board.push(meta.deck.pop());
    }
    const fullBoard = [...state.board];
    const evals = new Map();
    for (const s of alive) {
      const hole = meta.hole.get(s) || [];
      const ev = evalBestPokerHand([...hole, ...fullBoard]);
      evals.set(s, ev);
      const p = getPlayerBySeat(state, s)?.player;
      if (p) {
        p.shown.clear();
        for (const c of hole) p.shown.push(c);
        p.handName = formatPokerHandName(ev);
        p.best.clear();
        for (const c of ev.cards) p.best.push(c);
      }
    }

    // Build side pots from meta.committed (Map<seat, totalCommitted>)
    const contributors = [...meta.committed.entries()].filter(([, amt]) => amt > 0);
    const levels = [...new Set(contributors.map(([, amt]) => amt))].sort((a, b) => a - b);
    let prev = 0;
    const winsBySeat = new Map();
    for (const lvl of levels) {
      const slice = lvl - prev;
      prev = lvl;
      let potSlice = 0;
      for (const [, amt] of contributors) {
        if (amt >= lvl) potSlice += slice;
      }
      const eligible = alive.filter((s) => (meta.committed.get(s) || 0) >= lvl);
      if (!eligible.length || potSlice <= 0) continue;
      let bestScore = evals.get(eligible[0]).score;
      let winners = [eligible[0]];
      for (let i = 1; i < eligible.length; i++) {
        const sc = evals.get(eligible[i]).score;
        const cmp = cmpScores(sc, bestScore);
        if (cmp > 0) {
          bestScore = sc;
          winners = [eligible[i]];
        } else if (cmp === 0) {
          winners.push(eligible[i]);
        }
      }
      const share = Math.floor(potSlice / winners.length);
      let rem = potSlice - share * winners.length;
      for (const w of winners) {
        const extra = rem > 0 ? (rem--, 1) : 0;
        winsBySeat.set(w, (winsBySeat.get(w) || 0) + share + extra);
      }
    }
    let topWin = 0;
    let mainWinner = alive[0];
    for (const [s, won] of winsBySeat.entries()) {
      const p = getPlayerBySeat(state, s)?.player;
      if (p) {
        p.chips += won;
        p.won = won;
      }
      if (won > topWin) {
        topWin = won;
        mainWinner = s;
      }
    }
    state.foldWin = false;
    state.phase = 'showdown';
    state.winner = mainWinner;
  }

  state.turnSeat = '';
  state.resultSeq += 1;
  state.revision += 1;
  state.secondsLeft = -1;

  // Eliminate 0-chip players
  const activeCountBefore = meta.activeSeats.length;
  const eliminatedNow = [];
  for (const s of meta.activeSeats) {
    const p = getPlayerBySeat(state, s)?.player;
    if (p && p.chips <= 0 && !p.out) {
      p.out = true;
      eliminatedNow.push(s);
    }
  }
  eliminatedNow.forEach((s, i) => {
    const p = getPlayerBySeat(state, s)?.player;
    if (p) p.place = activeCountBefore - i;
  });

  const survivors = getActiveHumanSeats(state).filter((s) => {
    const p = getPlayerBySeat(state, s)?.player;
    return p && !p.out && p.chips > 0;
  });

  meta.timer = setTimeout(() => {
    if (state.status !== 'playing') return;
    if (survivors.length <= 1) {
      const champ = survivors[0] || '';
      const cp = champ ? getPlayerBySeat(state, champ)?.player : null;
      if (cp) cp.place = 1;
      state.winner = champ;
      room.finishMatch({ winner: champ, reason: 'Thắng toàn bộ chip' });
      return;
    }
    dealPokerHand(room);
  }, 3000);
}

function advancePokerBettingOrStreet(room, actedSeat) {
  const state = room.state;
  const meta = getMeta(room);

  const nonFolded = meta.handOrder.filter((s) => {
    const p = getPlayerBySeat(state, s)?.player;
    return p && p.inHand && !p.folded;
  });
  if (nonFolded.length <= 1) {
    resolvePokerHand(room, nonFolded[0] || '');
    return;
  }

  const canAct = nonFolded.filter((s) => {
    const p = getPlayerBySeat(state, s)?.player;
    return p && !p.allIn && p.chips > 0;
  });

  const needAction = canAct.filter((s) => {
    const p = getPlayerBySeat(state, s)?.player;
    return !meta.actedThisStreet.has(s) || (p && p.bet < state.currentBet);
  });

  if (needAction.length > 0 && !(canAct.length === 1 && !meta.actedThisStreet.has(canAct[0]) && (getPlayerBySeat(state, canAct[0])?.player?.bet ?? 0) >= state.currentBet)) {
    const nxt = nextActivePokerSeat(meta.handOrder, actedSeat, (s) => needAction.includes(s));
    state.turnSeat = nxt;
    state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
    state.revision += 1;
    room.scheduleBotTurnIfNeeded();
    return;
  }

  // Betting round complete!
  collectBetsIntoPot(state);
  meta.actedThisStreet.clear();

  if (state.street === 'river' || canAct.length <= 1) {
    // Run out remaining community cards smoothly & showdown
    while (state.board.length < 5 && meta.deck.length > 0) {
      state.board.push(meta.deck.pop());
    }
    state.street = 'showdown';
    resolvePokerHand(room);
    return;
  }

  if (state.street === 'preflop') {
    state.street = 'flop';
    state.board.push(meta.deck.pop(), meta.deck.pop(), meta.deck.pop());
  } else if (state.street === 'flop') {
    state.street = 'turn';
    state.board.push(meta.deck.pop());
  } else if (state.street === 'turn') {
    state.street = 'river';
    state.board.push(meta.deck.pop());
  }

  const firstPostflop = nextActivePokerSeat(meta.handOrder, state.button, (s) => canAct.includes(s));
  state.turnSeat = firstPostflop;
  state.minRaiseTo = state.bigBlind;
  state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
  state.revision += 1;
  room.scheduleBotTurnIfNeeded();
}

function dealPokerHand(room) {
  const state = room.state;
  const meta = getMeta(room);
  clearTimers(meta);

  const active = getActiveHumanSeats(state).filter((s) => {
    const p = getPlayerBySeat(state, s)?.player;
    return p && !p.out && p.chips > 0;
  });
  if (active.length < 2) {
    room.finishMatch({ winner: active[0] || '', reason: 'Đủ chip chiến thắng' });
    return;
  }

  state.handNumber += 1;
  state.handsToLevel -= 1;
  if (state.handsToLevel <= 0) {
    state.level += 1;
    state.handsToLevel = state.blindHands || 8;
  }
  const { small, big } = pokerBlindsForLevel(state.level, state.startingChips);
  state.smallBlind = small;
  state.bigBlind = big;

  const btnIdx = state.button && active.includes(state.button)
    ? (active.indexOf(state.button) + 1) % active.length
    : 0;
  const button = active[btnIdx];
  const sbSeat = active.length === 2 ? button : active[(btnIdx + 1) % active.length];
  const bbSeat = active.length === 2 ? active[(btnIdx + 1) % active.length] : active[(btnIdx + 2) % active.length];

  const deck = shuffle(POKER_SUITS.flatMap((s) => POKER_RANKS.map((r) => `${s}${r}`)));
  const hole = new Map();
  const committed = new Map();

  for (const s of active) {
    const p = getPlayerBySeat(state, s)?.player;
    hole.set(s, [deck.pop(), deck.pop()]);
    committed.set(s, 0);
    if (p) {
      p.bet = 0;
      p.inHand = true;
      p.folded = false;
      p.allIn = false;
      p.move = '';
      p.shown.clear();
      p.handName = '';
      p.best.clear();
      p.won = 0;
    }
  }

  meta.activeSeats = active;
  meta.handOrder = active;
  meta.deck = deck;
  meta.hole = hole;
  meta.committed = committed;
  meta.actedThisStreet = new Set();

  const postBlind = (seat, amt, label) => {
    const p = getPlayerBySeat(state, seat)?.player;
    if (!p) return;
    const paid = Math.min(p.chips, amt);
    p.chips -= paid;
    p.bet = paid;
    if (p.chips === 0) p.allIn = true;
    p.move = label;
    committed.set(seat, (committed.get(seat) || 0) + paid);
  };

  postBlind(sbSeat, small, 'sb');
  postBlind(bbSeat, big, 'bb');

  state.board.clear();
  state.pot = 0;
  state.button = button;
  state.sbSeat = sbSeat;
  state.bbSeat = bbSeat;
  state.street = 'preflop';
  state.phase = 'betting';
  state.currentBet = big;
  state.minRaiseTo = big * 2;
  state.foldWin = false;
  state.winner = '';
  state.moveSeat = '';
  state.moveKind = '';
  state.moveAmount = 0;

  const preflopOrderFrom = bbSeat;
  const firstTurn = nextActivePokerSeat(active, preflopOrderFrom, (s) => {
    const p = getPlayerBySeat(state, s)?.player;
    return p && !p.allIn && p.chips > 0;
  });
  state.turnSeat = firstTurn || active[0];
  state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
  state.revision += 1;

  broadcastPokerHands(room);
  if (!firstTurn) {
    resolvePokerHand(room);
  } else {
    room.scheduleBotTurnIfNeeded();
  }
}

function executePokerAction(room, seat, type, raiseTo = 0) {
  const state = room.state;
  const meta = getMeta(room);
  const p = getPlayerBySeat(state, seat)?.player;
  if (!p) return false;

  const toCall = Math.max(0, state.currentBet - p.bet);

  if (type === 'FOLD') {
    p.folded = true;
    p.move = 'fold';
    state.moveKind = 'fold';
    state.moveAmount = 0;
  } else if (type === 'CHECK') {
    if (toCall > 0) return 'CANNOT_CHECK';
    p.move = 'check';
    state.moveKind = 'check';
    state.moveAmount = 0;
  } else if (type === 'CALL') {
    if (toCall <= 0) return 'NOTHING_TO_CALL';
    const paid = Math.min(p.chips, toCall);
    p.chips -= paid;
    p.bet += paid;
    if (p.chips === 0) p.allIn = true;
    p.move = p.allIn ? 'allIn' : 'call';
    meta.committed.set(seat, (meta.committed.get(seat) || 0) + paid);
    state.moveKind = p.move;
    state.moveAmount = p.bet;
  } else if (type === 'RAISE') {
    const maxTo = p.bet + p.chips;
    const minTo = Math.min(maxTo, Math.max(state.minRaiseTo, state.currentBet + state.bigBlind));
    const target = Number(raiseTo);
    if (!Number.isFinite(target) || target < minTo || target > maxTo) return 'INVALID_RAISE';
    const diff = target - p.bet;
    p.chips -= diff;
    p.bet = target;
    if (p.chips === 0) p.allIn = true;
    const prevBet = state.currentBet;
    if (target > prevBet) {
      const raiseDelta = target - prevBet;
      state.currentBet = target;
      state.minRaiseTo = target + Math.max(state.bigBlind, raiseDelta);
      // Re-open action for players who already acted
      meta.actedThisStreet.clear();
    }
    p.move = p.allIn ? 'allIn' : prevBet === 0 ? 'bet' : 'raise';
    meta.committed.set(seat, (meta.committed.get(seat) || 0) + diff);
    state.moveKind = p.move;
    state.moveAmount = target;
  } else {
    return 'INVALID';
  }

  meta.actedThisStreet.add(seat);
  state.moveSeq += 1;
  state.moveSeat = seat;
  advancePokerBettingOrStreet(room, seat);
  return 'OK';
}

export const pokerEngine = {
  seatPool: () => ['1', '2', '3', '4', '5', '6'],
  applySettings(state, rules) {
    if ([1000, 2000, 5000].includes(Number(rules.startingChips))) state.startingChips = Number(rules.startingChips);
    if ([5, 8, 12].includes(Number(rules.blindHands))) state.blindHands = Number(rules.blindHands);
    if ([15, 20, 30, 45].includes(Number(rules.turnSeconds))) state.turnSeconds = Number(rules.turnSeconds);
  },
  sendPrivate: sendPokerHand,
  startMatch(room) {
    const state = room.state;
    const meta = getMeta(room);
    clearTimers(meta);
    for (const [, p] of state.players.entries()) {
      p.chips = state.startingChips || 1000;
      p.bet = 0;
      p.inHand = false;
      p.folded = false;
      p.allIn = false;
      p.out = false;
      p.place = 0;
      p.move = '';
      p.shown.clear();
      p.handName = '';
      p.best.clear();
      p.won = 0;
      p.left = false;
    }
    state.game += 1;
    state.handNumber = 0;
    state.level = 0;
    state.handsToLevel = state.blindHands || 8;
    state.button = '';
    state.moveSeq = 0;
    state.collectSeq = 0;
    state.resultSeq = 0;
    state.winner = '';
    state.endReason = '';
    dealPokerHand(room);
  },
  handleAction(room, client, action) {
    const state = room.state;
    if (state.status !== 'playing' || state.phase !== 'betting') {
      client.send('game:rejected', { reason: 'MATCH_NOT_PLAYING' });
      return;
    }
    const p = state.players.get(client.sessionId);
    if (!p || p.seat !== state.turnSeat) {
      client.send('game:rejected', { reason: 'NOT_YOUR_TURN' });
      return;
    }
    const res = executePokerAction(room, p.seat, action.type, action.to);
    if (res !== 'OK') {
      client.send('game:rejected', { reason: res });
    }
  },
  onTick(room) {
    const state = room.state;
    if (state.status !== 'playing' || state.phase !== 'betting' || state.turnSeconds <= 0) return;
    if (state.secondsLeft > 0) {
      state.secondsLeft -= 1;
      if (state.secondsLeft === 0) {
        const seat = state.turnSeat;
        const p = getPlayerBySeat(state, seat)?.player;
        const toCall = p ? Math.max(0, state.currentBet - p.bet) : 0;
        executePokerAction(room, seat, toCall === 0 ? 'CHECK' : 'FOLD');
      }
    }
  },
  stepBots(room) {
    const state = room.state;
    const meta = getMeta(room);
    if (state.status !== 'playing' || state.phase !== 'betting') return false;
    if (!isBotSeat(state, state.turnSeat)) return false;

    const seat = state.turnSeat;
    const p = getPlayerBySeat(state, seat)?.player;
    if (!p) return false;

    const hole = meta.hole?.get(seat) || [];
    const board = [...state.board];
    let strength = 0.35;
    if (board.length === 0 && hole.length === 2) {
      const r1 = pRank(hole[0]), r2 = pRank(hole[1]);
      if (r1 === r2) strength = 0.65 + r1 / 40;
      else if (Math.max(r1, r2) >= 12) strength = 0.55;
      else if (pSuit(hole[0]) === pSuit(hole[1])) strength = 0.45;
    } else if (hole.length + board.length >= 5) {
      const ev = evalBestPokerHand([...hole, ...board]);
      strength = Math.min(0.98, 0.32 + ev.score[0] * 0.12);
    }

    const toCall = Math.max(0, state.currentBet - p.bet);
    const maxTo = p.bet + p.chips;
    const canRaise = state.minRaiseTo <= maxTo;

    if (toCall === 0) {
      if (canRaise && strength > 0.62 && Math.random() < 0.65) {
        const amt = Math.min(maxTo, Math.max(state.minRaiseTo, state.bigBlind * 2));
        executePokerAction(room, seat, 'RAISE', amt);
      } else {
        executePokerAction(room, seat, 'CHECK');
      }
    } else {
      const callRatio = toCall / Math.max(1, state.pot + toCall);
      if (strength >= callRatio + 0.12 || toCall <= state.bigBlind) {
        if (canRaise && strength > 0.78 && Math.random() < 0.4) {
          const amt = Math.min(maxTo, state.minRaiseTo);
          executePokerAction(room, seat, 'RAISE', amt);
        } else {
          executePokerAction(room, seat, 'CALL');
        }
      } else {
        executePokerAction(room, seat, 'FOLD');
      }
    }
    return false;
  },
  onPlayerLeaveDuringMatch(room, _sid, player) {
    player.folded = true;
    player.out = true;
    const active = getActiveHumanSeats(room.state).filter((s) => {
      const fp = getPlayerBySeat(room.state, s)?.player;
      return fp && !fp.out && fp.chips > 0;
    });
    if (active.length <= 1) {
      room.finishMatch({ winner: active[0] || '', reason: 'Đối thủ rời bàn' });
    } else if (room.state.turnSeat === player.seat) {
      advancePokerBettingOrStreet(room, player.seat);
    }
  },
};
