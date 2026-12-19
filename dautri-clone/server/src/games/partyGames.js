import {
  BtStandingState,
  NoiTuWordState,
  UndercoverClueState,
  UndercoverEndSeatState,
  VeDoanFeedState,
} from '../../../shared/src/schemas.js';
import { EN_WORDS, UNDERCOVER_PAIRS, VE_DOAN_WORDS, VI_WORDS } from './wordLists.js';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function normStr(s) {
  return String(s || '').normalize('NFC').trim().toLowerCase().replace(/\s+/g, ' ');
}

function editDistance(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, (_, i) => [i]);
  for (let j = 1; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}

// ======================= 23. NOI TU =======================
const VI_SET = new Set(VI_WORDS.map(normStr));
const EN_SET = new Set(EN_WORDS.map(normStr));

function linkOf(word, lang, enLen) {
  if (lang === 'vi') {
    const parts = word.split(' ');
    return parts[parts.length - 1] || '';
  }
  return word.slice(-enLen);
}

function startsWithLink(word, link, lang, enLen) {
  if (!link) return true;
  if (lang === 'vi') return word.split(' ')[0] === link;
  return word.slice(0, enLen) === link;
}

function nextAlivePlayer(room, curSeat) {
  const order = [...room.state.turnOrder];
  const players = [...room.state.players.values()];
  const idx = order.indexOf(curSeat);
  for (let i = 1; i <= order.length; i++) {
    const s = order[(idx + i) % order.length];
    const p = players.find((x) => x.seat === s);
    if (p && p.alive) return p;
  }
  return null;
}

function aliveNoiTuEntries(room) {
  return [...room.state.players.entries()].filter(([, p]) => p.alive);
}

function aliveNoiTuPlayers(room) {
  return [...room.state.players.values()].filter((p) => p.alive);
}

function penalizeNoiTu(room, player, reason) {
  const rt = room._nt;
  player.lives -= 1;
  room.state.outSeq += 1;
  room.state.outSeat = player.seat;
  room.state.outReason = reason;
  room.state.outLivesLeft = Math.max(0, player.lives);

  if (player.lives < 0) {
    player.alive = false;
    player.outOrder = rt.outCounter++;
    player.outReason = reason;
  }

  const alive = aliveNoiTuPlayers(room);
  if (alive.length <= 1) {
    const winner = alive[0]?.seat || '';
    room.state.winner = winner;
    room.state.endReason = reason;
    room.state.secondsLeft = -1;
    room.finishMatch({ winner, reason });
    return true;
  }
  return false;
}

function advanceNoiTuTurn(room) {
  const nxt = nextAlivePlayer(room, room.state.currentPlayer);
  if (!nxt) return;
  room.state.currentPlayer = nxt.seat;
  room.state.phase = 'typing';
  room.state.draft = '';
  room.state.voteWord = '';
  room.state.voteSeat = '';
  room.state.votes.clear();
  const base = room.state.turnSeconds || 15;
  const speedDrop = room.state.speedUp ? Math.floor(room.state.usedCount / 5) : 0;
  room.state.secondsLeft = Math.max(6, base - speedDrop);
  room.state.revision += 1;
}

