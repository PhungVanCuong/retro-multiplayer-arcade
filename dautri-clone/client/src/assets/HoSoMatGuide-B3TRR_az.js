import { cr as e, g as t, gr as n, lr as r, sr as i } from "./dist-BHXiPZMe.js";
import { t as a } from "./react-Cvdyeg_0.js";
import { t as o } from "./jsx-runtime-NZYk81nU.js";
import {
  A as s,
  C as c,
  D as l,
  E as u,
  F as d,
  I as f,
  L as p,
  M as m,
  N as h,
  O as g,
  P as _,
  S as v,
  T as y,
  _ as b,
  b as x,
  c as S,
  d as C,
  f as w,
  g as ee,
  h as te,
  i as T,
  j as ne,
  k as E,
  l as D,
  m as O,
  n as k,
  p as re,
  r as ie,
  s as ae,
  t as A,
  u as j,
  v as M,
  w as N,
  x as P,
  y as F,
} from "./hsmLook-1IkgGpJ3.js";
import { gn as I } from "./index-CZ_B3WAM.js";
var L = a(),
  R = (0, L.createContext)(null),
  z = () => (0, L.useContext)(R);
function B(e, t) {
  let { hand: n, open: r, notebook: i, table: a, mySeat: o } = e;
  if (n.includes(t)) return null;
  if (r.includes(t)) return { tone: `out`, text: `Không phải đáp án` };
  let s = a.find((e) => e.seat !== o && i.marks[t]?.[e.seat] === `has`);
  return s
    ? { tone: `out`, text: `Đã bị loại: ${s.name} giữ` }
    : Object.values(i.answer).includes(t)
      ? { tone: `answer`, text: `Chắc là đáp án` }
      : null;
}
var V = o();
function H({ row: e, index: t, className: n }) {
  let r = k[Math.max(0, t) % k.length];
  return (0, V.jsx)(I, {
    className: `hsm-face ${n}`,
    seed: ie(e),
    fallback: T(e?.name ?? ``),
    style: { background: r, "--seat": r },
  });
}
function U(e, t) {
  let n = z(),
    r = (0, L.useRef)(0),
    i = (0, L.useRef)(!1),
    a = () => window.clearTimeout(r.current);
  return (
    (0, L.useEffect)(() => () => window.clearTimeout(r.current), []),
    {
      onPointerDown: (t) => {
        ((i.current = !1),
          !(!n || t.button > 0) &&
            (r.current = window.setTimeout(() => {
              ((i.current = !0), n(e));
            }, 450)));
      },
      onPointerUp: a,
      onPointerLeave: a,
      onPointerCancel: a,
      onKeyDown: () => {
        i.current = !1;
      },
      onContextMenu: (e) => e.preventDefault(),
      onClick: () => {
        i.current ? (i.current = !1) : t();
      },
    }
  );
}
var W = [],
  G = new Map(
    Object.entries(
      Object.assign({
        "../../assets/ho-so-mat/cards/am-tra.svg": p,
        "../../assets/ho-so-mat/cards/ba-toong.svg": f,
        "../../assets/ho-so-mat/cards/ban-cong.svg": d,
        "../../assets/ho-so-mat/cards/bay.svg": _,
        "../../assets/ho-so-mat/cards/bep.svg": h,
        "../../assets/ho-so-mat/cards/chuong-ngua.svg": m,
        "../../assets/ho-so-mat/cards/dao-roc-giay.svg": ne,
        "../../assets/ho-so-mat/cards/gac-xep.svg": s,
        "../../assets/ho-so-mat/cards/ham-ruou.svg": E,
        "../../assets/ho-so-mat/cards/huong.svg": g,
        "../../assets/ho-so-mat/cards/keo.svg": l,
        "../../assets/ho-so-mat/cards/khan-lua.svg": u,
        "../../assets/ho-so-mat/cards/khanh.svg": y,
        "../../assets/ho-so-mat/cards/mai.svg": N,
        "../../assets/ho-so-mat/cards/minh.svg": c,
        "../../assets/ho-so-mat/cards/nha-kinh.svg": v,
        "../../assets/ho-so-mat/cards/nha-xe.svg": P,
        "../../assets/ho-so-mat/cards/ong-tiem.svg": x,
        "../../assets/ho-so-mat/cards/phong-an.svg": F,
        "../../assets/ho-so-mat/cards/phong-khach.svg": M,
        "../../assets/ho-so-mat/cards/phong-piano.svg": b,
        "../../assets/ho-so-mat/cards/phong-tranh.svg": ee,
        "../../assets/ho-so-mat/cards/phuc.svg": te,
        "../../assets/ho-so-mat/cards/quan.svg": O,
        "../../assets/ho-so-mat/cards/ruou-vang.svg": re,
        "../../assets/ho-so-mat/cards/sung-san.svg": w,
        "../../assets/ho-so-mat/cards/thu-phong.svg": C,
        "../../assets/ho-so-mat/cards/tung.svg": j,
        "../../assets/ho-so-mat/cards/tuong-dong.svg": D,
        "../../assets/ho-so-mat/cards/vuon-thong.svg": S,
        "../../assets/ho-so-mat/cards/vy.svg": ae,
      }),
    ).map(([e, t]) => [e.slice(e.lastIndexOf(`/`) + 1, -4), t]),
  );
