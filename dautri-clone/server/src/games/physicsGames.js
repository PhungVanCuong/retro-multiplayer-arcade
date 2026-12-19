// Authoritative engines + Bot AIs for Batch 2: bowling, pool, co-ca-ngua
import { CcnSeatState } from '../../../shared/src/schemas.js';
import {
  BowlingSim,
  createInitialOil,
  encodeOil,
  decodeOil,
  INITIAL_PINS,
} from '../../../shared/src/bowlingSim.js';
import {
  PoolSim,
  POOL_TABLE,
  BALL_RADIUS,
  KITCHEN_X,
  CUE_DEFAULT_POS,
  createRackBalls,
  clampPoolShot,
  isValidPoolShot,
  roundPlace,
  isValidCuePlacement,
  parsePoolBalls,
} from '../../../shared/src/poolSim.js';

const roomMeta = new WeakMap();
const getMeta = (room) => {
  let m = roomMeta.get(room);
  if (!m) {
    m = {};
    roomMeta.set(room, m);
  }
  return m;
};

function clearRoomTimers(meta) {
  if (meta.phaseTimer) {
    clearTimeout(meta.phaseTimer);
    meta.phaseTimer = null;
  }
}

function getActiveSeats(state) {
  const arr = [];
  for (const [, p] of state.players.entries()) {
    if (p.seat && !p.left) arr.push(p.seat);
  }
  return arr.sort();
}

function getPlayerBySeat(state, seat) {
  for (const [sid, p] of state.players.entries()) {
    if (p.seat === seat) return { sid, player: p };
  }
  return null;
}

function isBotSeat(state, seat) {
  const found = getPlayerBySeat(state, seat);
  return Boolean(found && found.sid.startsWith('bot-'));
}

// ============================================================================
// 1. BOWLING
// ============================================================================
const DEFAULT_OIL_STR = encodeOil(createInitialOil());

function parseBowlingFrames(rolls, totalFrames) {
  const frames = [];
  let r = 0;
  for (let i = 0; i < totalFrames && r < rolls.length; i++) {
    if (i === totalFrames - 1) {
      frames.push(rolls.slice(r, r + 3));
      break;
    }
    if (rolls[r] === 10) {
      frames.push([10]);
      r += 1;
    } else {
      frames.push(rolls.slice(r, r + 2));
      r += 2;
    }
  }
  return frames;
}

function computeBowlingScore(rolls, totalFrames) {
  const frames = parseBowlingFrames(rolls, totalFrames);
  let total = 0;
  let intact = true;
  let cursor = 0;
  for (let i = 0; i < frames.length; i++) {
    const f = frames[i];
    const isLast = i === totalFrames - 1;
    let score = null;
    if (isLast) {
      const hasBonus = f[0] === 10 || ((f[0] ?? 0) + (f[1] ?? 0) === 10);
      if (f.length === (hasBonus ? 3 : 2)) {
        score = f.reduce((a, b) => a + b, 0);
      }
    } else {
      const isStrike = f[0] === 10;
      const isSpare = !isStrike && f.length === 2 && f[0] + f[1] === 10;
      const bonusCount = isStrike ? 2 : isSpare ? 1 : 0;
      const next = rolls.slice(cursor + f.length, cursor + f.length + bonusCount);
      if ((isStrike || f.length === 2) && next.length === bonusCount) {
        score = f.reduce((a, b) => a + b, 0) + next.reduce((a, b) => a + b, 0);
      }
      cursor += f.length;
    }
    if (score === null) intact = false;
    else if (intact) total += score;
  }
  return total;
}

function isFrameDone(frameRolls, frameIdx, totalFrames) {
  if (!frameRolls || frameRolls.length === 0) return false;
  if (frameIdx === totalFrames - 1) {
    const hasBonus = frameRolls[0] === 10 || ((frameRolls[0] ?? 0) + (frameRolls[1] ?? 0) === 10);
    return frameRolls.length >= (hasBonus ? 3 : 2);
  }
  return frameRolls[0] === 10 || frameRolls.length >= 2;
}

function clampBowlingShot(raw) {
  const halfW = 0.5334 - 0.1085;
  const num = (v, fb) => (typeof v === 'number' && Number.isFinite(v) ? v : fb);
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const round = (v, step) => Math.round(v / step) * step;
  return {
    x: round(clamp(num(raw?.x, 0), -halfW, halfW), 0.001),
    speed: round(clamp(num(raw?.speed, 8), 3, 11), 0.01),
    aim: round(clamp(num(raw?.aim, 0), -0.85, 0.85), 1e-4),
    spin: round(clamp(num(raw?.spin, 0), -1, 1), 0.01),
  };
}