export const noiTuEngine = {
  seatPool: () => ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],

  applySettings(state, s) {
    if (!s) return;
    if (s.language === 'vi' || s.language === 'en') state.language = s.language;
    if (s.enLinkLetters === 1 || s.enLinkLetters === 2) state.enLinkLetters = s.enLinkLetters;
    if ([10, 15, 20, 30].includes(s.turnSeconds)) state.turnSeconds = s.turnSeconds;
    if (typeof s.blockDeadEnds === 'boolean') state.blockDeadEnds = s.blockDeadEnds;
    if (typeof s.speedUp === 'boolean') state.speedUp = s.speedUp;
    if ([0, 1, 2, 3].includes(s.lives)) state.lives = s.lives;
  },

  startMatch(room) {
    room._nt = { used: new Set(), customDict: new Set(), outCounter: 1 };
    const seats = [];
    for (const p of room.state.players.values()) {
      p.alive = true;
      p.wordsPlayed = 0;
      p.lives = room.state.lives ?? 2;
      p.votesLeft = 1;
      p.outOrder = 0;
      p.outReason = '';
      seats.push(p.seat);
    }
    seats.sort((a, b) => Number(a) - Number(b));
    room.state.turnOrder.clear();
    for (const s of seats) room.state.turnOrder.push(s);
    room.state.chain.clear();
    room.state.votes.clear();
    room.state.usedCount = 0;
    room.state.phase = 'typing';
    room.state.link = '';
    room.state.draft = '';
    room.state.winner = '';
    room.state.endReason = '';
    room.state.game += 1;
    room.state.currentPlayer = seats[0] || '';
    room.state.secondsLeft = room.state.turnSeconds || 15;
    room.state.revision += 1;
  },

  onPlayerLeaveDuringMatch(room, _sid, player) {
    if (player?.alive) {
      player.lives = -1;
      const ended = penalizeNoiTu(room, player, 'left');
      if (!ended && room.state.currentPlayer === player.seat) advanceNoiTuTurn(room);
      return ended;
    }
    return false;
  },

  handleAction(room, client, action, forcedSeat = null) {
    if (room.state.status !== 'playing') return;
    const player = forcedSeat
      ? [...room.state.players.values()].find((p) => p.seat === forcedSeat)
      : room.findPlayer(client?.sessionId);
    if (!player) return;

    if (action.type === 'TYPING') {
      if (room.state.phase === 'typing' && player.seat === room.state.currentPlayer) {
        room.state.draft = String(action.text || '').slice(0, 32);
      }
      return;
    }

    if (action.type === 'GIVE_UP') {
      if (room.state.phase !== 'typing' || player.seat !== room.state.currentPlayer) return;
      if (!penalizeNoiTu(room, player, 'give-up')) advanceNoiTuTurn(room);
      return;
    }

    if (action.type === 'VOTE') {
      if (room.state.phase !== 'voting' || !player.alive || player.seat === room.state.voteSeat) return;
      room.state.votes.set(player.seat, Boolean(action.accept));
      const eligible = aliveNoiTuPlayers(room).filter((p) => p.seat !== room.state.voteSeat);
      if (room.state.votes.size >= eligible.length) {
        resolveNoiTuVote(room);
      }
      return;
    }

    if (action.type === 'SUBMIT_WORD') {
      if (room.state.phase !== 'typing' || player.seat !== room.state.currentPlayer) return;
      const raw = normStr(action.word);
      const lang = room.state.language || 'vi';
      const enLen = room.state.enLinkLetters || 1;
      const rt = room._nt;

      const rejectAttempt = (reason) => {
        room.state.attemptSeq += 1;
        room.state.attemptWord = raw;
        room.state.attemptReason = reason;
      };

      if (!raw || raw.length < 2) return rejectAttempt('INVALID_FORMAT');
      if (lang === 'vi' && raw.split(' ').length !== 2) return rejectAttempt('NEED_TWO_WORDS');
      if (lang === 'en' && (!/^[a-z]+$/.test(raw) || raw.length <= enLen)) return rejectAttempt('INVALID_ENGLISH');
      if (room.state.link && !startsWithLink(raw, room.state.link, lang, enLen)) return rejectAttempt('WRONG_LINK');
      if (rt.used.has(raw)) return rejectAttempt('ALREADY_USED');

      const dict = lang === 'vi' ? VI_SET : EN_SET;
      if (dict.has(raw) || rt.customDict.has(raw)) {
        acceptNoiTuWord(room, player, raw, false);
        return;
      }

      // Ask peers to vote if another human exists, otherwise accept valid 2-syllable words via vote consensus
      const otherHumans = aliveNoiTuEntries(room).filter(([sid, p]) => p.seat !== player.seat && !sid.startsWith('bot-'));
      if (otherHumans.length > 0) {
        room.state.phase = 'voting';
        room.state.voteWord = raw;
        room.state.voteSeat = player.seat;
        room.state.votes.clear();
        room.state.secondsLeft = 10;
        room.state.revision += 1;
      } else {
        acceptNoiTuWord(room, player, raw, true);
      }
    }
  },

  onTick(room) {
    if (room.state.status !== 'playing') return;
    if (room.state.secondsLeft > 0) room.state.secondsLeft--;
    if (room.state.secondsLeft === 0) {
      if (room.state.phase === 'voting') {
        resolveNoiTuVote(room);
      } else if (room.state.phase === 'typing') {
        const cur = [...room.state.players.values()].find((p) => p.seat === room.state.currentPlayer);
        if (cur && !penalizeNoiTu(room, cur, 'timeout')) advanceNoiTuTurn(room);
      }
    }
  },

  stepBots(room) {
    if (room.state.status !== 'playing') return;
    if (room.state.phase === 'voting') {
      for (const [sid, p] of aliveNoiTuEntries(room)) {
        if (sid.startsWith('bot-') && p.seat !== room.state.voteSeat && !room.state.votes.has(p.seat)) {
          this.handleAction(room, null, { type: 'VOTE', accept: true }, p.seat);
        }
      }
      return;
    }
    const curEntry = [...room.state.players.entries()].find(([, p]) => p.seat === room.state.currentPlayer);
    if (!curEntry || !curEntry[0].startsWith('bot-')) return;
    const cur = curEntry[1];
    const lang = room.state.language || 'vi';
    const enLen = room.state.enLinkLetters || 1;
    const link = room.state.link;
    const dict = lang === 'vi' ? VI_WORDS : EN_WORDS;
    const rt = room._nt;
    const candidates = dict.filter((w) => {
      const n = normStr(w);
      return !rt.used.has(n) && (!link || startsWithLink(n, link, lang, enLen));
    });
    if (candidates.length > 0) {
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      this.handleAction(room, null, { type: 'SUBMIT_WORD', word: pick }, cur.seat);
    } else {
      this.handleAction(room, null, { type: 'GIVE_UP' }, cur.seat);
    }
  },
};

function acceptNoiTuWord(room, player, word, byVote) {
  const rt = room._nt;
  const lang = room.state.language || 'vi';
  const enLen = room.state.enLinkLetters || 1;
  rt.used.add(word);
  if (byVote) rt.customDict.add(word);

  const ws = new NoiTuWordState();
  ws.word = word;
  ws.seat = player.seat;
  ws.byVote = byVote;
  room.state.chain.push(ws);
  if (room.state.chain.length > 60) room.state.chain.shift();

  player.wordsPlayed += 1;
  room.state.usedCount += 1;
  room.state.wordSeq += 1;
  room.state.verdictSeq += 1;
  room.state.verdictAccepted = true;
  room.state.link = linkOf(word, lang, enLen);
  room.state.lastAction = `${player.seat}:${word}`;
  advanceNoiTuTurn(room);
}

function resolveNoiTuVote(room) {
  let yes = 0, no = 0;
  for (const v of room.state.votes.values()) {
    if (v) yes++;
    else no++;
  }
  const actor = [...room.state.players.values()].find((p) => p.seat === room.state.voteSeat);
  room.state.verdictSeq += 1;
  if (yes >= no && actor) {
    room.state.verdictAccepted = true;
    acceptNoiTuWord(room, actor, room.state.voteWord, true);
  } else {
    room.state.verdictAccepted = false;
    room.state.phase = 'typing';
    room.state.voteWord = '';
    room.state.voteSeat = '';
    room.state.votes.clear();
    if (actor && !penalizeNoiTu(room, actor, 'rejected')) advanceNoiTuTurn(room);
  }
}

// ======================= 24. UNDERCOVER =======================
function sendUndercoverPrivate(room) {
  const rt = room._uc;
  if (!rt) return;
  for (const [sid, p] of room.state.players.entries()) {
    if (sid.startsWith('bot-')) continue;
    const client = room.clients.find((c) => c.sessionId === sid);
    if (!client) continue;
    const role = rt.roles.get(p.seat);
    client.send('undercover:private', {
      game: room.state.game,
      word: role === 'mrWhite' ? undefined : role === 'undercover' ? rt.undercoverWord : rt.civilianWord,
    });
  }
}

