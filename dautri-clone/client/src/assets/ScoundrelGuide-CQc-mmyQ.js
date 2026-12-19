import { wa as e } from "./dist-BHXiPZMe.js";
import { t } from "./jsx-runtime-NZYk81nU.js";
import { a as n, i as r, n as i, r as a, t as o } from "./hp-heart-B95526_P.js";
import { t as s } from "./native-D6ze-CHf.js";
var c = Object.assign({
    "../../assets/scoundrel/cards/C10.png": `/assets/C10-BhRrYVUZ.webp`,
    "../../assets/scoundrel/cards/C2.png": `/assets/C2-X4S3NWH8.webp`,
    "../../assets/scoundrel/cards/C3.png": `/assets/C3-CCHHpiNk.webp`,
    "../../assets/scoundrel/cards/C4.png": `/assets/C4-CqEWtYF8.webp`,
    "../../assets/scoundrel/cards/C5.png": `/assets/C5-BRAbOXH8.webp`,
    "../../assets/scoundrel/cards/C6.png": `/assets/C6-DqRi2SwJ.webp`,
    "../../assets/scoundrel/cards/C7.png": `/assets/C7-B_SeoiaT.webp`,
    "../../assets/scoundrel/cards/C8.png": `/assets/C8-cUDeJNcJ.webp`,
    "../../assets/scoundrel/cards/C9.png": `/assets/C9-BHXi2RbS.webp`,
    "../../assets/scoundrel/cards/CA.png": `/assets/CA-isqWEPPZ.webp`,
    "../../assets/scoundrel/cards/CJ.png": `/assets/CJ-DQEdiSNA.webp`,
    "../../assets/scoundrel/cards/CK.png": `/assets/CK-l9rZIcyM.webp`,
    "../../assets/scoundrel/cards/CQ.png": `/assets/CQ-GLqgchSH.webp`,
    "../../assets/scoundrel/cards/D10.png": `/assets/D10-xssTeaxb.webp`,
    "../../assets/scoundrel/cards/D2.png": `/assets/D2-DtoO6wG8.webp`,
    "../../assets/scoundrel/cards/D3.png": `/assets/D3-Cl6FTmBB.webp`,
    "../../assets/scoundrel/cards/D4.png": `/assets/D4-Cl-p9J7m.webp`,
    "../../assets/scoundrel/cards/D5.png": `/assets/D5-CX9SYdU3.webp`,
    "../../assets/scoundrel/cards/D6.png": `/assets/D6-v0GZ0tHC.webp`,
    "../../assets/scoundrel/cards/D7.png": n,
    "../../assets/scoundrel/cards/D8.png": `/assets/D8-DhiJdScQ.webp`,
    "../../assets/scoundrel/cards/D9.png": `/assets/D9-Cx9N7AXm.webp`,
    "../../assets/scoundrel/cards/H10.png": `/assets/H10-DdJxWppQ.webp`,
    "../../assets/scoundrel/cards/H2.png": `/assets/H2-BzocRiDl.webp`,
    "../../assets/scoundrel/cards/H3.png": `/assets/H3-Ba_tMCtc.webp`,
    "../../assets/scoundrel/cards/H4.png": `/assets/H4-BzHyimRq.webp`,
    "../../assets/scoundrel/cards/H5.png": `/assets/H5-B4o83V6Q.webp`,
    "../../assets/scoundrel/cards/H6.png": `/assets/H6-BSsTFdan.webp`,
    "../../assets/scoundrel/cards/H7.png": `/assets/H7-qeDlkKnz.webp`,
    "../../assets/scoundrel/cards/H8.png": `/assets/H8-C6kAHxyj.webp`,
    "../../assets/scoundrel/cards/H9.png": r,
    "../../assets/scoundrel/cards/S10.png": `/assets/S10-CNrH1LLT.webp`,
    "../../assets/scoundrel/cards/S2.png": `/assets/S2-CZ50L_1-.webp`,
    "../../assets/scoundrel/cards/S3.png": `/assets/S3-Bjt0ngz1.webp`,
    "../../assets/scoundrel/cards/S4.png": `/assets/S4-3LGIr6PJ.webp`,
    "../../assets/scoundrel/cards/S5.png": `/assets/S5-m4wNIhuW.webp`,
    "../../assets/scoundrel/cards/S6.png": `/assets/S6-DK7hAZsa.webp`,
    "../../assets/scoundrel/cards/S7.png": `/assets/S7-CebPv_WQ.webp`,
    "../../assets/scoundrel/cards/S8.png": `/assets/S8-CEeXYtJj.webp`,
    "../../assets/scoundrel/cards/S9.png": `/assets/S9-BXPGrcaY.webp`,
    "../../assets/scoundrel/cards/SA.png": `/assets/SA-BaiHZTfA.webp`,
    "../../assets/scoundrel/cards/SJ.png": `/assets/SJ-YI0VpqUY.webp`,
    "../../assets/scoundrel/cards/SK.png": `/assets/SK-GIyzgUPV.webp`,
    "../../assets/scoundrel/cards/SQ.png": a,
    "../../assets/scoundrel/cards/back.png": `/assets/back-fdlAS-WG.webp`,
  }),
  l = {};
