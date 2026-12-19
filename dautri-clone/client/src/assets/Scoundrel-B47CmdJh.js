import "./dist-BHXiPZMe.js";
import { a as e } from "./Icon-CZ0agIQm.js";
import { t } from "./jsx-runtime-NZYk81nU.js";
import { n } from "./Modal-D1yP-8ds.js";
import { Ct as r, F as i, P as a, Zt as o } from "./index-CZ_B3WAM.js";
import { t as s } from "./skull-Cv-5UQBh.js";
var c = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAOUlEQVR4nGNgIBEwgoj/////J0oxIyMjEzIHBLApAgEYn4l+TkIGuJxHlpNYsAnic+IgDCVSLWAAAIaaEDiJGiImAAAAAElFTkSuQmCC`,
  l = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAS0lEQVR4nK2PwQ4AMARD8f//bBdErCNb1tOi1WdEQGpCntClBLWj9x+CgkYts1g4fbJ6bydp0+7yzEZgZh4JOTzRom0MGjkI3SnZW8F9L/qeosMvAAAAAElFTkSuQmCC`,
  u = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAARElEQVR4nJ2P4QoAQASDN+//zi6ly7kSvh/SwgbYok7VG7QShQqSFGzQYJ+1HGseSZvDcMY/iNl041yH7tITqVqaHPw4BWs385pQzewAAAAASUVORK5CYII=`,
  d = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAUklEQVR4nJWQwQ4AIAhCw///Z1qtXDor5dBBpT1orSiMhyR1AMzZFt0O5yAjqSJJyLmUMuA4jExSRsKjFV+I4fy1tW8V6RbS70yGyPT6yOS4IXaKsSAmCY0q6AAAAABJRU5ErkJggg==`,
  f = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAAVElEQVR4nJ2RUQ7AIAhDKfe/c42JLNgMZeuf+ipQYCKSzGcAsJumSY0ht49yvcg/v1XxCo7eKabHUPWsb36Cc0JcTDn075R0D0dDmVJnm8FsYGf4AYuSN/n+yLZlAAAAAElFTkSuQmCC`,
  p = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAASUlEQVR4nJ2OQQ4AIAjDmP//MwajBJEo2GPZnEQ/8OTlhEaGKMDOjQIA+EDktoVsCUv4gy1wtJClVV4Xp4VMWBey4eNL9nBzJTplNkf+I8mNJQAAAABJRU5ErkJggg==`,
  m = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAYAAABWdVznAAAATElEQVR4nJWOQQ4AIAjDmP//8wwHDaKZsIsJtgxYMSTp7+jAJYEBBoDRgU01vOAtxE8FHw0LUrD5LAsKvuJSFnOuk15t382yqXJGzARfK0/Zq7kT1QAAAABJRU5ErkJggg==`,
  h = t();
function g({ trail: e }) {
  if (e.length < 2) return null;
  let t = Math.min(...e);
  return (0, h.jsxs)(`figure`, {
    className: `scoundrel-stats-chart`,
    children: [
      (0, h.jsx)(`svg`, {
        viewBox: `0 0 ${e.length} 20`,
        preserveAspectRatio: `none`,
        shapeRendering: `crispEdges`,
        role: `img`,
        "aria-label": `Biểu đồ máu`,
        children: e.map((e, n) =>
          (0, h.jsx)(
            `rect`,
            { x: n + 0.12, y: 20 - e, width: 0.76, height: e, "data-low": e === t || void 0 },
            n,
          ),
        ),
      }),
      (0, h.jsxs)(`figcaption`, {
        children: [
          (0, h.jsx)(`span`, { children: `Biểu đồ máu` }),
          (0, h.jsxs)(`span`, { children: [`thấp nhất `, t] }),
        ],
      }),
    ],
  });
}
function _(e, t) {
  return [
    {
      title: `Chiến đấu`,
      rows: [
        { label: `Quái đã hạ`, value: e.slainArmed + e.slainBare, icon: s, tone: `blood` },
        { label: `Hạ bằng vũ khí`, value: e.slainArmed, icon: m, tone: `steel` },
        { label: `Hạ bằng tay không`, value: e.slainBare, icon: u, tone: `muted` },
        { label: `Chuỗi hạ dài nhất`, value: e.longestStreak, icon: r, tone: `gold` },
        { label: `Vũ khí đã cầm`, value: e.weapons, icon: i, tone: `steel` },
      ],
    },
    {
      title: `Máu`,
      rows: [
        { label: `Máu đã mất`, value: e.damageTaken, icon: l, tone: `blood` },
        { label: `Sát thương chặn được`, value: e.damageBlocked, icon: o, tone: `steel` },
        { label: `Máu đã hồi`, value: e.healed, icon: d, tone: `potion` },
        { label: `Bình phí`, value: e.potionsWasted, icon: f, tone: `muted` },
      ],
    },
    {
      title: `Hầm ngục`,
      rows: [
        { label: `Số phòng hoàn thành`, value: e.rooms, icon: a, tone: `gold` },
        { label: `Số phòng bỏ qua`, value: e.avoided, icon: p, tone: `muted` },
        ...(t === null ? [] : [{ label: `Seed`, value: t, icon: c, tone: `muted` }]),
      ],
    },
  ];
}
function v({ open: t, onClose: r, stats: i, seed: a, score: o, cleared: s }) {
  return (0, h.jsx)(n, {
    open: t,
    onClose: r,
    label: `Thống kê lượt chơi`,
    size: `lg`,
    footer: (0, h.jsxs)(`div`, {
      className: `scoundrel-stats-footer`,
      children: [
        a !== null &&
          (0, h.jsx)(`button`, {
            type: `button`,
            className: `btn scoundrel-stats-copy`,
            onClick: () => void navigator.clipboard?.writeText(`${a}`),
            children: `Sao chép seed`,
          }),
        (0, h.jsx)(`button`, {
          type: `button`,
          className: `btn btn--primary`,
          onClick: r,
          children: `Đóng`,
        }),
      ],
    }),
    children: (0, h.jsxs)(`div`, {
      className: `scoundrel-theme scoundrel-stats`,
      children: [
        (0, h.jsxs)(`p`, {
          className: `scoundrel-stats-score`,
          "data-result": s ? `cleared` : `dead`,
          children: [
            (0, h.jsx)(`span`, {
              className: `scoundrel-stats-verdict`,
              children: s ? `THOÁT KHỎI HẦM NGỤC` : `THẤT BẠI`,
            }),
            (0, h.jsxs)(`strong`, { children: [o, (0, h.jsx)(`small`, { children: ` điểm` })] }),
          ],
        }),
        (0, h.jsx)(g, { trail: i.hpTrail }),
        _(i, a).map((t) =>
          (0, h.jsxs)(
            `section`,
            {
              className: `scoundrel-stats-group`,
              "aria-label": t.title,
              children: [
                (0, h.jsx)(`h3`, { children: t.title }),
                (0, h.jsx)(`dl`, {
                  className: `scoundrel-stats-rows`,
                  children: t.rows.map((t) =>
                    (0, h.jsxs)(
                      `div`,
                      {
                        "data-tone": t.tone,
                        children: [
                          (0, h.jsxs)(`dt`, {
                            children: [
                              (0, h.jsx)(e, { src: t.icon, size: 18, pixelated: !0 }),
                              t.label,
                            ],
                          }),
                          (0, h.jsx)(`dd`, { children: t.value }),
                        ],
                      },
                      t.label,
                    ),
                  ),
                }),
              ],
            },
            t.title,
          ),
        ),
      ],
    }),
  });
}
export { v as t };