function executeBowlingThrow(room, seat, rawShot) {
  const state = room.state;
  const meta = getMeta(room);
  const found = getPlayerBySeat(state, seat);
  if (!found) return;
  const { player } = found;
  const shot = clampBowlingShot(rawShot);
  let before;
  try {
    before = JSON.parse(state.rack);
  } catch {
    before = INITIAL_PINS;
  }
  const oilStr = state.oil || DEFAULT_OIL_STR;
  const sim = new BowlingSim({ shot, pins: before, oil: oilStr });
  sim.finish();
  const after = sim.standing();
  const knocked = Math.max(0, before.length - after.length);

  state.rollSeq += 1;
  player.rolls.push(knocked);

  const rollRecord = {
    seq: state.rollSeq,
    seat,
    shot,
    before,
    after,
    knocked,
    oil: oilStr,
  };

  state.phase = 'roll';
  state.lastRoll = JSON.stringify(rollRecord);
  state.rack = JSON.stringify(after);
  state.oil = sim.oilAfter();
  state.secondsLeft = -1;

  const totalFrames = state.frames || 5;
  const parsedFrames = parseBowlingFrames([...player.rolls], totalFrames);
  const curFrameIdx = meta.frameIndex;
  const curFrameRolls = parsedFrames[curFrameIdx] || [];
  const frameFinished = isFrameDone(curFrameRolls, curFrameIdx, totalFrames);

  const delayMs = Math.min(4200, Math.max(2000, Math.round((18.29 / Math.max(3, shot.speed)) * 1000) + 900));
  clearRoomTimers(meta);
  meta.phaseTimer = setTimeout(() => {
    if (state.status !== 'playing') return;

    if (!frameFinished) {
      // Same bowler throws again in the same frame; reset rack if cleared (e.g. strike/spare in last frame)
      const nextRack = after.length === 0 ? INITIAL_PINS : after;
      state.rack = JSON.stringify(nextRack);
      state.phase = 'aim';
      state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
      room.scheduleBotTurnIfNeeded();
      return;
    }

    // Move to next active bowler or next frame
    const active = meta.turnOrder.filter((s) => {
      const f = getPlayerBySeat(state, s);
      return f && f.player.inGame && !f.player.left;
    });
    if (active.length === 0) {
      room.finishMatch({ winner: '', reason: 'Không còn người chơi' });
      return;
    }

    const idx = active.indexOf(seat);
    let nextSeat = null;
    let nextFrame = meta.frameIndex;

    if (idx !== -1 && idx + 1 < active.length) {
      nextSeat = active[idx + 1];
    } else {
      nextFrame += 1;
      nextSeat = active[0];
    }

    if (nextFrame >= totalFrames) {
      // Everyone completed all frames! Determine highest score
      const ranked = active
        .map((s) => {
          const f = getPlayerBySeat(state, s);
          const tot = f ? computeBowlingScore([...f.player.rolls], totalFrames) : 0;
          return { seat: s, total: tot };
        })
        .sort((a, b) => b.total - a.total);
      const topScore = ranked[0]?.total ?? 0;
      const topSeats = ranked.filter((r) => r.total === topScore);
      const winner = ranked.length === 1 ? ranked[0].seat : topSeats.length === 1 ? topSeats[0].seat : '';
      state.winner = winner;
      state.phase = 'idle';
      room.finishMatch({
        winner,
        reason: winner ? `Thắng với ${topScore} điểm` : `Hòa ${topScore} điểm`,
      });
      return;
    }

    meta.frameIndex = nextFrame;
    state.turnSeat = nextSeat;
    state.rack = JSON.stringify(INITIAL_PINS);
    state.phase = 'aim';
    state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
    room.scheduleBotTurnIfNeeded();
  }, delayMs);
}

export const bowlingEngine = {
  seatPool: () => ['1', '2', '3', '4'],
  applySettings(state, rules) {
    if ([3, 5, 10].includes(Number(rules.frames))) state.frames = Number(rules.frames);
    if ([0, 20, 30, 60].includes(Number(rules.turnSeconds))) state.turnSeconds = Number(rules.turnSeconds);
  },
  startMatch(room) {
    const state = room.state;
    const meta = getMeta(room);
    clearRoomTimers(meta);

    const active = [];
    for (const [, p] of state.players.entries()) {
      p.rolls.clear();
      p.inGame = true;
      p.left = false;
      active.push(p.seat);
    }
    active.sort();
    meta.turnOrder = active;
    meta.frameIndex = 0;

    state.rack = JSON.stringify(INITIAL_PINS);
    state.oil = DEFAULT_OIL_STR;
    state.lastRoll = '';
    state.rollSeq = 0;
    state.winner = '';
    state.turnSeat = active[0] || '1';
    state.phase = 'aim';
    state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
  },
  handleAction(room, client, action) {
    const state = room.state;
    if (state.status !== 'playing') {
      client.send('game:rejected', { reason: 'MATCH_NOT_PLAYING' });
      return;
    }
    const p = state.players.get(client.sessionId);
    if (!p || p.seat !== state.turnSeat) {
      client.send('game:rejected', { reason: 'NOT_YOUR_TURN' });
      return;
    }
    if (state.phase !== 'aim') {
      client.send('game:rejected', { reason: 'BALL_ROLLING' });
      return;
    }
    if (action.type === 'THROW' && action.shot) {
      executeBowlingThrow(room, p.seat, action.shot);
    }
  },
  onTick(room) {
    const state = room.state;
    if (state.status !== 'playing' || state.phase !== 'aim' || state.turnSeconds <= 0) return;
    if (state.secondsLeft > 0) {
      state.secondsLeft -= 1;
      if (state.secondsLeft === 0) {
        // Auto gutter or straight slow throw on timeout
        executeBowlingThrow(room, state.turnSeat, { x: 0.38, speed: 5, aim: 0.12, spin: 0 });
      }
    }
  },
  stepBots(room) {
    const state = room.state;
    if (state.status !== 'playing' || state.phase !== 'aim') return false;
    if (!isBotSeat(state, state.turnSeat)) return false;

    let rack = [];
    try {
      rack = JSON.parse(state.rack);
    } catch {
      rack = INITIAL_PINS;
    }
    if (!rack.length) rack = INITIAL_PINS;
    const avgX = rack.reduce((s, p) => s + p.x, 0) / rack.length;
    const startX = Math.max(-0.28, Math.min(0.28, avgX * 0.4 + (Math.random() - 0.5) * 0.12));
    const headY = rack[0]?.y || 18.288;
    const aim = ((avgX - startX) / headY) + (Math.random() - 0.5) * 0.02;
    executeBowlingThrow(room, state.turnSeat, {
      x: startX,
      speed: 8.2 + Math.random() * 1.4,
      aim,
      spin: (Math.random() - 0.5) * 0.5,
    });
    return false;
  },
  onPlayerLeaveDuringMatch(room, _sid, player) {
    const state = room.state;
    player.inGame = false;
    const active = getActiveSeats(state);
    if (active.length === 0) {
      room.finishMatch({ winner: '', reason: 'Người chơi rời phòng' });
      return;
    }
    if (active.length === 1 && (room.matchPlayersSnapshot?.length || 0) > 1) {
      room.finishMatch({ winner: active[0], reason: 'Đối thủ rời phòng' });
      return;
    }
    if (state.turnSeat === player.seat && state.phase === 'aim') {
      state.turnSeat = active[0];
      room.scheduleBotTurnIfNeeded();
    }
  },
};

