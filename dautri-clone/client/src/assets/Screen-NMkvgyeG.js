import {
  $t as e,
  B as t,
  an as n,
  cn as r,
  en as i,
  in as a,
  ln as o,
  nn as s,
  on as c,
  rn as l,
  sn as u,
  tn as d,
} from "./dist-BHXiPZMe.js";
import { in as f, nn as p, sn as m, tn as h } from "./gameCatalog-Bd1Q9Qsu.js";
import {
  T as g,
  a as _,
  c as v,
  l as y,
  n as ee,
  r as b,
  s as x,
  t as S,
  w as te,
  x as C,
} from "./useGameSession-BmMjMxGP.js";
import { t as w } from "./react-Cvdyeg_0.js";
import { t as ne } from "./jsx-runtime-NZYk81nU.js";
import { at as T, en as E, gn as D, q as O, r as re, tt as ie } from "./index-CZ_B3WAM.js";
import { t as k } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as ae } from "./phaser.esm-CTbIuaw5.js";
import { t as oe } from "./PhaserCanvas-Kxp5X29a.js";
import { t as se } from "./useOverlayInsets-K-HKllx1.js";
import { t as ce } from "./useResultPanel-DC9PQ5a_.js";
import { t as A } from "./TableSeatCard-0CEO3fIC.js";
import { r as j } from "./useAwaySeconds-BYcLI_30.js";
import { r as M } from "./boardFx-BKhpmnDw.js";
import { t as N } from "./useCountdownTicks-wUqv8bi8.js";
import { c as P, d as F, n as I, r as L, u as R } from "./synthKit-BOeSF1tX.js";
/* empty css                    */ import { t as le } from "./musicLoop-DlZhHqWx.js";
import { n as ue, t as de } from "./bot-remove-Ck0P3hOJ.js";
import { t as z } from "./SeatMenu-t-WeDp9k.js";
var B = {
    "nem-da-giau-tay": {
      id: `nem-da-giau-tay`,
      name: `Ném đá giấu tay`,
      kind: `attack`,
      use: `target`,
      publicHit: `named`,
      openThrow: !0,
      reflect: `toThrower`,
      weight: 4,
      blurb: `Xóa 1 ô đã dò ngẫu nhiên của một người.`,
    },
    "treo-dau-de": {
      id: `treo-dau-de`,
      name: `Treo đầu dê bán thịt chó`,
      kind: `attack`,
      use: `target`,
      publicHit: `nobody`,
      openThrow: !1,
      reflect: `toThrower`,
      weight: 4,
      blurb: `Lần hô tới, một trong các số người đó nghe là số giả. Dò vào là bị choáng.`,
    },
    "bit-mat-bat-de": {
      id: `bit-mat-bat-de`,
      name: `Bịt mắt bắt dê`,
      kind: `attack`,
      use: `target`,
      publicHit: `named`,
      openThrow: !0,
      reflect: `toThrower`,
      weight: 4,
      blurb: `Lần hô tới, vé của người đó bị che số. Phải nhớ vé mà dò.`,
    },
    "qua-cau-rut-van": {
      id: `qua-cau-rut-van`,
      name: `Qua cầu rút ván`,
      kind: `attack`,
      use: `target`,
      publicHit: `named`,
      openThrow: !0,
      reflect: `toThrower`,
      weight: 3,
      blurb: `Khóa nút KINH của người đó ngay, hết lượt này và 2 lượt sau. Sau đó họ miễn lá này 2 lượt.`,
    },
    "thua-nuoc-duc-tha-cau": {
      id: `thua-nuoc-duc-tha-cau`,
      name: `Thừa nước đục thả câu`,
      kind: `attack`,
      use: `target`,
      publicHit: `targetOnly`,
      openThrow: !1,
      reflect: `toThrower`,
      weight: 2,
      blurb: `Lấy 1 lá bùa ngẫu nhiên trên tay người đó.`,
    },
    "vach-la-tim-sau": {
      id: `vach-la-tim-sau`,
      name: `Vạch lá tìm sâu`,
      kind: `attack`,
      use: `target`,
      publicHit: `nobody`,
      openThrow: !1,
      reflect: `toThrower`,
      weight: 3,
      blurb: `Xem vé của một người trong 5 giây.`,
    },
    "doi-trang-thay-den": {
      id: `doi-trang-thay-den`,
      name: `Đổi trắng thay đen`,
      kind: `attack`,
      use: `target`,
      publicHit: `named`,
      openThrow: !0,
      reflect: `blocked`,
      weight: 1,
      perMatchLimit: 1,
      blurb: `Đổi vé với người đó, dấu dò đi theo vé. Không dùng lên vé đã đủ 5 ô một hàng.`,
    },
    "gay-ong-dap-lung-ong": {
      id: `gay-ong-dap-lung-ong`,
      name: `Gậy ông đập lưng ông`,
      kind: `defence`,
      use: `placed`,
      publicHit: `named`,
      openThrow: !1,
      reflect: `toThrower`,
      weight: 2,
      blurb: `Đặt úp. Lá tấn công kế tiếp dội về người ném.`,
    },
    "ao-toi": {
      id: `ao-toi`,
      name: `Áo tơi`,
      kind: `defence`,
      use: `placed`,
      publicHit: `nobody`,
      openThrow: !1,
      reflect: `toThrower`,
      weight: 4,
      blurb: `Đặt úp. Chặn lá tấn công kế tiếp.`,
    },
    "mat-bo": {
      id: `mat-bo`,
      name: `Mất bò mới lo làm chuồng`,
      kind: `defence`,
      use: `self`,
      publicHit: `nobody`,
      openThrow: !1,
      reflect: `toThrower`,
      weight: 4,
      blurb: `Chọn 1 ô để dò lại: số đã hô mà lỡ, hoặc ô vừa bị xóa.`,
    },
    "cham-ma-chac": {
      id: `cham-ma-chac`,
      name: `Chậm mà chắc`,
      kind: `defence`,
      use: `self`,
      publicHit: `nobody`,
      openThrow: !1,
      reflect: `toThrower`,
      weight: 3,
      blurb: `Các số vừa hô lượt này được tự dò.`,
    },
    "di-hoa-vi-quy": {
      id: `di-hoa-vi-quy`,
      name: `Dĩ hoà vi quý`,
      kind: `table`,
      use: `table`,
      publicHit: `named`,
      openThrow: !1,
      reflect: `toThrower`,
      weight: 2,
      blurb: `Hết lượt này và lượt sau, không ai ném được bùa tấn công.`,
    },
    "nuoc-den-chan": {
      id: `nuoc-den-chan`,
      name: `Nước đến chân mới nhảy`,
      kind: `table`,
      use: `table`,
      publicHit: `named`,
      openThrow: !1,
      reflect: `toThrower`,
      weight: 2,
      blurb: `Bước dò tới của cả bàn chỉ còn một nửa thời gian.`,
    },
    "tham-thi-tham": {
      id: `tham-thi-tham`,
      name: `Tham thì thâm`,
      kind: `table`,
      use: `table`,
      publicHit: `named`,
      openThrow: !1,
      reflect: `toThrower`,
      weight: 2,
      blurb: `Ai đang cầm từ 4 lá bùa trở lên mất 1 lá.`,
    },
    "chay-nha": {
      id: `chay-nha`,
      name: `Cháy nhà ra mặt chuột`,
      kind: `table`,
      use: `table`,
      publicHit: `named`,
      openThrow: !1,
      reflect: `toThrower`,
      weight: 2,
      blurb: `Mọi nồi rỗng trên bàn bị lộ và phải dọn.`,
    },
    "toi-lua": {
      id: `toi-lua`,
      name: `Tối lửa tắt đèn`,
      kind: `table`,
      use: `table`,
      publicHit: `named`,
      openThrow: !1,
      reflect: `toThrower`,
      weight: 2,
      blurb: `Lượt hô tới, dò được 3 giây thì các số tắt đèn. Cả bàn phải nhớ mà dò.`,
    },
    "thuan-buom": {
      id: `thuan-buom`,
      name: `Thuận buồm xuôi gió`,
      kind: `table`,
      use: `table`,
      publicHit: `named`,
      openThrow: !1,
      reflect: `toThrower`,
      weight: 2,
      blurb: `Lượt tới hô cả 3 số, không bỏ lại số nào.`,
    },
    "chay-thanh": {
      id: `chay-thanh`,
      name: `Cháy thành vạ lây`,
      kind: `attack`,
      use: `target`,
      publicHit: `named`,
      openThrow: !0,
      reflect: `toThrower`,
      weight: 3,
      blurb: `Xoá 1 ô đã dò của một người. Hai người ngồi hai bên họ choáng 3 giây.`,
    },
    "ha-mieng": {
      id: `ha-mieng`,
      name: `Há miệng mắc quai`,
      kind: `attack`,
      use: `target`,
      publicHit: `named`,
      openThrow: !0,
      reflect: `toThrower`,
      weight: 3,
      blurb: `Người đó không xài được bùa, không lật tẩy được hết lượt này và 2 lượt sau. Sau đó họ miễn lá này 2 lượt.`,
    },
    "la-lanh": {
      id: `la-lanh`,
      name: `Lá lành đùm lá rách`,
      kind: `self`,
      use: `self`,
      publicHit: `named`,
      openThrow: !1,
      reflect: `toThrower`,
      weight: 3,
      blurb: `Người ít ô nhất bàn được dò bù 1 số đã lỡ. Bạn nhận 1 lộc.`,
    },
    "tha-con-tep": {
      id: `tha-con-tep`,
      name: `Thả con tép bắt con tôm`,
      kind: `self`,
      use: `self`,
      publicHit: `nobody`,
      openThrow: !1,
      reflect: `toThrower`,
      weight: 3,
      blurb: `Bỏ 1 lá trên tay, rút 2 lá mới.`,
    },
  },
  V = {
    bluffer: `Trùm nồi rỗng`,
    thrower: `Thánh ném bùa`,
    eye: `Mắt thần`,
    unlucky: `Xui nhất bàn`,
  },
  H = w();
function fe(e) {
  let t =
      (e.matchStatus === `won` || e.matchStatus === `draw`) && e.matchPlayers
        ? e.matchPlayers
        : e.players,
    n = e.state?.players ?? {},
    r = (e.state?.order ?? ``).split(`,`),
    i = (e) => (r.includes(e) ? r.indexOf(e) : r.length + Number(e)),
    a = Array.from(e.state?.botTable ?? []).map((e) => {
      let t = `bot:${e.seat}`,
        n = { sessionId: t, seat: e.seat, name: e.name, avatar: me(e.name), connected: !0 };
      return {
        seat: e.seat,
        sessionId: t,
        name: e.name,
        avatar: n.avatar,
        me: !1,
        stats: e,
        player: n,
      };
    });
  return [
    ...t
      .filter((e) => e.seat)
      .map((t) => {
        let r = n[t.sessionId];
        return {
          seat: t.seat,
          sessionId: t.sessionId,
          name: t.name,
          avatar: t.avatar ?? ``,
          me: t.sessionId === e.sessionId,
          stats: r && r.seat === t.seat ? r : {},
          player: t,
        };
      }),
    ...a,
  ].sort((e, t) => i(e.seat) - i(t.seat));
}
function pe(e, t) {
  let { view: n, phase: r } = e,
    i = e.matchStatus === `playing`,
    a = i && !e.out ? (n?.ticket ?? null) : null,
    o = ve.includes(r),
    s = t.find((e) => e.me);
  return {
    playing: i,
    ticket: a,
    inTurn: o,
    canAct: o && !!a,
    stunned: (n?.stunnedMsLeft ?? 0) > 0,
    me: s,
    choUp: !!s?.stats.cho,
    choNumber: s?.stats.choNumber ?? 0,
    showGrab: i && (r === `shuffle` || r === `grab`),
  };
}
var me = (e) => `lo-to ${e}`,
  he = (e, t) =>
    e.find((e) => e.seat === t)?.me ? `Bạn` : (e.find((e) => e.seat === t)?.name ?? `Ghế ${t}`);
function ge(e, t) {
  if (t <= 7) {
    let n = Math.PI * (1 - (e + 0.5) / t);
    return [50 + 43 * Math.cos(n), 38 - 27 * Math.sin(n)];
  }
  return e < 2
    ? [6.5, 49 - 20 * e]
    : e >= t - 2
      ? [93.5, 29 + 20 * (e - (t - 2))]
      : [8 + (84 * (e - 2)) / Math.max(1, t - 5), 10];
}
var _e = (e) => e.map((e) => e.filter(Boolean).length >= 5),
  ve = [`hold`, `choose`, `call`, `mark`];
function ye(e, t, n) {
  return !t?.ticket ||
    e.out ||
    e.decided ||
    !ve.includes(e.phase) ||
    t.charmUsed ||
    t.charmLockedTurns > 0 ||
    t.stunnedMsLeft > 0 ||
    !t.hand.includes(n)
    ? !1
    : !s(B[n], {
        phase: e.phase,
        turn: e.turn,
        effects: e.effects,
        hasTicket: t.ticket !== null,
        handSize: t.hand.length,
        defence: t.defence,
      });
}
function be(e, t, n, r = !1) {
  return !t?.ticket || e.out || e.decided || !ve.includes(e.phase)
    ? !1
    : !n.me && !n.stats.out && (!!n.stats.cho || r);
}
var xe = (e, t, n) =>
  !!n.stats.cho && be(e, t, n) && !t?.callUsed && !t?.charmLockedTurns && !n.stats.choCalled;
function Se(e) {
  return !e.ticket || e.ticket.blind
    ? []
    : e.ticket.cells.flatMap((t, n) => {
        let r = t.filter((t, r) => t !== null && !e.marks[n]?.[r]);
        return r.length === 1 ? r : [];
      });
}
function Ce(e, t) {
  let { phase: n, view: r } = e;
  return e.matchStatus !== `playing` || e.isSpectator || e.out
    ? null
    : n === `grab`
      ? r?.ticket
        ? null
        : `grab`
      : r?.ticket
        ? e.isCaller && n === `hold`
          ? `hold`
          : e.isCaller && n === `choose` && r.drawn?.length && !t.chose
            ? `choose`
            : t.targeting
              ? `target`
              : t.picking
                ? `declare`
                : null
        : null;
}
function we(e) {
  return e.matchStatus !== `playing` || !e.caller
    ? null
    : e.phase === `hold` || e.phase === `choose` || e.phase === `call`
      ? e.caller
      : null;
}
function Te(e, t) {
  let n = he(t, e.caller);
  switch (e.phase) {
    case `shuffle`:
      return `Xào vé…`;
    case `grab`:
      return e.grabOpen
        ? e.view?.ticket || e.isSpectator
          ? `Đang giật vé…`
          : `Giật vé! Bấm một tờ`
        : `Chuẩn bị giật vé…`;
    case `charms`:
      return e.settings.charms ? `Bốc bùa…` : `Sắp bắt đầu…`;
    case `hold`:
      return e.isCaller ? `Bạn cầm cái: kéo túi lắc cho đều` : `${n} đang xóc túi…`;
    case `choose`:
      return e.isCaller ? `Bấm 1 con cờ để bỏ lại túi` : `${n} đang lựa cờ…`;
    case `call`:
      return `Nghe hô số…`;
    case `mark`:
      return e.decided ? `Có người KINH! Dò nốt lượt này` : `Dò số!`;
    case `over`:
      return `Hết ván`;
  }
}
var Ee = [1500, 3e3, 3e3];
function De(e, t) {
  let n = t.find((e) => e.me),
    r = e.reveal.map((e) => (e.seat === n?.seat && e.name === n.name ? { ...e, name: `Bạn` } : e));
  return {
    kinh: e.endReason === `kinh`,
    reason: e.endReason,
    winners: r.filter((e) => e.winner).map((e) => ({ ...e, row: _e(e.marks).indexOf(!0) })),
    mine: r.find((e) => e.name === `Bạn` && e.seat === n?.seat) ?? null,
    summary: e.summary,
  };
}
var Oe = (e, t) =>
    `${t.name} ${e.kinh ? `KINH!` : e.reason === `bagEmpty` ? `nhiều hạt nhất!` : `thắng`}`,
  ke = [`Hàng trên`, `Hàng giữa`, `Hàng dưới`],
  Ae = {
    bagEmpty: `Hết cờ, người dò nhiều ô nhất thắng`,
    lastStanding: `Mọi người khác đã rời bàn`,
  };
function je(e) {
  let [t] = e.winners,
    n =
      e.winners.length === 1 && t && t.row >= 0
        ? (t.cells[t.row] ?? []).filter((e) => e !== null)
        : [],
    r = n.length > 0 ? `${ke[t.row]}: ${n.join(`, `)}` : (Ae[e.reason] ?? ``),
    i = Math.round((e.summary?.ms ?? 0) / 1e3),
    a = i >= 60 ? `${Math.floor(i / 60)} phút ${i % 60} giây` : `${i} giây`;
  return [r, ...(e.summary ? [`${e.summary.turns} lượt`, a] : [])].filter(Boolean).join(` | `);
}
function Me(e, t) {
  let n = (e) => e.marks.flat().filter(Boolean).length;
  return [...e.reveal]
    .sort(
      (e, t) =>
        Number(t.winner) - Number(e.winner) ||
        Number(e.out) - Number(t.out) ||
        e.short - t.short ||
        n(t) - n(e),
    )
    .map((e) => {
      let r = t.find((t) => t.seat === e.seat);
      return {
        id: r?.sessionId ?? e.seat,
        name: e.name,
        ...(r?.avatar ? { avatar: r.avatar } : {}),
        me: r?.me ?? !1,
        ...(e.out ? { nameMark: { label: `Rời bàn`, tone: `warn` } } : {}),
        detail: `${n(e)} ô, ${e.short === 0 ? `đủ 5` : `thiếu ${e.short}`}`,
        ...(e.winner ? { status: { label: `Thắng`, tone: `warn` } } : {}),
      };
    });
}
function Ne() {
  let e = (0, H.useRef)(new Set()),
    t = (0, H.useRef)(!0);
  return (
    (0, H.useEffect)(() => {
      let n = e.current;
      return (
        (t.current = !0),
        () => {
          ((t.current = !1), n.forEach((e) => window.clearTimeout(e)), n.clear());
        }
      );
    }, []),
    (0, H.useCallback)((n, r) => {
      if (!t.current) return;
      let i = window.setTimeout(() => {
        (e.current.delete(i), n());
      }, r);
      e.current.add(i);
    }, [])
  );
}
var U = ne();
function Pe(e, t) {
  return e.flag === `real`
    ? `Nồi thật sắp lên, nồi rỗng tự dẹp`
    : e.rising
      ? `Nồi sẽ bắc lên cuối lượt này`
      : t >= 3
        ? `Nồi sẽ bắc lên khi bạn dò được ô kế`
        : `Nồi sẽ bắc lên khi bạn dò đủ 4 ô`;
}
var Fe = `Thùng rỗng kêu to: bắc nồi giả để lừa cả bàn. Mỗi ván 1 lần.`,
  Ie = 4e3,
  Le = 1500,
  Re = 450;
