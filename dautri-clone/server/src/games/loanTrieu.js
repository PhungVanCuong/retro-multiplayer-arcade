import { LoanTrieuCardState, LoanTrieuSeatState } from '../../../shared/src/schemas.js';

const CARD_DEFS = {
  'hac-toi': { name: 'Dâng sớ hặc tội', type: 'action', count: 24 },
  'bien-minh': { name: 'Biện minh', type: 'action', count: 12 },
  'ban-thuong': { name: 'Được ban thưởng', type: 'action', count: 6 },
  'dai-xa': { name: 'Đại xá thiên hạ', type: 'action', count: 1 },
  'ca-trieu': { name: 'Cả triều hặc tội', type: 'action', count: 1 },
  'loi-don': { name: 'Lời đồn trong cung', type: 'action', count: 2 },
  'doi-chat': { name: 'Đối chất trước triều', type: 'action', count: 3 },
  'mua-chuoc': { name: 'Mua chuộc', type: 'action', count: 4 },
  'vach-mat': { name: 'Vạch mặt', type: 'action', count: 4 },
  'chia-loc': { name: 'Chia lộc', type: 'action', count: 2 },
  'bong-loc': { name: 'Bổng lộc', type: 'action', count: 4 },
  'mon-khach': { name: 'Môn khách', type: 'faction', count: 3, reach: 2 },
  'mat-tham': { name: 'Mật thám', type: 'faction', count: 2, reach: 3 },
  'ngu-su-dai': { name: 'Ngự sử đài', type: 'faction', count: 1, reach: 4 },
  'be-dang': { name: 'Bè đảng Tể tướng', type: 'faction', count: 1, reach: 5 },
  'thuong-phuong': { name: 'Thượng phương bảo kiếm', type: 'faction', count: 2, reach: 1 },
  'kim-bai': { name: 'Kim bài miễn tử', type: 'gear', count: 2 },
  'cao-benh': { name: 'Cáo bệnh lui về', type: 'gear', count: 2 },
  'tai-mat': { name: 'Tai mắt khắp nơi', type: 'gear', count: 1 },
  'cam-tuc': { name: 'Cấm túc', type: 'trap', count: 3 },
  'thu-nac-danh': { name: 'Thư nặc danh', type: 'trap', count: 1 },
};

const CHAR_FAVOUR = {
  'thai-hau': 3,
  'quy-phi': 4,
  'dai-tuong': 4,
  'ngu-su': 4,
  'thai-y': 3,
  'thai-giam': 4,
  'tham-hoa': 3,
};

const ROLES_BY_COUNT = {
  4: ['hoang-de', 'trung-than', 'phan-than', 'phan-than'],
  5: ['hoang-de', 'trung-than', 'phan-than', 'phan-than', 'gian-than'],
  6: ['hoang-de', 'trung-than', 'phan-than', 'phan-than', 'phan-than', 'gian-than'],
  7: ['hoang-de', 'trung-than', 'trung-than', 'phan-than', 'phan-than', 'phan-than', 'gian-than'],
};

const ROLE_TEAM = {
  'hoang-de': 'trieu-dinh',
  'trung-than': 'trieu-dinh',
  'phan-than': 'phan-than',
  'gian-than': 'gian-than',
};

const CROWNS = ['ho-gia', 'ngu-gia', 'minh-giam'];
const SUITS = ['co', 'ro', 'chuon', 'bich'];
const ALL_SEATS = ['1', '2', '3', '4', '5', '6', '7'];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildDeck() {
  const deck = [];
  let id = 1;
  for (const [kind, def] of Object.entries(CARD_DEFS)) {
    for (let i = 0; i < def.count; i++) {
      deck.push({
        id: id++,
        kind,
        suit: SUITS[(id + i) % 4],
        rank: ((id * 3 + i) % 13) + 1,
      });
    }
  }
  return shuffle(deck);
}

function toCardSchema(c) {
  const s = new LoanTrieuCardState();
  s.id = c.id;
  s.kind = c.kind;
  s.suit = c.suit;
  s.rank = c.rank;
  return s;
}

function cloneCard(c) {
  return { id: c.id, kind: c.kind, suit: c.suit, rank: c.rank };
}

function getRt(room) {
  if (!room._lt) {
    room._lt = {
      deck: [],
      discard: [],
      hands: new Map(),
      roles: new Map(),
      gear: new Map(),
      peek: new Map(),
      heard: new Map(),
      insight: new Map(),
      pending: null,
      cont: null,
      events: [],
    };
  }
  return room._lt;
}

function seatRow(room, seat) {
  return [...room.state.table].find((s) => s.seat === seat);
}

function aliveSeats(room) {
  return [...room.state.table].filter((s) => s.alive).map((s) => s.seat);
}

function syncGear(room, rt, seat) {
  const row = seatRow(room, seat);
  if (!row) return;
  row.gear.clear();
  for (const g of rt.gear.get(seat) ?? []) row.gear.push(toCardSchema(g));
}

function syncHandCount(room, rt, seat) {
  const row = seatRow(room, seat);
  if (row) row.cards = (rt.hands.get(seat) ?? []).length;
}

function drawCards(room, rt, seat, count) {
  const out = [];
  const hand = rt.hands.get(seat);
  if (!hand) return out;
  for (let i = 0; i < count; i++) {
    if (rt.deck.length === 0) {
      if (rt.discard.length === 0) break;
      rt.deck = shuffle(rt.discard);
      rt.discard = [];
    }
    const card = rt.deck.shift();
    hand.push(card);
    out.push(card);
  }
  syncHandCount(room, rt, seat);
  room.state.deckCount = rt.deck.length;
  return out;
}

function flipCheckCard(room, rt) {
  if (rt.deck.length === 0) {
    if (rt.discard.length > 0) {
      rt.deck = shuffle(rt.discard);
      rt.discard = [];
    }
  }
  const c = rt.deck.shift();
  if (c) rt.discard.push(c);
  room.state.deckCount = rt.deck.length;
  if (c) room.state.discardTop = JSON.stringify(c);
  return c || { id: 0, kind: 'bong-loc', suit: 'bich', rank: 2 };
}

function discardCard(room, rt, seat, card) {
  rt.discard.push(card);
  room.state.discardTop = JSON.stringify(card);
  syncHandCount(room, rt, seat);
  syncGear(room, rt, seat);
}

