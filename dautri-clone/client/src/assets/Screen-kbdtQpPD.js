import {
  B as e,
  Co as t,
  So as n,
  bo as r,
  co as i,
  do as a,
  go as o,
  ho as s,
  mo as c,
  po as l,
  vo as u,
  xo as d,
  yo as f,
} from "./dist-BHXiPZMe.js";
import {
  dt as p,
  ft as m,
  gt as h,
  ht as g,
  mt as _,
  pt as v,
  ut as y,
} from "./gameCatalog-Bd1Q9Qsu.js";
import { S as b, T as x, n as S, r as C, t as ee, w } from "./useGameSession-BmMjMxGP.js";
import { t as T } from "./react-Cvdyeg_0.js";
import { a as E, c as D } from "./Icon-CZ0agIQm.js";
import { t as O } from "./jsx-runtime-NZYk81nU.js";
import { n as te } from "./artPacks-D-YXwl1A.js";
import { b as ne } from "./daoChinhArt-BWktG53T.js";
import { n as k } from "./Modal-D1yP-8ds.js";
import {
  At as re,
  K as A,
  at as ie,
  en as j,
  gn as ae,
  nt as oe,
  q as se,
  st as ce,
} from "./index-CZ_B3WAM.js";
import { t as le } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as M } from "./phaser.esm-CTbIuaw5.js";
import { t as ue } from "./PhaserCanvas-Kxp5X29a.js";
import { t as de } from "./useOverlayInsets-K-HKllx1.js";
import { t as fe } from "./SeatAvatarButton-CyJy5GvZ.js";
import { r as pe } from "./useAwaySeconds-BYcLI_30.js";
import { t as me } from "./AwayText-DzUtvHOH.js";
import { r as N } from "./boardFx-BKhpmnDw.js";
import { t as P } from "./turnSound-DQ8asRmF.js";
import { t as F } from "./useCountdownTicks-wUqv8bi8.js";
import {
  a as I,
  c as L,
  d as R,
  i as z,
  l as he,
  n as B,
  o as V,
  s as ge,
  u as H,
} from "./synthKit-BOeSF1tX.js";
/* empty css                    */ import { t as _e } from "./useElementSize-DP6gf3lu.js";
import { t as ve } from "./skull-Cv-5UQBh.js";
var ye = 1.5,
  U = T(),
  W = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAYElEQVR4nGNgwAIexFz4D8LY5JgYSARM2EzHxqaODQ+wmPgATQyrDfIzdcAYL3gADZn/X//812JTA2MQ+wFaiLGga3yYfoXh6vtrcDY6YMTldmxAYYkBI8mhxEis6WQDAEMWOK5XCUlLAAAAAElFTkSuQmCC`,
  be = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAUUlEQVR4nGNgQAN36079B2F0cSZ0RdjYGArxASYYA5t1d5HEiDaREVknZ5YKiuT3aXfAtHKTGSPcRJgiM3MLMEbXyIjsDlwmggALLgl0QLRnAGuKJPBtN+zwAAAAAElFTkSuQmCC`,
  xe = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAP0lEQVR4nGNkgIKVe979Z8ACwl2EGEE0Ez5FyHKM+BQhA7CJIFCcbAHGuPhMKNrwANKtxmUlHawGBSwscLHxAfiQHbcWeEgkAAAAAElFTkSuQmCC`,
  Se = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAUElEQVR4nGNkYGBgeFXd958BCsRaixixiTGCBPj0NcECny5eZ8AFmGAMfIrgCgkpYkA2kXoKYb7EB0BqwCbiUwyTg1uNTTFe20DhihzYMAAAwE4fb+Q1IzkAAAAASUVORK5CYII=`,
  Ce = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAWUlEQVR4nGNkQAJre9/8R+YHF4swwthMuBShizHBBCyjmRhAGJdiJmTB40v/YShkQLcanyIMEwkqRPYdOoDJwU3EphhZDM7ozbmAETwgUDzFAKyGEZcCdAAAn9Eg2m7ACFQAAAAASUVORK5CYII=`,
  we = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAaklEQVR4nGNgYGBgWLz20H8GHGAxVI4JXQCbIhBgYUAC+ExmxCfJgATgVlcWpWBIIovBFbb3zUGRALFBYnCrkd3mbK2DYuLeo1fAdGywHSPYRBADl9uwyj178e6/jLwaGIPYeH0HUoBNEQBK7zWdNQA3nAAAAABJRU5ErkJggg==`,
  G = O();
function Te({
  session: e,
  barRef: t,
  pick: n,
  setPick: r,
  setupOpen: i,
  setSetupOpen: a,
  onRecord: o,
}) {
  let { matchStatus: s } = e;
  return e.isSpectator
    ? (0, G.jsx)(w, {
        dockRef: t,
        className: `ms-dock`,
        children: (0, G.jsx)(`div`, {
          className: `ms-action-bar`,
          children: (0, G.jsxs)(`div`, {
            className: `ms-action-main`,
            children: [
              s !== `playing` && s !== `waiting` && (0, G.jsx)(Ee, { onRecord: o }),
              (0, G.jsx)(C, { session: e }),
            ],
          }),
        }),
      })
    : (0, G.jsx)(w, {
        dockRef: t,
        className: `ms-dock`,
        children: (0, G.jsx)(`div`, {
          className: `ms-action-bar`,
          "data-empty": s === `waiting` || void 0,
          children: (0, G.jsx)(`div`, {
            className: `ms-action-main`,
            children:
              s === `playing`
                ? (0, G.jsx)(Oe, { session: e, pick: n, setPick: r })
                : s === `waiting`
                  ? null
                  : (0, G.jsx)(De, { setupOpen: i, setSetupOpen: a, onRecord: o }),
          }),
        }),
      });
}
function Ee({ onRecord: e }) {
  return (0, G.jsxs)(`button`, {
    type: `button`,
    className: `btn game-btn`,
    "aria-label": `Diễn biến ván`,
    disabled: !e,
    onClick: e,
    children: [
      (0, G.jsx)(`span`, { className: `ms-label-long`, children: `Diễn biến ván` }),
      (0, G.jsx)(`span`, { className: `ms-label-short`, children: `Diễn biến` }),
    ],
  });
}
function De({ setupOpen: e, setSetupOpen: t, onRecord: n }) {
  return (0, G.jsxs)(G.Fragment, {
    children: [
      (0, G.jsx)(Ee, { onRecord: n }),
      (0, G.jsxs)(`button`, {
        type: `button`,
        className: `btn game-btn${e ? `` : ` btn--primary`}`,
        "aria-label": e ? `Xem kết quả ván` : `Chuẩn bị ván mới`,
        onClick: () => t(!e),
        children: [
          (0, G.jsx)(`span`, {
            className: `ms-label-long`,
            children: e ? `Xem kết quả ván` : `Chuẩn bị ván mới`,
          }),
          (0, G.jsx)(`span`, { className: `ms-label-short`, children: e ? `Kết quả` : `Ván mới` }),
        ],
      }),
    ],
  });
}
function Oe({ session: e, pick: t, setPick: n }) {
  let { phase: r, me: i, prompt: a, secret: o } = e;
  if (!i?.inGame || !i.alive)
    return a === `hunter`
      ? (0, G.jsx)(Ae, { session: e, pick: t })
      : a === `badge`
        ? (0, G.jsx)(ke, { session: e, pick: t })
        : null;
  if (r === `night` && a) {
    let t = o?.curseArmed ?? null,
      n = o?.igniteArmed ?? null;
    return (0, G.jsxs)(G.Fragment, {
      children: [
        n !== null &&
          (0, G.jsx)(`button`, {
            type: `button`,
            className: `btn game-btn${n ? ` btn--primary` : ``}`,
            "aria-pressed": n,
            disabled: !n && !o?.doused.length,
            onClick: () => e.ignite(!n),
            children: n ? `Hủy châm lửa` : `Châm lửa`,
          }),
        t !== null &&
          (0, G.jsx)(`button`, {
            type: `button`,
            className: `btn game-btn${t ? ` btn--primary` : ``}`,
            "aria-pressed": t,
            onClick: () => e.curse(!t),
            children: t ? `Hủy nguyền` : `Nguyền`,
          }),
        o?.target || o?.cupidPicks.length || o?.detectivePicks.length
          ? (0, G.jsx)(`button`, {
              type: `button`,
              className: `btn game-btn`,
              onClick: () => e.nightTarget(null),
              children: `Bỏ chọn`,
            })
          : null,
      ],
    });
  }
  if (r === `witch` && a === `witch`) {
    let r = o?.potions ?? { heal: !1, poison: !1 },
      i = o?.witchVictim ?? null,
      a = o?.witchChoice ?? { heal: !1, poison: null };
    return (0, G.jsxs)(G.Fragment, {
      children: [
        (0, G.jsx)(`button`, {
          type: `button`,
          className: `btn game-btn${a.heal ? ` btn--primary` : ``}`,
          "aria-pressed": a.heal,
          disabled: !r.heal || !i,
          onClick: () => {
            (n({ ...t, poisoning: !1 }), e.witch(!a.heal, null));
          },
          children: `Cứu`,
        }),
        (0, G.jsx)(`button`, {
          type: `button`,
          className: `btn game-btn${t.poisoning || a.poison ? ` btn--primary` : ``}`,
          "aria-pressed": t.poisoning || !!a.poison,
          disabled: !r.poison,
          onClick: () => {
            (a.poison && e.witch(!1, null), n({ ...t, poisoning: !t.poisoning && !a.poison }));
          },
          children: `Đầu độc`,
        }),
        (a.heal || a.poison) &&
          (0, G.jsx)(`button`, {
            type: `button`,
            className: `btn game-btn`,
            onClick: () => {
              (n({ ...t, poisoning: !1 }), e.witch(!1, null));
            },
            children: `Không làm gì`,
          }),
      ],
    });
  }
  if (r === `hunter` && a === `hunter`) return (0, G.jsx)(Ae, { session: e, pick: t });
  if (r === `day`) {
    let t = e.villagers.filter((e) => e.inGame && e.alive),
      n = t.filter((e) => e.readyToVote).length,
      r = Math.floor(t.length / 2) + 1;
    return (0, G.jsxs)(`button`, {
      type: `button`,
      className: `btn game-btn${i.readyToVote ? `` : ` btn--primary`}`,
      "aria-pressed": i.readyToVote,
      onClick: () => e.readyToVote(!i.readyToVote),
      children: [i.readyToVote ? `Hủy` : `Bỏ phiếu ngay`, ` (`, n, `/`, r, `)`],
    });
  }
  return r === `vote` || r === `election`
    ? (0, G.jsx)(`button`, {
        type: `button`,
        className: `btn game-btn${i.ballot === `skip` ? `` : ` btn--primary`}`,
        "aria-pressed": i.ballot === `skip`,
        onClick: () => e.vote(i.ballot === `skip` ? null : `skip`),
        children: r === `election` ? `Không bầu` : `Bỏ qua`,
      })
    : null;
}
function ke({ session: e, pick: t }) {
  return (0, G.jsxs)(G.Fragment, {
    children: [
      (0, G.jsx)(`button`, {
        type: `button`,
        className: `btn btn--primary game-btn`,
        disabled: !t.aim,
        onClick: () => e.passBadge(t.aim),
        children: `Trao`,
      }),
      (0, G.jsx)(`button`, {
        type: `button`,
        className: `btn game-btn`,
        onClick: () => e.passBadge(null),
        children: `Không trao`,
      }),
    ],
  });
}
function Ae({ session: e, pick: t }) {
  return (0, G.jsxs)(G.Fragment, {
    children: [
      (0, G.jsx)(`button`, {
        type: `button`,
        className: `btn btn--primary game-btn`,
        disabled: !t.aim,
        onClick: () => e.shoot(t.aim),
        children: `Bắn`,
      }),
      (0, G.jsx)(`button`, {
        type: `button`,
        className: `btn game-btn`,
        onClick: () => e.shoot(null),
        children: `Không bắn`,
      }),
    ],
  });
}
function K(e) {
  return !e.winnerTeam || !e.me?.inGame ? null : e.me.winner ? `won` : `lost`;
}
function je(e) {
  return { side: e.winnerTeam ?? `draw`, cheer: e.winnerTeam !== null && K(e) !== `lost` };
}
function Me(e, t) {
  let n = new Set(
    e
      .filter((e) => e.inGame && e.alive && t.some((t) => t.seat === e.seat && !t.alive))
      .map(({ seat: e }) => e),
  );
  return n.size > 0 ? e.map((e) => (n.has(e.seat) ? { ...e, alive: !1 } : e)) : null;
}
function Ne(e, t, n, r, i) {
  if (!e || !t) return null;
  let a = Pe(e, t, r, i),
    o = (e, t) => {
      let n = a ?? { title: e, empty: null, status: [], rows: [], count: 0 };
      a = { ...n, status: [t, ...n.status], count: n.count + 1 };
    };
  (n &&
    e !== `giao-chu` &&
    t.cult.includes(n) &&
    o(`Giáo phái`, { lead: `Bạn thắng cùng giáo phái, không còn theo phe cũ` }),
    n &&
      e !== `phong-hoa` &&
      t.doused.includes(n) &&
      o(`Tẩm xăng`, { lead: `Bạn đã bị tẩm xăng` }));
  let s = n && t.lovers.includes(n) ? t.lovers.find((e) => e !== n) : void 0;
  return (s && o(`Đôi tình nhân`, { lead: `Bạn đang yêu`, names: [r(s)] }), a);
}
function Pe(e, t, n, r) {
  let i = (e, t, n, r = []) => ({ title: e, empty: t, status: r, rows: n, count: n.length }),
    a = (e, r, i) =>
      t.notes
        .filter((t) => t.kind === e)
        .map((e) =>
          e.targets.length
            ? { night: e.day, lead: r, names: e.targets.map(n) }
            : { night: e.day, lead: i, names: [] },
        );
  switch (e) {
    case `tien-tri`:
      return i(
        `Kết quả soi`,
        `Chưa soi ai.`,
        t.seerLog.map(({ seat: e, wolf: t, night: r }) => ({
          night: r,
          names: [n(e)],
          answer: { text: t ? `là Sói` : `không phải Sói`, tone: t ? `bad` : `good` },
        })),
      );
    case `tham-tu`:
      return i(
        `Kết quả điều tra`,
        `Chưa điều tra ai.`,
        t.detectiveResults.map(({ seats: e, same: t, night: r }) => ({
          night: r,
          names: e.map(n),
          answer: { text: t ? `cùng phe` : `khác phe`, tone: t ? `good` : `bad` },
        })),
      );
    case `phu-thuy`: {
      let e = new Set(t.notes.filter((e) => e.kind === `heal`).map((e) => e.day)),
        r = t.notes.flatMap((t) => {
          let [r] = t.targets;
          if (t.kind === `bite`) {
            if (!r) return [{ night: t.day, lead: `Sói không cắn ai`, names: [] }];
            let i = e.has(t.day) ? { answer: { text: `đã cứu`, tone: `good` } } : {};
            return [{ night: t.day, lead: `Sói cắn`, names: [n(r)], ...i }];
          }
          return t.kind === `poison` && r ? [{ night: t.day, lead: `Đầu độc`, names: [n(r)] }] : [];
        }),
        a = (e, t) => ({
          lead: e,
          answer: { text: t ? `còn` : `đã dùng`, tone: t ? `good` : `info` },
        });
      return i(
        `Đêm của bạn`,
        `Chưa có đêm nào.`,
        r,
        t.potions ? [a(`Bình cứu`, t.potions.heal), a(`Bình độc`, t.potions.poison)] : [],
      );
    }
    case `bao-ve`:
      return i(`Đã bảo vệ`, `Chưa bảo vệ ai.`, a(`guard`, `Bảo vệ`, `Không bảo vệ ai`));
    case `phap-su-cam`:
      return i(`Đã yểm bùa`, `Chưa yểm bùa ai.`, a(`silence`, `Yểm bùa`, `Không yểm bùa ai`));
    case `than-tinh-yeu`:
      return i(`Đã ghép đôi`, `Chưa ghép đôi ai.`, a(`pair`, `Ghép đôi`, `Không ghép đôi ai`));
    case `giao-chu`: {
      let e = t.notes
          .filter((e) => e.kind === `recruit`)
          .map((e) =>
            e.targets.length
              ? {
                  night: e.day,
                  lead: `Thu nạp`,
                  names: e.targets.map(n),
                  answer: e.joined
                    ? { text: `đã vào`, tone: `good` }
                    : { text: `không được`, tone: `bad` },
                }
              : { night: e.day, lead: `Không thu nạp ai`, names: [] },
          ),
        r = t.cult.slice(1);
      return i(
        `Giáo phái`,
        `Chưa thu nạp ai.`,
        e,
        r.length ? [{ lead: `Tín đồ`, names: r.map(n) }] : [],
      );
    }
    case `phong-hoa`:
      return i(
        `Đêm của bạn`,
        `Chưa tẩm xăng ai.`,
        t.notes.flatMap((e) =>
          e.kind === `douse`
            ? [
                e.targets.length
                  ? { night: e.day, lead: `Tẩm xăng`, names: e.targets.map(n) }
                  : { night: e.day, lead: `Không tẩm xăng ai`, names: [] },
              ]
            : e.kind === `ignite`
              ? [
                  {
                    night: e.day,
                    lead: e.targets.length ? `Châm lửa, thiêu` : `Châm lửa, không ai bị thiêu`,
                    names: e.targets.map(n),
                  },
                ]
              : [],
        ),
        t.doused.length ? [{ lead: `Đang bị tẩm`, names: t.doused.map(n) }] : [],
      );
  }
  return c[e].team === `wolves` && r
    ? i(
        `Bầy đã biết`,
        `Sói Tiên tri chưa soi ai.`,
        t.wolfSeerLog.map(({ seat: e, role: t, night: r }) => ({
          night: r,
          names: [n(e)],
          answer: { text: `là ${c[t].name}`, tone: `info` },
        })),
      )
    : null;
}
function Fe({ names: e }) {
  return e.map((e, t) =>
    (0, G.jsxs)(
      `span`,
      {
        children: [
          t > 0 && ` và `,
          (0, G.jsx)(`span`, { className: `ms-night-log-name`, children: e }),
        ],
      },
      t,
    ),
  );
}
function Ie({ answer: e }) {
  return e
    ? (0, G.jsxs)(G.Fragment, {
        children: [
          ` `,
          (0, G.jsx)(`span`, {
            className: `ms-night-log-answer`,
            "data-tone": e.tone,
            children: e.text,
          }),
        ],
      })
    : null;
}
function Le({ log: e }) {
  return (0, G.jsxs)(`div`, {
    className: `ms-night-log`,
    children: [
      (0, G.jsx)(`h4`, { children: e.title }),
      e.status.length > 0 &&
        (0, G.jsx)(`ul`, {
          className: `ms-night-log-status`,
          children: e.status.map((e, t) =>
            (0, G.jsxs)(
              `li`,
              {
                children: [
                  e.lead,
                  e.names?.length
                    ? (0, G.jsxs)(G.Fragment, {
                        children: [` `, (0, G.jsx)(Fe, { names: e.names })],
                      })
                    : null,
                  (0, G.jsx)(Ie, { answer: e.answer }),
                ],
              },
              t,
            ),
          ),
        }),
      e.rows.length === 0
        ? e.empty && (0, G.jsx)(`p`, { className: `ms-night-log-none`, children: e.empty })
        : (0, G.jsx)(`ul`, {
            children: e.rows.map((e, t) =>
              (0, G.jsxs)(
                `li`,
                {
                  children: [
                    (0, G.jsxs)(`span`, {
                      className: `ms-night-log-night`,
                      children: [`Đêm `, e.night, `:`],
                    }),
                    e.lead && ` ${e.lead}`,
                    e.names.length > 0 &&
                      (0, G.jsxs)(G.Fragment, {
                        children: [` `, (0, G.jsx)(Fe, { names: e.names })],
                      }),
                    (0, G.jsx)(Ie, { answer: e.answer }),
                  ],
                },
                t,
              ),
            ),
          }),
    ],
  });
}
var q = 44,
  Re = 17,
  ze = {
    wolves: {
      shades: [`#ff9a7c`, `#ee6c58`, `#d64a44`, `#b13238`, `#8a2430`],
      craters: [
        [-6, -5, 4],
        [5, -8, 2.4],
        [7, 2, 3.4],
        [-2, 4, 2.2],
        [-9, 3, 1.8],
      ],
      crater: `#9c2b33`,
      halo: [`rgb(230 70 60 / 45%)`, `rgb(210 55 55 / 22%)`],
    },
    village: {
      shades: [`#fff6cf`, `#ffe894`, `#ffd863`, `#fbc246`, `#f0a63a`],
      craters: [],
      crater: ``,
      halo: [`rgb(255 222 120 / 55%)`, `rgb(255 200 90 / 28%)`],
    },
    cult: {
      shades: [`#2a1030`, `#230c29`, `#1c0922`, `#16071b`, `#120516`],
      craters: [],
      crater: ``,
      halo: [`#ffd0f8`, `rgb(224 92 208 / 60%)`],
    },
  };