function ze(e) {
  let { view: t } = e,
    n = t?.flag ?? `none`,
    r = t?.marks.flat().filter(Boolean).length ?? 0;
  return t?.armed
    ? { text: `ĐÃ GÀI NỒI`, short: `ĐÃ GÀI`, hint: Pe(t, r), on: !0, press: e.lowerBluff }
    : n === `bluff`
      ? {
          text: `DẸP NỒI`,
          short: `DẸP NỒI`,
          hint: `Dẹp nồi rỗng xuống trước khi bị lật tẩy`,
          on: !0,
          press: e.lowerBluff,
        }
      : t?.fakeChoUsed
        ? {
            text: `HẾT NỒI RỖNG`,
            short: `HẾT NỒI`,
            hint: `Ván này bạn đã bắc nồi rỗng rồi`,
            press: null,
          }
        : e.localPlayer && e.state?.players?.[e.localPlayer.sessionId]?.cho && r < 4
          ? { text: `BẮC NỒI RỖNG`, short: `NỒI RỖNG`, hint: `Cần dò ít nhất 4 ô`, press: null }
          : {
              text: `BẮC NỒI RỖNG`,
              short: `NỒI RỖNG`,
              hint: Fe,
              press: n === `none` ? e.bluffCho : null,
            };
}
function Be(e, t, n) {
  let [r, i] = (0, H.useState)(null),
    a = (0, H.useRef)(0),
    o = (0, H.useRef)(n),
    s = (0, H.useRef)(null),
    c = Ne();
  ((0, H.useEffect)(() => {
    let r = n && !o.current;
    ((o.current = n), ((t && a.current !== e) || r) && ((a.current = e), i(`auto`)));
  }, [n, e, t]),
    (0, H.useEffect)(() => {
      if (r !== `auto`) return;
      let e = window.setTimeout(() => i(null), Ie);
      return () => window.clearTimeout(e);
    }, [r]),
    (0, H.useEffect)(() => () => window.clearTimeout(s.current?.timer), []));
  let l = () => {
    let e = s.current;
    e &&
      (window.clearTimeout(e.timer), e.fired && c(() => i((e) => (e === `held` ? null : e)), Le));
  };
  return {
    shown: r !== null,
    swallow: () => {
      let e = s.current?.fired ?? !1;
      return ((s.current = null), e);
    },
    handlers: {
      onPointerEnter: (e) => {
        e.pointerType === `mouse` && i(`held`);
      },
      onPointerLeave: (e) => {
        (e.pointerType === `mouse` && i((e) => (e === `held` ? null : e)), l());
      },
      onPointerDown: (e) => {
        if (e.pointerType === `mouse`) return;
        window.clearTimeout(s.current?.timer);
        let t = { fired: !1, timer: 0 };
        ((t.timer = window.setTimeout(() => {
          ((t.fired = !0), i(`held`));
        }, Re)),
          (s.current = t));
      },
      onPointerUp: l,
      onPointerCancel: l,
      onContextMenu: (e) => e.preventDefault(),
    },
  };
}
function Ve({ session: e, canAct: t, quiet: n = !1 }) {
  let { view: r } = e,
    i = (r?.kinhLockedTurns ?? 0) > 0,
    a = !!r?.stunnedPhase,
    o = t && !i && !a && _e(r?.marks ?? []).some(Boolean),
    s = ze(e),
    c = t && s.press !== null,
    l = Be(e.game, c && !n && !r?.armed && (r?.flag ?? `none`) === `none`, !!r?.armed);
  return (0, U.jsxs)(`div`, {
    className: `loto-calls`,
    children: [
      l.shown && (0, U.jsx)(`p`, { className: `loto-cho-hint`, role: `status`, children: s.hint }),
      (0, U.jsxs)(`button`, {
        type: `button`,
        className: `btn game-btn loto-cho`,
        "data-up": s.on || void 0,
        "data-armed": r?.armed || void 0,
        "aria-disabled": !c || void 0,
        "aria-label": s.text,
        "aria-description": s.hint,
        onClick: () => {
          !l.swallow() && c && s.press?.();
        },
        "data-sfx": `none`,
        ...l.handlers,
        children: [
          (0, U.jsx)(`span`, { className: `loto-cho-long`, children: s.text }),
          (0, U.jsx)(`span`, {
            className: `loto-cho-short`,
            "aria-hidden": `true`,
            children: s.short,
          }),
        ],
      }),
      (0, U.jsx)(`button`, {
        type: `button`,
        className: `btn game-btn loto-kinh`,
        "aria-label": i ? `Khóa KINH ${r?.kinhLockedTurns} lượt` : void 0,
        "data-ready": o || void 0,
        disabled: !t || i || a,
        onClick: e.kinh,
        "data-sfx": `none`,
        children: i
          ? (0, U.jsxs)(U.Fragment, {
              children: [
                (0, U.jsxs)(`span`, {
                  className: `loto-kinh-long`,
                  children: [
                    `KHÓA KINH `,
                    (0, U.jsxs)(`small`, { children: [r?.kinhLockedTurns, ` lượt`] }),
                  ],
                }),
                (0, U.jsxs)(`span`, {
                  className: `loto-kinh-short`,
                  "aria-hidden": `true`,
                  children: [`KHÓA `, r?.kinhLockedTurns],
                }),
              ],
            })
          : `KINH!`,
      }),
    ],
  });
}
function He({ session: e, status: t, calls: n }) {
  return e.matchStatus === `playing`
    ? n
      ? (0, U.jsxs)(`div`, {
          className: `loto-dock-play`,
          children: [(0, U.jsx)(`p`, { className: `loto-dock-status`, children: t }), n],
        })
      : (0, U.jsx)(`p`, { className: `loto-dock-hint`, children: t })
    : e.feedback
      ? (0, U.jsx)(`p`, { className: `loto-dock-error`, role: `alert`, children: e.feedback })
      : null;
}
function Ue({ session: e, bubbles: t }) {
  let [n, r] = (0, H.useState)(null),
    i = (0, H.useCallback)(() => r(null), []);
  if (!o) return (0, U.jsx)(k, { session: e, bubbles: t });
  let a = !!(e.sessionId && e.sessionId === e.ownerSessionId) && e.matchStatus !== `playing`,
    s = e.players.length + e.bots.length,
    c = e.bots.map((t, n) => ({
      id: `bot:${t}`,
      name: t,
      avatar: me(t),
      status: { label: `Máy` },
      ...(a
        ? {
            onSelect: (t) =>
              r({
                anchor: t,
                items: [
                  { label: `Bỏ máy`, icon: de, tone: `danger`, onPick: () => e.removeBot(n) },
                ],
              }),
          }
        : {}),
    }));
  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)(k, {
        session: e,
        bubbles: t,
        startBlockedReason: s < 2 ? `Cần ít nhất 2 người: chạm một chỗ trống để thêm máy.` : null,
        extraEntries: c,
        ...(a && s < 12
          ? {
              onEmptySelect: (t) =>
                r({ anchor: t, items: [{ label: `Thêm máy`, icon: ue, onPick: e.addBot }] }),
            }
          : {}),
      }),
      n && a && (0, U.jsx)(z, { anchor: n.anchor, items: n.items, onClose: i }),
    ],
  });
}
var We = `/assets/ao-toi-Az46_0_5.webp`,
  Ge = `/assets/back-Cwle17ca.webp`,
  Ke = `/assets/bit-mat-bat-de-BAw0F1AX.webp`,
  qe = `/assets/cham-ma-chac-Ct4cs4eo.webp`,
  Je = `/assets/chay-nha-B1HTQZfX.webp`,
  Ye = `/assets/chay-thanh-BS6VMgvG.webp`,
  Xe = `/assets/di-hoa-vi-quy-QVMFIVwe.webp`,
  Ze = `/assets/doi-trang-thay-den-BdXoEgX4.webp`,
  Qe = `/assets/gay-ong-dap-lung-ong-DMPZvLFM.webp`,
  $e = `/assets/ha-mieng-BYH3cZ4A.webp`,
  et = `/assets/la-lanh-CBds2-IM.webp`,
  tt = `/assets/mat-bo-Ds0iPiJl.webp`,
  nt = `/assets/nem-da-giau-tay-BRtTDMVj.webp`,
  rt = `/assets/nuoc-den-chan-C7l3LAZ7.webp`,
  it = `/assets/qua-cau-rut-van-BWh8sbK_.webp`,
  at = `/assets/tha-con-tep-39jpAEfN.webp`,
  ot = `/assets/tham-thi-tham-C0PpI_ls.webp`,
  st = `/assets/thua-nuoc-duc-tha-cau-sWXxR2iT.webp`,
  ct = `/assets/thuan-buom-DkciVtOA.webp`,
  lt = `/assets/toi-lua-BZ_yaRxJ.webp`,
  ut = `/assets/treo-dau-de-otrHTuVm.webp`,
  dt = `/assets/vach-la-tim-sau-jcPWCYPm.webp`,
  ft = `/assets/back-blue-Qw_4SXLn.webp`,
  pt = `/assets/back-green-DGiiYO52.webp`,
  mt = `/assets/back-orange-C8CumHo2.webp`,
  ht = `/assets/back-pink-Df2Wsd-M.webp`,
  gt = `/assets/back-purple-BOSyec6C.webp`,
  _t = `/assets/back-red-4DW7d7yU.webp`,
  vt = `/assets/back-teal-Dp9mf_Jp.webp`,
  yt = `/assets/back-yellow-vbDEKxgY.webp`,
  bt = `/assets/background-CmNIwZsA.webp`,
  xt = `/assets/bag-B7F6-q1E.webp`,
  St = `/assets/bag-shake-1-D_GwTAKI.webp`,
  Ct = `/assets/bag-shake-2-CO7pCZpZ.webp`,
  wt = `/assets/loc-_cjAWEx-.webp`,
  Tt = `/assets/loc-empty-VDF8v_Bv.webp`,
  Et = `/assets/paper-tag-B1XteZVs.webp`,
  Dt = `/assets/pot-boil-1-CQnpDxBN.webp`,
  Ot = `/assets/pot-boil-2-uBvJntzW.webp`,
  kt = `/assets/pot-done-BKSZJZZ3.webp`,
  At = `/assets/pot-empty-b0dNGsrb.webp`,
  jt = `/assets/pot-small-boil-D9X3vJLI.webp`,
  Mt = `/assets/pot-small-boil-2-CdEmLyDz.webp`,
  Nt = `/assets/pot-small-done-B03vmm0m.webp`,
  Pt = `/assets/pot-small-empty-DX0JmmmZ.webp`,
  Ft = `/assets/tokens-CdfZMSZO.webp`,
  It = `/assets/seeds-BifvZ2Th.webp`,
  W = {
    charmBack: Ge,
    background: bt,
    bag: xt,
    bagShake: [St, Ct],
    tokens: Ft,
    seeds: It,
    loc: wt,
    locEmpty: Tt,
    paperTag: Et,
    pot: { boil: [Dt, Ot], done: kt, empty: At },
    potSmall: { boil: [jt, Mt], done: Nt, empty: Pt },
  },
  Lt = Object.assign({
    "../../assets/lo-to/charms/ao-toi.png": We,
    "../../assets/lo-to/charms/back.png": Ge,
    "../../assets/lo-to/charms/bit-mat-bat-de.png": Ke,
    "../../assets/lo-to/charms/cham-ma-chac.png": qe,
    "../../assets/lo-to/charms/chay-nha.png": Je,
    "../../assets/lo-to/charms/chay-thanh.png": Ye,
    "../../assets/lo-to/charms/di-hoa-vi-quy.png": Xe,
    "../../assets/lo-to/charms/doi-trang-thay-den.png": Ze,
    "../../assets/lo-to/charms/gay-ong-dap-lung-ong.png": Qe,
    "../../assets/lo-to/charms/ha-mieng.png": $e,
    "../../assets/lo-to/charms/la-lanh.png": et,
    "../../assets/lo-to/charms/mat-bo.png": tt,
    "../../assets/lo-to/charms/nem-da-giau-tay.png": nt,
    "../../assets/lo-to/charms/nuoc-den-chan.png": rt,
    "../../assets/lo-to/charms/qua-cau-rut-van.png": it,
    "../../assets/lo-to/charms/tha-con-tep.png": at,
    "../../assets/lo-to/charms/tham-thi-tham.png": ot,
    "../../assets/lo-to/charms/thua-nuoc-duc-tha-cau.png": st,
    "../../assets/lo-to/charms/thuan-buom.png": ct,
    "../../assets/lo-to/charms/toi-lua.png": lt,
    "../../assets/lo-to/charms/treo-dau-de.png": ut,
    "../../assets/lo-to/charms/vach-la-tim-sau.png": dt,
  }),
  Rt = Object.assign({
    "../../assets/lo-to/tickets/back-blue.png": ft,
    "../../assets/lo-to/tickets/back-green.png": pt,
    "../../assets/lo-to/tickets/back-orange.png": mt,
    "../../assets/lo-to/tickets/back-pink.png": ht,
    "../../assets/lo-to/tickets/back-purple.png": gt,
    "../../assets/lo-to/tickets/back-red.png": _t,
    "../../assets/lo-to/tickets/back-teal.png": vt,
    "../../assets/lo-to/tickets/back-yellow.png": yt,
  }),
  zt = { attack: `#c8201e`, defence: `#2f5fa8`, table: `#8a5a1c`, self: `#2f6f4f` };
function Bt(e) {
  let { name: t, kind: n } = B[e],
    r = zt[n],
    i = t
      .split(` `)
      .map((e, t) => `<text x="36.5" y="${30 + t * 15}">${e}</text>`)
      .join(``);
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 73 113"><rect width="73" height="113" fill="${r}"/><rect x="4" y="4" width="65" height="105" fill="#fdf1d6"/><g font-family="sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#1e2438">${i}</g></svg>`)}`;
}
var Vt = [
    ...Object.values(Lt),
    ...Object.values(Rt),
    xt,
    St,
    Ct,
    Ft,
    It,
    Et,
    Dt,
    Ot,
    kt,
    At,
    jt,
    Mt,
    Nt,
    Pt,
  ],
  Ht = (e) => Lt[`../../assets/lo-to/charms/${e}.png`] ?? Bt(e),
  Ut = (e) =>
    Rt[`../../assets/lo-to/tickets/back-${e}.png`] ?? Rt[`../../assets/lo-to/tickets/back-red.png`];
function Wt(e) {
  let t = Math.max(1, Math.min(90, e)) - 1;
  return {
    backgroundImage: `url(${Ft})`,
    backgroundSize: `1000% 900%`,
    backgroundPosition: `${((t % 10) * 100) / 9}% ${(Math.floor(t / 10) * 100) / 8}%`,
  };
}
var Gt = (e) => ({
    backgroundImage: `url(${It})`,
    backgroundSize: `400% 100%`,
    backgroundPosition: `${((e % 4) * 100) / 3}% 0`,
  }),
  Kt = {
    red: {
      paper: `#fdf1d6`,
      blank: `#f5b8a8`,
      edge: `#e89a8b`,
      frame: `#dc302e`,
      frameLight: `#f6705c`,
      frameShade: `#921c24`,
    },
    orange: {
      paper: `#fdf1dc`,
      blank: `#f8c892`,
      edge: `#e6a460`,
      frame: `#e06a1e`,
      frameLight: `#f69a48`,
      frameShade: `#9c3f12`,
    },
    yellow: {
      paper: `#fdf8dc`,
      blank: `#f4dc82`,
      edge: `#debc52`,
      frame: `#e0a82c`,
      frameLight: `#ffd166`,
      frameShade: `#a26a1c`,
    },
    green: {
      paper: `#e5f4dc`,
      blank: `#a8d896`,
      edge: `#80ba6e`,
      frame: `#368e42`,
      frameLight: `#66bc6c`,
      frameShade: `#205a2c`,
    },
    teal: {
      paper: `#dcf4f0`,
      blank: `#8fd6ce`,
      edge: `#62b8b0`,
      frame: `#189288`,
      frameLight: `#4cc2b8`,
      frameShade: `#125a5a`,
    },
    blue: {
      paper: `#e0eff8`,
      blank: `#a4cde8`,
      edge: `#7eb4da`,
      frame: `#268ec0`,
      frameLight: `#5db2dc`,
      frameShade: `#1b568a`,
    },
    purple: {
      paper: `#efe6f8`,
      blank: `#cab2e8`,
      edge: `#a688d0`,
      frame: `#7c48b8`,
      frameLight: `#a87ae0`,
      frameShade: `#4e2a7c`,
    },
    pink: {
      paper: `#fceaf0`,
      blank: `#f4b2c8`,
      edge: `#de8aa8`,
      frame: `#d84882`,
      frameLight: `#f480ae`,
      frameShade: `#942656`,
    },
  },
  qt = {
    attack: `Bùa tấn công`,
    defence: `Bùa phòng thủ`,
    table: `Bùa cả bàn`,
    self: `Bùa tự dùng`,
  };
function Jt({ charm: e, eyebrow: t, children: n }) {
  let r = B[e];
  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)(`img`, { src: Ht(e), alt: `` }),
      (0, U.jsxs)(`div`, {
        className: `loto-info-text`,
        children: [
          (0, U.jsx)(`i`, { children: t ?? qt[r.kind] }),
          (0, U.jsx)(`b`, { children: r.name }),
          (0, U.jsx)(`span`, { children: r.blurb }),
          n,
        ],
      }),
    ],
  });
}
var Yt = (e) => `Há miệng mắc quai: chưa xài bùa, chưa lật tẩy, còn ${e} lượt`;
function Xt({ session: e, picked: t, onCancel: n }) {
  let { charm: r, play: i } = t,
    a = B[r],
    o = e.view?.charmLockedTurns ?? 0,
    s = r === `tha-con-tep` ? (t.discard?.charm ?? null) : null,
    c = i
      ? a.use === `placed`
        ? { label: `Đặt úp`, run: () => e.placeDefence(r) }
        : s === null
          ? r === `cham-ma-chac` || r === `la-lanh` || a.use === `table`
            ? { label: `Dùng`, run: () => e.useCharm(r) }
            : null
          : { label: `Bỏ lá này`, run: () => e.useCharm(r, void 0, void 0, s) }
      : null,
    l = s
      ? `Bỏ ${B[s].name}?`
      : !i && o > 0 && t.from === `hand`
        ? Yt(o)
        : t.from === `defence`
          ? `Đang úp trước mặt, tự bật khi bị ném`
          : i
            ? a.use === `target`
              ? `Bấm vào một người để ném`
              : a.use === `placed`
                ? `Đặt úp trước mặt, tự bật khi bị ném`
                : a.use === `table`
                  ? `Cả bàn thấy bạn đánh, bạn cũng chịu`
                  : c
                    ? `Dùng ngay trong lượt này`
                    : r === `tha-con-tep`
                      ? `Bấm lá trên tay muốn bỏ`
                      : `Bấm một ô trên vé để dò lại`
            : `Chưa dùng được lúc này`;
  return (0, U.jsxs)(`div`, {
    className: `loto-info`,
    "data-kind": a.kind,
    "data-info": !i || void 0,
    role: `dialog`,
    "aria-label": a.name,
    children: [
      (0, U.jsx)(Jt, { charm: r, children: (0, U.jsx)(`u`, { children: l }) }),
      (0, U.jsxs)(`div`, {
        className: `loto-info-actions`,
        children: [
          c &&
            (0, U.jsx)(`button`, {
              type: `button`,
              className: `btn game-btn loto-btn--gold`,
              onClick: () => {
                (c.run(), n());
              },
              children: c.label,
            }),
          (0, U.jsx)(`button`, {
            type: `button`,
            className: `btn game-btn`,
            onClick: n,
            children: `Hủy`,
          }),
        ],
      }),
    ],
  });
}
function Zt({ declare: e, awaited: t, onPick: n, onClose: r }) {
  let { choices: i, picked: a } = e;
  return (0, U.jsxs)(`div`, {
    className: `loto-declare`,
    role: `dialog`,
    "aria-label": `Chọn số chờ`,
    children: [
      (0, U.jsxs)(`div`, {
        className: `loto-declare-head`,
        children: [
          (0, U.jsx)(`b`, { children: `Khai số đang chờ` }),
          (0, U.jsx)(`button`, { type: `button`, onClick: r, children: `Đóng` }),
        ],
      }),
      !i?.length &&
        (0, U.jsx)(`p`, {
          children:
            i === null
              ? `Vé đang bị che, hết lượt dò tự bốc một số.`
              : `Không còn số nào để hô, nồi lên không kèm số.`,
        }),
      i &&
        i.length > 0 &&
        (0, U.jsx)(`div`, {
          className: `loto-declare-numbers`,
          role: `group`,
          "aria-label": `Số trên vé chưa hô`,
          children: i.map((e) =>
            (0, U.jsx)(
              `button`,
              {
                type: `button`,
                "data-real": t.includes(e) || void 0,
                "data-picked": e === a || void 0,
                "aria-pressed": e === a,
                onClick: () => n(e),
                children: e,
              },
              e,
            ),
          ),
        }),
      i &&
        i.length > 0 &&
        (0, U.jsx)(`small`, { children: `Khai thật hay láo đều được. Không chọn thì máy bốc.` }),
    ],
  });
}
function Qt({ name: e, note: t, can: n, reward: r, onCall: i, onClose: a }) {
  return (0, U.jsxs)(`div`, {
    className: `loto-call-panel`,
    role: `dialog`,
    "aria-label": `Lật tẩy`,
    children: [
      (0, U.jsx)(`button`, {
        type: `button`,
        className: `btn loto-call-btn`,
        disabled: !n,
        onClick: i,
        children: t ?? `Lật tẩy nồi của ${e}`,
      }),
      (0, U.jsxs)(`p`, {
        children: [
          `Mỗi ván 1 lần, không tốn bùa.`,
          (0, U.jsx)(`br`, {}),
          `Nồi rỗng: `,
          r ? `bạn nhận 1 lá bùa` : `nồi bị hạ`,
          `.`,
          (0, U.jsx)(`br`, {}),
          `Nồi thật: bạn choáng hết bước dò kế.`,
        ],
      }),
      (0, U.jsx)(`button`, {
        type: `button`,
        className: `loto-call-close`,
        onClick: a,
        children: `Đóng`,
      }),
    ],
  });
}
function $t({ row: e, col: t, pending: n, hop: r }) {
  return (0, U.jsx)(`span`, {
    className: `loto-seed`,
    "data-pending": n || void 0,
    "data-hop": r !== null || void 0,
    style: {
      ...Gt(e * 7 + t * 3),
      ...(r === null ? {} : { animationDelay: `0ms, ${380 + r * 110}ms` }),
    },
    "aria-hidden": `true`,
  });
}
function en({
  color: e,
  cells: t,
  marks: n,
  blind: r = !1,
  pending: i,
  onCell: a,
  picking: o = !1,
  disabled: s = !1,
  small: c = !1,
  missed: l,
  careless: u = null,
  win: d,
  label: f,
}) {
  let p = Kt[e] ?? Kt.red,
    m = a ? _e(n) : [],
    h = t[0]?.length ?? 9,
    g = {
      "--loto-paper": p.paper,
      "--loto-blank": p.blank,
      "--loto-edge": p.edge,
      "--loto-frame": p.frame,
      "--loto-frame-light": p.frameLight,
      "--loto-frame-shade": p.frameShade,
      gridTemplateColumns: `repeat(${h}, 1fr)`,
    };
  return (0, U.jsx)(`div`, {
    className: `loto-ticket`,
    "data-playable": a ? !0 : void 0,
    "data-small": c || void 0,
    "data-blind": r || void 0,
    "data-columns": h,
    style: g,
    role: `group`,
    "aria-label": f,
    children: t.map((e, t) =>
      e.map((e, c) => {
        let f = `${t}:${c}`;
        if (e === null) return (0, U.jsx)(`span`, { className: `loto-cell loto-cell--blank` }, f);
        let p = n[t]?.[c] ?? !1,
          h = !p && (i?.has(f) ?? !1),
          g = p && d !== void 0 && (d === `all` || d === t),
          _ = g
            ? (d === `all` ? n.slice(0, t).flat().filter(Boolean).length : 0) +
              (n[t] ?? []).slice(0, c).filter(Boolean).length
            : 0,
          v = (0, U.jsxs)(U.Fragment, {
            children: [
              (0, U.jsx)(`span`, {
                className: `loto-num`,
                "data-missed": l?.includes(e) || void 0,
                "data-held": ((p || h) && !r) || void 0,
                children: r ? `` : e,
              }),
              (p || h) &&
                (0, U.jsx)($t, {
                  row: t,
                  col: c,
                  pending: h,
                  hop: p && m[t] ? (n[t] ?? []).slice(0, c).filter(Boolean).length : null,
                }),
              (p || h) &&
                !r &&
                (0, U.jsx)(`span`, {
                  className: `loto-num-held`,
                  "aria-hidden": `true`,
                  children: e,
                }),
            ],
          });
        return a
          ? (0, U.jsx)(
              `button`,
              {
                type: `button`,
                className: `loto-cell`,
                "data-marked": p || void 0,
                "data-fx": `cell-${f}`,
                "data-careless": u === f || void 0,
                "data-pick": (o && !p) || void 0,
                disabled: s,
                "data-sfx": `none`,
                "aria-label": r ? `Ô hàng ${t + 1} cột ${c + 1}` : `Số ${e}${p ? `, đã dò` : ``}`,
                "aria-pressed": p,
                onClick: () => a(t, c),
                children: v,
              },
              f,
            )
          : (0, U.jsxs)(
              `span`,
              {
                className: `loto-cell`,
                "data-marked": p || void 0,
                "data-win": g ? (d === `all` ? `all` : `row`) : void 0,
                style: g ? { "--turn": _ } : void 0,
                children: [v, g && d !== `all` && (0, U.jsx)(`em`, { children: e })],
              },
              f,
            );
      }),
    ),
  });
}
var tn = (e) => (e === `Bạn` ? `bạn` : e);
function nn({ end: e, entries: t, seats: n, onAgain: r, onHome: i }) {
  let a = C(),
    o = v(t).map((e) => (a ? { ...e, onSelect: () => a(e.id) } : e)),
    { winners: s, mine: c, summary: l } = e,
    [u] = s,
    d = c && !c.winner ? [...s, c] : s;
  return (0, U.jsxs)(`div`, {
    className: `lobby-panel loto-result`,
    role: `dialog`,
    "aria-label": `Kết quả trận đấu`,
    children: [
      (0, U.jsxs)(`div`, {
        className: `loto-result-head`,
        "aria-live": `polite`,
        children: [
          s
            .slice(0, 3)
            .map((e) =>
              (0, U.jsx)(
                D,
                {
                  className: `loto-result-avatar`,
                  seed: n.find((t) => t.seat === e.seat)?.avatar || e.seat,
                  fallback: e.name.charAt(0).toUpperCase(),
                },
                e.seat,
              ),
            ),
          (0, U.jsxs)(`p`, {
            children: [
              (0, U.jsx)(`strong`, {
                children:
                  s.length === 1 && u
                    ? Oe(e, u)
                    : s.length > 1
                      ? `${s.map((e) => e.name).join(`, `)}${e.kinh ? ` KINH!` : ` thắng`}`
                      : `Hết ván`,
              }),
              (0, U.jsx)(`span`, { children: je(e) }),
              (0, U.jsx)(_, {}),
            ],
          }),
          e.kinh && (0, U.jsx)(`img`, { src: W.pot.done, alt: `` }),
        ],
      }),
      (0, U.jsxs)(`div`, {
        className: `loto-result-scroll`,
        children: [
          (0, U.jsx)(`div`, {
            className: `loto-result-tickets`,
            children: d.map((t) =>
              (0, U.jsxs)(
                `div`,
                {
                  children: [
                    (0, U.jsx)(`h5`, {
                      children:
                        t === c
                          ? `Vé của bạn`
                          : e.kinh
                            ? `Vé KINH của ${tn(t.name)}`
                            : `Vé của ${tn(t.name)}`,
                    }),
                    (0, U.jsx)(en, {
                      color: t.color,
                      cells: t.cells,
                      marks: t.marks,
                      small: !0,
                      ...(t === c ? { missed: t.missed } : {}),
                      label: `Vé của ${t.name}`,
                    }),
                    t === c &&
                      !t.winner &&
                      (0, U.jsxs)(`p`, {
                        children: [
                          t.out ? `Bạn đã rời bàn.` : `Còn thiếu ${t.short} số.`,
                          t.missed.length > 0 && ` Viền vàng: số đã hô mà bạn lỡ.`,
                        ],
                      }),
                  ],
                },
                t.seat,
              ),
            ),
          }),
          (0, U.jsxs)(`div`, {
            className: `loto-result-table`,
            children: [
              (0, U.jsx)(`h5`, { children: `Cả bàn` }),
              (0, U.jsx)(x, { entries: o, label: `Kết quả`, density: `compact` }),
            ],
          }),
          l &&
            l.titles.length > 0 &&
            (0, U.jsx)(`ul`, {
              className: `loto-result-titles`,
              "aria-label": `Danh hiệu`,
              children: l.titles.map(({ title: e, seat: t, name: n }) =>
                (0, U.jsxs)(
                  `li`,
                  {
                    children: [(0, U.jsx)(`b`, { children: V[e] }), ` `, c?.seat === t ? `Bạn` : n],
                  },
                  e,
                ),
              ),
            }),
          (0, U.jsx)(y, {}),
        ],
      }),
      (0, U.jsxs)(`div`, {
        className: `lobby-actions loto-result-actions`,
        children: [
          (0, U.jsx)(`button`, {
            type: `button`,
            className: `btn`,
            onClick: i,
            children: `Về sảnh`,
          }),
          (0, U.jsx)(`button`, {
            type: `button`,
            className: `btn btn--light`,
            "data-cue": !0,
            onClick: r,
            children: `Chơi lại`,
          }),
        ],
      }),
    ],
  });
}
function rn({ rules: e, onChange: t, disabled: n }) {
  return (0, U.jsx)(f, {
    label: `Bùa`,
    hint: `Tắt bùa để chơi lô tô cổ điển: chỉ dò số, hô Chờ và Kinh.`,
    asLabel: !0,
    children: (0, U.jsx)(p, {
      checked: e.charms,
      disabled: n ?? !1,
      onChange: (n) => t({ ...e, charms: n }),
    }),
  });
}
function an({ session: e }) {
  let t = e.sessionId === e.ownerSessionId,
    n = e.matchStatus === `playing`;
  return (0, U.jsxs)(m, {
    children: [
      (0, U.jsx)(rn, {
        rules: e.settings,
        disabled: !t || n,
        onChange: (t) => e.send({ type: `UPDATE_SETTINGS`, settings: t }),
      }),
      (0, U.jsx)(h, { isHost: t, playing: n }),
    ],
  });
}
var on = { fill: !0 },
  sn = class extends ae.Scene {
    view = { kinhSeq: 0, dimmed: !1 };
    isReady = !1;
    dim;
    celebrated = 0;
    constructor() {
      super(`LoToScene`);
    }
    create() {
      ((this.dim = this.add.rectangle(0, 0, 1, 1, 658452, 1).setOrigin(0).setDepth(20).setAlpha(0)),
        (this.isReady = !0));
      let e = () => this.dim.setSize(this.scale.width, this.scale.height);
      (this.scale.on(`resize`, e),
        this.events.once(`shutdown`, () => this.scale.off(`resize`, e)),
        this.dim.setSize(this.scale.width, this.scale.height),
        (this.celebrated = this.view.kinhSeq));
    }
    setView(e) {
      if (((this.view = e), this.isReady)) {
        if (
          (this.tweens.add({ targets: this.dim, alpha: e.dimmed ? 0.55 : 0, duration: 250 }),
          e.kinhSeq > this.celebrated)
        ) {
          let { width: e, height: t } = this.scale;
          M(this, { width: e, height: t, unit: Math.max(0.6, Math.min(e, t) / 480) });
        }
        this.celebrated = e.kinhSeq;
      }
    }
  };