// ============================================================================
// 2. POOL (8-ball Billiards)
// ============================================================================
const ballGroup = (id) => (id >= 1 && id <= 7 ? 'solids' : id >= 9 && id <= 15 ? 'stripes' : null);

function findCueRespawnPos(balls) {
  const candidates = [
    { x: CUE_DEFAULT_POS.x, y: CUE_DEFAULT_POS.y },
    { x: POOL_TABLE.length * 0.25, y: POOL_TABLE.width * 0.35 },
    { x: POOL_TABLE.length * 0.25, y: POOL_TABLE.width * 0.65 },
    { x: POOL_TABLE.length * 0.18, y: POOL_TABLE.width * 0.5 },
  ];
  for (const c of candidates) {
    if (balls.every((b) => b.id === 0 || Math.hypot(b.x - c.x, b.y - c.y) >= 2.1 * BALL_RADIUS)) {
      return roundPlace(c);
    }
  }
  return roundPlace({ x: CUE_DEFAULT_POS.x, y: CUE_DEFAULT_POS.y });
}

function findRespotEightPos(balls) {
  let x = (POOL_TABLE.length * 3) / 4;
  const y = POOL_TABLE.width / 2;
  while (x < POOL_TABLE.length - BALL_RADIUS * 2) {
    const clear = balls.every((b) => b.id === 8 || Math.hypot(b.x - x, b.y - y) >= 2.05 * BALL_RADIUS);
    if (clear) return roundPlace({ x, y });
    x += BALL_RADIUS * 0.6;
  }
  return roundPlace({ x: POOL_TABLE.length / 2, y });
}