function Be({ side: e }) {
  let t = (0, U.useRef)(null),
    n = ze[e];
  return (
    (0, U.useEffect)(() => {
      let e = t.current?.getContext(`2d`);
      if (!e || !n) return;
      e.clearRect(0, 0, q, q);
      let r = 43 / 2;
      for (let t = 0; t < q; t++)
        for (let i = 0; i < q; i++) {
          let [a, o] = [i - r, t - r],
            s = Math.hypot(a, o);
          if (s > Re) {
            let t = Math.floor((s - Re) / 2);
            if (t >= n.halo.length) continue;
            e.fillStyle = n.halo[t];
          } else if (n.craters.some(([e, t, n]) => Math.hypot(a - e, o - t) <= n))
            e.fillStyle = n.crater;
          else {
            let t = Math.hypot(a + 6, o + 7) / 26;
            e.fillStyle = n.shades[Math.min(n.shades.length - 1, Math.floor(t * n.shades.length))];
          }
          e.fillRect(i, t, 1, 1);
        }
    }, [n]),
    n
      ? (0, G.jsx)(`span`, {
          className: `ms-event-emblem`,
          "aria-hidden": `true`,
          children: (0, G.jsx)(`canvas`, { ref: t, width: q, height: q }),
        })
      : null
  );
}
var Ve = 7;
function He({
  tone: e,
  title: t,
  subtitle: n,
  people: r = [],
  cards: i,
  finale: a,
  outcome: o,
  small: s = !1,
}) {
  return (0, G.jsx)(`div`, {
    className: `ms-event`,
    "data-tone": e,
    "data-finale": a,
    "data-outcome": o ?? void 0,
    role: `status`,
    "aria-live": `assertive`,
    children: (0, G.jsxs)(`div`, {
      className: `ms-event-band`,
      children: [
        a && (0, G.jsx)(Be, { side: a }),
        (0, G.jsx)(`h2`, { className: `ms-event-title`, children: t }),
        n && (0, G.jsx)(`p`, { className: `ms-event-subtitle`, children: n }),
        r.length > 0 &&
          (0, G.jsx)(`ul`, {
            className: `ms-event-people`,
            "data-crowd": r.length >= Ve ? (s ? `small` : `wide`) : void 0,
            children: r.map((e, t) =>
              (0, G.jsxs)(
                `li`,
                {
                  className: `ms-event-person`,
                  style: { "--ms-event-index": t },
                  children: [
                    (0, G.jsxs)(`span`, {
                      className: `ms-event-face`,
                      "data-card": (i && e.role) || void 0,
                      children: [
                        i &&
                          e.role &&
                          (0, G.jsx)(`img`, {
                            className: `ms-event-card`,
                            src: i.files[e.role],
                            alt: ``,
                            draggable: !1,
                          }),
                        (0, G.jsx)(ae, {
                          className: `ms-event-avatar`,
                          seed: e.avatar,
                          fallback: e.name.charAt(0).toUpperCase(),
                        }),
                      ],
                    }),
                    (0, G.jsx)(`span`, { className: `ms-event-name`, children: e.name }),
                    e.role &&
                      (0, G.jsx)(`span`, { className: `ms-event-role`, children: c[e.role].name }),
                  ],
                },
                e.id,
              ),
            ),
          }),
      ],
    }),
  });
}
function Ue({ role: e, cards: t, onClose: n, children: r, below: i }) {
  let a = c[e];
  return (0, G.jsxs)(k, {
    open: !0,
    onClose: n,
    label: a.name,
    size: `sm`,
    footerOnlyCloses: !0,
    footer: (0, G.jsx)(`div`, {
      className: `modal-actions modal-actions--single`,
      children: (0, G.jsx)(`button`, {
        type: `button`,
        className: `btn`,
        onClick: n,
        children: `Đóng`,
      }),
    }),
    children: [
      (0, G.jsxs)(`div`, {
        className: `ms-role-detail`,
        children: [
          (0, G.jsx)(`img`, { src: t.files[e], alt: ``, width: t.width * 2, height: t.height * 2 }),
          (0, G.jsxs)(`div`, {
            className: `ms-role-detail-text`,
            children: [
              (0, G.jsx)(`h3`, { className: `ms-role-detail-name`, children: a.name }),
              (0, G.jsx)(`p`, { className: `ms-role-detail-team`, children: p[a.team] }),
              (0, G.jsx)(`p`, { children: a.summary }),
              r,
            ],
          }),
        ],
      }),
      i,
    ],
  });
}
var We = 450,
  Ge = (e, t) => l.every((n) => e[n] === t[n]),
  Ke = (e) => o.includes(e);
function qe({ session: e, cards: t, bubbles: n }) {
  return (0, G.jsxs)(`div`, {
    className: `ms-lobby`,
    children: [
      (0, G.jsx)(le, {
        session: e,
        bubbles: n,
        matchXp: !0,
        startBlockedReason: d(e.players.length, e.settings.roles),
      }),
      (0, G.jsx)(Je, { session: e, cards: t }),
    ],
  });
}
function Je({ session: e, cards: n }) {
  let r = !!(e.sessionId && e.sessionId === e.ownerSessionId),
    { settings: i } = e,
    a = e.players.length,
    [o, s] = (0, U.useState)(null),
    u = (0, U.useRef)(null);
  (0, U.useEffect)(
    () => () => {
      u.current && clearTimeout(u.current);
    },
    [],
  );
  let f = o !== null && !Ge(o, i.roles),
    p = o && f ? o : i.roles,
    m = (t) => {
      (s(t),
        u.current && clearTimeout(u.current),
        (u.current = setTimeout(() => {
          ((u.current = null), e.updateSettings({ ...i, roles: t, autoRoles: !1 }));
        }, We)));
    },
    h = t(p),
    g = d(a, p),
    _ = (e) => h < 14 && (!Ke(e) || p[e] < 1),
    v = (e) => (e === `soi` ? p[e] > 1 : p[e] > 0),
    y = (e) => {
      _(e) && m({ ...p, [e]: p[e] + 1 });
    },
    b = (e) => {
      v(e) && m({ ...p, [e]: p[e] - 1 });
    },
    [x, S] = (0, U.useState)(null),
    C = [...l].sort((e, t) => p[t] - p[e]);
  return (0, G.jsxs)(`section`, {
    className: `ms-panel ms-roles`,
    "aria-label": `Các vai trò`,
    children: [
      (0, G.jsxs)(`header`, {
        className: `ms-panel-head`,
        children: [
          (0, G.jsx)(`h3`, { children: `Các vai trò` }),
          (0, G.jsxs)(`span`, {
            className: `ms-panel-count`,
            "data-ok": g === null || void 0,
            children: [h, `/`, a],
          }),
        ],
      }),
      (0, G.jsx)(`ul`, {
        className: `ms-role-grid`,
        children: C.map((e) =>
          (0, G.jsx)(
            `li`,
            { children: (0, G.jsx)(Ye, { role: e, cards: n, count: p[e], onClick: () => S(e) }) },
            e,
          ),
        ),
      }),
      g && (0, G.jsx)(`p`, { className: `ms-roles-problem`, children: g }),
      x &&
        (0, G.jsx)(Ue, {
          role: x,
          cards: n,
          onClose: () => S(null),
          children:
            r &&
            (0, G.jsxs)(`div`, {
              className: `ms-role-stepper`,
              role: `group`,
              "aria-label": `Số ${c[x].name} trong ván`,
              children: [
                (0, G.jsx)(`button`, {
                  type: `button`,
                  "aria-label": `Bớt một`,
                  disabled: !v(x),
                  onClick: () => b(x),
                  children: `−`,
                }),
                (0, G.jsx)(`output`, { "aria-live": `polite`, children: p[x] }),
                (0, G.jsx)(`button`, {
                  type: `button`,
                  "aria-label": `Thêm một`,
                  disabled: !_(x),
                  onClick: () => y(x),
                  children: `+`,
                }),
              ],
            }),
        }),
    ],
  });
}
function Ye({ role: e, cards: t, count: n, onClick: r }) {
  let i = c[e].name;
  return (0, G.jsxs)(`button`, {
    type: `button`,
    className: `ms-role-card`,
    title: i,
    "aria-label": n > 0 ? `${i} ×${n}` : `${i} (không có trong ván)`,
    "data-off": n === 0 || void 0,
    onClick: r,
    children: [
      (0, G.jsx)(`img`, {
        src: t.files[e],
        alt: ``,
        width: t.width,
        height: t.height,
        draggable: !1,
      }),
      (0, G.jsx)(`span`, { className: `ms-role-label`, "aria-hidden": `true`, children: i }),
      n > 1 &&
        (0, G.jsxs)(`span`, {
          className: `ms-role-count`,
          "aria-hidden": `true`,
          children: [`×`, n],
        }),
    ],
  });
}
var Xe = 3e3;
function Ze({ role: e, cards: t, bottom: n, onDetail: r, news: i = 0 }) {
  let [a, o] = (0, U.useState)(!1);
  return (
    (0, U.useEffect)(() => {
      if (!a) return;
      let e = window.setTimeout(() => o(!1), Xe);
      return () => window.clearTimeout(e);
    }, [a]),
    (0, G.jsxs)(`button`, {
      type: `button`,
      className: `ms-my-card`,
      "data-up": a || void 0,
      style: { bottom: n },
      "aria-label": `${a ? `Vai của bạn: ${c[e].name}. Chạm để xem chi tiết` : `Xem vai của bạn`}${i > 0 ? `, ${i} kết quả mới` : ``}`,
      title: a ? `Xem chi tiết` : `Xem vai của bạn`,
      onClick: () => (a ? r() : o(!0)),
      children: [
        (0, G.jsxs)(`span`, {
          className: `ms-my-card-flip`,
          children: [
            (0, G.jsx)(`img`, {
              className: `ms-my-card-face`,
              src: t.back,
              alt: ``,
              draggable: !1,
            }),
            (0, G.jsx)(`img`, {
              className: `ms-my-card-face ms-my-card-front`,
              src: t.files[e],
              alt: ``,
              draggable: !1,
            }),
          ],
        }),
        i > 0 && (0, G.jsx)(`span`, { className: `ms-my-card-news`, "aria-hidden": `true` }),
      ],
    })
  );
}
var Qe = {
    pair: { role: `than-tinh-yeu`, verb: `ghép đôi`, nobody: `không ghép đôi ai` },
    bite: { role: `soi`, verb: `cắn`, nobody: `không cắn ai` },
    guard: { role: `bao-ve`, verb: `bảo vệ`, nobody: `không bảo vệ ai` },
    seer: { role: `tien-tri`, verb: `soi`, nobody: `không soi ai` },
    wolfseer: { role: `soi-tien-tri`, verb: `soi`, nobody: `không soi ai` },
    detective: { role: `tham-tu`, verb: `điều tra`, nobody: `không điều tra ai` },
    seance: { role: `thay-dong`, verb: `gọi hồn`, nobody: `không gọi hồn ai` },
    silence: { role: `phap-su-cam`, verb: `yểm bùa câm`, nobody: `không yểm bùa ai` },
    recruit: { role: `giao-chu`, verb: `thu nạp`, nobody: `không thu nạp ai` },
    douse: { role: `phong-hoa`, verb: `tẩm xăng`, nobody: `không tẩm xăng ai` },
    ignite: { role: `phong-hoa`, verb: `châm lửa thiêu`, nobody: `châm lửa, không ai bị thiêu` },
    heal: { role: `phu-thuy`, verb: `cứu`, nobody: `không cứu ai` },
    poison: { role: `phu-thuy`, verb: `đầu độc`, nobody: `không đầu độc ai` },
    turned: { role: `soi-nguyen`, verb: `nguyền`, nobody: `không nguyền ai`, after: ` thành Sói` },
    shot: { role: `tho-san`, verb: `bắn`, nobody: `không bắn ai` },
  },
  $e = {
    wolves: ` bị loại (bị Sói cắn)`,
    poison: ` bị loại (trúng độc)`,
    fire: ` bị loại (bị thiêu)`,
    heartbreak: ` bị loại theo người yêu`,
    left: ` rời làng`,
    hanged: ` bị trục xuất`,
    hunter: ` bị bắn`,
  };
function et(e) {
  let t = (t) => {
      let r = e.roles[t];
      return { seat: t, name: e.names[t] ?? n(t), team: r ? c[r].team : null };
    },
    r = (e, n = `, `) => e.flatMap((e, r) => (r === 0 ? [t(e)] : [n, t(e)])),
    i = [],
    a = [],
    o = () => {
      let e = i.at(-1);
      if (!e || a.length === 0) return;
      let n = new Map(),
        o = [];
      for (let e of a) {
        let [t] = e.targets;
        t ? n.set(t, [...(n.get(t) ?? []), ...e.actors]) : o.push(...e.actors);
      }
      for (let [i, a] of n)
        e.rows.push({ kind: `vote`, role: null, parts: [...r(a), ` → `, t(i)], note: null });
      let s = a[0].kind === `chiefvote` ? ` không bầu ai` : ` bỏ qua`;
      (o.length > 0 && e.rows.push({ kind: `vote`, role: null, parts: [...r(o), s], note: null }),
        (a = []));
    };
  for (let n of e.events) {
    let e = `${n.time}:${n.day}`;
    if (i.at(-1)?.key !== e) {
      o();
      let t = n.time === `night` ? `Đêm ${n.day}` : n.day === 0 ? `Đầu ván` : `Ngày ${n.day}`;
      i.push({ key: e, title: t, time: n.time, rows: [] });
    }
    if (n.kind === `vote` || n.kind === `chiefvote`) {
      a.push(n);
      continue;
    }
    (o(), i.at(-1).rows.push(tt(n, t, r)));
  }
  return (o(), i);
}
function tt(e, t, n) {
  let [r] = e.targets;
  switch (e.kind) {
    case `death`:
      return {
        kind: `death`,
        role: null,
        parts: r ? [t(r), $e[e.cause ?? `wolves`]] : [],
        note: null,
      };
    case `verdict`:
      return r
        ? { kind: `verdict`, role: null, parts: [`Trục xuất `, t(r)], note: null }
        : { kind: `verdict`, role: null, parts: [`Không ai bị trục xuất`], note: null };
    case `chief`:
      return {
        kind: `chief`,
        role: null,
        parts: r ? [t(r), ` được bầu làm Trưởng làng`] : [`Không ai được bầu làm Trưởng làng`],
        note: null,
      };
    case `badge`: {
      let n = e.actors[0];
      return n
        ? {
            kind: `chief`,
            role: null,
            parts: r
              ? [t(n), ` trao Trưởng làng cho `, t(r)]
              : [t(n), ` không trao Trưởng làng cho ai`],
            note: null,
          }
        : { kind: `chief`, role: null, parts: [], note: null };
    }
    case `elder`:
      return {
        kind: `act`,
        role: `gia-lang`,
        parts: r ? [t(r), ` sống sót sau khi bị cắn`] : [],
        note: null,
      };
  }
  let i = Qe[e.kind],
    a = n(e.actors);
  if (!r) return { kind: `act`, role: i.role, parts: [...a, ` ${i.nobody}`], note: null };
  let o = n(e.targets, e.kind === `pair` || e.kind === `detective` ? ` và ` : `, `);
  return {
    kind: `act`,
    role: i.role,
    parts: [...a, ` ${i.verb} `, ...o, i.after ?? ``].filter((e) => e !== ``),
    note: J(e),
  };
}
function J(e) {
  return e.kind === `seer` && e.wolf !== void 0
    ? { text: e.wolf ? `Sói!` : `Không phải Sói`, wolf: e.wolf }
    : e.kind === `wolfseer` && e.role
      ? { text: c[e.role].name, wolf: !1 }
      : e.kind === `detective` && e.same !== void 0
        ? { text: e.same ? `Cùng phe` : `Khác phe`, wolf: !e.same }
        : e.kind === `recruit` && e.joined !== void 0
          ? { text: e.joined ? `Đã vào` : `Không được`, wolf: !e.joined }
          : null;
}
function nt({ record: e, cards: t, winner: n, onClose: r }) {
  let i = (0, U.useMemo)(() => et(e), [e]);
  return (0, G.jsxs)(k, {
    open: !0,
    onClose: r,
    label: `Diễn biến ván`,
    size: `lg`,
    footerOnlyCloses: !0,
    footer: (0, G.jsx)(`div`, {
      className: `modal-actions modal-actions--single`,
      children: (0, G.jsx)(`button`, {
        type: `button`,
        className: `btn`,
        onClick: r,
        children: `Đóng`,
      }),
    }),
    children: [
      (0, G.jsxs)(`header`, {
        className: `ms-record-head`,
        children: [
          n
            ? (0, G.jsxs)(`p`, {
                className: `ms-record-winner`,
                "data-team": n,
                children: [s[n], ` thắng`],
              })
            : (0, G.jsx)(`p`, { className: `ms-record-winner`, children: `Hòa` }),
          (0, G.jsx)(`h3`, { children: `Diễn biến` }),
        ],
      }),
      i.map((e) =>
        (0, G.jsxs)(
          `section`,
          {
            className: `ms-record-section`,
            "data-time": e.time,
            "aria-label": e.title,
            children: [
              (0, G.jsx)(`h4`, { children: e.title }),
              (0, G.jsx)(`ul`, {
                children: e.rows.map((e, n) => (0, G.jsx)(rt, { row: e, cards: t }, n)),
              }),
            ],
          },
          e.key,
        ),
      ),
    ],
  });
}
function rt({ row: e, cards: t }) {
  let n = e.kind === `death` || (e.kind === `verdict` && e.parts.length > 1);
  return (0, G.jsxs)(`li`, {
    className: `ms-record-row`,
    "data-kind": e.kind,
    "data-deadly": n || void 0,
    children: [
      (0, G.jsx)(`span`, {
        className: `ms-record-mark`,
        "aria-hidden": `true`,
        children: e.role
          ? (0, G.jsx)(`img`, {
              src: t.files[e.role],
              alt: ``,
              width: 22,
              height: 34,
              draggable: !1,
            })
          : n
            ? (0, G.jsx)(E, { src: ve, size: 12, pixelated: !0 })
            : null,
      }),
      (0, G.jsxs)(`span`, {
        className: `ms-record-text`,
        children: [
          e.parts.map((e, t) =>
            typeof e == `string`
              ? (0, G.jsx)(U.Fragment, { children: e }, t)
              : (0, G.jsx)(
                  `b`,
                  { className: `ms-record-name`, "data-team": e.team ?? void 0, children: e.name },
                  t,
                ),
          ),
          e.note &&
            (0, G.jsxs)(G.Fragment, {
              children: [
                `: `,
                (0, G.jsx)(`em`, {
                  className: `ms-record-note`,
                  "data-wolf": e.note.wolf || void 0,
                  children: e.note.text,
                }),
              ],
            }),
        ],
      }),
    ],
  });
}
var it = {
    wolves: { dark: 0.85, tint: 13652570, tintShare: 0.5, fire: 1, drift: null, eyes: !0 },
    village: { dark: 0, tint: 16773320, tintShare: 0.3, shine: 0.16, fire: 1, drift: null },
    fool: { dark: 0.25, tint: 16765562, tintShare: 0.25, shine: 0.06, fire: 1, drift: null },
    lovers: {
      dark: 0.45,
      tint: 16751808,
      tintShare: 0.4,
      fire: 1,
      drift: { colors: [16743080, 16755142, 15226239], texture: `heart`, count: 16 },
    },
    cult: {
      dark: 0.8,
      tint: 12083400,
      tintShare: 0.5,
      fire: 1,
      drift: { colors: [14703824, 15764196, 10112960], texture: `dot`, count: 26 },
    },
    arsonist: {
      dark: 0.6,
      tint: 16747082,
      tintShare: 0.5,
      fire: 1.9,
      drift: { colors: [16754253, 16743214, 16309386, 13649194], texture: `dot`, count: 34 },
    },
    draw: {
      dark: 0.6,
      tint: 10133676,
      tintShare: 0.5,
      fire: 0.4,
      drift: { colors: [9146524, 11843778, 6975356], texture: `dot`, count: 26, falls: !0 },
    },
  },
  at = `ma-soi:finale-dot`,
  ot = `ma-soi:finale-heart`,
  st = `ma-soi:finale-eyes`,
  ct = [`.##.##.`, `#######`, `#######`, `.#####.`, `..###..`, `...#...`],
  lt = [`#.......#`, `###...###`, `.##...##.`],
  Y = [
    { x: 0.07, y: 0.3, at: 500 },
    { x: 0.92, y: 0.24, at: 800 },
    { x: 0.05, y: 0.62, at: 1150 },
    { x: 0.95, y: 0.56, at: 1350 },
    { x: 0.24, y: 0.15, at: 1700 },
    { x: 0.76, y: 0.14, at: 1900 },
    { x: 0.12, y: 0.86, at: 2200 },
    { x: 0.89, y: 0.83, at: 2400 },
  ],
  ut = [500, 1500, 2700],
  dt = 15,
  ft = class {
    scene;
    drifters = [];
    eyes = [];
    waves = [];
    scraps = [];
    side = null;
    startedAt = 0;
    constructor(e) {
      ((this.scene = e), pt(e, at, [`#`]), pt(e, ot, ct), pt(e, st, lt));
    }
    start(e) {
      this.stop();
      let t = it[e.side];
      if (((this.side = e.side), (this.startedAt = this.scene.time.now), t.drift)) {
        let { colors: e, texture: n, count: r } = t.drift;
        this.drifters = Array.from({ length: r }, (t, i) => ({
          image: this.scene.add
            .image(0, 0, n === `heart` ? ot : at)
            .setTint(e[i % e.length])
            .setDepth(dt)
            .setVisible(!1),
          x: (i + Math.random()) / r,
          phase: Math.random(),
          speed: 0.09 + Math.random() * 0.09,
          sway: 2 + Math.random() * 5,
          size: n === `dot` && i % 3 == 0 ? 2 : 1,
        }));
      }
      (t.eyes &&
        (this.eyes = Y.map(() =>
          this.scene.add.image(0, 0, st).setTint(16765514).setDepth(5).setVisible(!1),
        )),
        e.cheer &&
          (this.waves = ut.map((e) =>
            this.scene.time.delayedCall(e, () => {
              let { width: e, height: t } = this.scene.scale;
              this.scraps.push(
                ...N(
                  this.scene,
                  { width: e, height: t, unit: Math.max(0.6, Math.min(e, t) / 480) },
                  { depth: dt },
                ),
              );
            }),
          )));
    }
    stop() {
      this.side = null;
      for (let e of this.waves) e.remove();
      for (let e of this.scraps) e.active && e.setVisible(!1);
      for (let { image: e } of this.drifters) e.destroy();
      for (let e of this.eyes) e.destroy();
      ((this.waves = []), (this.scraps = []), (this.drifters = []), (this.eyes = []));
    }
    update(e, t) {
      if (!this.side) return;
      let { width: n, height: r } = this.scene.scale,
        i = Math.max(2, Math.round(t)),
        a = (e) => Math.round(e / i) * i,
        o = Math.max(0, e - this.startedAt),
        s = it[this.side].drift?.falls;
      for (let { image: e, x: t, phase: c, speed: l, sway: u, size: d } of this.drifters) {
        let f = (c + (o / 1e3) * l) % 1,
          p = s ? f : 1 - f;
        e.setVisible(!0)
          .setScale(i * d)
          .setPosition(a(t * n + Math.sin(o / 900 + c * 20) * u * i), a(p * r))
          .setAlpha(Math.min(1, o / 900) * Math.sin(f * Math.PI) * 0.85);
      }
      this.eyes.forEach((e, t) => {
        let s = Y[t],
          c = o - s.at,
          l = (c + t * 700) % (3400 + t * 310) < 130;
        e.setVisible(c > 0 && !l)
          .setScale(i)
          .setPosition(a(s.x * n), a(s.y * r))
          .setAlpha(Math.min(1, c / 350));
      });
    }
  };