function cn(e, t) {
  let n = (0, H.useRef)(null),
    [r, i] = (0, H.useState)(!1),
    [a, o] = (0, H.useState)(!1);
  return (
    (0, H.useLayoutEffect)(() => {
      let t = n.current;
      if (!t) return;
      let r = () => {
        if (t.dataset.spread) return;
        let n = getComputedStyle(t),
          r = t.querySelector(`.loto-defence`)?.offsetWidth ?? 0;
        i(n.getPropertyValue(`--fan`).trim() === `1` && e > 1 && (t.clientWidth - r) / e < 42);
      };
      r();
      let a = typeof ResizeObserver > `u` ? null : new ResizeObserver(r);
      return (a?.observe(t), () => a?.disconnect());
    }, [e, a]),
    a && (t || !r) && o(!1),
    (0, H.useEffect)(() => {
      if (!a) return;
      let e = (e) => {
          n.current?.contains(e.target) || o(!1);
        },
        t = (e) => {
          e.key === `Escape` && o(!1);
        };
      return (
        document.addEventListener(`pointerdown`, e),
        document.addEventListener(`keydown`, t),
        () => {
          (document.removeEventListener(`pointerdown`, e),
            document.removeEventListener(`keydown`, t));
        }
      );
    }, [a]),
    { box: n, fan: r, spread: a && r && !t, setSpread: o }
  );
}
function ln({ session: e, canAct: t, picked: n, onPick: r, done: i, over: a }) {
  let { view: o, phase: s } = e,
    c = o?.defence ?? null,
    l = (e, t) => n?.from === e && n.index === t,
    u = n?.play && n.charm === `tha-con-tep` ? n : null,
    { box: d, fan: f, spread: p, setSpread: m } = cn(o?.hand.length ?? 0, !!a),
    h = (t, n, i) => {
      if (f && !p && t === `hand`) return m(!0);
      if ((m(!1), u && t === `hand` && !l(t, i)))
        return r({ ...u, discard: u.discard?.index === i ? void 0 : { charm: n, index: i } });
      r(l(t, i) ? null : { charm: n, from: t, index: i, play: t === `hand` && ye(e, o, n) });
    },
    g = t && s === `mark`;
  return (0, U.jsxs)(`div`, {
    className: `loto-side`,
    children: [
      (0, U.jsxs)(`div`, {
        ref: d,
        className: `loto-hand`,
        "data-fx": `hand`,
        "data-fan": (f && !p) || void 0,
        "data-spread": p || void 0,
        role: `group`,
        "aria-label": e.settings.charms ? `Bùa của bạn` : void 0,
        children: [
          (o?.hand ?? []).map((t, n) =>
            (0, U.jsx)(
              `button`,
              {
                type: `button`,
                className: `loto-charm`,
                "data-selected": l(`hand`, n) || void 0,
                "data-idle": (!u && !ye(e, o, t)) || void 0,
                "data-let-go":
                  u && !l(`hand`, n) ? (u.discard?.index === n ? `picked` : `open`) : void 0,
                "aria-pressed": l(`hand`, n),
                style: f ? { "--turn": n - ((o?.hand.length ?? 0) - 1) / 2 } : void 0,
                onClick: () => h(`hand`, t, n),
                title: `${B[t].name}: ${B[t].blurb}`,
                "aria-label": B[t].name,
                children: (0, U.jsx)(`img`, { src: Ht(t), alt: `` }),
              },
              `${t}:${n}`,
            ),
          ),
          c
            ? (0, U.jsx)(`button`, {
                type: `button`,
                className: `loto-defence`,
                "data-filled": !0,
                "data-selected": l(`defence`, 0) || void 0,
                "aria-pressed": l(`defence`, 0),
                onClick: () => h(`defence`, c, 0),
                title: `Đang úp: ${B[c].name}`,
                children: (0, U.jsx)(`img`, { src: W.charmBack, alt: `Đang úp ${B[c].name}` }),
              })
            : e.settings.charms &&
              (0, U.jsx)(`span`, {
                className: `loto-defence`,
                title: `Ô đặt bùa phòng thủ`,
                children: (0, U.jsx)(`span`, { children: `Ô úp` }),
              }),
          (o?.charmLockedTurns ?? 0) > 0 &&
            (0, U.jsxs)(`span`, {
              className: `loto-hand-locked`,
              role: `status`,
              children: [`Mắc quai, còn `, o.charmLockedTurns, ` lượt`],
            }),
          p &&
            (0, U.jsx)(`button`, {
              type: `button`,
              className: `loto-hand-close`,
              onClick: () => m(!1),
              "aria-label": `Đóng tay bài`,
              children: `×`,
            }),
          a,
        ],
      }),
      (0, U.jsxs)(`button`, {
        type: `button`,
        className: `btn game-btn loto-done`,
        "data-done": i.mine || void 0,
        disabled: !g || i.mine,
        onClick: e.markDone,
        children: [
          `DÒ XONG `,
          s === `mark` && (0, U.jsxs)(`small`, { children: [i.count, `/`, i.of] }),
        ],
      }),
    ],
  });
}
var un = (e) =>
  e?.getAnimations?.().forEach((e) => {
    e.startTime = 0;
  });
function dn({ state: e, small: t = !1, wobble: n = !1, className: r = ``, name: i }) {
  let a = t ? W.potSmall : W.pot,
    o = e === `boil` ? `đang Chờ` : e === `done` ? `KINH đúng` : `Chờ giả`;
  return (0, U.jsxs)(`span`, {
    className: `loto-pot ${r}`,
    "data-small": t || void 0,
    "data-pot": e,
    "data-wobble": n || void 0,
    "data-fx": i,
    children: [
      (0, U.jsx)(`img`, { src: e === `boil` ? a.boil[0] : a[e], alt: o }),
      e === `boil` &&
        (0, U.jsx)(`img`, { ref: un, className: `loto-pot-next`, src: a.boil[1], alt: `` }),
    ],
  });
}
function fn({ number: e, className: t }) {
  return e > 0
    ? (0, U.jsx)(`b`, {
        className: `loto-slip ${t}`,
        style: { backgroundImage: `url(${W.paperTag})` },
        children: e,
      })
    : null;
}
function pn({ beads: e }) {
  return (0, U.jsxs)(`span`, {
    className: `loto-beads`,
    "data-fx": `beads`,
    title: `Dò một số đầu tiên trong bàn (bàn từ 6 người: hai người đầu) được 1 lộc, đủ 3 lộc đổi 1 lá bùa`,
    "aria-label": `${e} lộc`,
    children: [
      Array.from({ length: 3 }, (t, n) =>
        (0, U.jsx)(`img`, { src: n < e ? W.loc : W.locEmpty, alt: `` }, n),
      ),
      (0, U.jsx)(`span`, { children: `lộc` }),
    ],
  });
}
function mn({ shown: e, number: t, pot: n, view: r, onPick: i }) {
  let { flag: a, declare: o, flagBeads: s } = r,
    c = a !== `none` || o !== null,
    l = e ? t : (o?.picked ?? 0),
    u = e || c,
    d = n?.pot ?? (c ? `boil` : null),
    f = e && c ? `Đang canh nồi` : c ? `lên cuối lượt` : e ? `hạ cuối lượt` : `Bếp chưa đỏ lửa`;
  return (0, U.jsxs)(`div`, {
    className: `loto-flag-slot`,
    "data-fx": `my-slot`,
    "data-on": e || void 0,
    "data-soon": (c && !e) || void 0,
    children: [
      d &&
        (0, U.jsx)(
          dn,
          {
            className: d === `boil` ? `loto-pot--in` : ``,
            state: d,
            wobble: n?.wobble,
            name: `my-pot`,
          },
          `${e}:${d}`,
        ),
      u && (0, U.jsx)(fn, { number: l, className: `loto-flag-number` }),
      s > 0 &&
        (0, U.jsxs)(`i`, {
          className: `loto-flag-beads`,
          title: `Đã nuôi ${s}/3 lộc, nhận khi nồi hạ`,
          children: [`+`, s],
        }),
      (0, U.jsx)(`span`, { children: f }),
      o &&
        (0, U.jsx)(`button`, {
          type: `button`,
          className: `loto-flag-pick`,
          onClick: i,
          children: o.picked ? `Đổi số` : `Chọn số`,
        }),
    ],
  });
}
var G = E,
  hn = (e) => new Promise((t) => setTimeout(t, e)),
  gn = (e) => typeof e.animate == `function`,
  K = (e) => parseFloat(getComputedStyle(e).fontSize) || 10;
function q(e, t) {
  return e.parentElement?.querySelector(`[data-fx="${t}"]`) ?? null;
}
function _n(e, t) {
  let n = t.getBoundingClientRect(),
    r = e.getBoundingClientRect();
  return { x: n.left - r.left + n.width / 2, y: n.top - r.top + n.height / 2 };
}
function J(e, t) {
  let n = q(e, t);
  return n ? _n(e, n) : null;
}
function Y(e, t, n, r = {}, i = ``) {
  let a = document.createElement(`span`);
  return (
    (a.className = t),
    (a.textContent = i),
    Object.assign(a.style, r, { left: `${n.x}px`, top: `${n.y}px` }),
    e.appendChild(a),
    a
  );
}
async function X(
  e,
  t,
  n,
  r,
  { ms: i, arc: a = 0, spin: o = 0, from: s = 1, to: c = 1, fade: l = !1 },
) {
  if (((t.style.left = `${r.x}px`), (t.style.top = `${r.y}px`), G() || !gn(t))) return;
  let u = a * K(e),
    d = Array.from({ length: 13 }, (e, t) => {
      let i = t / 12;
      return {
        transform: `translate(-50%, -50%) translate(${(n.x - r.x) * (1 - i)}px, ${(n.y - r.y) * (1 - i) - 4 * u * i * (1 - i)}px) rotate(${o * i}deg) scale(${s + (c - s) * i})`,
        ...(l ? { opacity: i < 0.5 ? 1 : 2 - 2 * i } : {}),
      };
    });
  await t
    .animate(d, { duration: i, easing: `ease-in-out`, fill: `forwards` })
    .finished.catch(() => void 0);
}
function vn(e, t = 260) {
  !G() && gn(e) && e.animate({ scale: [0, 1.25, 1] }, { duration: t, easing: `ease-out` });
}
function Z(e, t = 300) {
  e && !G() && gn(e) && e.animate({ scale: [1, 1.15, 1] }, { duration: t });
}
function yn(e) {
  e &&
    !G() &&
    gn(e) &&
    e.animate({ rotate: [`0deg`, `-5deg`, `5deg`, `-4deg`, `4deg`, `0deg`] }, { duration: 420 });
}
function Q(e, t, n, r = `gold`, i = 1700) {
  let a = e.getBoundingClientRect(),
    o = K(e),
    s = Math.min(a.width / 2, n.length * o * 0.55 + o),
    c = Y(
      e,
      `loto-say-fx`,
      { x: Math.min(a.width - s, Math.max(s, t.x)), y: Math.max(o * 1.5, t.y) },
      {},
      n,
    );
  ((c.dataset.tone = r),
    !G() &&
      gn(c) &&
      c.animate(
        [
          { opacity: 0, translate: `0 60%` },
          { opacity: 1, translate: `0 0`, offset: 0.12 },
          { opacity: 1, translate: `0 -40%`, offset: 0.8 },
          { opacity: 0, translate: `0 -90%` },
        ],
        { duration: i, fill: `forwards` },
      ),
    setTimeout(() => c.remove(), i));
}
function bn(e, t, n = [`#dc302e`, `#ffd166`], r = 10, i = 7) {
  if (G()) return;
  let a = K(e);
  for (let o = 0; o < r; o++) {
    let s = (o / r) * Math.PI * 2,
      c = Y(e, `loto-bit`, t, { background: n[o % n.length] });
    (gn(c) &&
      c.animate(
        [
          { translate: `0 0`, opacity: 1 },
          { translate: `${Math.cos(s) * i * a}px ${Math.sin(s) * i * a}px`, opacity: 0 },
        ],
        { duration: 600, easing: `ease-out`, fill: `forwards` },
      ),
      setTimeout(() => c.remove(), 600));
  }
}
var $ = (e) => (e.me ? `me` : `seat-${e.seat}`),
  xn = (e, t) => J(e, t.me ? `my-pot` : `pot-${t.seat}`);