function reachOf(room, rt, seat) {
  const row = seatRow(room, seat);
  const gear = rt.gear.get(seat) ?? [];
  const fac = gear.find((g) => CARD_DEFS[g.kind]?.type === 'faction');
  return (fac ? CARD_DEFS[fac.kind].reach : 1) + (row?.character === 'dai-tuong' ? 1 : 0);
}

function distBetween(room, rt, fromSeat, toSeat) {
  const order = aliveSeats(room);
  const a = order.indexOf(fromSeat);
  const b = order.indexOf(toSeat);
  if (a < 0 || b < 0 || a === b) return 0;
  const diff = Math.abs(a - b);
  const raw = Math.min(diff, order.length - diff);
  const targetHasCaoBenh = (rt.gear.get(toSeat) ?? []).some((g) => g.kind === 'cao-benh') ? 1 : 0;
  const srcHasTaiMat = (rt.gear.get(fromSeat) ?? []).some((g) => g.kind === 'tai-mat') ? 1 : 0;
  return Math.max(1, raw + targetHasCaoBenh - srcHasTaiMat);
}

function nextAliveSeat(room, fromSeat) {
  const all = [...room.state.table].map((s) => s.seat);
  const idx = all.indexOf(fromSeat);
  for (let i = 1; i <= all.length; i++) {
    const s = all[(idx + i) % all.length];
    if (seatRow(room, s)?.alive) return s;
  }
  return fromSeat;
}

function sendPrivateToAll(room, rt) {
  for (const [sid, p] of room.state.players.entries()) {
    if (sid.startsWith('bot-')) continue;
    const client = room.clients.find((c) => c.sessionId === sid);
    if (!client) continue;
    const seat = p.seat;
    client.send('loan-trieu:private', {
      game: room.state.game,
      revision: room.state.revision,
      role: rt.roles.get(seat) ?? null,
      hand: (rt.hands.get(seat) ?? []).map(cloneCard),
      peek: rt.peek.get(seat) ?? null,
      heard: rt.heard.get(seat) ?? null,
      insight: rt.insight.get(seat) ?? null,
      received: null,
      lost: null,
    });
  }
}

function commitStep(room, rt) {
  room.state.stepSeq = (room.state.stepSeq || 0) + 1;
  room.state.stepEvents = JSON.stringify(rt.events);
  room.state.revision = (room.state.revision || 0) + 1;
  rt.events = [];
  sendPrivateToAll(room, rt);
}

function checkWin(room, rt) {
  const alive = [...room.state.table].filter((s) => s.alive);
  const emp = [...room.state.table].find((s) => rt.roles.get(s.seat) === 'hoang-de');
  if (emp && !emp.alive) {
    let team = 'phan-than';
    if (alive.length === 1 && rt.roles.get(alive[0].seat) === 'gian-than') {
      team = 'gian-than';
    }
    endLoanTrieu(room, rt, team);
    return true;
  }
  const hostiles = alive.filter((s) => {
    const r = rt.roles.get(s.seat);
    return r === 'phan-than' || r === 'gian-than';
  });
  if (hostiles.length === 0) {
    endLoanTrieu(room, rt, 'trieu-dinh');
    return true;
  }
  return false;
}

function endLoanTrieu(room, rt, winnerTeam) {
  room.state.winnerTeam = winnerTeam;
  room.state.phase = 'over';
  room.state.waiting.clear();
  for (const row of room.state.table) {
    row.role = rt.roles.get(row.seat) ?? '';
  }
  rt.events.push({ kind: 'over', team: winnerTeam });
  commitStep(room, rt);

  const winners = [...room.state.table]
    .filter((s) => ROLE_TEAM[rt.roles.get(s.seat)] === winnerTeam)
    .map((s) => s.seat);
  const firstHumanWinner = winners.find((s) => !seatRow(room, s)?.bot) || winners[0] || '';
  room.state.secondsLeft = -1;
  room.finishMatch({ winner: firstHumanWinner, reason: `team:${winnerTeam}` });
}

function applyDamage(room, rt, victimSeat, sourceSeat, amount, cont) {
  const row = seatRow(room, victimSeat);
  if (!row || !row.alive) return cont();
  row.favour -= amount;
  rt.events.push({ kind: 'hit', seat: victimSeat, amount });

  // Quy Phi draws on damage
  if (row.character === 'quy-phi' && row.favour > 0) {
    const chk = flipCheckCard(room, rt);
    const good = chk.suit === 'co' || chk.suit === 'ro';
    rt.events.push({ kind: 'check', cause: 'quy-phi', seat: victimSeat, card: chk, good });
    if (good) {
      drawCards(room, rt, victimSeat, 1);
      rt.events.push({ kind: 'draw', seat: victimSeat, count: 1 });
    }
  }

  if (row.favour > 0) return cont();

  // Enter save phase
  const need = 1 - row.favour;
  const order = aliveSeats(room);
  const startIdx = Math.max(0, order.indexOf(victimSeat));
  const waitOrder = [];
  for (let i = 0; i < order.length; i++) waitOrder.push(order[(startIdx + i) % order.length]);

  room.state.phase = 'save';
  room.state.saveNeed = need;
  room.state.waiting.clear();
  for (const s of waitOrder) room.state.waiting.push(s);
  rt.pending = { kind: 'save', victim: victimSeat, killer: sourceSeat };
  rt.cont = cont;
  room.state.secondsLeft = Math.min(20, room.state.turnSeconds || 45);
}

function resolveDeath(room, rt, victimSeat, killerSeat, cont) {
  const row = seatRow(room, victimSeat);
  if (!row) return cont();
  row.alive = false;
  const role = rt.roles.get(victimSeat);
  row.role = role;

  const h = rt.hands.get(victimSeat) ?? [];
  for (const c of h) rt.discard.push(c);
  rt.hands.set(victimSeat, []);
  row.cards = 0;

  const g = rt.gear.get(victimSeat) ?? [];
  for (const c of g) rt.discard.push(c);
  rt.gear.set(victimSeat, []);
  row.gear.clear();

  if (rt.discard.length > 0) room.state.discardTop = JSON.stringify(rt.discard[rt.discard.length - 1]);
  rt.events.push({ kind: 'out', seat: victimSeat, role });

  if (checkWin(room, rt)) return;

  if (killerSeat && killerSeat !== victimSeat) {
    const kRow = seatRow(room, killerSeat);
    if (kRow && kRow.alive) {
      if (role === 'phan-than') {
        drawCards(room, rt, killerSeat, 3);
        rt.events.push({ kind: 'reward', seat: killerSeat, count: 3 });
      } else if (role === 'trung-than' && rt.roles.get(killerSeat) === 'hoang-de') {
        const kh = rt.hands.get(killerSeat) ?? [];
        for (const c of kh) rt.discard.push(c);
        rt.hands.set(killerSeat, []);
        kRow.cards = 0;
        const kg = rt.gear.get(killerSeat) ?? [];
        for (const c of kg) rt.discard.push(c);
        rt.gear.set(killerSeat, []);
        kRow.gear.clear();
        rt.events.push({ kind: 'penalty', seat: killerSeat });
      }
    }
  }

  // Duel rule: 2 players left heal? Not needed unless both healthy; cont handles rest
  cont();
}

