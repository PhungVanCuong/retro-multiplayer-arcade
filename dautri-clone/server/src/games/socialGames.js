import {
  HoSoMatEntryState,
  HoSoMatSeatState,
  LoToBotState,
  MaSoiEndSeatState,
} from '../../../shared/src/schemas.js';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ======================= 15. MA SOI =======================
const ALL_MA_SOI_ROLES = [
  'soi', 'soi-nguyen', 'soi-tien-tri', 'dan-lang', 'tien-tri', 'tham-tu',
  'bao-ve', 'phu-thuy', 'tho-san', 'gia-lang', 'than-tinh-yeu', 'thay-dong',
  'phap-su-cam', 'thang-kho', 'giao-chu', 'phong-hoa',
];
const UNIQUE_ROLES = ALL_MA_SOI_ROLES.filter((r) => r !== 'soi' && r !== 'dan-lang');
const WOLF_ROLES = new Set(['soi', 'soi-nguyen', 'soi-tien-tri']);

function defaultMaSoiRoles(count) {
  const t = Math.min(14, Math.max(5, Math.round(count)));
  const r = Object.fromEntries(ALL_MA_SOI_ROLES.map((x) => [x, 0]));
  r['tien-tri'] = 1;
  r['bao-ve'] = 1;
  r.soi = t >= 14 ? 4 : t >= 10 ? 3 : t >= 7 ? 2 : 1;
  if (t >= 6) r['phu-thuy'] = 1;
  if (t >= 8) r['tho-san'] = 1;
  if (t >= 9) r['thang-kho'] = 1;
  if (t >= 11) r['thay-dong'] = 1;
  if (t >= 12) r['phap-su-cam'] = 1;
  const used = Object.values(r).reduce((a, b) => a + b, 0);
  r['dan-lang'] = Math.max(0, t - used);
  return r;
}

function syncRoleCounts(room, counts) {
  room.state.roleCounts.clear();
  for (const r of ALL_MA_SOI_ROLES) room.state.roleCounts.set(r, counts[r] || 0);
}

function maSoiPlayerBySeat(room, seat) {
  return [...room.state.players.values()].find((p) => p.seat === seat);
}

function sendMaSoiPrivate(room) {
  const rt = room._ms;
  if (!rt) return;
  for (const [sid, p] of room.state.players.entries()) {
    if (sid.startsWith('bot-')) continue;
    const client = room.clients.find((c) => c.sessionId === sid);
    if (!client) continue;
    const seat = p.seat;
    const role = rt.roles.get(seat) || 'dan-lang';
    const isWolf = WOLF_ROLES.has(role);
    const priv = rt.priv.get(seat) || {};
    client.send('ma_soi:private', {
      game: room.state.game,
      revision: rt.rev,
      role,
      target: rt.nightActions.get(seat) || '',
      wolves: isWolf ? [...rt.roles.entries()].filter(([, r]) => WOLF_ROLES.has(r)).map(([s]) => s) : [],
      wolfSeerResults: isWolf ? rt.wolfSeerResults : {},
      seerResults: role === 'tien-tri' ? priv.seerResults || {} : {},
      seerLog: priv.seerLog || [],
      wolfSeerLog: isWolf ? rt.wolfSeerLog : [],
      notes: priv.notes || [],
      detectivePicks: priv.detectivePicks || [],
      detectiveResults: priv.detectiveResults || [],
      side: priv.side || null,
      lovers: rt.lovers.includes(seat) ? rt.lovers : [],
      cupidPicks: role === 'than-tinh-yeu' ? rt.lovers : [],
      cult: role === 'giao-chu' ? [seat, ...rt.cult] : [],
      cultLeader: role === 'giao-chu' ? seat : rt.cult.includes(seat) ? rt.cultLeader : null,
      cultJoined: priv.cultJoined || null,
      cultRefused: priv.cultRefused || [],
      cultLapsed: false,
      doused: role === 'phong-hoa' ? [...rt.doused] : [],
      dousedNews: false,
      igniteArmed: priv.igniteArmed ?? null,
      witchVictim: role === 'phu-thuy' && room.state.phase === 'witch' ? rt.witchVictim || null : null,
      potions: role === 'phu-thuy' ? { heal: rt.witchHeal, poison: rt.witchPoison } : null,
    });
  }
}

function checkMaSoiWin(room) {
  const rt = room._ms;
  const alive = [...room.state.players.values()].filter((p) => p.inGame && p.alive);
  const wolvesAlive = alive.filter((p) => WOLF_ROLES.has(rt.roles.get(p.seat)));
  const othersAlive = alive.filter((p) => !WOLF_ROLES.has(rt.roles.get(p.seat)));

  let team = '';
  if (rt.lovers.length === 2 && alive.length === 2 && rt.lovers.every((s) => alive.some((p) => p.seat === s))) {
    const r0 = WOLF_ROLES.has(rt.roles.get(rt.lovers[0]));
    const r1 = WOLF_ROLES.has(rt.roles.get(rt.lovers[1]));
    if (r0 !== r1) team = 'lovers';
  }
  if (!team && rt.cultLeader && alive.some((p) => p.seat === rt.cultLeader)) {
    const nonCult = alive.filter((p) => p.seat !== rt.cultLeader && !rt.cult.includes(p.seat));
    if (nonCult.length === 0 && alive.length >= 2) team = 'cult';
  }
  if (!team && rt.arsonistAlive && wolvesAlive.length === 0 && alive.length <= 2) {
    if (alive.some((p) => rt.roles.get(p.seat) === 'phong-hoa')) team = 'arsonist';
  }
  if (!team && wolvesAlive.length === 0) team = 'village';
  if (!team && wolvesAlive.length >= othersAlive.length) team = 'wolves';

  if (!team) return false;
  endMaSoi(room, team);
  return true;
}

function endMaSoi(room, team) {
  const rt = room._ms;
  room.state.winnerTeam = team;
  room.state.phase = 'ended';
  room.state.secondsLeft = -1;
  room.state.endSeats.clear();

  let firstWinner = '';
  for (const p of room.state.players.values()) {
    if (!p.inGame) continue;
    const role = rt.roles.get(p.seat) || 'dan-lang';
    p.revealedRole = role;
    const won =
      (team === 'wolves' && WOLF_ROLES.has(role)) ||
      (team === 'village' && !WOLF_ROLES.has(role) && !['thang-kho', 'giao-chu', 'phong-hoa'].includes(role)) ||
      (team === 'fool' && role === 'thang-kho') ||
      (team === 'lovers' && rt.lovers.includes(p.seat)) ||
      (team === 'cult' && (p.seat === rt.cultLeader || rt.cult.includes(p.seat))) ||
      (team === 'arsonist' && role === 'phong-hoa');
    p.winner = won;
    if (won && !firstWinner) firstWinner = p.seat;

    const es = new MaSoiEndSeatState();
    es.role = role;
    es.alive = p.alive;
    es.winner = won;
    room.state.endSeats.set(p.seat, es);
  }
  rt.rev++;
  sendMaSoiPrivate(room);
  room.finishMatch({ winner: firstWinner, reason: `team:${team}` });
}

