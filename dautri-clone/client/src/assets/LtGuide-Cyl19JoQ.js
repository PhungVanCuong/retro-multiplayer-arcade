import {
  $n as e,
  Fn as t,
  Jn as n,
  Pn as r,
  Qn as i,
  Xn as a,
  Yn as o,
  Zn as s,
  er as c,
  tr as l,
} from "./dist-BHXiPZMe.js";
import { t as u } from "./react-Cvdyeg_0.js";
import { t as d } from "./jsx-runtime-NZYk81nU.js";
import {
  a as f,
  c as p,
  d as m,
  f as ee,
  i as h,
  l as g,
  n as _,
  r as v,
  s as y,
  t as te,
  u as b,
} from "./ltLook-_Efa3tZb.js";
import { At as ne, gn as re } from "./index-CZ_B3WAM.js";
import { t as ie } from "./useAwaySeconds-BYcLI_30.js";
var x = u(),
  S = d();
function C({ card: e, width: t, text: n = !1, corner: r = !0, className: a = ``, style: o }) {
  let s = i[e.kind],
    u = _[s.type],
    d = e.suit === `co` || e.suit === `ro`;
  return (0, S.jsxs)(`div`, {
    className: `lt-card ${a}`,
    "data-text": n || void 0,
    "data-long": n ? (s.text.length > 90 ? 2 : s.text.length > 70 ? 1 : void 0) : void 0,
    style: { width: t, height: Math.round(t * 1.5), "--w": `${t}px`, "--lt-band": u.band, ...o },
    children: [
      r &&
        e.suit &&
        e.rank !== void 0 &&
        (0, S.jsxs)(`span`, {
          className: `lt-card-corner`,
          "data-red": d || void 0,
          children: [l(e.rank), (0, S.jsx)(`br`, {}), c[e.suit]],
        }),
      n
        ? (0, S.jsx)(`span`, { className: `lt-card-band`, children: u.label })
        : (0, S.jsx)(`span`, { className: `lt-card-kind` }),
      (0, S.jsx)(`img`, { className: `lt-card-art`, src: p(e.kind), alt: ``, draggable: !1 }),
      (0, S.jsx)(`span`, { className: `lt-card-name`, children: s.name }),
      n && (0, S.jsx)(`span`, { className: `lt-card-text`, children: s.text }),
    ],
  });
}
function w({ width: e, className: t = ``, style: n }) {
  return (0, S.jsx)(`div`, {
    className: `lt-card lt-card--back ${t}`,
    style: { width: e, height: Math.round(e * 1.5), ...n },
    children: (0, S.jsx)(`img`, { src: v, alt: ``, draggable: !1 }),
  });
}
function T({ favour: e, max: t, lost: n = 0 }) {
  return (0, S.jsx)(`span`, {
    className: `lt-favour`,
    role: `img`,
    "aria-label": `Ân sủng ${e}/${t}`,
    children: Array.from({ length: t }, (t, r) =>
      (0, S.jsx)(
        `i`,
        { "data-on": r < e || void 0, "data-lost": (r >= e && r < e + n) || void 0 },
        r,
      ),
    ),
  });
}
var ae = { full: 32, compact: 24, mini: 16 },
  E = { full: 2, compact: 1, mini: 2 },
  D = Object.fromEntries(
    [`kim-bai`, `thu-nac-danh`, `cao-benh`, `tai-mat`, `cam-tuc`].map((e, t) => [e, t + 1]),
  ),
  O = (e) => (i[e.kind].type === `faction` ? 0 : (D[e.kind] ?? 9));