function Sn(e, t, n) {
  let r = J(e, $(t));
  r &&
    (bn(e, xn(e, t) ?? r, [`#8a8f9c`, `#fdf1d6`], 10, 6),
    yn(q(e, $(t))),
    n && Q(e, { x: r.x, y: r.y + (t.me ? -6 : 5.5) * K(e) }, n, `bad`, 2600));
}
function Cn(e, t) {
  let n = J(e, $(t));
  n &&
    (bn(e, xn(e, t) ?? n, [`#fdf1d6`, `#7bc67e`], 10, 6),
    Z(q(e, t.me ? `my-pot` : `pot-${t.seat}`), 400),
    Q(e, { x: n.x, y: n.y + (t.me ? -6 : 5.5) * K(e) }, `Nồi có bánh thật!`, `good`, 2600));
}
async function wn(e, t, n, r) {
  let i = _n(e, t),
    a = (n.me ? J(e, `hand`) : null) ?? J(e, $(n));
  if (r && a) {
    (await X(e, t, i, a, { ms: 450, from: 0.7, to: 0.3 }), t.remove(), n.me || Z(q(e, $(n))));
    return;
  }
  (t.remove(),
    bn(e, i, [`#fdf1d6`, `#c8201e`, `#8a8f9c`], 14, 8),
    Q(e, { x: i.x, y: i.y - 4 * K(e) }, `Tay đầy: lá bùa tan`, `bad`, 1700));
}
async function Tn(e, t) {
  let n = J(e, `bag`),
    r = J(e, `hand`);
  if (!n || !r || G()) return;
  let i = Y(e, `loto-fly-card`, n, { backgroundImage: `url(${W.charmBack})` });
  (vn(i), await X(e, i, n, r, { ms: t, arc: 10, spin: 360 }), i.remove());
}
async function En(e, t, n, r, i, a, o) {
  let s = (t.me ? J(e, `hand`) : null) ?? J(e, $(t)),
    c = J(e, $(n)),
    l = (n.me ? J(e, `my-slot`) : xn(e, n)) ?? c,
    u = B[r].name;
  if (!s || !c || !l) return;
  let d = K(e),
    f = (e) => ({ backgroundImage: `url(${Ht(e)})` }),
    p = (t, n, r) => {
      (bn(e, n),
        yn(q(e, $(t))),
        Q(e, { x: n.x, y: n.y + (t.me ? -6 * d : 5.5 * d) }, r, `bad`, 2e3));
    },
    m = Y(e, `loto-fly-card`, s, f(r));
  if (
    (G() || (t.me || Z(q(e, $(t))), vn(m), await hn(300)),
    await X(e, m, s, l, { ms: 550, arc: 10, spin: 720, to: 0.7 }),
    (m.style.visibility = `hidden`),
    await a,
    (m.style.visibility = ``),
    i === `hit`)
  )
    return (m.remove(), p(n, c, `${u}!`));
  if (i === `trapped`) {
    (Sn(e, n, `Nồi rỗng! Chờ giả`),
      await X(
        e,
        m,
        l,
        { x: l.x + (l.x > c.x ? -1 : 1) * 7 * d, y: l.y },
        { ms: 150, from: 0.7, to: 0.7 },
      ),
      G() || (await hn(1150)),
      await wn(e, m, n, o()));
    let r = J(e, $(t));
    r &&
      Q(
        e,
        { x: r.x, y: r.y + (t.me ? -6 : 5.5) * d },
        `${t.me ? `Bạn` : t.name} sập bẫy: mất lá bùa`,
        `bad`,
        2600,
      );
    return;
  }
  let h = Y(
    e,
    `loto-fly-card loto-fly-card--big`,
    l,
    f(i === `blocked` ? `ao-toi` : `gay-ong-dap-lung-ong`),
  );
  (vn(h),
    bn(e, l, i === `blocked` ? [`#7bc67e`, `#fdf1d6`] : [`#ffd166`, `#fdf1d6`], 9, 6),
    i === `reflected`
      ? (await X(e, m, l, s, { ms: 600, arc: 8, spin: -720, from: 0.7, to: 0.7 }),
        m.remove(),
        p(t, s, `${t.me ? `Bạn` : t.name} bị dội bùa!`))
      : (Q(
          e,
          { x: c.x, y: c.y + (n.me ? -8.4 * d : 8.4 * d) },
          i === `blocked` ? `Áo tơi đỡ được!` : `Gậy ông chặn được!`,
          `good`,
          1800,
        ),
        await X(
          e,
          m,
          l,
          { x: l.x + (l.x > e.clientWidth / 2 ? -16 : 16) * d, y: l.y + 14 * d },
          { ms: 700, arc: 10, spin: -400, from: 0.7, to: 0.6, fade: !0 },
        ),
        m.remove()),
    await hn(700),
    h.remove());
}
function Dn(e, t, n, r = `bad`) {
  let i = J(e, $(t));
  i && (bn(e, i), yn(q(e, $(t))), Q(e, { x: i.x, y: i.y + (t.me ? -6 : 5.5) * K(e) }, n, r, 2e3));
}
function On(e, t) {
  let n = J(e, `seat-${t}`);
  if (!n || G()) return;
  let r = Y(e, `loto-fly-seed`, n, Gt(Number(t)));
  (gn(r) &&
    r.animate(
      [
        { translate: `0 -220%`, opacity: 0 },
        { translate: `0 -40%`, opacity: 1 },
        { translate: `0 -110%`, opacity: 1 },
        { translate: `0 -40%`, opacity: 0 },
      ],
      { duration: 700, fill: `forwards` },
    ),
    setTimeout(() => r.remove(), 700),
    Z(q(e, `seat-${t}`), 250));
}
async function kn(e, t, n, r) {
  let i = J(e, $(n));
  if (!i || G()) return;
  let a = Y(e, `loto-fly-ticket`, t, { backgroundImage: `url(${Ut(r)})` });
  (await X(e, a, t, i, { ms: n.me ? 500 : 420, arc: n.me ? 4 : 5, to: n.me ? 2.2 : 0.3 }),
    a.remove(),
    n.me || Z(q(e, $(n))));
}
async function An(e, t) {
  let n = J(e, `beads`);
  if (!n) return;
  let r = t ?? J(e, `me`) ?? n;
  if ((Q(e, { x: r.x, y: r.y - 4 * K(e) }, `+1 lộc`, `gold`, 1300), G())) return;
  let i = Y(e, `loto-fly-bead`, r, { backgroundImage: `url(${W.loc})` });
  (await X(e, i, r, n, { ms: 600, arc: 8 }), i.remove(), Z(q(e, `beads`)));
}
async function jn(e, t, n) {
  let r = J(e, `bag`);
  if (
    !r ||
    (n !== null && Q(e, { x: r.x, y: r.y - 6 * K(e) }, `bỏ lại số ${n}`, `gold`, 1300), G())
  )
    return;
  let i = Y(
    e,
    n === null ? `loto-fly-token loto-token--down` : `loto-fly-token`,
    t,
    n === null ? {} : Wt(n),
  );
  (await X(e, i, t, r, { ms: 450, arc: 9, spin: -360, to: 0.4 }), i.remove(), Z(q(e, `bag`)));
}
var Mn = 600,
  Nn = [800, 660, 540],
  Pn = 2600,
  Fn = 4e3,
  In = 190,
  Ln = 150,
  Rn = ({ x: e, y: t, r: n = 0, sx: r = 1, sy: i = 1 }) =>
    `translate(${e.toFixed(1)}px, ${t.toFixed(1)}px) rotate(${n.toFixed(1)}deg) scale(${r}, ${i})`;