function killMaSoiPlayer(room, seat, fromHang = false) {
  const rt = room._ms;
  const p = maSoiPlayerBySeat(room, seat);
  if (!p || !p.alive) return;
  p.alive = false;
  const role = rt.roles.get(seat);
  if (role === 'phong-hoa') rt.arsonistAlive = false;
  if (room.state.revealRoles === 'all' || (room.state.revealRoles === 'hanged' && fromHang)) {
    p.revealedRole = role;
  }
  if (role === 'tho-san') rt.pendingHunter = seat;
  if (rt.lovers.includes(seat)) {
    const partner = rt.lovers.find((x) => x !== seat);
    if (partner) killMaSoiPlayer(room, partner, false);
  }
}

function startNightPhase(room) {
  const rt = room._ms;
  room.state.day += 1;
  room.state.phase = 'night';
  room.state.secondsLeft = room.state.nightSeconds || 30;
  room.state.deaths.clear();
  room.state.hanged = '';
  room.state.hunterSeat = '';
  rt.nightActions.clear();
  rt.curseArmed = false;
  rt.igniteArmed = false;
  rt.witchVictim = '';
  rt.witchHealTarget = '';
  rt.witchPoisonTarget = '';
  for (const p of room.state.players.values()) {
    p.silenced = false;
    p.readyToVote = false;
    p.ballot = '';
  }
  rt.rev++;
  sendMaSoiPrivate(room);
}

function processNightIntoWitchOrDawn(room) {
  const rt = room._ms;
  const wolves = [...room.state.players.values()].filter((p) => p.alive && WOLF_ROLES.has(rt.roles.get(p.seat)));
  const votes = new Map();
  for (const w of wolves) {
    const role = rt.roles.get(w.seat);
    if (role === 'soi-tien-tri' && wolves.length > 1) continue;
    const t = rt.nightActions.get(w.seat);
    if (t) votes.set(t, (votes.get(t) ?? 0) + 1);
  }
  let topTarget = '';
  let bestC = 0;
  for (const [t, c] of votes) {
    if (c > bestC) { bestC = c; topTarget = t; }
  }

  // Resolve seers/guard/detective/cult/silencer/arsonist
  for (const p of room.state.players.values()) {
    if (!p.alive) continue;
    const role = rt.roles.get(p.seat);
    const t = rt.nightActions.get(p.seat);
    const priv = rt.priv.get(p.seat) || {};
    if (role === 'tien-tri' && t) {
      const isW = WOLF_ROLES.has(rt.roles.get(t));
      priv.seerResults = { ...(priv.seerResults || {}), [t]: isW };
      priv.seerLog = [...(priv.seerLog || []), { seat: t, wolf: isW, night: room.state.day }];
    } else if (role === 'soi-tien-tri' && t) {
      const targetRole = rt.roles.get(t) || 'dan-lang';
      rt.wolfSeerResults[t] = targetRole;
      rt.wolfSeerLog.push({ seat: t, role: targetRole, night: room.state.day });
    } else if (role === 'tham-tu' && (priv.detectivePicks?.length === 2)) {
      const [a, b] = priv.detectivePicks;
      const teamA = WOLF_ROLES.has(rt.roles.get(a)) ? 'wolves' : 'village';
      const teamB = WOLF_ROLES.has(rt.roles.get(b)) ? 'wolves' : 'village';
      priv.detectiveResults = [...(priv.detectiveResults || []), { seats: [a, b], same: teamA === teamB, night: room.state.day }];
      priv.detectivePicks = [];
    } else if (role === 'bao-ve') {
      rt.guarded = t || '';
      rt.guardedLast = rt.guarded;
      if (t) priv.notes = [...(priv.notes || []), { kind: 'guard', day: room.state.day, targets: [t] }];
    } else if (role === 'phap-su-cam' && t) {
      rt.silencedNext = t;
      rt.silencedLast = t;
      priv.notes = [...(priv.notes || []), { kind: 'silence', day: room.state.day, targets: [t] }];
    } else if (role === 'giao-chu' && room.state.day % 2 === 0 && t) {
      const tr = rt.roles.get(t);
      const joined = !WOLF_ROLES.has(tr);
      if (joined && !rt.cult.includes(t)) {
        rt.cult.push(t);
        const tp = rt.priv.get(t) || {};
        tp.cultJoined = t;
        rt.priv.set(t, tp);
      } else if (!joined) {
        priv.cultRefused = [...(priv.cultRefused || []), t];
      }
      priv.notes = [...(priv.notes || []), { kind: 'recruit', day: room.state.day, targets: [t], joined }];
    } else if (role === 'phong-hoa') {
      if (rt.igniteArmed) {
        for (const ds of rt.doused) rt.nightKills.add(ds);
        priv.notes = [...(priv.notes || []), { kind: 'ignite', day: room.state.day, targets: [...rt.doused] }];
        rt.doused.clear();
      } else if (t) {
        rt.doused.add(t);
        priv.notes = [...(priv.notes || []), { kind: 'douse', day: room.state.day, targets: [t] }];
      }
    }
    rt.priv.set(p.seat, priv);
  }

  let victim = topTarget && topTarget !== rt.guarded ? topTarget : '';
  if (victim && rt.roles.get(victim) === 'gia-lang' && !rt.elderHit) {
    rt.elderHit = true;
    victim = '';
  }
  rt.witchVictim = victim;

  const witchAlive = [...room.state.players.values()].some(
    (p) => p.alive && rt.roles.get(p.seat) === 'phu-thuy' && (rt.witchHeal || rt.witchPoison),
  );
  if (witchAlive) {
    const witchSeat = [...room.state.players.values()].find((p) => p.alive && rt.roles.get(p.seat) === 'phu-thuy')?.seat;
    if (witchSeat) {
      const wp = rt.priv.get(witchSeat) || {};
      wp.notes = [...(wp.notes || []), { kind: 'bite', day: room.state.day, targets: victim ? [victim] : [] }];
      rt.priv.set(witchSeat, wp);
    }
    room.state.phase = 'witch';
    room.state.secondsLeft = 12;
    rt.rev++;
    sendMaSoiPrivate(room);
    return;
  }

  resolveDawn(room);
}

function resolveDawn(room) {
  const rt = room._ms;
  const deaths = new Set(rt.nightKills);
  rt.nightKills.clear();

  if (rt.witchVictim) {
    if (rt.curseArmed && !rt.witchHealTarget) {
      rt.curseUsed = true;
      rt.roles.set(rt.witchVictim, 'soi');
    } else if (rt.witchHealTarget !== rt.witchVictim) {
      deaths.add(rt.witchVictim);
    }
  }
  if (rt.witchPoisonTarget) deaths.add(rt.witchPoisonTarget);

  if (rt.silencedNext) {
    const sp = maSoiPlayerBySeat(room, rt.silencedNext);
    if (sp && sp.alive) sp.silenced = true;
    rt.silencedNext = '';
  }

  room.state.deaths.clear();
  for (const d of deaths) {
    killMaSoiPlayer(room, d, false);
    room.state.deaths.push(d);
  }

  if (rt.pendingHunter) {
    room.state.phase = 'hunter';
    room.state.hunterSeat = rt.pendingHunter;
    room.state.secondsLeft = 15;
    rt.rev++;
    sendMaSoiPrivate(room);
    return;
  }

  if (checkMaSoiWin(room)) return;
  room.state.phase = 'dawn';
  room.state.secondsLeft = 4;
  rt.rev++;
  sendMaSoiPrivate(room);
}

