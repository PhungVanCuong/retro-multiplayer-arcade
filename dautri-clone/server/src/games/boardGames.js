import { MSG } from '../../../shared/src/schemas.js';
import { Chess, squareToIndex } from '../../../shared/src/chessEngine.js';
import {
  createInitialCoTuongBoard,
  replayCoTuongMoves,
  legalTargets as ctLegalTargets,
  idxToSquare as ctIdxToSquare,
  pieceSide as ctPieceSide,
} from '../../../shared/src/coTuongEngine.js';
import {
  createInitialOAQPosition,
  validateOAQSow,
  applyOAQSow,
  computeOAQScores,
  OAQ_CELLS,
} from '../../../shared/src/oaqEngine.js';
import {
  SHIP_LENGTHS,
  normalizeFleet,
  encodeFleetFlat,
  isFleetValid,
  generateRandomFleet,
  shipCells,
} from '../../../shared/src/battleshipEngine.js';

function getBotPlayer(room, seat) {
  for (const [sid, p] of room.state.players.entries()) {
    if (sid.startsWith('bot-') && p.seat === seat) return p;
  }
  return null;
}

// =========================================================
// 1. CARO
// =========================================================
function checkCaroWin(board, size, winLen, idx, mark, blockBothEnds) {
  const r0 = Math.floor(idx / size);
  const c0 = idx % size;
  const dirs = [[0, 1], [1, 0], [1, 1], [1, -1]];
  for (const [dr, dc] of dirs) {
    const line = [idx];
    for (let s = 1; ; s++) {
      const r = r0 + dr * s, c = c0 + dc * s;
      if (r < 0 || r >= size || c < 0 || c >= size || board[r * size + c] !== mark) break;
      line.push(r * size + c);
    }
    for (let s = 1; ; s++) {
      const r = r0 - dr * s, c = c0 - dc * s;
      if (r < 0 || r >= size || c < 0 || c >= size || board[r * size + c] !== mark) break;
      line.unshift(r * size + c);
    }
    if (line.length >= winLen) {
      if (blockBothEnds && line.length === winLen) {
        const opp = mark === 'X' ? 'O' : 'X';
        const fR = Math.floor(line[0] / size) - dr;
        const fC = (line[0] % size) - dc;
        const bR = Math.floor(line[line.length - 1] / size) + dr;
        const bC = (line[line.length - 1] % size) + dc;
        const blockedFront = fR >= 0 && fR < size && fC >= 0 && fC < size && board[fR * size + fC] === opp;
        const blockedBack = bR >= 0 && bR < size && bC >= 0 && bC < size && board[bR * size + bC] === opp;
        if (blockedFront && blockedBack) continue;
      }
      return line.slice(0, winLen);
    }
  }
  return null;
}

