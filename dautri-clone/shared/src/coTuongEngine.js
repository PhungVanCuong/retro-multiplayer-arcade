// Pure deterministic Co Tuong (Xiangqi) engine (matches dist-BHXiPZMe.js lines 1373-1576 1:1)
export const CO_TUONG_ROWS = 10;
export const CO_TUONG_COLS = 9;
const COORD_RE = /^[a-i][0-9]$/;

export function isValidSquare(sq) {
  return typeof sq === 'string' && COORD_RE.test(sq);
}
export function squareToIdx(sq) {
  return (9 - Number(sq[1])) * 9 + sq.charCodeAt(0) - 97;
}
export function idxToSquare(idx) {
  return `${String.fromCharCode(97 + (idx % 9))}${9 - Math.floor(idx / 9)}`;
}
const rowOf = (idx) => Math.floor(idx / 9);
const colOf = (idx) => idx % 9;
const at = (r, c) => r * 9 + c;
const inBounds = (r, c) => r >= 0 && r < 10 && c >= 0 && c < 9;
export const oppSide = (s) => (s === 'r' ? 'b' : 'r');
export const pieceSide = (p) => (p?.[0] === 'r' ? 'r' : p?.[0] === 'b' ? 'b' : null);

const forwardDelta = (s) => (s === 'r' ? -1 : 1);
const inPalace = (s, r, c) => c >= 3 && c <= 5 && (s === 'r' ? r >= 7 : r <= 2);
const onOwnSide = (s, r) => (s === 'r' ? r >= 5 : r <= 4);

const ORTHO = [[-1, 0], [1, 0], [0, -1], [0, 1]];
const DIAG = [[-1, -1], [-1, 1], [1, -1], [1, 1]];

export function createInitialCoTuongBoard() {
  const b = Array(90).fill('');
  ['r', 'n', 'b', 'a', 'k', 'a', 'b', 'n', 'r'].forEach((p, c) => {
    b[at(0, c)] = `b${p}`;
    b[at(9, c)] = `r${p}`;
  });
  for (const c of [1, 7]) {
    b[at(2, c)] = 'bc';
    b[at(7, c)] = 'rc';
  }
  for (const c of [0, 2, 4, 6, 8]) {
    b[at(3, c)] = 'bp';
    b[at(6, c)] = 'rp';
  }
  return b;
}

export function pseudoLegalTargets(board, from) {
  const piece = board[from] ?? '';
  const side = pieceSide(piece);
  if (!side) return [];
  const r = rowOf(from);
  const c = colOf(from);
  const out = [];
  const push = (tr, tc) => {
    if (!inBounds(tr, tc)) return;
    const tidx = at(tr, tc);
    if (pieceSide(board[tidx]) !== side) out.push(tidx);
  };
  const slide = (isCannon) => {
    for (const [dr, dc] of ORTHO) {
      let jumped = false;
      for (let rr = r + dr, cc = c + dc; inBounds(rr, cc); rr += dr, cc += dc) {
        const occ = board[at(rr, cc)];
        if (!occ) {
          if (!jumped) out.push(at(rr, cc));
          continue;
        }
        if (!isCannon || jumped) {
          if (pieceSide(occ) !== side) out.push(at(rr, cc));
          break;
        }
        jumped = true;
      }
    }
  };
  switch (piece[1]) {
    case 'k':
      for (const [dr, dc] of ORTHO) if (inPalace(side, r + dr, c + dc)) push(r + dr, c + dc);
      break;
    case 'a':
      for (const [dr, dc] of DIAG) if (inPalace(side, r + dr, c + dc)) push(r + dr, c + dc);
      break;
    case 'b':
      for (const [dr, dc] of DIAG) {
        const tr = r + 2 * dr;
        const tc = c + 2 * dc;
        if (onOwnSide(side, tr) && inBounds(tr, tc) && !board[at(r + dr, c + dc)]) push(tr, tc);
      }
      break;
    case 'n':
      for (const [dr, dc] of ORTHO) {
        if (inBounds(r + dr, c + dc) && !board[at(r + dr, c + dc)]) {
          if (dr === 0) {
            push(r - 1, c + 2 * dc);
            push(r + 1, c + 2 * dc);
          } else {
            push(r + 2 * dr, c - 1);
            push(r + 2 * dr, c + 1);
          }
        }
      }
      break;
    case 'r':
      slide(false);
      break;
    case 'c':
      slide(true);
      break;
    case 'p':
      push(r + forwardDelta(side), c);
      if (!onOwnSide(side, r)) {
        push(r, c - 1);
        push(r, c + 1);
      }
      break;
  }
  return out;
}

