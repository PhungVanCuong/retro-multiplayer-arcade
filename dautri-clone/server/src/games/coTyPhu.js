// Authoritative engine + Bot AI for Cờ Tỷ Phú (Monopoly)
import {
  CtpPlayerState,
  CtpDeedState,
  CtpBuyoutState,
  CtpAuctionState,
} from '../../../shared/src/schemas.js';

const prop = (name, short, group, price, houseCost, rent) => ({
  kind: 'property', name, short, group, price, houseCost, rent,
});
const port = (name, short) => ({ kind: 'port', name, short, price: 200 });
const utility = (name, short) => ({ kind: 'utility', name, short, price: 150 });
const CHANCE_TILE = { kind: 'chance', name: 'Cơ hội', short: 'Cơ hội' };
const CHEST_TILE = { kind: 'chest', name: 'Khí vận', short: 'Khí vận' };

export const CTP_TILES = [
  { kind: 'go', name: 'Xuất phát', short: 'Xuất phát' },
  prop('Hà Giang', 'Hà Giang', 'brown', 60, 50, [2, 10, 30, 90, 160, 250]),
  CHEST_TILE,
  prop('Cao Bằng', 'Cao Bằng', 'brown', 60, 50, [4, 20, 60, 180, 320, 450]),
  { kind: 'tax', name: 'Thuế thu nhập', short: 'Thuế', amount: 200 },
  port('Sân bay Nội Bài', 'Nội Bài'),
  prop('Lạng Sơn', 'Lạng Sơn', 'sky', 100, 50, [6, 30, 90, 270, 400, 550]),
  CHANCE_TILE,
  prop('Sơn La', 'Sơn La', 'sky', 100, 50, [6, 30, 90, 270, 400, 550]),
  prop('Điện Biên', 'Điện Biên', 'sky', 120, 50, [8, 40, 100, 300, 450, 600]),
  { kind: 'jail', name: 'Nhà tù', short: 'Nhà tù' },
  prop('Ninh Bình', 'Ninh Bình', 'pink', 140, 100, [10, 50, 150, 450, 625, 750]),
  utility('Điện lực', 'Điện lực'),
  prop('Thanh Hóa', 'Thanh Hóa', 'pink', 140, 100, [10, 50, 150, 450, 625, 750]),
  prop('Nghệ An', 'Nghệ An', 'pink', 160, 100, [12, 60, 180, 500, 700, 900]),
  port('Cảng Hải Phòng', 'Hải Phòng'),
  prop('Quảng Bình', 'Q. Bình', 'orange', 180, 100, [14, 70, 200, 550, 750, 950]),
  CHEST_TILE,
  prop('Hội An', 'Hội An', 'orange', 180, 100, [14, 70, 200, 550, 750, 950]),
  prop('Huế', 'Huế', 'orange', 200, 100, [16, 80, 220, 600, 800, 1000]),
  { kind: 'parking', name: 'Nghỉ chân', short: 'Nghỉ chân' },
  prop('Quy Nhơn', 'Quy Nhơn', 'red', 220, 150, [18, 90, 250, 700, 875, 1050]),
  CHANCE_TILE,
  prop('Nha Trang', 'Nha Trang', 'red', 220, 150, [18, 90, 250, 700, 875, 1050]),
  prop('Đà Lạt', 'Đà Lạt', 'red', 240, 150, [20, 100, 300, 750, 925, 1100]),
  port('Sân bay Cam Ranh', 'Cam Ranh'),
  prop('Cần Thơ', 'Cần Thơ', 'yellow', 260, 150, [22, 110, 330, 800, 975, 1150]),
  prop('Vũng Tàu', 'Vũng Tàu', 'yellow', 260, 150, [22, 110, 330, 800, 975, 1150]),
  utility('Cấp nước', 'Cấp nước'),
  prop('Phú Quốc', 'Phú Quốc', 'yellow', 280, 150, [24, 120, 360, 850, 1025, 1200]),
  { kind: 'goToJail', name: 'Vào tù', short: 'Vào tù' },
  prop('Sa Pa', 'Sa Pa', 'green', 300, 200, [26, 130, 390, 900, 1100, 1275]),
  prop('Hạ Long', 'Hạ Long', 'green', 300, 200, [26, 130, 390, 900, 1100, 1275]),
  CHEST_TILE,
  prop('Đà Nẵng', 'Đà Nẵng', 'green', 320, 200, [28, 150, 450, 1000, 1200, 1400]),
  port('Sân bay Tân Sơn Nhất', 'T.S. Nhất'),
  CHANCE_TILE,
  prop('TP. Hồ Chí Minh', 'TP.HCM', 'navy', 350, 200, [35, 175, 500, 1100, 1300, 1500]),
  { kind: 'tax', name: 'Thuế xa xỉ', short: 'Thuế', amount: 100 },
  prop('Hà Nội', 'Hà Nội', 'navy', 400, 200, [50, 200, 600, 1400, 1700, 2000]),
];

const GROUPS = ['brown', 'sky', 'pink', 'orange', 'red', 'yellow', 'green', 'navy'];
const PORT_RENTS = [0, 25, 50, 100, 200];
const UTIL_MULTS = [0, 4, 10];
const isOwnable = (t) => t.kind === 'property' || t.kind === 'port' || t.kind === 'utility';
const groupIndices = (group) => CTP_TILES.flatMap((t, idx) => (t.kind === 'property' && t.group === group ? [idx] : []));

const CHANCE_CARDS = [
  { text: 'Bay thẳng ra Hà Nội.', effect: { kind: 'advance', tile: 39 } },
  { text: 'Về Xuất phát, nhận lương 200.', effect: { kind: 'advance', tile: 0 } },
  { text: 'Đi nghỉ dưỡng ở Đà Lạt.', effect: { kind: 'advance', tile: 24 } },
  { text: 'Ghé thăm Tràng An, Ninh Bình.', effect: { kind: 'advance', tile: 11 } },
  { text: 'Ra bến gần nhất. Chủ bến thu gấp đôi.', effect: { kind: 'nearest', target: 'port' } },
  { text: 'Ra bến gần nhất. Chủ bến thu gấp đôi.', effect: { kind: 'nearest', target: 'port' } },
  { text: 'Tới công ty điện nước gần nhất. Trả 10 lần số xúc xắc.', effect: { kind: 'nearest', target: 'utility' } },
  { text: 'Đòi nợ: chọn một người, họ trả bạn 100.', effect: { kind: 'takeFrom', amount: 100 } },
  { text: 'Thẻ ra tù miễn phí. Giữ lại khi cần.', effect: { kind: 'jailCard' } },
  { text: 'Lạc đường! Lùi lại 3 ô.', effect: { kind: 'back', steps: 3 } },
  { text: 'Vượt đèn đỏ: vào tù ngay, không qua Xuất phát.', effect: { kind: 'jail' } },
  { text: 'Sửa sang nhà cửa: 25 mỗi nhà, 100 mỗi khách sạn.', effect: { kind: 'repairs', house: 25, hotel: 100 } },
  { text: 'Đi phượt Hà Giang.', effect: { kind: 'advance', tile: 1 } },
  { text: 'Ra Sân bay Nội Bài.', effect: { kind: 'advance', tile: 5 } },
  { text: 'Bạn làm trưởng hội đồng: trả mỗi người 50.', effect: { kind: 'payEach', amount: 50 } },
  { text: 'Khoản vay xây dựng đáo hạn: nhận 150.', effect: { kind: 'collect', amount: 150 } },
  { text: 'Đổi chỗ: chọn một người (không ở tù) để đổi ô với họ.', effect: { kind: 'swap' } },
  { text: 'Ngã rẽ: nhận 100 ngay, hoặc tung xúc xắc thêm một lượt.', effect: { kind: 'choice', options: [{ label: 'Nhận 100', effect: { kind: 'collect', amount: 100 } }, { label: 'Tung thêm', effect: { kind: 'rollAgain' } }] } },
  { text: 'Khai trương cửa hàng: mỗi người mừng bạn 20.', effect: { kind: 'collectEach', amount: 20 } },
  { text: 'Đầu tư thành công: nhận 20 cho mỗi ô bạn có, trừ ô cầm cố.', effect: { kind: 'collectPerTile', amount: 20 } },
  { text: 'Thuế tài sản: trả 10 cho mỗi ô bạn sở hữu.', effect: { kind: 'payPerTile', amount: 10 } },
  { text: 'Hôm nay may mắn: tung xúc xắc thêm một lượt.', effect: { kind: 'rollAgain' } },
  { text: 'Được tài trợ: người nhiều tiền nhất (ngoài bạn) đưa bạn 10% tiền mặt của họ.', effect: { kind: 'fromRichest', percent: 10 } },
  { text: 'Thẻ miễn thuê: bỏ qua một lần trả tiền thuê.', effect: { kind: 'rentCard' } },
];