function beginTurn(room, rt, seat) {
  if (room.state.status !== 'playing') return;
  const row = seatRow(room, seat);
  if (!row || !row.alive) {
    const next = nextAliveSeat(room, seat);
    return beginTurn(room, rt, next);
  }
  room.state.turnSeat = seat;
  room.state.turnCount = (room.state.turnCount || 0) + 1;
  room.state.hacToiUsed = 0;
  room.state.skillUsed = false;
  room.state.escortFor = '';
  room.state.escortUsed = false;
  room.state.pendingKind = '';
  room.state.pendingFrom = '';
  room.state.checkCause = '';
  rt.events.push({ kind: 'turn', seat });

  processStartTraps(room, rt, seat);
}

function processStartTraps(room, rt, seat) {
  const gear = rt.gear.get(seat) ?? [];
  const trap = gear.find((g) => g.kind === 'thu-nac-danh') || gear.find((g) => g.kind === 'cam-tuc');
  if (trap) {
    room.state.phase = 'check';
    room.state.checkCause = trap.kind;
    room.state.waiting.clear();
    room.state.waiting.push(seat);
    room.state.secondsLeft = Math.min(20, room.state.turnSeconds || 45);
    return;
  }

  // Draw phase
  const row = seatRow(room, seat);
  if (rt.roles.get(seat) === 'hoang-de' && room.state.crown === 'ngu-gia') {
    const drawn = drawCards(room, rt, seat, 3);
    if (drawn.length === 3) {
      rt.peek.set(seat, drawn.map(cloneCard));
      room.state.phase = 'keep';
      room.state.waiting.clear();
      room.state.waiting.push(seat);
      rt.events.push({ kind: 'offer', seat, count: 3 });
      room.state.secondsLeft = room.state.turnSeconds || 45;
      return;
    }
  }
  const drawn = drawCards(room, rt, seat, 2);
  rt.events.push({ kind: 'draw', seat, count: drawn.length });
  room.state.phase = 'turn';
  room.state.waiting.clear();
  room.state.secondsLeft = room.state.turnSeconds || 45;
}

function resumePendingStep(room, rt) {
  if (room.state.status !== 'playing') return;
  const p = rt.pending;
  if (!p) {
    room.state.phase = 'turn';
    room.state.pendingKind = '';
    room.state.pendingFrom = '';
    room.state.waiting.clear();
    room.state.secondsLeft = room.state.turnSeconds || 45;
    return;
  }

  if (p.kind === 'aoe') {
    if (p.queue.length === 0) {
      rt.pending = null;
      room.state.phase = 'turn';
      room.state.pendingKind = '';
      room.state.pendingFrom = '';
      room.state.waiting.clear();
      room.state.secondsLeft = room.state.turnSeconds || 45;
      return;
    }
    const target = p.queue[0];
    room.state.phase = 'respond';
    room.state.pendingKind = p.cardKind;
    room.state.pendingFrom = p.from;
    room.state.waiting.clear();
    room.state.waiting.push(target);
    room.state.secondsLeft = Math.min(20, room.state.turnSeconds || 45);
    return;
  }

  if (p.kind === 'doi-chat') {
    const responder = p.turn;
    room.state.phase = 'respond';
    room.state.pendingKind = 'doi-chat';
    room.state.pendingFrom = p.other;
    room.state.waiting.clear();
    room.state.waiting.push(responder);
    room.state.secondsLeft = Math.min(20, room.state.turnSeconds || 45);
    return;
  }

  if (p.kind === 'chia-loc') {
    if (p.queue.length === 0 || room.state.store.length === 0) {
      while (room.state.store.length > 0) {
        rt.discard.push(cloneCard(room.state.store.pop()));
      }
      rt.pending = null;
      room.state.phase = 'turn';
      room.state.waiting.clear();
      room.state.secondsLeft = room.state.turnSeconds || 45;
      return;
    }
    room.state.phase = 'pick';
    room.state.waiting.clear();
    room.state.waiting.push(p.queue[0]);
    room.state.secondsLeft = Math.min(20, room.state.turnSeconds || 45);
    return;
  }

  rt.pending = null;
  room.state.phase = 'turn';
  room.state.pendingKind = '';
  room.state.pendingFrom = '';
  room.state.waiting.clear();
  room.state.secondsLeft = room.state.turnSeconds || 45;
}

function resolveHacToiRespond(room, rt, attacker, target) {
  const row = seatRow(room, target);
  if (!row || !row.alive) return resumePendingStep(room, rt);
  const gear = rt.gear.get(target) ?? [];
  if (gear.some((g) => g.kind === 'kim-bai')) {
    room.state.phase = 'check';
    room.state.checkCause = 'kim-bai';
    room.state.pendingKind = 'hac-toi';
    room.state.pendingFrom = attacker;
    room.state.waiting.clear();
    room.state.waiting.push(target);
    rt.pending = { kind: 'hac-toi', from: attacker, target, afterKimBai: true };
    room.state.secondsLeft = Math.min(20, room.state.turnSeconds || 45);
    return;
  }
  room.state.phase = 'respond';
  room.state.pendingKind = 'hac-toi';
  room.state.pendingFrom = attacker;
  room.state.escortFor = '';
  room.state.waiting.clear();
  room.state.waiting.push(target);
  rt.pending = { kind: 'hac-toi', from: attacker, target };
  room.state.secondsLeft = Math.min(20, room.state.turnSeconds || 45);
}