function checkUndercoverWin(room) {
  const rt = room._uc;
  const alive = [...room.state.players.values()].filter((p) => p.alive);
  const aliveUnder = alive.filter((p) => rt.roles.get(p.seat) === 'undercover').length;
  const aliveWhite = alive.filter((p) => rt.roles.get(p.seat) === 'mrWhite').length;
  const aliveCiv = alive.filter((p) => rt.roles.get(p.seat) === 'civilian').length;

  let side = '';
  if (aliveUnder === 0 && aliveWhite === 0) side = 'civilians';
  else if (aliveUnder + aliveWhite >= aliveCiv && aliveUnder > 0) side = 'undercover';
  else if (alive.length <= 2 && aliveWhite > 0 && aliveUnder === 0) side = 'mrWhite';
  else return false;

  endUndercover(room, side);
  return true;
}

function endUndercover(room, winningSide) {
  const rt = room._uc;
  room.state.winningSide = winningSide;
  room.state.civilianWord = rt.civilianWord;
  room.state.undercoverWord = rt.undercoverWord;
  room.state.secondsLeft = -1;
  room.state.endSeats.clear();

  let firstWinner = '';
  for (const p of room.state.players.values()) {
    const role = rt.roles.get(p.seat) || 'civilian';
    p.role = role;
    const won =
      (winningSide === 'civilians' && role === 'civilian') ||
      (winningSide === 'undercover' && role === 'undercover') ||
      (winningSide === 'mrWhite' && role === 'mrWhite');
    p.winner = won;
    if (won && !firstWinner) firstWinner = p.seat;

    const es = new UndercoverEndSeatState();
    es.role = role;
    es.alive = p.alive;
    es.winner = won;
    room.state.endSeats.set(p.seat, es);
  }
  room.finishMatch({ winner: firstWinner, reason: winningSide });
}

function startUndercoverRound(room) {
  room.state.round += 1;
  const aliveOrder = [...room.state.turnOrder].filter((s) =>
    [...room.state.players.values()].some((p) => p.seat === s && p.alive),
  );
  room.state.phase = 'clue';
  room.state.isRunoff = false;
  room.state.candidates.clear();
  room.state.votes.clear();
  room.state.eliminatedSeat = '';
  room.state.currentPlayer = aliveOrder[0] || '';
  room.state.secondsLeft = room.state.clueSeconds || 20;
  for (const p of room.state.players.values()) {
    p.readyToVote = false;
    p.hasVoted = false;
    p.typing = false;
  }
  room.state.revision += 1;
}