function K({ id: e, crop: t = !1, className: r = `` }) {
  let i = n(e);
  if (!i) return null;
  let a = G.get(e);
  return a
    ? (0, V.jsx)(`span`, {
        className: `hsm-art hsm-art--drawn ${r}`,
        "data-crop": t || void 0,
        "aria-hidden": `true`,
        children: (0, V.jsx)(`img`, { src: a, alt: ``, draggable: !1, decoding: `async` }),
      })
    : (0, V.jsx)(`span`, {
        className: `hsm-art ${r}`,
        style: { background: i.color },
        "aria-hidden": `true`,
        children: T(i.name),
      });
}
function q({ id: e, tag: t }) {
  let i = n(e);
  return i
    ? (0, V.jsxs)(`span`, {
        className: `hsm-card-face`,
        children: [
          (0, V.jsx)(`span`, {
            className: `hsm-card-band`,
            style: { background: A[i.kind] },
            children: r[i.kind],
          }),
          (0, V.jsxs)(`span`, {
            className: `hsm-card-pic`,
            children: [
              (0, V.jsx)(K, { id: e }),
              t && (0, V.jsx)(`span`, { className: `hsm-card-tag`, children: t }),
            ],
          }),
          (0, V.jsx)(`span`, { className: `hsm-card-name`, children: i.name }),
        ],
      })
    : null;
}
function J({
  id: e,
  size: t = `md`,
  lit: i = !1,
  dim: a = !1,
  onPick: o,
  inspect: s = !1,
  label: c,
  tag: l,
}) {
  let u = z(),
    d = n(e);
  if (!d) return null;
  let f = (0, V.jsx)(q, { id: e, tag: l }),
    p = { className: `hsm-card`, "data-size": t, "data-lit": i || void 0, "data-dim": a || void 0 };
  return o
    ? (0, V.jsx)(`button`, {
        type: `button`,
        ...p,
        "data-pick": !0,
        onClick: o,
        "aria-label": c ?? d.name,
        children: f,
      })
    : s && u
      ? (0, V.jsx)(`button`, {
          type: `button`,
          ...p,
          "data-look": !0,
          onClick: (t) => {
            (t.stopPropagation(), u(e));
          },
          "aria-label": c ?? `Xem ${d.name}`,
          children: f,
        })
      : (0, V.jsx)(`span`, {
          ...p,
          role: `img`,
          "aria-label": c ?? `${r[d.kind]}: ${d.name}`,
          children: f,
        });
}
function oe({
  id: e,
  lit: t = !1,
  picked: i = !1,
  onPick: a,
  label: o,
  tag: s,
  seen: c = W,
  faceUp: l = !1,
  still: u = !1,
}) {
  let d = z(),
    f = U(e, a ?? (() => void 0)),
    p = n(e);
  if (!p) return null;
  let m = (0, V.jsxs)(V.Fragment, {
      children: [
        (0, V.jsx)(`span`, {
          className: `hsm-mini-band`,
          style: { background: A[p.kind] },
          "aria-hidden": `true`,
        }),
        (0, V.jsxs)(`span`, {
          className: `hsm-mini-pic`,
          children: [
            (0, V.jsx)(K, { id: e }),
            s && (0, V.jsx)(`span`, { className: `hsm-mini-tag`, children: s }),
          ],
        }),
        (0, V.jsx)(`span`, { className: `hsm-mini-name`, children: p.name }),
        i &&
          (0, V.jsx)(`span`, {
            className: `hsm-mini-given`,
            "aria-hidden": `true`,
            children: `ĐÃ CHO XEM`,
          }),
        c.length > 0 &&
          (0, V.jsx)(`span`, {
            className: `hsm-mini-seen`,
            "aria-hidden": `true`,
            children: c.map((e) =>
              (0, V.jsx)(H, { row: e.row, index: e.index, className: `hsm-seen-face` }, e.seat),
            ),
          }),
      ],
    }),
    h = `${p.name}${l ? `, lá lật ngửa` : ``}${t ? `, đang bị hỏi` : ``}${c.length > 0 ? `, đã cho ${c.map((e) => e.name).join(`, `)} xem` : ``}`,
    g = { "data-lit": t || void 0, "data-picked": i || void 0, "data-out": l || void 0 };
  if (a)
    return (0, V.jsx)(`button`, {
      type: `button`,
      className: `hsm-mini`,
      "data-pick": !0,
      ...g,
      ...f,
      "aria-label": o ?? h,
      children: m,
    });
  let _ = l ? `${p.name}: lật ngửa, không phải đáp án` : void 0;
  return d && !u
    ? (0, V.jsx)(`button`, {
        type: `button`,
        className: `hsm-mini`,
        ...g,
        title: _,
        onClick: () => d(e),
        "aria-label": `Xem ${h}`,
        children: m,
      })
    : (0, V.jsx)(`span`, {
        className: `hsm-mini`,
        ...g,
        title: _,
        role: `img`,
        "aria-label": `${r[p.kind]}: ${h}`,
        children: m,
      });
}
function Y() {
  return (0, V.jsxs)(`span`, {
    className: `hsm-mini`,
    "data-back": !0,
    "aria-hidden": `true`,
    children: [
      (0, V.jsx)(`span`, { className: `hsm-mini-band` }),
      (0, V.jsx)(`span`, { className: `hsm-mini-pic`, children: (0, V.jsx)(X, {}) }),
      (0, V.jsx)(`span`, { className: `hsm-mini-name` }),
    ],
  });
}
function X({ className: e = `` }) {
  return (0, V.jsx)(`span`, {
    className: `hsm-back ${e}`,
    "aria-hidden": `true`,
    children: (0, V.jsx)(`span`, { className: `hsm-back-mark`, children: `?` }),
  });
}
function se({ id: e, flag: t, tone: r, inspect: i = !1, className: a = `` }) {
  let o = z(),
    s = n(e);
  return s
    ? (0, V.jsxs)(`span`, {
        className: `hsm-chip-face ${a}`,
        "data-kind": s.kind,
        "data-tone": r,
        children: [
          (0, V.jsx)(K, { id: e, crop: !0, className: `hsm-chip-art` }),
          i &&
            o &&
            (0, V.jsx)(`button`, {
              type: `button`,
              className: `hsm-chip-look`,
              onClick: (t) => {
                (t.stopPropagation(), o(e));
              },
              "aria-label": `Xem ${s.name}`,
            }),
          (0, V.jsx)(`span`, { className: `hsm-chip-name`, children: s.name }),
          t && (0, V.jsx)(`span`, { className: `hsm-chip-flag`, children: t }),
        ],
      })
    : null;
}
function Z({ number: e, title: t, art: n, children: r }) {
  return (0, V.jsxs)(`section`, {
    className: `hsm-guide-step`,
    children: [
      (0, V.jsxs)(`h3`, { children: [(0, V.jsx)(`span`, { children: e }), t] }),
      (0, V.jsx)(`div`, { className: `hsm-guide-art`, children: n }),
      (0, V.jsx)(`div`, { className: `hsm-guide-text`, children: r }),
    ],
  });
}
var Q = [
    [`1`, `Bạn`],
    [`2`, `Bình`],
    [`3`, `Chi`],
  ],
  ce = [`vy`, `bep`, `khan-lua`],
  le = t({
    seats: Q.map(([e]) => e),
    handSizes: { 1: 6, 2: 6, 3: 6 },
    hands: { 1: [`huong`, `phuc`, `phong-khach`, `ham-ruou`, `am-tra`, `keo`] },
    known: [{ seat: `3`, card: `bep` }],
    suggestions: [
      {
        by: `1`,
        guess: { suspect: `vy`, place: `bep`, weapon: `khan-lua` },
        passed: [`2`],
        shownBy: `3`,
      },
      {
        by: `2`,
        guess: { suspect: `vy`, place: `ban-cong`, weapon: `khan-lua` },
        passed: [],
        shownBy: `3`,
      },
    ],
  }),
  ue = { has: `✓`, no: `✕`, maybe: `?`, "": `` },
  de = [
    { name: `Bạn`, note: `Hỏi`, mark: `ask` },
    { name: `Bình`, note: `Không có`, mark: `pass` },
    { name: `Chi`, note: `Cho xem`, mark: `show` },
    { name: `Dũng`, note: `Không bị hỏi`, mark: `idle` },
  ],
  $ = { ask: `?`, pass: `✕`, show: `✓`, idle: `` };