function executePoolShot(room, seat, rawShot, rawPlace = null) {
  const state = room.state;
  const meta = getMeta(room);
  let balls = parsePoolBalls(state.balls);
  if (rawPlace && state.ballInHand) {
    balls = balls.map((b) => (b.id === 0 ? { id: 0, x: rawPlace.x, y: rawPlace.y } : b));
  }

  const before = balls.map((b) => ({ id: b.id, x: Math.round(b.x * 1e5) / 1e5, y: Math.round(b.y * 1e5) / 1e5 }));
  const shot = clampPoolShot(rawShot);
  const sim = new PoolSim(before, shot);
  sim.runToEnd();

  const potted = [...sim.summary.potted];
  let after = sim.balls
    .filter((b) => !b.potted)
    .map((b) => ({ id: b.id, x: Math.round(b.x * 1e5) / 1e5, y: Math.round(b.y * 1e5) / 1e5 }));

  const foundMe = getPlayerBySeat(state, seat);
  const otherSeat = seat === '1' ? '2' : '1';
  const foundOther = getPlayerBySeat(state, otherSeat);
  const myGroup = foundMe?.player?.group || '';

  const remainingBefore = before.filter((b) => ballGroup(b.id) === myGroup).length;
  const onEight = Boolean(myGroup) && remainingBefore === 0;
  const cueScratched = potted.includes(0);
  const eightPotted = potted.includes(8);

  let foul = null;
  if (cueScratched) {
    foul = 'scratch';
  } else if (sim.summary.firstContact === null) {
    foul = 'no-contact';
  } else if (myGroup) {
    if (onEight) {
      if (sim.summary.firstContact !== 8) foul = 'wrong-ball';
    } else if (ballGroup(sim.summary.firstContact) !== myGroup) {
      foul = 'wrong-ball';
    }
  } else if (sim.summary.firstContact === 8) {
    foul = 'wrong-ball';
  }
  if (!foul) {
    if (state.isBreak) {
      if (potted.filter((id) => id !== 0).length === 0 && sim.summary.cushionedBalls < 4) {
        foul = 'no-rail';
      }
    } else if (potted.length === 0 && !sim.summary.railAfterContact) {
      foul = 'no-rail';
    }
  }

  let claims = null;
  let ends = null;
  let respotEight = false;
  let continues = false;

  if (eightPotted) {
    if (state.isBreak && !cueScratched) {
      respotEight = true;
      after.push({ id: 8, ...findRespotEightPos(after) });
      continues = !foul;
    } else if (!state.isBreak && !foul && onEight) {
      ends = 'win';
    } else {
      ends = 'lose';
    }
  }

  if (cueScratched || !after.some((b) => b.id === 0)) {
    const pos = findCueRespawnPos(after);
    after.unshift({ id: 0, ...pos });
  }

  if (!ends && !foul) {
    const objPotted = potted.filter((id) => id !== 0 && id !== 8);
    if (!state.isBreak && !myGroup && objPotted.length > 0) {
      const assigned = ballGroup(objPotted[0]);
      if (assigned && foundMe?.player && foundOther?.player) {
        foundMe.player.group = assigned;
        foundOther.player.group = assigned === 'solids' ? 'stripes' : 'solids';
        claims = assigned;
      }
    }
    const curGroup = foundMe?.player?.group || '';
    if (state.isBreak) {
      continues = objPotted.length > 0;
    } else if (curGroup) {
      continues = objPotted.some((id) => ballGroup(id) === curGroup);
    } else {
      continues = objPotted.length > 0;
    }
  }

  state.shotSeq += 1;
  const shotRecord = {
    seq: state.shotSeq,
    seat,
    shot,
    before,
    after,
    potted,
    foul,
    continues,
    claims,
    ends,
    respotEight,
  };

  state.phase = 'roll';
  state.lastShot = JSON.stringify(shotRecord);
  state.balls = JSON.stringify(after);
  state.aimDx = shot.dx;
  state.aimDy = shot.dy;
  state.aimPlaceX = -1;
  state.aimPlaceY = -1;
  state.secondsLeft = -1;

  const animSec = 0.55 + Math.min(4.8, sim.time + 0.35);
  clearRoomTimers(meta);
  meta.phaseTimer = setTimeout(() => {
    if (state.status !== 'playing') return;
    state.isBreak = false;

    if (ends) {
      const winner = ends === 'win' ? seat : otherSeat;
      state.winner = winner;
      state.phase = 'idle';
      room.finishMatch({
        winner,
        reason: ends === 'win' ? 'Đưa bi 8 vào lỗ hợp lệ' : foul ? 'Phạm lỗi với bi 8' : 'Đưa bi 8 vào lỗ sớm',
      });
      return;
    }

    state.turnSeat = continues ? seat : otherSeat;
    state.ballInHand = Boolean(foul);
    state.phase = 'aim';
    state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
    room.scheduleBotTurnIfNeeded();
  }, Math.round(animSec * 1000));
}