for (let [e, t] of Object.entries(c)) {
  let n = /([^/]+)\.png$/.exec(e)?.[1];
  n && (l[n] = t);
}
var { back: u, ...d } = l,
  f = { label: `Hầm ngục`, pixelArt: !0, cards: d, back: u },
  p = `/assets/weapon-DThP9hqY.webp`,
  m = { monster: 11745866, weapon: 5214169, potion: 4637818 },
  h = { monster: `#ff6b7d`, weapon: `#8cc4ff`, potion: `#7ff0a8` },
  g = {
    high: 6280077,
    mid: 15909198,
    low: 16734798,
    ghost: 16773590,
    track: 1448740,
    edge: 329483,
  },
  _ = [
    [0.12, 0.36, 0.38],
    [0.04, 0.07, 0.09],
    [0.11, 0.17, 0.22],
  ],
  v = [
    [0.55, 0.1, 0.14],
    [0.07, 0.02, 0.03],
    [0.2, 0.06, 0.08],
  ];
function y(e, t) {
  let n = Math.max(90, Math.round(t / 5));
  return { columns: Math.max(1, Math.round((n * e) / Math.max(1, t))), rows: n };
}
var b = `
precision mediump float;
uniform float uTime;
uniform vec2 uResolution;
uniform float uDanger;
uniform vec3 uCalmA;
uniform vec3 uCalmB;
uniform vec3 uCalmC;
uniform vec3 uDangerA;
uniform vec3 uDangerB;
uniform vec3 uDangerC;
varying vec2 outTexCoord;

void main() {
  vec2 aspect = vec2(uResolution.x / uResolution.y, 1.0);
  vec2 uv = (outTexCoord - 0.5) * aspect;
  float len = length(uv);
  float spin = uTime * (0.035 + uDanger * 0.05);
  float angle = atan(uv.y, uv.x) + spin - 2.6 * len;
  uv = vec2(cos(angle), sin(angle)) * len * 7.0;
  vec2 warp = vec2(uv.x + uv.y);
  float speed = uTime * (0.45 + uDanger * 0.6);
  for (int i = 0; i < 5; i++) {
    warp += sin(max(uv.x, uv.y)) + uv;
    uv += 0.5 * vec2(cos(5.11 + 0.35 * warp.y + speed * 0.13), sin(warp.x - 0.11 * speed));
    uv -= cos(uv.x + uv.y) - sin(uv.x * 0.71 - uv.y);
  }
  float paint = clamp(length(uv) * 0.05, 0.0, 2.0);
  float c1 = max(0.0, 1.0 - 2.0 * abs(1.0 - paint));
  float c2 = max(0.0, 1.0 - 2.0 * abs(paint));
  float c3 = 1.0 - min(1.0, c1 + c2);
  vec3 a = mix(uCalmA, uDangerA, uDanger);
  vec3 b = mix(uCalmB, uDangerB, uDanger);
  vec3 c = mix(uCalmC, uDangerC, uDanger);
  vec3 color = a * c1 + b * c2 + c * c3;
  color *= 1.0 - 0.6 * smoothstep(0.3, 0.95, length((outTexCoord - 0.5) * aspect));
  gl_FragColor = vec4(color, 1.0);
}
`,
  x = t(),
  S = { S: `bích`, C: `chuồn`, D: `rô`, H: `cơ` },
  C = (t) => `${e(t)} ${S[t[0]]}`;