export const undercoverEngine = {
  seatPool: () => ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],

  applySettings(state, s) {
    if (!s) return;
    if (typeof s.theme === 'string') state.theme = s.theme;
    if (typeof s.autoRoles === 'boolean') state.autoRoles = s.autoRoles;
    if (typeof s.undercoverCount === 'number') state.undercoverCount = Math.max(1, Math.min(3, s.undercoverCount));
    if (typeof s.mrWhiteCount === 'number') state.mrWhiteCount = Math.max(0, Math.min(2, s.mrWhiteCount));
    if ([15, 20, 30, 45].includes(s.clueSeconds)) state.clueSeconds = s.clueSeconds;
    if ([30, 45, 60, 90].includes(s.discussSeconds)) state.discussSeconds = s.discussSeconds;
    if ([15, 20, 30, 45].includes(s.voteSeconds)) state.voteSeconds = s.voteSeconds;
  },

  sendPrivate(room) {
    sendUndercoverPrivate(room);
  },

  startMatch(room) {
    const keys = Object.keys(UNDERCOVER_PAIRS);
    const theme = room.state.theme === 'random' || !UNDERCOVER_PAIRS[room.state.theme]
      ? keys[Math.floor(Math.random() * keys.length)]
      : room.state.theme;
    const pool = UNDERCOVER_PAIRS[theme];
    const [civW, undW] = pool[Math.floor(Math.random() * pool.length)];

    const players = [...room.state.players.values()].sort((a, b) => Number(a.seat) - Number(b.seat));
    const n = players.length;
    let uCount = room.state.autoRoles ? (n >= 6 ? 2 : 1) : Math.min(room.state.undercoverCount, Math.max(1, n - 2));
    let wCount = room.state.autoRoles ? (n >= 5 ? 1 : 0) : Math.min(room.state.mrWhiteCount, Math.max(0, n - uCount - 1));
    const roleList = [];
    for (let i = 0; i < uCount; i++) roleList.push('undercover');
    for (let i = 0; i < wCount; i++) roleList.push('mrWhite');
    while (roleList.length < n) roleList.push('civilian');
    const shuffledRoles = shuffle(roleList);

    const roleMap = new Map();
    room.state.turnOrder.clear();
    players.forEach((p, idx) => {
      roleMap.set(p.seat, shuffledRoles[idx]);
      p.alive = true;
      p.winner = false;
      p.role = '';
      p.readyToVote = false;
      p.hasVoted = false;
      p.typing = false;
      room.state.turnOrder.push(p.seat);
    });

    room._uc = { roles: roleMap, civilianWord: civW, undercoverWord: undW, clueIdx: 0 };
    room.state.clues.clear();
    room.state.votes.clear();
    room.state.endSeats.clear();
    room.state.round = 0;
    room.state.civilianWord = '';
    room.state.undercoverWord = '';
    room.state.winningSide = '';
    room.state.whiteGuess = '';
    room.state.whiteGuessRight = false;
    room.state.game += 1;
    room.state.phase = 'reveal';
    room.state.secondsLeft = 5;
    room.state.revision += 1;
    sendUndercoverPrivate(room);
  },

  handleAction(room, client, action, forcedSeat = null) {
    if (action?.type === 'REQUEST_PRIVATE') return sendUndercoverPrivate(room);
    if (room.state.status !== 'playing') return;
    const player = forcedSeat
      ? [...room.state.players.values()].find((p) => p.seat === forcedSeat)
      : room.findPlayer(client?.sessionId);
    if (!player || !player.alive) return;
    const rt = room._uc;

    if (action.type === 'TYPING') {
      if (room.state.phase === 'clue' && room.state.currentPlayer === player.seat) {
        player.typing = Boolean(action.on);
      }
      return;
    }

    if (action.type === 'SUBMIT_CLUE') {
      if (room.state.phase !== 'clue' || room.state.currentPlayer !== player.seat) return;
      const text = String(action.text || '').trim().slice(0, 60);
      const role = rt.roles.get(player.seat);
      const secretWord = role === 'undercover' ? rt.undercoverWord : role === 'civilian' ? rt.civilianWord : '';
      if (secretWord && normStr(text).includes(normStr(secretWord))) {
        return room.reject(client, 'CLUE_HAS_WORD');
      }
      const c = new UndercoverClueState();
      c.round = room.state.round;
      c.seat = player.seat;
      c.text = text || '...';
      room.state.clues.push(c);
      player.typing = false;

      // Advance to next alive in turnOrder not yet clued this round
      const clued = new Set([...room.state.clues].filter((x) => x.round === room.state.round).map((x) => x.seat));
      const next = [...room.state.turnOrder].find(
        (s) => !clued.has(s) && [...room.state.players.values()].some((p) => p.seat === s && p.alive),
      );
      if (next) {
        room.state.currentPlayer = next;
        room.state.secondsLeft = room.state.clueSeconds || 20;
      } else {
        room.state.phase = 'discuss';
        room.state.currentPlayer = '';
        room.state.secondsLeft = room.state.discussSeconds || 45;
      }
      room.state.revision += 1;
      return;
    }

    if (action.type === 'READY_TO_VOTE') {
      if (room.state.phase !== 'discuss') return;
      player.readyToVote = Boolean(action.ready);
      const alive = [...room.state.players.values()].filter((p) => p.alive);
      if (alive.every((p) => p.readyToVote)) {
        room.state.phase = 'vote';
        room.state.votes.clear();
        room.state.secondsLeft = room.state.voteSeconds || 20;
        room.state.revision += 1;
      }
      return;
    }

    if (action.type === 'VOTE') {
      if (room.state.phase !== 'vote') return;
      const target = action.seat ? String(action.seat) : '';
      room.state.votes.set(player.seat, target);
      player.hasVoted = true;
      const alive = [...room.state.players.values()].filter((p) => p.alive);
      if (room.state.votes.size >= alive.length) {
        resolveUndercoverVote(room);
      }
      return;
    }

    if (action.type === 'GUESS_WORD') {
      if (room.state.phase !== 'whiteGuess' || player.seat !== room.state.eliminatedSeat) return;
      const guess = normStr(action.text);
      room.state.whiteGuess = guess;
      const right = guess === normStr(rt.civilianWord);
      room.state.whiteGuessRight = right;
      if (right) endUndercover(room, 'mrWhite');
      else if (!checkUndercoverWin(room)) startUndercoverRound(room);
    }
  },

  onTick(room) {
    if (room.state.status !== 'playing') return;
    if (room.state.secondsLeft > 0) room.state.secondsLeft--;
    if (room.state.secondsLeft === 0) {
      const ph = room.state.phase;
      if (ph === 'reveal') return startUndercoverRound(room);
      if (ph === 'clue') return this.handleAction(room, null, { type: 'SUBMIT_CLUE', text: 'Gợi ý nhanh' }, room.state.currentPlayer);
      if (ph === 'discuss') {
        room.state.phase = 'vote';
        room.state.votes.clear();
        room.state.secondsLeft = room.state.voteSeconds || 20;
        return;
      }
      if (ph === 'vote') return resolveUndercoverVote(room);
      if (ph === 'verdict') {
        if (!checkUndercoverWin(room)) startUndercoverRound(room);
        return;
      }
      if (ph === 'whiteGuess') {
        if (!checkUndercoverWin(room)) startUndercoverRound(room);
      }
    }
  },

  stepBots(room) {
    if (room.state.status !== 'playing') return;
    const ph = room.state.phase;
    if (ph === 'clue') {
      const entry = [...room.state.players.entries()].find(([, x]) => x.seat === room.state.currentPlayer);
      if (entry && entry[0].startsWith('bot-')) {
        this.handleAction(room, null, { type: 'SUBMIT_CLUE', text: 'Cũng quen lắm' }, entry[1].seat);
      }
    } else if (ph === 'discuss') {
      for (const [sid, p] of room.state.players.entries()) {
        if (p.alive && sid.startsWith('bot-') && !p.readyToVote) {
          this.handleAction(room, null, { type: 'READY_TO_VOTE', ready: true }, p.seat);
        }
      }
    } else if (ph === 'vote') {
      const alive = [...room.state.players.entries()].filter(([, p]) => p.alive);
      for (const [sid, p] of alive) {
        if (sid.startsWith('bot-') && !p.hasVoted) {
          const targets = alive.filter(([, x]) => x.seat !== p.seat);
          const pick = targets[Math.floor(Math.random() * targets.length)]?.[1];
          this.handleAction(room, null, { type: 'VOTE', seat: pick?.seat || '' }, p.seat);
        }
      }
    }
  },
};

function resolveUndercoverVote(room) {
  const counts = new Map();
  for (const t of room.state.votes.values()) {
    if (t) counts.set(t, (counts.get(t) ?? 0) + 1);
  }
  let top = 0;
  let tied = [];
  for (const [seat, c] of counts) {
    if (c > top) { top = c; tied = [seat]; }
    else if (c === top) tied.push(seat);
  }
  if (tied.length === 1 && top > 0) {
    const outSeat = tied[0];
    const p = [...room.state.players.values()].find((x) => x.seat === outSeat);
    const role = room._uc.roles.get(outSeat);
    if (p) {
      p.alive = false;
      p.role = role;
    }
    room.state.eliminatedSeat = outSeat;
    room.state.verdictSeq += 1;
    if (role === 'mrWhite') {
      room.state.phase = 'whiteGuess';
      room.state.secondsLeft = 15;
    } else {
      room.state.phase = 'verdict';
      room.state.secondsLeft = 4;
    }
    return;
  }
  room.state.eliminatedSeat = '';
  room.state.verdictSeq += 1;
  room.state.phase = 'verdict';
  room.state.secondsLeft = 3;
}