export const caroEngine = {
  seatPool: () => ['X', 'O'],
  applySettings(state, rules) {
    if (Number.isInteger(rules.boardSize)) state.boardSize = rules.boardSize;
    if (Number.isInteger(rules.winLength)) state.winLength = Math.min(rules.winLength, state.boardSize);
    if (Number.isInteger(rules.turnSeconds)) state.turnSeconds = rules.turnSeconds;
    if (typeof rules.blockBothEnds === 'boolean') state.blockBothEnds = rules.blockBothEnds;
    if (typeof rules.swap1 === 'boolean') state.swap1 = rules.swap1;
  },
  startMatch(room) {
    const s = room.state;
    const total = s.boardSize * s.boardSize;
    s.board.clear();
    for (let i = 0; i < total; i++) s.board.push('');
    s.currentPlayer = 'X';
    s.opening = '';
    s.winner = '';
    s.endReason = '';
    s.winLine.clear();
    s.lastMove = -1;
    s.moveCount = 0;
    s.turnSecondsLeft = s.turnSeconds > 0 ? s.turnSeconds : -1;
  },
  handleAction(room, client, action) {
    const s = room.state;
    const player = s.players.get(client.sessionId);
    if (!player) return;

    if (action.type === 'RESIGN' && s.status === 'playing') {
      const opp = player.seat === 'X' ? 'O' : 'X';
      s.endReason = 'resignation';
      room.finishMatch({ winner: opp, reason: 'resignation' });
      return;
    }

    if (s.status !== 'playing') {
      client.send(MSG.GAME_REJECTED, { reason: 'MATCH_NOT_PLAYING' });
      return;
    }

    if (action.type === 'CHOOSE_SIDE' && s.opening === 'swap1' && player.seat === s.currentPlayer) {
      if (action.swap) {
        for (const p of s.players.values()) p.seat = p.seat === 'X' ? 'O' : 'X';
      }
      s.opening = 'done';
      s.currentPlayer = 'O';
      s.turnSecondsLeft = s.turnSeconds > 0 ? s.turnSeconds : -1;
      room.scheduleBotTurnIfNeeded();
      return;
    }

    if (action.type === 'PLACE_MARK') {
      if (player.seat !== s.currentPlayer || s.opening === 'swap1') {
        client.send(MSG.GAME_REJECTED, { reason: 'NOT_YOUR_TURN' });
        return;
      }
      const { row, col } = action;
      if (!Number.isInteger(row) || !Number.isInteger(col) || row < 0 || col < 0 || row >= s.boardSize || col >= s.boardSize) {
        client.send(MSG.GAME_REJECTED, { reason: 'OUT_OF_BOUNDS' });
        return;
      }
      const idx = row * s.boardSize + col;
      if (s.board[idx]) {
        client.send(MSG.GAME_REJECTED, { reason: 'CELL_OCCUPIED' });
        return;
      }
      const mark = s.currentPlayer;
      s.board[idx] = mark;
      s.lastMove = idx;
      s.moveCount += 1;

      const winLine = checkCaroWin(s.board, s.boardSize, s.winLength, idx, mark, s.blockBothEnds);
      if (winLine) {
        s.winLine.clear();
        winLine.forEach((n) => s.winLine.push(n));
        s.endReason = 'line';
        room.finishMatch({ winner: mark, reason: 'line' });
        return;
      }
      if (s.moveCount >= s.boardSize * s.boardSize) {
        s.endReason = 'full-board';
        room.finishMatch({ winner: '', reason: 'full-board' });
        return;
      }

      if (s.swap1 && s.moveCount === 3 && !s.opening) {
        s.opening = 'swap1';
        s.currentPlayer = 'O';
      } else {
        s.currentPlayer = mark === 'X' ? 'O' : 'X';
      }
      s.turnSecondsLeft = s.turnSeconds > 0 ? s.turnSeconds : -1;
      room.scheduleBotTurnIfNeeded();
    }
  },
  onTick(room) {
    const s = room.state;
    if (s.turnSeconds > 0 && s.turnSecondsLeft > 0) {
      s.turnSecondsLeft -= 1;
      if (s.turnSecondsLeft <= 0) {
        const winner = s.currentPlayer === 'X' ? 'O' : 'X';
        s.endReason = 'timeout';
        room.finishMatch({ winner, reason: 'timeout' });
      }
    }
  },
  stepBots(room) {
    const s = room.state;
    const bot = getBotPlayer(room, s.currentPlayer);
    if (!bot) return false;
    const fakeClient = { sessionId: [...s.players.entries()].find(([, p]) => p === bot)?.[0], send() {} };

    if (s.opening === 'swap1') {
      caroEngine.handleAction(room, fakeClient, { type: 'CHOOSE_SIDE', swap: false });
      return true;
    }

    const sz = s.boardSize;
    const myMark = s.currentPlayer;
    const oppMark = myMark === 'X' ? 'O' : 'X';
    let bestIdx = -1;
    let bestScore = -Infinity;
    const center = (sz - 1) / 2;

    const lineScore = (idx, mark) => {
      const r0 = Math.floor(idx / sz), c0 = idx % sz;
      let total = 0;
      for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
        let len = 1, open = 0;
        for (let k = 1; k < s.winLength; k++) {
          const r = r0 + dr * k, c = c0 + dc * k;
          if (r < 0 || r >= sz || c < 0 || c >= sz) break;
          const v = s.board[r * sz + c];
          if (v === mark) len++;
          else { if (!v) open++; break; }
        }
        for (let k = 1; k < s.winLength; k++) {
          const r = r0 - dr * k, c = c0 - dc * k;
          if (r < 0 || r >= sz || c < 0 || c >= sz) break;
          const v = s.board[r * sz + c];
          if (v === mark) len++;
          else { if (!v) open++; break; }
        }
        if (len >= s.winLength) total += 100000;
        else if (len === s.winLength - 1 && open > 0) total += open === 2 ? 12000 : 3000;
        else if (len === 3 && open === 2) total += 1200;
        else total += len * len * (open + 1) * 10;
      }
      return total;
    };

    for (let i = 0; i < sz * sz; i++) {
      if (s.board[i]) continue;
      const r = Math.floor(i / sz), c = i % sz;
      const atk = lineScore(i, myMark);
      const def = lineScore(i, oppMark) * 0.95;
      const pos = 10 - (Math.abs(r - center) + Math.abs(c - center)) * 0.3;
      const sc = atk + def + pos + Math.random() * 2;
      if (sc > bestScore) {
        bestScore = sc;
        bestIdx = i;
      }
    }
    if (bestIdx >= 0) {
      caroEngine.handleAction(room, fakeClient, {
        type: 'PLACE_MARK',
        row: Math.floor(bestIdx / sz),
        col: bestIdx % sz,
      });
      return true;
    }
    return false;
  },
};