function pt(e, t, n) {
  if (e.textures.exists(t)) return;
  let r = e.textures.createCanvas(t, n[0].length, n.length),
    i = r.getContext();
  ((i.fillStyle = `#fff`),
    n.forEach((e, t) =>
      [...e].forEach((e, n) => {
        e === `#` && i.fillRect(n, t, 1, 1);
      }),
    ),
    r.refresh(),
    r.setFilter(M.Textures.FilterMode.NEAREST));
}
var mt = `ma-soi:vignette`,
  ht = `ma-soi:puff`,
  gt = `ma-soi:beams`,
  _t = `ma-soi:firefly7`,
  vt = `ma-soi:pixel`,
  yt = 50,
  bt = 20,
  xt = 14,
  St = [
    { y: 0.3, speed: 0.012, width: 0.55, height: 0.16 },
    { y: 0.62, speed: -0.009, width: 0.7, height: 0.2 },
    { y: 0.84, speed: 0.015, width: 0.5, height: 0.14 },
    { y: 0.12, speed: -0.007, width: 0.6, height: 0.12 },
  ],
  Ct = [
    { y: 0.25, speed: 0.01, width: 0.42, height: 0.34, offset: 0 },
    { y: 0.7, speed: 0.008, width: 0.5, height: 0.38, offset: 0.55 },
    { y: 0.45, speed: 0.012, width: 0.34, height: 0.28, offset: 0.3 },
  ],
  wt = [
    { at: 0.08, width: 0.07 },
    { at: 0.24, width: 0.04 },
    { at: 0.4, width: 0.09 },
    { at: 0.62, width: 0.05 },
  ];
function Tt(e, t) {
  let n = t,
    r = () => ((n = (n * 1664525 + 1013904223) % 4294967296), n / 4294967296);
  return Array.from({ length: e }, () => ({ x: r(), y: r(), r: r() }));
}
var Et = class {
  vignette;
  fog;
  clouds;
  beams;
  fireflies;
  pollen;
  flySpots = Tt(bt, 7);
  pollenSpots = Tt(xt, 19);
  width = 1;
  height = 1;
  pixel = 2;
  lastStep = -1 / 0;
  lastDark = -1;
  constructor(e) {
    (Ot(e),
      (this.clouds = Ct.map(() => e.add.image(0, 0, ht).setTint(0).setDepth(1))),
      (this.beams = e.add
        .image(0, 0, gt)
        .setOrigin(0)
        .setDepth(1.5)
        .setBlendMode(M.BlendModes.ADD)),
      (this.vignette = e.add.image(0, 0, mt).setOrigin(0).setDepth(1.6)),
      (this.fog = St.map(() => e.add.image(0, 0, ht).setTint(12109020).setDepth(4))),
      (this.fireflies = this.flySpots.map(() =>
        e.add
          .image(0, 0, _t)
          .setOrigin(3 / 7)
          .setDepth(4.5)
          .setBlendMode(M.BlendModes.ADD),
      )),
      (this.pollen = this.pollenSpots.map(() =>
        e.add.image(0, 0, vt).setTint(16773560).setDepth(4.5),
      )));
  }
  place(e, t, n) {
    ((this.width = e),
      (this.height = t),
      (this.pixel = Math.max(2, Math.round(n))),
      this.vignette.setDisplaySize(e, t),
      this.beams.setDisplaySize(e, t),
      St.forEach((n, r) => this.fog[r].setDisplaySize(e * n.width, t * n.height)),
      Ct.forEach((n, r) => this.clouds[r].setDisplaySize(e * n.width, t * n.height)));
    for (let e of this.fireflies) e.setScale(this.pixel);
    for (let e of this.pollen) e.setScale(this.pixel);
    ((this.lastStep = -1 / 0), (this.lastDark = -1));
  }
  update(e, t, n) {
    if (n ? t === this.lastDark : e - this.lastStep < yt) return;
    ((this.lastStep = e), (this.lastDark = t));
    let { width: r, height: i, pixel: a } = this,
      o = 1 - t,
      s = n ? 0 : e / 1e3,
      c = t > 0.05,
      l = o > 0.05,
      u = (e) => Math.round(e / a) * a;
    (this.vignette.setVisible(c).setAlpha(t * 0.75),
      St.forEach((e, n) => {
        let o = this.fog[n].setVisible(c);
        if (!c) return;
        let l = r * (1 + e.width),
          u = (((((n * 0.37 + s * e.speed) * r) % l) + l) % l) - (r * e.width) / 2;
        o.setPosition(u, i * e.y + Math.sin(s / 3 + n) * a * 2).setAlpha(t * 0.16);
      }));
    let d = M.Math.Clamp((t - 0.4) / 0.5, 0, 1);
    (this.flySpots.forEach((e, t) => {
      let o = this.fireflies[t],
        c = 3 + e.r * 4,
        l = s + e.y * 17 + t * 2.3,
        f = Math.floor(l / c),
        p = l - f * c,
        m =
          ((f * 7919 + t * 104729) % 97) / 97 < 0.3
            ? 0
            : p < 0.3
              ? p / 0.3
              : p < 1.1
                ? (1 - (p - 0.3) / 0.8) ** 2
                : 0,
        h = (n ? 0.5 : m) * d;
      if (h < 0.03) {
        o.setVisible(!1);
        return;
      }
      let g = ((t + 0.25 + e.x * 0.5) / bt) * Math.PI * 2,
        _ = 0.7 + e.r * 0.37,
        v = Math.sin(s * (0.13 + e.r * 0.1) + t) + 0.5 * Math.sin(s * (0.31 + e.y * 0.2) + t * 3),
        y = Math.cos(s * (0.11 + e.y * 0.1) + t * 2) + 0.4 * Math.sin(s * 0.27 + t * 5),
        b = r / 2 + Math.cos(g) * _ * r * 0.5 + v * a * 7,
        x = (Math.min(p, 1.1) / 1.1) * 2,
        S = i / 2 + Math.sin(g) * _ * i * 0.5 + y * a * 5 - x * a;
      o.setVisible(!0)
        .setPosition(u(b), u(S))
        .setAlpha(h * 0.9);
    }),
      this.beams
        .setVisible(l)
        .setAlpha(o * (n ? 0.75 : 0.55 + ((Math.sin(s / 2.4) + 1) / 2) * 0.45)),
      Ct.forEach((e, t) => {
        let n = this.clouds[t].setVisible(l);
        if (!l) return;
        let a = r * (1 + e.width),
          c = (((e.offset + s * e.speed) * r) % a) - (r * e.width) / 2;
        n.setPosition(c, i * e.y + c * 0.12).setAlpha(o * 0.14);
      }),
      this.pollenSpots.forEach((e, t) => {
        let c = this.pollen[t].setVisible(l);
        if (!l) return;
        let d = n ? e.y : (e.y + s * (0.02 + e.r * 0.02)) % 1,
          f = r * e.x + Math.sin(s * 0.7 + t) * a * 10 + d * r * 0.08;
        c.setPosition(u(f), u(d * i)).setAlpha(o * 0.55 * Math.sin(d * Math.PI));
      }));
  }
};
function Dt(e, t, n, r, i) {
  if (e.textures.exists(t)) return;
  let a = e.textures.createCanvas(t, n, r);
  (i(a.getContext()), a.refresh());
}
function Ot(e) {
  (Dt(e, mt, 256, 256, (e) => {
    let t = e.createRadialGradient(128, 128, 60, 128, 128, 182);
    (t.addColorStop(0, `rgba(4, 8, 22, 0)`),
      t.addColorStop(0.55, `rgba(4, 8, 22, 0.45)`),
      t.addColorStop(1, `rgba(4, 8, 22, 1)`),
      (e.fillStyle = t),
      e.fillRect(0, 0, 256, 256));
  }),
    Dt(e, ht, 128, 128, (e) => {
      let t = e.createRadialGradient(64, 64, 0, 64, 64, 64);
      (t.addColorStop(0, `rgba(255, 255, 255, 1)`),
        t.addColorStop(0.6, `rgba(255, 255, 255, 0.5)`),
        t.addColorStop(1, `rgba(255, 255, 255, 0)`),
        (e.fillStyle = t),
        e.fillRect(0, 0, 128, 128));
    }));
  let [t, n] = [320, 180];
  (Dt(e, gt, t, n, (e) => {
    e.fillStyle = `rgba(255, 240, 192, 0.055)`;
    for (let r of wt) {
      let i = t * r.at,
        a = t * r.width,
        o = n * 1.1;
      (e.beginPath(),
        e.moveTo(i, 0),
        e.lineTo(i + a, 0),
        e.lineTo(i + a * 1.6 + o * 0.55, o),
        e.lineTo(i + o * 0.55, o),
        e.closePath(),
        e.fill());
    }
  }),
    Dt(e, _t, 7, 7, (e) => {
      let t = e.createImageData(7, 7);
      for (let e = 0; e < 7; e++)
        for (let n = 0; n < 7; n++) {
          let r = Math.hypot(n - 3, e - 3),
            i =
              r < 0.5
                ? 1
                : r < 1.5
                  ? r < 1.1
                    ? 0.6
                    : 0.42
                  : 0.32 * Math.max(0, 1 - (r - 1.5) / 2.9) ** 1.5,
            a = r < 0.5,
            o = (e * 7 + n) * 4;
          ((t.data[o] = a ? 236 : 196),
            (t.data[o + 1] = 255),
            (t.data[o + 2] = a ? 190 : 92),
            (t.data[o + 3] = Math.round(i * 255)));
        }
      e.putImageData(t, 0, 0);
    }),
    Dt(e, vt, 1, 1, (e) => {
      ((e.fillStyle = `#fff`), e.fillRect(0, 0, 1, 1));
    }));
}
var kt = 113 / 73,
  At = 8,
  jt = { width: 124, height: 92 },
  Mt = { width: 96, height: 74 },
  Nt = { width: 70, height: 64 },
  Pt = { width: 60, height: 64 },
  Ft = { width: 50, height: 52 },
  It = [0.62, 0.45, 0.3, 0.15],
  Lt = [0.75, 0.7, 0.65, 0.6, 0.55, 0.5],
  Rt = 0.94,
  zt = [1.5, 1 / 0],
  Bt = (e, t, n) => Math.max(t, Math.min(n, e));
function Vt(e, t, n, r, i = !1) {
  let a = e < t * 0.9 ? [Nt, Pt, Ft] : [jt, Mt, Nt, Pt, Ft],
    o = [
      ...(i ? Lt.map((e) => ({ scale: e, shows: Rt })) : []),
      ...It.map((e) => ({ scale: 0.5, shows: e })),
    ],
    s = i
      ? o.flatMap((e) => a.map((t) => ({ tile: t, mini: e })))
      : a.flatMap((e) => o.map((t) => ({ tile: e, mini: t })));
  for (let i of zt)
    for (let { tile: a, mini: o } of s) {
      let s = Ht(e, t, n, r, a, o, i);
      if (!Gt(s)) return s;
    }
  return Ht(e, t, n, r, a[a.length - 1], o[o.length - 1], 1 / 0);
}
function Ht(e, t, n, r, i, a, o) {
  let s = r.top,
    c = Math.max(1, t - r.top - r.bottom),
    l = Math.round(i.width * a.scale),
    u = Math.round(l * kt),
    d = i.height + u * a.shows,
    f = e / 2,
    p = s + c / 2,
    m = Math.max(0, c / 2 - At - d / 2),
    h = Math.max(0, Math.min(e / 2 - At - i.width / 2, m * o)),
    g = [];
  for (let t = 0; t < n; t++) {
    let r = Math.PI / 2 + (t * 2 * Math.PI) / n,
      o = Math.round(Bt(f + Math.cos(r) * h, At + i.width / 2, e - At - i.width / 2)),
      s = Math.round(p + Math.sin(r) * m + (d - i.height) / 2),
      c = Math.round(s - i.height / 2);
    g.push({
      x: o,
      y: s,
      cardWidth: i.width,
      cardHeight: i.height,
      info: { width: i.width, height: i.height, left: Math.round(o - i.width / 2), top: c },
      mini: { x: o, y: Math.round(c - u * a.shows + u / 2), width: l, height: u },
    });
  }
  return {
    width: e,
    height: t,
    fire: { x: f, y: p, size: Math.round(Bt(Math.min(h, m) * 0.45, 28, 120)) },
    ring: { x: f, y: p, rx: h, ry: m },
    seats: g,
  };
}
function Ut(e) {
  let { mini: t } = e;
  return [
    e.info,
    { left: t.x - t.width / 2, top: t.y - t.height / 2, width: t.width, height: t.height },
  ];
}
var Wt = (e, t) =>
  e.left + e.width <= t.left ||
  t.left + t.width <= e.left ||
  e.top + e.height <= t.top ||
  t.top + t.height <= e.top;
