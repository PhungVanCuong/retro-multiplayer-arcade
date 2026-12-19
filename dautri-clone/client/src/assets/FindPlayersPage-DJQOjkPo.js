import { c as e, r as t } from "./account-DFZbjj06.js";
import { Dt as n } from "./dist-BHXiPZMe.js";
import { t as r } from "./react-Cvdyeg_0.js";
import { a as i } from "./Icon-CZ0agIQm.js";
import { t as a } from "./jsx-runtime-NZYk81nU.js";
import { C as o, a as s, t as c, u as l } from "./accountApi-CMmFkIwL.js";
/* empty css                    */ import {
  M as u,
  N as d,
  St as f,
  bt as p,
  gn as m,
} from "./index-CZ_B3WAM.js";
/* empty css                   */ var h = r();
function g(t) {
  let n = t.trim();
  return e(/\/u\/([^/?#]+)/.exec(n)?.[1] ?? n);
}
var _ = null,
  v = (e) => (_?.viewer === e ? _ : null);
function y(e) {
  _ = e;
}
var b = a(),
  x = 350,
  S = [120, 90, 140];
function C(e) {
  let t = e.includes(`/u/`) ? g(e) : e.trim().replace(/^@/, ``).trim();
  if (!t) return null;
  let n = Array.from(t).length;
  return n >= 2 && n <= 40 ? t : null;
}
var w = (e) => (e instanceof c && e.status === 429 ? `busy` : `error`);
function T(e) {
  let [t, n] = (0, h.useState)(null);
  return (
    (0, h.useEffect)(() => {
      if (!e) return;
      let t = new AbortController();
      return (
        l(e, t.signal).then(
          (t) => n({ viewer: e, verified: t?.emailVerified === !0 }),
          () => {
            t.signal.aborted || n({ viewer: e, verified: !0 });
          },
        ),
        () => t.abort()
      );
    }, [e]),
    t?.viewer === e ? t.verified : null
  );
}
function E(e) {
  let { viewer: t, heading: n, onSignIn: r, onOpenProfile: i } = e,
    a = T(t);
  return t && a
    ? (0, b.jsx)(O, { ...e, viewer: t })
    : (0, b.jsxs)(`section`, {
        className: `profile-page find-players`,
        "aria-label": `Kết bạn`,
        children: [
          n && (0, b.jsx)(`h1`, { className: `profile-title`, children: `Kết bạn` }),
          t
            ? a === !1
              ? (0, b.jsxs)(`div`, {
                  className: `find-players-gate`,
                  children: [
                    (0, b.jsx)(`p`, { children: `Cần xác thực email để tìm và kết bạn.` }),
                    (0, b.jsx)(`button`, {
                      type: `button`,
                      className: `profile-btn profile-btn--primary`,
                      onClick: i,
                      children: `Mở Hồ sơ`,
                    }),
                  ],
                })
              : (0, b.jsx)(D, { label: `Đang tải` })
            : (0, b.jsxs)(`div`, {
                className: `find-players-gate`,
                children: [
                  (0, b.jsx)(`p`, { children: `Cần đăng nhập để tìm và kết bạn.` }),
                  r &&
                    (0, b.jsx)(`button`, {
                      type: `button`,
                      className: `profile-btn profile-btn--primary`,
                      onClick: () => void r(),
                      children: `Đăng nhập`,
                    }),
                ],
              }),
        ],
      });
}
function D({ label: e }) {
  return (0, b.jsx)(`ul`, {
    className: `find-players-list`,
    role: `status`,
    "aria-label": e,
    children: S.map((e) =>
      (0, b.jsxs)(
        `li`,
        {
          className: `find-players-row`,
          "aria-hidden": `true`,
          children: [
            (0, b.jsx)(`i`, { className: `match-bone find-players-avatar` }),
            (0, b.jsx)(`i`, { className: `match-bone`, style: { width: e } }),
          ],
        },
        e,
      ),
    ),
  });
}
function O({ viewer: e, heading: n, onOpenPlayer: r, friends: i }) {
  let a = v(e),
    [s, c] = (0, h.useState)(a?.text ?? ``),
    [l, u] = (0, h.useState)(a?.found ?? null),
    [d, f] = (0, h.useState)(a?.suggested ?? null),
    [p, g] = (0, h.useState)(!1),
    [_, S] = (0, h.useState)(0),
    T = C(s),
    E = T !== null && l?.term === T ? l : null,
    O = E !== null,
    k = (0, h.useRef)(null);
  ((0, h.useEffect)(() => {
    y({ viewer: e, text: s, found: l, suggested: d });
  }, [e, s, l, d]),
    (0, h.useEffect)(() => {
      k.current?.value || k.current?.focus();
    }, []),
    (0, h.useEffect)(() => {
      if (T === null || O) return;
      let e = new AbortController(),
        t = setTimeout(() => {
          o(T, 0, e.signal).then(
            (e) => u({ term: T, players: e.players, nextPage: e.nextPage, failed: null }),
            (t) => {
              e.signal.aborted || u({ term: T, players: [], nextPage: null, failed: w(t) });
            },
          );
        }, x);
      return () => {
        (clearTimeout(t), e.abort());
      };
    }, [T, O, _]));
  let j = async (e) => {
    if (e.nextPage === null || p) return;
    g(!0);
    let t = (t) => u((n) => (n?.term === e.term ? t(n) : n));
    try {
      let n = await o(e.term, e.nextPage);
      t((e) => ({
        ...e,
        players: [...e.players, ...n.players],
        nextPage: n.nextPage,
        failed: null,
      }));
    } catch (e) {
      t((t) => ({ ...t, failed: w(e) }));
    }
    g(!1);
  };
  return (0, b.jsxs)(`section`, {
    className: `profile-page find-players`,
    "aria-label": `Kết bạn`,
    children: [
      n && (0, b.jsx)(`h1`, { className: `profile-title`, children: `Kết bạn` }),
      (0, b.jsx)(`input`, {
        ref: k,
        className: `find-players-field`,
        type: `search`,
        enterKeyHint: `search`,
        placeholder: `Tên hiển thị hoặc @username`,
        "aria-label": `Tên hiển thị hoặc @username`,
        autoComplete: `off`,
        autoCapitalize: `none`,
        autoCorrect: `off`,
        spellCheck: !1,
        value: s,
        onChange: (e) => c(e.target.value),
        onKeyDown: (e) => {
          e.key === `Enter` && e.currentTarget.blur();
        },
      }),
      s.trim()
        ? T === null
          ? (0, b.jsxs)(`p`, {
              className: `find-players-note`,
              children: [`Gõ ít nhất `, 2, ` ký tự để tìm.`],
            })
          : E
            ? (0, b.jsxs)(b.Fragment, {
                children: [
                  E.players.length > 0 &&
                    (0, b.jsx)(`ul`, {
                      className: `find-players-list`,
                      "aria-label": `Kết quả`,
                      children: E.players.map((e) =>
                        (0, b.jsx)(
                          `li`,
                          {
                            children: (0, b.jsxs)(`button`, {
                              type: `button`,
                              className: `find-players-row`,
                              onClick: () => r(e.username),
                              children: [
                                (0, b.jsx)(m, {
                                  className: `find-players-avatar`,
                                  seed: e.avatar ?? e.username,
                                  fallback: t(e).replace(`@`, ``).charAt(0).toUpperCase(),
                                }),
                                (0, b.jsxs)(`span`, {
                                  className: `find-players-who`,
                                  children: [
                                    (0, b.jsx)(`b`, { children: t(e) }),
                                    e.displayName.trim() &&
                                      (0, b.jsxs)(`small`, { children: [`@`, e.username] }),
                                  ],
                                }),
                              ],
                            }),
                          },
                          e.username,
                        ),
                      ),
                    }),
                  E.players.length === 0 &&
                    !E.failed &&
                    (0, b.jsx)(`p`, {
                      className: `find-players-note`,
                      children: `Không tìm thấy ai.`,
                    }),
                  E.failed &&
                    (0, b.jsx)(`p`, {
                      className: `find-players-note find-players-note--error`,
                      role: `alert`,
                      children:
                        E.failed === `busy`
                          ? `Bạn tìm hơi nhanh, đợi một chút rồi thử lại.`
                          : `Không tải được. Hãy thử lại.`,
                    }),
                  E.failed &&
                    E.players.length === 0 &&
                    (0, b.jsx)(`button`, {
                      type: `button`,
                      className: `profile-btn find-players-more`,
                      onClick: () => {
                        (u(null), S((e) => e + 1));
                      },
                      children: `Thử lại`,
                    }),
                  E.nextPage !== null &&
                    (0, b.jsx)(`button`, {
                      type: `button`,
                      className: `profile-btn find-players-more`,
                      disabled: p,
                      onClick: () => void j(E),
                      children: `Xem thêm`,
                    }),
                ],
              })
            : (0, b.jsx)(D, { label: `Đang tìm` })
        : (0, b.jsx)(A, { viewer: e, suggested: d, onChange: f, friends: i, onOpenPlayer: r }),
    ],
  });
}
function k(e) {
  let t = [];
  return (
    e.played > 0 && t.push(`Đã chơi cùng ${e.played} ván`),
    e.mutual > 0 && t.push(`${e.mutual} bạn chung`),
    e.game && t.push(`Cũng hay chơi ${n[e.game].title}`),
    t.join(`, `)
  );
}
function A({ viewer: e, suggested: n, onChange: r, friends: i, onOpenPlayer: a }) {
  let [o, c] = (0, h.useState)(null),
    [l, u] = (0, h.useState)(0),
    [d, f] = (0, h.useState)(null),
    [g, _] = (0, h.useState)(null),
    v = n !== null;
  (0, h.useEffect)(() => {
    if (v) return;
    let e = new AbortController();
    return (
      s(e.signal).then(
        (e) => r(() => ({ suggestions: e, status: {} })),
        (t) => {
          e.signal.aborted || c(w(t));
        },
      ),
      () => e.abort()
    );
  }, [e, v, l, r]);
  let y = async (e) => {
    if (!i || d) return;
    (f(e), _(null));
    let t = await i.send(e);
    if ((f(null), `error` in t)) {
      _(p(t.error));
      return;
    }
    r((n) => n && { ...n, status: { ...n.status, [e]: t.status } });
  };
  return (0, b.jsxs)(`div`, {
    className: `find-players-suggested`,
    children: [
      (0, b.jsx)(`h2`, { className: `profile-panel-title`, children: `Gợi ý kết bạn` }),
      !n && !o && (0, b.jsx)(D, { label: `Đang tải gợi ý` }),
      !n &&
        o &&
        (0, b.jsxs)(b.Fragment, {
          children: [
            (0, b.jsx)(`p`, {
              className: `find-players-note find-players-note--error`,
              role: `alert`,
              children:
                o === `busy`
                  ? `Bạn tải hơi nhanh, đợi một chút rồi thử lại.`
                  : `Không tải được. Hãy thử lại.`,
            }),
            (0, b.jsx)(`button`, {
              type: `button`,
              className: `profile-btn find-players-more`,
              onClick: () => {
                (c(null), u((e) => e + 1));
              },
              children: `Thử lại`,
            }),
          ],
        }),
      n?.suggestions.length === 0 &&
        (0, b.jsx)(`p`, {
          className: `find-players-note`,
          children: `Chưa có gợi ý. Chơi vài ván để gặp thêm bạn mới nhé.`,
        }),
      g &&
        (0, b.jsx)(`p`, {
          className: `find-players-note find-players-note--error`,
          role: `alert`,
          children: g,
        }),
      n &&
        n.suggestions.length > 0 &&
        (0, b.jsx)(`ul`, {
          className: `find-players-list`,
          "aria-label": `Gợi ý kết bạn`,
          children: n.suggestions.map((e) =>
            (0, b.jsxs)(
              `li`,
              {
                className: `find-players-suggestion`,
                children: [
                  (0, b.jsxs)(`button`, {
                    type: `button`,
                    className: `find-players-row`,
                    onClick: () => a(e.username),
                    children: [
                      (0, b.jsx)(`span`, {
                        className: `find-players-face`,
                        "data-online": e.online || void 0,
                        title: e.online ? `Đang online` : void 0,
                        children: (0, b.jsx)(m, {
                          className: `find-players-avatar`,
                          seed: e.avatar ?? e.username,
                          fallback: t(e).replace(`@`, ``).charAt(0).toUpperCase(),
                        }),
                      }),
                      (0, b.jsxs)(`span`, {
                        className: `find-players-who`,
                        children: [
                          (0, b.jsx)(`b`, { children: t(e) }),
                          (0, b.jsx)(`small`, { children: k(e) }),
                        ],
                      }),
                    ],
                  }),
                  (0, b.jsx)(j, {
                    status: n.status[e.username] ?? `none`,
                    disabled: !i || d !== null,
                    name: t(e),
                    onSend: () => void y(e.username),
                  }),
                ],
              },
              e.username,
            ),
          ),
        }),
    ],
  });
}
function j({ status: e, disabled: t, name: n, onSend: r }) {
  if (e === `none`)
    return (0, b.jsxs)(`button`, {
      type: `button`,
      className: `profile-btn profile-btn--primary player-friend-btn find-players-add`,
      disabled: t,
      "aria-label": `Kết bạn với ${n}`,
      onClick: r,
      children: [
        (0, b.jsx)(`img`, { src: d, alt: ``, width: 18, height: 18 }),
        (0, b.jsx)(`span`, { className: `find-players-add-word`, children: `Kết bạn` }),
      ],
    });
  let a = e === `friends`;
  return (0, b.jsxs)(`span`, {
    className: `profile-btn profile-btn--pressed player-friend-btn find-players-add`,
    role: `status`,
    children: [
      a
        ? (0, b.jsx)(`img`, { src: u, alt: ``, width: 18, height: 18 })
        : (0, b.jsx)(i, { src: f, size: 12, pixelated: !0 }),
      (0, b.jsx)(`span`, { className: `find-players-add-word`, children: a ? `Bạn bè` : `Đã gửi` }),
    ],
  });
}
export { E as FindPlayersPage };