function k({
  row: e,
  me: t,
  compact: n,
  mini: a = !1,
  turn: c,
  waiting: l,
  targetable: u,
  dim: d = !1,
  shade: m = !1,
  bubble: g = null,
  bubbleBelow: v = !1,
  awaySeconds: C = null,
  badgeLeft: w = !1,
  columnSpace: D,
  reach: k,
  clock: A,
  flash: j,
  lost: M = 0,
  thinking: N = !1,
  gearFx: P = null,
  jail: F = null,
  fxKey: I = 0,
  style: L,
  onPick: R,
  onGear: z,
  onAllGear: B,
  onSkill: V,
  crown: H = null,
  mirror: U = null,
  skillBlink: W = null,
  overheard: G = null,
  edge: oe = null,
}) {
  let K = e.role === `hoang-de`,
    q = (0, x.useRef)(null),
    [J, se] = (0, x.useState)(!1),
    Y = t ? `Bạn` : e.name;
  (0, x.useLayoutEffect)(() => {
    let e = q.current;
    if (!e) return;
    let t = () => {
      delete e.dataset.tight;
      let t = e.scrollWidth > e.clientWidth + 1;
      (t && (e.dataset.tight = `true`), se(t));
    };
    t();
    let n = !0;
    return (
      document.fonts?.ready.then(() => {
        n && t();
      }),
      () => {
        n = !1;
      }
    );
  }, [Y, n, a, L.width]);
  let X = (!e.alive || K) && e.role ? r[e.role] : ``,
    ce = e.bot ? y(e.name) : ``,
    Z = a ? `mini` : n ? `compact` : `full`,
    le = !!(e.character || H),
    Q = (D ? Math.max(2, Math.floor((D + E[Z]) / (ae[Z] + 2 + E[Z]))) : 1 / 0) - +!!le,
    ue = [...e.gear].sort(
      (e, t) => Number(t.kind === P?.kind) - Number(e.kind === P?.kind) || O(e) - O(t),
    ),
    de = e.gear.length > Q ? ue.slice(0, Math.max(0, Q - 1)) : e.gear,
    $ = e.gear.filter((e) => de.includes(e)),
    fe = e.gear.length - $.length;
  return (0, S.jsxs)(`div`, {
    className: `lt-seat`,
    "data-compact": n || void 0,
    "data-mini": a || void 0,
    "data-me": t || void 0,
    "data-emperor": K || void 0,
    "data-turn": c || void 0,
    "data-waiting": l || void 0,
    "data-target": u || void 0,
    "data-dim": d || void 0,
    "data-shade": m || void 0,
    "data-out": !e.alive || void 0,
    "data-away": C !== null || void 0,
    "data-flash": j ?? void 0,
    "data-badge-left": w || void 0,
    "data-edge": oe ?? void 0,
    style: L,
    children: [
      (0, S.jsxs)(`button`, {
        type: `button`,
        className: `lt-seat-main`,
        disabled: !R,
        onClick: R,
        "aria-label": `${e.name}${u ? `, chọn người này` : ``}`,
        children: [
          (0, S.jsxs)(`span`, {
            className: `lt-seat-top`,
            children: [
              e.alive &&
                (0, S.jsxs)(`span`, {
                  className: `lt-stat`,
                  title: `Lá trên tay`,
                  "aria-label": `${e.cards} lá trên tay`,
                  children: [(0, S.jsx)(`img`, { src: f.hand, alt: ``, draggable: !1 }), e.cards],
                }),
              k !== null &&
                (0, S.jsxs)(`span`, {
                  className: `lt-stat`,
                  title: `Tầm với`,
                  "aria-label": `tầm ${k}`,
                  children: [(0, S.jsx)(`img`, { src: f.reach, alt: ``, draggable: !1 }), k],
                }),
            ],
          }),
          (0, S.jsxs)(`span`, {
            className: `lt-seat-ring`,
            children: [
              (0, S.jsx)(`span`, {
                className: `lt-seat-face`,
                children: e.bot
                  ? (0, S.jsx)(`img`, { src: K ? h : ce, alt: ``, draggable: !1 })
                  : (0, S.jsx)(re, {
                      seed: e.avatar || e.seat,
                      fallback: e.name.slice(0, 1),
                      className: `lt-seat-avatar`,
                    }),
              }),
              X &&
                e.alive &&
                (0, S.jsx)(`span`, { className: `lt-seat-role`, "data-role": e.role, children: X }),
              !X &&
                e.alive &&
                e.character &&
                (0, S.jsx)(`span`, {
                  className: `lt-seat-role lt-seat-charname`,
                  children: te[e.character],
                }),
              e.gear.some((e) => e.kind === `cam-tuc`) &&
                (0, S.jsxs)(
                  `span`,
                  {
                    className: `lt-seat-bars`,
                    "data-jolt": F?.jolt !== void 0 || void 0,
                    "data-lift": F?.lift !== void 0 || void 0,
                    style: { "--jolt-at": `${F?.jolt ?? 0}ms`, "--lift-at": `${F?.lift ?? 0}ms` },
                    "aria-hidden": `true`,
                    children: [
                      (0, S.jsx)(`i`, {}),
                      (0, S.jsx)(`i`, {}),
                      (0, S.jsx)(`i`, {}),
                      (0, S.jsx)(`i`, {}),
                    ],
                  },
                  F ? I : `still`,
                ),
              C !== null &&
                (0, S.jsxs)(`span`, {
                  className: `lt-seat-away`,
                  "data-waiting": C.waiting || void 0,
                  role: `status`,
                  "aria-label": `${e.name} mất kết nối: ${ie(C)}`,
                  children: [
                    C.waiting ? `Đang chờ` : `Giữ ghế`,
                    (0, S.jsxs)(`b`, { children: [C.left, `s`] }),
                  ],
                }),
              U &&
                (0, S.jsx)(`span`, {
                  className: `lt-seat-mirror`,
                  "data-same": U.same || void 0,
                  role: `img`,
                  "aria-label": `Minh giám: ${U.same ? `cùng phe` : `khác phe`} với ${U.with}`,
                  title: `${U.same ? `Cùng phe` : `Khác phe`} với ${U.with}`,
                  children: U.same ? `=` : `≠`,
                }),
              G &&
                (0, S.jsx)(`img`, {
                  className: `lt-seat-ear`,
                  src: G,
                  alt: `Bị nghe lén`,
                  title: `Bị nghe lén`,
                  draggable: !1,
                }),
              N &&
                C === null &&
                (0, S.jsxs)(`span`, {
                  className: `lt-seat-think`,
                  role: `img`,
                  "aria-label": `${e.name} đang nghĩ`,
                  children: [(0, S.jsx)(`i`, {}), (0, S.jsx)(`i`, {}), (0, S.jsx)(`i`, {})],
                }),
            ],
          }),
          (0, S.jsx)(`span`, {
            className: `lt-seat-timer`,
            "aria-hidden": `true`,
            children:
              A &&
              (0, S.jsx)(`i`, {
                "data-urgent": A.left <= 5 || void 0,
                style: {
                  transform: `scaleX(${Math.max(0, Math.min(1, A.left / Math.max(1, A.total)))})`,
                },
              }),
          }),
          (0, S.jsx)(`b`, {
            ref: q,
            className: `lt-seat-name`,
            "data-tight": J || void 0,
            title: J ? Y : void 0,
            children: Y,
          }),
          e.alive
            ? (0, S.jsx)(T, { favour: e.favour, max: e.maxFavour, lost: M })
            : X &&
              (0, S.jsx)(`span`, {
                className: `lt-seat-role`,
                "data-role": e.role,
                "data-under": !0,
                children: X,
              }),
        ],
      }),
      (0, S.jsxs)(`span`, {
        className: `lt-seat-gear`,
        children: [
          H &&
            (0, S.jsx)(`button`, {
              type: `button`,
              className: `lt-seat-skill`,
              onClick: V,
              disabled: !V,
              "aria-label": `Tài của ${t ? `bạn` : e.name}: ${s[H].name}`,
              title: s[H].name,
              children: (0, S.jsx)(
                `img`,
                {
                  className: `lt-seat-badge`,
                  "data-blink": W !== null || void 0,
                  style: W ? { "--lt-blink-ms": `${W.ms / 2}ms` } : void 0,
                  src: b(H, !n),
                  alt: ``,
                  draggable: !1,
                },
                W?.key ?? `still`,
              ),
            }),
          e.character &&
            (0, S.jsx)(`button`, {
              type: `button`,
              className: `lt-seat-skill`,
              onClick: V,
              disabled: !V,
              "aria-label": `Tài của ${t ? `bạn` : e.name}: ${o[e.character].skill}`,
              title: o[e.character].skill,
              children: (0, S.jsx)(
                `img`,
                {
                  className: `lt-seat-badge`,
                  "data-blink": W !== null || void 0,
                  style: W ? { "--lt-blink-ms": `${W.ms / 2}ms` } : void 0,
                  src: ee(e.character, !0, !n),
                  alt: ``,
                  draggable: !1,
                },
                W?.key ?? `still`,
              ),
            }),
          $.map((e) => {
            let t = P?.kind === e.kind ? P : null;
            return (0, S.jsx)(
              `button`,
              {
                type: `button`,
                className: `lt-gear`,
                "data-alarm": t?.alarm === void 0 ? void 0 : (t.tone ?? !0),
                "data-away": t?.away !== void 0 || void 0,
                style: {
                  "--lt-band": _[i[e.kind].type].band,
                  ...(t?.alarm === void 0 ? {} : { "--alarm-for": `${t.alarm}ms` }),
                  ...(t?.away
                    ? { "--away-at": `${t.away.at}ms`, "--away-for": `${t.away.for}ms` }
                    : {}),
                },
                onClick: z ? () => z(e) : void 0,
                title: i[e.kind].name,
                children: (0, S.jsx)(`img`, { src: p(e.kind), alt: i[e.kind].name, draggable: !1 }),
              },
              t ? `${e.id}-${I}` : e.id,
            );
          }),
          fe > 0 &&
            (0, S.jsxs)(`button`, {
              type: `button`,
              className: `lt-gear-more`,
              onClick: B ? () => B(e.gear) : void 0,
              "aria-label": `Xem cả ${e.gear.length} lá trước mặt ${e.name}`,
              children: [`+`, fe],
            }),
        ],
      }),
      g &&
        (0, S.jsx)(
          `p`,
          {
            className: `lt-seat-bubble`,
            "data-below": v || void 0,
            "aria-live": `polite`,
            "aria-label": `${e.name}: ${g.text}`,
            children: (0, S.jsx)(ne, { text: g.text, big: !0 }),
          },
          g.id,
        ),
    ],
  });
}
function A({ number: e, title: t, art: n, children: r }) {
  return (0, S.jsxs)(`section`, {
    className: `lt-guide-step`,
    children: [
      (0, S.jsxs)(`h3`, { children: [(0, S.jsx)(`span`, { children: e }), t] }),
      (0, S.jsx)(`div`, { className: `lt-guide-art`, children: n }),
      (0, S.jsx)(`div`, { className: `lt-guide-text`, children: r }),
    ],
  });
}
var j = ({ role: e, size: t = 40 }) =>
    (0, S.jsx)(`img`, {
      className: `lt-guide-portrait`,
      src: m(e),
      alt: r[e],
      title: r[e],
      style: { width: t, height: t },
      draggable: !1,
    }),
  M = [
    {
      name: `Triều đình`,
      tone: `gold`,
      roles: [`hoang-de`, `trung-than`],
      win: (0, S.jsxs)(S.Fragment, {
        children: [
          `Phế hết `,
          (0, S.jsx)(`b`, { children: `Phản thần` }),
          ` và `,
          (0, S.jsx)(`b`, { children: `Gian thần` }),
        ],
      }),
    },
    {
      name: `Phản thần`,
      tone: `red`,
      roles: [`phan-than`],
      win: (0, S.jsxs)(S.Fragment, {
        children: [`Phế được `, (0, S.jsx)(`b`, { children: `Hoàng đế` })],
      }),
    },
    {
      name: `Gian thần`,
      tone: `violet`,
      roles: [`gian-than`],
      win: (0, S.jsxs)(S.Fragment, {
        children: [`Là `, (0, S.jsx)(`b`, { children: `người cuối cùng` }), ` còn lại`],
      }),
    },
  ],
  N = [`action`, `faction`, `gear`, `trap`],
  P = 7,
  F = (e) => {
    let t = Math.PI / 2 + (e / P) * Math.PI * 2;
    return { x: 50 + Math.cos(t) * 40, y: 50 + Math.sin(t) * 38, distance: Math.min(e, P - e) };
  },
  I = [
    { kind: null, reach: 1 },
    { kind: `mon-khach`, reach: i[`mon-khach`].reach },
    { kind: `mat-tham`, reach: i[`mat-tham`].reach },
  ];