const CHEST_CARDS = [
  { text: 'Về Xuất phát, nhận lương 200.', effect: { kind: 'advance', tile: 0 } },
  { text: 'Ngân hàng tính nhầm có lợi cho bạn: nhận 200.', effect: { kind: 'collect', amount: 200 } },
  { text: 'Bị phạt hành chính: nộp 100, hoặc vào tù.', effect: { kind: 'choice', options: [{ label: 'Nộp 100', effect: { kind: 'pay', amount: 100 } }, { label: 'Vào tù', effect: { kind: 'jail' } }] } },
  { text: 'Về quê ăn Tết: đi tới Huế.', effect: { kind: 'advance', tile: 19 } },
  { text: 'Thẻ ra tù miễn phí. Giữ lại khi cần.', effect: { kind: 'jailCard' } },
  { text: 'Trốn thuế bị phát hiện: vào tù ngay.', effect: { kind: 'jail' } },
  { text: 'Trúng chuyến nghỉ dưỡng: đi tới Phú Quốc.', effect: { kind: 'advance', tile: 29 } },
  { text: 'Đi nhờ xe: tiến thêm 3 ô.', effect: { kind: 'forward', steps: 3 } },
  { text: 'Lên Điện Biên ngắm hoa ban.', effect: { kind: 'advance', tile: 9 } },
  { text: 'Quỹ hỗ trợ: người ít tài sản nhất bàn nhận 150.', effect: { kind: 'toPoorest', amount: 150 } },
  { text: 'Đi du thuyền vịnh Hạ Long.', effect: { kind: 'advance', tile: 32 } },
  { text: 'Bị móc túi: mất 10% tiền mặt.', effect: { kind: 'payPercent', percent: 10, of: 'cash' } },
  { text: 'Mua vé số 20: cứ 4 vé có 1 vé trúng 200.', effect: { kind: 'lottery', cost: 20, prize: 200, odds: 4 } },
  { text: 'Sửa đường trước nhà: 40 mỗi nhà, 115 mỗi khách sạn.', effect: { kind: 'repairs', house: 40, hotel: 115 } },
  { text: 'Mạnh thường quân: người nhiều tiền nhất bàn đãi mỗi người khác 25.', effect: { kind: 'richestPaysEach', amount: 25 } },
  { text: 'Mùa lễ hội: một vùng ngẫu nhiên thu tiền thuê gấp đôi tới lượt sau của bạn.', effect: { kind: 'festival' } },
  { text: 'Lì xì Tết: mỗi người lì xì bạn 15.', effect: { kind: 'collectEach', amount: 15 } },
  { text: 'Đi đám cưới bạn thân: trả mỗi người 20.', effect: { kind: 'payEach', amount: 20 } },
  { text: 'Lãi tiết kiệm: nhận 5% tiền mặt.', effect: { kind: 'collectPercent', percent: 5 } },
  { text: 'Phí bảo trì tài sản: trả 5% tổng tài sản.', effect: { kind: 'payPercent', percent: 5, of: 'worth' } },
  { text: 'Cho thuê nhà dịp lễ: nhận 10 cho mỗi ô bạn có, trừ ô cầm cố.', effect: { kind: 'collectPerTile', amount: 10 } },
  { text: 'Tới ô Cơ hội gần nhất và rút một thẻ.', effect: { kind: 'nearest', target: 'chance' } },
  { text: 'Thiên tai ập vào một vùng ngẫu nhiên đang có nhà: mất 1 tầng.', effect: { kind: 'storm' } },
  { text: 'Thẻ miễn thuê: bỏ qua một lần trả tiền thuê.', effect: { kind: 'rentCard' } },
];

const CTP_CARDS = [
  ...CHANCE_CARDS.map((c, idx) => ({ ...c, id: idx, deck: 'chance' })),
  ...CHEST_CARDS.map((c, idx) => ({ ...c, id: CHANCE_CARDS.length + idx, deck: 'chest' })),
];

const CTP_BOT_NAMES = ['Bot Bến Thành', 'Bot Hồ Gươm', 'Bot Cầu Rồng', 'Bot Tràng An', 'Bot Phú Quốc', 'Bot Sapa'];
const roomMeta = new WeakMap();
const getMeta = (room) => {
  let m = roomMeta.get(room);
  if (!m) { m = {}; roomMeta.set(room, m); }
  return m;
};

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

function ctpAllSeats(state) {
  const res = [];
  for (const [, p] of state.players.entries()) {
    if (p.seat && !p.left) res.push({ seat: p.seat, player: p, bot: false });
  }
  for (const [, b] of state.botSeats.entries()) {
    if (b.seat) res.push({ seat: b.seat, player: b, bot: true });
  }
  return res.sort((a, b) => Number(a.seat) - Number(b.seat));
}

const ctpAlive = (state) => ctpAllSeats(state).filter((x) => !x.player.bankrupt).map((x) => x.seat);
const ctpPlayer = (state, seat) => ctpAllSeats(state).find((x) => x.seat === seat)?.player || null;
const ctpIsBot = (state, seat) => Boolean(ctpAllSeats(state).find((x) => x.seat === seat)?.bot);

function syncCtpBots(state) {
  const humans = getActiveHumanSeats(state);
  const pool = ['1', '2', '3', '4', '5', '6'].filter((s) => !humans.includes(s));
  state.botSeats.clear();
  for (let i = 0; i < state.bots.length && i < pool.length; i++) {
    const bp = new CtpPlayerState();
    bp.seat = pool[i];
    bp.name = state.bots[i];
    bp.cash = state.startingCash;
    bp.connected = true;
    state.botSeats.set(pool[i], bp);
  }
}

function canBuildAt(state, tile, seat, freeUpgrade = false) {
  const def = CTP_TILES[tile];
  const d = state.deeds[tile];
  if (!def || def.kind !== 'property' || !d || d.owner !== seat) return 'NOT_OWNER';
  if (freeUpgrade) return d.mortgaged ? 'NOT_BUILDABLE' : d.houses >= 5 ? 'MAX_BUILDINGS' : null;
  const grp = groupIndices(def.group);
  if (!grp.every((i) => state.deeds[i]?.owner === seat)) return 'NOT_BUILDABLE';
  if (grp.some((i) => state.deeds[i]?.mortgaged)) return 'NOT_BUILDABLE';
  if (d.houses >= 5) return 'MAX_BUILDINGS';
  if (grp.some((i) => state.deeds[i].houses < d.houses)) return 'UNEVEN_BUILD';
  return null;
}

function canSellAt(state, tile, seat) {
  const def = CTP_TILES[tile];
  const d = state.deeds[tile];
  if (!def || def.kind !== 'property' || !d || d.owner !== seat) return 'NOT_OWNER';
  if (d.houses <= 0) return 'NO_BUILDINGS';
  const grp = groupIndices(def.group).filter((i) => state.deeds[i]?.owner === seat);
  if (grp.some((i) => state.deeds[i].houses > d.houses)) return 'UNEVEN_BUILD';
  return null;
}

