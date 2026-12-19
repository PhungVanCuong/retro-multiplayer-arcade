import {
  Bi as e,
  Hi as t,
  Ji as n,
  Ki as r,
  Ri as i,
  Ui as a,
  qi as o,
  zi as s,
} from "./dist-BHXiPZMe.js";
import { t as c } from "./jsx-runtime-NZYk81nU.js";
import { t as l } from "./matchResult-htm9Q0XS.js";
import {
  b as u,
  d,
  g as f,
  i as p,
  n as m,
  r as h,
  t as g,
  u as _,
  v,
  y,
} from "./daoChinhArt-BWktG53T.js";
import { pn as b } from "./index-CZ_B3WAM.js";
var x = { step: 140, flight: 420 },
  S = { faceDown: 0, toDeck: 420, shuffle: 900, draw: 1300, landed: 1850 },
  C = { crack: 420, back: 1050 },
  w = [0, 95, 200, 315, 440, 580, 735, 905, 1095],
  T = (e) => `dao-chinh ${e}`,
  E = `bot:`,
  D = (e) => e.startsWith(E);
function O(e) {
  let t = Object.values(e.state?.botPlayers ?? {});
  if (t.length === 0 || !e.state) return e;
  let n = t.map((e) => ({ ...e, sessionId: `${E}${e.seat}`, avatar: T(e.name) }));
  return {
    ...e,
    players: [...e.players, ...n],
    state: {
      ...e.state,
      players: { ...e.state.players, ...Object.fromEntries(t.map((e) => [`${E}${e.seat}`, e])) },
    },
  };
}
function k(e) {
  let t = e.players
      .filter((e) => e.seat && n.includes(e.seat))
      .sort((e, t) => Number(e.seat) - Number(t.seat)),
    r = t.findIndex((t) => t.sessionId === e.sessionId),
    i =
      r < 0 && t.length > 0
        ? u(
            e,
            t.map((e) => e.seat),
          )
        : null,
    a = Math.max(0, r >= 0 ? r : t.findIndex((e) => e.seat === i));
  return [...t.slice(a), ...t.slice(0, a)].map((t) => {
    let n = e.state?.players?.[t.sessionId];
    return {
      seat: t.seat,
      name: t.name,
      coins: n?.coins ?? 0,
      influence: n?.influence ?? 0,
      lost: n?.lost ?? [],
      alive: n?.alive ?? !0,
      isMe: t.sessionId === e.sessionId,
      isTurn: e.matchStatus === `playing` && t.seat === e.turnSeat,
    };
  });
}
function A(e) {
  return e
    ? [
        ...Array.from({ length: e.influence }, () => ({ role: null, dead: !1 })),
        ...e.lost.map((e) => ({ role: e, dead: !0 })),
      ]
    : [];
}
function j(e, t) {
  return t
    ? t === e.mySeat
      ? `Bạn`
      : (e.players.find((e) => e.seat === t)?.name ?? `Ghế ${t}`)
    : ``;
}
var M = (e) => o[e],
  N = {
    duke: 10115792,
    assassin: 9079456,
    captain: 5213408,
    ambassador: 3846256,
    contessa: 14698586,
  },
  P = (e) => `#${N[e].toString(16).padStart(6, `0`)}`;