// =========================================================
// 2. CHESS
// =========================================================
function syncChessToState(state, chess) {
  const flat = chess.board().flat();
  state.board.clear();
  for (const sq of flat) {
    state.board.push(sq ? `${sq.color}${sq.type}` : '');
  }
  state.fen = chess.fen();
  state.currentPlayer = chess.turn();
}

export const chessEngine = {
  seatPool: () => ['w', 'b'],
  applySettings(state, rules) {
    if (Number.isInteger(rules?.minutes) && [0, 1, 3, 5, 10, 15, 30].includes(rules.minutes)) {
      state.timeLimitMinutes = rules.minutes;
      state.whiteTimeMs = rules.minutes * 60000;
      state.blackTimeMs = rules.minutes * 60000;
    }
  },
  startMatch(room) {
    const chess = new Chess();
    room._chess = chess;
    const s = room.state;
    s.moves.clear();
    s.history.clear();
    s.winner = '';
    s.reason = '';
    s.drawOffer = '';
    s.selection = '';
    s.whiteTimeMs = s.timeLimitMinutes * 60000;
    s.blackTimeMs = s.timeLimitMinutes * 60000;
    syncChessToState(s, chess);
  },
  handleAction(room, client, action) {
    const s = room.state;
    const player = s.players.get(client.sessionId);
    if (!player) return;

    if (action.type === 'SET_TIME_CONTROL') {
      if (client.sessionId !== s.ownerSessionId) {
        client.send(MSG.GAME_REJECTED, { reason: 'NOT_ROOM_OWNER' });
        return;
      }
      if (s.status === 'playing') {
        client.send(MSG.GAME_REJECTED, { reason: 'MATCH_IN_PROGRESS' });
        return;
      }
      chessEngine.applySettings(s, action);
      return;
    }

    if (s.status !== 'playing') {
      client.send(MSG.GAME_REJECTED, { reason: 'MATCH_NOT_PLAYING' });
      return;
    }

    if (action.type === 'RESIGN') {
      const winner = player.seat === 'w' ? 'b' : 'w';
      room.finishMatch({ winner, reason: 'resignation' });
      return;
    }

    if (action.type === 'OFFER_DRAW') {
      if (s.drawOffer) {
        client.send(MSG.GAME_REJECTED, { reason: 'DRAW_OFFER_PENDING' });
        return;
      }
      s.drawOffer = player.seat;
      return;
    }

    if (action.type === 'RESPOND_DRAW') {
      if (!s.drawOffer || s.drawOffer === player.seat) {
        client.send(MSG.GAME_REJECTED, { reason: 'NO_DRAW_OFFER' });
        return;
      }
      s.drawOffer = '';
      if (action.accept) {
        room.finishMatch({ winner: '', reason: 'agreement' });
      }
      return;
    }

    if (action.type === 'MOVE') {
      const chess = room._chess;
      if (!chess || player.seat !== chess.turn()) {
        client.send(MSG.GAME_REJECTED, { reason: 'NOT_YOUR_TURN' });
        return;
      }
      let mv = null;
      try {
        mv = chess.move({ from: action.from, to: action.to, ...(action.promotion ? { promotion: action.promotion } : {}) });
      } catch {
        mv = null;
      }
      if (!mv) {
        client.send(MSG.GAME_REJECTED, { reason: 'ILLEGAL_MOVE' });
        return;
      }
      s.drawOffer = '';
      s.selection = '';
      s.moves.push(`${mv.from}${mv.to}${mv.promotion || ''}`);
      s.history.push(mv.san);
      syncChessToState(s, chess);

      if (chess.isCheckmate()) {
        room.finishMatch({ winner: mv.color, reason: 'checkmate' });
      } else if (chess.isDraw()) {
        const reason = chess.isStalemate()
          ? 'stalemate'
          : chess.isInsufficientMaterial()
            ? 'insufficient material'
            : chess.isThreefoldRepetition()
              ? 'threefold repetition'
              : 'fifty-move rule';
        room.finishMatch({ winner: '', reason });
      } else {
        room.scheduleBotTurnIfNeeded();
      }
    }
  },
  onTick(room) {
    const s = room.state;
    if (s.timeLimitMinutes <= 0) return;
    if (s.currentPlayer === 'w') {
      s.whiteTimeMs = Math.max(0, s.whiteTimeMs - 1000);
      if (s.whiteTimeMs <= 0) room.finishMatch({ winner: 'b', reason: 'timeout' });
    } else {
      s.blackTimeMs = Math.max(0, s.blackTimeMs - 1000);
      if (s.blackTimeMs <= 0) room.finishMatch({ winner: 'w', reason: 'timeout' });
    }
  },
  stepBots(room) {
    const chess = room._chess;
    const s = room.state;
    if (!chess) return false;
    const bot = getBotPlayer(room, chess.turn());
    if (!bot) return false;
    const fakeClient = { sessionId: [...s.players.entries()].find(([, p]) => p === bot)?.[0], send() {} };

    const legal = chess.moves({ verbose: true });
    if (!legal.length) return false;
    const vals = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
    let best = legal[0];
    let bestScore = -Infinity;
    for (const m of legal) {
      let sc = Math.random() * 15;
      if (m.captured) sc += vals[m.captured] - vals[m.piece] * 0.1 + 200;
      if (m.promotion) sc += vals[m.promotion];
      if (m.san.includes('#')) sc += 100000;
      else if (m.san.includes('+')) sc += 45;
      const toIdx = squareToIndex(m.to);
      const r = Math.floor(toIdx / 8), c = toIdx % 8;
      if (r >= 2 && r <= 5 && c >= 2 && c <= 5) sc += 12;
      if (sc > bestScore) {
        bestScore = sc;
        best = m;
      }
    }
    chessEngine.handleAction(room, fakeClient, { type: 'MOVE', from: best.from, to: best.to, promotion: best.promotion });
    return true;
  },
};