function canMortgageAt(state, tile, seat) {
  const def = CTP_TILES[tile];
  const d = state.deeds[tile];
  if (!def || !isOwnable(def) || !d || d.owner !== seat) return 'NOT_OWNER';
  if (d.mortgaged) return 'ALREADY_MORTGAGED';
  if (def.kind === 'property' && groupIndices(def.group).some((i) => state.deeds[i].owner === seat && state.deeds[i].houses > 0)) {
    return 'HAS_BUILDINGS';
  }
  return null;
}

function canUnmortgageAt(state, tile, seat) {
  const def = CTP_TILES[tile];
  const d = state.deeds[tile];
  if (!def || !isOwnable(def) || !d || d.owner !== seat) return 'NOT_OWNER';
  return d.mortgaged ? null : 'NOT_MORTGAGED';
}

function calcTileNetWorth(state, seat) {
  const p = ctpPlayer(state, seat);
  if (!p) return 0;
  let total = p.cash;
  state.deeds.forEach((d, idx) => {
    const def = CTP_TILES[idx];
    if (d.owner !== seat || !isOwnable(def)) return;
    total += d.mortgaged ? Math.floor(def.price / 2) : def.price;
    if (def.kind === 'property') total += d.houses * def.houseCost;
  });
  return total;
}

function calcMaxLiquidatable(state, seat) {
  let liq = ctpPlayer(state, seat)?.cash || 0;
  state.deeds.forEach((d, idx) => {
    const def = CTP_TILES[idx];
    if (d.owner !== seat || !isOwnable(def)) return;
    if (!d.mortgaged) liq += Math.floor(def.price / 2);
    if (def.kind === 'property' && d.houses > 0) liq += d.houses * Math.floor(def.houseCost / 2);
  });
  return liq;
}

function syncNetWorths(state) {
  const items = ctpAllSeats(state).map((x) => {
    const nw = x.player.bankrupt ? 0 : calcTileNetWorth(state, x.seat);
    x.player.netWorth = nw;
    return { seat: x.seat, p: x.player, nw };
  });
  items.sort((a, b) => Number(a.p.bankrupt) - Number(b.p.bankrupt) || b.nw - a.nw);
  items.forEach((it, idx) => {
    if (!it.p.bankrupt) it.p.rank = idx + 1;
  });
}

function commitStep(state, events) {
  syncNetWorths(state);
  state.stepSeq += 1;
  state.stepEvents = JSON.stringify(events);
}

function calcRent(state, tileIdx, diceSum) {
  const def = CTP_TILES[tileIdx];
  const d = state.deeds[tileIdx];
  if (!def || !d || !d.owner || d.mortgaged) return 0;
  const mult = state.festivalGroup && def.group === state.festivalGroup ? 2 : 1;
  if (def.kind === 'property') {
    const grp = groupIndices(def.group);
    const mono = grp.every((i) => state.deeds[i]?.owner === d.owner && !state.deeds[i]?.mortgaged);
    const base = d.houses === 0 ? def.rent[0] * (mono ? 2 : 1) : def.rent[d.houses];
    return base * mult;
  }
  if (def.kind === 'port') {
    const ownedPorts = CTP_TILES.filter((t, i) => t.kind === 'port' && state.deeds[i]?.owner === d.owner && !state.deeds[i]?.mortgaged).length;
    return PORT_RENTS[ownedPorts] || 25;
  }
  if (def.kind === 'utility') {
    const ownedUtils = CTP_TILES.filter((t, i) => t.kind === 'utility' && state.deeds[i]?.owner === d.owner && !state.deeds[i]?.mortgaged).length;
    return (UTIL_MULTS[ownedUtils] || 4) * Math.max(2, diceSum);
  }
  return 0;
}

function endCtpMatch(room, reason = 'Hết thời gian') {
  const state = room.state;
  syncNetWorths(state);
  const alive = ctpAllSeats(state).sort((a, b) => Number(a.player.bankrupt) - Number(b.player.bankrupt) || b.player.netWorth - a.player.netWorth);
  const winner = alive[0]?.seat || '';
  state.phase = 'over';
  state.winner = winner;
  state.secondsLeft = -1;
  commitStep(state, [{ kind: 'end', winner }]);
  room.finishMatch({ winner, reason });
}

function checkBankruptcyOrFinish(room) {
  const state = room.state;
  const alive = ctpAlive(state);
  if (alive.length <= 1) {
    endCtpMatch(room, 'Đối thủ phá sản');
    return true;
  }
  return false;
}

function chargeOrDebt(room, fromSeat, toSeat, amount, reason, events, afterCb) {
  const state = room.state;
  const meta = getMeta(room);
  const p = ctpPlayer(state, fromSeat);
  if (!p) return;
  if (p.cash >= amount) {
    p.cash -= amount;
    if (toSeat && toSeat !== 'bank') {
      const to = ctpPlayer(state, toSeat);
      if (to) to.cash += amount;
    }
    events.push({ kind: 'pay', from: fromSeat, to: toSeat || 'bank', amount, reason });
    afterCb();
    return;
  }
  if (calcMaxLiquidatable(state, fromSeat) < amount) {
    // Immediate bankruptcy
    const paid = p.cash;
    p.cash = 0;
    p.bankrupt = true;
    const ranksRemaining = ctpAlive(state).length + 1;
    p.rank = ranksRemaining;
    if (toSeat && toSeat !== 'bank') {
      const to = ctpPlayer(state, toSeat);
      if (to) to.cash += paid;
    }
    state.deeds.forEach((d) => {
      if (d.owner === fromSeat) { d.owner = ''; d.houses = 0; d.mortgaged = false; }
    });
    events.push({ kind: 'pay', from: fromSeat, to: toSeat || 'bank', amount: paid, reason });
    commitStep(state, events);
    if (!checkBankruptcyOrFinish(room)) {
      advanceTurn(room, []);
    }
    return;
  }
  meta.afterDebt = afterCb;
  state.phase = 'raiseFunds';
  state.actorSeat = fromSeat;
  state.debtSeat = fromSeat;
  state.debtTo = toSeat || 'bank';
  state.debtAmount = amount;
  state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
  commitStep(state, events);
  room.scheduleBotTurnIfNeeded();
}

function advanceTurn(room, events = []) {
  const state = room.state;
  const meta = getMeta(room);
  if (checkBankruptcyOrFinish(room)) return;

  if (state.endMode === 'time' && state.endsAt > 0 && Date.now() >= state.endsAt) {
    endCtpMatch(room, 'Hết giờ thi đấu');
    return;
  }

  const cur = state.turnSeat;
  const alive = ctpAlive(state);
  const idx = alive.indexOf(cur);
  const next = alive[(idx + 1) % alive.length];
  if (alive.indexOf(next) <= idx) {
    state.round += 1;
    if (state.endMode === 'rounds' && state.round > state.limitRounds) {
      endCtpMatch(room, `Hoàn thành ${state.limitRounds} vòng`);
      return;
    }
  }

  if (state.festivalSeat === next && state.festivalGroup) {
    state.festivalGroup = '';
    state.festivalSeat = '';
    events.push({ kind: 'festival', on: false, group: '' });
  }

  meta.doublesStreak = 0;
  state.turnSeat = next;
  state.actorSeat = next;
  state.rollAgain = false;
  state.offerTile = -1;
  state.upgradeTile = -1;
  state.rentTile = -1;
  state.rentTo = '';
  state.rentAmount = 0;
  state.buyoutOffer.tile = -1;
  state.cardDeck = '';
  state.cardId = -1;
  state.cardOpen = false;

  const np = ctpPlayer(state, next);
  state.phase = np?.inJail ? 'jail' : 'awaitRoll';
  state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
  events.push({ kind: 'turn', seat: next });
  commitStep(state, events);
  room.scheduleBotTurnIfNeeded();
}