export const poolEngine = {
  seatPool: () => ['1', '2'],
  applySettings(state, rules) {
    if ([0, 30, 45, 60].includes(Number(rules.turnSeconds))) state.turnSeconds = Number(rules.turnSeconds);
    if (typeof rules.aimGuide === 'boolean') state.aimGuide = rules.aimGuide;
  },
  extraMessages: {
    'pool:aim': (room, client, payload) => {
      const state = room.state;
      if (state.status !== 'playing' || state.phase !== 'aim') return;
      const p = state.players.get(client.sessionId);
      if (!p || p.seat !== state.turnSeat) return;
      if (typeof payload?.dx === 'number' && Number.isFinite(payload.dx)) state.aimDx = payload.dx;
      if (typeof payload?.dy === 'number' && Number.isFinite(payload.dy)) state.aimDy = payload.dy;
      if (payload?.place && typeof payload.place.x === 'number' && typeof payload.place.y === 'number') {
        state.aimPlaceX = payload.place.x;
        state.aimPlaceY = payload.place.y;
      }
    },
  },
  startMatch(room) {
    const state = room.state;
    const meta = getMeta(room);
    clearRoomTimers(meta);
    const active = [];
    for (const [, p] of state.players.entries()) {
      p.group = '';
      p.left = false;
      active.push(p.seat);
    }
    active.sort();
    const initial = [{ id: 0, ...CUE_DEFAULT_POS }, ...createRackBalls([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15])];
    state.balls = JSON.stringify(initial);
    state.lastShot = '';
    state.shotSeq = 0;
    state.winner = '';
    state.turnSeat = active[0] || '1';
    state.isBreak = true;
    state.ballInHand = true;
    state.phase = 'aim';
    state.aimDx = 1;
    state.aimDy = 0;
    state.aimPlaceX = -1;
    state.aimPlaceY = -1;
    state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
  },
  handleAction(room, client, action) {
    const state = room.state;
    if (state.status !== 'playing') {
      client.send('game:rejected', { reason: 'MATCH_NOT_PLAYING' });
      return;
    }
    const p = state.players.get(client.sessionId);
    if (!p || p.seat !== state.turnSeat) {
      client.send('game:rejected', { reason: 'NOT_YOUR_TURN' });
      return;
    }
    if (state.phase !== 'aim') {
      client.send('game:rejected', { reason: 'BALLS_MOVING' });
      return;
    }
    if (action.type === 'SHOOT') {
      if (!isValidPoolShot(action.shot)) return;
      const balls = parsePoolBalls(state.balls);
      let place = null;
      if (action.place) {
        if (!state.ballInHand || !isValidCuePlacement(action.place, balls, state.isBreak)) {
          client.send('game:rejected', { reason: 'BAD_PLACEMENT' });
          return;
        }
        place = roundPlace(action.place);
      }
      executePoolShot(room, p.seat, action.shot, place);
    }
  },
  onTick(room) {
    const state = room.state;
    if (state.status !== 'playing' || state.phase !== 'aim' || state.turnSeconds <= 0) return;
    if (state.secondsLeft > 0) {
      state.secondsLeft -= 1;
      if (state.secondsLeft === 0) {
        const other = state.turnSeat === '1' ? '2' : '1';
        state.shotSeq += 1;
        state.lastShot = JSON.stringify({
          seq: state.shotSeq,
          seat: state.turnSeat,
          shot: null,
          before: parsePoolBalls(state.balls),
          after: parsePoolBalls(state.balls),
          potted: [],
          foul: 'timeout',
          continues: false,
          claims: null,
          ends: null,
          respotEight: false,
        });
        state.turnSeat = other;
        state.ballInHand = true;
        state.isBreak = false;
        state.secondsLeft = state.turnSeconds;
        room.scheduleBotTurnIfNeeded();
      }
    }
  },
  stepBots(room) {
    const state = room.state;
    if (state.status !== 'playing' || state.phase !== 'aim') return false;
    if (!isBotSeat(state, state.turnSeat)) return false;

    const balls = parsePoolBalls(state.balls);
    const cue = balls.find((b) => b.id === 0) || CUE_DEFAULT_POS;
    const foundMe = getPlayerBySeat(state, state.turnSeat);
    const myGroup = foundMe?.player?.group || '';
    const targets = myGroup
      ? balls.filter((b) => ballGroup(b.id) === myGroup)
      : balls.filter((b) => b.id !== 0 && b.id !== 8);
    const validTargets = targets.length > 0 ? targets : balls.filter((b) => b.id === 8);

    const pockets = [
      { x: 0.02, y: 0.02 },
      { x: POOL_TABLE.length / 2, y: 0.01 },
      { x: POOL_TABLE.length - 0.02, y: 0.02 },
      { x: 0.02, y: POOL_TABLE.width - 0.02 },
      { x: POOL_TABLE.length / 2, y: POOL_TABLE.width - 0.01 },
      { x: POOL_TABLE.length - 0.02, y: POOL_TABLE.width - 0.02 },
    ];

    let place = null;
    let bestCue = { ...cue };
    if (state.ballInHand && !state.isBreak && validTargets.length > 0) {
      const t = validTargets[0];
      let bestP = pockets[0];
      let bestD = Infinity;
      for (const pk of pockets) {
        const d = Math.hypot(pk.x - t.x, pk.y - t.y);
        if (d < bestD) { bestD = d; bestP = pk; }
      }
      const dx = t.x - bestP.x;
      const dy = t.y - bestP.y;
      const dist = Math.hypot(dx, dy) || 1;
      const cand = roundPlace({ x: t.x + (dx / dist) * 0.25, y: t.y + (dy / dist) * 0.25 });
      if (isValidCuePlacement(cand, balls, false)) {
        place = cand;
        bestCue = cand;
      }
    }

    let bestShot = { dx: 1, dy: (Math.random() - 0.5) * 0.1, power: state.isBreak ? 0.92 : 0.65, side: 0, height: 0 };
    if (!state.isBreak && validTargets.length > 0) {
      let bestScore = -Infinity;
      for (const t of validTargets) {
        for (const pk of pockets) {
          const toPktX = pk.x - t.x;
          const toPktY = pk.y - t.y;
          const pktLen = Math.hypot(toPktX, toPktY) || 1;
          const ux = toPktX / pktLen;
          const uy = toPktY / pktLen;
          const ghostX = t.x - ux * 2 * BALL_RADIUS;
          const ghostY = t.y - uy * 2 * BALL_RADIUS;
          const toGhostX = ghostX - bestCue.x;
          const toGhostY = ghostY - bestCue.y;
          const gLen = Math.hypot(toGhostX, toGhostY) || 1;
          const cx = toGhostX / gLen;
          const cy = toGhostY / gLen;
          const cutDot = cx * ux + cy * uy;
          if (cutDot <= 0.18) continue;
          const blocked = balls.some((b) => {
            if (b.id === 0 || b.id === t.id) return false;
            const proj = (b.x - bestCue.x) * cx + (b.y - bestCue.y) * cy;
            if (proj <= 0 || proj >= gLen) return false;
            const perp = Math.abs((b.x - bestCue.x) * (-cy) + (b.y - bestCue.y) * cx);
            return perp < 2.05 * BALL_RADIUS;
          });
          const score = cutDot * 3 - pktLen - (blocked ? 10 : 0);
          if (score > bestScore) {
            bestScore = score;
            bestShot = {
              dx: cx,
              dy: cy,
              power: Math.min(0.85, Math.max(0.36, 0.35 + (gLen + pktLen) * 0.22)),
              side: 0,
              height: 0.1,
            };
          }
        }
      }
      if (bestScore === -Infinity && validTargets[0]) {
        const t = validTargets[0];
        const dx = t.x - bestCue.x;
        const dy = t.y - bestCue.y;
        const len = Math.hypot(dx, dy) || 1;
        bestShot = { dx: dx / len, dy: dy / len, power: 0.55, side: 0, height: 0 };
      }
    }

    executePoolShot(room, state.turnSeat, bestShot, place);
    return false;
  },
  onPlayerLeaveDuringMatch(room, _sid, player) {
    const active = getActiveSeats(room.state);
    if (active.length === 1) {
      room.finishMatch({ winner: active[0], reason: 'Đối thủ rời phòng' });
    } else if (active.length === 0) {
      room.finishMatch({ winner: '', reason: 'Người chơi rời phòng' });
    }
  },
};