function resolveMaSoiVote(room) {
  const rt = room._ms;
  const counts = new Map();
  for (const p of room.state.players.values()) {
    if (p.inGame && p.alive && p.ballot && p.ballot !== 'skip') {
      const weight = room.state.chief === p.seat ? 2 : 1;
      counts.set(p.ballot, (counts.get(p.ballot) ?? 0) + weight);
    }
  }
  let top = 0;
  let tied = [];
  for (const [seat, c] of counts) {
    if (c > top) { top = c; tied = [seat]; }
    else if (c === top) tied.push(seat);
  }
  room.state.hanged = tied.length === 1 && top > 0 ? tied[0] : '';
  if (room.state.hanged) {
    const role = rt.roles.get(room.state.hanged);
    if (role === 'thang-kho') {
      killMaSoiPlayer(room, room.state.hanged, true);
      endMaSoi(room, 'fool');
      return;
    }
    killMaSoiPlayer(room, room.state.hanged, true);
  }

  if (rt.pendingHunter) {
    room.state.phase = 'hunter';
    room.state.hunterSeat = rt.pendingHunter;
    room.state.secondsLeft = 15;
    rt.rev++;
    sendMaSoiPrivate(room);
    return;
  }

  if (checkMaSoiWin(room)) return;
  room.state.phase = 'verdict';
  room.state.secondsLeft = 4;
  rt.rev++;
  sendMaSoiPrivate(room);
}