function w({ deck: e, code: t, small: n, mark: r, badge: i }) {
  return (0, x.jsxs)(`span`, {
    className: `scoundrel-guide-card`,
    "data-mark": r,
    "data-small": n || void 0,
    children: [
      (0, x.jsx)(`span`, {
        className: `scoundrel-guide-card-crop`,
        children: (0, x.jsx)(`img`, {
          src: t === `back` ? e.back : e.cards[t],
          alt: t === `back` ? `Lá úp` : C(t),
          className: e.pixelArt ? `is-pixel` : void 0,
        }),
      }),
      i && (0, x.jsx)(`span`, { className: `scoundrel-guide-badge`, children: i }),
      r === `ok` &&
        (0, x.jsx)(`span`, {
          className: `scoundrel-guide-mark`,
          "aria-label": `được`,
          children: `✓`,
        }),
      r === `no` &&
        (0, x.jsx)(`span`, {
          className: `scoundrel-guide-mark`,
          "aria-label": `không được`,
          children: `✗`,
        }),
    ],
  });
}
function T({ amount: e, tone: t, note: n }) {
  return (0, x.jsxs)(`span`, {
    className: `scoundrel-guide-hp`,
    "data-tone": t,
    children: [
      (0, x.jsx)(`img`, { src: o, alt: `Máu`, className: `is-pixel` }),
      (0, x.jsx)(`b`, { children: e }),
      n && (0, x.jsx)(`small`, { children: n }),
    ],
  });
}
function E({ icon: e, label: t, small: n }) {
  return (0, x.jsxs)(`span`, {
    className: `scoundrel-guide-slot`,
    "data-small": n || void 0,
    children: [
      (0, x.jsx)(`img`, { src: e, alt: ``, className: `is-pixel` }),
      (0, x.jsx)(`small`, { children: t }),
    ],
  });
}
var D = ({ children: e }) =>
  (0, x.jsx)(`span`, { className: `scoundrel-guide-op`, "aria-hidden": `true`, children: e });