function Gt(e) {
  let t = e.seats.map(Ut);
  return t.some((e, n) => t.slice(n + 1).some((t) => e.some((e) => t.some((t) => !Wt(e, t)))));
}
function Kt(e, t, n) {
  let r = null,
    i = 1 / 0;
  for (let [a, o] of e.seats.entries()) {
    let e = Math.max(0, Math.abs(t - o.x) - o.cardWidth / 2),
      s = Math.max(0, Math.abs(n - o.y) - o.cardHeight / 2);
    if (e === 0 && s === 0) return a;
    let c = Math.hypot(e, s);
    e <= 6 && s <= 6 && c < i && ((r = a), (i = c));
  }
  return r;
}
var qt = { fill: !0, backgroundColor: `#0b1220` },
  Jt = {
    phase: `idle`,
    gameOver: !1,
    finale: null,
    deathCause: null,
    shooterSeat: null,
    seats: [],
    insets: { top: 0, bottom: 0 },
  },
  Yt = 30,
  Xt = {
    idle: 0.15,
    reveal: 0.55,
    night: 1,
    witch: 1,
    dawn: 0.45,
    hunter: 0.2,
    election: 0,
    elected: 0.1,
    badge: 0.2,
    day: 0,
    vote: 0.1,
    verdict: 0.25,
    ended: 0.3,
  },
  Zt = 15909198,
  Qt = 16738908,
  $t = 14698558,
  en = {
    guard: 6269183,
    seer: 12094719,
    detective: 15777888,
    cupid: 16743080,
    seance: 6481638,
    silence: 14212328,
    recruit: 14703824,
    douse: 16743214,
    heal: 7332008,
    poison: 13035594,
    shot: 16754253,
    badge: Zt,
  },
  tn = 2,
  nn = { x: 0, y: 4 },
  X = {
    log: 4403232,
    logLight: 5914664,
    logDark: 2234383,
    charred: 1906194,
    ember: 6036756,
    red: 11024682,
    orange: 14248238,
    yellow: 15771206,
    core: 16309386,
  },
  rn = [-Math.PI / 2, Math.PI / 6, (5 * Math.PI) / 6],
  an = [
    [-2, 1],
    [2, 1],
    [-1, 2],
    [1, 2],
    [0, 3],
    [-3, 0],
    [3, 0],
    [-2, -1],
    [2, -1],
    [-3, 2],
    [3, 2],
    [0, -2],
    [-1, 3],
    [1, 3],
  ],
  on = [3, 5, 7, 9, 7, 5, 3],
  sn = `back`,
  cn = `ma-soi:background`,
  Z = (e) => `ma-soi:${e}`,
  ln = 220,
  un = (e, t) => `${e}>${t}`,
  dn = class extends M.Scene {
    view = Jt;
    layout = null;
    isReady = !1;
    handlers;
    cards;
    backgroundArt;
    background;
    fire;
    arrows;
    glow;
    ambience;
    darkness = { value: Xt.idle, mood: 0, fire: 1, shine: 0 };
    moodTint = 16777215;
    finaleAir;
    darknessTween = null;
    seats = new Map();
    pulse = 0;
    artPixel = 2;
    flights = new Map();
    constructor(e, t, n) {
      (super(`MaSoiScene`), (this.handlers = e), (this.cards = t), (this.backgroundArt = n));
    }
    preload() {
      for (let e of l) this.load.image(Z(e), this.cards.files[e]);
      (this.load.image(Z(sn), this.cards.back), this.load.image(cn, this.backgroundArt.url));
    }
    create() {
      for (let e of l)
        this.cards.pixelArt && this.textures.get(Z(e)).setFilter(M.Textures.FilterMode.NEAREST);
      (this.cards.pixelArt && this.textures.get(Z(sn)).setFilter(M.Textures.FilterMode.NEAREST),
        this.backgroundArt.pixelArt &&
          this.textures.get(cn).setFilter(M.Textures.FilterMode.NEAREST),
        (this.background = this.add.image(0, 0, cn).setOrigin(0.5).setDepth(0)),
        (this.ambience = new Et(this)),
        (this.finaleAir = new ft(this)),
        (this.glow = this.add.graphics().setDepth(2).setBlendMode(M.BlendModes.ADD)),
        (this.fire = this.add.graphics().setDepth(3)),
        (this.arrows = this.add.graphics().setDepth(13)),
        this.scale.on(`resize`, () => this.renderAll()),
        this.input.on(`pointermove`, (e) => {
          let t = this.knownAt(e.x, e.y) !== null;
          this.input.setDefaultCursor(this.selectableAt(e.x, e.y) || t ? `pointer` : `default`);
        }),
        this.input.on(`pointerdown`, (e) => {
          let t = this.selectableAt(e.x, e.y),
            n = this.knownAt(e.x, e.y);
          t
            ? this.handlers.onSeatSelected(t)
            : n
              ? this.handlers.onCardInfo(n)
              : (!this.layout || Kt(this.layout, e.x, e.y) === null) && this.handlers.onEmptyTap();
        }),
        this.game.loop.setFPSLimit(Yt),
        Object.assign(this.darkness, this.lightNow()),
        this.view.finale && this.finaleAir.start({ ...this.view.finale, cheer: !1 }),
        (this.isReady = !0),
        this.renderAll());
    }
    setView(e) {
      let t = this.view;
      if (((this.view = e), this.isReady)) {
        if (
          (e.finale?.side === t.finale?.side
            ? e.phase !== t.phase && this.fadeLight()
            : (e.finale ? this.finaleAir.start(e.finale) : this.finaleAir.stop(), this.fadeLight()),
          e.seats.length !== t.seats.length || e.insets !== t.insets)
        ) {
          this.renderAll();
          return;
        }
        (e.gameOver !== t.gameOver && ((this.layout = this.villageLayout()), this.renderSky()),
          this.renderSeats(!0));
      }
    }
    update(e) {
      this.layout &&
        ((this.pulse = (Math.sin(e / 260) + 1) / 2),
        this.renderFire(e),
        this.ambience.update(e, this.darkness.value, j()),
        this.finaleAir.update(e, this.artPixel),
        this.renderMarks(),
        [...this.flights.values()].some((e) => e.progress < 1 || e.opacity < 1) &&
          this.renderVotes());
    }
    renderAll() {
      ((this.layout = this.villageLayout()), this.renderSky(), this.renderSeats(!1));
    }
    villageLayout() {
      let { seats: e, insets: t, gameOver: n } = this.view;
      return Vt(this.scale.width, this.scale.height, e.length, t, n);
    }
    lightNow() {
      let { phase: e, finale: t } = this.view;
      if (!t) return { value: Xt[e], mood: 0, fire: 1, shine: 0 };
      let n = it[t.side];
      return (
        (this.moodTint = n.tint),
        { value: n.dark, mood: n.tintShare, fire: n.fire, shine: n.shine ?? 0 }
      );
    }
    fadeLight() {
      let e = this.lightNow();
      if ((this.darknessTween?.stop(), j())) {
        (Object.assign(this.darkness, e), this.renderSky());
        return;
      }
      this.darknessTween = this.tweens.add({
        targets: this.darkness,
        ...e,
        duration: 1400,
        ease: `Sine.easeInOut`,
        onUpdate: () => this.renderSky(),
      });
    }
    renderSky() {
      let e = this.layout;
      if (!e) return;
      let { width: t, height: n, fire: r } = e,
        i = this.darkness.value,
        a = r.x - t / 2,
        o = r.y - n / 2,
        s = Math.max(
          (t + Math.abs(a) * 2) / this.background.width,
          (n + Math.abs(o) * 2 + nn.y * 4) / this.background.height,
        );
      (this.background
        .setPosition(r.x - nn.x * s, r.y - nn.y * s)
        .setScale(s)
        .setTint(mn(mn(16777215, 7438492, i), this.moodTint, this.darkness.mood)),
        (this.artPixel = s * tn),
        this.ambience.place(t, n, this.artPixel));
    }
    renderFire(e) {
      let { fire: t } = this.layout,
        n = this.artPixel,
        r = j(),
        i = this.darkness.value,
        a = this.fire.clear(),
        o = (e, r, i, o = 1) =>
          a.fillStyle(i, o).fillRect(t.x + e * n - n / 2, t.y + r * n - n / 2, n, n),
        s = (t, n) => (r ? 0.5 : (Math.sin(e / t + n) + 1) / 2),
        c = this.glow.clear();
      this.darkness.shine > 0 &&
        c
          .fillStyle(16768150, this.darkness.shine)
          .fillRect(0, 0, this.layout.width, this.layout.height);
      let l = n * (22 + s(140, 0) * 2) * Math.sqrt(this.darkness.fire);
      (c.fillStyle(16747066, 0.05 + i * 0.16).fillCircle(t.x, t.y, l),
        c.fillStyle(16757596, 0.05 + i * 0.12).fillCircle(t.x, t.y, l * 0.55),
        c.fillStyle(16765562, 0.04 + i * 0.08).fillCircle(t.x, t.y - n * 2, l * 0.28));
      for (let e of rn)
        for (let t = 1; t <= 8; t++) {
          let n = Math.round(Math.cos(e) * t),
            r = Math.round(Math.sin(e) * t * 0.9);
          (o(n, r, t > 6 ? X.charred : t > 3 ? X.log : X.logLight),
            o(
              n + Math.round(Math.sin(e)),
              r - Math.round(Math.cos(e)),
              t > 6 ? X.charred : X.logDark,
            ));
        }
      if (
        (an.forEach(([e, t], n) => {
          let r = s(70 + (n % 5) * 23, n * 1.7);
          o(e, t, r > 0.7 ? X.orange : r > 0.35 ? X.red : X.ember);
        }),
        on.forEach((t, n) => {
          let i = n - (on.length - 1) / 2,
            a = Math.max(
              1,
              Math.round(t * this.darkness.fire * (0.7 + s(90 + n * 17, n * 2.3) * 0.6)),
            ),
            c = r ? 0 : Math.round(Math.sin(e / 160 + n) * 0.6);
          for (let e = 0; e < a; e++) {
            let t = e / a,
              n =
                t > 0.8
                  ? X.red
                  : t > 0.55
                    ? X.orange
                    : Math.abs(i) <= 1 && t < 0.35
                      ? X.core
                      : X.yellow;
            o(i + (e === a - 1 ? c : 0), 1 - e, n, t > 0.8 ? 0.85 : 1);
          }
        }),
        !r)
      )
        for (let t = 0; t < 4; t++) {
          let n = (e / 1100 + t * 0.27) % 1;
          o(
            Math.round(Math.sin(t * 2.1 + n * 3) * 2),
            -6 - Math.round(n * 9),
            n < 0.5 ? X.yellow : X.orange,
            1 - n,
          );
        }
    }
    renderSeats(e) {
      let t = this.layout;
      if (!t) return;
      let n = new Set();
      (this.view.seats.forEach((r, i) => {
        let a = t.seats[i];
        if (!a) return;
        n.add(r.seat);
        let o = this.seats.get(r.seat) ?? this.createSeat(r);
        (this.seats.set(r.seat, o), this.placeSeat(o, r, a, e));
      }),
        this.launchArrows(e),
        this.renderVotes(),
        this.seats.forEach((e, t) => {
          if (n.has(t)) return;
          let r = [e.card, e.marks];
          this.tweens.killTweensOf(r);
          for (let e of r) e.destroy();
          this.seats.delete(t);
        }));
    }
    createSeat(e) {
      return {
        card: this.add.image(0, 0, Z(sn)).setDepth(10),
        marks: this.add.graphics().setDepth(12),
        face: sn,
        alive: e.alive,
      };
    }
    placeSeat(e, t, n, r) {
      let i = r && !j(),
        a = t.role ?? sn,
        { card: o } = e,
        s = n.mini;
      (o.setPosition(s.x, s.y),
        o.setVisible(a !== sn),
        e.face !== a &&
          ((e.face = a),
          i
            ? this.tweens.add({
                targets: o,
                scaleX: 0,
                duration: 140,
                ease: `Quad.easeIn`,
                onComplete: () => {
                  if (!o.scene) return;
                  o.setTexture(Z(e.face)).setDisplaySize(s.width, s.height);
                  let t = o.scaleX;
                  (o.setScale(0, o.scaleY),
                    this.tweens.add({
                      targets: o,
                      scaleX: t,
                      duration: 140,
                      ease: `Quad.easeOut`,
                    }));
                },
              })
            : o.setTexture(Z(a))),
        this.tweens.isTweening(o) || o.setDisplaySize(s.width, s.height),
        t.alive || this.view.gameOver
          ? o.clearTint().setAlpha(1)
          : o.setTint(7039610).setAlpha(0.75),
        e.alive && !t.alive && i && this.playDeath(o, n),
        (e.alive = t.alive));
    }
    playDeath(e, t) {
      let { deathCause: n, shooterSeat: r } = this.view;
      n === `shot` && r
        ? this.playShot(r, e, t)
        : n === `claws`
          ? this.playClaws(e, t)
          : n === `noose`
            ? this.playNoose(e, t)
            : this.shudder(e, t, 3);
    }
    shudder(e, t, n) {
      this.tweens.add({
        targets: e,
        x: t.x + 5,
        duration: 45,
        yoyo: !0,
        repeat: n,
        onComplete: () => e.setX(t.x),
      });
    }
    playClaws(e, t) {
      this.time.delayedCall(120, () => {
        (this.cameras.main.flash(200, 150, 20, 20),
          this.cameras.main.shake(260, 0.008),
          this.shudder(e, t, 4));
      });
    }
    playNoose(e, t) {
      let n = this.add.graphics().setDepth(16),
        r = t.y - t.cardHeight / 2,
        i = Math.max(8, t.cardWidth * 0.2),
        a = r - i;
      (n.lineStyle(Math.max(3, t.cardWidth * 0.05), 9067830, 1).lineBetween(t.x, -10, t.x, a),
        n
          .lineStyle(Math.max(3, t.cardWidth * 0.05), 11897428, 1)
          .strokeCircle(t.x, r - i / 2, i / 2),
        n.setY(-r - 20),
        this.tweens.add({
          targets: n,
          y: 0,
          duration: 520,
          ease: `Bounce.easeOut`,
          onComplete: () => {
            (this.cameras.main.shake(200, 0.006),
              this.tweens.chain({
                targets: e,
                tweens: [
                  { angle: 12, duration: 260, ease: `Sine.easeOut` },
                  { angle: -9, duration: 380, ease: `Sine.easeInOut` },
                  { angle: 6, duration: 340, ease: `Sine.easeInOut` },
                  { angle: -3, duration: 300, ease: `Sine.easeInOut` },
                  { angle: 0, duration: 260, ease: `Sine.easeIn` },
                ],
              }),
              this.tweens.add({
                targets: n,
                alpha: 0,
                delay: 2200,
                duration: 600,
                onComplete: () => n.destroy(),
              }));
          },
        }));
    }
    playShot(e, t, n) {
      let r = this.view.seats.findIndex((t) => t.seat === e),
        i = r >= 0 ? this.layout?.seats[r] : void 0,
        a = this.add.graphics().setDepth(16);
      (i &&
        (a.lineStyle(6, 16774048, 0.35).lineBetween(i.x, i.y, n.x, n.y),
        a.lineStyle(2, 16777215, 1).lineBetween(i.x, i.y, n.x, n.y)),
        this.tweens.add({
          targets: a,
          alpha: 0,
          duration: 380,
          ease: `Quad.easeIn`,
          onComplete: () => a.destroy(),
        }));
      let o = this.add.circle(n.x, n.y, n.cardWidth * 0.2, 16774048, 0.9).setDepth(16);
      (this.tweens.add({
        targets: o,
        scale: 4,
        alpha: 0,
        duration: 420,
        ease: `Cubic.easeOut`,
        onComplete: () => o.destroy(),
      }),
        this.cameras.main.flash(120, 255, 240, 200),
        this.cameras.main.shake(220, 0.012),
        this.shudder(t, n, 4));
    }
    renderMarks() {
      let e = this.layout;
      this.view.seats.forEach((t, n) => {
        let r = e.seats[n],
          i = this.seats.get(t.seat);
        if (!r || !i) return;
        let a = i.marks.clear(),
          o = r.x - r.cardWidth / 2,
          s = r.y - r.cardHeight / 2,
          c = (e, t, n, i) =>
            a
              .lineStyle(e, t, n)
              .strokeRoundedRect(o - i, s - i, r.cardWidth + i * 2, r.cardHeight + i * 2, 6);
        (t.bitten && c(4, $t, 0.2 + this.pulse * 0.8, 7),
          t.packmate && c(2, $t, 0.9, 3),
          t.selected ? c(4, Zt, 1, 5) : t.selectable && c(2, 16052193, 0.35 + this.pulse * 0.5, 4));
      });
    }
    launchArrows(e) {
      let t = !e || j(),
        n = new Set();
      for (let e of this.view.seats)
        for (let { target: r, kind: i } of fn(e)) {
          let a = un(e.seat, r);
          n.add(a);
          let o = this.flights.get(a);
          if (o && o.kind === i) {
            (o.opacity < 1 && (this.tweens.killTweensOf(o), (o.opacity = 1), (o.progress = 1)),
              (o.isMe = e.isMe));
            continue;
          }
          o && this.tweens.killTweensOf(o);
          let s = { voter: e.seat, target: r, kind: i, isMe: e.isMe, progress: +!!t, opacity: 1 };
          (this.flights.set(a, s),
            !t &&
              this.tweens.add({
                targets: s,
                progress: 1,
                duration: 320,
                ease: `Cubic.easeIn`,
                onComplete: () => {
                  (this.renderVotes(),
                    this.flights.get(a) === s &&
                      (i === `vote` || i === `wolf`) &&
                      this.voteLanded(r));
                },
              }));
        }
      for (let [e, r] of [...this.flights])
        if (!(n.has(e) || r.opacity < 1)) {
          if ((this.tweens.killTweensOf(r), t)) {
            this.flights.delete(e);
            continue;
          }
          ((r.opacity = 0.999),
            this.tweens.add({
              targets: r,
              opacity: 0,
              duration: ln,
              ease: `Quad.easeOut`,
              onComplete: () => {
                (this.flights.get(e) === r && this.flights.delete(e), this.renderVotes());
              },
            }));
        }
    }
    voteLanded(e) {
      let t = this.view.seats.findIndex((t) => t.seat === e),
        n = t >= 0 ? this.layout?.seats[t] : void 0,
        r = this.seats.get(e);
      if (!n || !r) return;
      let { card: i } = r;
      (this.tweens.isTweening(i) || this.shudder(i, n, 2),
        i.setTint(16734797),
        this.time.delayedCall(90, () => {
          r.alive ? i.clearTint() : i.setTint(7039610);
        }));
    }
    renderVotes() {
      let e = this.layout,
        t = this.arrows.clear();
      if (!e) return;
      let n = new Map(this.view.seats.map((t, n) => [t.seat, e.seats[n]])),
        r = [...this.flights.values()].sort((e, t) => Number(e.isMe) - Number(t.isMe));
      for (let { voter: e, target: i, kind: a, isMe: o, progress: s, opacity: c } of r) {
        let r = n.get(e),
          l = n.get(i);
        if (!r || !l || c <= 0) continue;
        let u = a === `vote` || a === `wolf` ? (o ? Zt : a === `wolf` ? Qt : 16052193) : en[a],
          d = (o ? 1 : 0.75) * c,
          f = 0.7 * c,
          p = Math.max(2, Math.round(r.cardWidth * (o ? 0.055 : 0.04))),
          m = l.x - r.x,
          h = l.y - r.y,
          g = Math.hypot(m, h);
        if (g < 1) continue;
        let _ = m / g,
          v = h / g,
          y = pn(r, _, v, 2),
          b = pn(l, -_, -v, 4),
          x = new M.Math.Vector2((y.x + b.x) / 2 - v * g * 0.1, (y.y + b.y) / 2 + _ * g * 0.1),
          S = new M.Curves.QuadraticBezier(y, x, b).getPoints(20),
          C = S.slice(0, Math.max(2, Math.ceil(S.length * s))),
          ee = C[C.length - 1];
        s < 1 && b.set(ee.x, ee.y);
        let w = C[C.length - 4] ?? y,
          T = Math.atan2(b.y - w.y, b.x - w.x),
          E = Math.cos(T),
          D = Math.sin(T),
          O = Math.max(12, p * 5.5),
          te = Math.max(5, p * 2),
          ne = (e) => {
            let t = b.x - E * (O + e),
              n = b.y - D * (O + e),
              r = te + e;
            return [b.x + E * e, b.y + D * e, t + D * r, n - E * r, t - D * r, n + E * r];
          },
          k = C.filter((e) => M.Math.Distance.Between(e.x, e.y, b.x, b.y) >= O * 0.9);
        (k.length && t.lineStyle(p + 3, 725536, f).strokePoints(k),
          t.fillStyle(725536, f).fillTriangle(...ne(2)),
          t.fillCircle(y.x, y.y, p * 1.6 + 1.5),
          k.length && t.lineStyle(p, u, d).strokePoints(k),
          t.fillStyle(u, d).fillTriangle(...ne(0)),
          t.fillCircle(y.x, y.y, p * 1.6));
      }
    }
    knownAt(e, t) {
      let n = this.layout;
      if (!n) return null;
      let r = Kt(n, e, t),
        i = r === null ? null : this.view.seats[r]?.role;
      if (i) return i;
      for (let [r, i] of n.seats.entries()) {
        let n = this.view.seats[r],
          a = n && this.seats.get(n.seat)?.card,
          { mini: o } = i;
        if (
          n?.role &&
          a?.visible &&
          Math.abs(e - o.x) <= o.width / 2 &&
          Math.abs(t - o.y) <= o.height / 2
        )
          return n.role;
      }
      return null;
    }
    selectableAt(e, t) {
      let n = this.layout;
      if (!n) return null;
      let r = Kt(n, e, t),
        i = r === null ? null : this.view.seats[r];
      return i?.selectable ? i.seat : null;
    }
  };
function fn(e) {
  if (e.ballot) return [{ target: e.ballot, kind: `vote` }];
  if (e.wolfPick) return [{ target: e.wolfPick, kind: `wolf` }];
  let t = e.nightKind;
  return t ? e.nightAims.map((e) => ({ target: e, kind: t })) : [];
}
function pn(e, t, n, r) {
  let i = e.cardWidth / 2,
    a = e.cardHeight / 2,
    o = Math.min(t ? i / Math.abs(t) : 1 / 0, n ? a / Math.abs(n) : 1 / 0);
  return new M.Math.Vector2(e.x + t * (o + r), e.y + n * (o + r));
}
function mn(e, t, n) {
  let r = M.Display.Color.IntegerToColor(e),
    i = M.Display.Color.IntegerToColor(t),
    a = M.Display.Color.Interpolate.ColorWithColor(
      r,
      i,
      100,
      Math.round(M.Math.Clamp(n, 0, 1) * 100),
    );
  return M.Display.Color.GetColor(a.r, a.g, a.b);
}
var hn = 0.32,
  gn = 0.25,
  _n = 60,
  vn = 7,
  yn = 0.25,
  bn = 2.5,
  xn = 1.8,
  Sn = class {
    ctx = null;
    master = null;
    roar = null;
    crackles = null;
    sources = [];
    timer = null;
    nextCrackle = 0;
    nextBreath = 0;
    start() {
      this.timer === null &&
        ((this.timer = window.setInterval(() => this.tick(), _n)), this.tick());
    }
    stop() {
      (this.timer !== null && window.clearInterval(this.timer), (this.timer = null));
      let { ctx: e, master: t, sources: n } = this;
      (e &&
        t &&
        (t.gain.cancelScheduledValues(e.currentTime),
        t.gain.setTargetAtTime(0, e.currentTime, xn / 3),
        window.setTimeout(() => {
          for (let e of n) e.stop();
          t.disconnect();
        }, 2200)),
        (this.ctx = null),
        (this.master = this.roar = this.crackles = null),
        (this.sources = []));
    }
    build(e) {
      ((this.ctx = e),
        (this.master = e.createGain()),
        (this.master.gain.value = 0),
        this.master.connect(e.destination),
        (this.roar = e.createGain()),
        (this.roar.gain.value = 0.5),
        this.roar.connect(this.master),
        this.loop(e, `lowpass`, 380, 0.7, 0.16, this.roar),
        this.loop(e, `bandpass`, 5200, 0.6, 0.012, this.master),
        (this.crackles = e.createGain()),
        this.crackles.connect(this.master),
        (this.nextCrackle = this.nextBreath = e.currentTime + 0.1));
    }
    loop(e, t, n, r, i, a) {
      let o = e.createBufferSource();
      ((o.buffer = ge(e)), (o.loop = !0));
      let s = e.createBiquadFilter();
      ((s.type = t), (s.frequency.value = n), (s.Q.value = r));
      let c = e.createGain();
      ((c.gain.value = i),
        o.connect(s).connect(c).connect(a),
        o.start(e.currentTime, Math.random()),
        this.sources.push(o));
    }
    tick() {
      let e = this.ctx ?? A();
      if (!e) return;
      this.master || this.build(e);
      let t = oe(),
        n = typeof document < `u` && document.visibilityState === `hidden`,
        r = t.enabled.music && !n ? (t.volume / 100) * hn : 0;
      (this.master.gain.setTargetAtTime(r, e.currentTime, r > 0 ? bn / 3 : 0.15),
        this.nextCrackle < e.currentTime - 0.3 &&
          (this.nextCrackle = this.nextBreath = e.currentTime + 0.05));
      let i = e.currentTime + gn;
      for (; this.nextBreath < i;)
        (this.roar.gain.setTargetAtTime(0.35 + Math.random() * 0.4, this.nextBreath, 0.25),
          (this.nextBreath += 0.3 + Math.random() * 0.5));
      for (; this.nextCrackle < i;) {
        r > 0 && this.crackle(e, this.nextCrackle);
        let t = -Math.log(1 - Math.random()) / vn;
        this.nextCrackle += Math.random() < 0.2 ? 0.02 + Math.random() * 0.05 : t;
      }
    }
    crackle(e, t) {
      let n = this.crackles;
      if (Math.random() < yn / vn) {
        (B(e, n, t, 1, {
          at: 0,
          length: 0.05,
          level: 0.32,
          filter: `bandpass`,
          freq: 700 + Math.random() * 500,
          q: 1.5,
        }),
          B(e, n, t, 1, { at: 0.004, length: 0.03, level: 0.14, filter: `highpass`, freq: 2500 }));
        return;
      }
      let r = 0.03 + Math.random() ** 3 * 0.22;
      B(e, n, t, 1, {
        at: 0,
        length: 0.006 + Math.random() * 0.016,
        level: r,
        filter: `bandpass`,
        freq: 1600 + Math.random() * 3800,
        q: 0.8 + Math.random() * 2,
      });
    }
  };
function Cn(e) {
  (0, U.useEffect)(() => {
    if (!e) return;
    let t = new Sn();
    return (t.start(), () => t.stop());
  }, [e]);
}
function wn(e, t, n, r, i, a, o, s) {
  B(e, t, n, r, { at: i, length: 0.014, level: a, filter: `highpass`, freq: 1500 });
  for (let [s, c] of [
    [1, 0.5],
    [1.47, 0.35],
    [2.09, 0.25],
  ])
    B(e, t, n, r, { at: i, length: 0.12, level: a * c, filter: `bandpass`, freq: o * s, q: 28 });
  (B(e, t, n, r, { at: i, length: 0.05, level: a * 0.5, filter: `bandpass`, freq: 900, q: 2 }),
    B(e, t, n, r, { at: i, length: 0.08, level: a * s, filter: `lowpass`, freq: 320 }));
}
var Tn = L((e, t, n, r) => {
    let i = z(e, t, 1.6, 0.75);
    (B(e, i, n, r, {
      at: 0,
      length: 0.13,
      level: 0.1,
      filter: `bandpass`,
      freq: 2200,
      sweepTo: 3600,
      q: 2,
      attack: 0.09,
    }),
      wn(e, i, n, r, 0.12, 0.4, 3300, 0.5),
      B(e, i, n, r, {
        at: 0.19,
        length: 0.1,
        level: 0.08,
        filter: `bandpass`,
        freq: 3200,
        sweepTo: 2e3,
        q: 2,
        attack: 0.07,
      }),
      wn(e, i, n, r, 0.3, 0.6, 2400, 1.1),
      B(e, i, n, r, { at: 0.33, length: 0.07, level: 0.05, filter: `bandpass`, freq: 5200, q: 6 }));
  }),
  En = V((e, t, n, r) => {
    B(e, t, n, r, {
      at: 0,
      length: 0.04,
      level: 0.12,
      filter: `highpass`,
      freq: 3500,
      attack: 0.02,
    });
    let i = 0.045,
      a = z(e, t, 3, 0.72);
    (B(e, a, n, r, { at: i, length: 0.05, level: 0.6, filter: `highpass`, freq: 1e3 }),
      B(e, a, n, r, { at: i, length: 0.5, level: 0.6, filter: `lowpass`, freq: 6e3, sweepTo: 300 }),
      H(e, a, n, r, i, 120, 38, 0.6, 0.9),
      B(e, a, n, r, {
        at: i,
        length: 1.6,
        level: 0.5,
        filter: `lowpass`,
        freq: 220,
        attack: 0.01,
      }));
    for (let [a, o] of [
      [0.33, 0.25],
      [0.62, 0.12],
    ])
      B(e, t, n, r, {
        at: i + a,
        length: 0.5,
        level: o,
        filter: `lowpass`,
        freq: 800,
        sweepTo: 200,
        attack: 0.015,
      });
  }),
  Dn = (e, t) => e + Math.random() * (t - e);