function L() {
  let [e, t] = (0, x.useState)(0),
    n = I[e].reach;
  return (0, S.jsxs)(`div`, {
    className: `lt-guide-reach`,
    children: [
      (0, S.jsx)(`div`, {
        className: `lt-guide-ring`,
        "aria-label": `Tầm với ${n}`,
        children: Array.from({ length: P }, (e, t) => {
          let r = F(t),
            i = t > 0 && r.distance <= n;
          return (0, S.jsxs)(
            `span`,
            {
              className: `lt-guide-ring-seat`,
              "data-me": t === 0 || void 0,
              "data-in": i || void 0,
              style: { left: `${r.x}%`, top: `${r.y}%` },
              children: [
                (0, S.jsx)(`img`, { src: t === 0 ? h : y(`Máy ${t}`), alt: ``, draggable: !1 }),
                (0, S.jsx)(`em`, { children: t === 0 ? `Bạn` : r.distance }),
              ],
            },
            t,
          );
        }),
      }),
      (0, S.jsx)(`div`, {
        className: `lt-guide-chips`,
        role: `group`,
        "aria-label": `Phe cánh`,
        children: I.map((n, r) =>
          (0, S.jsxs)(
            `button`,
            {
              type: `button`,
              className: `lt-guide-chip`,
              "aria-pressed": e === r,
              onClick: () => t(r),
              children: [
                n.kind
                  ? (0, S.jsx)(C, { card: { kind: n.kind }, width: 30 })
                  : (0, S.jsx)(`span`, { className: `lt-guide-chip-none`, children: `—` }),
                (0, S.jsxs)(`span`, {
                  children: [
                    n.kind ? i[n.kind].name : `Không phe cánh`,
                    (0, S.jsxs)(`b`, { children: [`Tầm `, n.reach] }),
                  ],
                }),
              ],
            },
            n.kind ?? `none`,
          ),
        ),
      }),
    ],
  });
}
var R = [
  {
    kind: `kim-bai`,
    when: `Khi bị hặc tội`,
    good: [
      (0, S.jsxs)(S.Fragment, {
        children: [`Ra `, (0, S.jsx)(`i`, { "data-red": !0, children: `♥` }), ` Cơ`],
      }),
      `Thoát, khỏi cần Biện minh`,
    ],
    bad: [`Không ra Cơ`, `Phải Biện minh như thường`],
  },
  {
    kind: `cam-tuc`,
    when: `Đầu lượt`,
    good: [
      (0, S.jsxs)(S.Fragment, {
        children: [`Ra `, (0, S.jsx)(`i`, { "data-red": !0, children: `♥` }), ` Cơ`],
      }),
      `Được chơi lượt này`,
    ],
    bad: [`Không ra Cơ`, `Mất lượt`],
  },
  {
    kind: `thu-nac-danh`,
    when: `Đầu lượt`,
    good: [`Lá khác`, `Chuyền cho người kế`],
    bad: [
      (0, S.jsxs)(S.Fragment, { children: [(0, S.jsx)(`i`, { children: `♠` }), ` Bích 2⁠–⁠9`] }),
      `Nổ: mất 3 Ân sủng`,
    ],
  },
  {
    character: `quy-phi`,
    when: `Quý phi mất Ân sủng`,
    good: [
      (0, S.jsxs)(S.Fragment, {
        children: [
          (0, S.jsx)(`i`, { "data-red": !0, children: `♥` }),
          ` Cơ, `,
          (0, S.jsx)(`i`, { "data-red": !0, children: `♦` }),
          ` Rô`,
        ],
      }),
      `Rút 1 lá`,
    ],
    bad: [
      (0, S.jsxs)(S.Fragment, {
        children: [
          (0, S.jsx)(`i`, { children: `♣` }),
          ` Chuồn, `,
          (0, S.jsx)(`i`, { children: `♠` }),
          ` Bích`,
        ],
      }),
      `Không rút`,
    ],
  },
];
function z() {
  let r = (t) => e.filter((e) => i[e].type === t);
  return (0, S.jsxs)(`div`, {
    className: `stack lt-guide`,
    children: [
      (0, S.jsxs)(`header`, {
        className: `lt-guide-heading`,
        children: [
          (0, S.jsx)(`span`, { className: `lt-guide-seal`, "aria-hidden": `true`, children: `密` }),
          (0, S.jsx)(`h2`, { children: `Loạn Triều` }),
          (0, S.jsxs)(`p`, {
            children: [
              `Ai cũng có `,
              (0, S.jsx)(`b`, { children: `vai bí mật` }),
              `. Đánh bài để làm người khác `,
              (0, S.jsx)(`b`, { children: `mất Ân sủng` }),
              `, giữ cho `,
              (0, S.jsx)(`b`, { children: `phe mình` }),
              ` trụ lại đến cuối.`,
            ],
          }),
          (0, S.jsxs)(`small`, { children: [4, `–`, 7, ` người`] }),
          (0, S.jsxs)(`p`, {
            className: `lt-guide-origin`,
            children: [
              `Lối chơi lấy cảm hứng từ board game `,
              (0, S.jsx)(`b`, { children: `Bang!` }),
              `, đổi sang bối cảnh triều đình.`,
            ],
          }),
        ],
      }),
      (0, S.jsxs)(A, {
        number: `1`,
        title: `Ba phe, vai giấu kín`,
        art: (0, S.jsx)(`div`, {
          className: `lt-guide-teams`,
          children: M.map((e) =>
            (0, S.jsxs)(
              `figure`,
              {
                "data-tone": e.tone,
                children: [
                  (0, S.jsx)(`div`, {
                    className: `lt-guide-team-faces`,
                    children: e.roles.map((e) => (0, S.jsx)(j, { role: e, size: 44 }, e)),
                  }),
                  (0, S.jsx)(`b`, { children: e.name }),
                  (0, S.jsx)(`figcaption`, { children: e.win }),
                ],
              },
              e.name,
            ),
          ),
        }),
        children: [
          (0, S.jsxs)(`p`, {
            children: [
              `Đầu ván mỗi người bốc 1 vai. Chỉ `,
              (0, S.jsx)(`b`, { children: `Hoàng đế` }),
              ` lộ mặt, vai người khác phải đoán qua cách họ đánh.`,
            ],
          }),
          (0, S.jsx)(`p`, {
            children: `Trung thần cùng phe Hoàng đế. Hoàng đế bị phế khi còn người khác thì Phản thần thắng.`,
          }),
          (0, S.jsx)(`table`, {
            className: `lt-guide-sets`,
            children: (0, S.jsx)(`tbody`, {
              children: Object.entries(t).map(([e, t]) =>
                (0, S.jsxs)(
                  `tr`,
                  {
                    children: [
                      (0, S.jsxs)(`th`, { children: [e, ` người`] }),
                      (0, S.jsx)(`td`, {
                        children: t.map((e, t) => (0, S.jsx)(j, { role: e, size: 22 }, t)),
                      }),
                    ],
                  },
                  e,
                ),
              ),
            }),
          }),
        ],
      }),
      (0, S.jsxs)(A, {
        number: `2`,
        title: `Ân sủng là mạng`,
        art: (0, S.jsxs)(`div`, {
          className: `lt-guide-lives`,
          children: [
            (0, S.jsxs)(`figure`, {
              children: [
                (0, S.jsx)(T, { favour: 3, max: 3 }),
                (0, S.jsxs)(`figcaption`, { children: [3, ` hoặc `, 4, `, theo nhân vật`] }),
              ],
            }),
            (0, S.jsxs)(`figure`, {
              children: [
                (0, S.jsx)(T, { favour: 5, max: 5 }),
                (0, S.jsxs)(`figcaption`, { children: [`Hoàng đế: `, 5] }),
              ],
            }),
            (0, S.jsxs)(`figure`, {
              "data-tone": `out`,
              children: [
                (0, S.jsx)(T, { favour: 0, max: 4 }),
                (0, S.jsx)(`figcaption`, { children: `Hết: bị phế truất` }),
              ],
            }),
          ],
        }),
        children: [
          (0, S.jsxs)(`p`, {
            children: [
              `Mất hết Ân sủng là `,
              (0, S.jsx)(`b`, { children: `bị phế truất` }),
              `: ra khỏi ván và lộ vai.`,
            ],
          }),
          (0, S.jsxs)(`p`, {
            children: [
              `Hết lượt, số lá trên tay `,
              (0, S.jsx)(`b`, { children: `không quá số Ân sủng` }),
              ` còn lại. Thừa thì bỏ bớt.`,
            ],
          }),
        ],
      }),
      (0, S.jsxs)(A, {
        number: `3`,
        title: `Lượt của bạn`,
        art: (0, S.jsxs)(`ol`, {
          className: `lt-guide-flow`,
          children: [
            (0, S.jsxs)(`li`, {
              children: [
                (0, S.jsxs)(`div`, {
                  className: `lt-guide-fan`,
                  children: [(0, S.jsx)(w, { width: 40 }), (0, S.jsx)(w, { width: 40 })],
                }),
                (0, S.jsxs)(`b`, { children: [`Rút `, 2, ` lá`] }),
              ],
            }),
            (0, S.jsxs)(`li`, {
              children: [
                (0, S.jsxs)(`div`, {
                  className: `lt-guide-fan`,
                  children: [
                    (0, S.jsx)(C, { card: { kind: `hac-toi` }, width: 40 }),
                    (0, S.jsx)(C, { card: { kind: `mua-chuoc` }, width: 40 }),
                  ],
                }),
                (0, S.jsx)(`b`, { children: `Đánh bài` }),
              ],
            }),
            (0, S.jsxs)(`li`, {
              children: [
                (0, S.jsx)(`span`, { className: `lt-guide-button`, children: `Hết lượt` }),
                (0, S.jsx)(`b`, { children: `Bỏ lá thừa` }),
              ],
            }),
          ],
        }),
        children: [
          (0, S.jsxs)(`p`, {
            children: [
              `Đánh `,
              (0, S.jsx)(`b`, { children: `bao nhiêu lá cũng được` }),
              `, nhưng `,
              (0, S.jsx)(`b`, { children: `Dâng sớ hặc tội` }),
              ` mỗi lượt chỉ 1 lần.`,
            ],
          }),
          (0, S.jsx)(`p`, { children: `Rồi tới lượt người kế tiếp.` }),
        ],
      }),
      (0, S.jsxs)(A, {
        number: `4`,
        title: `Hặc tội và Biện minh`,
        art: (0, S.jsxs)(`div`, {
          className: `lt-guide-duel`,
          children: [
            (0, S.jsxs)(`figure`, {
              children: [
                (0, S.jsx)(C, { card: { kind: `hac-toi` }, width: 64 }),
                (0, S.jsx)(`figcaption`, { children: `Bạn hặc tội` }),
              ],
            }),
            (0, S.jsx)(`span`, {
              className: `lt-guide-arrow`,
              "aria-hidden": `true`,
              children: `➜`,
            }),
            (0, S.jsxs)(`div`, {
              className: `lt-guide-outcomes`,
              children: [
                (0, S.jsxs)(`figure`, {
                  "data-tone": `good`,
                  children: [
                    (0, S.jsx)(C, { card: { kind: `bien-minh` }, width: 44 }),
                    (0, S.jsxs)(`figcaption`, {
                      children: [`Có Biện minh:`, (0, S.jsx)(`br`, {}), `đỡ được`],
                    }),
                  ],
                }),
                (0, S.jsxs)(`figure`, {
                  "data-tone": `bad`,
                  children: [
                    (0, S.jsx)(T, { favour: 3, max: 4, lost: 1 }),
                    (0, S.jsxs)(`figcaption`, {
                      children: [`Không có:`, (0, S.jsx)(`br`, {}), `mất 1 Ân sủng`],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        children: [
          (0, S.jsxs)(`p`, {
            children: [
              `Chỉ nhắm được người `,
              (0, S.jsx)(`b`, { children: `trong tầm với` }),
              ` của bạn (bước 5).`,
            ],
          }),
          (0, S.jsxs)(`p`, {
            children: [
              `Người bị nhắm có `,
              (0, S.jsxs)(`b`, { children: [12, ` giây`] }),
              ` để đánh Biện minh.`,
            ],
          }),
        ],
      }),
      (0, S.jsxs)(A, {
        number: `5`,
        title: `Tầm với`,
        art: (0, S.jsx)(L, {}),
        children: [
          (0, S.jsxs)(`p`, {
            children: [
              `Số trên mỗi ghế là `,
              (0, S.jsx)(`b`, { children: `khoảng cách` }),
              `: số ghế tới người đó, đi vòng chiều nào gần hơn. Người đã bị phế không tính.`,
            ],
          }),
          (0, S.jsxs)(`p`, {
            children: [
              `Chạm một phe cánh ở trên để xem bạn với tới ai. Không có phe cánh thì với tới `,
              (0, S.jsx)(`b`, { children: 1 }),
              `.`,
            ],
          }),
        ],
      }),
      (0, S.jsxs)(A, {
        number: `6`,
        title: `Xin quẻ`,
        art: (0, S.jsx)(`div`, {
          className: `lt-guide-checks`,
          children: R.map((e) =>
            (0, S.jsxs)(
              `div`,
              {
                className: `lt-guide-check`,
                children: [
                  (0, S.jsxs)(`figure`, {
                    children: [
                      `kind` in e
                        ? (0, S.jsx)(C, { card: { kind: e.kind }, width: 44 })
                        : (0, S.jsx)(`img`, {
                            className: `lt-guide-portrait`,
                            src: g(e.character),
                            alt: o[e.character].name,
                            style: { width: 48, height: 48 },
                            draggable: !1,
                          }),
                      (0, S.jsx)(`figcaption`, { children: e.when }),
                    ],
                  }),
                  (0, S.jsxs)(`div`, {
                    className: `lt-guide-check-ways`,
                    children: [
                      (0, S.jsxs)(`span`, {
                        "data-tone": `good`,
                        children: [(0, S.jsx)(`b`, { children: e.good[0] }), e.good[1]],
                      }),
                      (0, S.jsxs)(`span`, {
                        "data-tone": `bad`,
                        children: [(0, S.jsx)(`b`, { children: e.bad[0] }), e.bad[1]],
                      }),
                    ],
                  }),
                ],
              },
              e.when + (`kind` in e ? e.kind : e.character),
            ),
          ),
        }),
        children: [
          (0, S.jsxs)(`p`, {
            children: [
              `Bấm `,
              (0, S.jsx)(`b`, { children: `Xin quẻ` }),
              ` để lật lá trên cùng của bộ bài. Chỉ chất và số ở góc lá là quan trọng. Riêng quẻ của `,
              (0, S.jsx)(`b`, { children: `Quý phi` }),
              ` tự lật.`,
            ],
          }),
          (0, S.jsxs)(`div`, {
            className: `lt-guide-sample`,
            children: [
              (0, S.jsx)(C, { card: { kind: `bong-loc`, suit: `co`, rank: 7 }, width: 40 }),
              (0, S.jsxs)(`span`, {
                children: [`Lá này góc ghi `, (0, S.jsx)(`b`, { children: `7 ♥` }), `: ra Cơ.`],
              }),
            ],
          }),
        ],
      }),
      (0, S.jsxs)(A, {
        number: `7`,
        title: `Phế truất`,
        art: (0, S.jsxs)(`div`, {
          className: `lt-guide-verdicts`,
          children: [
            (0, S.jsxs)(`figure`, {
              "data-tone": `good`,
              children: [
                (0, S.jsx)(j, { role: `phan-than`, size: 44 }),
                (0, S.jsxs)(`span`, { children: [`+`, 3, ` lá`] }),
                (0, S.jsx)(`figcaption`, { children: `Ai phế được Phản thần` }),
              ],
            }),
            (0, S.jsxs)(`figure`, {
              "data-tone": `bad`,
              children: [
                (0, S.jsxs)(`span`, {
                  className: `lt-guide-pair`,
                  children: [
                    (0, S.jsx)(j, { role: `hoang-de`, size: 36 }),
                    (0, S.jsx)(j, { role: `trung-than`, size: 36 }),
                  ],
                }),
                (0, S.jsx)(`span`, { children: `Mất hết bài` }),
                (0, S.jsx)(`figcaption`, { children: `Hoàng đế phế nhầm Trung thần` }),
              ],
            }),
            (0, S.jsxs)(`figure`, {
              "data-tone": `good`,
              children: [
                (0, S.jsxs)(`span`, {
                  className: `lt-guide-pair`,
                  children: [
                    (0, S.jsx)(j, { role: `gian-than`, size: 36 }),
                    (0, S.jsx)(j, { role: `hoang-de`, size: 36 }),
                  ],
                }),
                (0, S.jsxs)(`span`, { children: [`Đầy Ân sủng, +`, 2, ` lá`] }),
                (0, S.jsx)(`figcaption`, { children: `Đơn đấu: chỉ còn Gian thần và Hoàng đế` }),
              ],
            }),
          ],
        }),
        children: [
          (0, S.jsxs)(`p`, {
            children: [
              `Người bị phế `,
              (0, S.jsx)(`b`, { children: `bỏ hết bài` }),
              ` trên tay và trước mặt. Phế người vai khác thì không thưởng, không phạt.`,
            ],
          }),
          (0, S.jsxs)(`p`, {
            children: [
              `Hết Ân sủng mà trên tay còn `,
              (0, S.jsx)(`b`, { children: `Được ban thưởng` }),
              ` thì lá có thể tự dùng để cứu bạn. Không dùng được khi chỉ còn 2 người. Mất quá số còn lại thì cần thêm lá: còn 2 mà mất 3 là cần 2 lá.`,
            ],
          }),
        ],
      }),
      (0, S.jsxs)(`section`, {
        className: `lt-guide-deck`,
        "aria-label": `Nhân vật`,
        children: [
          (0, S.jsx)(`h3`, { children: `Nhân vật` }),
          (0, S.jsx)(`p`, {
            className: `lt-guide-line`,
            children: `Chỉ có ở luật Đầy đủ. Mỗi người một nhân vật ngẫu nhiên, ai cũng thấy. Chạm ghế để xem.`,
          }),
          (0, S.jsx)(`div`, {
            className: `lt-guide-type`,
            style: { "--band": `var(--lt-son-d)` },
            children: (0, S.jsx)(`ul`, {
              children: n.map((e) => {
                let t = o[e];
                return (0, S.jsxs)(
                  `li`,
                  {
                    className: `lt-guide-char`,
                    children: [
                      (0, S.jsx)(`img`, {
                        className: `lt-guide-portrait`,
                        src: g(e),
                        alt: ``,
                        style: { width: 48, height: 48 },
                        draggable: !1,
                      }),
                      (0, S.jsxs)(`span`, {
                        children: [
                          (0, S.jsx)(`b`, { children: t.name }),
                          ` `,
                          (0, S.jsx)(`small`, { children: t.skill }),
                          ` `,
                          (0, S.jsx)(T, { favour: t.favour, max: t.favour }),
                          (0, S.jsx)(`span`, { className: `lt-guide-line`, children: t.text }),
                        ],
                      }),
                    ],
                  },
                  e,
                );
              }),
            }),
          }),
        ],
      }),
      (0, S.jsxs)(`section`, {
        className: `lt-guide-deck`,
        "aria-label": `Kỹ năng Hoàng đế`,
        children: [
          (0, S.jsx)(`h3`, { children: `Kỹ năng Hoàng đế` }),
          (0, S.jsxs)(`p`, {
            className: `lt-guide-line`,
            children: [
              `Chỉ có ở luật Đầy đủ. Hoàng đế không bốc nhân vật. Đầu ván được bốc ngẫu nhiên 1 trong `,
              a.length,
              ` kỹ năng này, giữ cả ván, ai cũng thấy.`,
            ],
          }),
          (0, S.jsx)(`div`, {
            className: `lt-guide-type`,
            style: { "--band": `var(--lt-vang)` },
            children: (0, S.jsx)(`ul`, {
              children: a.map((e) =>
                (0, S.jsxs)(
                  `li`,
                  {
                    className: `lt-guide-char`,
                    children: [
                      (0, S.jsx)(`img`, {
                        className: `lt-guide-portrait`,
                        src: b(e, !0),
                        alt: ``,
                        style: { width: 48, height: 48 },
                        draggable: !1,
                      }),
                      (0, S.jsxs)(`span`, {
                        children: [
                          (0, S.jsx)(`b`, { children: s[e].name }),
                          (0, S.jsx)(`span`, { className: `lt-guide-line`, children: s[e].text }),
                        ],
                      }),
                    ],
                  },
                  e,
                ),
              ),
            }),
          }),
        ],
      }),
      (0, S.jsxs)(`section`, {
        className: `lt-guide-deck`,
        "aria-label": `Các lá bài`,
        children: [
          (0, S.jsx)(`h3`, { children: `Các lá bài` }),
          N.map((e) =>
            (0, S.jsxs)(
              `div`,
              {
                className: `lt-guide-type`,
                style: { "--band": _[e].band },
                children: [
                  (0, S.jsxs)(`h4`, {
                    children: [(0, S.jsx)(`span`, { children: _[e].label }), _[e].about],
                  }),
                  (0, S.jsx)(`ul`, {
                    children: r(e).map((e) =>
                      (0, S.jsxs)(
                        `li`,
                        {
                          children: [
                            (0, S.jsx)(C, { card: { kind: e }, width: 46 }),
                            (0, S.jsxs)(`span`, {
                              children: [
                                (0, S.jsx)(`b`, { children: i[e].name }),
                                ` `,
                                (0, S.jsxs)(`small`, { children: [`×`, i[e].count] }),
                                (0, S.jsx)(`span`, {
                                  className: `lt-guide-line`,
                                  children: i[e].text,
                                }),
                              ],
                            }),
                          ],
                        },
                        e,
                      ),
                    ),
                  }),
                ],
              },
              e,
            ),
          ),
        ],
      }),
      (0, S.jsxs)(`section`, {
        className: `lt-guide-more`,
        "aria-label": `Cần biết thêm`,
        children: [
          (0, S.jsx)(`h3`, { children: `Cần biết thêm` }),
          (0, S.jsxs)(`dl`, {
            children: [
              (0, S.jsx)(`dt`, { children: `Hết giờ` }),
              (0, S.jsx)(`dd`, {
                children: `Lượt tự kết thúc, máy bỏ giúp lá thừa. Đang bị nhắm thì máy tự đỡ nếu bạn có lá, không thì mất 1.`,
              }),
              (0, S.jsx)(`dt`, { children: `Rời bàn` }),
              (0, S.jsx)(`dd`, { children: `Bị phế truất ngay, không ai được thưởng.` }),
              (0, S.jsx)(`dt`, { children: `Thiếu người` }),
              (0, S.jsxs)(`dd`, {
                children: [
                  `Chủ phòng thêm `,
                  (0, S.jsx)(`b`, { children: `máy` }),
                  ` cho đủ `,
                  4,
                  ` người.`,
                ],
              }),
            ],
          }),
        ],
      }),
      (0, S.jsxs)(`section`, {
        className: `lt-guide-tips`,
        "aria-label": `Mẹo`,
        children: [
          (0, S.jsx)(`h3`, { children: `Mẹo` }),
          (0, S.jsxs)(`ul`, {
            children: [
              (0, S.jsxs)(`li`, {
                children: [
                  `Luôn giữ 1 lá `,
                  (0, S.jsx)(`b`, { children: `Biện minh` }),
                  ` phòng thân.`,
                ],
              }),
              (0, S.jsx)(`li`, {
                children: `Hoàng đế: chưa chắc thì đừng hặc tội nặng tay, phế nhầm Trung thần là mất trắng.`,
              }),
              (0, S.jsx)(`li`, {
                children: `Gian thần: giúp bên đang yếu để hai phe cùng hao mòn. Cố trụ đến khi chỉ còn mình và Hoàng đế.`,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
export { C as a, w as i, T as n, k as r, z as t };