export const maSoiEngine = {
  seatPool: () => ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14'],

  applySettings(state, s) {
    if (!s) return;
    if (s.roles && typeof s.roles === 'object') {
      state.roleCounts.clear();
      for (const r of ALL_MA_SOI_ROLES) {
        state.roleCounts.set(r, Number(s.roles[r] || 0));
      }
    }
    if (typeof s.autoRoles === 'boolean') state.autoRoles = s.autoRoles;
    if ([60, 90, 120, 180, 240, 300, 600].includes(s.discussSeconds)) state.discussSeconds = s.discussSeconds;
    if ([20, 30, 45, 60, 90].includes(s.voteSeconds)) state.voteSeconds = s.voteSeconds;
    if ([20, 30, 40, 60].includes(s.nightSeconds)) state.nightSeconds = s.nightSeconds;
    if (['all', 'hanged', 'none'].includes(s.revealRoles)) state.revealRoles = s.revealRoles;
    if (typeof s.nightChat === 'boolean') state.nightChat = s.nightChat;
    if (typeof s.chief === 'boolean') state.chiefRule = s.chief;
  },

  sendPrivate(room) {
    sendMaSoiPrivate(room);
  },

  startMatch(room) {
    const players = [...room.state.players.values()].sort((a, b) => Number(a.seat) - Number(b.seat));
    const counts = room.state.autoRoles || room.state.roleCounts.size === 0
      ? defaultMaSoiRoles(players.length)
      : Object.fromEntries(ALL_MA_SOI_ROLES.map((r) => [r, room.state.roleCounts.get(r) || 0]));
    syncRoleCounts(room, counts);

    const roleBag = [];
    for (const r of ALL_MA_SOI_ROLES) {
      for (let i = 0; i < (counts[r] || 0); i++) roleBag.push(r);
    }
    while (roleBag.length < players.length) roleBag.push('dan-lang');
    const assigned = shuffle(roleBag).slice(0, players.length);

    const roleMap = new Map();
    const privMap = new Map();
    let cultLeader = null;
    let arsonistAlive = false;

    players.forEach((p, idx) => {
      const r = assigned[idx];
      roleMap.set(p.seat, r);
      privMap.set(p.seat, {});
      if (r === 'giao-chu') cultLeader = p.seat;
      if (r === 'phong-hoa') arsonistAlive = true;
      p.inGame = true;
      p.alive = true;
      p.revealedRole = '';
      p.readyToVote = false;
      p.ballot = '';
      p.silenced = false;
      p.winner = false;
    });

    room._ms = {
      roles: roleMap,
      priv: privMap,
      nightActions: new Map(),
      wolfSeerResults: {},
      wolfSeerLog: [],
      lovers: [],
      cult: [],
      cultLeader,
      doused: new Set(),
      arsonistAlive,
      witchHeal: true,
      witchPoison: true,
      witchVictim: '',
      witchHealTarget: '',
      witchPoisonTarget: '',
      nightKills: new Set(),
      guarded: '',
      silencedNext: '',
      elderHit: false,
      curseArmed: false,
      curseUsed: false,
      igniteArmed: false,
      pendingHunter: '',
      rev: 1,
    };

    room.state.game += 1;
    room.state.day = 0;
    room.state.phase = 'reveal';
    room.state.secondsLeft = 5;
    room.state.deaths.clear();
    room.state.hanged = '';
    room.state.hunterSeat = '';
    room.state.chief = '';
    room.state.badgeSeat = '';
    room.state.winnerTeam = '';
    room.state.endSeats.clear();
    sendMaSoiPrivate(room);
  },

  handleAction(room, client, action, forcedSeat = null) {
    if (action?.type === 'REQUEST_PRIVATE') return sendMaSoiPrivate(room);
    if (room.state.status !== 'playing') return;
    const player = forcedSeat
      ? maSoiPlayerBySeat(room, forcedSeat)
      : room.findPlayer(client?.sessionId);
    if (!player || !player.inGame) return;
    const rt = room._ms;
    const role = rt.roles.get(player.seat);
    const priv = rt.priv.get(player.seat) || {};

    if (action.type === 'NIGHT_TARGET') {
      if (room.state.phase !== 'night' || !player.alive) return;
      const t = action.seat ? String(action.seat) : '';
      if (role === 'than-tinh-yeu' && room.state.day === 1) {
        if (!t) rt.lovers = [];
        else if (!rt.lovers.includes(t) && rt.lovers.length < 2) rt.lovers.push(t);
        if (rt.lovers.length === 2) {
          priv.notes = [...(priv.notes || []), { kind: 'pair', day: 1, targets: [...rt.lovers] }];
          rt.priv.set(player.seat, priv);
        }
      } else if (role === 'tham-tu') {
        if (!t) priv.detectivePicks = [];
        else if (!(priv.detectivePicks || []).includes(t)) {
          priv.detectivePicks = [...(priv.detectivePicks || []), t].slice(-2);
        }
        rt.priv.set(player.seat, priv);
      } else {
        rt.nightActions.set(player.seat, t);
      }
      rt.rev++;
      sendMaSoiPrivate(room);
      return;
    }

    if (action.type === 'CURSE') {
      if (role === 'soi-nguyen' && !rt.curseUsed) rt.curseArmed = Boolean(action.armed);
      rt.rev++;
      sendMaSoiPrivate(room);
      return;
    }

    if (action.type === 'IGNITE') {
      if (role === 'phong-hoa') {
        rt.igniteArmed = Boolean(action.armed);
        priv.igniteArmed = rt.igniteArmed;
        rt.priv.set(player.seat, priv);
      }
      rt.rev++;
      sendMaSoiPrivate(room);
      return;
    }

    if (action.type === 'WITCH') {
      if (room.state.phase !== 'witch' || role !== 'phu-thuy' || !player.alive) return;
      if (action.heal && rt.witchHeal && rt.witchVictim) {
        rt.witchHeal = false;
        rt.witchHealTarget = rt.witchVictim;
        priv.notes = [...(priv.notes || []), { kind: 'heal', day: room.state.day, targets: [rt.witchVictim] }];
        rt.priv.set(player.seat, priv);
      }
      if (action.poison && rt.witchPoison) {
        rt.witchPoison = false;
        rt.witchPoisonTarget = String(action.poison);
        priv.notes = [...(priv.notes || []), { kind: 'poison', day: room.state.day, targets: [rt.witchPoisonTarget] }];
        rt.priv.set(player.seat, priv);
      }
      resolveDawn(room);
      return;
    }

    if (action.type === 'HUNTER_SHOOT') {
      if (room.state.phase !== 'hunter' || player.seat !== room.state.hunterSeat) return;
      const target = action.seat ? String(action.seat) : '';
      rt.pendingHunter = '';
      room.state.hunterSeat = '';
      if (target) {
        killMaSoiPlayer(room, target, false);
        room.state.deaths.push(target);
      }
      if (checkMaSoiWin(room)) return;
      if (room.state.hanged) {
        startNightPhase(room);
      } else {
        room.state.phase = 'day';
        room.state.secondsLeft = room.state.discussSeconds || 120;
      }
      return;
    }

    if (action.type === 'READY_TO_VOTE') {
      if (room.state.phase !== 'day' || !player.alive) return;
      player.readyToVote = Boolean(action.ready);
      const alive = [...room.state.players.values()].filter((p) => p.inGame && p.alive);
      if (alive.every((p) => p.readyToVote)) {
        room.state.phase = 'vote';
        room.state.secondsLeft = room.state.voteSeconds || 45;
      }
      return;
    }

    if (action.type === 'VOTE') {
      if (room.state.phase !== 'vote' || !player.alive) return;
      player.ballot = action.ballot ? String(action.ballot) : 'skip';
      const alive = [...room.state.players.values()].filter((p) => p.inGame && p.alive);
      if (alive.every((p) => p.ballot)) resolveMaSoiVote(room);
      return;
    }

    if (action.type === 'PASS_BADGE') {
      if (room.state.phase === 'badge' && player.seat === room.state.badgeSeat) {
        room.state.chief = String(action.seat || '');
        room.state.badgeSeat = '';
        room.state.phase = 'day';
        room.state.secondsLeft = room.state.discussSeconds || 120;
      }
    }
  },

  onTick(room) {
    if (room.state.status !== 'playing') return;
    if (room.state.secondsLeft > 0) room.state.secondsLeft--;
    if (room.state.secondsLeft === 0) {
      const ph = room.state.phase;
      if (ph === 'reveal') return startNightPhase(room);
      if (ph === 'night') return processNightIntoWitchOrDawn(room);
      if (ph === 'witch') return resolveDawn(room);
      if (ph === 'dawn') {
        room.state.phase = 'day';
        room.state.secondsLeft = room.state.discussSeconds || 120;
        return;
      }
      if (ph === 'hunter') return this.handleAction(room, null, { type: 'HUNTER_SHOOT', seat: '' }, room.state.hunterSeat);
      if (ph === 'day') {
        room.state.phase = 'vote';
        room.state.secondsLeft = room.state.voteSeconds || 45;
        return;
      }
      if (ph === 'vote') return resolveMaSoiVote(room);
      if (ph === 'verdict') return startNightPhase(room);
    }
  },

  stepBots(room) {
    if (room.state.status !== 'playing') return;
    const rt = room._ms;
    const ph = room.state.phase;
    const aliveEntries = [...room.state.players.entries()].filter(([, p]) => p.inGame && p.alive);
    const alive = aliveEntries.map(([, p]) => p);

    if (ph === 'night') {
      for (const [sid, p] of aliveEntries) {
        if (!sid.startsWith('bot-') || rt.nightActions.has(p.seat)) continue;
        const targets = alive.filter((x) => x.seat !== p.seat);
        const role = rt.roles.get(p.seat);
        if (WOLF_ROLES.has(role)) {
          const nonWolves = targets.filter((x) => !WOLF_ROLES.has(rt.roles.get(x.seat)));
          const pick = nonWolves[Math.floor(Math.random() * nonWolves.length)];
          if (pick) this.handleAction(room, null, { type: 'NIGHT_TARGET', seat: pick.seat }, p.seat);
        } else if (['tien-tri', 'bao-ve', 'phap-su-cam', 'giao-chu', 'phong-hoa'].includes(role)) {
          const pick = targets[Math.floor(Math.random() * targets.length)];
          if (pick) this.handleAction(room, null, { type: 'NIGHT_TARGET', seat: pick.seat }, p.seat);
        }
      }
    } else if (ph === 'witch') {
      const witchEntry = aliveEntries.find(([sid, p]) => sid.startsWith('bot-') && rt.roles.get(p.seat) === 'phu-thuy');
      if (witchEntry) this.handleAction(room, null, { type: 'WITCH' }, witchEntry[1].seat);
    } else if (ph === 'hunter') {
      const hEntry = [...room.state.players.entries()].find(([, p]) => p.seat === room.state.hunterSeat);
      if (hEntry && hEntry[0].startsWith('bot-')) {
        const pick = alive[Math.floor(Math.random() * alive.length)];
        this.handleAction(room, null, { type: 'HUNTER_SHOOT', seat: pick?.seat || '' }, hEntry[1].seat);
      }
    } else if (ph === 'day') {
      for (const [sid, p] of aliveEntries) {
        if (sid.startsWith('bot-') && !p.readyToVote) {
          this.handleAction(room, null, { type: 'READY_TO_VOTE', ready: true }, p.seat);
        }
      }
    } else if (ph === 'vote') {
      for (const [sid, p] of aliveEntries) {
        if (sid.startsWith('bot-') && !p.ballot) {
          const role = rt.roles.get(p.seat);
          const pool = targetsForBotVote(alive, p.seat, role, rt);
          const pick = pool[Math.floor(Math.random() * pool.length)];
          this.handleAction(room, null, { type: 'VOTE', ballot: pick?.seat || 'skip' }, p.seat);
        }
      }
    }
  },
};

function targetsForBotVote(alive, mySeat, myRole, rt) {
  const others = alive.filter((x) => x.seat !== mySeat);
  if (WOLF_ROLES.has(myRole)) return others.filter((x) => !WOLF_ROLES.has(rt.roles.get(x.seat)));
  return others;
}

// ======================= 13. HO SO MAT (CLUEDO) =======================
const HSM_SUSPECTS = ['huong', 'phuc', 'lan', 'ngan', 'minh', 'quan'];
const HSM_PLACES = ['phong-khach', 'ham-ruou', 'nha-kinh', 'phong-tranh', 'bep', 'ban-cong', 'gac-xep', 'phong-piano', 'vuon-thong'];
const HSM_WEAPONS = ['am-tra', 'keo', 'khan-lua', 'tuong-dong', 'ong-tiem', 'ruou-vang'];