function On(e, t, n, r, i) {
  let a = n + i.at,
    o = e.createOscillator();
  ((o.type = `sine`),
    o.frequency.setValueCurveAtTime(
      Float32Array.from(i.path, (e) => e * r),
      a,
      i.length,
    ));
  let s = e.createGain();
  (s.gain.setValueAtTime(1e-4, a),
    s.gain.exponentialRampToValueAtTime(i.level, a + Math.min(0.015, i.length * 0.3)),
    s.gain.setValueAtTime(i.level * 0.8, a + i.length * 0.7),
    s.gain.exponentialRampToValueAtTime(1e-4, a + i.length),
    o.connect(s).connect(t),
    o.start(a),
    o.stop(a + i.length + 0.02));
}
function kn(e, t, n, r, i, a, o, s) {
  let c = n + a,
    l = e.createOscillator();
  ((l.type = `triangle`), l.frequency.setValueAtTime(i * r, c));
  let u = e.createBiquadFilter();
  ((u.type = `lowpass`),
    u.frequency.setValueAtTime(500, c),
    u.frequency.linearRampToValueAtTime(2e3, c + o * 0.5));
  let d = e.createGain();
  (d.gain.setValueAtTime(1e-4, c),
    d.gain.exponentialRampToValueAtTime(s, c + o * 0.45),
    d.gain.exponentialRampToValueAtTime(1e-4, c + o),
    l.connect(u).connect(d).connect(t),
    l.start(c),
    l.stop(c + o + 0.05));
}
var An = I((e, t, { start: n, pitch: r }) => {
    for (let [i, a] of [
      [293.66, 0],
      [440, 0.12],
      [369.99, 0.24],
      [587.33, 0.36],
    ])
      kn(e, t, n, r, i, a, 2.2, 0.1);
    let i = Dn(0.74, 0.82);
    for (let a of [
      { at: 0.15, length: 0.07, path: [2600, 3600, 4100], level: 0.12 },
      { at: 0.3, length: 0.07, path: [2700, 3700, 4200], level: 0.13 },
      { at: 0.48, length: 0.22, path: [4600, 4400, 3800, 3e3, 2700], level: 0.12 },
    ])
      On(e, t, n, r * i, a);
    let a = Dn(0.84, 0.9);
    for (let i = 0; i < 7; i++)
      On(e, t, n, r * a, {
        at: 0.85 + i * 0.045,
        length: 0.035,
        path: [3400, 4300, 3600],
        level: 0.06 - i * 0.004,
      });
    On(e, t, n, r * i, { at: 1.35, length: 0.12, path: [2400, 3300, 4300, 4500], level: 0.1 });
  }),
  jn = (e, t) => e + Math.random() * (t - e);
function Mn(e, t, n, r, i, a) {
  let o = e.createOscillator();
  ((o.type = `sine`),
    o.frequency.setValueAtTime(r, n),
    o.frequency.exponentialRampToValueAtTime(r * jn(1.8, 2.4), n + i));
  let s = e.createGain();
  (s.gain.setValueAtTime(1e-4, n),
    s.gain.exponentialRampToValueAtTime(a, n + 0.004),
    s.gain.exponentialRampToValueAtTime(1e-4, n + i),
    o.connect(s).connect(t),
    o.start(n),
    o.stop(n + i + 0.02));
}
var Nn = he((e, t, { start: n, pitch: r }) => {
  let i = 1.7,
    a = n + 0.05;
  for (; a < n + i - 0.15;) {
    let o = (a - n) / i,
      s = Math.sin(Math.PI * Math.min(1, o * 1.3)),
      c = Math.random() < 0.3,
      l = (c ? jn(320, 520) : jn(550, 1100)) * r;
    (Mn(e, t, a, l, c ? jn(0.06, 0.09) : jn(0.025, 0.05), (c ? 0.55 : 0.35) * (0.5 + 0.5 * s)),
      (a += jn(0.025, 0.08) / (0.4 + s)));
  }
});
function Pn(e, t, n, r, i, a) {
  (B(e, t, n, r, { at: i, length: 0.035, level: 0.45 * a, filter: `bandpass`, freq: 1400, q: 1 }),
    B(e, t, n, r, {
      at: i,
      length: 0.16,
      level: 0.7 * a,
      filter: `bandpass`,
      freq: 520,
      sweepTo: 320,
      q: 1.4,
    }),
    H(e, t, n, r, i, 330, 210, 0.22, 0.4 * a),
    H(e, t, n, r, i, 210, 150, 0.35, 0.45 * a),
    H(e, t, n, r, i, 140, 62, 0.6, 0.6 * a));
}
var Fn = I((e, t, { start: n, pitch: r }) => {
  let i = z(e, t, 1.8, 0.6);
  (Pn(e, i, n, r, 0, 0.8), Pn(e, i, n, r, 0.45, 1));
  let a = n + 0.5;
  for (let [n, i, o] of [
    [196, 0.16, 2.4],
    [287, 0.12, 2],
    [419, 0.09, 1.6],
    [611, 0.06, 1.2],
    [905, 0.035, 0.9],
  ]) {
    let s = e.createOscillator();
    ((s.type = `sine`),
      s.frequency.setValueAtTime(n * r, a),
      s.frequency.linearRampToValueAtTime(n * r * 0.985, a + o));
    let c = e.createGain();
    (c.gain.setValueAtTime(1e-4, a),
      c.gain.exponentialRampToValueAtTime(i, a + 0.25),
      c.gain.exponentialRampToValueAtTime(1e-4, a + o),
      s.connect(c).connect(t),
      s.start(a),
      s.stop(a + o + 0.05));
  }
  B(e, t, n, r, {
    at: 0.5,
    length: 1.4,
    level: 0.07,
    filter: `bandpass`,
    freq: 700,
    sweepTo: 400,
    q: 3,
    attack: 0.3,
  });
});
function In(e, t, n, r, i, a, o, s) {
  let c = n + i;
  for (let [n, i] of [
    [1, 1],
    [2, 0.35],
    [3, 0.12],
  ]) {
    let l = e.createOscillator();
    ((l.type = `sine`), l.frequency.setValueAtTime(a * n * r, c));
    let u = e.createGain();
    (u.gain.setValueAtTime(1e-4, c),
      u.gain.exponentialRampToValueAtTime(o * i, c + 0.012),
      u.gain.exponentialRampToValueAtTime(1e-4, c + s / n),
      l.connect(u).connect(t),
      l.start(c),
      l.stop(c + s + 0.05));
  }
}
var Ln = I((e, t, { start: n, pitch: r }) => {
  (B(e, t, n, r, {
    at: 0,
    length: 0.7,
    level: 0.16,
    filter: `bandpass`,
    freq: 1100,
    sweepTo: 500,
    q: 0.8,
    attack: 0.18,
  }),
    In(e, t, n, r, 0.18, 587.33, 0.3, 1.2),
    In(e, t, n, r, 0.42, 440, 0.32, 1.8),
    In(e, t, n, r, 0.42, 659.25, 0.16, 1.6));
});
function Rn(e, t, n, r, i, a, o) {
  let s = n + i,
    c = e.createOscillator();
  ((c.type = `sawtooth`),
    c.frequency.setValueAtTime(28 * r, s),
    c.frequency.linearRampToValueAtTime(52 * r, s + o * 0.45),
    c.frequency.linearRampToValueAtTime(34 * r, s + o));
  let l = e.createGain();
  (l.gain.setValueAtTime(1e-4, s),
    l.gain.exponentialRampToValueAtTime(a, s + o * 0.3),
    l.gain.exponentialRampToValueAtTime(1e-4, s + o));
  for (let [t, n, i] of [
    [680, 9, 1],
    [1350, 10, 0.7],
    [2500, 12, 0.35],
  ]) {
    let a = e.createBiquadFilter();
    ((a.type = `bandpass`), (a.frequency.value = t * r), (a.Q.value = n));
    let o = e.createGain();
    ((o.gain.value = i), c.connect(a).connect(o).connect(l));
  }
  (l.connect(t), c.start(s), c.stop(s + o + 0.02));
}
var zn = he((e, t, { start: n, pitch: r }) => {
    (B(e, t, n, r, {
      at: 0,
      length: 0.48,
      level: 0.5,
      filter: `bandpass`,
      freq: 2600,
      sweepTo: 700,
      q: 1.3,
      attack: 0.32,
    }),
      B(e, t, n, r, { at: 0.5, length: 0.03, level: 1, filter: `bandpass`, freq: 1800, q: 1.5 }),
      B(e, t, n, r, { at: 0.5, length: 0.12, level: 0.9, filter: `bandpass`, freq: 650, q: 1.2 }),
      H(e, t, n, r, 0.5, 300, 140, 0.2, 0.6),
      H(e, t, n, r, 0.5, 130, 45, 0.45, 0.4),
      Rn(e, t, n, r, 0.74, 2.2, 0.36),
      Rn(e, t, n, r, 1.12, 1.5, 0.34),
      Rn(e, t, n, r, 1.48, 0.9, 0.32));
  }),
  Bn = new WeakMap();
function Vn(e, t, n) {
  let r = Bn.get(e);
  if (!r) {
    r = e.createBuffer(1, e.sampleRate * 2, e.sampleRate);
    let t = r.getChannelData(0);
    for (let e = 0; e < t.length; e++) t[e] = Math.random() * 2 - 1;
    Bn.set(e, r);
  }
  let i = e.createBufferSource();
  return ((i.buffer = r), (i.loop = !0), i.start(t, Math.random() * 1.5), i.stop(t + n + 0.05), i);
}
var Hn = new WeakMap();
function Un(e) {
  let t = Hn.get(e);
  if (!t) {
    let n = [0, 1, 0.28, 0.1, 0.04, 0.015];
    ((t = e.createPeriodicWave(new Float32Array(n.length), new Float32Array(n))), Hn.set(e, t));
  }
  return t;
}
function Wn(e, t, n, r, i, a, o = `sine`) {
  let s = e.createOscillator();
  ((s.type = o), (s.frequency.value = i));
  let c = e.createGain();
  return ((c.gain.value = a), s.connect(c).connect(t), s.start(n), s.stop(n + r + 0.05), c);
}
var Gn = (e) => e * e * (3 - 2 * e);
function Kn(e, t, n, r, i) {
  let a = n + i.at,
    o = a + i.length,
    s = Math.min(1.1, i.length * 0.32),
    c = Math.min(1.3, i.length * 0.38),
    l = Math.random() * Math.PI * 2,
    u = new Float32Array(160);
  for (let e = 0; e < 160; e++) {
    let t = (e / 159) * i.length,
      n = Gn(Math.min(1, t / s)),
      a = 1 + 0.03 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - s * 0.6) / s))),
      o =
        1 +
        0.012 * Math.sin(2 * Math.PI * 0.6 * t + l) +
        0.006 * Math.sin(2 * Math.PI * 1.7 * t + l * 1.7),
      d = Math.max(0, (t - (i.length - c)) / c);
    u[e] = (i.low + (i.high - i.low) * n) * a * o * (1 - 0.3 * d ** 1.6) * r;
  }
  let d = e.createBiquadFilter();
  ((d.type = `lowpass`),
    (d.Q.value = 0.6),
    d.frequency.setValueAtTime(i.tone * 0.35, a),
    d.frequency.linearRampToValueAtTime(i.tone, a + s),
    d.frequency.setValueAtTime(i.tone, o - c),
    d.frequency.linearRampToValueAtTime(i.tone * 0.3, o));
  let f = e.createGain();
  (f.gain.setValueAtTime(1e-4, a),
    f.gain.exponentialRampToValueAtTime(i.level * 0.3, a + 0.18),
    f.gain.linearRampToValueAtTime(i.level, a + s),
    f.gain.linearRampToValueAtTime(i.level * 0.85, o - c),
    f.gain.exponentialRampToValueAtTime(1e-4, o),
    d.connect(f).connect(t));
  for (let [t, n] of [
    [1, 1],
    [1.004, 0.3],
  ]) {
    let c = e.createOscillator();
    (c.setPeriodicWave(Un(e)),
      c.frequency.setValueCurveAtTime(
        u.map((e) => e * t),
        a,
        i.length,
      ));
    let l = Wn(e, c.frequency, a, i.length, 4.6, 0);
    (l.gain.setValueAtTime(0, a + s), l.gain.linearRampToValueAtTime(i.high * 0.008 * r, o - 0.2));
    let f = e.createGain();
    ((f.gain.value = n), c.connect(f).connect(d), c.start(a), c.stop(o + 0.05));
  }
  let p = Vn(e, a, i.length),
    m = e.createBiquadFilter();
  ((m.type = `highpass`), (m.frequency.value = 1600));
  let h = e.createGain();
  (h.gain.setValueAtTime(1e-4, a),
    h.gain.exponentialRampToValueAtTime(0.05 * i.level, a + 0.08),
    h.gain.exponentialRampToValueAtTime(0.008 * i.level, a + 0.6),
    h.gain.exponentialRampToValueAtTime(1e-4, o),
    p.connect(m).connect(h).connect(t));
}
var qn = I((e, t, { start: n, pitch: r }) => {
    Kn(e, t, n, r, {
      at: 0,
      low: 380,
      high: 590 + Math.random() * 50,
      length: 3.4,
      level: 0.28,
      tone: 1100,
    });
  }),
  Q = (e, t) => e + Math.random() * (t - e);
function Jn(e, t, n, r, i) {
  (B(e, t, n, r, {
    at: i - 0.06,
    length: 0.07,
    level: 0.3,
    filter: `bandpass`,
    freq: 1900,
    sweepTo: 450,
    q: 1.2,
    attack: 0.05,
  }),
    B(e, t, n, r, { at: i, length: 0.04, level: 0.35, filter: `bandpass`, freq: 1150, q: 1.8 }),
    B(e, t, n, r, { at: i, length: 0.07, level: 0.8, filter: `bandpass`, freq: 420, q: 1 }),
    B(e, t, n, r, { at: i, length: 0.16, level: 1.3, filter: `lowpass`, freq: 170 }));
  let a = i + 0.02;
  for (; a < i + 0.36;) {
    let o = 1 - (a - i) / 0.4;
    (B(e, t, n, r, {
      at: a,
      length: Q(0.025, 0.07),
      level: Q(0.18, 0.4) * o,
      filter: `bandpass`,
      freq: Q(550, 1400),
      q: Q(1.2, 2.5),
      attack: 0.006,
    }),
      (a += Q(0.015, 0.06)));
  }
  for (let a = 0; a < 4; a++)
    B(e, t, n, r, {
      at: i + Q(0.04, 0.26),
      length: Q(0.008, 0.016),
      level: Q(0.15, 0.32),
      filter: `bandpass`,
      freq: Q(1900, 3800),
      q: 2.2,
    });
}
function Yn(e, t, n, r, i) {
  for (let [a, o] of [
    [0, 1],
    [0.02, 0.75],
  ])
    (B(e, t, n, r, { at: i + a, length: 0.008, level: 0.6 * o, filter: `highpass`, freq: 2e3 }),
      B(e, t, n, r, {
        at: i + a,
        length: 0.07,
        level: 0.55 * o,
        filter: `bandpass`,
        freq: 1450,
        q: 10,
      }),
      B(e, t, n, r, {
        at: i + a,
        length: 0.05,
        level: 0.4 * o,
        filter: `bandpass`,
        freq: 2250,
        q: 10,
      }),
      B(e, t, n, r, {
        at: i + a,
        length: 0.035,
        level: 0.25 * o,
        filter: `bandpass`,
        freq: 3300,
        q: 8,
      }));
  let a = i + 0.05;
  for (let i = 0; i < 9; i++)
    (B(e, t, n, r, {
      at: a,
      length: Q(0.006, 0.014),
      level: 0.2 - i * 0.018,
      filter: `bandpass`,
      freq: Q(1800, 3200),
      q: 5,
    }),
      (a += Q(0.01, 0.022)));
}
var Xn = he((e, t, { start: n, pitch: r }) => {
  let i = z(e, t, 2.4, 0.52);
  (B(e, i, n, r, {
    at: 0,
    length: 0.1,
    level: 0.22,
    filter: `bandpass`,
    freq: 700,
    sweepTo: 1300,
    q: 1,
    attack: 0.07,
  }),
    Jn(e, i, n, r, 0.1),
    Yn(e, t, n, r, 0.1));
});
function $(e, t, n, r, i) {
  let a = n + i.at,
    o = e.createOscillator();
  ((o.type = i.wave ?? `sawtooth`), o.frequency.setValueAtTime(i.freq * r, a));
  let s = e.createBiquadFilter();
  ((s.type = `lowpass`), (s.frequency.value = i.cutoff ?? 600));
  let c = e.createGain();
  (c.gain.setValueAtTime(1e-4, a),
    c.gain.exponentialRampToValueAtTime(i.level, a + i.rise),
    i.hold && c.gain.linearRampToValueAtTime(i.level * 0.75, a + i.rise + i.hold),
    c.gain.exponentialRampToValueAtTime(1e-4, a + i.length),
    o.connect(s).connect(c).connect(t),
    o.start(a),
    o.stop(a + i.length + 0.02));
}
function Zn(e, t, n, r) {
  (B(e, t, n, r, {
    at: 0,
    length: 0.14,
    level: 0.2,
    filter: `highpass`,
    freq: 1200,
    sweepTo: 4e3,
    attack: 0.08,
  }),
    H(e, t, n, r, 0.15, 420, 260, 0.06, 0.32),
    B(e, t, n, r, { at: 0.15, length: 0.02, level: 0.2, filter: `bandpass`, freq: 2500, q: 2 }));
}
var Qn = {
    turn: P,
    flip: L((e, t, n, r) => {
      (Zn(e, t, n, r),
        $(e, t, n, r, {
          freq: 146.83,
          at: 0.14,
          rise: 0.06,
          length: 1.1,
          level: 0.12,
          wave: `triangle`,
          cutoff: 900,
        }));
    }),
    win: V((e, t, n, r) => {
      for (let [i, a, o, s] of [
        [293.66, 0, 0.5, 0.1],
        [369.99, 0.2, 0.5, 0.1],
        [440, 0.4, 0.6, 0.15],
        [587.33, 0.64, 2.4, 1],
      ])
        $(e, t, n, r, {
          freq: i,
          at: a,
          rise: 0.03,
          length: o,
          hold: s,
          level: 0.32,
          wave: `triangle`,
          cutoff: 2200,
        });
      for (let i of [293.66, 369.99, 440])
        $(e, t, n, r, {
          freq: i,
          at: 0.62,
          rise: 0.3,
          length: 2.6,
          hold: 0.9,
          level: 0.1,
          cutoff: 1100,
        });
      H(e, t, n, r, 0.64, 150, 75, 0.6, 0.4);
      for (let [i, a] of [
        [0.7, 1174.66],
        [0.86, 1479.98],
        [1.02, 1760],
      ])
        R(e, t, n, r, i, a, 1, 0.1);
    }),
    lose: V((e, t, n, r) => {
      for (let [i, a, o, s] of [
        [440, 0, 0.7, 0.15],
        [349.23, 0.36, 0.7, 0.15],
        [329.63, 0.72, 0.8, 0.2],
        [293.66, 1.08, 2.6, 1.3],
      ])
        $(e, t, n, r, {
          freq: i,
          at: a,
          rise: 0.05,
          length: o,
          hold: s,
          level: 0.32,
          wave: `triangle`,
          cutoff: 1500,
        });
      for (let i of [146.83, 174.61, 220])
        $(e, t, n, r, {
          freq: i,
          at: 0.95,
          rise: 0.6,
          length: 2.9,
          hold: 1.1,
          level: 0.11,
          cutoff: 650,
        });
      H(e, t, n, r, 1.08, 75, 55, 1.2, 0.45);
    }),
    howl: qn,
    brew: Nn,
    birds: An,
    chime: ce([
      { freq: 659.25, at: 0, length: 0.5, wave: `triangle`, level: 0.28 },
      { freq: 783.99, at: 0.14, length: 0.5, wave: `triangle`, level: 0.26 },
      { freq: 1046.5, at: 0.28, length: 0.8, wave: `triangle`, level: 0.24 },
    ]),
    dread: V((e, t, n, r) => {
      (H(e, t, n, r, 0, 90, 40, 0.6, 0.4),
        H(e, t, n, r, 0, 200, 90, 0.4, 0.4),
        B(e, t, n, r, {
          at: 0,
          length: 0.25,
          level: 0.5,
          filter: `bandpass`,
          freq: 900,
          sweepTo: 400,
          q: 1.5,
        }));
      for (let i of [110, 130.81, 155.56])
        ($(e, t, n, r, { freq: i, at: 0.05, rise: 0.4, length: 1.8, level: 0.09, cutoff: 700 }),
          $(e, t, n, r, {
            freq: i * 2,
            at: 0.05,
            rise: 0.3,
            length: 1.8,
            level: 0.17,
            cutoff: 1600,
          }),
          $(e, t, n, r, {
            freq: i * 4,
            at: 0.05,
            rise: 0.3,
            length: 1.6,
            level: 0.11,
            cutoff: 2400,
          }));
    }),
    discuss: V((e, t, n, r) => {
      for (let i of [0, 0.34])
        (B(e, t, n, r, { at: i, length: 0.03, level: 0.22, filter: `bandpass`, freq: 3200, q: 3 }),
          R(e, t, n, r, i, 620, 1.2, 0.3));
    }),
    vote: L((e, t, n, r) => {
      for (let i of [0, 0.22, 0.38])
        (H(e, t, n, r, i, 900, 640, 0.09, 0.5),
          H(e, t, n, r, i, 300, 180, 0.06, 0.25),
          B(e, t, n, r, { at: i, length: 0.025, level: 0.3, filter: `bandpass`, freq: 2e3, q: 2 }));
    }),
    ballot: L((e, t, n, r) => {
      (B(e, t, n, r, {
        at: 0,
        length: 0.08,
        level: 0.28,
        filter: `bandpass`,
        freq: 1500,
        sweepTo: 700,
        attack: 0.01,
      }),
        H(e, t, n, r, 0.02, 240, 120, 0.05, 0.2));
    }),
    myBallot: L((e, t, n, r) => {
      (H(e, t, n, r, 0, 170, 60, 0.13, 0.6),
        B(e, t, n, r, { at: 0, length: 0.06, level: 0.35, filter: `lowpass`, freq: 900 }));
    }),
    retract: ie.deselect,
    drum: Fn,
    spared: Ln,
    cock: Tn,
    bite: Xn,
    noose: zn,
    shot: En,
    gone: ce([
      { freq: 330, slideTo: 220, at: 0, length: 0.4, wave: `triangle`, level: 0.22 },
      { freq: 100, slideTo: 50, at: 0.05, length: 0.3, wave: `sine`, level: 0.4 },
    ]),
    reveal: L(Zn),
  },
  $n = {
    reveal: `select`,
    bite: `heavy`,
    noose: `heavy`,
    shot: `heavy`,
    gone: `heavy`,
    myBallot: `select`,
    win: `win`,
    lose: `loss`,
  },
  er = new Set([`night`, `witch`]);