export const loanTrieuEngine = {
  seatPool: () => ALL_SEATS,
  hasNativeBots: true,
  needsContinuousBotPoll: true,

  applySettings(state, settings) {
    if (typeof settings?.turnSeconds === 'number' && [30, 45, 60].includes(settings.turnSeconds)) {
      state.turnSeconds = settings.turnSeconds;
    }
    if (settings?.mode === 'simple' || settings?.mode === 'full') {
      state.mode = settings.mode;
    }
  },

  sendPrivate(room, client) {
    const rt = getRt(room);
    sendPrivateToAll(room, rt);
  },

  startMatch(room) {
    const rt = getRt(room);
    rt.deck = buildDeck();
    rt.discard = [];
    rt.hands.clear();
    rt.roles.clear();
    rt.gear.clear();
    rt.peek.clear();
    rt.heard.clear();
    rt.insight.clear();
    rt.pending = null;
    rt.cont = null;
    rt.events = [];

    room.state.table.clear();
    room.state.store.clear();
    room.state.waiting.clear();

    const humans = [...room.state.players.values()];
    const bots = [...room.state.bots];
    while (humans.length + bots.length < 4) {
      const id = `bot-${bots.length + 1}`;
      bots.push(id);
      room.state.bots.push(id);
    }

    const total = Math.min(7, humans.length + bots.length);
    const roles = shuffle(ROLES_BY_COUNT[Math.max(4, total)]);
    const chars = room.state.mode === 'simple' ? [] : shuffle(Object.keys(CHAR_FAVOUR));
    const seats = [];

    humans.forEach((p) => seats.push({ seat: p.seat, name: p.name, bot: false }));
    let bIdx = 0;
    while (seats.length < total && bIdx < bots.length) {
      const seat = ALL_SEATS.find((s) => !seats.some((x) => x.seat === s));
      if (!seat) break;
      seats.push({ seat, name: `Thần tử ${bIdx + 1}`, bot: true });
      bIdx++;
    }
    seats.sort((a, b) => Number(a.seat) - Number(b.seat));

    const crown = room.state.mode === 'full' ? CROWNS[Math.floor(Math.random() * CROWNS.length)] : '';
    room.state.crown = crown;
    room.state.mirrorUsed = false;
    room.state.winnerTeam = '';
    room.state.discardTop = '';
    room.state.turnCount = 0;
    room.state.game = (room.state.game || 0) + 1;

    let empSeat = seats[0].seat;
    seats.forEach((entry, i) => {
      const role = roles[i];
      const char = chars[i] || '';
      const fav = (char ? CHAR_FAVOUR[char] : 4) + (role === 'hoang-de' ? 1 : 0);
      if (role === 'hoang-de') empSeat = entry.seat;
      rt.roles.set(entry.seat, role);
      rt.hands.set(entry.seat, []);
      rt.gear.set(entry.seat, []);

      const row = new LoanTrieuSeatState();
      row.seat = entry.seat;
      row.name = entry.name;
      row.bot = entry.bot;
      row.role = role === 'hoang-de' ? 'hoang-de' : '';
      row.character = char;
      row.favour = fav;
      row.maxFavour = fav;
      row.cards = 0;
      row.alive = true;
      row.left = false;
      room.state.table.push(row);
    });

    rt.events.push({ kind: 'roles' });
    if (crown) rt.events.push({ kind: 'crown', skill: crown });
    for (const s of seats) drawCards(room, rt, s.seat, 4);
    rt.events.push({ kind: 'deal' });

    beginTurn(room, rt, empSeat);
    commitStep(room, rt);
  },

  onPlayerLeaveDuringMatch(room, _sid, player) {
    const row = seatRow(room, player.seat);
    const rt = getRt(room);
    if (row) {
      row.left = true;
      row.bot = true;
    }
    const humansLeft = [...room.state.table].filter((s) => !s.bot && !s.left && s.alive).length;
    if (humansLeft === 0) {
      room.finishMatch({ winner: '', reason: 'abandoned' });
      return true;
    }
    return false;
  },

  handleAction(room, client, action, forcedSeat = null) {
    if (action?.type === 'ADD_BOT') {
      if (room.state.status === 'waiting' && room.state.players.size + room.state.bots.length < 7) {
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
    if (action?.type === 'REQUEST_PRIVATE') return this.sendPrivate(room, client);
    if (room.state.status !== 'playing') return;

    const seat = forcedSeat || room.findPlayer(client?.sessionId)?.seat;
    if (!seat) return;
    const rt = getRt(room);
    const row = seatRow(room, seat);
    if (!row || !row.alive) return;

    const hand = rt.hands.get(seat) ?? [];

    if (action.type === 'CHECK') {
      if (room.state.phase !== 'check' || room.state.waiting[0] !== seat) return room.reject(client, 'NOT_WAITING');
      const cause = room.state.checkCause;
      const chk = flipCheckCard(room, rt);
      let good = false;
      if (cause === 'kim-bai' || cause === 'cam-tuc') good = chk.suit === 'co';
      if (cause === 'thu-nac-danh') good = !(chk.suit === 'bich' && chk.rank >= 2 && chk.rank <= 9);
      rt.events.push({ kind: 'check', cause, seat, card: chk, good });

      const gear = rt.gear.get(seat) ?? [];
      if (cause === 'kim-bai') {
        if (good) {
          rt.events.push({ kind: 'guard', seat, card: gear.find((g) => g.kind === 'kim-bai') });
          rt.pending = null;
          room.state.pendingKind = '';
          room.state.pendingFrom = '';
          room.state.checkCause = '';
          room.state.phase = 'turn';
          room.state.waiting.clear();
          room.state.secondsLeft = room.state.turnSeconds || 45;
        } else {
          room.state.checkCause = '';
          room.state.phase = 'respond';
          room.state.waiting.clear();
          room.state.waiting.push(seat);
          room.state.secondsLeft = Math.min(20, room.state.turnSeconds || 45);
        }
        commitStep(room, rt);
        return;
      }

      if (cause === 'cam-tuc') {
        const idx = gear.findIndex((g) => g.kind === 'cam-tuc');
        if (idx >= 0) {
          const [tr] = gear.splice(idx, 1);
          discardCard(room, rt, seat, tr);
        }
        if (good) {
          room.state.checkCause = '';
          processStartTraps(room, rt, seat);
        } else {
          room.state.checkCause = '';
          rt.events.push({ kind: 'skip', seat });
          if (hand.length <= row.favour) {
            beginTurn(room, rt, nextAliveSeat(room, seat));
          } else {
            // Must discard down to favour
            while (hand.length > row.favour) {
              const d = hand.pop();
              discardCard(room, rt, seat, d);
              rt.events.push({ kind: 'discard', seat, cards: [d] });
            }
            beginTurn(room, rt, nextAliveSeat(room, seat));
          }
        }
        commitStep(room, rt);
        return;
      }

      if (cause === 'thu-nac-danh') {
        const idx = gear.findIndex((g) => g.kind === 'thu-nac-danh');
        const [tr] = idx >= 0 ? gear.splice(idx, 1) : [];
        syncGear(room, rt, seat);
        room.state.checkCause = '';
        if (good && tr) {
          const next = nextAliveSeat(room, seat);
          const nextGear = rt.gear.get(next) ?? [];
          nextGear.push(tr);
          syncGear(room, rt, next);
          rt.events.push({ kind: 'pass', to: next });
          processStartTraps(room, rt, seat);
        } else {
          if (tr) discardCard(room, rt, seat, tr);
          applyDamage(room, rt, seat, seat, 3, () => {
            if (room.state.status !== 'playing') return;
            if (row.alive) processStartTraps(room, rt, seat);
            else beginTurn(room, rt, nextAliveSeat(room, seat));
          });
        }
        commitStep(room, rt);
        return;
      }
      return;
    }

    if (action.type === 'KEEP') {
      if (room.state.phase !== 'keep' || room.state.waiting[0] !== seat) return room.reject(client, 'BAD_PHASE');
      const peek = rt.peek.get(seat) ?? [];
      const dropId = Number(action.drop);
      const dropCard = peek.find((c) => c.id === dropId) || peek[0];
      if (dropCard) {
        const hi = hand.findIndex((c) => c.id === dropCard.id);
        if (hi >= 0) hand.splice(hi, 1);
        discardCard(room, rt, seat, dropCard);
        rt.events.push({ kind: 'keep', seat, card: dropCard });
      }
      rt.peek.set(seat, null);
      room.state.phase = 'turn';
      room.state.waiting.clear();
      room.state.secondsLeft = room.state.turnSeconds || 45;
      commitStep(room, rt);
      return;
    }

    if (action.type === 'ESCORT') {
      if (room.state.phase !== 'respond' || room.state.pendingKind !== 'hac-toi' || room.state.waiting[0] !== seat) return;
      if (rt.roles.get(seat) !== 'hoang-de' || room.state.crown !== 'ho-gia' || room.state.escortUsed) return;
      const target = String(action.target);
      const tRow = seatRow(room, target);
      if (!tRow || !tRow.alive || target === seat || tRow.cards === 0) return;
      room.state.escortUsed = true;
      room.state.escortFor = seat;
      room.state.waiting.clear();
      room.state.waiting.push(target);
      rt.events.push({ kind: 'escort', seat, target });
      room.state.secondsLeft = Math.min(20, room.state.turnSeconds || 45);
      commitStep(room, rt);
      return;
    }

    if (action.type === 'RESPOND') {
      if (room.state.phase !== 'respond' || room.state.waiting[0] !== seat) return room.reject(client, 'NOT_WAITING');
      const cid = Number(action.id);
      const cIdx = hand.findIndex((c) => c.id === cid);
      if (cIdx < 0) return room.reject(client, 'NO_CARD');
      const card = hand[cIdx];
      const needKind = room.state.pendingKind === 'ca-trieu' || room.state.pendingKind === 'hac-toi' ? 'bien-minh' : 'hac-toi';
      const asThamHoa = row.character === 'tham-hoa' && ((card.kind === 'hac-toi' && needKind === 'bien-minh') || (card.kind === 'bien-minh' && needKind === 'hac-toi'));
      if (card.kind !== needKind && !asThamHoa) return room.reject(client, 'ILLEGAL_CARD');

      hand.splice(cIdx, 1);
      discardCard(room, rt, seat, card);
      const escortFor = room.state.escortFor;
      rt.events.push({ kind: 'answer', seat, card, for: escortFor || undefined, as: asThamHoa ? needKind : undefined });

      const p = rt.pending;
      if (room.state.pendingKind === 'hac-toi') {
        room.state.escortFor = '';
        // Ngu su passive
        const atkRow = seatRow(room, p.from);
        if (atkRow && atkRow.alive && atkRow.character === 'ngu-su' && !room.state.skillUsed) {
          room.state.skillUsed = true;
          drawCards(room, rt, p.from, 1);
          rt.events.push({ kind: 'skill', seat: p.from, character: 'ngu-su' });
          rt.events.push({ kind: 'draw', seat: p.from, count: 1 });
        }
        rt.pending = null;
        resumePendingStep(room, rt);
      } else if (p?.kind === 'aoe') {
        p.queue.shift();
        resumePendingStep(room, rt);
      } else if (p?.kind === 'doi-chat') {
        const nextTurn = p.other;
        p.other = p.turn;
        p.turn = nextTurn;
        resumePendingStep(room, rt);
      }
      commitStep(room, rt);
      return;
    }

    if (action.type === 'TAKE') {
      if (room.state.phase !== 'respond' || room.state.waiting[0] !== seat) return room.reject(client, 'NOT_WAITING');
      // Escort decline?
      if (room.state.escortFor && room.state.escortFor !== seat) {
        const emp = room.state.escortFor;
        room.state.escortFor = '';
        room.state.waiting.clear();
        room.state.waiting.push(emp);
        rt.events.push({ kind: 'decline', seat });
        room.state.secondsLeft = Math.min(20, room.state.turnSeconds || 45);
        commitStep(room, rt);
        return;
      }

      const p = rt.pending;
      const attacker = p?.from || room.state.pendingFrom || room.state.turnSeat;
      if (p?.kind === 'aoe') {
        p.queue.shift();
        applyDamage(room, rt, seat, attacker, 1, () => resumePendingStep(room, rt));
      } else if (p?.kind === 'doi-chat') {
        rt.pending = null;
        applyDamage(room, rt, seat, attacker, 1, () => resumePendingStep(room, rt));
      } else {
        rt.pending = null;
        applyDamage(room, rt, seat, attacker, 1, () => resumePendingStep(room, rt));
      }
      commitStep(room, rt);
      return;
    }

    if (action.type === 'PICK') {
      if (room.state.phase !== 'pick' || room.state.waiting[0] !== seat) return room.reject(client, 'NOT_WAITING');
      const cid = Number(action.id);
      const arr = [...room.state.store];
      const idx = arr.findIndex((c) => c.id === cid);
      if (idx < 0) return room.reject(client, 'BAD_CARD');
      const card = cloneCard(arr[idx]);
      room.state.store.splice(idx, 1);
      hand.push(card);
      syncHandCount(room, rt, seat);
      rt.events.push({ kind: 'pick', seat, card });
      rt.pending?.queue?.shift();
      resumePendingStep(room, rt);
      commitStep(room, rt);
      return;
    }

    if (action.type === 'SAVE') {
      if (room.state.phase !== 'save' || room.state.waiting[0] !== seat) return room.reject(client, 'NOT_WAITING');
      const victim = rt.pending.victim;
      const vRow = seatRow(room, victim);
      const ids = Array.isArray(action.ids) ? action.ids.map(Number) : [];
      if (ids.length > 0 && vRow) {
        const isThaiY = row.character === 'thai-y' && seat !== victim;
        for (const id of ids) {
          const idx = hand.findIndex((c) => c.id === id);
          if (idx < 0) continue;
          const card = hand[idx];
          if (card.kind !== 'ban-thuong' && !(isThaiY && card.suit === 'co')) continue;
          hand.splice(idx, 1);
          discardCard(room, rt, seat, card);
          vRow.favour += 1;
          rt.events.push({ kind: 'rescue', seat: victim, by: seat !== victim ? seat : undefined, card, favour: vRow.favour });
          if (vRow.favour >= 1) break;
        }
        room.state.saveNeed = Math.max(0, 1 - vRow.favour);
      }

      if (vRow && vRow.favour >= 1) {
        const cont = rt.cont || (() => resumePendingStep(room, rt));
        rt.pending = null;
        rt.cont = null;
        room.state.waiting.clear();
        cont();
        commitStep(room, rt);
        return;
      }

      room.state.waiting.shift();
      if (room.state.waiting.length === 0) {
        const killer = rt.pending?.killer;
        const cont = rt.cont || (() => resumePendingStep(room, rt));
        rt.pending = null;
        rt.cont = null;
        resolveDeath(room, rt, victim, killer, cont);
      }
      commitStep(room, rt);
      return;
    }

    // Turn-phase actions
    if (room.state.phase !== 'turn' || seat !== room.state.turnSeat) return room.reject(client, 'NOT_YOUR_TURN');

    if (action.type === 'GIVE') {
      if (row.character !== 'thai-hau' || room.state.skillUsed) return room.reject(client, 'NO_SKILL');
      const idx = hand.findIndex((c) => c.id === Number(action.id));
      const target = String(action.target);
      const tRow = seatRow(room, target);
      if (idx < 0 || !tRow || !tRow.alive || target === seat) return room.reject(client, 'ILLEGAL_MOVE');
      const [card] = hand.splice(idx, 1);
      (rt.hands.get(target) ?? []).push(card);
      syncHandCount(room, rt, seat);
      syncHandCount(room, rt, target);
      room.state.skillUsed = true;
      rt.events.push({ kind: 'skill', seat, character: 'thai-hau' });
      rt.events.push({ kind: 'give', from: seat, to: target });
      drawCards(room, rt, seat, 1);
      rt.events.push({ kind: 'draw', seat, count: 1 });
      commitStep(room, rt);
      return;
    }

    if (action.type === 'LISTEN') {
      if (row.character !== 'thai-giam' || room.state.skillUsed) return room.reject(client, 'NO_SKILL');
      const target = String(action.target);
      const tRow = seatRow(room, target);
      if (!tRow || !tRow.alive || target === seat || distBetween(room, rt, seat, target) > reachOf(room, rt, seat)) {
        return room.reject(client, 'OUT_OF_RANGE');
      }
      room.state.skillUsed = true;
      rt.heard.set(seat, { seat: target, cards: (rt.hands.get(target) ?? []).map(cloneCard) });
      rt.events.push({ kind: 'skill', seat, character: 'thai-giam' });
      rt.events.push({ kind: 'listen', seat, target });
      commitStep(room, rt);
      return;
    }

    if (action.type === 'HEAL') {
      if (row.character !== 'thai-y' || aliveSeats(room).length <= 2) return room.reject(client, 'NO_SKILL');
      const idx = hand.findIndex((c) => c.id === Number(action.id));
      const target = String(action.target);
      const tRow = seatRow(room, target);
      if (idx < 0 || !tRow || !tRow.alive || tRow.favour >= tRow.maxFavour) return room.reject(client, 'ILLEGAL_MOVE');
      const card = hand[idx];
      if (card.kind !== 'ban-thuong' && card.suit !== 'co') return room.reject(client, 'ILLEGAL_CARD');
      hand.splice(idx, 1);
      discardCard(room, rt, seat, card);
      tRow.favour += 1;
      rt.events.push({ kind: 'skill', seat, character: 'thai-y' });
      rt.events.push({ kind: 'play', seat, card, target });
      rt.events.push({ kind: 'heal', seat: target, amount: 1 });
      commitStep(room, rt);
      return;
    }

    if (action.type === 'MIRROR') {
      if (rt.roles.get(seat) !== 'hoang-de' || room.state.crown !== 'minh-giam' || room.state.mirrorUsed) {
        return room.reject(client, 'NO_SKILL');
      }
      const a = String(action.a);
      const b = String(action.b);
      if (!seatRow(room, a)?.alive || !seatRow(room, b)?.alive || a === b) return room.reject(client, 'ILLEGAL_MOVE');
      room.state.mirrorUsed = true;
      const same = ROLE_TEAM[rt.roles.get(a)] === ROLE_TEAM[rt.roles.get(b)];
      rt.insight.set(seat, { seats: [a, b], same });
      rt.events.push({ kind: 'mirror', seat, targets: [a, b] });
      commitStep(room, rt);
      return;
    }

    if (action.type === 'PLAY') {
      const cid = Number(action.id);
      const idx = hand.findIndex((c) => c.id === cid);
      if (idx < 0) return room.reject(client, 'NO_CARD');
      const card = hand[idx];
      const target = action.target ? String(action.target) : null;
      const def = CARD_DEFS[card.kind];
      const asHacToi = card.kind === 'bien-minh' && row.character === 'tham-hoa';
      const effectiveKind = asHacToi ? 'hac-toi' : card.kind;

      if (effectiveKind === 'hac-toi') {
        const gear = rt.gear.get(seat) ?? [];
        if (room.state.hacToiUsed >= 1 && !gear.some((g) => g.kind === 'thuong-phuong')) {
          return room.reject(client, 'LIMIT_REACHED');
        }
        const tRow = target ? seatRow(room, target) : null;
        if (!tRow || !tRow.alive || target === seat) return room.reject(client, 'BAD_TARGET');
        if (distBetween(room, rt, seat, target) > reachOf(room, rt, seat)) return room.reject(client, 'OUT_OF_RANGE');
        hand.splice(idx, 1);
        discardCard(room, rt, seat, card);
        room.state.hacToiUsed += 1;
        rt.events.push({ kind: 'play', seat, card, target, as: asHacToi ? 'hac-toi' : undefined });
        resolveHacToiRespond(room, rt, seat, target);
        commitStep(room, rt);
        return;
      }

      if (def.type === 'faction' || def.type === 'gear') {
        hand.splice(idx, 1);
        const gList = rt.gear.get(seat) ?? [];
        const dupIdx = def.type === 'faction'
          ? gList.findIndex((g) => CARD_DEFS[g.kind]?.type === 'faction')
          : gList.findIndex((g) => g.kind === card.kind);
        let replaced = null;
        if (dupIdx >= 0) {
          replaced = gList.splice(dupIdx, 1)[0];
          discardCard(room, rt, seat, replaced);
        }
        gList.push(card);
        syncHandCount(room, rt, seat);
        syncGear(room, rt, seat);
        rt.events.push({ kind: 'equip', seat, on: seat, card, replaced });
        commitStep(room, rt);
        return;
      }

      if (card.kind === 'ban-thuong') {
        if (aliveSeats(room).length <= 2 || row.favour >= row.maxFavour) return room.reject(client, 'ILLEGAL_MOVE');
        hand.splice(idx, 1);
        discardCard(room, rt, seat, card);
        row.favour += 1;
        rt.events.push({ kind: 'play', seat, card });
        rt.events.push({ kind: 'heal', seat, amount: 1 });
        commitStep(room, rt);
        return;
      }

      if (card.kind === 'dai-xa') {
        hand.splice(idx, 1);
        discardCard(room, rt, seat, card);
        rt.events.push({ kind: 'play', seat, card });
        for (const s of aliveSeats(room)) {
          const r = seatRow(room, s);
          if (r && r.favour < r.maxFavour) {
            r.favour += 1;
            rt.events.push({ kind: 'heal', seat: s, amount: 1 });
          }
        }
        commitStep(room, rt);
        return;
      }

      if (card.kind === 'bong-loc') {
        hand.splice(idx, 1);
        discardCard(room, rt, seat, card);
        rt.events.push({ kind: 'play', seat, card });
        const d = drawCards(room, rt, seat, 2);
        rt.events.push({ kind: 'draw', seat, count: d.length });
        commitStep(room, rt);
        return;
      }

      if (card.kind === 'ca-trieu' || card.kind === 'loi-don') {
        hand.splice(idx, 1);
        discardCard(room, rt, seat, card);
        rt.events.push({ kind: 'play', seat, card });
        const order = aliveSeats(room);
        const startIdx = order.indexOf(seat);
        const queue = [];
        for (let i = 1; i < order.length; i++) queue.push(order[(startIdx + i) % order.length]);
        rt.pending = { kind: 'aoe', from: seat, cardKind: card.kind, queue };
        resumePendingStep(room, rt);
        commitStep(room, rt);
        return;
      }

      if (card.kind === 'doi-chat') {
        const tRow = target ? seatRow(room, target) : null;
        if (!tRow || !tRow.alive || target === seat) return room.reject(client, 'BAD_TARGET');
        hand.splice(idx, 1);
        discardCard(room, rt, seat, card);
        rt.events.push({ kind: 'play', seat, card, target });
        rt.pending = { kind: 'doi-chat', from: seat, turn: target, other: seat };
        resumePendingStep(room, rt);
        commitStep(room, rt);
        return;
      }

      if (card.kind === 'mua-chuoc' || card.kind === 'vach-mat') {
        const tRow = target ? seatRow(room, target) : null;
        if (!tRow || !tRow.alive || target === seat) return room.reject(client, 'BAD_TARGET');
        if (card.kind === 'mua-chuoc' && distBetween(room, rt, seat, target) > 1) return room.reject(client, 'OUT_OF_RANGE');
        const tHand = rt.hands.get(target) ?? [];
        const tGear = rt.gear.get(target) ?? [];
        if (tHand.length === 0 && tGear.length === 0) return room.reject(client, 'NO_CARDS');
        hand.splice(idx, 1);
        discardCard(room, rt, seat, card);
        rt.events.push({ kind: 'play', seat, card, target });

        let stolen = null;
        let fromHand = false;
        if (action.pick === 'hand' || !action.pick || Number(action.pick) === 0) {
          if (tHand.length > 0) {
            const ri = Math.floor(Math.random() * tHand.length);
            stolen = tHand.splice(ri, 1)[0];
            fromHand = true;
          } else {
            stolen = tGear.pop();
          }
        } else {
          const gi = tGear.findIndex((g) => g.id === Number(action.pick));
          if (gi >= 0) stolen = tGear.splice(gi, 1)[0];
          else if (tHand.length > 0) { stolen = tHand.pop(); fromHand = true; }
        }
        syncHandCount(room, rt, target);
        syncGear(room, rt, target);

        if (stolen) {
          if (card.kind === 'mua-chuoc') {
            hand.push(stolen);
            syncHandCount(room, rt, seat);
            rt.events.push({ kind: 'take', from: target, to: seat, card: fromHand ? undefined : stolen });
          } else {
            discardCard(room, rt, target, stolen);
            rt.events.push({ kind: 'trash', by: seat, seat: target, card: stolen });
          }
        }
        commitStep(room, rt);
        return;
      }

      if (card.kind === 'chia-loc') {
        hand.splice(idx, 1);
        discardCard(room, rt, seat, card);
        rt.events.push({ kind: 'play', seat, card });
        const order = aliveSeats(room);
        room.state.store.clear();
        const shown = [];
        for (let i = 0; i < order.length; i++) {
          if (rt.deck.length === 0 && rt.discard.length > 0) { rt.deck = shuffle(rt.discard); rt.discard = []; }
          const c = rt.deck.shift();
          if (c) {
            room.state.store.push(toCardSchema(c));
            shown.push(c);
          }
        }
        room.state.deckCount = rt.deck.length;
        rt.events.push({ kind: 'store', cards: shown });
        const startIdx = order.indexOf(seat);
        const queue = [];
        for (let i = 0; i < order.length; i++) queue.push(order[(startIdx + i) % order.length]);
        rt.pending = { kind: 'chia-loc', queue };
        resumePendingStep(room, rt);
        commitStep(room, rt);
        return;
      }

      if (card.kind === 'cam-tuc') {
        const tRow = target ? seatRow(room, target) : null;
        if (!tRow || !tRow.alive || rt.roles.get(target) === 'hoang-de') return room.reject(client, 'BAD_TARGET');
        const tGear = rt.gear.get(target) ?? [];
        if (tGear.some((g) => g.kind === 'cam-tuc')) return room.reject(client, 'ALREADY_JAILED');
        hand.splice(idx, 1);
        syncHandCount(room, rt, seat);
        tGear.push(card);
        syncGear(room, rt, target);
        rt.events.push({ kind: 'equip', seat, on: target, card });
        commitStep(room, rt);
        return;
      }

      if (card.kind === 'thu-nac-danh') {
        const sGear = rt.gear.get(seat) ?? [];
        if (sGear.some((g) => g.kind === 'thu-nac-danh')) return room.reject(client, 'ALREADY_HAS');
        hand.splice(idx, 1);
        syncHandCount(room, rt, seat);
        sGear.push(card);
        syncGear(room, rt, seat);
        rt.events.push({ kind: 'equip', seat, on: seat, card });
        commitStep(room, rt);
        return;
      }

      return room.reject(client, 'ILLEGAL_CARD');
    }

    if (action.type === 'END_TURN') {
      const discards = [];
      if (Array.isArray(action.discard)) {
        for (const id of action.discard) {
          const i = hand.findIndex((c) => c.id === Number(id));
          if (i >= 0) {
            const [c] = hand.splice(i, 1);
            discardCard(room, rt, seat, c);
            discards.push(c);
          }
        }
      }
      while (hand.length > row.favour) {
        const c = hand.pop();
        discardCard(room, rt, seat, c);
        discards.push(c);
      }
      if (discards.length > 0) rt.events.push({ kind: 'discard', seat, cards: discards });
      beginTurn(room, rt, nextAliveSeat(room, seat));
      commitStep(room, rt);
    }
  },

  onTick(room) {
    if (room.state.status !== 'playing') return;
    if (room.state.secondsLeft > 0) room.state.secondsLeft--;
    if (room.state.secondsLeft === 0) {
      const phase = room.state.phase;
      const actor = phase === 'turn' ? room.state.turnSeat : room.state.waiting[0];
      if (!actor) return;
      if (phase === 'check') this.handleAction(room, null, { type: 'CHECK' }, actor);
      else if (phase === 'keep') this.handleAction(room, null, { type: 'KEEP', drop: getRt(room).peek.get(actor)?.[0]?.id }, actor);
      else if (phase === 'respond') this.handleAction(room, null, { type: 'TAKE' }, actor);
      else if (phase === 'pick') this.handleAction(room, null, { type: 'PICK', id: room.state.store[0]?.id }, actor);
      else if (phase === 'save') this.handleAction(room, null, { type: 'SAVE' }, actor);
      else if (phase === 'turn') this.handleAction(room, null, { type: 'END_TURN', discard: [] }, actor);
    }
  },

  stepBots(room) {
    if (room.state.status !== 'playing') return;
    const phase = room.state.phase;
    const actor = phase === 'turn' ? room.state.turnSeat : room.state.waiting[0];
    const row = actor ? seatRow(room, actor) : null;
    if (!row || (!row.bot && !row.left) || !row.alive) return;

    const rt = getRt(room);
    const hand = rt.hands.get(actor) ?? [];
    const role = rt.roles.get(actor);
    const team = ROLE_TEAM[role];

    if (phase === 'check') return this.handleAction(room, null, { type: 'CHECK' }, actor);
    if (phase === 'keep') return this.handleAction(room, null, { type: 'KEEP', drop: rt.peek.get(actor)?.[0]?.id }, actor);
    if (phase === 'pick') return this.handleAction(room, null, { type: 'PICK', id: room.state.store[0]?.id }, actor);

    if (phase === 'respond') {
      const needKind = room.state.pendingKind === 'ca-trieu' || room.state.pendingKind === 'hac-toi' ? 'bien-minh' : 'hac-toi';
      const c = hand.find((x) => x.kind === needKind || (row.character === 'tham-hoa' && (x.kind === 'hac-toi' || x.kind === 'bien-minh')));
      if (c) return this.handleAction(room, null, { type: 'RESPOND', id: c.id }, actor);
      return this.handleAction(room, null, { type: 'TAKE' }, actor);
    }

    if (phase === 'save') {
      const victim = rt.pending?.victim;
      const vRole = rt.roles.get(victim);
      const shouldHelp = victim === actor || (ROLE_TEAM[vRole] === team && role !== 'gian-than');
      if (shouldHelp) {
        const c = hand.find((x) => x.kind === 'ban-thuong' || (row.character === 'thai-y' && x.suit === 'co'));
        if (c) return this.handleAction(room, null, { type: 'SAVE', ids: [c.id] }, actor);
      }
      return this.handleAction(room, null, { type: 'SAVE' }, actor);
    }

    if (phase === 'turn') {
      // Equip any useful faction/gear first
      const eq = hand.find((c) => CARD_DEFS[c.kind]?.type === 'faction' || CARD_DEFS[c.kind]?.type === 'gear');
      if (eq) return this.handleAction(room, null, { type: 'PLAY', id: eq.id }, actor);

      const drawCard = hand.find((c) => c.kind === 'bong-loc' || c.kind === 'dai-xa');
      if (drawCard) return this.handleAction(room, null, { type: 'PLAY', id: drawCard.id }, actor);

      if (row.favour < row.maxFavour && aliveSeats(room).length > 2) {
        const heal = hand.find((c) => c.kind === 'ban-thuong');
        if (heal) return this.handleAction(room, null, { type: 'PLAY', id: heal.id }, actor);
      }

      // Target an enemy for Hac Toi
      const enemies = aliveSeats(room).filter((s) => {
        if (s === actor) return false;
        const r = rt.roles.get(s);
        if (role === 'hoang-de' || role === 'trung-than') return r !== 'hoang-de';
        if (role === 'phan-than') return r === 'hoang-de' || r === 'trung-than';
        return true;
      });
      const reach = reachOf(room, rt, actor);
      const inRange = enemies.filter((s) => distBetween(room, rt, actor, s) <= reach);
      const ht = hand.find((c) => c.kind === 'hac-toi');
      if (ht && inRange.length > 0 && room.state.hacToiUsed === 0) {
        return this.handleAction(room, null, { type: 'PLAY', id: ht.id, target: inRange[0] }, actor);
      }

      return this.handleAction(room, null, { type: 'END_TURN', discard: [] }, actor);
    }
  },
};