export function applyCoTuongMove(board, from, to) {
  const next = [...board];
  next[to] = next[from] ?? '';
  next[from] = '';
  return next;
}

export function kingsFacing(board) {
  const rk = board.indexOf('rk');
  const bk = board.indexOf('bk');
  if (rk < 0 || bk < 0 || colOf(rk) !== colOf(bk)) return false;
  for (let i = bk + 9; i < rk; i += 9) if (board[i]) return false;
  return true;
}

export function isSideInCheck(board, side) {
  const k = board.indexOf(`${side}k`);
  if (k < 0) return false;
  if (kingsFacing(board)) return true;
  const opp = oppSide(side);
  return board.some((p, idx) => pieceSide(p) === opp && pseudoLegalTargets(board, idx).includes(k));
}

export function legalTargets(board, from) {
  const side = pieceSide(board[from]);
  if (!side) return [];
  return pseudoLegalTargets(board, from).filter((to) => !isSideInCheck(applyCoTuongMove(board, from, to), side));
}

export function hasAnyLegalMove(board, side) {
  return board.some((p, idx) => pieceSide(p) === side && legalTargets(board, idx).length > 0);
}

export function isInsufficientMaterial(board) {
  return !board.some((p) => p !== '' && 'rncp'.includes(p[1]));
}

const PIECE_VN = { k: 'Tướng', a: 'Sĩ', b: 'Tượng', n: 'Mã', r: 'Xe', c: 'Pháo', p: 'Tốt' };
const colNumberForSide = (side, c) => (side === 'r' ? 9 - c : c + 1);

export function formatMoveVN(board, from, to) {
  const piece = board[from] ?? '';
  const side = pieceSide(piece) ?? 'r';
  const kind = piece[1];
  const label = PIECE_VN[kind] ?? '?';
  const sameCol = [];
  for (let idx = colOf(from); idx < board.length; idx += 9) if (board[idx] === piece) sameCol.push(idx);
  if (side === 'b') sameCol.reverse();
  const posIdx = sameCol.indexOf(from);
  const qualifier = sameCol.length < 2
    ? String(colNumberForSide(side, colOf(from)))
    : posIdx === 0 ? 'trước' : posIdx === sameCol.length - 1 ? 'sau' : 'giữa';
  const dy = (rowOf(from) - rowOf(to)) * -forwardDelta(side);
  if (dy === 0) return `${label} ${qualifier} bình ${colNumberForSide(side, colOf(to))}`;
  return `${label} ${qualifier} ${dy > 0 ? 'tiến' : 'thoái'} ${'abn'.includes(kind) ? colNumberForSide(side, colOf(to)) : Math.abs(dy)}`;
}

export function replayCoTuongMoves(moves) {
  let board = createInitialCoTuongBoard();
  let sideToMove = 'r';
  const history = [];
  const stateKeys = [`${sideToMove}:${board.join(',')}`];
  const inCheckHist = [false];
  let lastCapturePly = 0;

  for (const mv of moves) {
    if (!mv || mv.length !== 4) return null;
    const fromSq = mv.slice(0, 2);
    const toSq = mv.slice(2);
    if (!isValidSquare(fromSq) || !isValidSquare(toSq)) return null;
    const from = squareToIdx(fromSq);
    const to = squareToIdx(toSq);
    if (pieceSide(board[from]) !== sideToMove || !legalTargets(board, from).includes(to)) return null;
    history.push(formatMoveVN(board, from, to));
    if (board[to]) lastCapturePly = history.length;
    board = applyCoTuongMove(board, from, to);
    sideToMove = oppSide(sideToMove);
    stateKeys.push(`${sideToMove}:${board.join(',')}`);
    inCheckHist.push(isSideInCheck(board, sideToMove));
  }

  let outcome = { status: 'playing' };
  if (!hasAnyLegalMove(board, sideToMove)) {
    outcome = { status: 'won', winner: oppSide(sideToMove), reason: isSideInCheck(board, sideToMove) ? 'checkmate' : 'stalemate' };
  } else {
    const lastKey = stateKeys[stateKeys.length - 1];
    if (stateKeys.filter((k) => k === lastKey).length >= 3) {
      outcome = { status: 'draw', reason: 'repetition' };
    } else if (stateKeys.length - 1 - lastCapturePly >= 120) {
      outcome = { status: 'draw', reason: 'move-limit' };
    } else if (isInsufficientMaterial(board)) {
      outcome = { status: 'draw', reason: 'insufficient-material' };
    }
  }
  return { board, sideToMove, history, outcome };
}
