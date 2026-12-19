import { ii as e, ti as t } from "./dist-BHXiPZMe.js";
import { A as n, D as r, E as i, O as a, j as o, k as s } from "./gameCatalog-Bd1Q9Qsu.js";
import {
  a as c,
  c as l,
  d as u,
  f as d,
  i as f,
  l as p,
  n as m,
  o as h,
  r as g,
  s as _,
  t as v,
  u as y,
} from "./NoiTuGuide-CLpJiqxA.js";
import {
  S as b,
  T as x,
  d as S,
  i as ee,
  n as C,
  o as w,
  r as T,
  t as E,
  w as D,
} from "./useGameSession-BmMjMxGP.js";
import { t as O } from "./react-Cvdyeg_0.js";
import { t as k } from "./jsx-runtime-NZYk81nU.js";
import { t as A } from "./heart-pixel-CztD0rxe.js";
import { t as te } from "./Modal-D1yP-8ds.js";
import {
  at as j,
  en as M,
  et as N,
  gn as P,
  ot as F,
  q as ne,
  r as re,
  st as I,
} from "./index-CZ_B3WAM.js";
import { t as L } from "./LobbyOverlay-Bnvw8kbC.js";
import { t as R } from "./phaser.esm-CTbIuaw5.js";
import { t as z } from "./PhaserCanvas-Kxp5X29a.js";
import { t as ie } from "./useOverlayInsets-K-HKllx1.js";
import { t as ae } from "./useResultPanel-DC9PQ5a_.js";
import { t as oe } from "./TableSeatCard-0CEO3fIC.js";
import { r as se } from "./useAwaySeconds-BYcLI_30.js";
import { r as B } from "./boardFx-BKhpmnDw.js";
import { t as V } from "./turnSound-DQ8asRmF.js";
import { t as H } from "./useCountdownTicks-wUqv8bi8.js";
/* empty css                    */ import { t as ce } from "./finishedMatch-RHCyBnOf.js";
import { r as U } from "./textFx-u_Pofox8.js";
var W = O(),
  G = k();
function le({ session: e, onKey: t, onShowResult: n }) {
  let { isMyTurn: r, canVote: i, link: a, settings: o, phase: s, typed: l, boxKey: u } = e,
    d = (e.localPlayer ? e.state?.players?.[e.localPlayer.sessionId]?.lives : void 0) ?? 1,
    [f, p] = (0, W.useState)(!1),
    m = (0, W.useRef)(null),
    [h, _] = (0, W.useState)(u);
  (h !== u && (_(u), p(!1)),
    (0, W.useEffect)(() => {
      r && s === `typing` && m.current?.focus({ preventScroll: !0 });
    }, [r, s, u]));
  let { type: v, submitWord: y, giveUp: b, vote: x } = e,
    S = (e) => {
      (v(e), t());
    },
    ee = (e) => {
      e.preventDefault();
      let t = g(a, l, o.language);
      t && y(t);
    },
    C = e.feedback,
    T = e.matchStatus !== `playing` && n,
    E = s === `voting` && e.voteSeat === e.mySeat,
    D = s === `voting` && e.myVote !== void 0,
    O = s === `voting` && !i && !D && !E && e.matchStatus === `playing`;
  return (0, G.jsxs)(`div`, {
    className: `noi-tu-action-bar`,
    "data-empty": (!r && !i && !E && !D && !O && !C && !T) || void 0,
    children: [
      C && (0, G.jsx)(`p`, { className: `noi-tu-action-error`, role: `alert`, children: C }),
      r &&
        (0, G.jsxs)(`form`, {
          className: `noi-tu-word-form`,
          onSubmit: ee,
          children: [
            (0, G.jsxs)(`div`, {
              className: `noi-tu-word-box`,
              "data-refused": C ? !0 : void 0,
              children: [
                (0, G.jsxs)(`label`, {
                  className: `noi-tu-word-field`,
                  children: [
                    (0, G.jsx)(`span`, {
                      className: `noi-tu-word-link`,
                      "aria-hidden": `true`,
                      children: a,
                    }),
                    (0, G.jsx)(`input`, {
                      ref: m,
                      className: `noi-tu-word-input`,
                      value: l,
                      onChange: (e) => S(e.target.value),
                      maxLength: 32,
                      lang: o.language,
                      "aria-label": `Từ tiếp theo, bắt đầu bằng ${a}`,
                      placeholder: o.language === `vi` ? `gõ tiếp…` : `type the rest…`,
                      autoComplete: `off`,
                      autoCorrect: `off`,
                      autoCapitalize: `none`,
                      spellCheck: !1,
                      enterKeyHint: `send`,
                    }),
                  ],
                }),
                (0, G.jsx)(`button`, {
                  type: `submit`,
                  className: `btn btn--primary noi-tu-word-send`,
                  disabled: !l.trim(),
                  children: `Gửi`,
                }),
              ],
            }),
            (0, G.jsx)(`button`, {
              type: `button`,
              className: `btn game-btn noi-tu-give-up`,
              onClick: () => p(!0),
              children: `Chịu`,
            }),
            (0, G.jsx)(`span`, {
              className: `noi-tu-votes-left`,
              "data-spent": e.myVotesLeft === 0 || void 0,
              title: `Lượt xin bỏ phiếu còn lại trong lượt này`,
              children: e.myVotesLeft > 0 ? `còn ${e.myVotesLeft} phiếu` : `hết phiếu`,
            }),
          ],
        }),
      i &&
        (0, G.jsxs)(`div`, {
          className: `noi-tu-vote`,
          role: `group`,
          "aria-label": `Bỏ phiếu cho ${e.voteWord}`,
          children: [
            (0, G.jsxs)(`span`, { className: `noi-tu-vote-word`, children: [e.voteWord, `?`] }),
            (0, G.jsx)(`button`, {
              type: `button`,
              className: `btn btn--primary game-btn`,
              "data-sfx": `none`,
              onClick: () => x(!0),
              children: `Chấp nhận`,
            }),
            (0, G.jsx)(`button`, {
              type: `button`,
              className: `btn game-btn`,
              "data-sfx": `none`,
              onClick: () => x(!1),
              children: `Bác`,
            }),
          ],
        }),
      D &&
        !E &&
        (0, G.jsx)(`p`, {
          className: `noi-tu-action-hint`,
          children: `Bạn đã bỏ phiếu, chờ mọi người…`,
        }),
      E &&
        (0, G.jsxs)(`p`, {
          className: `noi-tu-action-hint`,
          children: [`Chờ mọi người bỏ phiếu cho "`, e.voteWord, `"…`],
        }),
      O &&
        (0, G.jsxs)(`p`, {
          className: `noi-tu-action-hint`,
          children: [c(e, e.voteSeat), ` đang chờ phiếu…`],
        }),
      T && (0, G.jsx)(w, { className: `btn game-btn`, onClick: T }),
      (0, G.jsx)(te, {
        open: f && r,
        message:
          d > 1
            ? `Chịu thua là mất 1 mạng, còn ${d - 1}. Bạn chắc chứ?`
            : `Chịu thua là bị loại khỏi ván này. Bạn chắc chứ?`,
        cancelLabel: `Gõ tiếp`,
        confirmLabel: `Chịu`,
        tone: `danger`,
        onCancel: () => p(!1),
        onConfirm: () => {
          (p(!1), b());
        },
      }),
    ],
  });
}
var ue = 48;
function de(e) {
  return typeof e == `number` ? `${e}px` : e || `0px`;
}
var fe = { timeout: r, gaveUp: s, left: a },
  pe = [n, o, ...Object.values(fe)],
  me = { ALREADY_USED: `Đã dùng`, WRONG_LINK: `Không hợp lệ`, VOTED_DOWN: `Không chấp nhận` };