// ======================= 26. VE DOAN (HOA THANH) =======================
function veDoanMask(word, revealed) {
  return [...word.normalize('NFC')].map((ch, idx) => (ch === ' ' ? ' ' : revealed.includes(idx) ? ch : '_')).join('');
}

function sendVeDoanPrivate(room, targetClient = null) {
  const rt = room._vd;
  if (!rt) return;
  for (const [sid, p] of room.state.players.entries()) {
    if (sid.startsWith('bot-')) continue;
    if (targetClient && sid !== targetClient.sessionId) continue;
    const client = targetClient || room.clients.find((c) => c.sessionId === sid);
    if (!client) continue;
    if (p.seat === room.state.drawer) {
      client.send('ve-doan:private', {
        game: room.state.game,
        turn: room.state.turn,
        choices: room.state.phase === 'choose' ? rt.choices : null,
        word: rt.word || null,
      });
    } else {
      client.send('ve-doan:private', { game: room.state.game, turn: room.state.turn, choices: null, word: null });
    }
    if (rt.strokes.length > 0) {
      client.send('ve-doan:draw', { game: room.state.game, turn: room.state.turn, sync: true, strokes: rt.strokes });
    }
  }
}

function nextVeDoanTurn(room) {
  const rt = room._vd;
  const order = [...room.state.order];
  let idx = rt.turnIdx + 1;
  let round = room.state.round;
  if (idx >= order.length) {
    idx = 0;
    round += 1;
  }
  if (round > (room.state.rounds || 2)) {
    let bestScore = -1;
    let winner = '';
    room.state.endScores.clear();
    for (const p of room.state.players.values()) {
      room.state.endScores.set(p.seat, p.score);
      if (p.score > bestScore) { bestScore = p.score; winner = p.seat; }
    }
    room.state.secondsLeft = -1;
    room.finishMatch({ winner, reason: 'rounds-done' });
    return;
  }
  rt.turnIdx = idx;
  rt.strokes = [];
  rt.revealed = [];
  rt.guessRank = 0;
  room.state.round = round;
  room.state.turn += 1;
  room.state.drawer = order[idx];
  room.state.phase = 'choose';
  room.state.word = '';
  room.state.hint = '';
  room.state.tier = '';
  room.state.secondsLeft = 10;
  for (const p of room.state.players.values()) {
    p.gained = 0;
    p.guessed = false;
    p.flagged = false;
  }

  const tiers = ['easy', 'medium', 'hard'];
  rt.choices = tiers.map((tier, index) => {
    const arr = VE_DOAN_WORDS[tier];
    return { index, tier, word: arr[Math.floor(Math.random() * arr.length)] };
  });
  sendVeDoanPrivate(room);
}

export const veDoanEngine = {
  seatPool: () => ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],

  applySettings(state, s) {
    if (!s) return;
    if ([2, 3, 5].includes(s.rounds)) state.rounds = s.rounds;
    if ([60, 80, 100, 120].includes(s.drawSeconds)) state.drawSeconds = s.drawSeconds;
    if (typeof s.hints === 'boolean') state.hints = s.hints;
  },

  sendPrivate(room, client) {
    sendVeDoanPrivate(room, client);
  },

  startMatch(room) {
    const seats = [];
    for (const p of room.state.players.values()) {
      p.score = 0;
      p.gained = 0;
      p.guessed = false;
      p.flagged = false;
      p.inGame = true;
      seats.push(p.seat);
    }
    seats.sort((a, b) => Number(a) - Number(b));
    room.state.order.clear();
    for (const s of seats) room.state.order.push(s);
    room.state.feed.clear();
    room.state.endScores.clear();
    room.state.round = 1;
    room.state.turn = 0;
    room.state.game += 1;
    room._vd = { turnIdx: -1, choices: [], word: '', strokes: [], revealed: [], guessRank: 0, feedId: 1 };
    nextVeDoanTurn(room);
  },

  handleAction(room, client, action, forcedSeat = null) {
    if (action?.type === 'REQUEST_PRIVATE') return sendVeDoanPrivate(room, client);
    if (room.state.status !== 'playing') return;
    const player = forcedSeat
      ? [...room.state.players.values()].find((p) => p.seat === forcedSeat)
      : room.findPlayer(client?.sessionId);
    if (!player) return;
    const rt = room._vd;

    if (action.type === 'CHOOSE') {
      if (room.state.phase !== 'choose' || player.seat !== room.state.drawer) return;
      const pick = rt.choices[Number(action.index)] || rt.choices[0];
      rt.word = pick.word;
      room.state.tier = pick.tier;
      room.state.phase = 'draw';
      room.state.hint = room.state.hints ? veDoanMask(pick.word, []) : '';
      room.state.secondsLeft = room.state.drawSeconds || 80;
      sendVeDoanPrivate(room);
      return;
    }

    if (['STROKE', 'FILL', 'UNDO', 'CLEAR'].includes(action.type)) {
      if (room.state.phase !== 'draw' || player.seat !== room.state.drawer) return;
      const op = { kind: action.type.toLowerCase(), ...action };
      delete op.type;
      if (action.type === 'CLEAR') rt.strokes = [];
      else if (action.type === 'UNDO') rt.strokes.pop();
      else rt.strokes.push(op);
      room.broadcast('ve-doan:draw', { game: room.state.game, turn: room.state.turn, ops: [op] });
      return;
    }

    if (action.type === 'FLAG') {
      player.flagged = Boolean(action.on);
      return;
    }

    if (action.type === 'GUESS') {
      if (room.state.phase !== 'draw' || player.seat === room.state.drawer || player.guessed) return;
      const raw = String(action.text || '').trim().slice(0, 60);
      if (!raw) return;
      const targetNorm = normStr(rt.word);
      const guessNorm = normStr(raw);

      if (guessNorm === targetNorm) {
        const mult = room.state.tier === 'hard' ? 1.5 : room.state.tier === 'medium' ? 1.25 : 1;
        const ratio = Math.max(0, Math.min(1, room.state.secondsLeft / (room.state.drawSeconds || 80)));
        const bonus = rt.guessRank === 0 ? 20 : rt.guessRank === 1 ? 10 : 0;
        const pts = Math.round(((40 + 60 * ratio + bonus) * mult) / 5) * 5;
        rt.guessRank += 1;
        player.guessed = true;
        player.gained = pts;
        player.score += pts;

        const drawer = [...room.state.players.values()].find((p) => p.seat === room.state.drawer);
        if (drawer) {
          drawer.gained += 25;
          drawer.score += 25;
        }
        const fd = new VeDoanFeedState();
        fd.id = rt.feedId++;
        fd.kind = 'correct';
        fd.seat = player.seat;
        fd.points = pts;
        room.state.feed.push(fd);

        const guessers = [...room.state.players.values()].filter((p) => p.inGame && p.seat !== room.state.drawer);
        if (guessers.every((p) => p.guessed)) {
          room.state.phase = 'reveal';
          room.state.word = rt.word;
          room.state.secondsLeft = 5;
        }
        return;
      }

      if (editDistance(guessNorm, targetNorm) <= 2 && client) {
        client.send('ve-doan:close', { turn: room.state.turn, text: raw });
      }
      const fd = new VeDoanFeedState();
      fd.id = rt.feedId++;
      fd.kind = 'guess';
      fd.seat = player.seat;
      fd.text = raw;
      room.state.feed.push(fd);
    }
  },

  onTick(room) {
    if (room.state.status !== 'playing') return;
    if (room.state.secondsLeft > 0) room.state.secondsLeft--;
    const rt = room._vd;
    if (room.state.phase === 'draw' && room.state.hints && rt?.word) {
      const total = room.state.drawSeconds || 80;
      if (room.state.secondsLeft === Math.floor(total * 0.5) || room.state.secondsLeft === Math.floor(total * 0.25)) {
        const chars = [...rt.word.normalize('NFC')];
        const hidden = chars.map((c, i) => (c !== ' ' && !rt.revealed.includes(i) ? i : -1)).filter((i) => i >= 0);
        if (hidden.length > 1) {
          rt.revealed.push(hidden[Math.floor(Math.random() * hidden.length)]);
          room.state.hint = veDoanMask(rt.word, rt.revealed);
        }
      }
    }
    if (room.state.secondsLeft === 0) {
      if (room.state.phase === 'choose') {
        return this.handleAction(room, null, { type: 'CHOOSE', index: 0 }, room.state.drawer);
      }
      if (room.state.phase === 'draw') {
        room.state.phase = 'reveal';
        room.state.word = rt.word;
        room.state.secondsLeft = 5;
        return;
      }
      if (room.state.phase === 'reveal') {
        nextVeDoanTurn(room);
      }
    }
  },

  stepBots(room) {
    if (room.state.status !== 'playing') return;
    const entry = [...room.state.players.entries()].find(([, p]) => p.seat === room.state.drawer);
    if (room.state.phase === 'choose' && entry && entry[0].startsWith('bot-')) {
      this.handleAction(room, null, { type: 'CHOOSE', index: 0 }, entry[1].seat);
    }
  },
};