// =========================================================
// 3. CO TUONG (XIANGQI)
// =========================================================
export const coTuongEngine = {
  seatPool: () => ['r', 'b'],
  applySettings(state, rules) {
    if (Number.isInteger(rules?.minutes) && [0, 5, 10, 15, 20, 30].includes(rules.minutes)) {
      state.timeLimitMinutes = rules.minutes;
      state.redTimeMs = rules.minutes * 60000;
      state.blackTimeMs = rules.minutes * 60000;
    }
  },
  startMatch(room) {
    const s = room.state;
    room._ctMoves = [];
    s.moves.clear();
    s.history.clear();
    s.board.clear();
    createInitialCoTuongBoard().forEach((c) => s.board.push(c));
    s.currentPlayer = 'r';
    s.winner = '';
    s.reason = '';
    s.drawOffer = '';
    s.selection = '';
    s.redTimeMs = s.timeLimitMinutes * 60000;
    s.blackTimeMs = s.timeLimitMinutes * 60000;
  },
  handleAction(room, client, action) {
    const s = room.state;
    const player = s.players.get(client.sessionId);
    if (!player) return;

    if (action.type === 'SET_TIME_CONTROL') {
      if (client.sessionId !== s.ownerSessionId) {
        client.send(MSG.GAME_REJECTED, { reason: 'NOT_ROOM_OWNER' });
        return;
      }
      if (s.status === 'playing') {
        client.send(MSG.GAME_REJECTED, { reason: 'MATCH_IN_PROGRESS' });
        return;
      }
      coTuongEngine.applySettings(s, action);
      return;
    }

    if (s.status !== 'playing') {
      client.send(MSG.GAME_REJECTED, { reason: 'MATCH_NOT_PLAYING' });
      return;
    }

    if (action.type === 'RESIGN') {
      const winner = player.seat === 'r' ? 'b' : 'r';
      room.finishMatch({ winner, reason: 'resignation' });
      return;
    }

    if (action.type === 'OFFER_DRAW') {
      if (s.drawOffer) {
        client.send(MSG.GAME_REJECTED, { reason: 'DRAW_OFFER_PENDING' });
        return;
      }
      s.drawOffer = player.seat;
      return;
    }

    if (action.type === 'RESPOND_DRAW') {
      if (!s.drawOffer || s.drawOffer === player.seat) {
        client.send(MSG.GAME_REJECTED, { reason: 'NO_DRAW_OFFER' });
        return;
      }
      s.drawOffer = '';
      if (action.accept) room.finishMatch({ winner: '', reason: 'agreement' });
      return;
    }

    if (action.type === 'MOVE') {
      if (player.seat !== s.currentPlayer) {
        client.send(MSG.GAME_REJECTED, { reason: 'NOT_YOUR_TURN' });
        return;
      }
      const moveStr = `${action.from}${action.to}`;
      const cand = [...(room._ctMoves || []), moveStr];
      const res = replayCoTuongMoves(cand);
      if (!res) {
        client.send(MSG.GAME_REJECTED, { reason: 'ILLEGAL_MOVE' });
        return;
      }
      room._ctMoves = cand;
      s.drawOffer = '';
      s.selection = '';
      s.moves.push(moveStr);
      s.history.clear();
      res.history.forEach((h) => s.history.push(h));
      s.board.clear();
      res.board.forEach((cell) => s.board.push(cell));
      s.currentPlayer = res.sideToMove;

      if (res.outcome.status === 'won') {
        room.finishMatch({ winner: res.outcome.winner, reason: res.outcome.reason });
      } else if (res.outcome.status === 'draw') {
        room.finishMatch({ winner: '', reason: res.outcome.reason });
      } else {
        room.scheduleBotTurnIfNeeded();
      }
    }
  },
  onTick(room) {
    const s = room.state;
    if (s.timeLimitMinutes <= 0) return;
    if (s.currentPlayer === 'r') {
      s.redTimeMs = Math.max(0, s.redTimeMs - 1000);
      if (s.redTimeMs <= 0) room.finishMatch({ winner: 'b', reason: 'timeout' });
    } else {
      s.blackTimeMs = Math.max(0, s.blackTimeMs - 1000);
      if (s.blackTimeMs <= 0) room.finishMatch({ winner: 'r', reason: 'timeout' });
    }
  },
  stepBots(room) {
    const s = room.state;
    const bot = getBotPlayer(room, s.currentPlayer);
    if (!bot) return false;
    const fakeClient = { sessionId: [...s.players.entries()].find(([, p]) => p === bot)?.[0], send() {} };

    const board = Array.from(s.board);
    const vals = { k: 0, a: 120, b: 120, n: 400, c: 450, r: 900, p: 100 };
    const cand = [];
    for (let i = 0; i < board.length; i++) {
      if (ctPieceSide(board[i]) !== s.currentPlayer) continue;
      for (const to of ctLegalTargets(board, i)) {
        const cap = board[to];
        const score = (cap ? vals[cap[1]] + 300 : 0) + Math.random() * 25;
        cand.push({ from: ctIdxToSquare(i), to: ctIdxToSquare(to), score });
      }
    }
    if (!cand.length) return false;
    cand.sort((a, b) => b.score - a.score);
    coTuongEngine.handleAction(room, fakeClient, { type: 'MOVE', from: cand[0].from, to: cand[0].to });
    return true;
  },
};