function hsmRow(room, seat) {
  return [...room.state.table].find((s) => s.seat === seat);
}

function sendHsmPrivate(room) {
  const rt = room._hsm;
  if (!rt) return;
  for (const [sid, p] of room.state.players.entries()) {
    if (sid.startsWith('bot-')) continue;
    const client = room.clients.find((c) => c.sessionId === sid);
    if (!client) continue;
    const seat = p.seat;
    client.send('ho-so-mat:private', {
      game: room.state.game,
      hand: rt.hands.get(seat) ?? [],
      seen: rt.seen.get(seat) ?? [],
      shownByMe: rt.shownByMe.get(seat) ?? [],
      toShow: room.state.phase === 'show' && room.state.responder === seat ? rt.toShow : null,
    });
  }
}

function advanceHsmTurn(room) {
  const rt = room._hsm;
  const rows = [...room.state.table];
  const active = rows.filter((r) => !r.accused);
  if (active.length === 0) {
    room.state.answerSuspect = rt.answer.suspect;
    room.state.answerPlace = rt.answer.place;
    room.state.answerWeapon = rt.answer.weapon;
    room.state.secondsLeft = -1;
    room.finishMatch({ winner: '', reason: 'all-failed' });
    return;
  }
  if (active.length === 1) {
    const w = active[0].seat;
    room.state.winner = w;
    room.state.answerSuspect = rt.answer.suspect;
    room.state.answerPlace = rt.answer.place;
    room.state.answerWeapon = rt.answer.weapon;
    room.state.secondsLeft = -1;
    room.finishMatch({ winner: w, reason: 'last-investigator' });
    return;
  }

  const idx = rows.findIndex((r) => r.seat === room.state.currentSeat);
  for (let i = 1; i <= rows.length; i++) {
    const next = rows[(idx + i) % rows.length];
    if (!next.accused) {
      room.state.currentSeat = next.seat;
      break;
    }
  }
  room.state.phase = 'turn';
  room.state.suggested = false;
  room.state.responder = '';
  room.state.activity = '';
  room.state.turnCount += 1;
  room.state.secondsLeft = room.state.turnSeconds || 45;
  room.state.revision += 1;
  sendHsmPrivate(room);
}