// ======================= 27. BAT TRAN =======================
const BT_FAMILIES = ['single', 'line', 'square', 'ell', 'tee', 'skew', 'rect'];
const BT_WEIGHTS = { small: 35, medium: 40, large: 25 };
const BT_RAW_SHAPES = {
  I1: ['single', 'small', '#'],
  I2h: ['line', 'small', '##'],
  I2v: ['line', 'small', '#', '#'],
  I3h: ['line', 'small', '###'],
  I3v: ['line', 'small', '#', '#', '#'],
  L3a: ['ell', 'small', '#.', '##'],
  L3b: ['ell', 'small', '##', '#.'],
  L3c: ['ell', 'small', '##', '.#'],
  L3d: ['ell', 'small', '.#', '##'],
  I4h: ['line', 'medium', '####'],
  I4v: ['line', 'medium', '#', '#', '#', '#'],
  O2: ['square', 'medium', '##', '##'],
  L4a: ['ell', 'medium', '#.', '#.', '##'],
  L4b: ['ell', 'medium', '###', '#..'],
  L4c: ['ell', 'medium', '##', '.#', '.#'],
  L4d: ['ell', 'medium', '..#', '###'],
  L4e: ['ell', 'medium', '.#', '.#', '##'],
  L4f: ['ell', 'medium', '#..', '###'],
  L4g: ['ell', 'medium', '##', '#.', '#.'],
  L4h: ['ell', 'medium', '###', '..#'],
  T4a: ['tee', 'medium', '###', '.#.'],
  T4b: ['tee', 'medium', '.#', '##', '.#'],
  T4c: ['tee', 'medium', '.#.', '###'],
  T4d: ['tee', 'medium', '#.', '##', '#.'],
  S4h: ['skew', 'medium', '.##', '##.'],
  S4v: ['skew', 'medium', '#.', '##', '.#'],
  Z4h: ['skew', 'medium', '##.', '.##'],
  Z4v: ['skew', 'medium', '.#', '##', '#.'],
  I5h: ['line', 'large', '#####'],
  I5v: ['line', 'large', '#', '#', '#', '#', '#'],
  R23h: ['rect', 'large', '###', '###'],
  R23v: ['rect', 'large', '##', '##', '##'],
  L9a: ['ell', 'large', '#..', '#..', '###'],
  L9b: ['ell', 'large', '###', '#..', '#..'],
  L9c: ['ell', 'large', '###', '..#', '..#'],
  L9d: ['ell', 'large', '..#', '..#', '###'],
  O3: ['square', 'large', '###', '###', '###'],
};
const BT_SHAPES = Object.fromEntries(
  Object.entries(BT_RAW_SHAPES).map(([id, [family, group, ...rows]]) => [
    id,
    {
      id,
      family,
      group,
      cells: rows.flatMap((line, r) => [...line].flatMap((ch, c) => (ch === '#' ? [[r, c]] : []))),
    },
  ]),
);
const BT_BY_GROUP = new Map();
for (const shape of Object.values(BT_SHAPES)) {
  if (!BT_BY_GROUP.has(shape.group)) BT_BY_GROUP.set(shape.group, new Map());
  const famMap = BT_BY_GROUP.get(shape.group);
  if (!famMap.has(shape.family)) famMap.set(shape.family, []);
  famMap.get(shape.family).push(shape.id);
}