// =========================================================
// 4. O AN QUAN
// =========================================================
function syncOAQPosition(s, pos) {
  s.cells.clear();
  pos.cells.forEach((v) => s.cells.push(v));
  s.quan.clear();
  pos.quan.forEach((v) => s.quan.push(v));
  s.captured.clear();
  pos.captured.forEach((v) => s.captured.push(v));
  s.quanCaptured.clear();
  pos.quanCaptured.forEach((v) => s.quanCaptured.push(v));
  s.borrowed.clear();
  pos.borrowed.forEach((v) => s.borrowed.push(v));
}

export const oaqEngine = {
  seatPool: () => ['S', 'N'],
  applySettings(state, rules) {
    if (Number.isInteger(rules?.turnSeconds)) state.turnSeconds = rules.turnSeconds;
    if (typeof rules?.quanNon === 'boolean') state.quanNon = rules.quanNon;
    if (Number.isInteger(rules?.quanValue)) state.quanValue = rules.quanValue;
  },
  startMatch(room) {
    const s = room.state;
    const pos = createInitialOAQPosition();
    room._oaqPos = pos;
    syncOAQPosition(s, pos);
    s.currentPlayer = 'S';
    s.winner = '';
    s.endReason = '';
    s.lastCell = -1;
    s.lastDirection = 1;
    s.moveCount = 0;
    s.selection = '';
    s.turnSecondsLeft = s.turnSeconds > 0 ? s.turnSeconds : -1;
  },
  handleAction(room, client, action) {
    const s = room.state;
    const player = s.players.get(client.sessionId);
    if (!player) return;
    if (s.status !== 'playing') {
      client.send(MSG.GAME_REJECTED, { reason: 'MATCH_NOT_PLAYING' });
      return;
    }

    if (action.type === 'RESIGN') {
      const winner = player.seat === 'S' ? 'N' : 'S';
      s.endReason = 'resignation';
      room.finishMatch({ winner, reason: 'resignation' });
      return;
    }

    if (action.type === 'SOW') {
      if (player.seat !== s.currentPlayer) {
        client.send(MSG.GAME_REJECTED, { reason: 'NOT_YOUR_TURN' });
        return;
      }
      const { cell, direction } = action;
      if (direction !== 1 && direction !== -1) {
        client.send(MSG.GAME_REJECTED, { reason: 'ILLEGAL_MOVE' });
        return;
      }
      const err = validateOAQSow(room._oaqPos, player.seat, cell);
      if (err) {
        client.send(MSG.GAME_REJECTED, { reason: err });
        return;
      }

      const res = applyOAQSow(room._oaqPos, player.seat, cell, direction, {
        quanNon: s.quanNon,
        quanValue: s.quanValue,
      });
      room._oaqPos = res.position;
      syncOAQPosition(s, res.position);
      s.lastCell = cell;
      s.lastDirection = direction;
      s.moveCount += 1;
      s.selection = '';

      if (res.end) {
        const [scS, scN] = computeOAQScores(res.position, s.quanValue);
        const winner = scS > scN ? 'S' : scN > scS ? 'N' : '';
        s.endReason = res.end;
        room.finishMatch({ winner, reason: res.end });
        return;
      }

      s.currentPlayer = res.next;
      s.turnSecondsLeft = s.turnSeconds > 0 ? s.turnSeconds : -1;
      room.scheduleBotTurnIfNeeded();
    }
  },
  onTick(room) {
    const s = room.state;
    if (s.turnSeconds > 0 && s.turnSecondsLeft > 0) {
      s.turnSecondsLeft -= 1;
      if (s.turnSecondsLeft <= 0) {
        const winner = s.currentPlayer === 'S' ? 'N' : 'S';
        s.endReason = 'timeout';
        room.finishMatch({ winner, reason: 'timeout' });
      }
    }
  },
  stepBots(room) {
    const s = room.state;
    const bot = getBotPlayer(room, s.currentPlayer);
    if (!bot) return false;
    const fakeClient = { sessionId: [...s.players.entries()].find(([, p]) => p === bot)?.[0], send() {} };

    const validCells = OAQ_CELLS[s.currentPlayer].filter((c) => room._oaqPos.cells[c] > 0);
    if (!validCells.length) return false;
    let best = { cell: validCells[0], dir: 1, score: -Infinity };
    for (const c of validCells) {
      for (const dir of [-1, 1]) {
        const sim = applyOAQSow(room._oaqPos, s.currentPlayer, c, dir, { quanNon: s.quanNon, quanValue: s.quanValue });
        const [scS, scN] = computeOAQScores(sim.position, s.quanValue);
        const mySc = s.currentPlayer === 'S' ? scS - scN : scN - scS;
        const val = mySc + Math.random() * 0.5;
        if (val > best.score) best = { cell: c, dir, score: val };
      }
    }
    oaqEngine.handleAction(room, fakeClient, { type: 'SOW', cell: best.cell, direction: best.dir });
    return true;
  },
};