function tr(e, t) {
  switch (e) {
    case `night`:
      return `howl`;
    case `witch`:
      return `brew`;
    case `dawn`:
      return t.deaths.length > 0 ? `dread` : `birds`;
    case `hunter`:
      return `cock`;
    case `day`:
      return `discuss`;
    case `vote`:
    case `election`:
      return `vote`;
    case `elected`:
      return t.chief ? `chime` : null;
    case `verdict`:
      return t.hanged ? `drum` : `spared`;
    default:
      return null;
  }
}
var nr = { howl: 0.5, brew: 0.8, chime: 0.4, birds: 0.8, dread: 0.85, drum: 0.9, spared: 0.45 },
  rr = { claws: `bite`, noose: `noose`, shot: `shot` },
  ir = {
    wolves: `howl`,
    village: `birds`,
    fool: `chime`,
    lovers: `chime`,
    cult: `dread`,
    arsonist: `dread`,
    draw: `dread`,
  };
function ar(e, t, n, r = !0) {
  let i = se(Qn, $n),
    { phase: a, game: o } = e,
    s = er.has(a),
    c = (a === `hunter` && e.prompt === `hunter`) || (a === `badge` && e.prompt === `badge`),
    l = (0, U.useRef)(c);
  (0, U.useEffect)(() => {
    (c && !l.current && i(`turn`, { volume: 0.6, delay: 0.2, category: `game` }), (l.current = c));
  }, [i, c]);
  let u = (0, U.useRef)({ phase: a, game: o }),
    d = tr(a, e);
  (0, U.useEffect)(() => {
    let e = u.current;
    ((u.current = { phase: a, game: o }),
      e.game === o &&
        e.phase !== a &&
        d &&
        i(d, {
          volume: nr[d] ?? 0.55,
          delay: d === `howl` ? 0.3 : 0.15,
          pitchJitter: d === `howl` ? 0.05 : 0,
        }));
  }, [o, a, i, d]);
  let f = t.filter((e) => e.inGame && !e.alive).length,
    p = t.filter((e) => e.inGame && e.revealed).length,
    m = (0, U.useRef)({ game: o, dead: f, open: p });
  (0, U.useEffect)(() => {
    let e = m.current;
    if (((m.current = { game: o, dead: f, open: p }), e.game !== o)) return;
    let t = f > e.dead;
    (t && i(n ? rr[n] : `gone`, { volume: 0.55, pitchJitter: 0.04 }),
      p > e.open && i(`reveal`, { volume: 0.5, delay: t ? 0.35 : 0 }));
  }, [n, o, i, f, p]);
  let h = a === `vote` || a === `election`,
    g = h ? (e.me?.ballot ?? null) : null,
    _ = h
      ? e.villagers.flatMap((e) => (!e.isMe && e.ballot ? [`${e.seat}>${e.ballot}`] : [])).join(` `)
      : ``,
    v = (0, U.useRef)({ mine: g, ballots: _ });
  (0, U.useEffect)(() => {
    let e = v.current;
    if (((v.current = { mine: g, ballots: _ }), !h)) return;
    g !== e.mine && i(g ? `myBallot` : `retract`, { volume: g ? 0.55 : 0.35 });
    let t = new Set(e.ballots.split(` `));
    _ && _.split(` `).some((e) => !t.has(e)) && i(`ballot`, { volume: 0.4, pitchJitter: 0.08 });
  }, [_, g, i, h]);
  let y = a === `ended` && r,
    b = y && e.me?.inGame && e.winnerTeam ? (e.me.winner ? `win` : `lose`) : null,
    x = (0, U.useRef)(b);
  (0, U.useEffect)(() => {
    (b && !x.current && i(b, { volume: 0.5, delay: e.winnerTeam === `wolves` ? 2.4 : 1.1 }),
      (x.current = b));
  }, [i, b, e.winnerTeam]);
  let S = y ? ir[e.winnerTeam ?? `draw`] : null,
    C = (0, U.useRef)(S);
  ((0, U.useEffect)(() => {
    (S && !C.current && i(S, { volume: nr[S] ?? 0.5, delay: 0.15 }), (C.current = S));
  }, [S, i]),
    Cn(e.matchStatus === `playing` && s));
  let ee = h && !!(e.me?.inGame && e.me.alive),
    w = e.matchStatus === `playing` && (s || c || ee);
  return (F(w && e.secondsLeft >= 0 ? e.secondsLeft : null, 5, 10), i);
}
function or(e) {
  let t = Array.from(e).length;
  return t > 10 ? `long` : t > 7 ? `mid` : void 0;
}
function sr(e) {
  let t = Array.from(e);
  if (t.length < 9 || e.includes(` `)) return e;
  let n = t.length / 2,
    r = Math.round(n),
    i = 1 / 0;
  for (let e = 2; e <= t.length - 2; e++) {
    let a = t[e - 1],
      o = t[e];
    (/[_.-]/.test(a) ||
      (/\p{Lu}/u.test(o) && /\p{Ll}/u.test(a)) ||
      (/\d/.test(o) && !/\d/.test(a))) &&
      Math.abs(e - n) < i &&
      Math.abs(e - n) <= 3 &&
      ((r = e), (i = Math.abs(e - n)));
  }
  return (0, G.jsxs)(G.Fragment, {
    children: [t.slice(0, r).join(``), (0, G.jsx)(`wbr`, {}), t.slice(r).join(``)],
  });
}
var cr = {
    MATCH_NOT_PLAYING: `Ván chưa bắt đầu.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật được khi chưa chơi.`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng mới làm được việc này.`,
    WRONG_PHASE: `Chưa phải lúc làm việc này.`,
    NOT_ALLOWED: `Bạn không làm được việc này.`,
    INVALID_TARGET: `Không chọn được người này.`,
    GUARD_REPEAT: `Không được bảo vệ một người hai đêm liền.`,
    SILENCE_REPEAT: `Không được yểm bùa một người hai đêm liền.`,
    NO_POTION: `Đã hết bình thuốc này.`,
  },
  lr = [
    `idle`,
    `reveal`,
    `night`,
    `witch`,
    `dawn`,
    `hunter`,
    `election`,
    `elected`,
    `badge`,
    `day`,
    `vote`,
    `verdict`,
    `ended`,
  ],
  ur = (e) => (lr.includes(e) ? e : `idle`),
  dr = [`wolves`, `village`, `fool`, `lovers`, `cult`, `arsonist`],
  fr = (e) => (dr.includes(e) ? e : null),
  pr = (e) => (r(e) ? e : null),
  mr = (e) => (e === `skip` ? `skip` : pr(e)),
  hr = (e) => (e?.role && f(e.role) ? e.role : null);
function gr(e, t, n, i, a = null) {
  let o = hr(t),
    s = [];
  for (let [c, l] of Object.entries(e ?? {})) {
    if (!r(l.seat)) continue;
    let e = l.seat,
      u = f(l.revealedRole) ? l.revealedRole : null,
      d = !!t?.wolves.includes(e),
      p = c === n;
    s.push({
      seat: e,
      sessionId: c,
      name: l.name,
      avatar: l.avatar || c,
      ready: l.ready,
      inGame: l.inGame,
      alive: l.alive,
      role: u ?? (p ? o : d ? `soi` : (t?.wolfSeerResults[e] ?? null)),
      revealed: u !== null,
      left: l.left,
      packmate: d && !p,
      clues: _r(e, t),
      lover: !!t?.lovers.includes(e),
      cult: t?.cultLeader === e ? `leader` : t?.cult.includes(e) ? `member` : null,
      doused: !!t?.doused.includes(e),
      readyToVote: l.readyToVote,
      ballot: mr(l.ballot),
      silenced: l.silenced,
      chief: e === a,
      winner: l.winner,
      isMe: p,
      isHost: c === i,
    });
  }
  return s.sort((e, t) => Number(e.seat) - Number(t.seat));
}
function _r(e, t) {
  if (!t) return [];
  let n = [],
    r = t.seerResults[e];
  return (
    r !== void 0 && n.push({ text: r ? `Sói!` : `Không phải Sói`, tone: r ? `wolf` : `good` }),
    t.cultRefused.includes(e) && n.push({ text: `Không thu nạp`, tone: `wolf` }),
    n
  );
}
function vr(e) {
  let t = e?.roleCounts;
  return {
    roles: t ? Object.fromEntries(l.map((e) => [e, t[e] ?? 0])) : i.roles,
    autoRoles: e?.autoRoles ?? i.autoRoles,
    discussSeconds: e?.discussSeconds ?? i.discussSeconds,
    voteSeconds: e?.voteSeconds ?? i.voteSeconds,
    nightSeconds: e?.nightSeconds ?? i.nightSeconds,
    revealRoles: u(e?.revealRoles) ? e.revealRoles : i.revealRoles,
    nightChat: e?.nightChat ?? i.nightChat,
    chief: e?.chiefRule ?? i.chief,
  };
}
function yr(e, t, n) {
  if (!t || !n || Object.keys(n).length === 0) return e;
  let r = {};
  for (let i of t) {
    let t = n[i.seat];
    if (!t) continue;
    let a = e?.[i.sessionId];
    r[i.sessionId] =
      a && a.seat === i.seat
        ? a
        : {
            ...i,
            ready: !1,
            connected: !0,
            idleWarned: !1,
            rating: 0,
            rated: !1,
            level: i.level ?? 0,
            username: i.username ?? ``,
            left: i.left ?? !1,
            inGame: !0,
            alive: t.alive,
            revealedRole: t.role,
            readyToVote: !1,
            ballot: ``,
            silenced: !1,
            winner: t.winner,
          };
  }
  return r;
}
function br() {
  let t = ee({ gameId: `ma-soi`, rejectionText: cr }),
    { room: n, state: r, send: i, sessionId: o, ownerSessionId: s } = t,
    [c, l] = (0, U.useState)(null);
  (0, U.useEffect)(() => {
    if (!n) return;
    let t = n.onMessage(a, (e) => {
        let t = e;
        l({
          ...e,
          wolfSeerResults: t.wolfSeerResults ?? {},
          seerLog: t.seerLog ?? [],
          wolfSeerLog: t.wolfSeerLog ?? [],
          notes: t.notes ?? [],
          detectivePicks: t.detectivePicks ?? [],
          detectiveResults: t.detectiveResults ?? [],
          side: t.side ?? null,
          cult: t.cult ?? [],
          cultLeader: t.cultLeader ?? null,
          cultJoined: t.cultJoined ?? null,
          cultRefused: t.cultRefused ?? [],
          cultLapsed: t.cultLapsed ?? !1,
          doused: t.doused ?? [],
          dousedNews: t.dousedNews ?? !1,
          igniteArmed: t.igniteArmed ?? null,
          roomId: n.roomId,
        });
      }),
      r = () => n.send(e, { type: `REQUEST_PRIVATE` });
    return (
      n.onReconnect(r),
      r(),
      () => {
        (t(), n.onReconnect.remove(r));
      }
    );
  }, [n]);
  let u = ur(r?.phase),
    d = r?.game ?? 0,
    f = c && c.roomId === n?.roomId && c.game === d ? c : null,
    p = hr(f),
    m = r?.players,
    h = r?.endSeats,
    { matchPlayers: g } = t,
    _ = (0, U.useMemo)(() => (u === `ended` ? yr(m, g, h) : m), [h, m, g, u]),
    v = pr(r?.chief),
    y = (0, U.useMemo)(() => gr(_, f, o, s, v), [v, f, s, _, o]),
    b = y.find((e) => e.isMe) ?? null,
    x = r?.roleCounts,
    S = (0, U.useMemo)(
      () => vr(r),
      [
        x,
        r?.autoRoles,
        r?.discussSeconds,
        r?.nightSeconds,
        r?.revealRoles,
        r?.voteSeconds,
        r?.nightChat,
        r?.chiefRule,
      ],
    ),
    C = (0, U.useCallback)((e) => i({ type: `NIGHT_TARGET`, seat: e }), [i]),
    w = (0, U.useCallback)((e) => i({ type: `CURSE`, armed: e }), [i]),
    T = (0, U.useCallback)((e) => i({ type: `IGNITE`, armed: e }), [i]),
    E = (0, U.useCallback)((e, t) => i({ type: `WITCH`, heal: e, poison: t }), [i]),
    D = (0, U.useCallback)((e) => i({ type: `HUNTER_SHOOT`, seat: e }), [i]),
    O = (0, U.useCallback)((e) => i({ type: `READY_TO_VOTE`, ready: e }), [i]),
    te = (0, U.useCallback)((e) => i({ type: `VOTE`, ballot: e }), [i]),
    ne = (0, U.useCallback)((e) => i({ type: `PASS_BADGE`, seat: e }), [i]),
    k = (0, U.useCallback)((e) => i({ type: `UPDATE_SETTINGS`, settings: e }), [i]);
  return {
    ...t,
    phase: u,
    game: d,
    day: r?.day ?? 0,
    secondsLeft: r?.secondsLeft ?? -1,
    villagers: y,
    me: b,
    myRole: p,
    secret: f,
    prompt: f?.prompt ?? null,
    deaths: (0, U.useMemo)(() => (r?.deaths ?? []).flatMap((e) => pr(e) ?? []), [r?.deaths]),
    hanged: pr(r?.hanged),
    hunterSeat: pr(r?.hunterSeat),
    chief: v,
    badgeSeat: pr(r?.badgeSeat),
    winnerTeam: fr(r?.winnerTeam),
    settings: S,
    nightTarget: C,
    curse: w,
    ignite: T,
    witch: E,
    shoot: D,
    readyToVote: O,
    vote: te,
    passBadge: ne,
    updateSettings: k,
  };
}
function xr(e, t) {
  return (
    (t.phase === `hunter` && t.hunterSeat === e.seat) ||
    (t.phase === `badge` && t.badgeSeat === e.seat)
  );
}
var Sr = 200;
function Cr({
  villager: e,
  slot: t,
  stageWidth: n,
  session: r,
  bubble: i,
  awaySeconds: a,
  votes: o,
  wolfPicks: s,
  deathCause: l,
  openCard: u = null,
}) {
  let [d, f] = Dr(wr(e, r)),
    p = xr(e, r),
    m = r.matchStatus !== `waiting` && e.inGame && !e.alive && !p,
    [h, g] = Er(m, l),
    [_, v] = Tr(o, s),
    y = (r.phase === `vote` || r.phase === `verdict`) && !m ? Math.min(o, 6) : 0,
    b = t.info.left + t.info.width / 2,
    x = b - Sr / 2 < 8 ? `start` : b + Sr / 2 > n - 8 ? `end` : void 0,
    S = t.info.width <= 50,
    C = {
      left: b,
      top: t.info.top,
      width: t.info.width,
      ...(S && r.phase === `ended` && e.role && c[e.role].name.length > 8
        ? { minHeight: t.info.height }
        : { height: t.info.height }),
      ...(y ? { "--votes": y } : {}),
    };
  return (0, G.jsxs)(`div`, {
    className: `ms-seat`,
    style: C,
    "data-me": e.isMe || void 0,
    "data-large": t.info.width >= 110 || void 0,
    "data-compact": t.info.width <= 70 || void 0,
    "data-narrow": t.info.width < 70 || void 0,
    "data-tiny": S || void 0,
    "data-dead": m || void 0,
    "data-turn": p || void 0,
    "data-shaking": y > 0 || void 0,
    "data-over": r.phase === `ended` || void 0,
    "data-won": (r.phase === `ended` && e.winner) || void 0,
    "data-away": a !== null || void 0,
    children: [
      o > 0
        ? (0, G.jsxs)(
            `span`,
            { className: `ms-seat-count`, "data-tone": `vote`, children: [o, ` phiếu`] },
            `v${o}`,
          )
        : s > 0
          ? (0, G.jsxs)(
              `span`,
              { className: `ms-seat-count`, "data-tone": `wolf`, children: [`🐾 `, s] },
              `w${s}`,
            )
          : _
            ? (0, G.jsx)(
                `span`,
                {
                  className: `ms-seat-count`,
                  "data-tone": _.tone,
                  "data-leaving": ``,
                  "aria-hidden": `true`,
                  onAnimationEnd: v,
                  children: _.text,
                },
                `leaving`,
              )
            : null,
      h !== null &&
        (0, G.jsxs)(
          `span`,
          {
            className: `ms-seat-claws`,
            "aria-hidden": `true`,
            onAnimationEnd: (e) => e.target === e.currentTarget && g(),
            children: [(0, G.jsx)(`i`, {}), (0, G.jsx)(`i`, {}), (0, G.jsx)(`i`, {})],
          },
          h,
        ),
      d &&
        (0, G.jsx)(
          `span`,
          { className: `ms-seat-act`, "aria-hidden": `true`, onAnimationEnd: f, children: d.text },
          d.id,
        ),
      r.phase === `hunter` &&
        p &&
        (0, G.jsx)(`span`, {
          className: `ms-seat-gun`,
          role: `img`,
          "aria-label": `Đang ngắm bắn`,
          title: `Đang ngắm bắn`,
          children: (0, G.jsx)(`img`, {
            className: `pixel-art-icon`,
            src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAfklEQVR42mNgoDsQ4uX5T1BciJfnPwx3T5jxH5mPLs4ixMvzvyFIG2HU+fkM67YfwOkCFmTOiZsvGSzUxRkuzc5GUfTTMBHOZhTi5fnvoS3CYKEuzsDAwMCQkCTOoOCzD6vp7z5/YUSxoWHdVYaGdVcZ3n3+wkgwZHCFzhAAAF99Lo2MSTQvAAAAAElFTkSuQmCC`,
            alt: ``,
            draggable: !1,
          }),
        }),
      e.clues.length > 0 &&
        (0, G.jsx)(`span`, {
          className: `ms-seat-clues`,
          children: e.clues.map((e, t) =>
            (0, G.jsx)(
              `span`,
              { className: `ms-seat-seen`, "data-tone": e.tone, children: e.text },
              t,
            ),
          ),
        }),
      e.chief &&
        (0, G.jsx)(`span`, {
          className: `ms-seat-chief`,
          role: `img`,
          "aria-label": `Trưởng làng`,
          title: `Trưởng làng`,
          children: (0, G.jsx)(E, {
            src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAUElEQVR4nJ2RWwrAMAgEHe9/55SGpCxUxWS+Aruuj5gFjEWkuR3iUXr03pC1znCArhlgjtQpYnm+HaoiRLu/ki7/Jmqqar8OakzHrH62o5c8B6YsDlTk0QcAAAAASUVORK5CYII=`,
            size: 12,
            pixelated: !0,
          }),
        }),
      (e.cult || e.doused) &&
        (0, G.jsxs)(`span`, {
          className: `ms-seat-mark`,
          children: [
            e.cult &&
              (0, G.jsx)(`img`, {
                className: `pixel-art-icon`,
                src:
                  e.cult === `leader`
                    ? `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAYElEQVR4nGNgwAIexFz4D8LY5JgYSARM2EzHxqaODQ+wmPgATQyrDfIzdcAYL3gADZn/X//812JTA2MQ+wFaiLGga3yYfoXh6vtrcDY6YMTldmxAYYkBI8mhxEis6WQDAEMWOK5XCUlLAAAAAElFTkSuQmCC`
                    : `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAWUlEQVR4nGNgwAIexFz4D8LY5JgYKAUPkEzGZgsT1UzHJcbEgAX8v/b9Pwhjk8MwCaRQi00NjGGaHiDZwoLQAgGMWpyMMIUgNro8iun4AEwNyaHESIzpFAEAwes3kir3gjQAAAAASUVORK5CYII=`,
                alt: e.cult === `leader` ? `Giáo chủ` : `Tín đồ`,
                title: e.cult === `leader` ? `Giáo chủ` : `Tín đồ`,
                width: 12,
                height: 12,
              }),
            e.doused &&
              (0, G.jsx)(`img`, {
                className: `pixel-art-icon`,
                src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAZ0lEQVR4nGNgwAL+V+v9B2FsckwMJAImbKZjY1PHhv9YTPyPJgbXgMuT6HLkOek/HtNh4ISHCFgNqg2pTcTZAFc8uw6ropNnnzGYG0uB2YwwQXzOAmmw2PEGrBZuA2PrJbhmXIpB4gAYgiyxELF9/gAAAABJRU5ErkJggg==`,
                alt: `Đã tẩm xăng`,
                title: `Đã tẩm xăng`,
                width: 12,
                height: 12,
              }),
          ],
        }),
      (0, G.jsx)(fe, {
        name: e.name,
        onOpen: u,
        children: (0, G.jsxs)(`span`, {
          className: `ms-seat-face`,
          "data-grave": (m && r.phase !== `ended`) || void 0,
          children: [
            (0, G.jsx)(ae, {
              className: `ms-seat-avatar`,
              seed: e.avatar,
              fallback: e.name.charAt(0).toUpperCase(),
            }),
            m &&
              r.phase !== `ended` &&
              (0, G.jsx)(`img`, {
                className: `ms-seat-grave`,
                src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA+ElEQVR4nGNkwAG4uHn+w9jfvn5hxKWOEZfG588fMLx+8wospqdrhtMgRnTNly6fYrh56xaGTdev32Soq2nGMIQJn+bW1j4UQyKiglG8BgIs2PyFrBHGDgryxqaUAasB1dVFcM0wNsgL2AATA4WAaXAZkDwhDUWSkP+xBuLWR4sYFhTuwlDY1FILZ2fNCvo/LW0dI9aExMDAwJASZAnmP3z2lkFeShjMnrPuOJhO6HdjuHrlFcPBSUcQBnChaUTXjM0gWIpkBGlG1wgDIE0wPjIbBHafuAU2BGyAnooEg7gIH8PLN5/gCpD56HIwcOnOC1QvkApALgAAD6l59X7uV4MAAAAASUVORK5CYII=`,
                alt: `Đã bị loại`,
                draggable: !1,
              }),
            e.lover &&
              (0, G.jsx)(`span`, {
                className: `ms-seat-heart`,
                role: `img`,
                "aria-label": `Đôi tình nhân`,
                title: `Đôi tình nhân`,
                children: `♥`,
              }),
            e.silenced &&
              e.alive &&
              (0, G.jsx)(`span`, {
                className: `ms-seat-mute`,
                role: `img`,
                "aria-label": `Bị câm hôm nay`,
                title: `Bị câm hôm nay`,
                children: (0, G.jsx)(D, {
                  src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAiElEQVR4nJ2SgQ6AIAhEgf//52uaLqBDs9uahvA8HCK3IFxYnHVZSwB6Tk7s8eIsAFRVc+KEzp8SYmNlkE8yt/eQX4AAaSsRdgDMYgZhLRq7ZlhZOdkDsHBy7ACHD4sxBOFzsXiR1JDSka+zuoOHPYvYsFUA1nSLvSCshZf97MTPS/kGVWvZ0QXe5mn6b+qgawAAAABJRU5ErkJggg==`,
                }),
              }),
          ],
        }),
      }),
      (0, G.jsx)(`div`, {
        className: `ms-seat-head`,
        children: (0, G.jsx)(`strong`, {
          className: `ms-seat-name`,
          "data-len": or(e.name),
          children: sr(e.name),
        }),
      }),
      (0, G.jsx)(`div`, {
        className: `ms-seat-body`,
        children:
          a === null
            ? (0, G.jsx)(Or, { villager: e, session: r })
            : (0, G.jsx)(`span`, {
                className: `ms-status`,
                "data-tone": a.waiting ? `turn` : `bad`,
                role: `status`,
                children: (0, G.jsx)(me, { away: a }),
              }),
      }),
      i &&
        (0, G.jsx)(
          `p`,
          {
            className: `ms-seat-bubble`,
            "data-align": x,
            "aria-live": `polite`,
            "aria-label": `${e.name}: ${i.text}`,
            children: (0, G.jsx)(re, { text: i.text, big: !0 }),
          },
          i.id,
        ),
    ],
  });
}
function wr(e, t) {
  return t.phase === `day`
    ? { key: `ready:${e.readyToVote}`, text: e.readyToVote ? `Bỏ phiếu ngay` : `Hủy` }
    : t.phase === `vote`
      ? {
          key: `vote:${e.ballot ?? ``}`,
          text: e.ballot === `skip` ? `Bỏ qua` : e.ballot ? `Bỏ phiếu` : `Hủy phiếu`,
        }
      : t.phase === `election`
        ? {
            key: `elect:${e.ballot ?? ``}`,
            text: e.ballot === `skip` ? `Không bầu` : e.ballot ? `Bầu` : `Hủy phiếu`,
          }
        : null;
}
function Tr(e, t) {
  let n =
      e > 0
        ? { tone: `vote`, text: `${e} phiếu` }
        : t > 0
          ? { tone: `wolf`, text: `🐾 ${t}` }
          : null,
    [r, i] = (0, U.useState)(n),
    [a, o] = (0, U.useState)(null);
  return (n?.text !== r?.text && (i(n), o(n ? null : r)), [a, () => o(null)]);
}
function Er(e, t) {
  let [n, r] = (0, U.useState)(e),
    [i, a] = (0, U.useState)(null);
  return (e !== n && (r(e), e && t === `claws` && a((i ?? 0) + 1)), [i, () => a(null)]);
}
function Dr(e) {
  let t = e?.key ?? null,
    [n, r] = (0, U.useState)(t),
    [i, a] = (0, U.useState)(null);
  return (
    t !== n &&
      (r(t),
      e && n?.split(`:`)[0] === t?.split(`:`)[0] && a({ id: (i?.id ?? 0) + 1, text: e.text })),
    [i, () => a(null)]
  );
}
function Or({ villager: e, session: t }) {
  let { phase: n, matchStatus: r } = t;
  if (r === `waiting` || !e.inGame)
    return e.isHost
      ? (0, G.jsx)(`span`, { className: `ms-status`, children: `Chủ phòng` })
      : (0, G.jsx)(`span`, {
          className: `ms-status`,
          "data-tone": e.ready ? `good` : void 0,
          children: e.ready ? `Sẵn sàng` : `Chưa sẵn sàng`,
        });
  if (n === `ended`) {
    let t = e.role ? c[e.role].name : e.winner ? `Thắng` : `Thua`;
    return (0, G.jsx)(`span`, {
      className: `ms-status`,
      "data-tone": e.winner ? `good` : `bad`,
      "data-long": t.length > 10 || void 0,
      "data-mid": t.length > 8 || void 0,
      children: t,
    });
  }
  if (e.left) {
    let t = e.revealed && e.role ? ` (${c[e.role].name})` : ``;
    return (0, G.jsxs)(`span`, {
      className: `ms-status`,
      "data-tone": `bad`,
      children: [`Đã rời phòng`, t],
    });
  }
  return n === `badge` && t.badgeSeat === e.seat
    ? (0, G.jsx)(`span`, { className: `ms-status`, "data-tone": `turn`, children: `Đang trao…` })
    : n === `hunter` && t.hunterSeat === e.seat
      ? (0, G.jsx)(`span`, { className: `ms-status`, "data-tone": `turn`, children: `Ngắm bắn` })
      : e.alive
        ? n === `day`
          ? e.readyToVote
            ? (0, G.jsx)(`span`, {
                className: `ms-status`,
                "data-tone": `good`,
                children: `Muốn vote`,
              })
            : e.silenced
              ? (0, G.jsx)(`span`, {
                  className: `ms-status`,
                  "data-tone": `bad`,
                  children: `Bị câm`,
                })
              : (0, G.jsx)(`span`, { className: `ms-status`, children: `Thảo luận` })
          : n === `election` || n === `elected`
            ? e.ballot === `skip`
              ? (0, G.jsx)(`span`, { className: `ms-status`, children: `Không bầu` })
              : e.ballot
                ? (0, G.jsx)(`span`, {
                    className: `ms-status`,
                    "data-tone": `turn`,
                    children: `Đã bầu`,
                  })
                : (0, G.jsx)(`span`, { className: `ms-status`, children: `Chưa bầu` })
            : n === `vote` || n === `verdict`
              ? e.ballot === `skip`
                ? (0, G.jsx)(`span`, { className: `ms-status`, children: `Bỏ qua` })
                : e.ballot
                  ? (0, G.jsx)(`span`, {
                      className: `ms-status`,
                      "data-tone": `turn`,
                      children: `Đang vote`,
                    })
                  : (0, G.jsx)(`span`, { className: `ms-status`, children: `Chưa vote` })
              : n === `night` || n === `witch`
                ? (0, G.jsxs)(`span`, {
                    className: `ms-status ms-status-sleep`,
                    role: `img`,
                    "aria-label": `Đang ngủ`,
                    children: [
                      (0, G.jsx)(`i`, { children: `z` }),
                      (0, G.jsx)(`i`, { children: `z` }),
                      (0, G.jsx)(`i`, { children: `z` }),
                    ],
                  })
                : e.silenced
                  ? (0, G.jsx)(`span`, {
                      className: `ms-status`,
                      "data-tone": `bad`,
                      children: `Bị câm`,
                    })
                  : null
        : e.revealed && e.role
          ? (0, G.jsx)(`span`, {
              className: `ms-status`,
              "data-tone": `bad`,
              children: c[e.role].name,
            })
          : null;
}
function kr({ roles: e, cards: n, awake: r = [], onClose: i }) {
  let [a, o] = (0, U.useState)(null),
    s = (e) => r.includes(e),
    c = l.filter((t) => e[t] > 0).sort((t, n) => Number(s(n)) - Number(s(t)) || e[n] - e[t]);
  return (0, G.jsxs)(G.Fragment, {
    children: [
      (0, G.jsxs)(k, {
        open: !0,
        onClose: i,
        label: `Các vai trò trong ván`,
        size: `lg`,
        footerOnlyCloses: !0,
        footer: (0, G.jsx)(`div`, {
          className: `modal-actions modal-actions--single`,
          children: (0, G.jsx)(`button`, {
            type: `button`,
            className: `btn`,
            onClick: i,
            children: `Đóng`,
          }),
        }),
        children: [
          (0, G.jsxs)(`div`, {
            className: `ms-panel-head ms-role-list-head`,
            children: [
              (0, G.jsx)(`h3`, { children: `Các vai trò trong ván` }),
              (0, G.jsx)(`span`, { className: `ms-panel-count`, children: t(e) }),
            ],
          }),
          (0, G.jsx)(`ul`, {
            className: `ms-role-grid ms-role-grid--wrap`,
            children: c.map((t) =>
              (0, G.jsxs)(
                `li`,
                {
                  "data-asleep": (r.length > 0 && !s(t)) || void 0,
                  children: [
                    (0, G.jsx)(Ye, { role: t, cards: n, count: e[t], onClick: () => o(t) }),
                    s(t) &&
                      (0, G.jsx)(`span`, {
                        className: `ms-role-awake-tag`,
                        "aria-hidden": `true`,
                        children: `Đang thức`,
                      }),
                  ],
                },
                t,
              ),
            ),
          }),
        ],
      }),
      a && (0, G.jsx)(Ue, { role: a, cards: n, onClose: () => o(null) }),
    ],
  });
}
var Ar = 1500;
function jr({ role: e, cards: t, packmates: n, kicker: r = `Bạn là`, onFlip: i, onDone: a }) {
  let o = c[e],
    s = (0, U.useRef)(i);
  return (
    (0, U.useEffect)(() => {
      let e = window.setTimeout(() => s.current?.(), Ar);
      return () => window.clearTimeout(e);
    }, []),
    (0, G.jsxs)(`div`, {
      className: `ms-reveal`,
      "data-team": o.team,
      role: `dialog`,
      "aria-label": `Vai của bạn: ${o.name}`,
      onClick: a,
      onAnimationEnd: (e) => {
        e.target === e.currentTarget && a();
      },
      children: [
        (0, G.jsxs)(`div`, {
          className: `ms-reveal-stage`,
          children: [
            (0, G.jsx)(`div`, {
              className: `ms-reveal-card`,
              children: (0, G.jsxs)(`div`, {
                className: `ms-reveal-flip`,
                children: [
                  (0, G.jsx)(`img`, {
                    className: `ms-reveal-face ms-reveal-back`,
                    src: t.back,
                    alt: ``,
                    width: t.width,
                    height: t.height,
                    draggable: !1,
                  }),
                  (0, G.jsx)(`img`, {
                    className: `ms-reveal-face ms-reveal-front`,
                    src: t.files[e],
                    alt: ``,
                    width: t.width,
                    height: t.height,
                    draggable: !1,
                  }),
                ],
              }),
            }),
            (0, G.jsxs)(`div`, {
              className: `ms-reveal-text`,
              children: [
                (0, G.jsx)(`p`, { className: `ms-reveal-kicker`, children: r }),
                (0, G.jsx)(`h2`, { className: `ms-reveal-name`, children: o.name }),
                (0, G.jsx)(`p`, { className: `ms-reveal-team`, children: p[o.team] }),
                (0, G.jsx)(`p`, { className: `ms-reveal-summary`, children: o.summary }),
                n.length > 0 &&
                  (0, G.jsxs)(`p`, {
                    className: `ms-reveal-pack`,
                    children: [`Đồng đội: `, n.join(`, `)],
                  }),
              ],
            }),
          ],
        }),
        (0, G.jsx)(`p`, { className: `ms-reveal-skip`, children: `Chạm để tiếp tục` }),
      ],
    })
  );
}
var Mr = 60,
  Nr = { [c[`giao-chu`].name]: W },
  Pr = { sói: we, "linh hồn": xe, "gọi hồn": Ce, "tình nhân": Se, "giáo phái": be },
  Fr = { poisoning: !1, aim: null };