function F(e) {
  let { move: t, claim: n, target: r, turnSeat: i } = e;
  if (!t) return ``;
  let o = j(e, i),
    s = r ? ` ${j(e, r)}` : ``;
  return n ? `${o} nhận ${M(n)}: ${a[t]}${s}` : `${o}: ${a[t]}${s}`;
}
function I(e) {
  if (e.matchStatus !== `playing`) return null;
  if (e.introducing) return `Ván mới: triều đình nhóm họp…`;
  let t = (t) => j(e, t);
  switch (e.phase) {
    case `turn`:
      return e.isMyTurn
        ? e.mustCoup
          ? `Bạn có từ 10 vàng: phải Đảo chính!`
          : e.aiming
            ? `Chọn người để nhắm tới`
            : `Đến lượt bạn`
        : `${t(e.turnSeat)} đang tính nước…`;
    case `react`:
      return e.reacting ? `${F(e)}. Bạn tin không?` : F(e);
    case `block`:
      return e.reacting
        ? `Bạn có muốn chặn không?`
        : `Chờ ${t(e.target)} quyết định có chặn không…`;
    case `blockReact`:
      return `${t(e.blocker)} chặn bằng ${e.blockRole ? M(e.blockRole) : ``}${e.reacting ? `. Bạn tin không?` : ``}`;
    case `reveal`:
      return `Lật bài…`;
    case `lose`:
      return e.mustLose ? `Bạn mất một lá: chọn lá để lật` : `${t(e.loser)} đang chọn lá để mất…`;
    case `exchange`:
      return e.mustKeep ? `Chọn ${e.keepCount} lá để giữ` : `${t(e.turnSeat)} đang đổi bài…`;
    default:
      return null;
  }
}
function L(e) {
  let t = e.state?.winner || null,
    n = (t) => {
      let n = e.players.find((e) => e.seat === t)?.sessionId ?? ``;
      return e.state?.players?.[n];
    },
    r = e.players
      .flatMap((e) => (e.seat ? [e.seat] : []))
      .sort(
        (e, r) =>
          Number(r === t) - Number(e === t) || (n(r)?.influence ?? 0) - (n(e)?.influence ?? 0),
      );
  return l({
    session: e,
    seats: r,
    keepOrder: !0,
    winner: t,
    mySeat: e.mySeat,
    ...(!t && e.state?.endReason ? { reason: e.state.endReason } : {}),
    standIn: (t) => {
      let n = Object.values(e.state?.botPlayers ?? {}).find((e) => e.seat === t);
      return n ? { name: n.name, avatar: T(n.name) } : null;
    },
  });
}
var R = c();
function z({ src: e, alt: t, size: n, className: r }) {
  return (0, R.jsx)(`img`, {
    src: e,
    alt: t,
    width: n,
    height: n,
    className: `dao-chinh-guide-pixel ${r ?? ``}`,
  });
}
function B() {
  return (0, R.jsxs)(`table`, {
    className: `dao-chinh-guide-table dao-chinh-moves-table`,
    children: [
      (0, R.jsx)(`thead`, {
        children: (0, R.jsxs)(`tr`, {
          children: [
            (0, R.jsx)(`th`, { children: `Chức năng` }),
            (0, R.jsx)(`th`, { children: `Vai` }),
            (0, R.jsx)(`th`, { children: `Bị chặn bởi` }),
          ],
        }),
      }),
      (0, R.jsx)(`tbody`, {
        children: t.map((t) => {
          let n = s[t],
            r = e[t],
            o = i[t];
          return (0, R.jsxs)(
            `tr`,
            {
              children: [
                (0, R.jsx)(`td`, {
                  children: (0, R.jsxs)(`span`, {
                    className: `dao-chinh-guide-move`,
                    children: [
                      (0, R.jsx)(z, { src: m[t], alt: ``, size: 30 }),
                      (0, R.jsxs)(`span`, {
                        children: [
                          a[t],
                          r > 0 && (0, R.jsxs)(`em`, { children: [` (−`, r, `)`] }),
                          (0, R.jsx)(`small`, { children: g[t] }),
                        ],
                      }),
                    ],
                  }),
                }),
                (0, R.jsx)(`td`, {
                  children: n
                    ? (0, R.jsx)(`span`, {
                        className: `dao-chinh-guide-claim`,
                        style: { color: P(n) },
                        children: M(n),
                      })
                    : (0, R.jsx)(`span`, {
                        className: `dao-chinh-guide-muted`,
                        children: `Ai cũng dùng`,
                      }),
                }),
                (0, R.jsx)(`td`, {
                  children: o.length
                    ? (0, R.jsxs)(`span`, {
                        className: `dao-chinh-moves-blockers`,
                        children: [
                          o.map((e) =>
                            (0, R.jsxs)(
                              `span`,
                              {
                                className: `dao-chinh-moves-blocker`,
                                title: M(e),
                                children: [
                                  (0, R.jsx)(z, { src: p[e], alt: ``, size: 22 }),
                                  (0, R.jsx)(`span`, { style: { color: P(e) }, children: M(e) }),
                                ],
                              },
                              e,
                            ),
                          ),
                          (0, R.jsx)(`small`, {
                            children:
                              t === `foreignAid` ? `ai cũng chặn được` : `chỉ người bị nhắm`,
                          }),
                        ],
                      })
                    : (0, R.jsx)(`span`, {
                        className: `dao-chinh-guide-muted`,
                        children: `Không ai`,
                      }),
                }),
              ],
            },
            t,
          );
        }),
      }),
    ],
  });
}
var V = {
    duke: `Thu thuế: +3 vàng`,
    assassin: `Ám sát: trả 3 vàng, một người mất 1 lá`,
    captain: `Cướp: lấy 2 vàng của một người`,
    ambassador: `Đổi bài: rút 2 lá, chọn lá giữ lại`,
    contessa: `Không có nước đi riêng`,
  },
  H = {
    duke: `Chặn Xin viện trợ`,
    assassin: `Không chặn gì`,
    captain: `Chặn Cướp`,
    ambassador: `Chặn Cướp`,
    contessa: `Chặn Ám sát`,
  };