function handleTileLanding(room, seat, tileIdx, events, { isFromCard = false, doubleRent = false, diceSum = 7 } = {}) {
  const state = room.state;
  const meta = getMeta(room);
  const p = ctpPlayer(state, seat);
  const def = CTP_TILES[tileIdx];

  const finishLanding = (evs) => {
    if (state.rollAgain) {
      state.phase = 'awaitRoll';
      state.actorSeat = seat;
    } else {
      state.phase = 'manage';
      state.actorSeat = seat;
    }
    state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
    commitStep(state, evs);
    room.scheduleBotTurnIfNeeded();
  };

  if (!def || def.kind === 'go' || def.kind === 'jail' || def.kind === 'parking') {
    finishLanding(events);
    return;
  }

  if (def.kind === 'goToJail') {
    p.position = 10;
    p.inJail = true;
    p.jailTries = 0;
    state.rollAgain = false;
    events.push({ kind: 'move', seat, path: [tileIdx, 10], jump: true });
    advanceTurn(room, events);
    return;
  }

  if (def.kind === 'tax') {
    chargeOrDebt(room, seat, 'bank', def.amount, 'tax', events, () => finishLanding([]));
    return;
  }

  if (def.kind === 'chance' || def.kind === 'chest') {
    const deckName = def.kind;
    const pool = deckName === 'chance' ? meta.chanceDeck : meta.chestDeck;
    let cardId = pool.shift();
    if (cardId === undefined) {
      const fresh = shuffle(CTP_CARDS.filter((c) => c.deck === deckName).map((c) => c.id));
      pool.push(...fresh);
      cardId = pool.shift();
    }
    state.chanceCount = meta.chanceDeck.length;
    state.chestCount = meta.chestDeck.length;
    state.cardDeck = deckName;
    state.cardId = cardId;
    state.cardOpen = false;
    state.phase = 'card';
    state.actorSeat = seat;
    state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
    events.push({ kind: 'cardWait', deck: deckName });
    commitStep(state, events);
    room.scheduleBotTurnIfNeeded();
    return;
  }

  const d = state.deeds[tileIdx];
  if (!d.owner) {
    state.offerTile = tileIdx;
    state.phase = 'buyDecision';
    state.actorSeat = seat;
    state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
    commitStep(state, events);
    room.scheduleBotTurnIfNeeded();
    return;
  }

  if (d.owner === seat) {
    if (state.buildRule === 'landing' && def.kind === 'property') {
      state.upgradeTile = tileIdx;
    }
    finishLanding(events);
    return;
  }

  if (d.mortgaged) {
    finishLanding(events);
    return;
  }

  const ownerPlayer = ctpPlayer(state, d.owner);
  if (ownerPlayer?.inJail) {
    finishLanding(events);
    return;
  }

  let rent = calcRent(state, tileIdx, diceSum);
  if (doubleRent) rent *= 2;
  if (state.buyout && def.kind === 'property' && d.houses === 0 && !isFromCard) {
    state.buyoutOffer.tile = tileIdx;
    state.buyoutOffer.from = d.owner;
    state.buyoutOffer.price = Math.round(def.price * 1.5);
  }
  state.phase = 'payRent';
  state.actorSeat = seat;
  state.rentTile = tileIdx;
  state.rentTo = d.owner;
  state.rentAmount = rent;
  state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
  commitStep(state, events);
  room.scheduleBotTurnIfNeeded();
}

function executeMoveSteps(room, seat, steps, d1, d2) {
  const state = room.state;
  const p = ctpPlayer(state, seat);
  const path = [];
  let pos = p.position;
  let passedGo = false;
  for (let i = 0; i < steps; i++) {
    pos = (pos + 1) % 40;
    path.push(pos);
    if (pos === 0) passedGo = true;
  }
  p.position = pos;
  const events = [
    { kind: 'roll', dice: [d1, d2] },
    { kind: 'move', seat, path, jump: false },
  ];
  if (passedGo) {
    p.cash += 200;
    events.push({ kind: 'pay', from: 'bank', to: seat, amount: 200, reason: 'go' });
  }
  handleTileLanding(room, seat, pos, events, { diceSum: d1 + d2 });
}

function startAuction(room, tileIdx, prevEvents = []) {
  const state = room.state;
  state.phase = 'auction';
  state.offerTile = -1;
  state.auction.tile = tileIdx;
  state.auction.bid = 0;
  state.auction.leader = '';
  state.auction.out = '';
  state.actorSeat = state.turnSeat;
  state.secondsLeft = 8;
  commitStep(state, [...prevEvents, { kind: 'auction', tile: tileIdx }]);
  room.scheduleBotTurnIfNeeded();
}

function settleAuction(room, events = []) {
  const state = room.state;
  const tile = state.auction.tile;
  const leader = state.auction.leader;
  const bid = state.auction.bid;
  if (leader && bid > 0 && tile >= 0) {
    const lp = ctpPlayer(state, leader);
    if (lp && lp.cash >= bid) {
      lp.cash -= bid;
      state.deeds[tile].owner = leader;
      events.push({ kind: 'sold', tile, seat: leader, amount: bid });
    }
  } else if (tile >= 0) {
    events.push({ kind: 'sold', tile, seat: '', amount: 0 });
  }
  state.auction.tile = -1;
  state.auction.bid = 0;
  state.auction.leader = '';
  state.auction.out = '';
  state.actorSeat = state.turnSeat;
  state.phase = state.rollAgain ? 'awaitRoll' : 'manage';
  state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
  commitStep(state, events);
  room.scheduleBotTurnIfNeeded();
}