// ============================================================================
// 3. CO CA NGUA
// ============================================================================
function cornerAssignments(seats) {
  const sorted = [...seats].sort();
  if (sorted.length === 2) return { [sorted[0]]: 0, [sorted[1]]: 2 };
  if (sorted.length === 3) return { [sorted[0]]: 0, [sorted[1]]: 1, [sorted[2]]: 2 };
  const map = {};
  sorted.forEach((s, idx) => { map[s] = idx; });
  return map;
}

const trackIndexOf = (corner, pos) => (13 * corner + pos) % 52;

function occupantAtTrack(board, trackIdx) {
  for (const [seat, horses] of Object.entries(board.horses)) {
    const c = board.corners[seat];
    if (c === undefined) continue;
    for (let h = 0; h < horses.length; h++) {
      const p = horses[h];
      if (p >= 0 && p <= 50 && trackIndexOf(c, p) === trackIdx) {
        return { seat, horse: h };
      }
    }
  }
  return null;
}

function isCanExit(dice) {
  return dice.length === 1 ? (dice[0] === 1 || dice[0] === 6) : (dice[0] === dice[1] || (dice.includes(1) && dice.includes(6)));
}

function computeCcnLegalMoves(board, seat, dice) {
  const horses = board.horses[seat] || [];
  const myCorner = board.corners[seat];
  if (myCorner === undefined) return [];

  const relaxed = board.ruleset === 'relaxed';
  const sum = dice.reduce((a, b) => a + b, 0);
  const canExit = isCanExit(dice);
  const moves = [];

  for (let h = 0; h < horses.length; h++) {
    const pos = horses[h];

    // Case 1: Inside waiting barn (-1)
    if (pos === -1) {
      if (!canExit) continue;
      const occ = occupantAtTrack(board, trackIndexOf(myCorner, 0));
      if (occ && occ.seat === seat) continue;
      moves.push({ horse: h, to: 0, ...(occ ? { kicks: { seat: occ.seat, horse: occ.horse } } : {}) });
      continue;
    }

    // Case 2: Finished
    if ((relaxed && pos === 57) || (!relaxed && pos === 56)) continue;

    // Relaxed mode movement
    if (relaxed) {
      const to = Math.min(57, pos + sum);
      if (to <= 50) {
        const occ = occupantAtTrack(board, trackIndexOf(myCorner, to));
        if (occ && occ.seat === seat) continue;
        moves.push({ horse: h, to, ...(occ ? { kicks: { seat: occ.seat, horse: occ.horse } } : {}) });
      } else if (to === 57 || !horses.some((op, idx) => idx !== h && op === to)) {
        moves.push({ horse: h, to });
      }
      continue;
    }

    // Classic mode on track (0..49)
    if (pos < 50) {
      const candidates = [];
      if (pos + sum <= 50) {
        candidates.push(pos + sum);
      } else if (dice.length === 2) {
        for (const d of dice) {
          if (pos + d === 50 && !candidates.includes(50)) candidates.push(50);
        }
      }
      for (const to of candidates) {
        let blocked = false;
        for (let step = pos + 1; step < to; step++) {
          if (occupantAtTrack(board, trackIndexOf(myCorner, step))) {
            blocked = true;
            break;
          }
        }
        if (blocked) continue;
        const occ = occupantAtTrack(board, trackIndexOf(myCorner, to));
        if (occ && occ.seat === seat) continue;
        moves.push({ horse: h, to, ...(occ ? { kicks: { seat: occ.seat, horse: occ.horse } } : {}) });
      }
      continue;
    }

    // Classic mode at gate (50): roll single die 1..6 enters stair 50 + d (highest preferred if unobstructed)
    if (pos === 50) {
      const uniqueDesc = [...new Set(dice)].sort((a, b) => b - a);
      for (const d of uniqueDesc) {
        const to = 50 + d;
        let blocked = false;
        for (let step = 51; step <= to; step++) {
          if (horses.some((op, idx) => idx !== h && op === step)) {
            blocked = true;
            break;
          }
        }
        if (!blocked) {
          moves.push({ horse: h, to });
          break; // highest unobstructed die
        }
      }
      continue;
    }

    // Classic mode inside home column (51..55): exact next step roll required
    const needed = pos + 1 - 50;
    if (dice.includes(needed)) {
      const to = pos + 1;
      if (!horses.some((op, idx) => idx !== h && op === to)) {
        moves.push({ horse: h, to });
      }
    }
  }
  return moves;
}