function U({ role: e, width: t = 56, className: n }) {
  return (0, R.jsx)(`img`, {
    src: e === `back` ? y : h[e],
    alt: e === `back` ? `Lá úp` : M(e),
    width: t,
    height: t * 1.5,
    className: `dao-chinh-guide-pixel dao-chinh-guide-card ${n ?? ``}`,
  });
}
function W() {
  return (0, R.jsxs)(`div`, {
    className: `game-guide dao-chinh-guide`,
    children: [
      (0, R.jsx)(`h2`, {
        className: `game-guide-title`,
        children: (0, R.jsx)(`span`, { children: `ĐẢO CHÍNH` }),
      }),
      (0, R.jsx)(`p`, {
        className: `game-guide-goal`,
        children: `Nắm quyền triều chính: lừa, đoán, hạ bệ người khác, và là người cuối cùng còn lá bài.`,
      }),
      (0, R.jsx)(b, {
        title: `Bắt đầu`,
        children: (0, R.jsxs)(`div`, {
          className: `dao-chinh-guide-start`,
          children: [
            (0, R.jsxs)(`span`, {
              className: `dao-chinh-guide-fan`,
              children: [
                (0, R.jsx)(U, { role: `back`, width: 40 }),
                (0, R.jsx)(U, { role: `back`, width: 40 }),
              ],
            }),
            (0, R.jsxs)(`span`, {
              className: `dao-chinh-guide-coins`,
              children: [
                (0, R.jsx)(z, { src: v, alt: `Vàng`, size: 27 }),
                (0, R.jsx)(z, { src: v, alt: ``, size: 27 }),
              ],
            }),
            (0, R.jsxs)(`p`, {
              children: [
                `Bộ bài có `,
                (0, R.jsxs)(`b`, { children: [r.length * 3, ` lá`] }),
                `:`,
                ` `,
                r.length,
                ` vai, mỗi vai `,
                3,
                ` lá. Mỗi người `,
                (0, R.jsx)(`b`, { children: `có 2 lá` }),
                ` (chỉ mình thấy) và `,
                (0, R.jsx)(`b`, { children: `2 vàng` }),
                `. Mỗi lá là một mạng: mất lá nào thì lật ngửa lá đó, mất cả 2 là bị loại. Chơi 2 người thì người đi đầu chỉ có 1 vàng.`,
              ],
            }),
          ],
        }),
      }),
      (0, R.jsx)(b, {
        title: `Các vai trò`,
        children: (0, R.jsx)(`div`, {
          className: `dao-chinh-guide-roles`,
          children: r.map((e) =>
            (0, R.jsxs)(
              `figure`,
              {
                className: `dao-chinh-guide-role`,
                style: { "--role": P(e) },
                children: [
                  (0, R.jsxs)(`span`, {
                    className: `dao-chinh-guide-copies`,
                    children: [
                      (0, R.jsx)(U, { role: e, width: 56 }),
                      (0, R.jsxs)(`b`, { "aria-label": `3 lá`, children: [`×`, 3] }),
                    ],
                  }),
                  (0, R.jsxs)(`figcaption`, {
                    children: [
                      (0, R.jsx)(`strong`, { children: M(e) }),
                      (0, R.jsx)(`span`, { children: V[e] }),
                      (0, R.jsx)(`span`, { className: `dao-chinh-guide-block`, children: H[e] }),
                    ],
                  }),
                ],
              },
              e,
            ),
          ),
        }),
      }),
      (0, R.jsxs)(b, {
        title: `Bảng chức năng`,
        children: [
          (0, R.jsx)(B, {}),
          (0, R.jsxs)(`p`, {
            className: `dao-chinh-guide-note`,
            children: [
              `Có từ `,
              (0, R.jsx)(`b`, { children: `10 vàng` }),
              ` thì lượt đó bắt buộc Đảo chính.`,
            ],
          }),
        ],
      }),
      (0, R.jsx)(b, {
        title: `Bảng chặn`,
        children: (0, R.jsxs)(`table`, {
          className: `dao-chinh-guide-table dao-chinh-guide-blocks`,
          children: [
            (0, R.jsx)(`thead`, {
              children: (0, R.jsxs)(`tr`, {
                children: [
                  (0, R.jsx)(`th`, { children: `Nước` }),
                  r.map((e) =>
                    (0, R.jsxs)(
                      `th`,
                      {
                        title: M(e),
                        style: { color: P(e) },
                        children: [
                          (0, R.jsx)(z, { src: p[e], alt: M(e), size: 22 }),
                          (0, R.jsx)(`span`, {
                            className: `dao-chinh-guide-th-name`,
                            children: M(e),
                          }),
                        ],
                      },
                      e,
                    ),
                  ),
                ],
              }),
            }),
            (0, R.jsx)(`tbody`, {
              children: t.map((e) => {
                let t = i[e];
                return (0, R.jsxs)(
                  `tr`,
                  {
                    children: [
                      (0, R.jsx)(`td`, {
                        children: (0, R.jsxs)(`span`, {
                          className: `dao-chinh-guide-move`,
                          children: [
                            (0, R.jsx)(z, { src: m[e], alt: ``, size: 24 }),
                            (0, R.jsx)(`span`, { children: a[e] }),
                          ],
                        }),
                      }),
                      r.map((e) =>
                        (0, R.jsx)(
                          `td`,
                          {
                            className: `dao-chinh-guide-cell`,
                            children: t.includes(e)
                              ? (0, R.jsx)(z, {
                                  src: p[e],
                                  alt: `${M(e)} chặn được`,
                                  size: 26,
                                  className: `is-blocker`,
                                })
                              : (0, R.jsx)(`span`, {
                                  className: `dao-chinh-guide-dash`,
                                  "aria-label": `không`,
                                  children: `–`,
                                }),
                          },
                          e,
                        ),
                      ),
                    ],
                  },
                  e,
                );
              }),
            }),
          ],
        }),
      }),
      (0, R.jsxs)(b, {
        title: `Nghi ngờ!`,
        children: [
          (0, R.jsx)(`p`, {
            children: `Khi ai đó nhận một vai (để đi hoặc để chặn), bất kỳ ai cũng có thể nghi ngờ. Người bị nghi ngờ phải lật lá:`,
          }),
          (0, R.jsxs)(`div`, {
            className: `dao-chinh-guide-outcomes`,
            children: [
              (0, R.jsxs)(`figure`, {
                className: `dao-chinh-guide-outcome`,
                "data-tone": `truth`,
                children: [
                  (0, R.jsx)(U, { role: `duke`, width: 52, className: `is-glow` }),
                  (0, R.jsxs)(`figcaption`, {
                    children: [
                      (0, R.jsx)(`strong`, { children: `Có lá thật` }),
                      (0, R.jsxs)(`span`, {
                        children: [
                          `Người `,
                          (0, R.jsx)(`b`, { children: `nghi ngờ` }),
                          ` mất 1 lá.`,
                        ],
                      }),
                      (0, R.jsx)(`span`, {
                        children: `Lá thật được xáo vào bộ bài, người kia rút lá mới. Nước đi vẫn diễn ra.`,
                      }),
                    ],
                  }),
                ],
              }),
              (0, R.jsxs)(`figure`, {
                className: `dao-chinh-guide-outcome`,
                "data-tone": `lie`,
                children: [
                  (0, R.jsx)(U, { role: `back`, width: 52, className: `is-broken` }),
                  (0, R.jsxs)(`figcaption`, {
                    children: [
                      (0, R.jsx)(`strong`, { children: `Nói dối` }),
                      (0, R.jsxs)(`span`, {
                        children: [
                          `Người `,
                          (0, R.jsx)(`b`, { children: `nói dối` }),
                          ` mất 1 lá.`,
                        ],
                      }),
                      (0, R.jsx)(`span`, {
                        children: `Nước đi bị huỷ, vàng đã trả được hoàn lại.`,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      (0, R.jsxs)(b, {
        title: `Cách chơi`,
        children: [
          (0, R.jsxs)(`ul`, {
            className: `dao-chinh-guide-controls`,
            children: [
              (0, R.jsxs)(`li`, {
                children: [
                  (0, R.jsxs)(`span`, {
                    className: `dao-chinh-guide-icons`,
                    children: [
                      (0, R.jsx)(z, { src: f, alt: ``, size: 28 }),
                      (0, R.jsx)(z, { src: _, alt: ``, size: 28 }),
                      (0, R.jsx)(z, { src: d, alt: ``, size: 28 }),
                    ],
                  }),
                  (0, R.jsxs)(`span`, {
                    children: [
                      `Tới lượt bạn, các ấn hiện lên trên bài của bạn. Hàng trên: 3 ấn ai cũng dùng được. `,
                      (0, R.jsx)(`b`, { children: `Chạm` }),
                      ` để chọn, `,
                      (0, R.jsx)(`b`, { children: `chạm lần nữa` }),
                      ` để đi.`,
                    ],
                  }),
                ],
              }),
              (0, R.jsxs)(`li`, {
                children: [
                  (0, R.jsx)(`span`, {
                    className: `dao-chinh-guide-icons`,
                    children: r.map((e) => (0, R.jsx)(z, { src: p[e], alt: ``, size: 22 }, e)),
                  }),
                  (0, R.jsxs)(`span`, {
                    children: [
                      `Hàng dưới: 5 ấn vai trò. Nước cần nhắm thì`,
                      ` `,
                      (0, R.jsx)(`b`, { children: `chạm ấn rồi chạm một người` }),
                      `, hoặc`,
                      ` `,
                      (0, R.jsx)(`b`, { children: `kéo ấn thả vào người đó` }),
                      `. Ấn mờ là chưa dùng được.`,
                    ],
                  }),
                ],
              }),
              (0, R.jsxs)(`li`, {
                children: [
                  (0, R.jsx)(`span`, {
                    className: `dao-chinh-guide-icons`,
                    children: (0, R.jsx)(U, { role: `captain`, width: 26, className: `is-ringed` }),
                  }),
                  (0, R.jsxs)(`span`, {
                    children: [
                      `Có người tuyên bố: bấm `,
                      (0, R.jsx)(`b`, { children: `Nghi ngờ!` }),
                      ` ngay dưới lá giữa bàn (hoặc chạm vào lá đó). Chặn được thì cạnh đó có thêm nút`,
                      ` `,
                      (0, R.jsx)(`b`, { children: `Chặn` }),
                      ` mang ấn của vai dùng để chặn.`,
                    ],
                  }),
                ],
              }),
              (0, R.jsxs)(`li`, {
                children: [
                  (0, R.jsx)(`span`, {
                    className: `dao-chinh-guide-icons`,
                    children: (0, R.jsx)(`span`, {
                      className: `dao-chinh-guide-chip`,
                      children: `Cho qua`,
                    }),
                  }),
                  (0, R.jsxs)(`span`, {
                    children: [
                      `Bấm `,
                      (0, R.jsx)(`b`, { children: `Cho qua` }),
                      ` cạnh nút Nghi ngờ (hoặc gõ bàn 2 lần). Ai cũng cho qua thì nước đi diễn ra ngay.`,
                    ],
                  }),
                ],
              }),
              (0, R.jsxs)(`li`, {
                children: [
                  (0, R.jsxs)(`span`, {
                    className: `dao-chinh-guide-icons`,
                    children: [
                      (0, R.jsx)(U, { role: `contessa`, width: 26 }),
                      (0, R.jsx)(U, { role: `assassin`, width: 26 }),
                    ],
                  }),
                  (0, R.jsxs)(`span`, {
                    children: [
                      `Phải mất lá: `,
                      (0, R.jsx)(`b`, { children: `chạm vào lá của bạn` }),
                      `. Đổi bài: chạm chọn lá giữ lại giữa bàn.`,
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, R.jsxs)(`p`, {
            className: `dao-chinh-guide-note`,
            children: [
              `Nút `,
              (0, R.jsx)(`b`, { children: `Bảng chức năng` }),
              ` dưới bàn liệt kê mọi nước đi, vai của nó và ai chặn được.`,
            ],
          }),
        ],
      }),
      (0, R.jsx)(b, {
        title: `Đồng hồ`,
        children: (0, R.jsxs)(`ul`, {
          children: [
            (0, R.jsx)(`li`, {
              children: `Mỗi lượt và mỗi lần nghi ngờ / chặn có thời gian riêng (chủ phòng chỉnh được). Đồng hồ chỉ chạy khi bàn đã diễn xong nước trước.`,
            }),
            (0, R.jsx)(`li`, {
              children: `Hết giờ: lượt của bạn tự Thu nhập (hoặc Đảo chính nếu đã đủ 10 vàng), phản ứng tự Cho qua, mất lá thì máy chọn ngẫu nhiên, đổi bài thì giữ lá cũ.`,
            }),
            (0, R.jsx)(`li`, { children: `Rời phòng giữa trận coi như bị loại.` }),
          ],
        }),
      }),
    ],
  });
}
export {
  w as a,
  L as c,
  D as d,
  P as f,
  O as h,
  N as i,
  k as l,
  A as m,
  x as n,
  S as o,
  M as p,
  C as r,
  T as s,
  W as t,
  I as u,
};