function btPrng(seed, trayIndex, salt) {
  let x = ((seed >>> 0) ^ Math.imul(trayIndex + 1, 2654435761) ^ Math.imul(salt + 1, 2246822519)) >>> 0;
  return () => {
    x = (x + 1831565813) >>> 0;
    let z = x;
    z = Math.imul(z ^ (z >>> 15), z | 1);
    z ^= z + Math.imul(z ^ (z >>> 7), z | 61);
    return ((z ^ (z >>> 14)) >>> 0) / 4294967296;
  };
}

function btNextTray(seed, trayIndex) {
  const groups = Object.keys(BT_WEIGHTS);
  const totalW = groups.reduce((s, g) => s + BT_WEIGHTS[g], 0);
  for (let salt = 0; ; salt++) {
    const rng = btPrng(seed, trayIndex, salt);
    const tray = [];
    for (let k = 0; k < 3; k++) {
      let pick = rng() * totalW;
      const g = groups.find((x) => (pick -= BT_WEIGHTS[x]) < 0) || 'small';
      const fams = [...BT_BY_GROUP.get(g).keys()];
      const fam = fams[Math.floor(rng() * fams.length)];
      const list = BT_BY_GROUP.get(g).get(fam);
      tray.push(list[Math.floor(rng() * list.length)]);
    }
    if (tray.filter((id) => BT_SHAPES[id].group === 'large').length < 3 && tray.filter((id) => id === 'O3').length < 2) {
      return tray;
    }
  }
}

function btCanPlace(board, locked, id, r0, c0) {
  return BT_SHAPES[id].cells.every(([dr, dc]) => {
    const r = r0 + dr, c = c0 + dc;
    if (r < 0 || r >= 8 || c < 0 || c >= 8) return false;
    const idx = r * 8 + c;
    return board[idx] === 0 && locked[idx] === 0;
  });
}

function btAnyLegal(board, locked, tray) {
  for (const id of tray) {
    if (!id) continue;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (btCanPlace(board, locked, id, r, c)) return true;
      }
    }
  }
  return false;
}

function spawnGoldCell(room) {
  if (!room.state.gold) {
    room.state.goldCell = -1;
    return;
  }
  room.state.goldCell = Math.floor(Math.random() * 64);
  room.state.goldLeft = 10;
}

function finishBatTran(room, reason) {
  room.state.standings.clear();
  const sorted = [...room.state.players.values()].sort((a, b) => b.score - a.score || b.lines - a.lines);
  sorted.forEach((p, idx) => {
    const st = new BtStandingState();
    st.seat = p.seat;
    st.rank = idx + 1;
    st.score = p.score;
    st.lines = p.lines;
    st.bestStreak = p.bestStreak;
    st.bursts = p.bursts;
    st.placements = p.placements;
    st.left = p.left;
    st.personalBest = Math.max(p.personalBest, p.score);
    st.newBest = p.score > p.best;
    const stats = room._bt?.stats.get(p.seat);
    if (stats) {
      st.golds = stats.golds;
      st.fromPlace = stats.fromPlace;
      st.fromClear = stats.fromClear;
      st.fromBoard = stats.fromBoard;
      st.fromGold = stats.fromGold;
      st.boardClears = stats.boardClears;
    }
    room.state.standings.push(st);
  });
  const winner = sorted[0]?.seat || '';
  room.state.winner = winner;
  room.state.endReason = reason;
  room.state.secondsLeft = -1;
  room.finishMatch({ winner, reason });
}