function Ir(e, t) {
  let n = e.findIndex((e) => e.isMe || e.seat === t);
  return n < 0 ? [...e] : [...e.slice(n), ...e.slice(0, n)];
}
function Lr(e, t, n) {
  let { me: r, phase: i, prompt: a, secret: o } = e;
  if (!r || !t.inGame || e.matchStatus !== `playing`) return !1;
  if (a === `medium`) return i === `night` && !t.alive && !o?.seance;
  if (!t.alive) return !1;
  switch (a) {
    case `wolf`:
      return i === `night` && !t.packmate && !t.isMe;
    case `guard`:
      return i === `night` && t.seat !== o?.guardLast;
    case `seer`:
      return i === `night` && !t.isMe;
    case `detective`:
      return i === `night` && !t.isMe && !o?.detectiveResults.some((e) => e.seats.includes(t.seat));
    case `wolfseer`:
      return i === `night` && !t.packmate && !t.isMe;
    case `silencer`:
      return i === `night` && !t.isMe && t.seat !== o?.silenceLast;
    case `cupid`:
      return i === `night`;
    case `cultist`:
      return (
        i === `night` && !t.isMe && !o?.cult.includes(t.seat) && !o?.cultRefused.includes(t.seat)
      );
    case `arsonist`:
      return i === `night` && !t.isMe && !o?.doused.includes(t.seat);
    case `witch`:
      return n.poisoning && !t.isMe;
    case `hunter`:
    case `badge`:
      return !t.isMe;
  }
  return r.alive && ((i === `vote` && !t.isMe) || i === `election`);
}
function Rr(e, t) {
  let { phase: n, prompt: r, secret: i } = e,
    a = (e, t) => ({ nightAims: t.filter((e) => !!e), nightKind: e });
  if (n === `night` && (r === `guard` || r === `seer`)) return a(r, [i?.target]);
  if (n === `night` && r === `wolfseer`) return a(`seer`, [i?.target]);
  if (n === `night` && r === `detective`) return a(`detective`, i?.detectivePicks ?? []);
  if (n === `night` && r === `silencer`) return a(`silence`, [i?.target]);
  if (n === `night` && r === `cupid`) return a(`cupid`, i?.cupidPicks ?? []);
  if (n === `night` && r === `cultist`) return a(`recruit`, [i?.target]);
  if (n === `night` && r === `arsonist`) return a(`douse`, i?.igniteArmed ? i.doused : [i?.target]);
  if ((n === `night` || n === `witch`) && e.myRole === `thay-dong` && e.me?.alive)
    return a(`seance`, [i?.seance]);
  if (n === `witch` && r === `witch`) {
    let e = i?.witchChoice;
    return e?.heal ? a(`heal`, [i?.witchVictim]) : a(`poison`, [e?.poison]);
  }
  return n === `hunter` && r === `hunter`
    ? a(`shot`, [t.aim])
    : n === `badge` && r === `badge`
      ? a(`badge`, [t.aim])
      : { nightAims: [], nightKind: null };
}
function zr(e, t, n, r, i) {
  let { prompt: a, secret: o, me: s } = t,
    c =
      a === `hunter` || a === `badge`
        ? n.aim === e.seat
        : a === `witch`
          ? o?.witchChoice?.poison === e.seat
          : a === `cupid`
            ? !!o?.cupidPicks.includes(e.seat)
            : a === `detective`
              ? !!o?.detectivePicks.includes(e.seat)
              : a === `medium`
                ? o?.seance === e.seat
                : a
                  ? o?.target === e.seat
                  : (t.phase === `vote` || t.phase === `election`) && s?.ballot === e.seat;
  return {
    seat: e.seat,
    role: e.isMe && !e.revealed && t.phase !== `ended` ? null : e.role,
    alive: !e.inGame || e.alive || xr(e, t),
    selectable: Lr(t, e, n),
    ballot: Br.has(t.phase) && e.ballot && e.ballot !== `skip` ? e.ballot : null,
    wolfPick: t.phase === `night` && a === `wolf` ? (o?.wolfPicks[e.seat] ?? null) : null,
    ...(e.isMe ? Rr(t, n) : { nightAims: [], nightKind: null }),
    isMe: e.isMe,
    votes: r.get(e.seat) ?? 0,
    selected: c,
    packmate: e.packmate,
    wolfPicks: i.get(e.seat) ?? 0,
    bitten: t.phase === `witch` && a === `witch` && o?.witchVictim === e.seat,
  };
}
var Br = new Set([`vote`, `verdict`, `election`, `elected`]);
function Vr(e) {
  let t = (t) => {
    let n = e.villagers.find((e) => e.seat === t);
    return n
      ? [{ id: n.sessionId, name: n.name, avatar: n.avatar, role: n.revealed ? n.role : null }]
      : [];
  };
  switch (e.phase) {
    case `dawn`:
      return e.deaths.length > 0
        ? {
            tone: `death`,
            title: `Trời sáng`,
            subtitle: `Đêm qua có người đã bị loại`,
            people: e.deaths.flatMap(t),
          }
        : { tone: `calm`, title: `Trời sáng`, subtitle: `Đêm qua bình yên, không ai bị loại` };
    case `verdict`:
      return e.hanged
        ? { tone: `death`, title: `Trục xuất!`, people: t(e.hanged) }
        : { tone: `calm`, title: `Không ai bị trục xuất`, subtitle: `Làng chưa thống nhất được` };
    case `elected`:
      return e.chief
        ? { tone: `win`, title: `Trưởng làng`, people: t(e.chief) }
        : { tone: `calm`, title: `Không có Trưởng làng`, subtitle: `Không ai được bầu` };
    case `ended`:
      return e.winnerTeam
        ? {
            tone: `win`,
            ...(K(e)
              ? {
                  title: K(e) === `won` ? `Bạn thắng!` : `Bạn thua`,
                  subtitle: `${s[e.winnerTeam]} thắng!`,
                }
              : { title: `${s[e.winnerTeam]} thắng!` }),
            finale: e.winnerTeam,
            outcome: K(e),
            people: e.villagers.filter((e) => e.winner).flatMap((e) => t(e.seat)),
          }
        : { tone: `calm`, title: `Hòa!`, subtitle: `Không ai sống sót`, finale: `draw` };
    default:
      return null;
  }
}
var Hr = {
    dawn: 4800,
    verdict: 4800,
    elected: 4800,
    ended: 4800,
    night: 1800,
    hunter: 1800,
    election: 1800,
    badge: 1800,
    day: 1800,
    vote: 1800,
  },
  Ur = 2e3,
  Wr = new Set([`verdict`, `elected`]);
function Gr(e, t) {
  return e.map((e) => {
    let n = t.find((t) => t.seat === e.seat);
    return n ? { ...e, ballot: n.ballot, readyToVote: n.readyToVote } : e;
  });
}
var Kr = new Set([`night`, `hunter`, `election`, `badge`, `day`, `vote`]),
  qr = `giáo phái`;