function advanceCcnTurn(room, seat) {
  const state = room.state;
  const meta = getMeta(room);
  const active = getActiveSeats(state).filter((s) => (meta.board.horses[s] || []).length > 0);
  if (active.length === 0) return null;
  const idx = active.indexOf(seat);
  return active[(idx + 1) % active.length];
}

function didWinCcn(board, seat) {
  const horses = board.horses[seat] || [];
  if (horses.length < 4) return false;
  if (board.ruleset === 'relaxed') return horses.every((p) => p === 57);
  return horses.every((p) => p >= 53 && p <= 56);
}

function applyCcnMove(room, seat, move, prefixEvents = []) {
  const state = room.state;
  const meta = getMeta(room);
  const board = meta.board;
  const from = board.horses[seat][move.horse];
  const events = [...prefixEvents];

  if (from === -1) {
    events.push({ kind: 'exit', seat, horse: move.horse });
  } else {
    events.push({ kind: 'hop', seat, horse: move.horse, from, to: move.to });
  }

  let kicked = false;
  if (move.kicks) {
    kicked = true;
    board.horses[move.kicks.seat][move.kicks.horse] = -1;
    events.push({
      kind: 'kick',
      seat,
      horse: move.horse,
      victim: move.kicks.seat,
      victimHorse: move.kicks.horse,
    });
  }

  board.horses[seat][move.horse] = move.to;

  if ((board.ruleset === 'classic' && move.to > 50 && from <= 50) || (board.ruleset === 'relaxed' && move.to === 57)) {
    events.push({ kind: 'home', seat, horse: move.horse });
  }

  state.board = JSON.stringify(board);
  state.legalMoves = '[]';

  if (didWinCcn(board, seat)) {
    events.push({ kind: 'win', seat });
    state.stepSeq += 1;
    state.stepEvents = JSON.stringify(events);
    state.phase = 'over';
    state.winner = seat;
    state.secondsLeft = -1;
    room.finishMatch({ winner: seat, reason: 'Cả 4 ngựa đã về chuồng' });
    return;
  }

  const rolledBonus = state.diceCount === 2 ? meta.dice[0] === meta.dice[1] : meta.dice[0] === 6;
  const extraAllowed = board.ruleset === 'classic'
    ? rolledBonus
    : (rolledBonus || kicked) && meta.extrasThisTurn < 2;

  if (extraAllowed) {
    meta.extrasThisTurn += 1;
    events.push({ kind: 'extraRoll' });
    state.phase = 'roll';
    state.turnSeat = seat;
  } else {
    meta.extrasThisTurn = 0;
    const nextSeat = advanceCcnTurn(room, seat) || seat;
    events.push({ kind: 'turn', seat: nextSeat });
    state.phase = 'roll';
    state.turnSeat = nextSeat;
  }

  state.stepSeq += 1;
  state.stepEvents = JSON.stringify(events);
  state.secondsLeft = 20;
  room.scheduleBotTurnIfNeeded();
}

function executeCcnRoll(room, seat) {
  const state = room.state;
  const meta = getMeta(room);
  const dice = Array.from({ length: state.diceCount || 2 }, () => 1 + Math.floor(Math.random() * 6));
  meta.dice = dice;
  state.dice = JSON.stringify(dice);

  const rollEvent = { kind: 'roll', seat, dice };
  const moves = computeCcnLegalMoves(meta.board, seat, dice);

  if (moves.length === 0) {
    const rolledBonus = state.diceCount === 2 ? dice[0] === dice[1] : dice[0] === 6;
    const keepTurn = meta.board.ruleset === 'classic' ? rolledBonus : rolledBonus && meta.extrasThisTurn < 2;
    const events = [rollEvent, { kind: 'noMove' }];
    if (keepTurn) {
      meta.extrasThisTurn += 1;
      events.push({ kind: 'extraRoll' });
      state.turnSeat = seat;
    } else {
      meta.extrasThisTurn = 0;
      const nextSeat = advanceCcnTurn(room, seat) || seat;
      events.push({ kind: 'turn', seat: nextSeat });
      state.turnSeat = nextSeat;
    }
    state.legalMoves = '[]';
    state.phase = 'roll';
    state.stepSeq += 1;
    state.stepEvents = JSON.stringify(events);
    state.secondsLeft = 20;
    room.scheduleBotTurnIfNeeded();
    return;
  }

  if (moves.length === 1) {
    applyCcnMove(room, seat, moves[0], [rollEvent]);
    return;
  }

  state.legalMoves = JSON.stringify(moves);
  state.phase = 'move';
  state.stepSeq += 1;
  state.stepEvents = JSON.stringify([rollEvent]);
  state.secondsLeft = 20;
  room.scheduleBotTurnIfNeeded();
}