function O({ children: e, caption: t }) {
  return (0, x.jsxs)(`div`, {
    className: `scoundrel-guide-panel scoundrel-guide-eq`,
    children: [
      (0, x.jsx)(`div`, { className: `scoundrel-guide-eq-row`, children: e }),
      (0, x.jsx)(`p`, { children: t }),
    ],
  });
}
function k({ title: e, children: t }) {
  return (0, x.jsxs)(`section`, {
    className: `scoundrel-guide-section`,
    children: [(0, x.jsx)(`h3`, { children: e }), t],
  });
}
var A = [
  {
    role: `monster`,
    cards: [`SK`, `C5`],
    title: `Quái ♠ ♣`,
    text: (0, x.jsxs)(x.Fragment, {
      children: [`Máu quái = số trên lá.`, (0, x.jsx)(`br`, {}), `J=11, Q=12, K=13, A=14`],
    }),
  },
  {
    role: `weapon`,
    cards: [`D7`],
    title: `Vũ khí ♦`,
    text: (0, x.jsx)(x.Fragment, { children: `Giảm từ 2-10 máu quái` }),
  },
  {
    role: `potion`,
    cards: [`H6`],
    title: `Bình máu ♥`,
    text: (0, x.jsx)(x.Fragment, { children: `Hồi 2-10 máu người chơi` }),
  },
];
function j({ deck: e }) {
  let t = s();
  return (0, x.jsxs)(`div`, {
    className: `game-guide scoundrel-guide`,
    children: [
      (0, x.jsxs)(`h2`, {
        className: `scoundrel-guide-title`,
        children: [
          (0, x.jsx)(`span`, { children: `HƯỚNG DẪN` }),
          (0, x.jsx)(`span`, { children: `SCOUNDREL` }),
        ],
      }),
      (0, x.jsxs)(`div`, {
        className: `scoundrel-guide-panel scoundrel-guide-goal`,
        children: [
          (0, x.jsxs)(`span`, {
            className: `scoundrel-guide-goal-heart`,
            children: [
              (0, x.jsx)(`img`, { src: o, alt: ``, className: `is-pixel` }),
              (0, x.jsx)(`b`, { children: `20` }),
            ],
          }),
          (0, x.jsx)(`p`, { children: `Sống sót vượt qua hết các căn phòng trong hầm ngục!` }),
        ],
      }),
      (0, x.jsx)(k, {
        title: `Game có 3 loại lá`,
        children: (0, x.jsx)(`div`, {
          className: `scoundrel-guide-roles`,
          children: A.map(({ role: t, cards: n, title: r, text: i }) =>
            (0, x.jsxs)(
              `figure`,
              {
                className: `scoundrel-guide-panel scoundrel-guide-role`,
                style: { "--role": h[t] },
                children: [
                  (0, x.jsx)(`span`, {
                    className: `scoundrel-guide-role-cards`,
                    "data-count": n.length,
                    children: n.map((t) =>
                      (0, x.jsx)(
                        `img`,
                        { src: e.cards[t], alt: C(t), className: e.pixelArt ? `is-pixel` : void 0 },
                        t,
                      ),
                    ),
                  }),
                  (0, x.jsxs)(`figcaption`, {
                    children: [
                      (0, x.jsx)(`strong`, { children: r }),
                      (0, x.jsx)(`span`, { children: i }),
                    ],
                  }),
                ],
              },
              t,
            ),
          ),
        }),
      }),
      (0, x.jsx)(k, {
        title: `CÁCH CHƠI`,
        children: (0, x.jsxs)(`div`, {
          className: `scoundrel-guide-panel`,
          children: [
            (0, x.jsx)(`p`, { children: `Mỗi phòng sẽ có 4 lá bài.` }),
            (0, x.jsx)(`p`, { children: `Để vượt qua căn phòng, bạn cần tương tác với 3 lá.` }),
            (0, x.jsx)(`p`, { children: `Có các hành động sau:` }),
            (0, x.jsxs)(`ul`, {
              className: `scoundrel-guide-controls`,
              children: [
                (0, x.jsxs)(`li`, {
                  children: [
                    (0, x.jsx)(E, { icon: p, label: `Vũ khí`, small: !0 }),
                    (0, x.jsxs)(`span`, {
                      children: [
                        (0, x.jsx)(`b`, {
                          children: t
                            ? `Chạm hoặc kéo lá bài vào ô vũ khí`
                            : `Kéo lá bài thả vào ô vũ khí`,
                        }),
                        `: trang bị vũ khí, hoặc đánh quái bằng vũ khí.`,
                      ],
                    }),
                  ],
                }),
                (0, x.jsxs)(`li`, {
                  children: [
                    (0, x.jsx)(E, { icon: i, label: `Tay không`, small: !0 }),
                    (0, x.jsxs)(`span`, {
                      children: [
                        (0, x.jsx)(`b`, {
                          children: t ? `Đưa quái vào ô tay không` : `Thả quái vào ô tay không`,
                        }),
                        ` để đánh tay không, kể cả khi đang có vũ khí.`,
                      ],
                    }),
                  ],
                }),
                (0, x.jsxs)(`li`, {
                  children: [
                    (0, x.jsx)(`span`, {
                      children: (0, x.jsx)(w, { deck: e, code: `H3`, small: !0 }),
                    }),
                    (0, x.jsxs)(`span`, {
                      children: [
                        `Bình máu thả vào ô nào cũng được. Mỗi phòng chỉ`,
                        ` `,
                        (0, x.jsx)(`strong`, { children: `bình đầu tiên có tác dụng.` }),
                      ],
                    }),
                  ],
                }),
                (0, x.jsxs)(`li`, {
                  children: [
                    (0, x.jsx)(`span`, {
                      children: (0, x.jsx)(`span`, {
                        className: `scoundrel-guide-chip`,
                        children: `Bỏ qua`,
                      }),
                    }),
                    (0, x.jsxs)(`span`, {
                      children: [
                        `Bấm nút `,
                        (0, x.jsx)(`b`, { children: `Bỏ qua` }),
                        ` dưới bàn để bỏ qua phòng (cần 4 lá bài nguyên vẹn, và không thể bỏ qua 2 lần liên tục).`,
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, x.jsx)(`small`, { children: ` Lá thứ tư sẽ tự động chuyển vào phòng sau.` }),
          ],
        }),
      }),
      (0, x.jsxs)(k, {
        title: `Đánh quái`,
        children: [
          (0, x.jsxs)(O, {
            caption: (0, x.jsxs)(x.Fragment, {
              children: [
                (0, x.jsx)(`b`, { children: `Tay không` }),
                `: máu bạn mất đi = máu quái.`,
              ],
            }),
            children: [
              (0, x.jsx)(E, { icon: i, label: `Tay không` }),
              (0, x.jsx)(D, { children: `+` }),
              (0, x.jsx)(w, { deck: e, code: `SQ` }),
              (0, x.jsx)(D, { children: `=` }),
              (0, x.jsx)(T, { amount: `−12`, tone: `hurt` }),
            ],
          }),
          (0, x.jsxs)(O, {
            caption: (0, x.jsxs)(x.Fragment, {
              children: [
                (0, x.jsx)(`b`, { children: `Có vũ khí` }),
                `: máu mất đi = máu quái - sát thương vũ khí.`,
              ],
            }),
            children: [
              (0, x.jsx)(w, { deck: e, code: `D5` }),
              (0, x.jsx)(D, { children: `+` }),
              (0, x.jsx)(w, { deck: e, code: `S9` }),
              (0, x.jsx)(D, { children: `=` }),
              (0, x.jsx)(T, { amount: `−4`, tone: `hurt` }),
            ],
          }),
          (0, x.jsxs)(O, {
            caption: (0, x.jsx)(x.Fragment, {
              children: `Vũ khí nhiều sát thương hơn máu quái: không mất máu`,
            }),
            children: [
              (0, x.jsx)(w, { deck: e, code: `D10` }),
              (0, x.jsx)(D, { children: `+` }),
              (0, x.jsx)(w, { deck: e, code: `C7` }),
              (0, x.jsx)(D, { children: `=` }),
              (0, x.jsx)(T, { amount: `−0`, tone: `safe` }),
            ],
          }),
        ],
      }),
      (0, x.jsx)(k, {
        title: `Vũ khí cùn dần`,
        children: (0, x.jsxs)(`div`, {
          className: `scoundrel-guide-panel`,
          children: [
            (0, x.jsxs)(`div`, {
              className: `scoundrel-guide-blunt`,
              children: [
                (0, x.jsxs)(`p`, {
                  children: [
                    `Vũ khí đã giết quái thì chỉ đánh được tiếp quái`,
                    ` `,
                    (0, x.jsx)(`b`, { children: `yếu hơn con vừa giết` }),
                    `.`,
                  ],
                }),
                (0, x.jsxs)(`span`, {
                  className: `scoundrel-guide-kills`,
                  children: [
                    (0, x.jsxs)(`span`, {
                      className: `scoundrel-guide-fan`,
                      children: [
                        (0, x.jsx)(w, { deck: e, code: `D8` }),
                        (0, x.jsx)(w, { deck: e, code: `S10` }),
                      ],
                    }),
                    (0, x.jsx)(`small`, { children: `vũ khí 8, vừa giết quái 10` }),
                  ],
                }),
                (0, x.jsx)(D, { children: `→` }),
                (0, x.jsxs)(`span`, {
                  className: `scoundrel-guide-pick`,
                  children: [
                    (0, x.jsx)(w, { deck: e, code: `C6`, mark: `ok` }),
                    (0, x.jsx)(`small`, { children: `giết tiếp được quái 6` }),
                  ],
                }),
                (0, x.jsxs)(`span`, {
                  className: `scoundrel-guide-pick`,
                  children: [
                    (0, x.jsx)(w, { deck: e, code: `SK`, mark: `no` }),
                    (0, x.jsx)(`small`, { children: `không giết được quái 13` }),
                  ],
                }),
              ],
            }),
            (0, x.jsx)(`p`, {
              children: `Trang bị vũ khí mới sẽ bỏ vũ khí cũ cùng các quái nó đã giết.`,
            }),
          ],
        }),
      }),
      (0, x.jsx)(k, {
        title: `tính điểm`,
        children: (0, x.jsxs)(`div`, {
          className: `scoundrel-guide-pair`,
          children: [
            (0, x.jsxs)(`div`, {
              className: `scoundrel-guide-panel scoundrel-guide-score`,
              "data-tone": `win`,
              children: [
                (0, x.jsxs)(`strong`, {
                  children: [`Thoát hầm `, (0, x.jsx)(`small`, { children: `(Máu + bình máu)` })],
                }),
                (0, x.jsxs)(`span`, {
                  className: `scoundrel-guide-score-sum`,
                  children: [
                    (0, x.jsx)(T, { amount: `14`, tone: `plain` }),
                    (0, x.jsx)(D, { children: `+` }),
                    (0, x.jsx)(w, { deck: e, code: `H8`, small: !0 }),
                    (0, x.jsx)(D, { children: `→` }),
                    (0, x.jsx)(`b`, { children: `14 điểm` }),
                  ],
                }),
              ],
            }),
            (0, x.jsxs)(`div`, {
              className: `scoundrel-guide-panel scoundrel-guide-score`,
              "data-tone": `lose`,
              children: [
                (0, x.jsxs)(`strong`, {
                  children: [
                    `Gục ngã `,
                    (0, x.jsx)(`small`, { children: `(Tổng máu quái còn lại)` }),
                  ],
                }),
                (0, x.jsxs)(`span`, {
                  className: `scoundrel-guide-score-sum`,
                  children: [
                    (0, x.jsxs)(`span`, {
                      className: `scoundrel-guide-fan`,
                      children: [
                        (0, x.jsx)(w, { deck: e, code: `SA`, small: !0 }),
                        (0, x.jsx)(w, { deck: e, code: `C8`, small: !0 }),
                      ],
                    }),
                    (0, x.jsx)(D, { children: `→` }),
                    (0, x.jsx)(`b`, { children: `−22 điểm` }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
export { m as a, y as c, g as i, p as l, _ as n, h as o, v as r, b as s, j as t, f as u };