function Jr({ player: e, onHome: t }) {
  let n = br(),
    r =
      n.chat.channel === qr
        ? n.myRole === `giao-chu`
          ? `Nhắn ẩn danh…`
          : `Nhắn giáo phái…`
        : void 0;
  return (0, G.jsx)(S, {
    session: n,
    player: e,
    onHome: t,
    rosterInCanvas: !0,
    dockRoomButtons: !0,
    chatAliasIcons: Nr,
    chatChannelIcons: Pr,
    chatPlaceholder: r,
    playStatus: n.isSpectator ? `Đang xem Ma Sói` : _(n),
    settings: (0, G.jsx)(y, { session: n }),
    canvas: (0, G.jsx)(Yr, { session: n }),
  });
}
function Yr({ session: e }) {
  let t = te(`ma-soi`, `pieces`, h, e.art),
    [n, r] = (0, U.useState)(0),
    i = e.phase === `reveal` && e.myRole !== null && e.game !== n,
    [a, o] = (0, U.useState)(0),
    s = e.matchStatus === `playing` && !!e.secret?.cursed && e.game !== a,
    l = (0, U.useMemo)(
      () => e.villagers.filter((e) => e.packmate).map((e) => e.name),
      [e.villagers],
    ),
    u = te(`ma-soi`, `background`, g, e.art),
    d = (0, U.useCallback)((e) => new dn(e, t, u), [u, t]),
    { insets: f, bottomRef: p } = de(),
    [y, S] = _e(),
    C = x(e.chat.messages),
    ee = pe(e.players, e.matchStatus),
    [w, T] = (0, U.useState)(Fr),
    D = `${e.game}:${e.day}:${e.phase}`,
    [O, k] = (0, U.useState)(D);
  O !== D && (k(D), T(Fr));
  let re = { key: D, phase: e.phase, hunterSeat: e.hunterSeat, villagers: e.villagers },
    [A, ie] = (0, U.useState)(re),
    [j, ae] = (0, U.useState)(null),
    [oe, se] = (0, U.useState)({ from: e.phase, hunter: null }),
    [ce, le] = (0, U.useState)(e.phase === `ended` ? e.game : 0),
    [M, fe] = (0, U.useState)(e.game);
  M !== e.game && (fe(e.game), e.phase === `ended` && le(e.game));
  let me = e.phase === `ended` && ce === e.game;
  if (A.key !== D) {
    let t = e.matchStatus === `waiting` ? 0 : (Hr[e.phase] ?? 0),
      n = Wr.has(e.phase)
        ? { ...A, villagers: Gr(A.villagers, e.villagers) }
        : Br.has(A.phase)
          ? {
              ...A,
              phase: e.phase === `ended` ? `dawn` : e.phase,
              villagers: Gr(A.villagers, e.villagers),
            }
          : A,
      r = e.phase === `ended` ? Me(A.villagers, e.villagers) : null;
    (ae(
      r
        ? { board: { ...A, villagers: r }, forKey: D, ms: Ur, untold: !0 }
        : t > 0 && A.villagers.length > 0
          ? { board: n, forKey: D, ms: t }
          : null,
    ),
      se({ from: A.phase, hunter: A.hunterSeat }),
      ie(re));
  } else (A.villagers !== e.villagers || A.hunterSeat !== e.hunterSeat) && ie(re);
  (0, U.useEffect)(() => {
    if (!j) return;
    let e = window.setTimeout(
      () => ae(j.untold ? { board: j.board, forKey: j.forKey, ms: Hr.ended ?? 0 } : null),
      j.ms,
    );
    return () => window.clearTimeout(e);
  }, [j]);
  let N = j !== null && j.forKey === D,
    P = N ? j.board : re,
    F = N && j.untold === !0,
    I =
      e.phase === `dawn`
        ? `claws`
        : e.phase === `verdict`
          ? `noose`
          : oe.from === `hunter`
            ? `shot`
            : null,
    L = ar(e, P.villagers, I, !F && !me),
    R = (0, U.useMemo)(
      () => (N ? { ...e, phase: P.phase, hunterSeat: P.hunterSeat, villagers: P.villagers } : e),
      [P, N, e],
    ),
    [z, he] = (0, U.useState)(!1);
  z && e.matchStatus === `playing` && he(!1);
  let B = e.matchStatus === `waiting` || (e.matchStatus !== `playing` && z);
  z && e.phase === `ended` && ce !== e.game && le(e.game);
  let V = !B && R.phase === `ended`,
    ge = e.phase === `ended` && !B && !F ? je(e) : null,
    H = ge?.side ?? null,
    ve = ge !== null && ge.cheer && !me,
    W = (0, U.useMemo)(() => ({ top: f.top + (B ? 0 : Mr), bottom: f.bottom }), [B, f]),
    be =
      P.villagers.length > 0 && e.isSpectator
        ? ne(
            e,
            P.villagers.map((e) => e.seat),
          )
        : null,
    xe = (0, U.useMemo)(() => (B ? [] : Ir(P.villagers, be)), [P.villagers, B, be]),
    Se = (0, U.useMemo)(
      () => (S ? Vt(S.width, S.height, xe.length, W, V) : null),
      [V, W, xe.length, S],
    ),
    Ce = (0, U.useMemo)(() => {
      let t = new Map();
      if (Br.has(P.phase))
        for (let e of P.villagers) {
          let n = e.chief && (P.phase === `vote` || P.phase === `verdict`) ? ye : 1;
          e.ballot && e.ballot !== `skip` && t.set(e.ballot, (t.get(e.ballot) ?? 0) + n);
        }
      let n = new Map();
      for (let t of Object.values(e.secret?.wolfPicks ?? {})) n.set(t, (n.get(t) ?? 0) + 1);
      let r = xe.map((e) => {
        let r = zr(e, R, w, t, n);
        return N ? { ...r, selectable: !1 } : r;
      });
      return {
        phase: F ? P.phase : e.phase,
        gameOver: V,
        finale: H ? { side: H, cheer: ve } : null,
        deathCause: I,
        shooterSeat: oe.hunter,
        seats: r,
        insets: W,
      };
    }, [V, H, ve, F, W, xe, w, e.phase, e.prompt, e.secret, e.matchStatus, R, N, I, oe.hunter]),
    we = (t) => {
      let n = e.villagers.find((e) => e.seat === t);
      if (!n) return;
      let r = n.seat;
      switch (e.prompt) {
        case `wolf`:
        case `guard`:
        case `seer`:
        case `wolfseer`:
        case `silencer`:
        case `cultist`:
        case `arsonist`:
          e.nightTarget(e.secret?.target === r ? null : r);
          return;
        case `cupid`:
        case `detective`:
          e.nightTarget(r);
          return;
        case `medium`:
          e.nightTarget(r);
          return;
        case `witch`:
          (T({ ...w, poisoning: !1 }), e.witch(!1, r));
          return;
        case `hunter`:
        case `badge`:
          T({ ...w, aim: w.aim === r ? null : r });
          return;
      }
      (e.phase === `vote` || e.phase === `election`) && e.vote(r);
    },
    Ee = b(),
    De = Ce.seats.some((e) => e?.selectable),
    Oe = () => {
      if (e.matchStatus === `playing`) {
        switch (e.prompt) {
          case `wolf`:
          case `guard`:
          case `seer`:
          case `wolfseer`:
          case `silencer`:
          case `cultist`:
          case `arsonist`:
            e.secret?.target && e.nightTarget(null);
            return;
          case `detective`:
            e.secret?.detectivePicks.length && e.nightTarget(null);
            return;
          case `medium`:
            return;
          case `cupid`:
            e.secret?.cupidPicks.length && e.nightTarget(null);
            return;
          case `witch`:
            (e.secret?.witchChoice?.poison && e.witch(!1, null),
              w.poisoning && T({ ...w, poisoning: !1 }));
            return;
          case `hunter`:
          case `badge`:
            w.aim && T({ ...w, aim: null });
            return;
        }
        (e.phase === `vote` || e.phase === `election`) &&
          e.me?.ballot &&
          e.me.ballot !== `skip` &&
          e.vote(null);
      }
    },
    [ke, Ae] = (0, U.useState)(null),
    K =
      e.matchStatus === `playing`
        ? Ne(
            e.myRole,
            e.secret,
            e.me?.seat ?? null,
            (t) => e.villagers.find((e) => e.seat === t)?.name ?? `Ghế ${t}`,
            e.settings.roles[`soi-tien-tri`] > 0,
          )
        : null,
    [Pe, Fe] = (0, U.useState)({ game: 0, count: 0 }),
    Ie = Pe.game === e.game ? Pe.count : 0;
  K && ke === e.myRole && Ie !== K.count && Fe({ game: e.game, count: K.count });
  let q = K ? Math.max(0, K.count - Ie) : 0,
    [Re, ze] = (0, U.useState)(!1);
  Re && e.matchStatus !== `playing` && ze(!1);
  let Be = e.matchStatus === `playing` ? null : (e.secret?.record ?? null),
    [Ve, We] = (0, U.useState)(!1);
  Ve && !Be && We(!1);
  let [Ge, Ke] = (0, U.useState)(0),
    [Je, Ye] = (0, U.useState)(0),
    Xe = e.secret?.lovers ?? [];
  (e.matchStatus === `playing` &&
    e.phase === `day` &&
    !N &&
    e.game !== Ge &&
    e.me?.alive &&
    Xe.includes(e.me.seat) &&
    (Ke(e.game), Ye(e.game)),
    (0, U.useEffect)(() => {
      if (!Je) return;
      let e = window.setTimeout(() => Ye(0), 4800);
      return () => window.clearTimeout(e);
    }, [Je]));
  let Qe = Je === e.game && e.phase === `day`,
    $e = Qe
      ? {
          tone: `love`,
          title: `Bạn đã được ghép đôi!`,
          subtitle: `Với ${e.villagers.find((e) => Xe.includes(e.seat) && !e.isMe)?.name ?? ``}. Một người bị loại, người kia bị loại theo. Từ đêm nay hai bạn chat riêng được.`,
          people: e.villagers
            .filter((e) => Xe.includes(e.seat))
            .map((e) => ({ id: e.sessionId, name: e.name, avatar: e.avatar, role: null })),
        }
      : null,
    [et, tt] = (0, U.useState)(``),
    [J, rt] = (0, U.useState)(``),
    it = e.secret,
    at = e.phase === `day` || e.phase === `night`,
    ot =
      e.matchStatus !== `playing` || N || Qe || !e.me?.alive || !at
        ? ``
        : it?.cultJoined && it.cultJoined === e.me.seat && e.phase === `day`
          ? `joined:${e.game}:${e.day}`
          : it?.cultLapsed
            ? `lapsed:${e.game}`
            : ``;
  (ot && ot !== et && (tt(ot), rt(ot)),
    (0, U.useEffect)(() => {
      if (!J) return;
      let e = window.setTimeout(() => rt(``), 4800);
      return () => window.clearTimeout(e);
    }, [J]));
  let st =
      !J || J !== et
        ? null
        : J.startsWith(`joined`)
          ? {
              tone: `cult`,
              title: `Bạn đã vào giáo phái!`,
              subtitle: `Giáo chủ giấu mặt. Giờ bạn thắng cùng giáo phái.`,
            }
          : J.startsWith(`lapsed`)
            ? { tone: `cult`, title: `Giáo phái đã tan`, subtitle: `Bạn trở về phe cũ.` }
            : null,
    ct = e.matchStatus === `playing` && e.secondsLeft >= 0,
    lt = F ? `` : v(e, w),
    Y = e.matchStatus === `playing` ? m(e.phase, e.day, e.settings.roles) : [],
    ut = Y.length > 0 && !B,
    dt = B || F || me || e.matchStatus === `waiting` ? null : Vr(e);
  return (0, G.jsxs)(`div`, {
    ref: y,
    className: `ma-soi-theme ms-stage`,
    "data-night": e.phase === `night` || e.phase === `witch` || void 0,
    "data-awake": ut || void 0,
    style: { "--awake-n": Y.length },
    onCopy: (e) => e.preventDefault(),
    onCut: (e) => e.preventDefault(),
    children: [
      (0, G.jsx)(ue, {
        createScene: d,
        handlers: { onSeatSelected: we, onEmptyTap: Oe, onCardInfo: Ae },
        view: Ce,
        size: qt,
        pixelArt: t.pixelArt,
        className: `ms-board`,
        label: `Làng Ma Sói`,
      }),
      (0, G.jsxs)(`div`, {
        className: `ms-overlays`,
        children: [
          !B &&
            (0, G.jsxs)(`div`, {
              className: `ms-banner`,
              "data-ended": H !== null || void 0,
              style: { top: f.top + 6 },
              role: `status`,
              "aria-live": `polite`,
              children: [
                (0, G.jsxs)(`div`, {
                  className: `ms-banner-head`,
                  children: [
                    (0, G.jsx)(`span`, { className: `ms-banner-title`, children: _(F ? R : e) }),
                    ct &&
                      (0, G.jsxs)(`span`, {
                        className: `ms-banner-clock`,
                        "data-low": e.secondsLeft <= 5 || void 0,
                        children: [e.secondsLeft, `s`],
                      }),
                  ],
                }),
                lt && (0, G.jsx)(`p`, { className: `ms-banner-hint`, children: lt }),
              ],
            }),
          ut &&
            (0, G.jsxs)(`button`, {
              type: `button`,
              className: `ms-awake`,
              style: { top: f.top + 6 },
              "aria-label": `Đang thức: ${Y.map((e) => c[e].name).join(`, `)}. Chạm để xem các vai`,
              title: `Xem các vai`,
              onClick: () => ze(!0),
              children: [
                (0, G.jsx)(`span`, {
                  className: `ms-awake-title`,
                  "aria-hidden": `true`,
                  children: `Đang thức`,
                }),
                (0, G.jsx)(`span`, {
                  className: `ms-awake-cards`,
                  children: Y.map((e) =>
                    (0, G.jsx)(
                      `img`,
                      { src: t.files[e], alt: ``, width: t.width, height: t.height, draggable: !1 },
                      e,
                    ),
                  ),
                }),
              ],
            }),
          dt &&
            !s &&
            (0, G.jsx)(
              He,
              { ...dt, cards: t, small: S !== null && (S.width < 700 || S.height < 480) },
              D,
            ),
          $e && !s && (0, G.jsx)(He, { ...$e }, `love:${e.game}`),
          st && !s && (0, G.jsx)(He, { ...st }, J),
          e.matchStatus !== `waiting` &&
            Kr.has(e.phase) &&
            (0, G.jsx)(
              `p`,
              { className: `ms-phase-toast`, "aria-hidden": `true`, children: _(e) },
              D,
            ),
          ke &&
            !B &&
            (0, G.jsx)(Ue, {
              role: ke,
              cards: t,
              onClose: () => Ae(null),
              below: K && ke === e.myRole ? (0, G.jsx)(Le, { log: K }) : null,
            }),
          e.matchStatus === `playing` &&
            e.myRole &&
            !B &&
            (0, G.jsx)(Ze, {
              role: e.myRole,
              cards: t,
              bottom: f.bottom + 8,
              news: q,
              onDetail: () => Ae(e.myRole),
            }),
          e.matchStatus === `playing` &&
            (0, G.jsx)(`button`, {
              type: `button`,
              className: `btn ms-roles-fab`,
              style: { bottom: f.bottom + 8 },
              "aria-label": `Các vai trò trong ván`,
              title: `Các vai trò trong ván`,
              onClick: () => ze(!0),
              children: (0, G.jsx)(E, {
                src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAJ2ElEQVR4nO1cW6xdVRUda59bgQIGhEJ59JZiW6APJcYQouERP/wwaPxSo0aMRoMaQAOJ/PDh40M++PHHACHBBCEhvDVIIBDkEdBERXpLtbdUIC3SB7SlpYV77znLrGTMZLiy1n6cvc+5Bc9Mdta556y9HmPPOdacc619nfceE8lLUfLbRCYAVctEgypkAlCFTACqkAlAFTKFo0OcfD6q/I7FBqjHsp/Q6gH+zwFyAsyxAI4DcATAeziKZDE5yAP4EoCHAewG8BaAHQDu4vcnEEQ1v1jKfvtAapDjdTyAXwL4NoA3APwBwCYA/wKwk98NBMiCVz/iKP3N855OOcyNORZznMApADYQlLcbtlEQiIJa9k6C11xXgI0aIBddPiJklaUAlgP4OIB1vDYC+Ai1KpjiPQAOUvNDO98A8HUAjwJ4AcAMgMM1FoKxA+QSQJQ9vdMIxHnUpADGGgBnkaxzshXAtwD8mRoUgJoFMM3fXwfwVwDPAHgOwGYA78oYg/hxAdRjp4OSJTmYwEoAawGsp0aEz+cAOClzj7YXA76EJnk5Jx++uw7Ar1gn/K4SAPsbgFsB/HEYkIYByCU6CGZwBoDVohEBkHMBnJ5ZLVXLYg3MyTxB+BNBCnIFgN/ThGxsXh6gyR0Avit9+1EAVMjT/RyAL4h5nE1/JiX9mkD46CoSdY1LLqMZXQDgRdEeratmHgC7BcBV0TzKJQBU83IsT/feP+LT0vfez/Na8N4PeMUyYN2FqG4dCfWDXM3xnOi938vvcu0N5L7LeF+vzrzr+kEFy1MBPE4uMa5QjTCfRDXCnrp9tjopDdoP4FWS8RYAf6GW/oht2IoEai64qt0N4KsAlmXGr9xzJU3UdWliPQ7wdgDfATBH3lExs1CC1QmpHOHSPUuyDcvzPwFsB7Anqhu86ocEICufppmZuZwM4JMAPgvgEgAXcrU0IMx3egnAp+r6SHUAKtjYSk5kacQL1kDqiYT73uTEXyYY4dpGbzmQbkp6AsY6coxppnHZTq6IhzOccik1xeobQEEzPwFgIbPg/I/UMTHH8mIu2/3IjJyYx79pHjO8goa8BuBQpm01SV3V+vI5mNxeaoOZNOhUTlPzbBwFyXqONAC2NSVA7JY5VBJ1E4CWRcujqfpjAG4kELtK2jBz01WqzIeyJx845hUCZCub9b2WAJmG2Ao34CobtxfkKXEDBl1G829nlucBydTA6RH4npCxp0ovRNpRJQZqMAvIPVYGXwsyJkuhBG/809EcrXw2aqO1Bg1YzsgT1A43Mjo/3CbmqZDQd0qCUxrzoCdvrZDxWrmPnrXOq7UGeZavkQtiYgue8pliEnWkbj3rZ3M0XivPF/PS7z8TJeTs9xdpCQZaZwA5AAe4Gul3RoCBC5pOvE5dm8QsibeI7l3F5d2+87KCpdp5tim11K3YY2krhiazUlxQJo4+lIYeObH2d/JCBMbJBMnm0me4c1E0PyufidrtPOW6qSYXlAEd6twA4OYo3kqJ/T5HLdI+BmJm1jZK+Gd/U/4JUjfU8CyDs5fjgqqOjSvCU/8huSu0e70suSmAzV8JPPT5xEq2McM/C5zfgO3/nXnv+oFqAw3yLLfS+4254Fzmd8q4xbTnBwTnfeZybhUydQ1WMheZd79r/mlS2bPcwRAh5oKPCRekJmmEHpy9H0tyK4D9PYKkdVN9b4lMyeqtpabMd80/enOVeNZ9n3GUdmTu//klbZr2fJMeucVFCtKd/NtCBu0b9KYPykMxgFbQzTD+me6Kf3KTqaq7ORp4vJLltOejAH6SMMMl5IuQfL9XAIh3WPcyLrM+rd5xzGSCYGtmUf0f45+RaFAdLjCy9Bnt+T6zjqY9KlME6YsAHgBwTFTPSDxwIGTixjshqwgGy2/KOFrxT9MbfLSSxVywRlIUcWx0LJNeZSSuID1KjdOEXFnIYdp7KKIAm9/T0RxGCtB2bqXEXLCSq1NKe67kTkZKe1IghUTYE0yvqBhA+gA0u6hkbn0d4BJv340MoAHLXYzLYi5Yyr0ua1e156fRhMrE7uvTQbR+wK1p82t0/IGDToxAVP7ZOwz/aAd1pRdxgeaG9EnaShR+v5YuQJxoQ0Xu6AaJv2yyljyLtWE5VzPVINeWf4a5yUVPyWdCDpW1DdTbQHyS6VI9sGDJs1TA3JOVbDtTL0va8k+b4y8zGS4wsrRMYUHP2XycwC9lYu38PEHodZNn/+GOqhsm/9MWoIFE9ank2Wpyjkb789xP/42QsC/Rnscj7WkaMM+Rq0ByHpp/dGJ1xQsXvJVInp0hXKC/OQaoN0kAGQ/Y6v9C/m6aPCsERC/hxdAHxYYByFUkz4I/hGhbyAvx3piI3k17HuOkUtpjdbdlkmfncGPTzNANG3+pDINsryJ5tiGhAeb2T/Fk2bXiI5kzGMqfVezbW8C8MxMwB1/MPOpA6P+IxjjWM4qbGibPbGcjgPRrHr/TST4C4Pkol5xLnqUCZvC8ke19PSkuwVg1yNfggrKnZiD9FsBX+J0j91SlYOsGzPt43EXvGTtAsy2SZwbSfQTpd9xby2lP0+TZAWpk6/PWbQDaQZ8jxQWBMFGhDQvs/37Garp9M2zAbMkzDVOwGAAVPPA9O0TyTGWQOd5b1je4gh5KBMzTDDvq9F1Lipb3vZzhglTIkRM9kFCnLnhEJpc8s4C5bpul0hblmehv13AbCEOsMuYezGaSZxowLxpAvgYXxMmzYcSyAnYgwg5FeB73TUk4RNWZtAXolUzybFqSZ03264sEEHasxU6HzNGU9kftWxnSup29LTTVEqBdTJ6ti3YSjicXvJEAyEWXgWAhiU6sR9JdLUeL17Pt06SOjcnTg7Z+FhWgHp/sVgEIEpNdwGTVlAzW0iApzrG9NTt9v56muoKA1xFHb9w+L+rbPk6I+suZ5JnnXprKUk56DUHYQLdgFV9yqXv6Xr1uS8O+wxOvnZ1T6uJ1qJkMF2zkht551Kb11LTVNJupBofO4+PFEHM0cBy3sveIdreWNu9qFBzchZK1U7Wep/bEOxPInJ0ui+L1spy1SnBarwFwW5fgtAXIccAn0Scx83ANzaMMiLKjMbvpUb/Avf0tTU9ujNrEPO/fT7u/Wl420TqxefiMBuXAOMiVcpYplhkuDK8yKDXpVHO6el/MsVzOF0tWESR906bKPEzm6BZsIwib6YhupzuRGqhuL43kLekuXqgrOLhAwg/K9kuZmHlsETC2MVOYe+tZX7XUa6TS1RuHhZweC4cUvsalfImYx0yJeVSdvrfPY5cu31ktIjU/hQBVmcfYtWIxX+p1NIWFo8E8upBRvfXsor8/EGCM8x8LeHxIpJO05IdZJgBVyAQglMt/ARY/UIqAU5gZAAAAAElFTkSuQmCC`,
                size: 22,
                className: `line-icon`,
              }),
            }),
          Re &&
            (0, G.jsx)(kr, { roles: e.settings.roles, cards: t, awake: Y, onClose: () => ze(!1) }),
          Ve &&
            Be &&
            (0, G.jsx)(nt, { record: Be, cards: t, winner: e.winnerTeam, onClose: () => We(!1) }),
          i &&
            e.myRole &&
            (0, G.jsx)(
              jr,
              {
                role: e.myRole,
                cards: t,
                packmates: l,
                onFlip: () => L(`flip`, { volume: 0.6 }),
                onDone: () => r(e.game),
              },
              e.game,
            ),
          s &&
            e.myRole &&
            (0, G.jsx)(
              jr,
              {
                role: e.myRole,
                cards: t,
                packmates: l,
                kicker: `Bạn đã bị nguyền! Giờ bạn là`,
                onDone: () => o(e.game),
              },
              `cursed:${e.game}`,
            ),
          B &&
            (0, G.jsx)(`div`, {
              className: `ms-lobby-frame`,
              style: { top: W.top, bottom: f.bottom },
              children: (0, G.jsx)(qe, { session: e, cards: t, bubbles: C }),
            }),
          Se &&
            xe.map((e, t) => {
              let n = Se.seats[t];
              return n
                ? (0, G.jsx)(
                    Cr,
                    {
                      villager: e,
                      slot: n,
                      stageWidth: Se.width,
                      session: R,
                      bubble: C[e.sessionId] ?? null,
                      awaySeconds: ee[e.sessionId] ?? null,
                      votes: Ce.seats[t]?.votes ?? 0,
                      wolfPicks: Ce.seats[t]?.wolfPicks ?? 0,
                      deathCause: Ce.deathCause,
                      openCard: De ? null : Ee(e),
                    },
                    e.sessionId,
                  )
                : null;
            }),
          (0, G.jsx)(Te, {
            session: e,
            barRef: p,
            pick: w,
            setPick: T,
            setupOpen: z,
            setSetupOpen: he,
            onRecord: Be && !F ? () => We(!0) : void 0,
          }),
        ],
      }),
    ],
  });
}
export { Yr as MaSoiStage, Jr as default };