export const coCaNguaEngine = {
  seatPool: () => ['1', '2', '3', '4'],
  applySettings(state, rules) {
    if (rules.ruleset === 'classic' || rules.ruleset === 'relaxed') state.ruleset = rules.ruleset;
    if (rules.diceCount === 1 || rules.diceCount === 2) state.diceCount = rules.diceCount;
  },
  startMatch(room) {
    const state = room.state;
    const meta = getMeta(room);
    clearRoomTimers(meta);
    const active = [];
    for (const [, p] of state.players.entries()) {
      p.left = false;
      active.push(p.seat);
    }
    active.sort();
    const corners = cornerAssignments(active);
    const horses = {};
    state.seats.clear();
    for (const seat of active) {
      const f = getPlayerBySeat(state, seat);
      horses[seat] = [-1, -1, -1, -1];
      const sObj = new CcnSeatState();
      sObj.name = f?.player?.name || `Ghế ${seat}`;
      sObj.gone = false;
      state.seats.set(seat, sObj);
    }

    meta.board = { ruleset: state.ruleset || 'classic', corners, horses };
    meta.dice = Array(state.diceCount || 2).fill(6);
    meta.extrasThisTurn = 0;

    state.game += 1;
    state.board = JSON.stringify(meta.board);
    state.dice = JSON.stringify(meta.dice);
    state.legalMoves = '[]';
    state.stepEvents = '[]';
    state.stepSeq = 0;
    state.winner = '';
    state.endReason = '';
    state.turnSeat = active[0] || '1';
    state.phase = 'roll';
    state.secondsLeft = 20;
  },
  handleAction(room, client, action) {
    const state = room.state;
    const meta = getMeta(room);
    if (state.status !== 'playing') {
      client.send('game:rejected', { reason: 'MATCH_NOT_PLAYING' });
      return;
    }
    const p = state.players.get(client.sessionId);
    if (!p || p.seat !== state.turnSeat) {
      client.send('game:rejected', { reason: 'NOT_YOUR_TURN' });
      return;
    }
    if (action.type === 'ROLL') {
      if (state.phase !== 'roll') {
        client.send('game:rejected', { reason: 'WRONG_PHASE' });
        return;
      }
      executeCcnRoll(room, p.seat);
      return;
    }
    if (action.type === 'MOVE') {
      if (state.phase !== 'move') {
        client.send('game:rejected', { reason: 'WRONG_PHASE' });
        return;
      }
      let moves = [];
      try { moves = JSON.parse(state.legalMoves); } catch {}
      const chosen = moves.find((m) => m.horse === action.horse);
      if (!chosen) {
        client.send('game:rejected', { reason: 'ILLEGAL_MOVE' });
        return;
      }
      applyCcnMove(room, p.seat, chosen, []);
    }
  },
  onTick(room) {
    const state = room.state;
    if (state.status !== 'playing' || state.phase === 'over') return;
    if (state.secondsLeft > 0) {
      state.secondsLeft -= 1;
      if (state.secondsLeft === 0) {
        if (state.phase === 'roll') {
          executeCcnRoll(room, state.turnSeat);
        } else if (state.phase === 'move') {
          let moves = [];
          try { moves = JSON.parse(state.legalMoves); } catch {}
          if (moves.length > 0) applyCcnMove(room, state.turnSeat, moves[0], []);
        }
      }
    }
  },
  stepBots(room) {
    const state = room.state;
    if (state.status !== 'playing' || state.phase === 'over') return false;
    if (!isBotSeat(state, state.turnSeat)) return false;

    if (state.phase === 'roll') {
      executeCcnRoll(room, state.turnSeat);
      return false;
    }
    if (state.phase === 'move') {
      let moves = [];
      try { moves = JSON.parse(state.legalMoves); } catch {}
      if (moves.length > 0) {
        // Priority: kick opponent > enter home > exit barn > advance furthest horse
        moves.sort((a, b) => {
          const score = (m) => (m.kicks ? 100 : 0) + (m.to > 50 ? 60 : 0) + (m.to === 0 ? 40 : 0) + m.to;
          return score(b) - score(a);
        });
        applyCcnMove(room, state.turnSeat, moves[0], []);
      }
    }
    return false;
  },
  onPlayerLeaveDuringMatch(room, _sid, player) {
    const state = room.state;
    const meta = getMeta(room);
    const sObj = state.seats.get(player.seat);
    if (sObj) sObj.gone = true;
    if (meta.board?.horses?.[player.seat]) {
      meta.board.horses[player.seat] = [];
      state.board = JSON.stringify(meta.board);
    }
    const remaining = getActiveSeats(state);
    if (remaining.length === 1) {
      state.phase = 'over';
      state.winner = remaining[0];
      room.finishMatch({ winner: remaining[0], reason: 'Đối thủ rời bàn' });
    } else if (remaining.length === 0) {
      room.finishMatch({ winner: '', reason: 'Người chơi rời bàn' });
    } else if (state.turnSeat === player.seat) {
      const next = advanceCcnTurn(room, player.seat) || remaining[0];
      state.turnSeat = next;
      state.phase = 'roll';
      state.legalMoves = '[]';
      state.stepSeq += 1;
      state.stepEvents = JSON.stringify([{ kind: 'leave', seat: player.seat }, { kind: 'turn', seat: next }]);
      room.scheduleBotTurnIfNeeded();
    }
  },
};