function zn(e, t) {
  let n = Array.from({ length: e }, (e, t) => t);
  for (let r = e - 1; r > 0; r--) {
    let e = Math.floor(t() * (r + 1));
    [n[r], n[e]] = [n[e], n[r]];
  }
  return n;
}
function Bn(e, t, n = Math.random) {
  let r = e.toPile.length,
    i = t / Fn,
    { width: a, height: o } = e,
    s = Array.from({ length: r }, () => []),
    c = [],
    l = [],
    u = (t, n = {}) => {
      let r = e.toPile[t];
      return { r: ((t % 3) - 1) * 2.5, ...n, x: n.x ?? r.x, y: r.y - t * 0.8 + (n.y ?? 0) };
    },
    d = (e, t, n, r = {}) => s[e].push({ at: t, pose: n, ...r });
  for (let t = 0; t < r; t++) {
    let a = 170 + (t / Math.max(1, r)) * 300,
      o = u(t, { y: -e.drop, r: (n() - 0.5) * 30 });
    (d(t, 0, o, { opacity: 0 }),
      d(t, a - 160, o, { opacity: 0, easing: `cubic-bezier(.55,0,1,.45)` }),
      d(t, a - 110, { ...o, y: o.y * 0.6 }, { opacity: 1, easing: `cubic-bezier(.55,0,1,.45)` }),
      d(t, a, u(t, { sx: 1.12, sy: 0.78 }), { easing: `ease-out` }),
      d(t, a + 70, u(t, { sx: 0.96, sy: 1.06 }), { easing: `ease-in-out` }),
      d(t, Math.min(a + 130, Mn), u(t)),
      c.push(a * i));
  }
  let f = Mn;
  Nn.forEach((t, i) => {
    let s = zn(r, n),
      c = new Map(s.map((e, t) => [e, t])),
      l = new Map();
    for (let e = 0; e < Math.min(Math.floor(r / 2), i + 2); e++)
      (l.set(s[e * 2], 1), l.set(s[e * 2 + 1], -1));
    for (let n = 0; n < r; n++) {
      let i = c.get(n),
        s = i % 2 ? 1 : -1,
        p = e.toPile[n].x,
        m = u(n, { x: p + s * a * 0.62, y: (i % 4) * -1.5, r: s * 7 });
      d(n, f + t * 0.22, m, { easing: `ease-in-out` });
      let h = f + t * 0.3 + (i / Math.max(1, r)) * t * 0.18;
      (d(n, h, m, { easing: `ease-in` }), d(n, h + t * 0.06, u(n), { easing: `ease-out` }));
      let g = l.get(n);
      if (g) {
        let e = a * 0.55 * g;
        (d(n, f + t * 0.62, u(n, { x: p - e, r: -g * 8 }), { easing: `ease-out` }),
          d(n, f + t * 0.75, u(n, { x: p, y: -o * 1.1 * g, r: g * 14, sx: 1.05, sy: 1.05 }), {
            easing: `ease-in-out`,
          }),
          d(n, f + t * 0.88, u(n, { x: p + e, r: g * 8 }), { easing: `ease-in` }));
      }
      d(n, f + t, u(n), { easing: `ease-in-out` });
    }
    f += t;
  });
  let p = zn(r, n),
    m = r > 1 ? 810 / (r - 1) : 0;
  p.forEach((e, t) => {
    let n = Pn + t * m,
      r = n + In,
      a = u(e);
    (d(e, n, a, { easing: `ease-out` }),
      d(
        e,
        n + In * 0.5,
        { x: a.x * 0.45, y: a.y * 0.45 - o * 1.3, r: ((t % 2) - 0.5) * 24, sx: 1.08, sy: 1.08 },
        { easing: `ease-in` },
      ),
      d(e, r, { x: 0, y: 0, sx: 1.12, sy: 0.82 }, { easing: `ease-out` }),
      d(e, r + Ln * 0.5, { x: 0, y: -o * 0.12, sx: 0.97, sy: 1.04 }, { easing: `ease-in` }),
      d(e, r + Ln, { x: 0, y: 0 }),
      l.push({ index: e, at: r * i }));
  });
  for (let e = 0; e < r; e++)
    (d(e, 3750, { x: 0, y: 0 }),
      d(e, 3812.5, { x: 0, y: 0, r: -2.5 }, { easing: `ease-in-out` }),
      d(e, 3875, { x: 0, y: 0, r: 1.8 }, { easing: `ease-in-out` }),
      d(e, 3937.5, { x: 0, y: 0, r: -0.8 }, { easing: `ease-in-out` }),
      d(e, Fn, { x: 0, y: 0 }));
  return {
    frames: s.map((e) =>
      e
        .map((e, t) => ({ ...e, order: t }))
        .sort((e, t) => e.at - t.at || e.order - t.order)
        .map(({ at: e, pose: t, opacity: n, easing: r }) => ({
          offset: Math.min(1, Math.max(0, e / Fn)),
          transform: Rn(t),
          ...(n === void 0 ? {} : { opacity: n }),
          ...(r ? { easing: r } : {}),
        })),
    ),
    piled: c,
    dealt: l,
  };
}
var Vn = {
    MATCH_NOT_PLAYING: `Chưa phải lúc này.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật giữa các ván.`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng được đổi luật.`,
    WRONG_PHASE: `Chưa phải lúc này.`,
    OUT: `Bạn không còn trong ván.`,
    TOO_EARLY: `Chưa hết đếm ngược!`,
    TAKEN: `Có người nhanh tay hơn. Hãy chọn vé khác!`,
    HAS_TICKET: `Bạn đã có vé.`,
    NOT_CALLER: `Bạn không cầm cái lượt này.`,
    NO_TICKET: `Bạn chưa có vé.`,
    STUNNED: `Bạn đang bị choáng!`,
    REAL_CHO: `Nồi Chờ thật tự bắc, tự hạ.`,
    TOO_FEW_MARKS: `Cần dò ít nhất 4 ô mới giữ nồi bằng nồi rỗng được.`,
    KINH_LOCKED: `Nút KINH đang bị khóa.`,
    FAKE_CHO_USED: `Bạn đã bắc nồi rỗng một lần rồi.`,
    MATCH_DECIDED: `Đã có người KINH, không dùng bùa được nữa.`,
    CHARMS_OFF: `Phòng này tắt bùa.`,
    NO_CHARM: `Bạn không có lá này.`,
    NO_FLAG_COMING: `Chưa tới lúc chọn số Chờ.`,
    INVALID_NUMBER: `Chọn một số trên vé mà bạn chưa nghe hô.`,
    NO_FLAG: `Nồi này đã hạ rồi.`,
    FLAG_CALLED: `Có người vừa lật tẩy nồi này.`,
    CALL_USED: `Bạn đã lật tẩy một lần rồi.`,
    TABLE_CHARM_PLAYED: `Lượt này cả bàn đã có một lá bùa cả bàn.`,
    EFFECT_ON: `Lá này đang có hiệu lực rồi.`,
    CHARM_LOCKED: `Há miệng mắc quai: chưa xài bùa, chưa lật tẩy được.`,
    NO_DISCARD: `Chọn một lá khác trên tay để bỏ.`,
    PEACE: `Dĩ hoà vi quý: chưa ném được bùa tấn công.`,
    CHARM_USED_THIS_TURN: `Mỗi lượt chỉ dùng 1 lá bùa.`,
    TARGET_OUT: `Người này đã rời bàn.`,
    INVALID_TARGET: `Chọn người khác.`,
    CALLING: `Hô xong cả hai số mới được dò.`,
    BOTS_OFF: `Phòng này không có máy.`,
    TABLE_FULL: `Bàn đã kín chỗ.`,
    NO_BOT: `Không còn máy nào để bớt.`,
    DEFENCE_FULL: `Ô úp đã có lá.`,
    NOT_PLACEABLE: `Lá này không đặt úp được.`,
    INVALID_CELL: `Chọn một ô trên vé.`,
  },
  Hn = (e, t) => {
    try {
      return e ? JSON.parse(e) : t;
    } catch {
      return t;
    }
  };
function Un() {
  let n = S({ gameId: `lo-to`, rejectionText: Vn }),
    { room: r, state: a, send: o } = n,
    [s, c] = (0, H.useState)(null),
    [l, u] = (0, H.useState)(null);
  (0, H.useEffect)(() => {
    if (!r) return;
    let e = r.onMessage(d, (e) => {
        c((t) =>
          t &&
          t.roomId === r.roomId &&
          (t.game > e.game || (t.game === e.game && t.revision > e.revision))
            ? t
            : { ...e, roomId: r.roomId },
        );
      }),
      n = r.onMessage(i, (e) => u({ ...e, roomId: r.roomId })),
      a = () => r.send(t, { type: `REQUEST_PRIVATE` });
    return (
      r.onReconnect(a),
      a(),
      () => {
        (e(), n(), r.onReconnect.remove(a));
      }
    );
  }, [r]);
  let f = a?.game ?? 0,
    p = a?.turn ?? 0,
    m = a?.phase ?? `shuffle`,
    h = n.matchStatus === `playing`,
    g = s && s.roomId === r?.roomId && s.game === f ? s : null,
    _ = l && l.roomId === r?.roomId && l.game === f && l.turn === p ? l : null,
    v = n.localPlayer?.seat ?? null,
    y = !!(n.localPlayer ? a?.players?.[n.localPlayer.sessionId] : void 0)?.out,
    ee = a?.caller ?? ``,
    b = h && v !== null && ee === v && !y,
    x = (0, H.useMemo)(() => Hn(a?.grabGrid, []), [a?.grabGrid]),
    te = (0, H.useMemo)(() => Hn(a?.stepEvents, []), [a?.stepEvents]),
    C = (0, H.useMemo)(() => Hn(a?.effects, []), [a?.effects]),
    w = (0, H.useMemo)(() => Hn(a?.recentCharms, []), [a?.recentCharms]),
    ne = (0, H.useMemo)(() => Hn(a?.endReveal, []), [a?.endReveal]),
    T = (0, H.useMemo)(() => Hn(a?.endSummary, null), [a?.endSummary]),
    E = (0, H.useMemo)(() => ({ charms: a?.charms ?? e.charms }), [a?.charms]),
    D = (0, H.useCallback)((e) => o(e), [o]),
    O = (0, H.useCallback)((e) => D({ type: `GRAB`, index: e }), [D]),
    re = (0, H.useCallback)(() => D({ type: `HOLD_START` }), [D]),
    ie = (0, H.useCallback)(() => D({ type: `HOLD_END` }), [D]),
    k = (0, H.useCallback)((e) => D({ type: `RETURN_TOKEN`, number: e }), [D]),
    ae = (0, H.useCallback)((e, t) => D({ type: `MARK`, row: e, col: t }), [D]),
    oe = (0, H.useCallback)(() => D({ type: `BLUFF_CHO` }), [D]),
    se = (0, H.useCallback)(() => D({ type: `LOWER_BLUFF` }), [D]),
    ce = (0, H.useCallback)((e) => D({ type: `DECLARE_CHO`, number: e }), [D]),
    A = (0, H.useCallback)((e) => D({ type: `CALL_BLUFF`, target: e }), [D]),
    j = (0, H.useCallback)(() => D({ type: `KINH` }), [D]),
    M = (0, H.useCallback)(
      (e, t, n, r) =>
        D({
          type: `USE_CHARM`,
          charm: e,
          ...(t ? { target: t } : {}),
          ...(n ? { cell: n } : {}),
          ...(r ? { discard: r } : {}),
        }),
      [D],
    ),
    N = (0, H.useCallback)((e) => D({ type: `PLACE_DEFENCE`, charm: e }), [D]),
    P = (0, H.useMemo)(() => Array.from(a?.bots ?? []), [a?.bots, a?.bots?.length]),
    F = (0, H.useCallback)(() => D({ type: `ADD_BOT` }), [D]),
    I = (0, H.useCallback)((e) => D({ type: `REMOVE_BOT`, index: e }), [D]),
    L = (0, H.useCallback)(() => D({ type: `MARK_DONE` }), [D]),
    R = a?.secondsLeft ?? -1;
  return {
    ...n,
    game: f,
    turn: p,
    phase: m,
    mySeat: v,
    out: y,
    caller: ee,
    isCaller: b,
    settings: E,
    numberSet: a?.numberSet ?? 60,
    decided: a?.decided ?? !1,
    bagCount: a?.bagCount ?? 0,
    bagShaking: a?.bagShaking ?? !1,
    grabOpen: a?.grabOpen ?? !1,
    grabGrid: x,
    steps: te,
    effects: C,
    recentCharms: w,
    reveal: ne,
    summary: T,
    stepSeq: a?.stepSeq ?? 0,
    phaseSeq: a?.phaseSeq ?? 0,
    endReason: a?.endReason ?? ``,
    secondsLeft: R >= 0 ? R : null,
    view: g,
    call: _,
    grab: O,
    holdStart: re,
    holdEnd: ie,
    returnToken: k,
    mark: ae,
    bluffCho: oe,
    lowerBluff: se,
    declareCho: ce,
    callBluff: A,
    kinh: j,
    useCharm: M,
    placeDefence: N,
    markDone: L,
    bots: P,
    addBot: F,
    removeBot: I,
  };
}
function Wn(e, t) {
  let n = (0, H.useRef)(t);
  (0, H.useEffect)(() => {
    n.current = t;
  }, [t]);
  let r = (0, H.useRef)(null),
    { steps: i } = e,
    a = e.state ? e.stepSeq : null;
  (0, H.useEffect)(() => {
    let e = r.current;
    if (((r.current = a), e !== null && a !== null))
      for (let t of i) t.seq > e && n.current(t.events, t.seq);
  }, [a, i]);
}
var Gn = 850,
  Kn = 250,
  qn = 2e3,
  Jn = 2500,
  Yn = 1200,
  Xn = 3,
  Zn = 200,
  Qn = class {
    queue = [];
    pending = [];
    aimedAt = [];
    shown = null;
    timer = 0;
    gone = !1;
    waiting = new Set();
    coming = new Set();
    round = 0;
    epoch = 0;
    ended = ``;
    waits = new Map();
    listeners = new Set();
    subscribe = (e) => (
      this.listeners.add(e),
      () => {
        this.listeners.delete(e);
      }
    );
    current = () => this.shown;
    aimed = () => this.aimedAt;
    wait(e) {
      let t = this.waits.get(e);
      if (!t) {
        let n = () => {};
        ((t = {
          promise: new Promise((e) => {
            n = e;
          }),
          resolve: n,
          done: !1,
        }),
          this.waits.set(e, t));
      }
      return t;
    }
    settle(e) {
      let t = this.wait(e);
      (this.coming.delete(e),
        t.done || this.later(() => this.setPending(this.pending.filter((t) => t.id !== e)), 220),
        (t.done = !0),
        t.resolve());
    }
    after(e) {
      return this.ended && e.startsWith(this.ended) ? Promise.resolve() : this.wait(e).promise;
    }
    async settled() {
      await Promise.all([...this.coming].map((e) => this.wait(e).promise));
    }
    add(e, t = 0) {
      (this.wait(e.id), this.coming.add(e.id));
      let { round: n, epoch: r } = this;
      (this.setPending([...this.pending, e]),
        this.later(() => {
          r === this.epoch &&
            (n !== this.round && this.settle(e.id), this.queue.push(e), this.shown || this.next());
        }, t));
    }
    next() {
      let e = this.queue.shift() ?? null;
      if (((this.shown = e && { plate: e, leaving: !1 }), this.emit(), !e)) return;
      let t = this.queue.length + 1 > Xn ? Yn : e.on ? qn : Jn;
      this.timer = window.setTimeout(() => {
        ((this.shown = { plate: e, leaving: !0 }),
          this.emit(),
          this.settle(e.id),
          (this.timer = window.setTimeout(() => this.next(), 220)));
      }, Kn + t);
    }
    turnOver() {
      (this.round++, this.shown && this.settle(this.shown.plate.id));
      for (let e of this.queue) this.settle(e.id);
      this.queue = this.queue.slice(-2);
    }
    begin() {
      ((this.ended = ``), (this.gone = !1));
    }
    later(e, t) {
      if (this.gone) return;
      let n = window.setTimeout(() => {
        (this.waiting.delete(n), e());
      }, t);
      this.waiting.add(n);
    }
    dispose() {
      ((this.gone = !0),
        window.clearTimeout(this.timer),
        this.waiting.forEach((e) => window.clearTimeout(e)),
        this.waiting.clear());
    }
    clear(e) {
      ((this.ended = $n(e, ``)),
        window.clearTimeout(this.timer),
        (this.queue = []),
        (this.shown = null),
        this.epoch++,
        this.setPending([]));
      for (let e of this.waits.keys()) this.settle(e);
      (this.waits.clear(), this.emit());
    }
    setPending(e) {
      ((this.pending = e),
        (this.aimedAt = e.flatMap(({ charm: e, by: t, on: n }) =>
          e === `chay-nha` ? [`*`] : t && n && B[e].use === `target` ? [n] : [],
        )),
        this.emit());
    }
    emit() {
      this.listeners.forEach((e) => e());
    }
  },
  $n = (e, t) => `${e}:${t}`;
function er(e, t, n) {
  let r = null;
  return () => (r ??= e.after($n(t, n)));
}
function tr(e) {
  let [t] = (0, H.useState)(() => new Qn()),
    { game: n } = e;
  return (
    Wn(e, (e, r) => {
      if (e.some((e) => e.kind === `over`)) return t.clear(n);
      e.some((e) => e.kind === `turn`) && t.turnOver();
      let i = l(e);
      i && t.add({ ...i, id: $n(n, r) }, e.some((e) => e.kind === `throw`) ? Gn : 0);
    }),
    (0, H.useEffect)(() => (t.begin(), () => t.clear(n)), [n, t]),
    (0, H.useEffect)(() => () => t.dispose(), [t]),
    t
  );
}
function nr(e, t, n, r) {
  if (!t.charm) return r();
  let i = t.plate ? t.charm : null;
  if (i && n) {
    let a = `notice:${t.id}`;
    (e.add({ id: a, charm: i, by: ``, on: n }), e.after(a).then(r));
    return;
  }
  e.later(() => void e.settled().then(r), Zn);
}
var rr = 2600,
  ir = [`ticketColor`, `markedCount`, `charmCount`, `cho`, `choNumber`, `stunned`, `done`];
function ar(e, t) {
  let n = Object.keys(t),
    r = Object.keys(e);
  return (
    n.length === r.length && n.every((n, i) => n === r[i] && ir.every((r) => e[n][r] === t[n][r]))
  );
}
function or(e) {
  let t = { ...e };
  return (delete t.done, t);
}
function sr(e, t, n, r) {
  let i = {},
    a = e.events.find((e) => e.kind === `throw`),
    o = a?.charm === `doi-trang-thay-den`,
    s = (t, a, s = {}) => {
      let c = r[t]?.stats ? r[t] : null,
        l = {
          id: `${e.seq}:${t}`,
          stats: n[t] ? (o ? n[t] : or(n[t])) : null,
          wobble: !1,
          ms: a,
          plates: [],
          then: null,
          empty: !1,
          ...s,
        };
      i[t] =
        c && l.stats
          ? { ...l, stats: c.stats, plates: [...c.plates, ...l.plates], then: l.then ?? c.then }
          : l;
    },
    c = [$n(t, e.seq)];
  if (a) {
    (s(a.thrower, 0, { plates: c }),
      s(a.target, 0, { plates: c, then: a.outcome === `trapped` ? `empty` : null }));
    for (let t of e.events) t.kind === `stun` && !i[t.seat] && s(t.seat, 0, { plates: c });
  }
  for (let t of e.events) {
    if (
      (t.kind === `helped` && s(t.to, 0, { plates: c }),
      t.kind === `trap` && !a && s(t.seat, rr, { stats: null, empty: !0 }),
      t.kind === `swept`)
    )
      for (let e of t.seats) s(e, 0, { plates: c, then: `empty` });
    t.kind === `called-bluff` &&
      (s(t.caller, 700), s(t.target, 700, { wobble: !0, then: t.right ? `empty` : null }));
  }
  return i;
}
function cr(e, t, n) {
  let [r, i] = (0, H.useState)({ game: 0, seq: null, snapshot: {}, holds: {} }),
    { game: a } = e,
    o = e.state ? e.stepSeq : null,
    s = {};
  for (let { seat: e, stats: n } of t) {
    let {
      ticketColor: t,
      markedCount: r,
      charmCount: i,
      cho: a,
      choNumber: o,
      stunned: c,
      done: l,
    } = n;
    s[e] = {
      ticketColor: t,
      markedCount: r,
      charmCount: i,
      cho: a,
      choNumber: o,
      stunned: c,
      done: l,
    };
  }
  let { holds: c } = r;
  if (r.game !== a || r.seq !== o || !ar(r.snapshot, s)) {
    if (((c = r.game === a ? c : {}), r.game === a && r.seq !== null && o !== null))
      for (let t of e.steps) t.seq > r.seq && (c = { ...c, ...sr(t, a, r.snapshot, c) });
    i({ game: a, seq: o, snapshot: s, holds: c });
  }
  let l = (0, H.useRef)(new Map());
  return (
    (0, H.useEffect)(() => {
      let e = l.current;
      for (let [t, r] of Object.entries(c)) {
        let a = `${r.id}:${r.empty}`;
        e.has(a) ||
          e.set(
            a,
            window.setTimeout(
              () =>
                void Promise.all(r.plates.map((e) => n.after(e))).then(() => {
                  (e.delete(a),
                    i((e) => {
                      let n = e.holds[t];
                      if (!n || n.id !== r.id || n.empty !== r.empty) return e;
                      let i = { ...e.holds };
                      return (
                        n.then === `empty`
                          ? (i[t] = {
                              ...n,
                              stats: null,
                              wobble: !1,
                              then: null,
                              empty: !0,
                              plates: [],
                              ms: rr,
                            })
                          : delete i[t],
                        { ...e, holds: i }
                      );
                    }));
                }),
              r.ms,
            ),
          );
      }
    }, [c, n]),
    (0, H.useEffect)(() => {
      let e = l.current;
      return () => {
        (e.forEach((e) => window.clearTimeout(e)), e.clear());
      };
    }, []),
    {
      seats: Object.values(c).some((e) => e.stats)
        ? t.map((e) => {
            let t = c[e.seat];
            return t?.stats ? { ...e, stats: { ...e.stats, ...t.stats } } : e;
          })
        : t,
      potOf: ({ seat: e, stats: t }) => {
        if (t.out) return null;
        let n = c[e],
          r = t.kinh ? `done` : t.cho ? `boil` : n?.empty ? `empty` : null;
        return r && { pot: r, wobble: !!n?.wobble };
      },
    }
  );
}
var lr = {
    clack: P((e, t, n, r) => {
      (R(e, t, n, r, 0, 900, 500, 0.035, 0.5),
        I(e, t, n, r, { at: 0, length: 0.02, level: 0.35, filter: `bandpass`, freq: 2200, q: 2 }),
        R(e, t, n, r, 0.07, 760, 420, 0.03, 0.35));
    }),
    tach: P((e, t, n, r) => {
      (I(e, t, n, r, { at: 0, length: 0.018, level: 0.5, filter: `highpass`, freq: 2600, q: 1 }),
        F(e, t, n, r, 0, 1320, 0.06, 0.18));
    }),
    thud: P((e, t, n, r) => {
      (R(e, t, n, r, 0, 140, 60, 0.22, 0.8), L(e, t, n, r, 0.02, 220, 110, 0.25, 0.25));
    }),
    jingle: P((e, t, n, r) => {
      (F(e, t, n, r, 0, 1568, 0.12, 0.25), F(e, t, n, r, 0.06, 2093, 0.16, 0.22));
    }),
    whoosh: P((e, t, n, r) => {
      (I(e, t, n, r, { at: 0, length: 0.28, level: 0.4, filter: `bandpass`, freq: 1400, q: 0.9 }),
        R(e, t, n, r, 0.24, 200, 90, 0.08, 0.4));
    }),
    shield: P((e, t, n, r) => {
      (F(e, t, n, r, 0, 1560, 0.3, 0.4),
        F(e, t, n, r, 0, 2340, 0.2, 0.22),
        R(e, t, n, r, 0, 300, 140, 0.08, 0.45));
    }),
    drum: P((e, t, n, r) => {
      (R(e, t, n, r, 0, 120, 55, 0.3, 1),
        I(e, t, n, r, { at: 0, length: 0.06, level: 0.3, filter: `lowpass`, freq: 800, q: 0.7 }));
    }),
    slide: P((e, t, n, r) => {
      L(e, t, n, r, 0, 660, 180, 0.5, 0.35);
    }),
    rattle: P((e, t, n, r) => {
      for (let i of [0, 0.05, 0.11, 0.16]) R(e, t, n, r, i, 700 + i * 900, 420, 0.025, 0.25);
    }),
    knock: P((e, t, n, r) => {
      (I(e, t, n, r, { at: 0, length: 0.012, level: 0.3, filter: `bandpass`, freq: 2600, q: 3 }),
        R(e, t, n, r, 0, 1050, 620, 0.02, 0.35),
        R(e, t, n, r, 0.028, 880, 540, 0.016, 0.2));
    }),
    tick: P((e, t, n, r) => {
      (I(e, t, n, r, { at: 0, length: 0.012, level: 0.35, filter: `highpass`, freq: 3200, q: 1 }),
        F(e, t, n, r, 0, 2400, 0.03, 0.08));
    }),
    slap: P((e, t, n, r) => {
      (I(e, t, n, r, { at: 0, length: 0.05, level: 0.5, filter: `bandpass`, freq: 1500, q: 0.8 }),
        R(e, t, n, r, 0, 260, 120, 0.05, 0.35));
    }),
    win: T.win,
  },
  ur = {
    tach: `place`,
    thud: `invalid`,
    whoosh: `heavy`,
    shield: `place`,
    win: `win`,
    slide: `loss`,
  },
  dr = 130.81,
  fr = 196,
  pr = 220,
  mr = 261.63,
  hr = 293.66,
  gr = 329.63,
  _r = 392,
  vr = 440,
  yr = 523.25,
  br = 587.33,
  xr = 659.25,
  Sr = {
    bpm: 104,
    stepsPerBeat: 2,
    voices: [
      {
        layer: 0,
        sound: `triangle`,
        steps: [
          dr,
          0,
          0,
          0,
          fr,
          0,
          0,
          0,
          pr,
          0,
          0,
          0,
          fr,
          0,
          0,
          0,
          dr,
          0,
          0,
          0,
          fr,
          0,
          0,
          0,
          pr,
          0,
          fr,
          0,
          dr,
          0,
          0,
          0,
        ],
        length: 3,
        level: 0.75,
      },
      {
        layer: 0,
        sound: `square`,
        steps: [
          gr,
          0,
          _r,
          0,
          vr,
          0,
          _r,
          gr,
          hr,
          0,
          mr,
          0,
          hr,
          0,
          gr,
          0,
          _r,
          0,
          vr,
          0,
          yr,
          0,
          vr,
          _r,
          gr,
          0,
          hr,
          0,
          mr,
          0,
          0,
          0,
        ],
        length: 1,
        level: 0.22,
      },
      {
        layer: 1,
        sound: `kick`,
        steps: [
          1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0,
          1, 1,
        ],
        length: 1,
        level: 0.6,
      },
      {
        layer: 1,
        sound: `hat`,
        steps: [
          0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0,
          1, 0,
        ],
        length: 1,
        level: 0.25,
      },
      {
        layer: 1,
        sound: `square`,
        steps: [
          0,
          0,
          yr,
          0,
          0,
          0,
          br,
          0,
          0,
          0,
          xr,
          0,
          0,
          0,
          br,
          0,
          0,
          0,
          yr,
          0,
          0,
          0,
          xr,
          0,
          0,
          0,
          br,
          0,
          yr,
          0,
          0,
          0,
        ],
        length: 1,
        level: 0.16,
      },
    ],
    layers: [[0.2, 0.6]],
    level: 0.18,
  };
function Cr(e, t, n) {
  let i = O(lr, ur),
    a = e.matchStatus === `playing`,
    o = t.filter(({ stats: e }) => e.cho && !e.out).length;
  le(Sr, { on: a, intensity: +(o > 0) });
  let s = (0, H.useCallback)(
    (e, t = 0.6, n = 0) => i(e, { volume: t, pitchJitter: 0.04, ...(n ? { delay: n } : {}) }),
    [i],
  );
  Wn(e, (t, r) => {
    let i = t.some((e) => e.kind === `throw`),
      a = (t, i) => void n.after($n(e.game, r)).then(() => s(t, i));
    for (let e of t)
      (e.kind === `turn` && s(`clack`, 0.4),
        e.kind === `throw` &&
          (s(`whoosh`, 0.6), e.outcome !== `hit` && e.outcome !== `trapped` && a(`shield`, 0.7)),
        e.kind === `charm` && !i && s(`whoosh`, 0.6),
        e.kind === `reflected` && s(`shield`, 0.7),
        e.kind === `dealt` && s(`jingle`, 0.5, 0.2),
        e.kind === `table` && s(`drum`, 0.8),
        e.kind === `helped` && a(`jingle`, 0.5),
        e.kind === `swept` && a(`shield`, 0.7),
        e.kind === `trap` && (i ? a(`shield`, 0.7) : s(`shield`, 0.7)),
        e.kind === `called-bluff` &&
          (s(`rattle`, 0.6), s(e.right ? `shield` : `slide`, 0.7, 700 / 1e3)),
        e.kind === `cho` && e.up && s(`drum`, 0.8),
        (e.kind === `out` || (e.kind === `kinh` && !e.right)) && s(`slide`, 0.55),
        e.kind === `kinh` && e.right && s(`drum`, 0.9));
  });
  let c = e.call ? `${e.call.game}:${e.call.turn}:${e.call.numbers.length}` : ``,
    l = (0, H.useRef)(c);
  (0, H.useEffect)(() => {
    c && l.current !== c && ((l.current = c), s(`clack`, 0.6), s(`drum`, 0.5, 0.35));
  }, [c, s]);
  let u = e.bagShaking && !e.isCaller;
  (0, H.useEffect)(() => {
    if (!u) return;
    s(`rattle`, 0.35);
    let e = window.setInterval(() => s(`rattle`, 0.3), 450);
    return () => window.clearInterval(e);
  }, [s, u]);
  let d = e.view,
    f = d ? d.marks.flat().filter(Boolean).length : 0,
    p = (d?.stunnedMsLeft ?? 0) > 0,
    m = d?.beads ?? 0,
    h = (0, H.useRef)({ game: e.game, marked: f, stunned: p, beads: m });
  ((0, H.useEffect)(() => {
    let t = h.current;
    ((h.current = { game: e.game, marked: f, stunned: p, beads: m }),
      t.game === e.game &&
        (f > t.marked && s(`tach`, 0.7),
        p && !t.stunned && s(`thud`, 0.8),
        m > t.beads && s(`jingle`, 0.5)));
  }, [m, s, f, e.game, p]),
    N(
      e.phase === `grab` && !e.grabOpen && e.secondsLeft !== null
        ? e.secondsLeft - r.grab / 1e3
        : null,
      3,
      3,
    ));
}
function wr(e, t) {
  let n = O(lr, ur),
    r = t.kinh ? 5 : 0;
  (0, H.useEffect)(() => {
    if (
      (e === 1 && [0, 0.22, 0.44].forEach((e) => n(`drum`, { volume: 0.9, delay: e })), e === 2)
    ) {
      n(`whoosh`, { volume: 0.5 });
      for (let e = 0; e < r; e++) n(`tach`, { volume: 0.7, delay: (800 + e * 400) / 1e3 });
    }
    e === 3 && n(`win`, { volume: 0.7 });
  }, [e, n, r]);
}
var Tr = 2200,
  Er = 400,
  Dr = 380;
function Or(e, t, n) {
  let i = (0, H.useRef)(null),
    a = (0, H.useRef)(n),
    o = O(lr, ur);
  return (
    (0, H.useLayoutEffect)(() => {
      a.current = n;
    }, [n]),
    (0, H.useLayoutEffect)(() => {
      let t = i.current;
      if (!e || !t) return;
      let n = r.shuffle,
        s = Math.max(0, n - (a.current ?? n / 1e3) * 1e3),
        c = Array.from(t.querySelectorAll(`.loto-slot-back`));
      if (c.length === 0 || typeof c[0].animate != `function`) return;
      if (G()) {
        let e = c.map((e, t) =>
          e.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: Er,
            delay: t * 30,
            fill: `backwards`,
          }),
        );
        return () => e.forEach((e) => e.cancel());
      }
      let l = t.getBoundingClientRect(),
        u = c.map((e) => e.parentElement.getBoundingClientRect()),
        d = Bn(
          {
            toPile: u.map((e) => ({
              x: l.left + l.width / 2 - e.left - e.width / 2,
              y: l.top + l.height / 2 - e.top - e.height / 2,
            })),
            width: u[0].width,
            height: u[0].height,
            drop: l.height * 0.6,
          },
          n,
        ),
        f = [];
      try {
        c.forEach((e, t) => {
          let r = e.animate(d.frames[t], { duration: n, fill: `backwards` });
          ((r.currentTime = s), f.push(r));
        });
      } catch {
        f.forEach((e) => e.cancel());
        return;
      }
      for (let { index: e, at: t } of d.dealt) {
        let n = c[e].parentElement.querySelector(`.loto-slot-dust`);
        !n ||
          t < s ||
          f.push(
            n.animate(
              [
                { opacity: 0, transform: `scale(0.5)` },
                { opacity: 0.9, transform: `scale(1)`, offset: 0.25 },
                { opacity: 0, transform: `translateY(-20%) scale(1.5)` },
              ],
              { duration: Dr, delay: t - s, easing: `ease-out`, fill: `backwards` },
            ),
          );
      }
      for (let e of d.piled)
        e >= s && o(`tick`, { volume: 0.35, pitchJitter: 0.08, delay: (e - s) / 1e3 });
      for (let { at: e } of d.dealt)
        e >= s && o(`slap`, { volume: 0.4, pitchJitter: 0.1, delay: (e - s) / 1e3 });
      return () => f.forEach((e) => e.cancel());
    }, [e, t, o]),
    i
  );
}
function kr({ session: e, seats: t }) {
  let { phase: n, grabGrid: i, grabOpen: a } = e,
    o = !!e.view?.ticket,
    s = n === `grab` && a && !o && !e.isSpectator && !e.out,
    c = n === `shuffle`,
    l = Or(c, i.length, e.secondsLeft),
    [d, f] = (0, H.useState)(null),
    [p, m] = (0, H.useState)(null),
    h = (e) => t.find((t) => t.seat === i[e]?.seat);
  (p !== null && i[p]?.seat && (m(null), h(p)?.me || f({ index: p, times: (d?.times ?? 0) + 1 })),
    (0, H.useEffect)(() => {
      if (!d) return;
      let e = window.setTimeout(() => f(null), Tr);
      return () => window.clearTimeout(e);
    }, [d]));
  let g = (t) => {
      if (i[t]?.seat) return f({ index: t, times: (d?.times ?? 0) + 1 });
      (m(t), e.grab(t));
    },
    _ = n === `grab` && e.secondsLeft !== null ? e.secondsLeft - r.grab / 1e3 : null,
    v = d && !o ? h(d.index) : void 0;
  return (0, U.jsxs)(`div`, {
    className: `loto-grab`,
    "data-open": a || void 0,
    children: [
      (0, U.jsx)(`div`, {
        ref: l,
        className: `loto-grab-grid`,
        "data-many": i.length > 10 || void 0,
        children: i.map((e, t) => {
          let n = e.seat ? h(t) : void 0,
            r = n ? (n.me ? `Bạn` : n.name) : ``;
          return (0, U.jsxs)(
            `button`,
            {
              type: `button`,
              className: `loto-slot`,
              "data-fx": `slot-${t}`,
              "data-taken": e.seat ? !0 : void 0,
              "data-late": d?.index === t ? d.times % 2 : void 0,
              disabled: !s,
              onClick: () => g(t),
              style: { "--i": t },
              "aria-label": `Vé ${u[e.color] ?? ``}${n ? `, ${n.me ? `của bạn` : `của ${n.name}`}` : ``}`,
              children: [
                c && (0, U.jsx)(`span`, { className: `loto-slot-dust`, "aria-hidden": `true` }),
                e.seat
                  ? (0, U.jsxs)(`span`, { className: `loto-slot-ghost`, children: [r, ` đã lấy`] })
                  : (0, U.jsx)(`span`, {
                      className: `loto-slot-back`,
                      style: { backgroundImage: `url(${Ut(e.color)})` },
                    }),
              ],
            },
            t,
          );
        }),
      }),
      n === `grab` &&
        !a &&
        _ !== null &&
        _ > 0 &&
        (0, U.jsx)(
          `p`,
          {
            className: `loto-big loto-big--count`,
            "aria-live": `assertive`,
            children: Math.min(3, _),
          },
          _,
        ),
      n === `grab` &&
        a &&
        (0, U.jsx)(`p`, { className: `loto-big loto-big--gone`, children: `CHỌN!` }),
      v &&
        (0, U.jsxs)(
          `p`,
          {
            className: `loto-toast`,
            role: `status`,
            children: [v.name, ` nhanh tay hơn. Hãy chọn vé khác!`],
          },
          d.times,
        ),
    ],
  });
}
var Ar = 6,
  jr = 2,
  Mr = (e, t) =>
    Math.max(0, Math.min(e.right, t.right) - Math.max(e.left, t.left)) *
    Math.max(0, Math.min(e.bottom, t.bottom) - Math.max(e.top, t.top));
function Nr(e, t, n, r, i) {
  let a = null;
  for (let o of t) {
    let t = e.right - o.width,
      s = e.bottom - o.height;
    for (let c = e.top; c <= s; c += Ar)
      for (let s = e.left; s <= t; s += Ar) {
        let e = { left: s - jr, top: c - jr, right: s + o.width + jr, bottom: c + o.height + jr },
          t = o.cost + Math.hypot(s + o.width / 2 - i.x, c + o.height / 2 - i.y) / 60;
        if (!(a && t >= a.cost) && !n.some((t) => Mr(e, t) > 0)) {
          for (let n of r) t += (Mr(e, n) * n.weight) / 400;
          (!a || t < a.cost) && (a = { size: o.name, left: s, top: c, cost: t });
        }
      }
  }
  return a && { size: a.size, left: a.left, top: a.top };
}
var Pr = `.loto-tray, .loto-drawn, .loto-previous, .loto-line, .loto-timer, .loto-hold, .loto-mine .loto-ticket, .loto-done, .loto-declare, .loto-call-panel, .loto-info, .loto-peek, .loto-grab, .loto-hand[data-spread]`,
  Fr = [
    [`.loto-seat`, 1],
    [`.loto-seat-flag`, 2],
    [`.loto-hand`, 1.2],
    [`.loto-flag-slot`, 0.8],
    [`.loto-beads`, 0.6],
    [`.loto-bag`, 0.5],
    [`.loto-recent`, 0.6],
    [`.loto-effects`, 0.4],
    [`.loto-notices`, 0.3],
  ],
  Ir = 2.7,
  Lr = [
    [`tall`, 0],
    [`wide`, 1],
    [`slim`, 4],
  ];
function Rr({ plates: e, session: t, seats: n, choosing: r }) {
  let i = (0, H.useSyncExternalStore)(e.subscribe, e.current),
    a = (0, H.useRef)(null),
    o = i?.plate ?? null,
    { phase: s } = t,
    c = `${s}:${t.call?.numbers.length ?? 0}:${r}`;
  if (
    ((0, H.useLayoutEffect)(() => {
      let e = a.current,
        t = e?.parentElement;
      if (!e || !t || !o) return;
      let n = t.getBoundingClientRect(),
        i = (e) => {
          let t = e.getBoundingClientRect(),
            r = (t.left + t.right) / 2 - n.left,
            i = (t.top + t.bottom) / 2 - n.top,
            a = Math.max(t.width, e.offsetWidth) / 2,
            o = Math.max(t.height, e.offsetHeight) / 2;
          return { left: r - a, top: i - o, right: r + a, bottom: i + o };
        },
        c = (e) =>
          [...t.querySelectorAll(e)].map(i).filter((e) => e.right > e.left && e.bottom > e.top),
        l = o.on ? t.querySelector(`[data-fx="seat-${o.on}"]`) : null,
        u = [...c(Pr), ...(l ? [i(l)] : []), ...(r ? c(`.loto-seat`) : [])],
        d = i(t.querySelector(`.loto-mat`) ?? t);
      if (s === `call`) {
        let e = t.querySelector(`.loto-tray`)?.offsetWidth ?? 50,
          n = e * Ir,
          r = (d.left + d.right) / 2,
          i = d.top + (d.bottom - d.top) * 0.45,
          a = (d.right - d.left) * 0.3 + e / 2;
        u.push(
          { left: r - n / 2, right: r + n / 2, top: i - n / 2, bottom: i + n / 2 },
          { left: r - a, right: r + a, top: i - e * 0.7, bottom: i + e * 0.7 },
        );
      }
      let f = Fr.flatMap(([e, t]) => c(e).map((e) => ({ ...e, weight: t }))),
        p = o.on ? i(l ?? t.querySelector(`[data-fx="me"]`) ?? t) : d,
        m = Lr.map(
          ([t, n]) => (
            (e.dataset.size = t),
            { name: t, cost: n, width: e.offsetWidth, height: e.offsetHeight }
          ),
        ),
        h = { left: 4, top: 4, right: n.width - 4, bottom: n.height - 4 },
        g = { x: (p.left + p.right) / 2, y: (p.top + p.bottom) / 2 },
        _ =
          Nr(h, m, u, f, g) ??
          Nr(h, m, c(`.loto-tray, .loto-drawn, .loto-mine .loto-ticket`), f, g);
      ((e.dataset.size = _?.size ?? `slim`),
        (e.style.left = `${_?.left ?? 4}px`),
        (e.style.top = `${_?.top ?? 4}px`));
    }, [r, c, s, o]),
    !i || !o)
  )
    return null;
  let l = B[o.charm],
    [u] = l.blurb.split(`. `);
  return (0, U.jsxs)(
    `div`,
    {
      ref: a,
      className: `loto-plate`,
      "data-kind": l.kind,
      "data-table": !o.on || void 0,
      "data-leaving": i.leaving || void 0,
      role: `status`,
      children: [
        (0, U.jsx)(`img`, { src: Ht(o.charm), alt: `` }),
        (0, U.jsxs)(`p`, {
          children: [
            (0, U.jsx)(`strong`, { children: l.name }),
            o.by && (0, U.jsx)(`small`, { children: zr(n, o) }),
            (0, U.jsx)(`span`, { "data-full": !0, children: l.blurb }),
            (0, U.jsx)(`span`, { "data-first": !0, "aria-hidden": `true`, children: u }),
          ],
        }),
      ],
    },
    o.id,
  );
}
var zr = (e, { charm: t, by: n, on: r }) =>
  r ? `${he(e, n)} ${B[t].use === `target` ? `ném` : `đùm`} ${he(e, r)}` : `${he(e, n)} đánh`;
function Br({ seats: e, seat: t }) {
  let n = e.find((e) => e.seat === t);
  return n
    ? (0, U.jsx)(D, {
        className: `loto-recent-face`,
        seed: n.avatar,
        fallback: n.name.charAt(0).toUpperCase(),
      })
    : null;
}
function Vr({ recent: e, seats: t, open: n, onOpen: r }) {
  return e.length === 0
    ? null
    : (0, U.jsx)(`ul`, {
        className: `loto-recent`,
        "aria-label": `Bùa vừa xài`,
        children: e.map((e) =>
          (0, U.jsx)(
            `li`,
            {
              children: (0, U.jsxs)(`button`, {
                type: `button`,
                "data-open": n === e.seq || void 0,
                onClick: () => r(e),
                title: zr(t, e),
                "aria-label": `${B[e.charm].name}: ${zr(t, e)}`,
                children: [
                  (0, U.jsx)(Br, { seats: t, seat: e.by }),
                  (0, U.jsx)(`img`, { src: Ht(e.charm), alt: `` }),
                  e.on && (0, U.jsx)(Br, { seats: t, seat: e.on }),
                ],
              }),
            },
            e.seq,
          ),
        ),
      });
}
function Hr({ entry: e, seats: t, onClose: n }) {
  let r = B[e.charm];
  return (0, U.jsxs)(`div`, {
    className: `loto-info`,
    "data-kind": r.kind,
    "data-info": !0,
    role: `dialog`,
    "aria-label": r.name,
    children: [
      (0, U.jsx)(Jt, {
        charm: e.charm,
        eyebrow: `Bùa vừa xài`,
        children: (0, U.jsx)(`u`, { children: zr(t, e) }),
      }),
      (0, U.jsx)(`div`, {
        className: `loto-info-actions`,
        children: (0, U.jsx)(`button`, {
          type: `button`,
          className: `btn game-btn`,
          onClick: n,
          children: `Đóng`,
        }),
      }),
    ],
  });
}
function Ur({ name: e, states: t, onOpen: n }) {
  return t.length === 0
    ? null
    : (0, U.jsx)(`span`, {
        className: `loto-seat-icons`,
        role: `group`,
        "aria-label": `Trạng thái của ${e}`,
        children: t.map((e) =>
          (0, U.jsxs)(
            `button`,
            {
              type: `button`,
              className: `loto-seat-icon`,
              "data-key": e.key,
              "data-pixel": e.pixel,
              "data-seat-status": !0,
              "aria-label": e.count === void 0 ? e.name : `${e.name}: ${e.count}`,
              onClick: (t) => n(e.key, t.currentTarget),
              children: [
                (0, U.jsx)(`img`, { src: e.art, alt: `` }),
                e.count !== void 0 && e.key !== `cho` && (0, U.jsx)(`b`, { children: e.count }),
              ],
            },
            e.key,
          ),
        ),
      });
}
var Wr = 6,
  Gr = 6;
function Kr({ anchor: e, title: t, states: n, onClose: r }) {
  let i = (0, H.useRef)(null),
    [a, o] = (0, H.useState)({ visibility: `hidden` }),
    s = e.only ? n.filter((t) => t.key === e.only) : n,
    c = s.length;
  return (
    (0, H.useLayoutEffect)(() => {
      let t = i.current,
        n = t?.offsetParent;
      if (!t || !(n instanceof HTMLElement)) return;
      let r = n.getBoundingClientRect(),
        a = e.from.getBoundingClientRect(),
        s = t.offsetWidth,
        c = t.offsetHeight,
        l = Math.max(Gr, Math.min(r.width - s - Gr, a.left + a.width / 2 - r.left - s / 2)),
        u = a.bottom - r.top + Wr,
        d = u + c <= r.height - Gr ? u : Math.max(Gr, a.top - r.top - Wr - c);
      o({ left: l, top: d });
    }, [e, c]),
    (0, H.useEffect)(() => {
      let e = (e) => {
          let t = e.target;
          !i.current?.contains(t) && !t?.closest?.(`[data-seat-status]`) && r();
        },
        t = (e) => {
          e.key === `Escape` && r();
        };
      return (
        document.addEventListener(`pointerdown`, e, !0),
        document.addEventListener(`keydown`, t),
        () => {
          (document.removeEventListener(`pointerdown`, e, !0),
            document.removeEventListener(`keydown`, t));
        }
      );
    }, [r]),
    c === 0
      ? null
      : (0, U.jsxs)(`div`, {
          ref: i,
          className: `loto-sheet`,
          style: a,
          role: `dialog`,
          "aria-label": t,
          children: [
            (0, U.jsx)(`b`, { className: `loto-sheet-title`, children: t }),
            (0, U.jsx)(`ul`, {
              children: s.map((e) =>
                (0, U.jsxs)(
                  `li`,
                  {
                    "data-key": e.key,
                    "data-pixel": e.pixel,
                    children: [
                      (0, U.jsx)(`img`, { src: e.art, alt: `` }),
                      (0, U.jsxs)(`span`, {
                        children: [
                          (0, U.jsxs)(`b`, {
                            children: [e.name, e.key === `charms` ? `: ${e.count ?? 0} lá` : ``],
                          }),
                          (0, U.jsx)(`span`, { children: e.line }),
                          (0, U.jsx)(`small`, { children: e.lasts }),
                        ],
                      }),
                    ],
                  },
                  e.key,
                ),
              ),
            }),
          ],
        })
  );
}
var qr = `/assets/state-bit-mat-Y7PkHw5r.webp`,
  Jr = `/assets/state-ha-mieng-CBgyZ1Bj.webp`,
  Yr = `/assets/state-khoa-kinh-BmnsDy5p.webp`,
  Xr = `/assets/term-choang-Bf1xp6sf.webp`,
  Zr = `/assets/term-lat-tay-BPq48nQH.webp`,
  Qr = (e, t) => `Còn ${e - t + 1} lượt, tính cả lượt này`;
function $r(e, t, n, i) {
  let { stats: a } = e;
  if (a.out) return [];
  let o = [];
  if (
    (i &&
      o.push({
        key: `charms`,
        count: a.charmCount ?? 0,
        name: `Bùa trên tay`,
        line: `Số lá bùa người này đang cầm. Lá gì thì chỉ họ biết.`,
        lasts: `Cập nhật sau mỗi bước dò`,
        art: W.charmBack,
      }),
    a.cho &&
      (o.push({
        key: `cho`,
        ...(a.choNumber ? { count: a.choNumber } : {}),
        name: a.choNumber ? `Chờ ${a.choNumber}` : `Chờ`,
        line: `Nồi bánh chưng đang sôi: người này khai chỉ còn thiếu 1 số. Nồi thật hay nồi rỗng thì chưa biết.`,
        lasts: `Tới khi nồi bị dọn`,
        art: W.potSmall.boil[0],
      }),
      a.choCalled &&
        o.push({
          key: `called`,
          name: `Vừa bị lật tẩy`,
          line: `Nồi này đã bị lật tẩy lượt này, lượt sau mới lật lại được.`,
          lasts: `Hết lượt này`,
          art: Zr,
        })),
    a.stunned &&
      o.push({
        key: `stunned`,
        name: `Choáng`,
        line: `Dò ẩu (số chưa hô, số quá hạn, số giả) là choáng ${r.stun / 1e3} giây, khỏi chạm gì.`,
        lasts: `${r.stun / 1e3} giây. Lật tẩy trật thì choáng hết bước dò.`,
        art: Xr,
      }),
    t.blind !== void 0 &&
      t.blind >= n &&
      o.push({
        key: `blind`,
        name: B[`bit-mat-bat-de`].name,
        line: B[`bit-mat-bat-de`].blurb,
        lasts: t.blind > n ? `Hết lượt hô tới` : `Hết lượt này`,
        art: qr,
        pixel: !0,
      }),
    t.kinh && t.kinh.until >= n)
  ) {
    let e = t.kinh.by === `qua-cau`;
    o.push({
      key: `kinh`,
      name: `Khóa KINH`,
      line: e ? B[`qua-cau-rut-van`].blurb : `Kinh sai là nút bị khoá hết lượt này và 2 lượt sau.`,
      lasts: Qr(t.kinh.until, n),
      art: Yr,
      pixel: !0,
    });
  }
  return (
    t.charms !== void 0 &&
      t.charms >= n &&
      o.push({
        key: `locked`,
        name: B[`ha-mieng`].name,
        line: B[`ha-mieng`].blurb,
        lasts: Qr(t.charms, n),
        art: Jr,
        pixel: !0,
      }),
    o
  );
}
var ei = 2600,
  ti = 100,
  ni = 900,
  ri = {};
function ii(e, t) {
  let [n, r] = (0, H.useState)({}),
    [i, a] = (0, H.useState)({ game: 0, on: {} }),
    o = Ne();
  return (
    Wn(e, (n, i) => {
      let s = {},
        l = Date.now(),
        { game: u, turn: d } = e,
        f = (e, t) =>
          a((n) => {
            let r = n.game === u ? n.on : {};
            return { game: u, on: { ...r, [e]: { ...r[e], ...t } } };
          }),
        p = n.some((e) => e.kind === `throw` && e.outcome === `reflected`) ? ni : ti;
      for (let r of n) {
        (r.kind === `reflected` &&
          ((s[r.thrower] = { id: l, text: `Bị dội bùa!`, tone: `bad` }),
          (s[r.target] = { id: l, text: B[`gay-ong-dap-lung-ong`].name, tone: `good` })),
          r.kind === `called-bluff` && (s[r.caller] = { id: l, text: `Lật tẩy!`, tone: `warn` }),
          r.kind === `kinh` &&
            (s[r.seat] = {
              id: l,
              text: r.right ? `KINH!` : `Kinh sai`,
              tone: r.right ? `good` : `warn`,
            }),
          r.kind === `kinh` && !r.right && f(r.seat, { kinh: { until: d + 2, by: `kinh` } }));
        let n =
          r.kind === `charm`
            ? r.charm === `bit-mat-bat-de`
              ? { blind: c(e.phase, d) }
              : r.charm === `qua-cau-rut-van`
                ? { kinh: { until: d + 2, by: `qua-cau` } }
                : r.charm === `ha-mieng`
                  ? { charms: d + 2 }
                  : null
            : null;
        if (n && r.kind === `charm`) {
          let { seat: e } = r;
          t.after($n(u, i)).then(() => o(() => f(e, n), p));
        }
      }
      Object.keys(s).length > 0 && r((e) => ({ ...e, ...s }));
    }),
    (0, H.useEffect)(() => {
      if (Object.keys(n).length === 0) return;
      let e = new Set(Object.values(n).map((e) => e.id)),
        t = window.setTimeout(
          () => r((t) => Object.fromEntries(Object.entries(t).filter(([, t]) => !e.has(t.id)))),
          ei,
        );
      return () => window.clearTimeout(t);
    }, [n]),
    { flashes: n, locksOf: (t) => (i.game === e.game ? i.on[t] : void 0) ?? ri }
  );
}
function ai({
  session: e,
  seats: t,
  plates: n,
  potOf: r,
  waiting: i,
  choosing: a,
  calling: o,
  onPick: s,
  onFlag: c,
  bubbles: l,
  lit: u,
  regrets: d,
}) {
  let f = j(e.players, e.matchStatus),
    { flashes: p, locksOf: m } = ii(e, n),
    { caller: h, phase: g } = e,
    _ = e.matchStatus === `playing`,
    v = e.settings.charms,
    y = (t) => $r(t, m(t.seat), e.turn, v),
    ee = we(e),
    [b, x] = (0, H.useState)(null),
    S = (0, H.useCallback)(() => x(null), []),
    te = b ? (t.find((e) => e.seat === b.seat) ?? null) : null,
    C = t.findIndex((e) => e.me),
    w = C < 0 ? t : [...t.slice(C + 1), ...t.slice(0, C)],
    ne = ve.includes(g),
    T = w.length <= 5 ? Math.max(1, w.length) : Math.ceil(w.length / 2);
  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)(`ol`, {
        className: `loto-seats`,
        "data-small": w.length > 6 || void 0,
        "aria-label": `Người chơi`,
        "data-cols": T,
        style: { "--loto-cols": T },
        children: w.map((t, n) => {
          let { stats: m } = t,
            g = !!m.out,
            v = p[t.seat],
            S = y(t),
            [te, C] = ge(n, w.length),
            T = m.markedCount ?? 0,
            E = r(t),
            D = a && !t.me && !g;
          return (0, U.jsxs)(
            `li`,
            {
              className: `loto-seat`,
              "data-fx": `seat-${t.seat}`,
              "data-out": g || void 0,
              "data-caller": ee === t.seat || void 0,
              "data-dim": (ee !== null && ee !== t.seat) || void 0,
              "data-stunned": m.stunned || void 0,
              "data-lit": u.includes(t.seat) || void 0,
              "data-seat-status": !0,
              style: { "--x": `${te}%`, "--y": `${C}%` },
              onClick: (e) => {
                e.target.closest(`button`) ||
                  x(
                    b?.seat === t.seat && b.only === null
                      ? null
                      : S.length > 0
                        ? { seat: t.seat, only: null, from: e.currentTarget }
                        : null,
                  );
              },
              children: [
                (0, U.jsx)(A, {
                  player: t.player,
                  isYou: t.me,
                  active: ee === t.seat,
                  color: `var(--loto-gold)`,
                  detail: g
                    ? `Rời bàn`
                    : (0, U.jsxs)(`span`, {
                        className: `loto-seat-stats`,
                        children: [
                          (0, U.jsx)(`em`, { children: T }, T),
                          (0, U.jsxs)(`span`, { className: `loto-seat-of`, children: [`/`, 15] }),
                        ],
                      }),
                  bubble: l[t.sessionId] ?? null,
                  awaySeconds: f[t.sessionId] ?? null,
                }),
                (0, U.jsx)(`i`, {
                  className: `loto-chip`,
                  style: m.ticketColor ? { backgroundImage: `url(${Ut(m.ticketColor)})` } : void 0,
                  "aria-hidden": `true`,
                }),
                (0, U.jsx)(`span`, {
                  className: `loto-progress`,
                  "aria-hidden": `true`,
                  children: (0, U.jsx)(`i`, { style: { width: `${(T / 15) * 100}%` } }),
                }),
                _ &&
                  ne &&
                  h === t.seat &&
                  (0, U.jsx)(`img`, { className: `loto-seat-bag`, src: W.bag, alt: `cầm cái` }),
                E &&
                  (0, U.jsx)(
                    dn,
                    {
                      className:
                        E.pot === `boil` ? `loto-seat-flag loto-pot--in` : `loto-seat-flag`,
                      small: !0,
                      state: E.pot,
                      wobble: E.wobble,
                      name: `pot-${t.seat}`,
                    },
                    E.pot,
                  ),
                m.cho &&
                  (0, U.jsx)(fn, { number: m.choNumber ?? 0, className: `loto-seat-number` }),
                !a &&
                  be(e, e.view, t, E?.pot === `empty`) &&
                  (0, U.jsx)(`button`, {
                    type: `button`,
                    className: `loto-seat-call`,
                    "data-can": (!i(t.seat) && xe(e, e.view, t)) || void 0,
                    "data-open": o === t.seat || void 0,
                    onClick: () => c(t.seat),
                    "aria-label": `Lật tẩy ${t.name}`,
                  }),
                D &&
                  (0, U.jsx)(`button`, {
                    type: `button`,
                    className: `loto-seat-pick`,
                    onClick: () => s(t.seat),
                    "aria-label": `Ném bùa vào ${t.name}`,
                  }),
                (0, U.jsx)(Ur, {
                  name: t.name,
                  states: S,
                  onOpen: (e, n) =>
                    x(
                      b?.seat === t.seat && b.only === e
                        ? null
                        : { seat: t.seat, only: e, from: n },
                    ),
                }),
                v &&
                  (0, U.jsx)(
                    `span`,
                    { className: `loto-seat-flash`, "data-tone": v.tone, children: v.text },
                    v.id,
                  ),
                t.seat in d &&
                  (0, U.jsxs)(`span`, {
                    className: `loto-seat-regret`,
                    children: [
                      `Tiếc chưa!`,
                      d[t.seat] > 0 && (0, U.jsxs)(`b`, { children: [`Còn thiếu `, d[t.seat]] }),
                    ],
                  }),
              ],
            },
            t.seat,
          );
        }),
      }),
      b && te && (0, U.jsx)(Kr, { anchor: b, title: te.name, states: y(te), onClose: S }),
    ],
  });
}
function oi({ enabled: e, onStart: t, onEnd: n }) {
  let [r, i] = (0, H.useState)(!1),
    a = (0, H.useRef)(!1),
    o = (0, H.useRef)({ onStart: t, onEnd: n });
  (0, H.useEffect)(() => {
    o.current = { onStart: t, onEnd: n };
  }, [t, n]);
  let s = (0, H.useCallback)(() => {
      a.current && ((a.current = !1), i(!1), o.current.onEnd());
    }, []),
    c = (0, H.useCallback)(() => {
      a.current || ((a.current = !0), i(!0), ie(`select`), o.current.onStart());
    }, []);
  return (
    (0, H.useEffect)(() => {
      if (!r) return;
      let e = () => {
        document.visibilityState === `hidden` && s();
      };
      return (
        window.addEventListener(`blur`, s),
        document.addEventListener(`visibilitychange`, e),
        () => {
          (window.removeEventListener(`blur`, s),
            document.removeEventListener(`visibilitychange`, e));
        }
      );
    }, [r, s]),
    (0, H.useEffect)(() => {
      !e && a.current && ((a.current = !1), i(!1));
    }, [e]),
    {
      held: r,
      handlers: {
        onPointerDown: (t) => {
          !e ||
            t.button > 0 ||
            (t.preventDefault(), t.currentTarget.setPointerCapture?.(t.pointerId), c());
        },
        onPointerUp: s,
        onPointerCancel: s,
        onLostPointerCapture: s,
        onContextMenu: (e) => e.preventDefault(),
        onKeyDown: (t) => {
          !e || t.repeat || (t.key !== ` ` && t.key !== `Enter`) || (t.preventDefault(), c());
        },
        onKeyUp: (e) => {
          (e.key === ` ` || e.key === `Enter`) && (e.preventDefault(), s());
        },
      },
    }
  );
}
var si = `Kéo túi lắc cho đều`,
  ci = `Buông tay, cờ ra con mấy!`,
  li = 0.9,
  ui = 1800,
  di = 80,
  fi = 230,
  pi = 160,
  mi = 1 / 70,
  hi = 18,
  gi = 120,
  _i = (e, t) => Math.max(-t, Math.min(t, e));
function vi({ count: e }) {
  return (0, U.jsxs)(U.Fragment, {
    children: [
      (0, U.jsx)(`img`, { className: `loto-bag-still`, src: W.bag, alt: `` }),
      (0, U.jsx)(`img`, {
        className: `loto-bag-shake loto-bag-shake--1`,
        src: W.bagShake[0],
        alt: ``,
      }),
      (0, U.jsx)(`img`, {
        className: `loto-bag-shake loto-bag-shake--2`,
        src: W.bagShake[1],
        alt: ``,
      }),
      (0, U.jsx)(`span`, { className: `loto-bag-count`, children: e }),
    ],
  });
}
function yi({ session: e, away: t, count: n }) {
  let r = O(lr, ur),
    i = (0, H.useRef)(null),
    a = (0, H.useRef)(null),
    [o, s] = (0, H.useState)(!1),
    { held: c, handlers: l } = oi({ enabled: !0, onStart: e.holdStart, onEnd: e.holdEnd });
  !c && o && s(!1);
  let u = (e, t, n) => {
      let r = i.current?.style;
      (r?.setProperty(`--dx`, `${e}px`),
        r?.setProperty(`--dy`, `${t}px`),
        r?.setProperty(`--tilt`, `${n}deg`));
    },
    d = () => {
      (a.current && window.clearTimeout(a.current.settle), (a.current = null), u(0, 0, 0));
    };
  return (
    (0, H.useEffect)(
      () => () => {
        a.current && window.clearTimeout(a.current.settle);
      },
      [],
    ),
    (0, H.useEffect)(() => {
      if (!c || !o) return;
      let e = window.setInterval(() => r(`knock`, { volume: 0.35, pitchJitter: 0.12 }), pi);
      return () => window.clearInterval(e);
    }, [o, c, r]),
    (0, U.jsxs)(U.Fragment, {
      children: [
        (0, U.jsx)(`button`, {
          ref: i,
          type: `button`,
          className: `loto-bag`,
          "data-fx": `bag`,
          "data-drag": !0,
          "data-held": c || void 0,
          "data-away": t || void 0,
          "data-shaking": e.bagShaking || void 0,
          "data-sfx": `none`,
          "aria-label": `${si}: kéo túi, hoặc giữ phím cách. Buông ra là cờ ra. Trong túi còn ${n} con cờ`,
          ...l,
          onPointerDown: (e) => {
            (l.onPointerDown(e),
              !(e.button > 0) &&
                (a.current = {
                  x0: e.clientX,
                  y0: e.clientY,
                  x: e.clientX,
                  y: e.clientY,
                  at: performance.now(),
                  knock: 0,
                  settle: 0,
                }));
          },
          onPointerMove: (e) => {
            let t = a.current;
            if (!t) return;
            let n = performance.now(),
              o = Math.max(1, n - t.at),
              s = ((e.clientX - t.x) * 1e3) / o,
              c = (Math.hypot(e.clientX - t.x, e.clientY - t.y) * 1e3) / o,
              l = (i.current?.offsetWidth ?? 0) * li;
            if (
              (u(_i(e.clientX - t.x0, l), _i(e.clientY - t.y0, l), G() ? 0 : _i(s * mi, hi)),
              window.clearTimeout(t.settle),
              (t.settle = window.setTimeout(
                () => i.current?.style.setProperty(`--tilt`, `0deg`),
                gi,
              )),
              c > di && n >= t.knock)
            ) {
              let e = Math.min(1, c / ui);
              (r(`knock`, { volume: 0.2 + 0.6 * e, pitchJitter: 0.15 }),
                (t.knock = n + fi - 185 * e));
            }
            Object.assign(t, { x: e.clientX, y: e.clientY, at: n });
          },
          onPointerUp: () => {
            (d(), l.onPointerUp());
          },
          onPointerCancel: () => {
            (d(), l.onPointerCancel());
          },
          onLostPointerCapture: () => {
            (d(), l.onLostPointerCapture());
          },
          onKeyDown: (e) => {
            (!e.repeat && (e.key === ` ` || e.key === `Enter`) && s(!0), l.onKeyDown(e));
          },
          children: (0, U.jsx)(vi, { count: n }),
        }),
        (0, U.jsx)(`p`, { className: `loto-hold`, children: si }),
      ],
    })
  );
}
var bi = { grab: r.grab, hold: r.holdWait, choose: r.choose };
function xi({ session: e }) {
  let { phase: t, phaseSeq: i, bagShaking: a, secondsLeft: o, grabOpen: s } = e,
    c = t === `hold` && a ? r.holdMax : t === `mark` ? n(e.effects, e.turn) : (bi[t] ?? 0);
  return !c || o === null || (t === `grab` && !s)
    ? null
    : (0, U.jsxs)(`div`, {
        className: `loto-timer`,
        "data-urgent": o <= 3 || void 0,
        role: `timer`,
        "aria-label": `Còn ${o} giây`,
        children: [
          (0, U.jsx)(
            `i`,
            { style: { transform: `scaleX(${Math.min(1, (Math.max(0, o - 1) * 1e3) / c)})` } },
            `${i}:${a}`,
          ),
          (0, U.jsx)(`span`, { children: o }),
        ],
      });
}
function Si({ session: e }) {
  let { effects: t, turn: n } = e,
    r = t.filter((e) => e.until >= n);
  return r.length === 0
    ? null
    : (0, U.jsx)(`ul`, {
        className: `loto-effects`,
        "aria-label": `Bùa cả bàn đang có hiệu lực`,
        children: r.map((e) =>
          (0, U.jsxs)(
            `li`,
            {
              title: B[e.charm].blurb,
              "data-soon": e.from > n || void 0,
              children: [B[e.charm].name, e.from > n && ` (lượt sau)`],
            },
            `${e.charm}:${e.from}`,
          ),
        ),
      });
}
function Ci(e, t) {
  let n = he(t, e.caller);
  switch (e.phase) {
    case `charms`:
      return { text: e.settings.charms ? `Bốc bùa…` : `Sắp bắt đầu…` };
    case `hold`:
      return e.isCaller ? null : { text: e.bagShaking ? `${n} đang xóc túi…` : `${n} cầm cái` };
    case `choose`:
      return e.isCaller
        ? { text: `Chọn 1 số bỏ lại túi`, small: `Người khác chỉ thấy 3 con cờ úp` }
        : { text: `${n} đang bỏ lại 1 số` };
    case `call`: {
      let t = e.call ? e.call.numbers.length - 1 : -1;
      return t >= 0 ? { text: e.call.lines[t] ?? ``, small: `Số ${e.call.numbers[t]}` } : null;
    }
    default:
      return null;
  }
}
function wi({ session: e, seats: t, onReturn: n, children: i }) {
  let { call: o, bagShaking: s, phase: c, bagCount: l, isCaller: u, turn: d } = e,
    f = ve.includes(c),
    p = o && (c === `call` || c === `mark`) ? o : null,
    m = Ci(e, t),
    h = p !== null && a(e.effects, `thuan-buom`, d),
    g = c === `choose` ? (u ? (e.view?.drawn ?? []) : [null, null, null]) : [],
    _ = c === `choose` && e.secondsLeft !== null && e.secondsLeft <= 3;
  return (0, U.jsxs)(U.Fragment, {
    children: [
      f &&
        (u && c === `hold`
          ? (0, U.jsx)(yi, { session: e, away: h, count: l }, d)
          : (0, U.jsx)(`div`, {
              className: `loto-bag`,
              "data-fx": `bag`,
              "data-away": h || void 0,
              "data-shaking": s || void 0,
              title: `Trong túi còn ${l} con cờ`,
              children: (0, U.jsx)(vi, { count: l }),
            })),
      !f && (0, U.jsx)(`span`, { className: `loto-bag-place`, "data-fx": `bag` }),
      f &&
        !!e.view?.previous.length &&
        (0, U.jsxs)(`div`, {
          className: `loto-previous`,
          role: `group`,
          "aria-label": `Số lượt trước, còn dò được`,
          children: [
            (0, U.jsx)(`small`, { children: `lượt trước` }),
            e.view.previous.map((e) =>
              (0, U.jsx)(`i`, { style: Wt(e), role: `img`, "aria-label": `Số ${e}` }, e),
            ),
          ],
        }),
      p?.numbers.map((e, t) =>
        (0, U.jsx)(
          `span`,
          {
            className: `loto-tray`,
            "data-tray": t,
            "data-of": h ? 3 : void 0,
            "data-dark": e === 0 || void 0,
            "data-calling": c === `call` || void 0,
            style: { ...(e === 0 ? {} : Wt(e)), animationDuration: `${r.callEach}ms` },
            role: `img`,
            "aria-label": e === 0 ? `Số đã tắt đèn` : `Số ${e}`,
          },
          `${p.turn}:${t}`,
        ),
      ),
      g.map((e, t) =>
        e === null
          ? (0, U.jsx)(
              `span`,
              {
                className: `loto-drawn`,
                "data-fx": `drawn-${t}`,
                "data-place": t,
                children: (0, U.jsx)(`i`, { className: `loto-token loto-token--down` }),
              },
              t,
            )
          : (0, U.jsx)(
              `button`,
              {
                type: `button`,
                className: `loto-drawn`,
                "data-fx": `drawn-${t}`,
                "data-place": t,
                "data-hurry": _ || void 0,
                onClick: () => n(e, t),
                "aria-label": `Bỏ số ${e} lại túi`,
                children: (0, U.jsx)(`i`, { className: `loto-token`, style: Wt(e) }),
              },
              e,
            ),
      ),
      m &&
        (0, U.jsxs)(
          `p`,
          {
            className: `loto-line`,
            "data-phase": c,
            "aria-live": `polite`,
            children: [m.text, m.small && (0, U.jsx)(`small`, { children: m.small })],
          },
          `${c}:${m.text}`,
        ),
      c === `choose` &&
        (0, U.jsx)(`p`, { className: `loto-big loto-big--gone loto-big--line`, children: ci }, d),
      c === `mark` &&
        (0, U.jsx)(
          `p`,
          { className: `loto-big loto-big--gone`, children: e.decided ? `DÒ NỐT!` : `DÒ SỐ!` },
          d,
        ),
      (0, U.jsxs)(`div`, { className: `loto-top`, children: [(0, U.jsx)(Si, { session: e }), i] }),
      (0, U.jsx)(xi, { session: e }),
    ],
  });
}
function Ti({ beat: e, end: t, seats: n, onSkip: r }) {
  let i = (0, H.useRef)(null);
  (wr(e, t),
    (0, H.useLayoutEffect)(() => {
      let e = i.current,
        t = e?.parentElement;
      if (!e || !t) return;
      let n = t.getBoundingClientRect(),
        r = (e) => {
          let r = t.querySelector(`[data-fx="seat-${e}"]`) ?? t.querySelector(`.loto-mat`),
            i = (r ?? t).getBoundingClientRect();
          return {
            x: (i.left + i.right) / 2 - n.left,
            y: (i.top + i.bottom) / 2 - n.top,
            bottom: i.bottom - n.top,
            seated: r?.className !== `loto-mat`,
          };
        };
      e.style.setProperty(
        `--mat-top`,
        `${(t.querySelector(`.loto-mat`)?.getBoundingClientRect().top ?? n.top) - n.top}px`,
      );
      for (let t of e.querySelectorAll(`[data-from]`)) {
        let e = r(t.dataset.from);
        if (t.dataset.at !== void 0) {
          let r = t.offsetWidth / 2 + 4;
          ((t.style.left = `${Math.min(n.width - r, Math.max(r, e.x))}px`),
            (t.style.top = `${Math.min(n.height - t.offsetHeight / 2 - 4, e.seated ? e.bottom + t.offsetHeight / 2 + 6 : e.y)}px`));
          continue;
        }
        let i = t.getBoundingClientRect();
        (t.style.setProperty(`--from-x`, `${e.x - ((i.left + i.right) / 2 - n.left)}px`),
          t.style.setProperty(`--from-y`, `${e.y - ((i.top + i.bottom) / 2 - n.top)}px`));
      }
    }, [e]));
  let { winners: a, kinh: o, mine: s } = t;
  return (0, U.jsxs)(`div`, {
    ref: i,
    className: `loto-win`,
    "data-beat": e,
    children: [
      e === 1 &&
        (o
          ? a.map((e) =>
              (0, U.jsx)(
                `strong`,
                {
                  className: `loto-win-shout`,
                  "data-from": e.seat,
                  "data-at": ``,
                  children: `KINH!`,
                },
                e.seat,
              ),
            )
          : (0, U.jsx)(`strong`, {
              className: `loto-win-shout loto-win-shout--all`,
              children: `Hết cờ! Ai nhiều hạt nhất?`,
            })),
      e > 1 &&
        (0, U.jsxs)(`div`, {
          className: `loto-win-body`,
          children: [
            e === 3 &&
              (0, U.jsx)(`div`, {
                className: `loto-win-honour`,
                "aria-live": `polite`,
                children: a.map((e) =>
                  (0, U.jsxs)(
                    `div`,
                    {
                      className: `loto-win-name`,
                      children: [
                        (0, U.jsx)(D, {
                          className: `loto-win-avatar`,
                          seed: n.find((t) => t.seat === e.seat)?.avatar || e.seat,
                          fallback: e.name.charAt(0).toUpperCase(),
                        }),
                        (0, U.jsx)(`strong`, { children: Oe(t, e) }),
                        o && (0, U.jsx)(`img`, { src: W.pot.done, alt: `` }),
                      ],
                    },
                    e.seat,
                  ),
                ),
              }),
            (0, U.jsx)(`div`, {
              className: `loto-win-tickets`,
              "data-many": a.length > 2 || void 0,
              style: { "--n": a.length },
              children: a.map((e) =>
                (0, U.jsxs)(
                  `div`,
                  {
                    className: `loto-win-ticket`,
                    "data-from": e.seat,
                    children: [
                      (0, U.jsx)(`img`, { className: `loto-win-back`, src: Ut(e.color), alt: `` }),
                      (0, U.jsx)(en, {
                        color: e.color,
                        cells: e.cells,
                        marks: e.marks,
                        small: !0,
                        win: o ? e.row : `all`,
                        label: `Vé của ${e.name}`,
                      }),
                      a.length > 1 && (0, U.jsx)(`span`, { children: e.name }),
                    ],
                  },
                  e.seat,
                ),
              ),
            }),
            e === 3 &&
              s &&
              !s.winner &&
              !s.out &&
              (0, U.jsxs)(`p`, {
                className: `loto-win-mine`,
                children: [`Bạn còn thiếu `, s.short, ` số`],
              }),
          ],
        }),
      (0, U.jsx)(`button`, {
        type: `button`,
        className: `loto-win-skip`,
        onClick: r,
        "aria-label": `Bỏ qua, xem bảng kết quả`,
      }),
    ],
  });
}
var Ei = [],
  Di = {},
  Oi = {},
  ki = () => !1;
function Ai({
  className: e,
  session: t,
  seats: n,
  facts: i,
  plates: a,
  potOf: o,
  insetBottom: s,
  focus: c,
  inMatch: l = !0,
  bubbles: u = Oi,
  waiting: d = ki,
  targeting: f = !1,
  onPickSeat: p,
  calling: m = null,
  onFlag: h,
  lit: g = Ei,
  regrets: _ = Di,
  win: v,
  onReturn: y,
  read: ee = null,
  onOpenRecent: b,
  panel: x = null,
  call: S = null,
  callingSide: te = `left`,
  pickerPanel: C = null,
  onFlagSlot: w,
  pending: ne,
  onCell: T,
  choosingCell: E = !1,
  tapped: D = null,
  stunSoon: O = !1,
  picked: re,
  onPickCard: ie,
  done: k,
  layer: ae,
  notices: oe = [],
  refusal: se = null,
  kinh: ce,
  children: A,
}) {
  let { view: j, phase: M } = t,
    {
      playing: N,
      ticket: P,
      inTurn: F,
      canAct: I,
      stunned: L,
      me: R,
      choUp: le,
      choNumber: ue,
      showGrab: de,
    } = i,
    z = () => {},
    B = !P || ![`hold`, `choose`, `call`].includes(M),
    V = v?.beat ?? null;
  return (0, U.jsxs)(`div`, {
    className: `loto-theme loto-room${e ? ` ${e}` : ``}`,
    "data-focus": c ?? void 0,
    children: [
      (0, U.jsx)(`div`, {
        className: `loto-area`,
        style: { bottom: s },
        children: (0, U.jsx)(`div`, {
          className: `loto-table`,
          style: { "--loto-bg": `url(${W.background})` },
          children:
            l &&
            (0, U.jsxs)(`div`, {
              className: `loto-in`,
              "data-set": t.numberSet,
              "data-grab": de || void 0,
              "data-win": V ?? void 0,
              "data-kinh": v?.end.kinh || void 0,
              "data-watching": t.isSpectator || t.out || void 0,
              children: [
                (0, U.jsx)(`i`, { className: `loto-veil`, "aria-hidden": `true` }),
                (0, U.jsx)(ai, {
                  session: t,
                  seats: n,
                  plates: a,
                  potOf: o,
                  waiting: d,
                  calling: S ? m : null,
                  choosing: f,
                  onPick: p ?? z,
                  onFlag: h ?? z,
                  bubbles: u,
                  lit: g,
                  regrets: _,
                }),
                (0, U.jsxs)(`div`, {
                  className: `loto-mat`,
                  children: [
                    N &&
                      (0, U.jsx)(wi, {
                        session: t,
                        seats: n,
                        onReturn: y,
                        children: (0, U.jsx)(Vr, {
                          recent: t.recentCharms,
                          seats: n,
                          open: ee?.seq ?? null,
                          onOpen: b ?? z,
                        }),
                      }),
                    de && (0, U.jsx)(kr, { session: t, seats: n }),
                    B && x,
                    B &&
                      S &&
                      (0, U.jsx)(`div`, {
                        className: `loto-call-place`,
                        "data-side": te,
                        children: S,
                      }),
                    j?.peek &&
                      (0, U.jsxs)(`div`, {
                        className: `loto-peek`,
                        children: [
                          (0, U.jsxs)(`p`, {
                            children: [`Vạch lá tìm sâu: vé của `, he(n, j.peek.seat)],
                          }),
                          (0, U.jsx)(en, {
                            color:
                              n.find((e) => e.seat === j.peek.seat)?.stats.ticketColor || `red`,
                            cells: j.peek.cells,
                            marks: j.peek.marks,
                            small: !0,
                            label: `Vé người khác`,
                          }),
                        ],
                      }),
                  ],
                }),
                (0, U.jsxs)(`div`, {
                  className: `loto-bottom-area`,
                  children: [
                    P &&
                      (0, U.jsxs)(`div`, {
                        className: `loto-left`,
                        children: [
                          (0, U.jsx)(mn, {
                            shown: le,
                            number: ue,
                            pot: R ? o(R) : null,
                            view: j,
                            onPick: w ?? z,
                          }),
                          t.settings.charms && (0, U.jsx)(pn, { beads: j.beads }),
                        ],
                      }),
                    (0, U.jsxs)(`div`, {
                      className: `loto-mine`,
                      "data-fx": `me`,
                      "data-stunned": L || void 0,
                      children: [
                        P &&
                          (0, U.jsx)(en, {
                            color: P.color,
                            cells: P.cells,
                            marks: j.marks,
                            blind: P.blind,
                            ...(ne ? { pending: ne } : {}),
                            onCell: T ?? z,
                            picking: E,
                            disabled: L || !F,
                            careless: L ? D : null,
                            label: `Vé của bạn`,
                          }),
                        P &&
                          t.isCaller &&
                          (0, U.jsx)(`img`, {
                            className: `loto-mine-bag`,
                            src: W.bag,
                            alt: `Bạn cầm cái`,
                          }),
                        P?.blind &&
                          !L &&
                          (0, U.jsx)(`p`, {
                            className: `loto-ticket-note`,
                            children: `Bịt mắt bắt dê: vé bị che số lượt này`,
                          }),
                        !B && x,
                        P &&
                          O &&
                          !L &&
                          (0, U.jsx)(`p`, {
                            className: `loto-stun`,
                            children: `Choáng hết bước dò kế`,
                          }),
                        P &&
                          L &&
                          (0, U.jsx)(`p`, {
                            className: `loto-stun`,
                            "data-splash": j?.splashed || void 0,
                            children: j?.stunnedPhase
                              ? `Choáng hết bước dò này`
                              : (0, U.jsxs)(U.Fragment, {
                                  children: [
                                    j?.splashed
                                      ? `Bạn bị vạ lây`
                                      : j?.stunNumber
                                        ? `Số ${j.stunNumber} không dò được`
                                        : t.call?.numbers.includes(0)
                                          ? `Số đó không dò được`
                                          : `Ô này không dò được`,
                                    (0, U.jsxs)(`small`, {
                                      children: [`Choáng `, r.stun / 1e3, ` giây`],
                                    }),
                                  ],
                                }),
                          }),
                      ],
                    }),
                    P &&
                      (0, U.jsx)(ln, {
                        session: t,
                        canAct: I,
                        picked: re,
                        onPick: ie ?? z,
                        done: k,
                        over: !B && S ? S : C,
                      }),
                  ],
                }),
                (0, U.jsx)(`div`, { ref: ae, className: `loto-fx-layer`, "aria-hidden": `true` }),
                V === null &&
                  (oe.length > 0 || se) &&
                  (0, U.jsxs)(`ul`, {
                    className: `loto-notices`,
                    "aria-live": `polite`,
                    children: [
                      se && (0, U.jsx)(`li`, { className: `loto-refusal`, children: se }),
                      oe.map((e) =>
                        (0, U.jsx)(`li`, { "data-tone": e.tone, children: e.text }, e.id),
                      ),
                    ],
                  }),
                N && (0, U.jsx)(Rr, { plates: a, session: t, seats: n, choosing: f }),
                v &&
                  V !== null &&
                  (0, U.jsx)(Ti, { beat: V, end: v.end, seats: n, onSkip: v.skip }),
                N &&
                  ce &&
                  ce.names.length > 0 &&
                  (0, U.jsxs)(
                    `div`,
                    {
                      className: `loto-kinh-banner`,
                      role: `status`,
                      children: [
                        (0, U.jsx)(`strong`, { children: `KINH!` }),
                        (0, U.jsxs)(`span`, {
                          children: [
                            ce.names.join(`, `),
                            ce.names.length === 1 && ce.names[0] === `Bạn`
                              ? ` thắng ván này`
                              : ` đủ 5 số một hàng`,
                          ],
                        }),
                      ],
                    },
                    ce.seq,
                  ),
              ],
            }),
        }),
      }),
      A,
    ],
  });
}
var ji = (e) => e?.findLast((e) => e.trap)?.tone !== `info`;
function Mi(e, t, n, r, i) {
  let a = (0, H.useCallback)(
      (e) => {
        let n = t.find((t) => t.seat === e);
        return { seat: e, me: n?.me ?? !1, name: n?.name ?? `Ghế ${e}` };
      },
      [t],
    ),
    o = (n) => {
      let r = t.find((e) => e.seat === n);
      return r?.me ? ji(e.view?.notices) : (r?.stats.charmCount ?? 0) < 6;
    },
    s = Ne();
  Wn(e, (i, c) => {
    let l = r.current;
    if (!l) return;
    let u = i.some((e) => e.kind === `throw`),
      d = er(n, e.game, c),
      f = i.flatMap((e) =>
        e.kind === `cho` && e.up ? [{ who: a(e.seat), number: e.number }] : [],
      );
    if (f.length > 0) {
      for (let e of t) Z(q(l, `seat-${e.seat}`));
      let e = J(l, `bag`),
        n = parseFloat(getComputedStyle(l).fontSize) || 10,
        r = ({ who: e, number: t }) =>
          `${e.me ? `Bạn bắc nồi CHỜ` : `${e.name} bắc nồi`}${t > 0 ? `: khai${e.me ? ` số` : ``} ${t}` : ``}`;
      if (e) {
        Q(l, { x: e.x, y: e.y - 7 * n }, `tùng tùng!`, `gold`, 1e3);
        let t = f.length === 1 && !f[0].who.me ? J(l, `seat-${f[0].who.seat}`) : null;
        t
          ? Q(l, { x: t.x, y: t.y + 5.5 * n }, r(f[0]), `gold`, 2400)
          : f.length > 3
            ? Q(l, e, `${f.length} người bắc nồi!`, `gold`, 2400)
            : f.forEach((t, i) =>
                Q(l, { x: e.x, y: e.y + i * 3 * Math.max(n, 10) }, r(t), `gold`, 2400),
              );
      }
    }
    i.some((e) => e.kind === `dealt`) &&
      s(
        () => {
          let e = J(l, `bag`);
          e &&
            Q(
              l,
              { x: e.x, y: e.y - 7 * (parseFloat(getComputedStyle(l).fontSize) || 10) },
              `Phát bùa!`,
              `gold`,
              1700,
            );
          for (let e of t) !e.me && !e.stats.out && Z(q(l, `seat-${e.seat}`));
          t.some((e) => e.me && !e.stats.out) && Tn(l, 600);
        },
        f.length > 0 ? 1e3 : 0,
      );
    for (let e of i) {
      if (
        (e.kind === `throw` &&
          En(l, a(e.thrower), a(e.target), e.charm, e.outcome, d(), () => o(e.target)),
        e.kind === `trap` && !u && Sn(l, a(e.seat), `Có người sập bẫy`),
        e.kind === `helped` &&
          d().then(() => {
            (Dn(l, a(e.to), `${a(e.seat).me ? `Bạn` : a(e.seat).name} đùm!`, `good`),
              Z(q(l, `seat-${e.seat}`)));
          }),
        e.kind === `swept` &&
          d().then(() => {
            let t = e.seats.length < 3;
            for (let n of e.seats) Sn(l, a(n), t ? `Nồi rỗng! Chờ giả` : ``);
            let n = J(l, `bag`);
            !t && n && Q(l, n, `${e.seats.length} nồi rỗng!`, `bad`, 2600);
          }),
        e.kind === `called-bluff`)
      ) {
        let t = a(e.target),
          { right: n } = e;
        s(() => (n ? Sn(l, t, `Nồi rỗng! ${t.me ? `Bạn` : t.name} Chờ giả`) : Cn(l, t)), 700);
      }
      if (
        (e.kind === `charm` && !u && Dn(l, a(e.seat), `${B[e.charm].name}!`),
        e.kind === `marked` &&
          !a(e.seat).me &&
          (i.some((e) => e.kind === `helped`) ? d().then(() => On(l, e.seat)) : On(l, e.seat)),
        e.kind === `kinh` && e.right)
      ) {
        let e = J(l, `bag`);
        e && bn(l, e, [`#dc302e`, `#ffd166`, `#7bc67e`, `#5b8fd6`, `#e58fb1`], 18, 26);
      }
    }
  });
  let { grabGrid: c, phase: l } = e,
    u = (0, H.useRef)({ grid: [], places: [] });
  (0, H.useLayoutEffect)(() => {
    let e = r.current,
      t = u.current,
      n = c.map((n, r) => {
        let i = e && q(e, `slot-${r}`);
        return e && i ? _n(e, i) : (t.places[r] ?? null);
      });
    ((u.current = { grid: c, places: n }),
      e &&
        t.grid.length === c.length &&
        c.forEach((r, i) => {
          let o = n[i];
          r.seat && !t.grid[i].seat && o && kn(e, o, a(r.seat), r.color);
        }));
  }, [c, r, l, a]);
  let d = e.view?.beads ?? 0,
    f = e.view?.hand.length ?? 0,
    p = (0, H.useRef)({ game: e.game, beads: d, hand: f });
  (0, H.useEffect)(() => {
    let t = p.current;
    p.current = { game: e.game, beads: d, hand: f };
    let n = r.current;
    n &&
      t.game === e.game &&
      (d > t.beads || (d < t.beads && f > t.hand)) &&
      An(n, i.current ? J(n, `cell-${i.current}`) : null);
  }, [d, f, i, r, e.game]);
  let m = (0, H.useRef)(null),
    h = (0, H.useRef)(null);
  (0, H.useLayoutEffect)(() => {
    let e = r.current;
    if (e) {
      if (l === `choose`) {
        h.current = J(e, `drawn-1`);
        return;
      }
      (l === `call` && h.current && jn(e, m.current?.from ?? h.current, m.current?.n ?? null),
        (h.current = null),
        (m.current = null));
    }
  }, [r, l]);
  let { returnToken: g } = e;
  return (e, t) => {
    let n = r.current,
      i = n && J(n, `drawn-${t}`);
    ((m.current = i ? { n: e, from: i } : null), g(e));
  };
}
var Ni = 4e3,
  Pi = 2400,
  Fi = 1500,
  Ii = 4e3,
  Li = 2e4,
  Ri = 650,
  zi = 1750,
  Bi = 2400,
  Vi = 1500,
  Hi = {},
  Ui = [],
  Wi = [],
  Gi = {},
  Ki = null;