function he(e, t, n) {
  let r = e.toLowerCase();
  if (r.startsWith(t))
    return [
      { text: t, kind: `link` },
      { text: r.slice(t.length), kind: `ghost` },
    ];
  let i = n.language === `vi` ? ` ` : ``;
  return [
    { text: t, kind: `link` },
    { text: `${i}${r}`, kind: `ghost` },
  ];
}
function ge(e, t, n) {
  let r = (e.offsetParent ?? e).getBoundingClientRect(),
    i = t.getBoundingClientRect(),
    a = n ? e.scrollHeight - e.clientHeight : e.scrollTop;
  return {
    x: i.left - r.left + i.width / 2,
    y: i.top - r.top + e.scrollTop - a + 10,
    width: i.width,
  };
}
function _e({ session: e, style: t, onLand: i }) {
  let {
      typed: a,
      chain: s,
      usedCount: l,
      turnOrder: f,
      mySeat: p,
      phase: v,
      link: b,
      draft: x,
      voteWord: S,
      voteSeat: ee,
      votes: C,
      secondsLeft: w,
      settings: T,
    } = e,
    { verdictSeq: E, verdictAccepted: D, attemptSeq: O, attemptWord: k, attemptReason: te } = e,
    { language: j, enLinkLetters: N } = T,
    F = (0, W.useMemo)(() => ({ language: j, enLinkLetters: N }), [j, N]),
    ne = e.matchStatus === `playing`,
    I = e.state?.winner ?? ``,
    L = (0, W.useRef)(null);
  (0, W.useEffect)(() => re(pe), []);
  let R = (0, W.useRef)(!0),
    z = (t) => e.players.find((e) => e.seat === t) ?? null,
    ie = (e) => ({ "--seat-color": _(f, e) }),
    ae = { "--impact-at": `${m.wordImpactMs}ms` },
    oe = { "--enter-at": `${m.nextTurnMs}ms` },
    se = (t) => {
      let n = z(t)?.sessionId ?? ``;
      return e.state?.players?.[n]?.outReason ?? ``;
    },
    B =
      ne && (v === `typing` || v === `voting`)
        ? v === `voting`
          ? ee
          : (e.state?.currentPlayer ?? ``)
        : ``,
    V = v === `voting` ? S : B === p ? g(b, a, j) : x,
    [H, ce] = (0, W.useState)({ at: -1, seat: ``, text: `` });
  B && (H.at !== l || H.seat !== B || H.text !== V) && ce({ at: l, seat: B, text: V });
  let U = e.state?.game ?? 0,
    [le, _e] = (0, W.useState)({ game: U, at: {} });
  le.game !== U && _e({ game: U, at: {} });
  let ve = le.game === U ? le.at : {},
    K = e.outSeat;
  v === `out` &&
    K &&
    H.seat === K &&
    H.at === l &&
    ve[l] === void 0 &&
    _e({ game: U, at: { ...ve, [l]: H.text } });
  let [q, ye] = (0, W.useState)({ seq: E, at: -1, text: `` });
  v === `voting` && (q.seq !== E || q.at !== l || q.text !== S) && ye({ seq: E, at: l, text: S });
  let [J, be] = (0, W.useState)({ seq: E, at: -1, text: `` });
  if (E !== J.seq && v !== `voting`) {
    let e = !D && q.seq === E - 1 && q.at === l;
    be({ seq: E, at: e ? l : -1, text: e ? q.text : `` });
  }
  let [Y, xe] = (0, W.useState)({ seq: O, at: -1, seat: ``, text: ``, reason: `` });
  O !== Y.seq && xe({ seq: O, at: l, seat: B, text: B === p ? `` : k, reason: te });
  let [Se, Ce] = (0, W.useState)({ vote: J.seq, attempt: Y.seq }),
    we =
      v === `typing` && Y.at === l && Y.seat === B && Se.attempt !== Y.seq
        ? { key: `attempt:${Y.seq}`, text: Y.text, tip: me[Y.reason] ?? `` }
        : null,
    Te =
      v === `typing` && J.at === l && J.text && Se.vote !== J.seq
        ? { key: `vote:${J.seq}`, text: J.text, tip: `` }
        : null,
    X = we ?? Te,
    Ee = (e) =>
      m.refusedFallMs + e.replace(/ /g, ``).length * m.refusedTileStaggerMs + m.refusedTileFallMs;
  ((0, W.useEffect)(() => {
    if (J.at < 0 || !J.text) return;
    let e = setTimeout(() => Ce((e) => ({ ...e, vote: J.seq })), Ee(J.text));
    return () => clearTimeout(e);
  }, [J]),
    (0, W.useEffect)(() => {
      if (Y.at < 0) return;
      let e = setTimeout(
        () => Ce((e) => ({ ...e, attempt: Y.seq })),
        Math.max(Ee(Y.text), m.attemptTipMs),
      );
      return () => clearTimeout(e);
    }, [Y]));
  let De = (t, r, i, a, o, s, l) => {
      let d = z(r),
        f = ve[a] || (i === `left` ? `` : o),
        m = l <= 0,
        g = c(e, r);
      return (0, G.jsxs)(
        `li`,
        {
          className: `noi-tu-line`,
          "data-out": !0,
          "data-miss": !m || void 0,
          "data-fresh": s || void 0,
          "data-mine": r === p || void 0,
          style: ie(r),
          children: [
            (0, G.jsxs)(`span`, {
              className: `noi-tu-line-wreck`,
              children: [
                (0, G.jsx)(P, {
                  className: `noi-tu-line-avatar`,
                  seed: d?.avatar ?? ``,
                  fallback: (d?.name ?? `?`).charAt(0).toUpperCase(),
                }),
                m
                  ? (0, G.jsx)(`img`, { className: `noi-tu-line-cross`, src: n, alt: `` })
                  : (0, G.jsx)(`img`, { className: `noi-tu-line-heart`, src: A, alt: `` }),
              ],
            }),
            (0, G.jsxs)(`div`, {
              className: `noi-tu-line-body`,
              children: [
                (0, G.jsxs)(`span`, {
                  className: `noi-tu-line-name`,
                  children: [
                    g,
                    fe[i] &&
                      (0, G.jsx)(`img`, {
                        className: `noi-tu-line-why`,
                        src: fe[i],
                        alt: h(g, i, l),
                      }),
                    !m &&
                      (0, G.jsxs)(`span`, {
                        className: `noi-tu-line-lives`,
                        "aria-hidden": `true`,
                        children: [
                          (0, G.jsx)(`img`, {
                            src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAkAAAAJCAYAAADgkQYQAAAAOUlEQVR4nGNgIBb875r2H4SRxR7Zhf8HYRQFIAwThCmAK0QXwIaJU4TNeAwF6A7FqQCbQrzBgU0BAIUAdH1OJeqAAAAAAElFTkSuQmCC`,
                            alt: ``,
                          }),
                          l,
                        ],
                      }),
                  ],
                }),
                f &&
                  (0, G.jsx)(u, {
                    runs: [{ text: f, kind: `plain` }],
                    label: f,
                    wreck: !0,
                    fresh: s,
                  }),
              ],
            }),
          ],
        },
        t,
      );
    },
    Oe = (0, W.useRef)(!1),
    Z = (0, W.useRef)(!1),
    Q = (0, W.useRef)(null),
    ke = (0, W.useRef)(!1),
    Ae = (0, W.useRef)(void 0),
    [je, Me] = (0, W.useState)(null),
    Ne = (0, W.useRef)(l);
  (0, W.useLayoutEffect)(() => {
    Ne.current = l;
  }, [l]);
  let Pe = (e) => {
      ((R.current = e), Me((t) => (e ? null : (t ?? Ne.current))));
    },
    Fe = (e) => {
      let t = L.current;
      t &&
        !ke.current &&
        Q.current === null &&
        ((Z.current = e),
        typeof t.scrollTo == `function`
          ? t.scrollTo({ top: t.scrollHeight, behavior: e ? `smooth` : `auto` })
          : (t.scrollTop = t.scrollHeight),
        e && Ie());
    },
    Ie = () => {
      (clearTimeout(Ae.current),
        (Ae.current = setTimeout(() => {
          let e = L.current;
          if (!e || Q.current !== null) return;
          ke.current = !1;
          let t = e.scrollHeight - e.scrollTop - e.clientHeight;
          R.current && t >= 2 ? Fe(!Z.current && !M()) : t < 2 && (Z.current = !1);
        }, 150)));
    };
  (0, W.useEffect)(() => () => clearTimeout(Ae.current), []);
  let Le = B !== `` && B === p && v === `typing`;
  ((0, W.useLayoutEffect)(() => {
    (Le || I) && Pe(!0);
  }, [Le, I]),
    (0, W.useLayoutEffect)(() => {
      if (!L.current || !R.current) return;
      let e = Oe.current && !M();
      ((Oe.current = !0), Fe(e));
    }, [s, V, v, B, I, Le]));
  let Re = (0, W.useRef)(null);
  ((0, W.useLayoutEffect)(() => {
    if (!L.current || typeof ResizeObserver > `u`) return;
    let e = new ResizeObserver(() => {
      R.current && Fe(Z.current);
    });
    return (
      (Re.current = e),
      () => {
        (e.disconnect(), (Re.current = null));
      }
    );
  }, []),
    (0, W.useLayoutEffect)(() => {
      let e = L.current,
        t = Re.current;
      if (e && t) {
        t.observe(e);
        for (let n of e.children) t.observe(n);
      }
    }));
  let $ = l - s.length,
    ze = $ + s.length - 1,
    Be = (0, W.useRef)(null);
  (0, W.useLayoutEffect)(() => {
    if (s.length === 0) return;
    let e = Be.current !== null && Be.current !== ze;
    Be.current = ze;
    let t = L.current,
      n = t?.querySelector(`.noi-tu-tiles[data-drop]`),
      r = s[s.length - 1].seat;
    e && r && t && n && i && i({ key: `word:${ze}`, ...ge(t, n, R.current), color: _(f, r) });
  }, [s, ze, i, f]);
  let Ve = (0, W.useRef)(I);
  (0, W.useLayoutEffect)(() => {
    if (Ve.current === I) return;
    Ve.current = I;
    let e = L.current,
      t = e?.querySelector(`.noi-tu-win .noi-tu-tiles[data-drop]`);
    I &&
      e &&
      t &&
      i &&
      i({ key: `win:${l}`, ...ge(e, t, R.current), color: `#ffd166`, delayMs: m.winNameMs });
  }, [i, l, I]);
  let He = X?.key ?? null,
    Ue = (0, W.useRef)(He);
  (0, W.useLayoutEffect)(() => {
    if (Ue.current === He) return;
    Ue.current = He;
    let e = L.current,
      t = e?.querySelector(`.noi-tu-tiles[data-refused]`);
    He &&
      e &&
      t &&
      i &&
      i({
        key: `refused:${He}`,
        ...ge(e, t, !1),
        color: `#e05561`,
        delayMs: m.refusedFallMs,
        shards: !0,
      });
  }, [He, i]);
  let We = () => {
      ((ke.current = !0), (Z.current = !1), Ie());
    },
    Ge = () => {
      ((ke.current = !1), Pe(!0), Fe(!M()));
    },
    Ke = (t) => {
      let n = z(t),
        r = n?.name ?? c(e, t),
        i = e.state?.players?.[n?.sessionId ?? ``]?.wordsPlayed ?? 0,
        a = {
          ...ie(t),
          "--enter-at": `${m.winLineMs}ms`,
          "--crown-at": `${m.winCrownMs}ms`,
          "--drop-at": `${m.winNameMs}ms`,
        };
      return (0, G.jsxs)(`li`, {
        className: `noi-tu-win`,
        style: a,
        "aria-label": `${c(e, t)} trụ lại đến cuối và thắng, ${i} từ`,
        children: [
          (0, G.jsxs)(`span`, {
            className: `noi-tu-win-avatar`,
            "aria-hidden": `true`,
            children: [
              (0, G.jsx)(`img`, { className: `noi-tu-win-crown`, src: o, alt: `` }),
              (0, G.jsx)(P, {
                className: `noi-tu-line-avatar`,
                seed: n?.avatar ?? ``,
                fallback: r.charAt(0).toUpperCase(),
              }),
            ],
          }),
          (0, G.jsx)(u, { runs: [{ text: r, kind: `link` }], label: r, drop: !0 }),
          (0, G.jsx)(u, {
            runs: [{ text: `${i} từ`, kind: `plain` }],
            label: `${i} từ`,
            size: `sm`,
          }),
        ],
      });
    },
    qe = v === `voting` ? 8 : e.turnLimit,
    Je = Object.values(C),
    Ye = je === null ? 0 : Math.max(0, l - je);
  return (0, G.jsxs)(G.Fragment, {
    children: [
      (0, G.jsxs)(`ol`, {
        ref: L,
        className: `noi-tu-feed`,
        style: t,
        "aria-label": `Chuỗi từ`,
        "aria-live": `polite`,
        onWheel: We,
        onTouchStart: (e) => {
          Q.current = e.touches[0]?.clientY ?? 0;
        },
        onTouchMove: (e) => {
          let t = e.touches[0]?.clientY ?? 0;
          Q.current !== null && Math.abs(t - Q.current) > 10 && We();
        },
        onTouchEnd: (e) => {
          e.touches.length > 0 || ((Q.current = null), Ie());
        },
        onTouchCancel: () => {
          ((Q.current = null), Ie());
        },
        onPointerDown: (e) => {
          let t = e.currentTarget;
          e.pointerType === `mouse` && e.nativeEvent.offsetX >= t.clientWidth && We();
        },
        onScroll: (e) => {
          let t = e.currentTarget,
            n = t.scrollHeight - t.scrollTop - t.clientHeight;
          if ((Ie(), Z.current && !ke.current)) {
            n < 2 && (Z.current = !1);
            return;
          }
          let r = n < ue;
          r !== R.current && Pe(r);
        },
        children: [
          s.map((t, n) => {
            let r = n === s.length - 1,
              i = (0, G.jsx)(u, {
                runs: y(t.word, F, { head: $ + n > 0 && !!t.seat, tail: r }),
                label: t.word,
                drop: r,
              }),
              a =
                t.meaning &&
                (0, G.jsx)(`span`, { className: `noi-tu-line-meaning`, children: t.meaning });
            if (!t.seat)
              return (0, G.jsxs)(
                W.Fragment,
                {
                  children: [
                    t.outSeat &&
                      De(
                        `out:${$ + n}`,
                        t.outSeat,
                        t.outReason,
                        $ + n,
                        n > 0 ? d(s[n - 1].word, F) : ``,
                        !1,
                        t.outLivesLeft,
                      ),
                    (0, G.jsxs)(`li`, {
                      className: `noi-tu-line`,
                      "data-system": !0,
                      "data-latest": r || void 0,
                      style: r ? ae : void 0,
                      children: [
                        (0, G.jsx)(`span`, {
                          className: `noi-tu-line-avatar noi-tu-line-avatar--system`,
                          "aria-hidden": `true`,
                          children: `★`,
                        }),
                        (0, G.jsxs)(`div`, {
                          className: `noi-tu-line-body`,
                          children: [
                            (0, G.jsx)(`span`, {
                              className: `noi-tu-line-name`,
                              children: $ + n > 0 ? `Từ mới` : `Từ mở đầu`,
                            }),
                            i,
                            a,
                          ],
                        }),
                      ],
                    }),
                  ],
                },
                $ + n,
              );
            let o = z(t.seat);
            return (0, G.jsxs)(
              `li`,
              {
                className: `noi-tu-line`,
                style: { ...ie(t.seat), ...(r ? ae : {}) },
                "data-mine": t.seat === p || void 0,
                "data-latest": r || void 0,
                children: [
                  (0, G.jsx)(P, {
                    className: `noi-tu-line-avatar`,
                    seed: o?.avatar ?? ``,
                    fallback: (o?.name ?? `?`).charAt(0).toUpperCase(),
                  }),
                  (0, G.jsxs)(`div`, {
                    className: `noi-tu-line-body`,
                    children: [
                      (0, G.jsxs)(`span`, {
                        className: `noi-tu-line-name`,
                        children: [
                          c(e, t.seat),
                          t.byVote &&
                            (0, G.jsx)(`span`, {
                              className: `noi-tu-line-badge`,
                              children: `qua bỏ phiếu`,
                            }),
                        ],
                      }),
                      i,
                      a,
                    ],
                  }),
                ],
              },
              $ + n,
            );
          }),
          B &&
            (0, G.jsxs)(
              `li`,
              {
                className: `noi-tu-line`,
                "data-pending": v,
                "data-mine": B === p || void 0,
                "data-refused": X ? X.key : void 0,
                style: { ...ie(B), ...oe },
                children: [
                  (0, G.jsx)(P, {
                    className: `noi-tu-line-avatar`,
                    seed: z(B)?.avatar ?? ``,
                    fallback: (z(B)?.name ?? `?`).charAt(0).toUpperCase(),
                  }),
                  (0, G.jsxs)(`div`, {
                    className: `noi-tu-line-body`,
                    children: [
                      (0, G.jsxs)(`span`, {
                        className: `noi-tu-line-name`,
                        children: [
                          c(e, B),
                          w !== null &&
                            qe > 0 &&
                            (0, G.jsxs)(`span`, {
                              className: `noi-tu-line-clock`,
                              "data-urgent": w <= 5 || void 0,
                              "aria-hidden": `true`,
                              children: [(0, G.jsx)(`img`, { src: r, alt: `` }), Math.max(0, w)],
                            }),
                        ],
                      }),
                      (0, G.jsxs)(`span`, {
                        className: `noi-tu-line-word`,
                        children: [
                          (0, G.jsx)(u, {
                            runs: he(V, b, F),
                            label: V || b,
                            caret: v === `typing`,
                          }),
                          X?.text &&
                            (0, G.jsx)(
                              u,
                              { runs: he(X.text, b, F), label: X.text, refused: !0 },
                              X.key,
                            ),
                          X?.tip &&
                            (0, G.jsx)(
                              `span`,
                              { className: `noi-tu-line-tip`, role: `status`, children: X.tip },
                              `tip:${X.key}`,
                            ),
                        ],
                      }),
                      v === `voting` &&
                        (0, G.jsxs)(`span`, {
                          className: `noi-tu-line-tally`,
                          "aria-label": `Phiếu`,
                          children: [
                            (0, G.jsxs)(`span`, {
                              "data-vote": `yes`,
                              children: [`✓ `, Je.filter(Boolean).length],
                            }),
                            (0, G.jsxs)(`span`, {
                              "data-vote": `no`,
                              children: [`✗ `, Je.filter((e) => !e).length],
                            }),
                          ],
                        }),
                      w !== null &&
                        qe > 0 &&
                        (0, G.jsx)(`span`, {
                          className: `noi-tu-line-timer`,
                          "data-urgent": w <= 5 || void 0,
                          "aria-hidden": `true`,
                          children: (0, G.jsx)(
                            `span`,
                            {
                              style: { width: `${Math.min(1, Math.max(0, (w - 1) / qe)) * 100}%` },
                            },
                            `${v}:${l}:${B}`,
                          ),
                        }),
                    ],
                  }),
                ],
              },
              `turn:${l}:${B}`,
            ),
          v === `out` &&
            K &&
            (ne || I) &&
            De(`out:${l}`, K, e.outReason || se(K), l, b, !0, e.outLivesLeft),
          !ne && I && s.length > 0 && Ke(I),
        ],
      }),
      je !== null &&
        (0, G.jsxs)(`button`, {
          type: `button`,
          className: `noi-tu-jump`,
          style: { bottom: `calc(${de(t?.bottom)} + 10px)` },
          onClick: Ge,
          children: [
            (0, G.jsx)(`img`, {
              src: `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAGCAYAAAD68A/GAAAAK0lEQVR42mN8+fzRfwYiABMDkYARxsBlsrikHCNJJmKAl88f/cdmOtEmAgCs/g8czjogRgAAAABJRU5ErkJggg==`,
              alt: ``,
              width: 10,
              height: 6,
            }),
            Ye > 0 ? `${Ye > 99 ? `99+` : Ye} từ mới` : `Xuống cuối`,
          ],
        }),
    ],
  });
}
function ve({ session: e, bubbles: t }) {
  let n = se(e.players, e.matchStatus),
    r = e.phase === `voting`,
    i = b();
  return (0, G.jsx)(`ol`, {
    className: `noi-tu-seats`,
    "aria-label": `Thứ tự lượt`,
    children: p(e).map((a) => {
      let o = e.state?.players?.[a.sessionId],
        s = o?.alive ?? !0,
        c = e.matchStatus === `playing` && !!a.seat && a.seat === e.state?.currentPlayer,
        u = a.seat ? e.votes[a.seat] : void 0,
        d = o?.lives ?? 0,
        f = s && !a.left && e.settings.lives > 1 && d > 0 && e.matchStatus === `playing`;
      return (0, G.jsxs)(
        `li`,
        {
          className: `noi-tu-seat`,
          "data-out": !s || void 0,
          "data-vote": u === void 0 ? void 0 : u ? `yes` : `no`,
          children: [
            (0, G.jsx)(oe, {
              player: a,
              isYou: a.sessionId === e.sessionId,
              active: c,
              color: _(e.turnOrder, a.seat ?? ``),
              detail: f
                ? (0, G.jsxs)(G.Fragment, {
                    children: [
                      l(o),
                      (0, G.jsx)(`span`, {
                        className: `noi-tu-seat-lives`,
                        "aria-label": `còn ${d} mạng`,
                        children: Array.from({ length: e.settings.lives }, (e, t) =>
                          (0, G.jsx)(`img`, { src: A, alt: ``, "data-lost": t >= d || void 0 }, t),
                        ),
                      }),
                    ],
                  })
                : l(o),
              clock: null,
              timer: null,
              bubble: t?.[a.sessionId] ?? null,
              awaySeconds: a.left ? null : (n[a.sessionId] ?? null),
              onOpen: i(a),
            }),
            r &&
              u !== void 0 &&
              (0, G.jsx)(`span`, {
                className: `noi-tu-seat-vote`,
                "aria-label": u ? `Chấp nhận` : `Bác`,
                children: u ? `✓` : `✗`,
              }),
          ],
        },
        a.sessionId,
      );
    }),
  });
}
var K = { fill: !0 },
  q = { landing: null, celebrate: !1, insets: { top: 0, bottom: 0 }, dimmed: !1 },
  ye = 12,
  J = 900,
  be = 850,
  Y = 16765286,
  xe = 14,
  Se = 700,
  Ce = [14701921, 9380912, 15985106],
  we = class extends R.Scene {
    view = q;
    isReady = !1;
    dim;
    shownLanding = ``;
    celebrated = !1;
    constructor() {
      super(`NoiTuScene`);
    }
    create() {
      ((this.dim = this.add.rectangle(0, 0, 1, 1, 659736, 1).setOrigin(0).setDepth(20).setAlpha(0)),
        (this.isReady = !0),
        this.scale.on(`resize`, () => this.fitDim()),
        (this.shownLanding = this.view.landing?.key ?? ``),
        (this.celebrated = this.view.celebrate),
        this.fitDim());
    }
    setView(e) {
      ((this.view = e),
        this.isReady &&
          (this.tweens.add({ targets: this.dim, alpha: e.dimmed ? 0.55 : 0, duration: 250 }),
          this.playMoments()));
    }
    fitDim() {
      this.dim.setSize(this.scale.width, this.scale.height);
    }
    get middle() {
      let { width: e, height: t } = this.scale,
        { top: n, bottom: r } = this.view.insets;
      return { x: e / 2, y: n + Math.max(0, t - n - r) * 0.45 };
    }
    playMoments() {
      let { landing: e, celebrate: t } = this.view,
        { width: n, height: r } = this.scale,
        i = { width: n, height: r, unit: Math.max(0.6, Math.min(n, r) / 480) },
        { x: a, y: o } = this.middle;
      (e &&
        e.key !== this.shownLanding &&
        ((this.shownLanding = e.key),
        M() ||
          (e.shards
            ? this.time.delayedCall(e.delayMs ?? 0, () => this.breakShards(e))
            : this.time.delayedCall(m.wordImpactMs + (e.delayMs ?? 0), () => this.throwStars(e)))),
        t &&
          !this.celebrated &&
          (B(this, i), U(this, i, `burst`, a, o, `Chiến thắng!`, { size: 36, color: `#ffd166` })),
        (this.celebrated = t));
    }
    throwStars({ x: e, y: t, width: n, color: r }) {
      let i = R.Display.Color.HexStringToColor(r).color,
        a = Array.from({ length: ye }, (r, a) => {
          let o = (a + 0.5) / ye - 0.5,
            s = R.Math.Between(8, 12),
            c = this.add
              .star(e + o * n, t, 5, s * 0.45, s, a % 3 == 0 ? i : Y)
              .setStrokeStyle(2, 1842982)
              .setDepth(6);
          return {
            star: c,
            x: c.x,
            vx: o * 2 * R.Math.Between(90, 200) + R.Math.Between(-30, 30),
            vy: -R.Math.Between(260, 400),
            spin: R.Math.Between(-720, 720),
          };
        }),
        o = be,
        s = { t: 0 };
      this.tweens.add({
        targets: s,
        t: 1,
        duration: o,
        onUpdate: () => {
          let e = (s.t * o) / 1e3;
          for (let n of a)
            n.star
              .setPosition(n.x + n.vx * e, t + n.vy * e + 0.5 * J * e * e)
              .setAngle(n.spin * e)
              .setAlpha(s.t < 0.4 ? 1 : (1 - s.t) / 0.6);
        },
        onComplete: () => a.forEach((e) => e.star.destroy()),
      });
    }
    breakShards({ x: e, y: t, width: n }) {
      let r = Array.from({ length: xe }, (r, i) => {
          let a = (i + 0.5) / xe - 0.5,
            o = R.Math.Between(3, 6),
            s = this.add
              .rectangle(e + a * n, t + R.Math.Between(4, 16), o, o, Ce[i % Ce.length])
              .setDepth(6);
          return {
            shard: s,
            x: s.x,
            y: s.y,
            vx: a * R.Math.Between(80, 160) + R.Math.Between(-40, 40),
            vy: -R.Math.Between(80, 200),
            spin: R.Math.Between(-540, 540),
          };
        }),
        i = { t: 0 };
      this.tweens.add({
        targets: i,
        t: 1,
        duration: Se,
        onUpdate: () => {
          let e = (i.t * Se) / 1e3;
          for (let t of r)
            t.shard
              .setPosition(t.x + t.vx * e, t.y + t.vy * e + 0.5 * J * 1.4 * e * e)
              .setAngle(t.spin * e)
              .setAlpha(i.t < 0.5 ? 1 : (1 - i.t) / 0.5);
        },
        onComplete: () => r.forEach((e) => e.shard.destroy()),
      });
    }
  },
  Te = I([
    { freq: 1047, at: 0.05, length: 0.06, wave: `square`, level: 0.09 },
    { freq: 1319, at: 0.1, length: 0.06, wave: `square`, level: 0.09 },
    { freq: 1568, at: 0.15, length: 0.06, wave: `square`, level: 0.08 },
    { freq: 2093, at: 0.2, length: 0.16, wave: `triangle`, level: 0.12 },
  ]),
  X = {
    stomp: (e, t, { start: n, pitch: r }) => {
      let i = e.createOscillator();
      ((i.type = `sine`),
        i.frequency.setValueAtTime(210 * r, n),
        i.frequency.exponentialRampToValueAtTime(48 * r, n + 0.2));
      let a = e.createGain();
      (a.gain.setValueAtTime(0, n),
        a.gain.linearRampToValueAtTime(0.95, n + 0.004),
        a.gain.exponentialRampToValueAtTime(1e-4, n + 0.26),
        i.connect(a).connect(t),
        i.start(n),
        i.stop(n + 0.3));
      let o = e.createBufferSource();
      o.buffer = F(e);
      let s = e.createBiquadFilter();
      ((s.type = `lowpass`),
        s.frequency.setValueAtTime(3200 * r, n),
        s.frequency.exponentialRampToValueAtTime(400 * r, n + 0.08));
      let c = e.createGain();
      (c.gain.setValueAtTime(0.7, n),
        c.gain.exponentialRampToValueAtTime(1e-4, n + 0.09),
        o.connect(s).connect(c).connect(t),
        o.start(n),
        o.stop(n + 0.1),
        Te(e, t, { start: n, pitch: r }));
    },
    key: I([{ freq: 1800, slideTo: 1500, at: 0, length: 0.018, wave: `triangle`, level: 0.12 }]),
    voteOpen: I([
      { freq: 330, slideTo: 620, at: 0, length: 0.09, wave: `sine`, level: 0.55 },
      { freq: 440, slideTo: 830, at: 0.09, length: 0.09, wave: `sine`, level: 0.55 },
      { freq: 660, slideTo: 1240, at: 0.18, length: 0.16, wave: `sine`, level: 0.6 },
      { freq: 1320, at: 0.2, length: 0.12, wave: `triangle`, level: 0.08 },
    ]),
    voteYes: I([
      { freq: 420, slideTo: 1050, at: 0, length: 0.1, wave: `sine`, level: 0.5 },
      { freq: 1050, at: 0.08, length: 0.26, wave: `sine`, level: 0.3 },
      { freq: 2100, at: 0.08, length: 0.12, wave: `sine`, level: 0.07 },
    ]),
    voteNo: I([
      { freq: 760, slideTo: 260, at: 0, length: 0.13, wave: `sine`, level: 0.6 },
      { freq: 1500, slideTo: 520, at: 0, length: 0.05, wave: `triangle`, level: 0.1 },
    ]),
    accepted: I([
      { freq: 660, at: 0, length: 0.08, wave: `square`, level: 0.16 },
      { freq: 830, at: 0.08, length: 0.16, wave: `square`, level: 0.16 },
    ]),
    refused: I([
      { freq: 180, at: 0, length: 0.08, wave: `square`, level: 0.16 },
      { freq: 150, at: 0.1, length: 0.12, wave: `square`, level: 0.16 },
    ]),
    out: I([
      { freq: 620, slideTo: 140, at: 0, length: 0.32, wave: `square`, level: 0.18 },
      { freq: 110, slideTo: 55, at: 0.3, length: 0.25, wave: `sine`, level: 0.55 },
    ]),
    turn: V,
    win: j.win,
    lose: j.lose,
  },
  Ee = { stomp: `place`, accepted: `place`, refused: `invalid`, win: `win`, lose: `loss` };
function De(e) {
  let t = ne(X, Ee),
    n = e.state !== void 0,
    r = e.state?.game ?? 0,
    {
      wordSeq: i,
      verdictSeq: a,
      verdictAccepted: o,
      outSeq: s,
      outSeat: c,
      phase: l,
      mySeat: u,
      roomId: d,
    } = e,
    f = e.matchStatus ?? ``,
    p = e.state?.winner ?? ``,
    h = Object.values(e.votes),
    g = h.filter(Boolean).length,
    _ = h.length - g,
    v = (0, W.useRef)(null);
  (0, W.useEffect)(() => {
    if (!n) {
      v.current = null;
      return;
    }
    let e = `${d}:${r}`,
      h = v.current;
    ((v.current = {
      key: e,
      wordSeq: i,
      verdictSeq: a,
      outSeq: s,
      phase: l,
      yes: g,
      no: _,
      status: f,
    }),
      h &&
        h.key === e &&
        (i !== h.wordSeq &&
          t(`stomp`, { volume: 0.75, pitchJitter: 0.04, delay: m.wordImpactMs / 1e3 }),
        l === `voting` && h.phase !== `voting` && t(`voteOpen`, { volume: 0.6 }),
        g > h.yes && t(`voteYes`, { volume: 0.5 }),
        _ > h.no && t(`voteNo`, { volume: 0.5 }),
        a !== h.verdictSeq && t(o ? `accepted` : `refused`, { volume: 0.5 }),
        s !== h.outSeq &&
          (t(`out`, { volume: 0.55, delay: m.outStampMs / 1e3 }), c === u && N(300)),
        h.status === `playing` &&
          f === `won` &&
          t(!u || p === u ? `win` : `lose`, { volume: 0.5, delay: 0.8 })));
  }, [r, u, _, c, s, l, t, d, f, n, o, a, p, i, g]);
  let y = e.isMyTurn,
    b = (0, W.useRef)(y);
  ((0, W.useEffect)(() => {
    let e = b.current;
    ((b.current = y),
      y && !e && t(`turn`, { volume: 0.6, category: `game`, delay: m.nextTurnMs / 1e3 }));
  }, [y, t]),
    H(n && (e.isMyTurn || e.canVote) ? e.secondsLeft : null, 5, 5));
  let x = e.feedback;
  (0, W.useEffect)(() => {
    x && t(`refused`, { volume: 0.4 });
  }, [x, t]);
  let S = e.attemptSeq,
    ee = (0, W.useRef)(S),
    C = e.state?.currentPlayer === u;
  return (
    (0, W.useEffect)(() => {
      ee.current !== S && ((ee.current = S), C || t(`refused`, { volume: 0.25 }));
    }, [S, C, t]),
    { key: (0, W.useCallback)(() => t(`key`, { volume: 0.5, pitchJitter: 0.1 }), [t]) }
  );
}
var Oe = {
    MATCH_NOT_PLAYING: `Chưa phải lúc này.`,
    NOT_YOUR_TURN: `Chưa tới lượt bạn.`,
    BUSY: `Đang chờ mọi người bỏ phiếu.`,
    MALFORMED: `Từ chưa đúng dạng.`,
    BANNED_WORD: `Từ này không được dùng trong Nối Từ.`,
    WRONG_LINK: `Từ phải bắt đầu bằng phần nối.`,
    ALREADY_USED: `Từ này đã có người dùng.`,
    DEAD_END: `Từ cụt: không còn từ nào nối tiếp được.`,
    VOTE_USED: `Không có trong từ điển, và bạn đã dùng hết 2 lượt xin bỏ phiếu của lượt này.`,
    VOTED_DOWN: `Từ này đã bị bác.`,
    CANNOT_VOTE: `Bạn không bỏ phiếu cho từ này.`,
    NOT_ROOM_OWNER: `Chỉ chủ phòng được đổi luật.`,
    MATCH_IN_PROGRESS: `Chỉ đổi luật giữa các ván.`,
    SEATS_TAKEN: `Phòng đang có nhiều người hơn số ghế này.`,
  },
  Z = 150;
function Q() {
  let n = E({ gameId: `noi-tu`, rejectionText: Oe }),
    { state: r, send: i } = n,
    a = n.localPlayer?.seat ?? null,
    o = n.matchStatus === `playing`,
    s = n.connectionStatus === `connected`,
    c = r?.phase ?? `typing`,
    l = r?.currentPlayer ?? ``,
    u = n.localPlayer ? r?.players?.[n.localPlayer.sessionId] : void 0,
    d = u?.alive ?? !0,
    f = u?.votesLeft ?? 0,
    p = o && s && c === `typing` && a !== null && a === l,
    m = r?.voteSeat ?? ``,
    h = r?.votes,
    _ = a ? h?.[a] : void 0,
    v = o && s && c === `voting` && d && a !== null && a !== m && _ === void 0,
    y = n.seatCount,
    b = (0, W.useMemo)(
      () => ({
        language: r?.language ?? t.language,
        enLinkLetters: r?.enLinkLetters === 2 ? 2 : 1,
        turnSeconds: r?.turnSeconds ?? t.turnSeconds,
        speedUp: r?.speedUp ?? t.speedUp,
        lives: e.find((e) => e === r?.lives) ?? t.lives,
        seats: S({ gameId: `noi-tu`, seatCount: y }),
        blockDeadEnds: r?.blockDeadEnds ?? t.blockDeadEnds,
      }),
      [y, r?.blockDeadEnds, r?.enLinkLetters, r?.language, r?.lives, r?.speedUp, r?.turnSeconds],
    ),
    x = r?.chain,
    ee = (0, W.useMemo)(
      () =>
        Array.from(x ?? [], (e) => ({
          word: e.word,
          seat: e.seat,
          byVote: e.byVote,
          outSeat: e.outSeat,
          outReason: e.outReason,
          outLivesLeft: e.outLivesLeft,
          meaning: e.meaning ?? ``,
        })),
      [x],
    ),
    C = r?.turnOrder,
    w = (0, W.useMemo)(() => Array.from(C ?? []), [C]),
    T = (0, W.useCallback)((e) => i({ type: `SUBMIT_WORD`, word: e.slice(0, 32) }), [i]),
    D = (0, W.useCallback)(() => i({ type: `GIVE_UP` }), [i]),
    O = (0, W.useCallback)((e) => i({ type: `VOTE`, accept: e }), [i]),
    k = (0, W.useRef)(null),
    A = (0, W.useRef)(null),
    te = (0, W.useRef)(0),
    j = (0, W.useCallback)(
      (e) => {
        if (((A.current = e.slice(0, 32)), k.current)) return;
        let t = () => {
            ((k.current = null),
              A.current !== null &&
                (i({ type: `TYPING`, text: A.current }),
                (A.current = null),
                (te.current = Date.now())));
          },
          n = Math.max(0, Z - (Date.now() - te.current));
        k.current = setTimeout(t, n);
      },
      [i],
    );
  (0, W.useEffect)(
    () => () => {
      k.current && clearTimeout(k.current);
    },
    [],
  );
  let M = r?.link ?? ``,
    N = `${r?.wordSeq ?? 0}:${l}:${r?.outSeq ?? 0}:${r?.verdictSeq ?? 0}`,
    [P, F] = (0, W.useState)({ key: N, text: `` });
  P.key !== N && F({ key: N, text: `` });
  let ne = P.key === N ? P.text : ``,
    re = (0, W.useCallback)(
      (e) => {
        (F({ key: N, text: e }), j(g(M, e, b.language) || M));
      },
      [N, M, j, b.language],
    ),
    I = r?.secondsLeft ?? -1;
  return {
    ...n,
    mySeat: a,
    phase: c,
    alive: d,
    isMyTurn: p,
    canVote: v,
    myVote: _,
    myVotesLeft: f,
    settings: b,
    chain: ee,
    turnOrder: w,
    submitWord: T,
    giveUp: D,
    vote: O,
    typed: ne,
    type: re,
    boxKey: N,
    link: M,
    draft: r?.draft ?? ``,
    voteWord: r?.voteWord ?? ``,
    voteSeat: m,
    votes: h ?? {},
    wordSeq: r?.wordSeq ?? 0,
    outSeq: r?.outSeq ?? 0,
    outSeat: r?.outSeat ?? ``,
    outLivesLeft: r?.outLivesLeft ?? 0,
    outReason: r?.outReason ?? ``,
    turnLimit: r?.turnLimit || b.turnSeconds,
    verdictSeq: r?.verdictSeq ?? 0,
    verdictAccepted: r?.verdictAccepted ?? !1,
    usedCount: r?.usedCount ?? 0,
    attemptSeq: r?.attemptSeq ?? 0,
    attemptWord: r?.attemptWord ?? ``,
    attemptReason: r?.attemptReason ?? ``,
    secondsLeft: I >= 0 ? I : null,
  };
}
var ke = 3400,
  Ae = {};
function je({ player: e, onHome: t }) {
  let n = Q(),
    r = De(n),
    a = (0, W.useCallback)(() => new we(), []),
    { insets: o, topRef: s, bottomRef: c } = ie(),
    l = n.matchStatus === `won` || n.matchStatus === `draw`,
    {
      showResult: u,
      showLobby: d,
      peeking: p,
      covered: m,
      dismissResult: h,
      peek: g,
      showResultAgain: _,
    } = ae(n, { delayMs: l ? ke : 0 }),
    y = (0, W.useMemo)(() => ce(n), [n]),
    b = x(n.chat.messages),
    S = n.matchStatus === `playing` || (l && !d),
    [w, E] = (0, W.useState)(null),
    { mySeat: O } = n,
    k = n.state?.winner,
    A = (0, W.useMemo)(
      () => ({ landing: w, celebrate: l && !!O && k === O, insets: o, dimmed: m }),
      [m, l, o, w, O, k],
    );
  return (0, G.jsx)(C, {
    session: n,
    player: e,
    onHome: t,
    rosterInCanvas: !0,
    dockRoomButtons: !0,
    playStatus: n.isMyTurn
      ? `Đến lượt bạn`
      : n.canVote
        ? `Bỏ phiếu cho một từ`
        : n.isSpectator
          ? `Đang xem Nối Từ`
          : `Đang chơi Nối Từ`,
    settings: (0, G.jsx)(i, { session: n }),
    guide: (0, G.jsx)(v, { settings: n.settings }),
    canvas: (0, G.jsxs)(`div`, {
      className: `noi-tu-theme noi-tu-stage`,
      children: [
        S && (0, G.jsx)(_e, { session: ce(n), style: { top: o.top, bottom: o.bottom }, onLand: E }),
        (0, G.jsx)(`div`, {
          className: `noi-tu-fx`,
          children: (0, G.jsx)(z, {
            createScene: a,
            handlers: Ae,
            view: A,
            size: K,
            className: `noi-tu-board`,
            label: `Bàn Nối Từ`,
          }),
        }),
        (0, G.jsxs)(`div`, {
          className: `noi-tu-overlays`,
          children: [
            S &&
              !m &&
              (0, G.jsx)(`div`, {
                className: `noi-tu-top`,
                ref: s,
                children: (0, G.jsx)(ve, { session: y, bubbles: b }),
              }),
            u && (0, G.jsx)(ee, { result: f(ce(n)), onNext: h, onViewBoard: g }),
            d && (0, G.jsx)(L, { session: n, bubbles: b }),
            (0, G.jsx)(D, {
              dockRef: c,
              className: `noi-tu-bottom`,
              children: n.isSpectator
                ? (0, G.jsx)(T, { session: n, onShowResult: p ? _ : null })
                : (0, G.jsx)(le, { session: n, onKey: r.key, onShowResult: p ? _ : null }),
            }),
          ],
        }),
      ],
    }),
  });
}
export { je as default };