export const batTranEngine = {
  seatPool: () => ['1', '2', '3', '4', '5', '6', '7', '8'],

  applySettings(state, s) {
    if (!s) return;
    if ([0, 120, 180, 300].includes(s.duration)) state.duration = s.duration;
    if (typeof s.aimLeader === 'boolean') state.aimLeader = s.aimLeader;
    if (typeof s.comboAttack === 'boolean') state.comboAttack = s.comboAttack;
    if (typeof s.gold === 'boolean') state.gold = s.gold;
  },

  sendPrivate(room, client) {
    const rt = room._bt;
    const p = room.findPlayer(client?.sessionId);
    if (!rt || !p) return;
    const st = rt.trays.get(p.seat);
    if (st) client.send('bat-tran:private', { game: room.state.game, tray: st.tray, trayIndex: st.trayIndex });
  },

  startMatch(room) {
    const seed = Date.now() >>> 0;
    room.state.game += 1;
    room.state.winner = '';
    room.state.endReason = '';
    room.state.countdown = 3;
    room.state.sprint = false;
    room.state.secondsLeft = room.state.duration > 0 ? room.state.duration + 3 : -1;
    room.state.standings.clear();
    room._bt = { seed, trays: new Map(), stats: new Map(), misses: new Map() };

    spawnGoldCell(room);
    for (const [sid, p] of room.state.players.entries()) {
      p.board = '0'.repeat(64);
      p.locked = '0'.repeat(64);
      p.aimed = '0'.repeat(64);
      p.score = 0;
      p.lines = 0;
      p.streak = 0;
      p.placements = 0;
      p.bestStreak = 0;
      p.bursts = 0;
      p.status = 'playing';
      p.eventSeq = 0;
      p.lastEvent = '';
      p.lastAmount = 0;

      const tray = btNextTray(seed, 0);
      room._bt.trays.set(p.seat, { tray, trayIndex: 0 });
      room._bt.stats.set(p.seat, { golds: 0, fromPlace: 0, fromClear: 0, fromBoard: 0, fromGold: 0, boardClears: 0 });
      room._bt.misses.set(p.seat, 0);

      const client = room.clients.find((c) => c.sessionId === sid);
      if (client) client.send('bat-tran:private', { game: room.state.game, tray, trayIndex: 0 });
    }
  },

  handleAction(room, client, action, forcedSeat = null) {
    if (action?.type === 'REQUEST_PRIVATE') return this.sendPrivate(room, client);
    if (room.state.status !== 'playing' || room.state.countdown > 0) return;
    const player = forcedSeat
      ? [...room.state.players.values()].find((p) => p.seat === forcedSeat)
      : room.findPlayer(client?.sessionId);
    if (!player || player.status !== 'playing') return;

    if (action.type === 'PLACE') {
      const rt = room._bt;
      const tState = rt.trays.get(player.seat);
      const slot = Number(action.slot);
      const r0 = Number(action.row);
      const c0 = Number(action.col);
      const pieceId = tState?.tray?.[slot];
      if (!pieceId) return room.reject(client, 'BAD_SLOT');

      const board = [...player.board].map(Number);
      const locked = [...player.locked].map(Number);
      if (!btCanPlace(board, locked, pieceId, r0, c0)) return room.reject(client, 'NO_FIT');

      const shape = BT_SHAPES[pieceId];
      const famIdx = BT_FAMILIES.indexOf(shape.family) + 1;
      const landed = Array(64).fill('0');
      let hitGold = false;

      for (const [dr, dc] of shape.cells) {
        const idx = (r0 + dr) * 8 + (c0 + dc);
        board[idx] = famIdx;
        landed[idx] = '1';
        if (idx === room.state.goldCell) hitGold = true;
      }

      const fullRows = [];
      const fullCols = [];
      for (let i = 0; i < 8; i++) {
        if ([0, 1, 2, 3, 4, 5, 6, 7].every((j) => board[i * 8 + j] !== 0)) fullRows.push(i);
        if ([0, 1, 2, 3, 4, 5, 6, 7].every((j) => board[j * 8 + i] !== 0)) fullCols.push(i);
      }
      for (const r of fullRows) for (let c = 0; c < 8; c++) board[r * 8 + c] = 0;
      for (const c of fullCols) for (let r = 0; r < 8; r++) board[r * 8 + c] = 0;

      const clearedCount = fullRows.length + fullCols.length;
      const boardCleared = clearedCount > 0 && board.every((x) => x === 0);
      let misses = rt.misses.get(player.seat) ?? 0;
      if (clearedCount > 0) {
        player.streak += 1;
        misses = 0;
      } else {
        misses += 1;
        if (misses >= 3) { player.streak = 0; misses = 0; }
      }
      rt.misses.set(player.seat, misses);
      if (player.streak > player.bestStreak) player.bestStreak = player.streak;

      const mult = room.state.sprint ? 2 : 1;
      const streakMult = player.streak <= 1 ? 1 : Math.min(3, 1 + 0.5 * (player.streak - 1));
      const pPlace = shape.cells.length * mult;
      const pClear = clearedCount > 0 ? Math.floor(10 * clearedCount * clearedCount * streakMult) * mult : 0;
      const pBoard = boardCleared ? 300 * mult : 0;
      const pGold = hitGold ? 150 : 0;
      const gained = pPlace + pClear + pBoard + pGold;

      const st = rt.stats.get(player.seat);
      if (st) {
        st.fromPlace += pPlace;
        st.fromClear += pClear;
        st.fromBoard += pBoard;
        st.fromGold += pGold;
        if (hitGold) st.golds += 1;
        if (boardCleared) st.boardClears += 1;
      }

      player.board = board.join('');
      player.score += gained;
      player.lines += clearedCount;
      player.placements += 1;
      player.landSeq += 1;
      player.landed = landed.join('');
      player.landRows = Array.from({ length: 8 }, (_, r) => (fullRows.includes(r) ? '1' : '0')).join('');
      player.landCols = Array.from({ length: 8 }, (_, c) => (fullCols.includes(c) ? '1' : '0')).join('');
      if (clearedCount > 0) {
        player.eventSeq += 1;
        player.lastEvent = 'clear';
        player.lastAmount = pClear + pBoard;
      }
      if (hitGold) {
        room.state.goldSeq += 1;
        room.state.goldTakenBy = player.seat;
        spawnGoldCell(room);
      }

      tState.tray[slot] = null;
      if (tState.tray.every((x) => x === null)) {
        tState.trayIndex += 1;
        tState.tray = btNextTray(rt.seed, tState.trayIndex);
      }
      if (client) client.send('bat-tran:private', { game: room.state.game, tray: tState.tray, trayIndex: tState.trayIndex });

      if (!btAnyLegal(board, locked, tState.tray)) {
        player.status = 'stuck';
        const anyPlaying = [...room.state.players.values()].some((x) => x.status === 'playing');
        if (!anyPlaying) finishBatTran(room, 'stuck');
      }
    }
  },

  onTick(room) {
    if (room.state.status !== 'playing') return;
    if (room.state.countdown > 0) {
      room.state.countdown -= 1;
      return;
    }
    if (room.state.goldLeft > 0) {
      room.state.goldLeft -= 1;
      if (room.state.goldLeft === 0) spawnGoldCell(room);
    }
    if (room.state.duration > 0) {
      if (room.state.secondsLeft > 0) room.state.secondsLeft -= 1;
      if (room.state.secondsLeft <= 30) room.state.sprint = true;
      if (room.state.secondsLeft === 0) finishBatTran(room, 'time-up');
    }
  },

  stepBots(room) {
    if (room.state.status !== 'playing' || room.state.countdown > 0) return;
    const rt = room._bt;
    for (const [sid, p] of room.state.players.entries()) {
      if (!sid.startsWith('bot-') || p.status !== 'playing') continue;
      const tState = rt.trays.get(p.seat);
      if (!tState) continue;
      const board = [...p.board].map(Number);
      const locked = [...p.locked].map(Number);
      for (let slot = 0; slot < 3; slot++) {
        const id = tState.tray[slot];
        if (!id) continue;
        let placed = false;
        for (let r = 0; r < 8 && !placed; r++) {
          for (let c = 0; c < 8 && !placed; c++) {
            if (btCanPlace(board, locked, id, r, c)) {
              this.handleAction(room, null, { type: 'PLACE', slot, row: r, col: c }, p.seat);
              placed = true;
            }
          }
        }
        if (placed) break;
      }
    }
  },
};