function qi(e, t, n, r) {
  let [i, a] = (0, H.useState)({ game: t, shown: [] }),
    o = (0, H.useRef)({ game: 0, id: 0 });
  (0, H.useEffect)(() => {
    o.current.game !== t && (o.current = { game: t, id: 0 });
    for (let i of e ?? [])
      i.id <= o.current.id ||
        ((o.current.id = i.id),
        nr(n, i, r, () => {
          o.current.game === t &&
            a((e) => ({ game: t, shown: [...(e.game === t ? e.shown : []), i].slice(-3) }));
        }));
  }, [t, r, e, n]);
  let s = i.game === t ? i.shown : Ui;
  return (
    (0, H.useEffect)(() => {
      if (s.length === 0) return;
      let e = new Set(s.map((e) => e.id)),
        t = window.setTimeout(
          () => a((t) => ({ ...t, shown: t.shown.filter((t) => !e.has(t.id)) })),
          Ni,
        );
      return () => window.clearTimeout(t);
    }, [s]),
    s
  );
}
function Ji(e, t) {
  let { game: n, connectionStatus: r, matchStatus: i, endReason: a, reveal: o } = e,
    [s, c] = (0, H.useState)(0);
  i === `playing` && s !== n && c(n);
  let l = s === n,
    u = r === `connected`,
    [d, f] = (0, H.useState)(!1);
  (!u && i === `playing` && !d && f(!0),
    (0, H.useEffect)(() => {
      if (!d || !u || i !== `playing`) return;
      let e = window.setTimeout(() => f(!1), Vi);
      return () => window.clearTimeout(e);
    }, [d, i, u]));
  let [p, m] = (0, H.useState)({ game: 0, beat: null, honours: 0 }),
    h = t && l && (a === `kinh` || a === `bagEmpty`) && o.some((e) => e.winner);
  h && p.game !== n && m({ game: n, beat: d ? null : 1, honours: p.honours });
  let g = h && p.game === n ? p.beat : null;
  return (
    (0, H.useEffect)(() => {
      if (g === null) return;
      let e = window.setTimeout(
        () =>
          m((e) => {
            let t = g === 3 ? null : g + 1;
            return { ...e, beat: t, honours: e.honours + +(t === 3) };
          }),
        Ee[g - 1],
      );
      return () => window.clearTimeout(e);
    }, [g]),
    { beat: g, watched: l, honours: p.honours, skip: () => m((e) => ({ ...e, beat: null })) }
  );
}
function Yi({ player: e, onHome: t }) {
  let n = Un();
  (0, H.useEffect)(() => re(Vt), []);
  let [r, i] = (0, H.useState)(null);
  (r?.call && n.feedback && i(null),
    (0, H.useEffect)(() => {
      if (!r) return;
      let e = window.setTimeout(() => i(null), r.call ? Ii : Li);
      return () => window.clearTimeout(e);
    }, [r]));
  let a = (0, H.useMemo)(
      () =>
        r && n.view
          ? {
              ...n,
              view: {
                ...n.view,
                hand: r.hand,
                beads: r.beads,
                ...(r.call && n.view.stunnedPhase ? { stunnedPhase: !1, stunnedMsLeft: 0 } : {}),
              },
            }
          : n,
      [r, n],
    ),
    o = (0, H.useCallback)(() => new sn(), []),
    { insets: s, bottomRef: c } = se(),
    l = (0, H.useRef)(null),
    u = a.matchStatus === `won` || a.matchStatus === `draw`,
    d = a.matchStatus === `playing`,
    f = Ji(n, u),
    {
      showResult: p,
      showLobby: m,
      covered: h,
      dismissResult: _,
    } = ce(a, { hold: f.beat !== null }),
    v = g(a.chat.messages),
    y = tr(n),
    { seats: x, potOf: S } = cr(
      n,
      (0, H.useMemo)(() => fe(n), [n]),
      y,
    );
  Cr(a, x, y);
  let C = (0, H.useMemo)(() => De(n, x), [n, x]),
    [w, ne] = (0, H.useState)(0),
    T = u && !f.watched && w !== n.game && C.mine !== null,
    E = p || T,
    D = m && !T,
    O = d || (u && !D),
    ie = Te(a, x),
    { view: k, phase: ae } = a,
    [A, j] = (0, H.useState)(null);
  A?.discard && k?.hand[A.discard.index] !== A.discard.charm
    ? j({ ...A, discard: void 0 })
    : A &&
      (A.from === `defence`
        ? k?.defence !== A.charm
        : k?.hand[A.index] !== A.charm || (A.play && !ye(a, k, A.charm))) &&
      j(null);
  let M = A?.play ? A.charm : null,
    [N, P] = (0, H.useState)(null),
    F = N === null ? null : (x.find((e) => e.seat === N) ?? null),
    I = F !== null && S(F)?.pot === `empty`;
  N !== null && (!F || !be(a, k, F, I)) && P(null);
  let L = (0, H.useSyncExternalStore)(y.subscribe, y.aimed),
    R = (e) => L.includes(e) || L.includes(`*`),
    le = d ? (k?.declare ?? null) : null,
    [ue, de] = (0, H.useState)(`auto`);
  !le && ue !== `auto` && de(`auto`);
  let z = le !== null && (ue === `open` || (ue === `auto` && ae === `mark` && le.picked === null)),
    [V, me] = (0, H.useState)({ revision: 0, cells: new Set() }),
    ge = k?.revision ?? 0;
  (V.cells.size > 0 && (V.revision !== ge || a.feedback) && me({ revision: ge, cells: new Set() }),
    (0, H.useEffect)(() => {
      if (V.cells.size === 0) return;
      let e = window.setTimeout(() => me((e) => ({ ...e, cells: new Set() })), Fi);
      return () => window.clearTimeout(e);
    }, [V]));
  let _e = (0, H.useRef)(null),
    [ve, we] = (0, H.useState)(null),
    Ee = (e, t) => {
      if (M === `mat-bo`) {
        (a.useCharm(`mat-bo`, void 0, { row: e, col: t }), j(null));
        return;
      }
      ((_e.current = `${e}:${t}`),
        we(`${e}:${t}`),
        me({ revision: ge, cells: new Set([...V.cells, `${e}:${t}`]) }),
        a.mark(e, t));
    },
    Oe = (e) => {
      M && (a.useCharm(M, e), j(null));
    },
    ke = Mi(a, x, y, l, _e),
    [Ae, je] = (0, H.useState)(``),
    Pe = (e, t) => {
      (je(`${a.game}:${a.turn}`), ke(e, t));
    },
    [Fe, Ie] = (0, H.useState)(!1),
    Le = Ne(),
    Re = (0, H.useRef)(n.view);
  ((0, H.useEffect)(() => {
    Re.current = n.view;
  }),
    Wn(n, (e, t) => {
      for (let a of e) {
        if (a.kind === `called-bluff` && a.caller === n.mySeat) {
          let e = r?.hand.length ?? 0;
          Le(() => {
            let t = l.current;
            if (!a.right) {
              (i(null), Ie(!0), Le(() => Ie(!1), Bi));
              return;
            }
            let r = (Re.current?.hand.length ?? 0) > e,
              o = t && J(t, `me`);
            (t &&
              o &&
              n.settings.charms &&
              Q(
                t,
                { x: o.x, y: o.y - 60 },
                `Lật tẩy đúng: ${r ? `+1 lá bùa` : `+1 lộc`}`,
                `good`,
                2400,
              ),
              t && r && Tn(t, Ri),
              Le(() => i(null), r ? Ri : 0));
          }, 1e3);
        }
        if (a.kind === `throw` && a.outcome === `trapped` && a.target === n.mySeat) {
          let e = Re.current?.hand ?? [],
            r = e.lastIndexOf(a.charm);
          r >= 0 &&
            (i({ hand: e.filter((e, t) => t !== r), beads: Re.current?.beads ?? 0, call: !1 }),
            y.after($n(n.game, t)).then(() => Le(() => i(null), zi)));
        }
      }
    }));
  let [ze, Be] = (0, H.useState)({ seq: 0, names: [] });
  (Wn(a, (e) => {
    let t = e.flatMap((e) => (e.kind === `kinh` && e.right ? [he(x, e.seat)] : []));
    t.length > 0 && !e.some((e) => e.kind === `over`) && Be((e) => ({ seq: e.seq + 1, names: t }));
  }),
    (0, H.useEffect)(() => {
      if (ze.names.length === 0) return;
      let e = window.setTimeout(() => Be((e) => ({ ...e, names: [] })), Pi);
      return () => window.clearTimeout(e);
    }, [ze.names]));
  let We = n.recentCharms,
    [Ge, Ke] = (0, H.useState)(null),
    qe = Ge && We.some((e) => e.seq === Ge.seq) ? Ge : null,
    Je = qi(k?.notices, a.game, y, n.mySeat),
    Ye = (0, H.useMemo)(() => ({ kinhSeq: f.honours, dimmed: h || T }), [T, h, f.honours]),
    Xe = pe(a, x),
    { ticket: Ze, canAct: Qe } = Xe,
    $e = a.localPlayer ? a.state?.players?.[a.localPlayer.sessionId] : void 0,
    et = x.filter((e) => !e.stats.out && !e.stats.kinh && e.stats.connected !== !1),
    tt = { mine: !!$e?.done, count: et.filter((e) => e.stats.done).length, of: et.length },
    nt = qe
      ? (0, U.jsx)(Hr, { entry: qe, seats: x, onClose: () => Ke(null) })
      : Ze && A
        ? (0, U.jsx)(Xt, { session: a, picked: A, onCancel: () => j(null) })
        : null,
    rt =
      Ze &&
      !A &&
      !qe &&
      F &&
      (0, U.jsx)(Qt, {
        name: F.name,
        note: R(F.seat)
          ? `Đợi lá bùa xong`
          : k && k.charmLockedTurns > 0
            ? `Mắc quai, còn ${k.charmLockedTurns} lượt`
            : I
              ? `Nồi này vừa bị lộ`
              : null,
        can: !R(F.seat) && xe(a, k, F),
        reward: a.settings.charms,
        onCall: () => {
          (i({ hand: n.view?.hand ?? [], beads: n.view?.beads ?? 0, call: !0 }),
            (_e.current = null),
            a.callBluff(F.seat),
            P(null));
        },
        onClose: () => P(null),
      }),
    it =
      Ze && z
        ? (0, U.jsx)(Zt, {
            declare: le,
            awaited: k ? Se(k) : [],
            onPick: (e) => {
              (a.declareCho(e), de(`auto`));
            },
            onClose: () => de(`closed`),
          })
        : null,
    at = x.findIndex((e) => e.me),
    ot = F && (x.indexOf(F) - at + x.length) % x.length > x.length / 2 ? `right` : `left`,
    st = d && ae !== `grab` ? a.feedback : null,
    ct = M !== null && B[M].use === `target`,
    lt =
      f.beat === null && !h
        ? Ce(a, { targeting: ct, picking: it !== null, chose: Ae === `${a.game}:${a.turn}` })
        : null,
    ut =
      f.beat === 3
        ? Object.fromEntries(
            x
              .filter(
                (e) =>
                  !e.me && e.stats.cho && !e.stats.out && !C.winners.some((t) => t.seat === e.seat),
              )
              .map((e) => [e.seat, e.stats.choNumber ?? 0]),
          )
        : Gi;
  return (0, U.jsx)(ee, {
    session: a,
    player: e,
    onHome: t,
    rosterInCanvas: !0,
    dockRoomButtons: !0,
    music: !0,
    playStatus: a.isSpectator ? `Đang xem Lô Tô` : O && !u ? ie : `Đang chơi Lô Tô`,
    settings: (0, U.jsx)(an, { session: a }),
    guide:
      Ki &&
      (0, U.jsx)(H.Suspense, {
        fallback: null,
        children: (0, U.jsx)(Ki, { charms: a.settings.charms }),
      }),
    canvas: (0, U.jsxs)(Ai, {
      session: a,
      seats: x,
      facts: Xe,
      plates: y,
      potOf: S,
      insetBottom: s.bottom,
      focus: lt,
      inMatch: O,
      bubbles: v,
      waiting: R,
      targeting: ct,
      onPickSeat: Oe,
      calling: N,
      onFlag: (e) => {
        (j(null), Ke(null), P(N === e ? null : e));
      },
      lit: f.beat !== null && C.kinh ? C.winners.map((e) => e.seat) : Wi,
      regrets: ut,
      win: { beat: f.beat, end: C, skip: f.skip },
      onReturn: Pe,
      read: qe,
      onOpenRecent: (e) => {
        (j(null), P(null), Ke(qe?.seq === e.seq ? null : e));
      },
      panel: nt,
      call: rt,
      callingSide: ot,
      pickerPanel: it,
      onFlagSlot: () => {
        de(z ? `closed` : `open`);
      },
      pending: V.cells,
      onCell: Ee,
      choosingCell: M === `mat-bo`,
      tapped: ve,
      stunSoon: Fe,
      picked: A,
      onPickCard: (e) => {
        (Ke(null), j(e));
      },
      done: tt,
      layer: l,
      notices: Je,
      refusal: st,
      kinh: ze,
      children: [
        (0, U.jsx)(`div`, {
          className: `loto-fx`,
          children: (0, U.jsx)(oe, {
            createScene: o,
            handlers: Hi,
            view: Ye,
            size: on,
            className: `loto-board`,
            label: `Bàn Lô Tô`,
          }),
        }),
        (0, U.jsxs)(`div`, {
          className: `loto-overlays`,
          children: [
            E &&
              (0, U.jsx)(nn, {
                end: C,
                entries: Me(n, x),
                seats: x,
                onAgain: () => {
                  (ne(n.game), _());
                },
                onHome: () => {
                  (a.leave(), t());
                },
              }),
            D && (0, U.jsx)(Ue, { session: a, bubbles: v }),
            (0, U.jsx)(te, {
              dockRef: c,
              className: `loto-bottom`,
              children: a.isSpectator
                ? (0, U.jsx)(b, { session: a, onShowResult: null })
                : (0, U.jsx)(He, {
                    session: a,
                    status: ie,
                    calls: Ze && (0, U.jsx)(Ve, { session: a, canAct: Qe, quiet: lt !== null }),
                  }),
            }),
          ],
        }),
      ],
    }),
  });
}
export { Yi as default };