function fe() {
  return (0, V.jsxs)(`div`, {
    className: `stack hsm-guide`,
    children: [
      (0, V.jsxs)(`header`, {
        className: `hsm-guide-heading`,
        children: [
          (0, V.jsx)(`span`, {
            className: `hsm-guide-stamp`,
            "aria-hidden": `true`,
            children: `TUYỆT MẬT`,
          }),
          (0, V.jsx)(`h2`, { children: `Hồ Sơ Mật` }),
          (0, V.jsxs)(`p`, {
            children: [
              `Tìm ra `,
              (0, V.jsx)(`b`, { children: `ai` }),
              `, `,
              (0, V.jsx)(`b`, { children: `ở đâu` }),
              `, `,
              (0, V.jsx)(`b`, { children: `bằng gì` }),
              ` trước mọi người.`,
            ],
          }),
          (0, V.jsxs)(`small`, { children: [3, `–`, 6, ` người`] }),
        ],
      }),
      (0, V.jsxs)(Z, {
        number: `1`,
        title: `Chia bài`,
        art: (0, V.jsxs)(`div`, {
          className: `hsm-guide-deal`,
          children: [
            (0, V.jsxs)(`figure`, {
              children: [
                (0, V.jsx)(`div`, {
                  className: `hsm-guide-file`,
                  children: e.map((e) =>
                    (0, V.jsx)(
                      `span`,
                      { className: `hsm-guide-sealed`, style: { "--band": A[e] }, children: `?` },
                      e,
                    ),
                  ),
                }),
                (0, V.jsx)(`figcaption`, { children: `Hồ sơ giấu kín` }),
              ],
            }),
            (0, V.jsxs)(`figure`, {
              children: [
                (0, V.jsxs)(`div`, {
                  className: `hsm-guide-cards`,
                  children: [
                    (0, V.jsx)(J, { id: `huong`, size: `sm` }),
                    (0, V.jsx)(J, { id: `am-tra`, size: `sm` }),
                  ],
                }),
                (0, V.jsx)(`figcaption`, { children: `Bài trên tay bạn` }),
              ],
            }),
          ],
        }),
        children: [
          (0, V.jsxs)(`p`, {
            children: [
              `Máy giấu `,
              (0, V.jsx)(`b`, { children: `1 lá mỗi loại` }),
              ` vào hồ sơ, chia phần còn lại cho cả bàn.`,
            ],
          }),
          (0, V.jsxs)(`p`, {
            children: [
              `Lá `,
              (0, V.jsx)(`b`, { children: `trên tay` }),
              ` và lá `,
              (0, V.jsx)(`b`, { children: `lật ngửa` }),
              ` không phải đáp án.`,
            ],
          }),
          (0, V.jsxs)(`div`, {
            className: `hsm-guide-counts`,
            children: [
              (0, V.jsx)(`span`, { children: `Mỗi ván rút` }),
              (0, V.jsx)(`ul`, {
                "aria-label": `Mỗi ván rút ngẫu nhiên`,
                children: e.map((e) =>
                  (0, V.jsxs)(
                    `li`,
                    { style: { "--band": A[e] }, children: [i[e], ` `, r[e].toLowerCase()] },
                    e,
                  ),
                ),
              }),
            ],
          }),
        ],
      }),
      (0, V.jsxs)(Z, {
        number: `2`,
        title: `Đến lượt: hỏi 1 lần`,
        art: (0, V.jsxs)(`div`, {
          className: `hsm-guide-ask`,
          children: [
            (0, V.jsxs)(`div`, {
              className: `hsm-guide-cards`,
              children: [
                (0, V.jsx)(J, { id: `vy`, size: `sm` }),
                (0, V.jsx)(J, { id: `bep`, size: `sm` }),
                (0, V.jsx)(J, { id: `khan-lua`, size: `sm` }),
              ],
            }),
            (0, V.jsx)(`span`, { className: `hsm-guide-button`, children: `Hỏi cả bàn` }),
          ],
        }),
        children: [
          (0, V.jsxs)(`p`, {
            children: [
              `Chọn `,
              (0, V.jsx)(`b`, { children: `1 người, 1 nơi, 1 món` }),
              ` rồi hỏi cả bàn.`,
            ],
          }),
          (0, V.jsxs)(`p`, {
            children: [
              `Hỏi xong: chắc thì `,
              (0, V.jsx)(`b`, { children: `Buộc tội` }),
              `, chưa thì `,
              (0, V.jsx)(`b`, { children: `Hết lượt` }),
              `.`,
            ],
          }),
        ],
      }),
      (0, V.jsxs)(Z, {
        number: `3`,
        title: `Ai có lá phải cho xem`,
        art: (0, V.jsx)(`ol`, {
          className: `hsm-guide-journey`,
          "aria-label": `Câu hỏi đi vòng quanh bàn`,
          children: de.map((e, t) =>
            (0, V.jsxs)(
              `li`,
              {
                "data-mark": e.mark,
                children: [
                  (0, V.jsxs)(`span`, {
                    className: `hsm-guide-seat`,
                    children: [
                      (0, V.jsx)(H, {
                        row: { name: e.name, bot: !1 },
                        index: t,
                        className: `hsm-guide-face`,
                      }),
                      $[e.mark] && (0, V.jsx)(`i`, { "aria-hidden": `true`, children: $[e.mark] }),
                    ],
                  }),
                  (0, V.jsx)(`b`, { children: e.name }),
                  (0, V.jsx)(`small`, { children: e.note }),
                ],
              },
              e.name,
            ),
          ),
        }),
        children: [
          (0, V.jsxs)(`p`, {
            children: [
              `Hỏi lần lượt từ người `,
              (0, V.jsx)(`b`, { children: `ngồi sau bạn` }),
              `. Người đầu tiên có lá khớp chạm `,
              (0, V.jsx)(`b`, { children: `1 lá` }),
              ` để cho bạn xem.`,
            ],
          }),
          (0, V.jsxs)(`p`, {
            children: [(0, V.jsx)(`b`, { children: `Chỉ bạn` }), ` thấy lá đó.`],
          }),
        ],
      }),
      (0, V.jsxs)(Z, {
        number: `4`,
        title: `Sổ tay tự ghi`,
        art: (0, V.jsxs)(`table`, {
          className: `hsm-guide-nb`,
          children: [
            (0, V.jsx)(`thead`, {
              children: (0, V.jsxs)(`tr`, {
                children: [
                  (0, V.jsx)(`th`, {}),
                  Q.map(([e, t]) => (0, V.jsx)(`th`, { children: t }, e)),
                ],
              }),
            }),
            (0, V.jsx)(`tbody`, {
              children: ce.map((e) =>
                (0, V.jsxs)(
                  `tr`,
                  {
                    children: [
                      (0, V.jsx)(`th`, { children: n(e)?.name }),
                      Q.map(([t]) => {
                        let n = le.marks[e]?.[t] ?? ``;
                        return (0, V.jsx)(`td`, { "data-mark": n || void 0, children: ue[n] }, t);
                      }),
                    ],
                  },
                  e,
                ),
              ),
            }),
          ],
        }),
        children: [
          (0, V.jsxs)(`ul`, {
            className: `hsm-guide-why`,
            children: [
              (0, V.jsxs)(`li`, {
                children: [
                  `Bạn hỏi: Bình `,
                  (0, V.jsx)(`b`, { children: `không có` }),
                  ` `,
                  (0, V.jsx)(`i`, { "data-mark": `no`, children: `✕` }),
                  `, Chi cho bạn xem `,
                  (0, V.jsx)(`b`, { children: `Bếp` }),
                  ` `,
                  (0, V.jsx)(`i`, { "data-mark": `has`, children: `✓` }),
                ],
              }),
              (0, V.jsxs)(`li`, {
                children: [
                  `Bình hỏi: Chi cho Bình xem 1 lá, bạn không biết lá nào `,
                  (0, V.jsx)(`i`, { "data-mark": `maybe`, children: `?` }),
                ],
              }),
            ],
          }),
          (0, V.jsxs)(`p`, {
            children: [
              `Sổ tay tự điền và `,
              (0, V.jsx)(`b`, { children: `gạch tên` }),
              ` lá đã biết ai cầm.`,
            ],
          }),
        ],
      }),
      (0, V.jsxs)(Z, {
        number: `5`,
        title: `Buộc tội`,
        art: (0, V.jsxs)(`div`, {
          className: `hsm-guide-verdicts`,
          children: [
            (0, V.jsxs)(`figure`, {
              "data-tone": `right`,
              children: [
                (0, V.jsx)(`span`, { children: `ĐÚNG` }),
                (0, V.jsx)(`figcaption`, { children: `Thắng ngay` }),
              ],
            }),
            (0, V.jsxs)(`figure`, {
              "data-tone": `wrong`,
              children: [
                (0, V.jsx)(`span`, { children: `SAI` }),
                (0, V.jsx)(`figcaption`, { children: `Bị loại` }),
              ],
            }),
          ],
        }),
        children: [
          (0, V.jsxs)(`p`, {
            children: [`Chỉ `, (0, V.jsx)(`b`, { children: `1 lần` }), `, trong lượt của mình.`],
          }),
          (0, V.jsxs)(`p`, {
            children: [
              `Bị loại thì hết lượt, nhưng vẫn phải cho người khác xem lá. Cả bàn đều sai thì `,
              (0, V.jsx)(`b`, { children: `hung thủ thoát` }),
              `.`,
            ],
          }),
        ],
      }),
      (0, V.jsxs)(`section`, {
        className: `hsm-guide-more`,
        "aria-label": `Cần biết thêm`,
        children: [
          (0, V.jsx)(`h3`, { children: `Cần biết thêm` }),
          (0, V.jsxs)(`dl`, {
            children: [
              (0, V.jsx)(`dt`, { children: `Hết giờ` }),
              (0, V.jsx)(`dd`, {
                children: `Chưa hỏi thì mất lượt. Đang phải cho xem thì máy chọn giúp 1 lá.`,
              }),
              (0, V.jsx)(`dt`, { children: `Rời bàn` }),
              (0, V.jsx)(`dd`, { children: `Bài của người đó lật ngửa cho cả bàn.` }),
              (0, V.jsx)(`dt`, { children: `Thiếu người` }),
              (0, V.jsxs)(`dd`, {
                children: [
                  `Chủ phòng thêm `,
                  (0, V.jsx)(`b`, { children: `máy` }),
                  `. Máy chỉ buộc tội khi đã chắc.`,
                ],
              }),
            ],
          }),
        ],
      }),
      (0, V.jsxs)(`section`, {
        className: `hsm-guide-tips`,
        "aria-label": `Mẹo`,
        children: [
          (0, V.jsx)(`h3`, { children: `Mẹo` }),
          (0, V.jsxs)(`ul`, {
            children: [
              (0, V.jsx)(`li`, { children: `Hỏi cả lá mình đang cầm để dò mà không lộ bài.` }),
              (0, V.jsxs)(`li`, {
                children: [
                  `Dấu `,
                  (0, V.jsx)(`b`, { children: `?` }),
                  ` của người khác cũng là manh mối.`,
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
export {
  q as a,
  Y as c,
  R as d,
  B as f,
  X as i,
  U as l,
  K as n,
  se as o,
  z as p,
  J as r,
  oe as s,
  fe as t,
  H as u,
};