export const hoSoMatEngine = {
  seatPool: () => ['1', '2', '3', '4', '5', '6'],
  hasNativeBots: true,
  needsContinuousBotPoll: true,

  applySettings(state, s) {
    if (s && [30, 45, 60, 90].includes(s.turnSeconds)) state.turnSeconds = s.turnSeconds;
  },

  sendPrivate(room) {
    sendHsmPrivate(room);
  },

  startMatch(room) {
    room.state.table.clear();
    room.state.history.clear();
    room.state.cards.clear();
    room.state.open.clear();
    room.state.introReady.clear();

    const humans = [...room.state.players.values()];
    const bots = [...room.state.bots];
    while (humans.length + bots.length < 3) {
      const id = `bot-${bots.length + 1}`;
      bots.push(id);
      room.state.bots.push(id);
    }

    const seats = [];
    humans.forEach((p) => seats.push({ seat: p.seat, name: p.name, bot: false }));
    let bIdx = 0;
    while (seats.length < 6 && bIdx < bots.length) {
      const seat = this.seatPool().find((s) => !seats.some((x) => x.seat === s));
      if (!seat) break;
      seats.push({ seat, name: `Thám tử ${bIdx + 1}`, bot: true });
      bIdx++;
    }
    seats.sort((a, b) => Number(a.seat) - Number(b.seat));

    const suspects = shuffle(HSM_SUSPECTS);
    const places = shuffle(HSM_PLACES);
    const weapons = shuffle(HSM_WEAPONS);
    const answer = { suspect: suspects[0], place: places[0], weapon: weapons[0] };

    const allCards = [...suspects, ...places, ...weapons];
    allCards.forEach((c) => room.state.cards.push(c));

    const rem = shuffle([...suspects.slice(1), ...places.slice(1), ...weapons.slice(1)]); // 18 cards
    const perPlayer = Math.floor(rem.length / seats.length);
    const extra = rem.length % seats.length;

    const hands = new Map();
    const seen = new Map();
    const shownByMe = new Map();

    let offset = 0;
    seats.forEach((entry) => {
      const hand = rem.slice(offset, offset + perPlayer);
      offset += perPlayer;
      hands.set(entry.seat, hand);
      seen.set(entry.seat, []);
      shownByMe.set(entry.seat, []);

      const row = new HoSoMatSeatState();
      row.seat = entry.seat;
      row.name = entry.name;
      row.bot = entry.bot;
      row.cards = hand.length;
      row.accused = false;
      row.left = false;
      room.state.table.push(row);
    });

    if (extra > 0) {
      for (const c of rem.slice(offset)) room.state.open.push(c);
    }

    room._hsm = { answer, hands, seen, shownByMe, toShow: null, pendingEntry: null };
    room.state.game += 1;
    room.state.winner = '';
    room.state.answerSuspect = '';
    room.state.answerPlace = '';
    room.state.answerWeapon = '';
    room.state.phase = 'intro';
    room.state.currentSeat = seats[0].seat;
    room.state.responder = '';
    room.state.suggested = false;
    room.state.turnCount = 0;
    room.state.secondsLeft = 8;
    for (const s of seats) if (s.bot) room.state.introReady.push(s.seat);
    room.state.revision += 1;
    sendHsmPrivate(room);
  },

  handleAction(room, client, action, forcedSeat = null) {
    if (action?.type === 'ADD_BOT') {
      if (room.state.status === 'waiting' && room.state.players.size + room.state.bots.length < 6) {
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
    if (action?.type === 'REQUEST_PRIVATE') return sendHsmPrivate(room);
    if (room.state.status !== 'playing') return;
    const seat = forcedSeat || room.findPlayer(client?.sessionId)?.seat;
    if (!seat) return;
    const rt = room._hsm;

    if (action.type === 'READY') {
      if (room.state.phase !== 'intro') return;
      if (![...room.state.introReady].includes(seat)) room.state.introReady.push(seat);
      const humans = [...room.state.table].filter((r) => !r.bot);
      if (humans.every((r) => [...room.state.introReady].includes(r.seat))) {
        room.state.phase = 'turn';
        room.state.secondsLeft = room.state.turnSeconds || 45;
        room.state.revision += 1;
      }
      return;
    }

    if (action.type === 'ACTIVITY') {
      if (seat === room.state.currentSeat) room.state.activity = String(action.activity || '');
      return;
    }

    if (action.type === 'SHOW') {
      if (room.state.phase !== 'show' || seat !== room.state.responder) return;
      const card = String(action.card || '');
      if (!rt.toShow?.options?.includes(card)) return;
      const asker = room.state.currentSeat;
      const entry = room.state.history[rt.toShow.index];
      if (entry) entry.shownBy = seat;

      rt.seen.get(asker)?.push({ index: rt.toShow.index, by: seat, card });
      rt.shownByMe.get(seat)?.push({ to: asker, card });
      rt.toShow = null;
      room.state.phase = 'turn';
      room.state.responder = '';
      room.state.revision += 1;
      sendHsmPrivate(room);
      return;
    }

    if (room.state.phase !== 'turn' || seat !== room.state.currentSeat) return;

    if (action.type === 'SUGGEST') {
      if (room.state.suggested) return;
      const { suspect, place, weapon } = action.guess || {};
      if (!suspect || !place || !weapon) return;
      room.state.suggested = true;
      room.state.activity = '';

      const rows = [...room.state.table];
      const idx = rows.findIndex((r) => r.seat === seat);
      const passed = [];
      let foundSeat = '';
      let options = [];

      for (let i = 1; i < rows.length; i++) {
        const cand = rows[(idx + i) % rows.length];
        const hand = rt.hands.get(cand.seat) ?? [];
        const matches = [suspect, place, weapon].filter((c) => hand.includes(c));
        if (matches.length > 0) {
          foundSeat = cand.seat;
          options = matches;
          break;
        }
        passed.push(cand.seat);
      }

      const entry = new HoSoMatEntryState();
      entry.kind = 'suggest';
      entry.by = seat;
      entry.suspect = suspect;
      entry.place = place;
      entry.weapon = weapon;
      for (const ps of passed) entry.passed.push(ps);
      entry.shownBy = '';
      const entryIndex = room.state.history.length;
      room.state.history.push(entry);

      if (foundSeat) {
        room.state.phase = 'show';
        room.state.responder = foundSeat;
        rt.toShow = { index: entryIndex, options };
        room.state.secondsLeft = Math.min(20, room.state.turnSeconds || 45);
      }
      room.state.revision += 1;
      sendHsmPrivate(room);
      return;
    }

    if (action.type === 'ACCUSE') {
      const row = hsmRow(room, seat);
      if (!row || row.accused) return;
      const { suspect, place, weapon } = action.guess || {};
      const right = suspect === rt.answer.suspect && place === rt.answer.place && weapon === rt.answer.weapon;

      const entry = new HoSoMatEntryState();
      entry.kind = 'accuse';
      entry.by = seat;
      entry.suspect = suspect || '';
      entry.place = place || '';
      entry.weapon = weapon || '';
      entry.right = right;
      room.state.history.push(entry);

      if (right) {
        room.state.winner = seat;
        room.state.answerSuspect = rt.answer.suspect;
        room.state.answerPlace = rt.answer.place;
        room.state.answerWeapon = rt.answer.weapon;
        room.state.secondsLeft = -1;
        room.finishMatch({ winner: seat, reason: 'solved' });
        return;
      }
      row.accused = true;
      advanceHsmTurn(room);
      return;
    }

    if (action.type === 'END_TURN') {
      advanceHsmTurn(room);
    }
  },

  onTick(room) {
    if (room.state.status !== 'playing') return;
    if (room.state.secondsLeft > 0) room.state.secondsLeft--;
    if (room.state.secondsLeft === 0) {
      if (room.state.phase === 'intro') {
        room.state.phase = 'turn';
        room.state.secondsLeft = room.state.turnSeconds || 45;
        room.state.revision += 1;
        return;
      }
      if (room.state.phase === 'show') {
        const card = room._hsm?.toShow?.options?.[0];
        if (card) return this.handleAction(room, null, { type: 'SHOW', card }, room.state.responder);
      }
      if (room.state.phase === 'turn') {
        advanceHsmTurn(room);
      }
    }
  },

  stepBots(room) {
    if (room.state.status !== 'playing') return;
    if (room.state.phase === 'show') {
      const resp = hsmRow(room, room.state.responder);
      if (resp?.bot || resp?.left) {
        const card = room._hsm?.toShow?.options?.[0];
        if (card) this.handleAction(room, null, { type: 'SHOW', card }, resp.seat);
      }
      return;
    }
    if (room.state.phase === 'turn') {
      const cur = hsmRow(room, room.state.currentSeat);
      if (!cur || (!cur.bot && !cur.left)) return;
      if (!room.state.suggested) {
        const rt = room._hsm;
        const mySeen = new Set((rt.seen.get(cur.seat) ?? []).map((x) => x.card).concat(rt.hands.get(cur.seat) ?? []).concat([...room.state.open]));
        const s = HSM_SUSPECTS.find((x) => !mySeen.has(x)) || HSM_SUSPECTS[0];
        const p = HSM_PLACES.find((x) => !mySeen.has(x)) || HSM_PLACES[0];
        const w = HSM_WEAPONS.find((x) => !mySeen.has(x)) || HSM_WEAPONS[0];
        this.handleAction(room, null, { type: 'SUGGEST', guess: { suspect: s, place: p, weapon: w } }, cur.seat);
      } else {
        this.handleAction(room, null, { type: 'END_TURN' }, cur.seat);
      }
    }
  },
};

// ======================= 11. LO TO =======================
const TICKET_COLORS = ['red', 'orange', 'yellow', 'green', 'teal', 'blue', 'purple', 'pink'];
const ALL_CHARMS = [
  { id: 'nem-da-giau-tay', kind: 'attack', use: 'target' },
  { id: 'treo-dau-de', kind: 'attack', use: 'target' },
  { id: 'bit-mat-bat-de', kind: 'attack', use: 'target' },
  { id: 'qua-cau-rut-van', kind: 'attack', use: 'target' },
  { id: 'thua-nuoc-duc-tha-cau', kind: 'attack', use: 'target' },
  { id: 'vach-la-tim-sau', kind: 'attack', use: 'target' },
  { id: 'chay-thanh', kind: 'attack', use: 'target' },
  { id: 'ha-mieng', kind: 'attack', use: 'target' },
  { id: 'gay-ong-dap-lung-ong', kind: 'defence', use: 'placed' },
  { id: 'ao-toi', kind: 'defence', use: 'placed' },
  { id: 'mat-bo', kind: 'defence', use: 'self' },
  { id: 'cham-ma-chac', kind: 'defence', use: 'self' },
  { id: 'di-hoa-vi-quy', kind: 'table', use: 'table' },
  { id: 'nuoc-den-chan', kind: 'table', use: 'table' },
  { id: 'tham-thi-tham', kind: 'table', use: 'table' },
  { id: 'toi-lua', kind: 'table', use: 'table' },
  { id: 'thuan-buom', kind: 'table', use: 'table' },
  { id: 'la-lanh', kind: 'self', use: 'self' },
  { id: 'tha-con-tep', kind: 'self', use: 'self' },
];

function generateLoToTicket(color) {
  // 9 rows x 6 cols (numbers 1..60, 5 numbers + 1 null per row => 45 numbers)
  const bands = [
    shuffle(Array.from({ length: 10 }, (_, i) => i + 1)),
    shuffle(Array.from({ length: 10 }, (_, i) => i + 11)),
    shuffle(Array.from({ length: 10 }, (_, i) => i + 21)),
    shuffle(Array.from({ length: 10 }, (_, i) => i + 31)),
    shuffle(Array.from({ length: 10 }, (_, i) => i + 41)),
    shuffle(Array.from({ length: 10 }, (_, i) => i + 51)),
  ];
  const cells = [];
  const marks = [];
  for (let r = 0; r < 9; r++) {
    const nullCol = r % 6;
    const row = [];
    const mRow = [];
    for (let c = 0; c < 6; c++) {
      if (c === nullCol) {
        row.push(null);
      } else {
        const val = bands[c].pop() ?? (c * 10 + ((r + 1) % 10 || 1));
        row.push(val);
      }
      mRow.push(false);
    }
    cells.push(row);
    marks.push(mRow);
  }
  return { color, cells, marks, blind: false };
}

function sendLoToPrivate(room) {
  const rt = room._lt2;
  if (!rt) return;
  for (const [sid, p] of room.state.players.entries()) {
    if (sid.startsWith('bot-')) continue;
    const client = room.clients.find((c) => c.sessionId === sid);
    if (!client) continue;
    const seat = p.seat;
    const t = rt.tickets.get(seat) || null;
    client.send('lo-to:private', {
      game: room.state.game,
      revision: rt.rev,
      ticket: t ? { color: t.color, cells: t.cells, blind: t.blind } : null,
      marks: t ? t.marks : [],
      hand: rt.hands.get(seat) ?? [],
      beads: rt.beads.get(seat) ?? 0,
      defence: rt.defence.get(seat) ?? null,
      drawn: room.state.caller === seat ? rt.drawn : [],
      previous: rt.previous,
      notices: rt.notices.get(seat) ?? [],
      charmUsed: rt.charmUsed.has(seat),
      charmLockedTurns: rt.charmLocked.get(seat) ?? 0,
      stunnedMsLeft: 0,
      stunnedPhase: rt.stunned.has(seat),
      stunNumber: 0,
      splashed: false,
      peek: rt.peek.get(seat) ?? null,
      callUsed: rt.callUsed.has(seat),
      chose: rt.chose,
    });
  }
}

function getSeatObj(room, seat) {
  for (const p of room.state.players.values()) if (p.seat === seat) return p;
  for (const b of room.state.botTable) if (b.seat === seat) return b;
  return null;
}

function startNextLoToTurn(room) {
  const rt = room._lt2;
  if (rt.bag.length === 0) {
    room.state.endReason = 'bagEmpty';
    room.state.phase = 'over';
    room.state.secondsLeft = -1;
    room.finishMatch({ winner: '', reason: 'bagEmpty' });
    return;
  }
  const order = (room.state.order || '').split(',').filter(Boolean);
  const idx = order.indexOf(room.state.caller);
  for (let i = 1; i <= order.length; i++) {
    const cand = order[(idx + i) % order.length];
    const row = getSeatObj(room, cand);
    if (row && !row.out) {
      room.state.caller = cand;
      break;
    }
  }
  room.state.turn += 1;
  room.state.phase = 'hold';
  room.state.phaseSeq += 1;
  room.state.bagShaking = false;
  room.state.secondsLeft = 4;
  rt.drawn = [];
  rt.chose = false;
  rt.charmUsed.clear();
  rt.callUsed.clear();
  rt.stunned.clear();
  for (const p of room.state.players.values()) p.done = false;
  for (const b of room.state.botTable) b.done = false;
  rt.rev++;
  sendLoToPrivate(room);
}

export const loToEngine = {
  seatPool: () => ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
  hasNativeBots: true,
  needsContinuousBotPoll: true,

  applySettings(state, s) {
    if (s && typeof s.charms === 'boolean') state.charms = s.charms;
  },

  sendPrivate(room) {
    sendLoToPrivate(room);
  },

  startMatch(room) {
    room.state.botTable.clear();
    const humans = [...room.state.players.values()];
    const bots = [...room.state.bots];
    if (humans.length === 1 && bots.length === 0) {
      bots.push('bot-1');
      room.state.bots.push('bot-1');
    }

    const order = humans.map((p) => p.seat);
    bots.forEach((_, idx) => {
      const seat = this.seatPool().find((s) => !order.includes(s));
      if (!seat) return;
      order.push(seat);
      const b = new LoToBotState();
      b.seat = seat;
      b.name = `Máy ${idx + 1}`;
      b.ticketColor = '';
      room.state.botTable.push(b);
    });
    order.sort((a, b) => Number(a) - Number(b));

    for (const p of humans) {
      p.ticketColor = '';
      p.markedCount = 0;
      p.charmCount = 0;
      p.cho = false;
      p.choNumber = 0;
      p.choCalled = false;
      p.out = false;
      p.stunned = false;
      p.kinh = false;
      p.done = false;
      p.winner = false;
    }

    const colors = shuffle([...TICKET_COLORS, ...TICKET_COLORS]).slice(0, Math.max(8, order.length + 2));
    const grid = colors.map((color) => ({ seat: '', color }));
    const bag = shuffle(Array.from({ length: 60 }, (_, i) => i + 1));

    room._lt2 = {
      bag,
      calledAll: new Set(),
      previous: [],
      drawn: [],
      chose: false,
      tickets: new Map(),
      hands: new Map(order.map((s) => [s, []])),
      beads: new Map(order.map((s) => [s, 0])),
      defence: new Map(),
      notices: new Map(order.map((s) => [s, []])),
      charmUsed: new Set(),
      charmLocked: new Map(),
      callUsed: new Set(),
      stunned: new Set(),
      peek: new Map(),
      grid,
      rev: 1,
    };

    room.state.order = order.join(',');
    room.state.caller = order[0];
    room.state.turn = 0;
    room.state.numberSet = 60;
    room.state.bagCount = bag.length;
    room.state.grabGrid = JSON.stringify(grid);
    room.state.grabOpen = true;
    room.state.decided = false;
    room.state.endReason = '';
    room.state.endReveal = '[]';
    room.state.endSummary = '';
    room.state.effects = '[]';
    room.state.recentCharms = '[]';
    room.state.game += 1;
    room.state.phase = 'grab';
    room.state.phaseSeq += 1;
    room.state.secondsLeft = 8;
    sendLoToPrivate(room);
  },

  handleAction(room, client, action, forcedSeat = null) {
    if (action?.type === 'ADD_BOT') {
      if (room.state.status === 'waiting' && room.state.players.size + room.state.bots.length < 12) {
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
    if (action?.type === 'REQUEST_PRIVATE') return sendLoToPrivate(room);
    if (room.state.status !== 'playing') return;
    const seat = forcedSeat || room.findPlayer(client?.sessionId)?.seat;
    if (!seat) return;
    const rt = room._lt2;
    const seatObj = getSeatObj(room, seat);
    if (!seatObj) return;

    if (action.type === 'GRAB') {
      if (room.state.phase !== 'grab' || rt.tickets.has(seat)) return;
      const idx = Number(action.index);
      const cell = rt.grid[idx];
      if (!cell || cell.seat) return;
      cell.seat = seat;
      seatObj.ticketColor = cell.color;
      rt.tickets.set(seat, generateLoToTicket(cell.color));
      if (room.state.charms) {
        const hand = [ALL_CHARMS[Math.floor(Math.random() * ALL_CHARMS.length)].id, ALL_CHARMS[Math.floor(Math.random() * ALL_CHARMS.length)].id];
        rt.hands.set(seat, hand);
        seatObj.charmCount = hand.length;
      }
      room.state.grabGrid = JSON.stringify(rt.grid);
      rt.rev++;
      sendLoToPrivate(room);

      const order = room.state.order.split(',');
      if (order.every((s) => rt.tickets.has(s))) {
        startNextLoToTurn(room);
      }
      return;
    }

    if (action.type === 'HOLD_START') {
      if (room.state.phase === 'hold' && room.state.caller === seat) room.state.bagShaking = true;
      return;
    }

    if (action.type === 'HOLD_END') {
      if (room.state.phase !== 'hold' || room.state.caller !== seat) return;
      room.state.bagShaking = false;
      const drawCount = Math.min(3, rt.bag.length);
      rt.drawn = rt.bag.splice(0, drawCount);
      room.state.bagCount = rt.bag.length;
      if (rt.drawn.length <= 2) {
        rt.chose = true;
        commitLoToCall(room, rt.drawn);
      } else {
        room.state.phase = 'choose';
        room.state.phaseSeq += 1;
        room.state.secondsLeft = 6;
        rt.rev++;
        sendLoToPrivate(room);
      }
      return;
    }

    if (action.type === 'RETURN_TOKEN') {
      if (room.state.phase !== 'choose' || room.state.caller !== seat || rt.chose) return;
      const num = Number(action.number);
      const idx = rt.drawn.indexOf(num);
      if (idx < 0) return;
      rt.drawn.splice(idx, 1);
      rt.bag.push(num);
      rt.chose = true;
      room.state.bagCount = rt.bag.length;
      commitLoToCall(room, rt.drawn);
      return;
    }

    if (action.type === 'MARK') {
      if (room.state.phase !== 'mark' || seatObj.out || rt.stunned.has(seat)) return;
      const r = Number(action.row), c = Number(action.col);
      const t = rt.tickets.get(seat);
      if (!t) return;
      const num = t.cells[r]?.[c];
      if (!num || !rt.calledAll.has(num)) {
        rt.stunned.add(seat);
        seatObj.stunned = true;
        rt.rev++;
        sendLoToPrivate(room);
        return;
      }
      if (!t.marks[r][c]) {
        t.marks[r][c] = true;
        seatObj.markedCount += 1;
        if (t.marks[r].filter(Boolean).length === 4) seatObj.cho = true;
        rt.rev++;
        sendLoToPrivate(room);
      }
      return;
    }

    if (action.type === 'KINH') {
      const t = rt.tickets.get(seat);
      if (!t || seatObj.out) return;
      const won = t.marks.some((row) => row.filter(Boolean).length >= 5);
      if (won) {
        seatObj.kinh = true;
        seatObj.winner = true;
        room.state.decided = true;
        room.state.endReason = 'kinh';
        room.state.stepSeq += 1;
        room.state.stepEvents = JSON.stringify([{ kind: 'kinh', seat, right: true }]);
        room.state.secondsLeft = -1;
        room.finishMatch({ winner: seat, reason: 'kinh' });
      }
      return;
    }

    if (action.type === 'MARK_DONE') {
      seatObj.done = true;
      const order = room.state.order.split(',');
      if (order.every((s) => { const o = getSeatObj(room, s); return !o || o.out || o.done; })) {
        startNextLoToTurn(room);
      }
    }
  },

  onTick(room) {
    if (room.state.status !== 'playing') return;
    if (room.state.secondsLeft > 0) room.state.secondsLeft--;
    const rt = room._lt2;
    if (room.state.secondsLeft === 0) {
      const ph = room.state.phase;
      if (ph === 'grab') {
        const order = room.state.order.split(',');
        for (const s of order) {
          if (!rt.tickets.has(s)) {
            const freeIdx = rt.grid.findIndex((g) => !g.seat);
            if (freeIdx >= 0) this.handleAction(room, null, { type: 'GRAB', index: freeIdx }, s);
          }
        }
        return;
      }
      if (ph === 'hold') return this.handleAction(room, null, { type: 'HOLD_END' }, room.state.caller);
      if (ph === 'choose') {
        const drop = rt.drawn[rt.drawn.length - 1];
        return this.handleAction(room, null, { type: 'RETURN_TOKEN', number: drop }, room.state.caller);
      }
      if (ph === 'call') {
        room.state.phase = 'mark';
        room.state.phaseSeq += 1;
        room.state.secondsLeft = 10;
        rt.rev++;
        sendLoToPrivate(room);
        return;
      }
      if (ph === 'mark') {
        startNextLoToTurn(room);
      }
    }
  },

  stepBots(room) {
    if (room.state.status !== 'playing') return;
    const rt = room._lt2;
    if (room.state.phase === 'grab') {
      for (const b of room.state.botTable) {
        if (!rt.tickets.has(b.seat)) {
          const freeIdx = rt.grid.findIndex((g) => !g.seat);
          if (freeIdx >= 0) this.handleAction(room, null, { type: 'GRAB', index: freeIdx }, b.seat);
        }
      }
    } else if (room.state.phase === 'hold') {
      const caller = getSeatObj(room, room.state.caller);
      if (caller && !room.state.players.get(caller.id || '') && room.state.botTable.some((b) => b.seat === room.state.caller)) {
        this.handleAction(room, null, { type: 'HOLD_END' }, room.state.caller);
      }
    } else if (room.state.phase === 'choose') {
      if (room.state.botTable.some((b) => b.seat === room.state.caller)) {
        const drop = rt.drawn[rt.drawn.length - 1];
        this.handleAction(room, null, { type: 'RETURN_TOKEN', number: drop }, room.state.caller);
      }
    } else if (room.state.phase === 'mark') {
      for (const b of room.state.botTable) {
        if (b.out || b.done) continue;
        const t = rt.tickets.get(b.seat);
        if (t) {
          for (let r = 0; r < t.cells.length; r++) {
            for (let c = 0; c < t.cells[r].length; c++) {
              const num = t.cells[r][c];
              if (num && rt.calledAll.has(num) && !t.marks[r][c]) {
                this.handleAction(room, null, { type: 'MARK', row: r, col: c }, b.seat);
              }
            }
          }
          if (t.marks.some((row) => row.filter(Boolean).length >= 5)) {
            this.handleAction(room, null, { type: 'KINH' }, b.seat);
            return;
          }
        }
        this.handleAction(room, null, { type: 'MARK_DONE' }, b.seat);
      }
    }
  },
};

function commitLoToCall(room, nums) {
  const rt = room._lt2;
  for (const n of nums) rt.calledAll.add(n);
  rt.previous = [...nums];
  room.state.phase = 'call';
  room.state.phaseSeq += 1;
  room.state.secondsLeft = Math.max(2, nums.length * 2);
  room.state.stepSeq += 1;
  room.state.stepEvents = JSON.stringify([{ kind: 'turn', numbers: nums }]);
  room.broadcast('lo-to:call', { game: room.state.game, turn: room.state.turn, numbers: nums });
  rt.rev++;
  sendLoToPrivate(room);
}