export const coTyPhuEngine = {
  hasNativeBots: true,
  seatPool: () => ['1', '2', '3', '4', '5', '6'],
  applySettings(state, rules) {
    if ([0, 20, 30, 45].includes(Number(rules.turnSeconds))) state.turnSeconds = Number(rules.turnSeconds);
    if (['time', 'rounds', 'bankruptcy'].includes(rules.endMode)) state.endMode = rules.endMode;
    if ([20, 30, 45, 60].includes(Number(rules.limitMinutes))) state.limitMinutes = Number(rules.limitMinutes);
    if ([10, 15, 20, 30].includes(Number(rules.limitRounds))) state.limitRounds = Number(rules.limitRounds);
    if ([1500, 2000, 2500].includes(Number(rules.startingCash))) state.startingCash = Number(rules.startingCash);
    if (typeof rules.auctions === 'boolean') state.auctions = rules.auctions;
    if (['landing', 'group'].includes(rules.buildRule)) state.buildRule = rules.buildRule;
    if (typeof rules.buyout === 'boolean') state.buyout = rules.buyout;
    if (typeof rules.trades === 'boolean') state.trades = rules.trades;
  },
  onPlayerJoin(room) {
    if (room.state.status === 'waiting') syncCtpBots(room.state);
  },
  startMatch(room) {
    const state = room.state;
    const meta = getMeta(room);

    if (state.players.size + state.bots.length < 2) {
      state.bots.push(CTP_BOT_NAMES[0]);
    }
    syncCtpBots(state);

    for (const [, p] of state.players.entries()) {
      p.cash = state.startingCash;
      p.position = 0;
      p.inJail = false;
      p.jailTries = 0;
      p.jailCards = 0;
      p.rentCards = 0;
      p.bankrupt = false;
      p.rank = 1;
      p.left = false;
    }

    state.deeds.clear();
    for (let i = 0; i < 40; i++) state.deeds.push(new CtpDeedState());
    state.buyoutOffer = new CtpBuyoutState();
    state.auction = new CtpAuctionState();

    meta.chanceDeck = shuffle(CTP_CARDS.filter((c) => c.deck === 'chance').map((c) => c.id));
    meta.chestDeck = shuffle(CTP_CARDS.filter((c) => c.deck === 'chest').map((c) => c.id));
    meta.doublesStreak = 0;

    const seats = ctpAlive(state);
    state.game += 1;
    state.round = 1;
    state.endsAt = state.endMode === 'time' ? Date.now() + state.limitMinutes * 60000 : 0;
    state.chanceCount = meta.chanceDeck.length;
    state.chestCount = meta.chestDeck.length;
    state.turnSeat = seats[0] || '1';
    state.actorSeat = seats[0] || '1';
    state.phase = 'awaitRoll';
    state.offerTile = -1;
    state.upgradeTile = -1;
    state.rentTile = -1;
    state.cardDeck = '';
    state.cardId = -1;
    state.cardOpen = false;
    state.festivalGroup = '';
    state.festivalSeat = '';
    state.trade = '';
    state.composingSeat = '';
    state.winner = '';
    state.endReason = '';
    state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
    commitStep(state, [{ kind: 'turn', seat: state.turnSeat }]);
    room.scheduleBotTurnIfNeeded();
  },
  handleAction(room, client, action, forcedSeat = null) {
    const state = room.state;
    const meta = getMeta(room);

    if (action.type === 'ADD_BOT') {
      if (state.players.size + state.bots.length >= 6) {
        client.send('game:rejected', { reason: 'TABLE_FULL' });
        return;
      }
      const next = CTP_BOT_NAMES.find((n) => !state.bots.includes(n)) || `Bot ${state.bots.length + 1}`;
      state.bots.push(next);
      syncCtpBots(state);
      return;
    }
    if (action.type === 'REMOVE_BOT') {
      const idx = typeof action.index === 'number' ? action.index : state.bots.length - 1;
      if (idx < 0 || idx >= state.bots.length) {
        client.send('game:rejected', { reason: 'NO_BOT' });
        return;
      }
      state.bots.splice(idx, 1);
      syncCtpBots(state);
      return;
    }

    if (state.status !== 'playing' || state.phase === 'over') {
      client.send('game:rejected', { reason: 'MATCH_NOT_PLAYING' });
      return;
    }
    const hp = forcedSeat ? null : state.players.get(client.sessionId);
    const seat = forcedSeat || hp?.seat;
    if (!seat) return;
    const p = ctpPlayer(state, seat);
    if (!p || p.bankrupt) return;

    // Auction multi-bidder handlers
    if (state.phase === 'auction') {
      const out = state.auction.out ? state.auction.out.split(',') : [];
      if (out.includes(seat)) { client.send('game:rejected', { reason: 'OUT_OF_AUCTION' }); return; }
      if (action.type === 'BID') {
        const amt = Number(action.amount);
        if (!Number.isFinite(amt) || amt <= state.auction.bid) { client.send('game:rejected', { reason: 'BID_TOO_LOW' }); return; }
        if (p.cash < amt) { client.send('game:rejected', { reason: 'NOT_ENOUGH_CASH' }); return; }
        state.auction.bid = amt;
        state.auction.leader = seat;
        state.secondsLeft = 8;
        commitStep(state, [{ kind: 'bid', seat, amount: amt }]);
        const activeBidders = ctpAlive(state).filter((s) => !out.includes(s));
        if (activeBidders.length === 1) settleAuction(room);
        else room.scheduleBotTurnIfNeeded();
        return;
      }
      if (action.type === 'PASS_BID') {
        if (state.auction.leader === seat) return;
        out.push(seat);
        state.auction.out = out.join(',');
        const rem = ctpAlive(state).filter((s) => !out.includes(s));
        const evs = [{ kind: 'passBid', seat }];
        if (rem.length === 0 || (rem.length === 1 && state.auction.leader && rem[0] === state.auction.leader)) {
          settleAuction(room, evs);
        } else {
          commitStep(state, evs);
          room.scheduleBotTurnIfNeeded();
        }
        return;
      }
      return;
    }

    // Trade handlers
    if (action.type === 'COMPOSE_TRADE') {
      state.composingSeat = action.open ? seat : '';
      return;
    }
    if (action.type === 'PROPOSE_TRADE') {
      if (!state.trades) { client.send('game:rejected', { reason: 'TRADES_OFF' }); return; }
      if (state.trade) { client.send('game:rejected', { reason: 'TRADE_PENDING' }); return; }
      const target = action.to;
      const tp = ctpPlayer(state, target);
      if (!tp || tp.bankrupt || target === seat) { client.send('game:rejected', { reason: 'BAD_TARGET' }); return; }
      const give = { cash: Math.max(0, Math.min(p.cash, Number(action.give?.cash || 0))), tiles: (action.give?.tiles || []).filter((t) => state.deeds[t]?.owner === seat) };
      const take = { cash: Math.max(0, Math.min(tp.cash, Number(action.take?.cash || 0))), tiles: (action.take?.tiles || []).filter((t) => state.deeds[t]?.owner === target) };
      state.trade = JSON.stringify({ from: seat, to: target, give, take });
      state.composingSeat = '';
      state.actorSeat = target;
      state.secondsLeft = 30;
      room.scheduleBotTurnIfNeeded();
      return;
    }
    if (action.type === 'ACCEPT_TRADE' || action.type === 'REJECT_TRADE' || action.type === 'CANCEL_TRADE') {
      if (!state.trade) { client.send('game:rejected', { reason: 'NO_TRADE' }); return; }
      const tr = JSON.parse(state.trade);
      if (action.type === 'ACCEPT_TRADE' && seat === tr.to) {
        const fp = ctpPlayer(state, tr.from);
        const tp = ctpPlayer(state, tr.to);
        if (fp && tp && fp.cash >= tr.give.cash && tp.cash >= tr.take.cash) {
          fp.cash = fp.cash - tr.give.cash + tr.take.cash;
          tp.cash = tp.cash - tr.take.cash + tr.give.cash;
          for (const tile of tr.give.tiles) state.deeds[tile].owner = tr.to;
          for (const tile of tr.take.tiles) state.deeds[tile].owner = tr.from;
        }
        state.trade = '';
        state.actorSeat = state.turnSeat;
        syncNetWorths(state);
        return;
      }
      if ((action.type === 'REJECT_TRADE' && seat === tr.to) || (action.type === 'CANCEL_TRADE' && seat === tr.from)) {
        state.trade = '';
        state.actorSeat = state.turnSeat;
        return;
      }
      return;
    }

    // Building / Mortgaging allowed during active player's turn / raiseFunds
    if (action.type === 'BUILD') {
      const tile = Number(action.tile);
      const err = canBuildAt(state, tile, seat, tile === state.upgradeTile);
      if (err) { client.send('game:rejected', { reason: err }); return; }
      const cost = CTP_TILES[tile].houseCost;
      if (p.cash < cost) { client.send('game:rejected', { reason: 'NOT_ENOUGH_CASH' }); return; }
      p.cash -= cost;
      state.deeds[tile].houses += 1;
      if (tile === state.upgradeTile) state.upgradeTile = -1;
      syncNetWorths(state);
      return;
    }
    if (action.type === 'SELL_BUILDING') {
      const tile = Number(action.tile);
      const err = canSellAt(state, tile, seat);
      if (err) { client.send('game:rejected', { reason: err }); return; }
      state.deeds[tile].houses -= 1;
      p.cash += Math.floor(CTP_TILES[tile].houseCost / 2);
      syncNetWorths(state);
      return;
    }
    if (action.type === 'MORTGAGE') {
      const tile = Number(action.tile);
      const err = canMortgageAt(state, tile, seat);
      if (err) { client.send('game:rejected', { reason: err }); return; }
      state.deeds[tile].mortgaged = true;
      p.cash += Math.floor(CTP_TILES[tile].price / 2);
      syncNetWorths(state);
      return;
    }
    if (action.type === 'UNMORTGAGE') {
      const tile = Number(action.tile);
      const err = canUnmortgageAt(state, tile, seat);
      if (err) { client.send('game:rejected', { reason: err }); return; }
      const cost = Math.round(CTP_TILES[tile].price * 0.55);
      if (p.cash < cost) { client.send('game:rejected', { reason: 'NOT_ENOUGH_CASH' }); return; }
      p.cash -= cost;
      state.deeds[tile].mortgaged = false;
      syncNetWorths(state);
      return;
    }

    if (seat !== state.actorSeat) {
      client.send('game:rejected', { reason: 'NOT_YOUR_TURN' });
      return;
    }

    // Main actor actions by phase
    if (action.type === 'ROLL') {
      if (state.phase !== 'awaitRoll' && state.phase !== 'jail' && !(state.phase === 'manage' && state.rollAgain)) {
        client.send('game:rejected', { reason: 'WRONG_PHASE' });
        return;
      }
      const d1 = 1 + Math.floor(Math.random() * 6);
      const d2 = 1 + Math.floor(Math.random() * 6);
      const isDoubles = d1 === d2;
      state.dice1 = d1;
      state.dice2 = d2;

      if (p.inJail) {
        if (isDoubles || p.jailTries >= 2) {
          if (!isDoubles) p.cash = Math.max(0, p.cash - 50);
          p.inJail = false;
          p.jailTries = 0;
          state.rollAgain = false;
          executeMoveSteps(room, seat, d1 + d2, d1, d2);
        } else {
          p.jailTries += 1;
          advanceTurn(room, [{ kind: 'roll', dice: [d1, d2] }]);
        }
        return;
      }

      if (isDoubles) {
        meta.doublesStreak = (meta.doublesStreak || 0) + 1;
        if (meta.doublesStreak >= 3) {
          p.position = 10;
          p.inJail = true;
          p.jailTries = 0;
          state.rollAgain = false;
          advanceTurn(room, [
            { kind: 'roll', dice: [d1, d2] },
            { kind: 'move', seat, path: [p.position, 10], jump: true },
          ]);
          return;
        }
        state.rollAgain = true;
      } else {
        state.rollAgain = false;
      }
      executeMoveSteps(room, seat, d1 + d2, d1, d2);
      return;
    }

    if (action.type === 'PAY_JAIL') {
      if (state.phase !== 'jail') return;
      if (p.cash < 50) { client.send('game:rejected', { reason: 'NOT_ENOUGH_CASH' }); return; }
      p.cash -= 50;
      p.inJail = false;
      p.jailTries = 0;
      state.phase = 'awaitRoll';
      commitStep(state, [{ kind: 'pay', from: seat, to: 'bank', amount: 50, reason: 'jail' }]);
      return;
    }

    if (action.type === 'USE_JAIL_CARD') {
      if (state.phase !== 'jail') return;
      if (p.jailCards <= 0) { client.send('game:rejected', { reason: 'NO_JAIL_CARD' }); return; }
      p.jailCards -= 1;
      p.inJail = false;
      p.jailTries = 0;
      state.phase = 'awaitRoll';
      commitStep(state, [{ kind: 'jailCard', seat, gained: false }]);
      return;
    }

    if (action.type === 'BUY') {
      if (state.phase !== 'buyDecision' || state.offerTile < 0) return;
      const tile = state.offerTile;
      const price = CTP_TILES[tile].price;
      if (p.cash < price) { client.send('game:rejected', { reason: 'NOT_ENOUGH_CASH' }); return; }
      p.cash -= price;
      state.deeds[tile].owner = seat;
      state.offerTile = -1;
      state.phase = state.rollAgain ? 'awaitRoll' : 'manage';
      commitStep(state, [{ kind: 'buy', seat, tile, price }]);
      room.scheduleBotTurnIfNeeded();
      return;
    }

    if (action.type === 'DECLINE') {
      if (state.phase !== 'buyDecision' || state.offerTile < 0) return;
      const tile = state.offerTile;
      state.offerTile = -1;
      if (state.auctions) {
        startAuction(room, tile, [{ kind: 'decline', seat, tile }]);
      } else {
        state.phase = state.rollAgain ? 'awaitRoll' : 'manage';
        commitStep(state, [{ kind: 'decline', seat, tile }]);
        room.scheduleBotTurnIfNeeded();
      }
      return;
    }

    if (action.type === 'PAY_RENT') {
      if (state.phase !== 'payRent') return;
      const amt = state.rentAmount;
      const to = state.rentTo;
      state.rentTile = -1;
      state.rentTo = '';
      state.rentAmount = 0;
      state.buyoutOffer.tile = -1;
      chargeOrDebt(room, seat, to, amt, 'rent', [], () => {
        state.phase = state.rollAgain ? 'awaitRoll' : 'manage';
        state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
        commitStep(state, []);
        room.scheduleBotTurnIfNeeded();
      });
      return;
    }

    if (action.type === 'USE_RENT_CARD') {
      if (state.phase !== 'payRent') return;
      if (p.rentCards <= 0) { client.send('game:rejected', { reason: 'NO_RENT_CARD' }); return; }
      p.rentCards -= 1;
      state.rentTile = -1;
      state.rentTo = '';
      state.rentAmount = 0;
      state.buyoutOffer.tile = -1;
      state.phase = state.rollAgain ? 'awaitRoll' : 'manage';
      commitStep(state, [{ kind: 'rentCard', seat, gained: false }]);
      room.scheduleBotTurnIfNeeded();
      return;
    }

    if (action.type === 'BUYOUT') {
      if (!state.buyout || state.buyoutOffer.tile < 0) return;
      const { tile, from, price } = state.buyoutOffer;
      if (p.cash < price) { client.send('game:rejected', { reason: 'NOT_ENOUGH_CASH' }); return; }
      p.cash -= price;
      const fp = ctpPlayer(state, from);
      if (fp) fp.cash += price;
      state.deeds[tile].owner = seat;
      state.rentTile = -1;
      state.buyoutOffer.tile = -1;
      state.phase = state.rollAgain ? 'awaitRoll' : 'manage';
      commitStep(state, [{ kind: 'buyout', seat, tile, from, price }]);
      return;
    }

    if (action.type === 'OPEN_CARD') {
      if (state.phase !== 'card' || state.cardOpen) return;
      state.cardOpen = true;
      commitStep(state, [{ kind: 'card', deck: state.cardDeck, card: state.cardId }]);
      return;
    }

    if (action.type === 'APPLY_CARD') {
      if (state.phase !== 'card') return;
      const card = CTP_CARDS[state.cardId];
      if (!card) return;
      let eff = card.effect;
      if (eff.kind === 'choice') {
        const ch = Number(action.choice);
        if (ch !== 0 && ch !== 1) { client.send('game:rejected', { reason: 'NEEDS_CHOICE' }); return; }
        eff = eff.options[ch].effect;
      }

      const evs = [{ kind: 'cardDone' }];
      state.cardDeck = '';
      state.cardId = -1;
      state.cardOpen = false;
      const endCardTurn = (extraEvs = []) => {
        if (state.status !== 'playing') return;
        state.phase = state.rollAgain ? 'awaitRoll' : 'manage';
        state.secondsLeft = state.turnSeconds > 0 ? state.turnSeconds : -1;
        commitStep(state, [...evs, ...extraEvs]);
        room.scheduleBotTurnIfNeeded();
      };

      if (eff.kind === 'collect') {
        p.cash += eff.amount;
        evs.push({ kind: 'pay', from: 'bank', to: seat, amount: eff.amount, reason: 'card' });
        endCardTurn();
      } else if (eff.kind === 'pay') {
        chargeOrDebt(room, seat, 'bank', eff.amount, 'card', evs, () => endCardTurn());
      } else if (eff.kind === 'rollAgain') {
        state.rollAgain = true;
        endCardTurn();
      } else if (eff.kind === 'jail') {
        p.position = 10;
        p.inJail = true;
        p.jailTries = 0;
        state.rollAgain = false;
        evs.push({ kind: 'move', seat, path: [p.position, 10], jump: true });
        advanceTurn(room, evs);
      } else if (eff.kind === 'jailCard') {
        p.jailCards += 1;
        evs.push({ kind: 'jailCard', seat, gained: true });
        endCardTurn();
      } else if (eff.kind === 'rentCard') {
        p.rentCards += 1;
        evs.push({ kind: 'rentCard', seat, gained: true });
        endCardTurn();
      } else if (eff.kind === 'advance' || eff.kind === 'forward' || eff.kind === 'nearest') {
        let target = p.position;
        if (eff.kind === 'advance') target = eff.tile;
        else if (eff.kind === 'forward') target = (p.position + eff.steps) % 40;
        else {
          for (let s = 1; s <= 40; s++) {
            const idx = (p.position + s) % 40;
            if (CTP_TILES[idx].kind === eff.target) { target = idx; break; }
          }
        }
        const passed = target <= p.position && eff.kind !== 'back';
        const path = [];
        let cur = p.position;
        while (cur !== target) { cur = (cur + 1) % 40; path.push(cur); }
        p.position = target;
        evs.push({ kind: 'move', seat, path, jump: false });
        if (passed && target !== 10) {
          p.cash += 200;
          evs.push({ kind: 'pay', from: 'bank', to: seat, amount: 200, reason: 'go' });
        }
        handleTileLanding(room, seat, target, evs, { isFromCard: true, doubleRent: eff.target === 'port', diceSum: state.dice1 + state.dice2 });
      } else if (eff.kind === 'back') {
        const target = (p.position - eff.steps + 40) % 40;
        p.position = target;
        evs.push({ kind: 'move', seat, path: [p.position, target], jump: true });
        handleTileLanding(room, seat, target, evs, { isFromCard: true });
      } else if (eff.kind === 'takeFrom') {
        const tSeat = action.target;
        const tp = ctpPlayer(state, tSeat);
        if (!tp || tp.bankrupt || tSeat === seat) { client.send('game:rejected', { reason: 'BAD_TARGET' }); return; }
        const amt = Math.min(tp.cash, eff.amount);
        tp.cash -= amt;
        p.cash += amt;
        evs.push({ kind: 'cardTarget', seat, target: tSeat });
        evs.push({ kind: 'pay', from: tSeat, to: seat, amount: amt, reason: 'card' });
        endCardTurn();
      } else if (eff.kind === 'swap') {
        const tSeat = action.target;
        const tp = ctpPlayer(state, tSeat);
        if (!tp || tp.bankrupt || tp.inJail || tSeat === seat) { client.send('game:rejected', { reason: 'BAD_TARGET' }); return; }
        const myPos = p.position;
        p.position = tp.position;
        tp.position = myPos;
        evs.push({ kind: 'cardTarget', seat, target: tSeat });
        evs.push({ kind: 'move', seat, path: [myPos, p.position], jump: true });
        evs.push({ kind: 'move', seat: tSeat, path: [p.position, tp.position], jump: true });
        endCardTurn();
      } else if (eff.kind === 'festival') {
        const g = GROUPS[Math.floor(Math.random() * GROUPS.length)];
        state.festivalGroup = g;
        state.festivalSeat = seat;
        evs.push({ kind: 'festival', on: true, group: g });
        endCardTurn();
      } else if (eff.kind === 'storm') {
        const builtGroups = GROUPS.filter((g) => groupIndices(g).some((i) => state.deeds[i].houses > 0));
        const g = builtGroups[Math.floor(Math.random() * builtGroups.length)] || GROUPS[0];
        const hitTiles = [];
        for (const i of groupIndices(g)) {
          if (state.deeds[i].houses > 0) { state.deeds[i].houses -= 1; hitTiles.push(i); }
        }
        evs.push({ kind: 'storm', group: g, tiles: hitTiles });
        endCardTurn();
      } else if (eff.kind === 'repairs') {
        let total = 0;
        state.deeds.forEach((d) => {
          if (d.owner === seat && d.houses > 0) total += d.houses === 5 ? eff.hotel : d.houses * eff.house;
        });
        if (total > 0) chargeOrDebt(room, seat, 'bank', total, 'repairs', evs, () => endCardTurn());
        else endCardTurn();
      } else if (eff.kind === 'payEach' || eff.kind === 'collectEach') {
        const rivals = ctpAlive(state).filter((s) => s !== seat);
        for (const r of rivals) {
          const rp = ctpPlayer(state, r);
          if (eff.kind === 'collectEach') {
            const take = Math.min(rp.cash, eff.amount);
            rp.cash -= take; p.cash += take;
            evs.push({ kind: 'pay', from: r, to: seat, amount: take, reason: 'card' });
          } else {
            const pay = Math.min(p.cash, eff.amount);
            p.cash -= pay; rp.cash += pay;
            evs.push({ kind: 'pay', from: seat, to: r, amount: pay, reason: 'card' });
          }
        }
        endCardTurn();
      } else if (eff.kind === 'collectPerTile' || eff.kind === 'payPerTile') {
        const cnt = state.deeds.filter((d) => d.owner === seat && !d.mortgaged).length;
        const amt = cnt * eff.amount;
        if (eff.kind === 'collectPerTile') {
          p.cash += amt;
          evs.push({ kind: 'pay', from: 'bank', to: seat, amount: amt, reason: 'card' });
          endCardTurn();
        } else {
          chargeOrDebt(room, seat, 'bank', amt, 'card', evs, () => endCardTurn());
        }
      } else if (eff.kind === 'fromRichest') {
        const rich = ctpAlive(state).filter((s) => s !== seat).sort((a, b) => ctpPlayer(state, b).cash - ctpPlayer(state, a).cash)[0];
        if (rich) {
          const rp = ctpPlayer(state, rich);
          const amt = Math.round((rp.cash * eff.percent) / 100);
          rp.cash -= amt; p.cash += amt;
          evs.push({ kind: 'pay', from: rich, to: seat, amount: amt, reason: 'card' });
        }
        endCardTurn();
      } else if (eff.kind === 'richestPaysEach') {
        const rich = ctpAlive(state).sort((a, b) => ctpPlayer(state, b).cash - ctpPlayer(state, a).cash)[0];
        if (rich) {
          const rp = ctpPlayer(state, rich);
          for (const r of ctpAlive(state).filter((s) => s !== rich)) {
            const pay = Math.min(rp.cash, eff.amount);
            rp.cash -= pay; ctpPlayer(state, r).cash += pay;
            evs.push({ kind: 'pay', from: rich, to: r, amount: pay, reason: 'card' });
          }
        }
        endCardTurn();
      } else if (eff.kind === 'toPoorest') {
        const poor = ctpAlive(state).sort((a, b) => calcTileNetWorth(state, a) - calcTileNetWorth(state, b))[0];
        if (poor) {
          ctpPlayer(state, poor).cash += eff.amount;
          evs.push({ kind: 'pay', from: 'bank', to: poor, amount: eff.amount, reason: 'card' });
        }
        endCardTurn();
      } else if (eff.kind === 'collectPercent' || eff.kind === 'payPercent') {
        const base = eff.of === 'worth' ? calcTileNetWorth(state, seat) : p.cash;
        const amt = Math.round((base * eff.percent) / 100);
        if (eff.kind === 'collectPercent') {
          p.cash += amt;
          evs.push({ kind: 'pay', from: 'bank', to: seat, amount: amt, reason: 'card' });
          endCardTurn();
        } else {
          chargeOrDebt(room, seat, 'bank', amt, 'card', evs, () => endCardTurn());
        }
      } else if (eff.kind === 'lottery') {
        if (p.cash >= eff.cost) {
          p.cash -= eff.cost;
          evs.push({ kind: 'pay', from: seat, to: 'bank', amount: eff.cost, reason: 'card' });
          if (Math.floor(Math.random() * eff.odds) === 0) {
            p.cash += eff.prize;
            evs.push({ kind: 'pay', from: 'bank', to: seat, amount: eff.prize, reason: 'card' });
          }
        }
        endCardTurn();
      }
      return;
    }

    if (action.type === 'PAY_DEBT') {
      if (state.phase !== 'raiseFunds') return;
      if (p.cash < state.debtAmount) { client.send('game:rejected', { reason: 'NOT_ENOUGH_CASH' }); return; }
      p.cash -= state.debtAmount;
      if (state.debtTo && state.debtTo !== 'bank') {
        const tp = ctpPlayer(state, state.debtTo);
        if (tp) tp.cash += state.debtAmount;
      }
      const ev = { kind: 'pay', from: seat, to: state.debtTo, amount: state.debtAmount, reason: 'debt' };
      state.debtSeat = ''; state.debtTo = ''; state.debtAmount = 0;
      const cb = meta.afterDebt;
      meta.afterDebt = null;
      if (cb) cb();
      else { state.phase = 'manage'; commitStep(state, [ev]); }
      return;
    }

    if (action.type === 'DECLARE_BANKRUPTCY') {
      if (state.phase !== 'raiseFunds') return;
      if (calcMaxLiquidatable(state, seat) >= state.debtAmount) {
        client.send('game:rejected', { reason: 'CAN_STILL_PAY' });
        return;
      }
      p.bankrupt = true;
      p.cash = 0;
      state.deeds.forEach((d) => { if (d.owner === seat) { d.owner = ''; d.houses = 0; d.mortgaged = false; } });
      state.debtSeat = ''; state.debtTo = ''; state.debtAmount = 0;
      advanceTurn(room, []);
      return;
    }

    if (action.type === 'END_TURN') {
      if (state.phase !== 'manage' && state.phase !== 'awaitRoll') return;
      advanceTurn(room, []);
    }
  },
  onTick(room) {
    const state = room.state;
    if (state.status !== 'playing' || state.phase === 'over') return;
    if (state.endMode === 'time' && state.endsAt > 0 && Date.now() >= state.endsAt) {
      endCtpMatch(room, 'Hết thời gian thi đấu');
      return;
    }
    if (state.secondsLeft > 0) {
      state.secondsLeft -= 1;
      if (state.secondsLeft === 0) {
        if (state.phase === 'auction') {
          settleAuction(room);
        } else if (state.trade) {
          state.trade = '';
          state.actorSeat = state.turnSeat;
        } else {
          // Auto progress active phase safely
          const seat = state.actorSeat;
          if (state.phase === 'buyDecision') this.stepBotsForSeat(room, seat, 'DECLINE');
          else if (state.phase === 'payRent') this.stepBotsForSeat(room, seat, 'PAY_RENT');
          else if (state.phase === 'card') this.stepBotsForSeat(room, seat, 'CARD');
          else advanceTurn(room, []);
        }
      }
    }
  },
  stepBotsForSeat(room, seat, forced = null) {
    const state = room.state;
    const p = ctpPlayer(state, seat);
    if (!p) return;
    const invoke = (act) => this.handleAction(room, { sessionId: null, send() {} }, act, seat);

    if (forced === 'DECLINE') { invoke({ type: 'DECLINE' }); return; }
    if (forced === 'PAY_RENT') { invoke({ type: 'PAY_RENT' }); return; }
    if (forced === 'CARD') {
      if (!state.cardOpen) invoke({ type: 'OPEN_CARD' });
      invoke({ type: 'APPLY_CARD', choice: 0, target: ctpAlive(state).find((s) => s !== seat) });
      return;
    }

    if (state.phase === 'jail') {
      if (p.jailCards > 0) invoke({ type: 'USE_JAIL_CARD' });
      else if (p.cash >= 150) invoke({ type: 'PAY_JAIL' });
      else invoke({ type: 'ROLL' });
    } else if (state.phase === 'awaitRoll') {
      invoke({ type: 'ROLL' });
    } else if (state.phase === 'buyDecision') {
      const price = CTP_TILES[state.offerTile]?.price || 9999;
      invoke({ type: p.cash >= price + 120 ? 'BUY' : 'DECLINE' });
    } else if (state.phase === 'payRent') {
      if (p.rentCards > 0 && state.rentAmount >= 40) invoke({ type: 'USE_RENT_CARD' });
      else invoke({ type: 'PAY_RENT' });
    } else if (state.phase === 'card') {
      if (!state.cardOpen) { invoke({ type: 'OPEN_CARD' }); room.scheduleBotTurnIfNeeded(); }
      else invoke({ type: 'APPLY_CARD', choice: 0, target: ctpAlive(state).find((s) => s !== seat && !ctpPlayer(state, s)?.inJail) || ctpAlive(state).find((s) => s !== seat) });
    } else if (state.phase === 'raiseFunds') {
      if (p.cash >= state.debtAmount) { invoke({ type: 'PAY_DEBT' }); return; }
      const propToSell = state.deeds.findIndex((d, i) => d.owner === seat && d.houses > 0 && !canSellAt(state, i, seat));
      if (propToSell >= 0) { invoke({ type: 'SELL_BUILDING', tile: propToSell }); room.scheduleBotTurnIfNeeded(); return; }
      const propToMort = state.deeds.findIndex((d, i) => d.owner === seat && !canMortgageAt(state, i, seat));
      if (propToMort >= 0) { invoke({ type: 'MORTGAGE', tile: propToMort }); room.scheduleBotTurnIfNeeded(); return; }
      invoke({ type: 'DECLARE_BANKRUPTCY' });
    } else if (state.phase === 'manage') {
      // Build one house if flush with cash
      if (p.cash >= 400) {
        const buildable = state.deeds.findIndex((d, i) => d.owner === seat && !canBuildAt(state, i, seat, false) && CTP_TILES[i].houseCost + 180 <= p.cash);
        if (buildable >= 0) { invoke({ type: 'BUILD', tile: buildable }); room.scheduleBotTurnIfNeeded(); return; }
      }
      if (state.rollAgain) invoke({ type: 'ROLL' });
      else invoke({ type: 'END_TURN' });
    }
  },
  stepBots(room) {
    const state = room.state;
    if (state.status !== 'playing' || state.phase === 'over') return false;

    if (state.trade) {
      const tr = JSON.parse(state.trade);
      if (ctpIsBot(state, tr.to)) {
        this.handleAction(room, { sessionId: null, send() {} }, { type: 'ACCEPT_TRADE' }, tr.to);
      }
      return false;
    }

    if (state.phase === 'auction') {
      const out = state.auction.out ? state.auction.out.split(',') : [];
      const bot = ctpAlive(state).find((s) => ctpIsBot(state, s) && s !== state.auction.leader && !out.includes(s));
      if (bot) {
        const bp = ctpPlayer(state, bot);
        const maxVal = (CTP_TILES[state.auction.tile]?.price || 200) * 1.1;
        if (bp.cash >= state.auction.bid + 20 && state.auction.bid < maxVal) {
          this.handleAction(room, { sessionId: null, send() {} }, { type: 'BID', amount: state.auction.bid + 10 }, bot);
        } else {
          this.handleAction(room, { sessionId: null, send() {} }, { type: 'PASS_BID' }, bot);
        }
      }
      return false;
    }

    if (!ctpIsBot(state, state.actorSeat)) return false;
    this.stepBotsForSeat(room, state.actorSeat);
    return false;
  },
  onPlayerLeaveDuringMatch(room, _sid, player) {
    player.bankrupt = true;
    room.state.deeds.forEach((d) => { if (d.owner === player.seat) { d.owner = ''; d.houses = 0; d.mortgaged = false; } });
    if (!checkBankruptcyOrFinish(room) && room.state.turnSeat === player.seat) {
      advanceTurn(room, []);
    }
  },
};

// End of Co Ty Phu Engine