// =========================================================
// 5. BATTLESHIP
// =========================================================
export const battleshipEngine = {
  seatPool: () => ['A', 'B'],
  applySettings(state, rules) {
    if ([8, 10].includes(rules?.gridSize)) state.gridSize = rules.gridSize;
    if (typeof rules?.shootAgainOnHit === 'boolean') state.shootAgainOnHit = rules.shootAgainOnHit;
    if (typeof rules?.allowTouching === 'boolean') state.allowTouching = rules.allowTouching;
    if (Number.isInteger(rules?.turnSeconds)) state.turnSeconds = rules.turnSeconds;
  },
  sendPrivate(room, client) {
    const seat = room.state.players.get(client.sessionId)?.seat;
    const fleet = seat ? room._bsFleets?.[seat] : null;
    if (fleet) {
      client.send('battleship:fleet', { fleet: encodeFleetFlat(fleet) });
    }
  },
  startMatch(room) {
    const s = room.state;
    const cells = s.gridSize * s.gridSize;
    room._bsFleets = {};
    for (const [sid, p] of s.players.entries()) {
      p.waters.clear();
      for (let i = 0; i < cells; i++) p.waters.push(0);
      p.sunk.clear();
      p.reveal.clear();
      p.placed = false;
      if (sid.startsWith('bot-')) {
        room._bsFleets[p.seat] = generateRandomFleet({ gridSize: s.gridSize, allowTouching: s.allowTouching });
        p.placed = true;
      }
    }
    s.phase = 'placing';
    s.currentPlayer = 'A';
    s.winner = '';
    s.endReason = '';
    s.lastShotSeat = '';
    s.lastShot = -1;
    s.moveCount = 0;
    s.secondsLeft = s.turnSeconds > 0 ? s.turnSeconds : -1;
  },
  handleAction(room, client, action) {
    const s = room.state;
    const player = s.players.get(client.sessionId);
    if (!player) return;
    if (s.status !== 'playing') {
      client.send(MSG.GAME_REJECTED, { reason: 'MATCH_NOT_PLAYING' });
      return;
    }

    if (action.type === 'PLACE_FLEET') {
      if (s.phase !== 'placing') {
        client.send(MSG.GAME_REJECTED, { reason: 'WRONG_PHASE' });
        return;
      }
      if (player.placed) {
        client.send(MSG.GAME_REJECTED, { reason: 'ALREADY_PLACED' });
        return;
      }
      const ships = normalizeFleet(action.fleet, s.gridSize);
      if (!ships || !isFleetValid(ships, { gridSize: s.gridSize, allowTouching: s.allowTouching })) {
        client.send(MSG.GAME_REJECTED, { reason: 'BAD_FLEET' });
        return;
      }
      room._bsFleets[player.seat] = ships;
      player.placed = true;
      client.send('battleship:fleet', { fleet: encodeFleetFlat(ships) });

      const allPlaced = [...s.players.values()].every((p) => p.placed);
      if (allPlaced) {
        s.phase = 'battle';
        s.currentPlayer = 'A';
        s.secondsLeft = s.turnSeconds > 0 ? s.turnSeconds : -1;
        room.scheduleBotTurnIfNeeded();
      }
      return;
    }

    if (action.type === 'FIRE') {
      if (s.phase !== 'battle') {
        client.send(MSG.GAME_REJECTED, { reason: 'WRONG_PHASE' });
        return;
      }
      if (player.seat !== s.currentPlayer) {
        client.send(MSG.GAME_REJECTED, { reason: 'NOT_YOUR_TURN' });
        return;
      }
      const { x, y } = action;
      if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || y < 0 || x >= s.gridSize || y >= s.gridSize) {
        client.send(MSG.GAME_REJECTED, { reason: 'OUT_OF_BOUNDS' });
        return;
      }
      const targetEntry = [...s.players.values()].find((p) => p.seat !== player.seat);
      if (!targetEntry) return;
      const cellIdx = y * s.gridSize + x;
      if (targetEntry.waters[cellIdx] !== 0) {
        client.send(MSG.GAME_REJECTED, { reason: 'ALREADY_FIRED' });
        return;
      }
      const enemyFleet = room._bsFleets[targetEntry.seat] || [];
      let hitShip = null;
      for (const ship of enemyFleet) {
        if (shipCells(ship).some((c) => c.x === x && c.y === y)) {
          hitShip = ship;
          break;
        }
      }
      targetEntry.waters[cellIdx] = hitShip ? 2 : 1;
      s.lastShotSeat = player.seat;
      s.lastShot = cellIdx;
      s.moveCount += 1;

      if (hitShip) {
        const allHit = shipCells(hitShip).every((c) => targetEntry.waters[c.y * s.gridSize + c.x] === 2);
        if (allHit) {
          encodeFleetFlat([hitShip]).forEach((n) => targetEntry.sunk.push(n));
        }
        const expectedShips = (SHIP_LENGTHS[s.gridSize] || SHIP_LENGTHS[10]).length;
        if (targetEntry.sunk.length / 4 >= expectedShips) {
          // Reveal unhit opponent fleet on end
          const myFleet = room._bsFleets[player.seat] || [];
          encodeFleetFlat(myFleet).forEach((n) => player.reveal.push(n));
          encodeFleetFlat(enemyFleet).forEach((n) => targetEntry.reveal.push(n));
          s.endReason = 'fleet-sunk';
          room.finishMatch({ winner: player.seat, reason: 'fleet-sunk' });
          return;
        }
      }

      if (!hitShip || !s.shootAgainOnHit) {
        s.currentPlayer = player.seat === 'A' ? 'B' : 'A';
      }
      s.secondsLeft = s.turnSeconds > 0 ? s.turnSeconds : -1;
      room.scheduleBotTurnIfNeeded();
    }
  },
  onTick(room) {
    const s = room.state;
    if (s.turnSeconds <= 0 || s.secondsLeft <= 0) return;
    s.secondsLeft -= 1;
    if (s.secondsLeft <= 0) {
      if (s.phase === 'placing') {
        for (const [sid, p] of s.players.entries()) {
          if (!p.placed) {
            room._bsFleets[p.seat] = generateRandomFleet({ gridSize: s.gridSize, allowTouching: s.allowTouching });
            p.placed = true;
            room.clients.find((c) => c.sessionId === sid)?.send('battleship:fleet', { fleet: encodeFleetFlat(room._bsFleets[p.seat]) });
          }
        }
        s.phase = 'battle';
        s.currentPlayer = 'A';
        s.secondsLeft = s.turnSeconds;
        room.scheduleBotTurnIfNeeded();
      } else {
        const winner = s.currentPlayer === 'A' ? 'B' : 'A';
        s.endReason = 'timeout';
        room.finishMatch({ winner, reason: 'timeout' });
      }
    }
  },
  stepBots(room) {
    const s = room.state;
    if (s.phase !== 'battle') return false;
    const bot = getBotPlayer(room, s.currentPlayer);
    if (!bot) return false;
    const fakeClient = { sessionId: [...s.players.entries()].find(([, p]) => p === bot)?.[0], send() {} };
    const opp = [...s.players.values()].find((p) => p.seat !== bot.seat);
    if (!opp) return false;

    const sz = s.gridSize;
    // Target adjacent to unsunk hits first!
    const sunkCells = new Set();
    for (let i = 0; i + 3 < opp.sunk.length; i += 4) {
      const ship = { x: opp.sunk[i], y: opp.sunk[i + 1], horizontal: opp.sunk[i + 2] === 1, length: opp.sunk[i + 3] };
      shipCells(ship).forEach((c) => sunkCells.add(c.y * sz + c.x));
    }
    const candidates = [];
    for (let idx = 0; idx < sz * sz; idx++) {
      if (opp.waters[idx] === 2 && !sunkCells.has(idx)) {
        const x = idx % sz, y = Math.floor(idx / sz);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = x + dx, ny = y + dy;
          if (nx >= 0 && nx < sz && ny >= 0 && ny < sz && opp.waters[ny * sz + nx] === 0) {
            candidates.push({ x: nx, y: ny });
          }
        }
      }
    }
    let pick;
    if (candidates.length) {
      pick = candidates[Math.floor(Math.random() * candidates.length)];
    } else {
      const parity = [];
      const fallback = [];
      for (let i = 0; i < sz * sz; i++) {
        if (opp.waters[i] === 0) {
          const pt = { x: i % sz, y: Math.floor(i / sz) };
          if ((pt.x + pt.y) % 2 === 0) parity.push(pt);
          else fallback.push(pt);
        }
      }
      const pool = parity.length ? parity : fallback;
      pick = pool[Math.floor(Math.random() * pool.length)];
    }
    if (!pick) return false;
    battleshipEngine.handleAction(room, fakeClient, { type: 'FIRE', x: pick.x, y: pick.y });
    return true;
  },
};
