import { Rs as e } from "./dist-BHXiPZMe.js";
import { a as t, i as n, n as r, r as i } from "./Screen-D_svy6ni.js";
var a = `
attribute vec2 aPos;
attribute vec2 aUv;
varying vec2 outTexCoord;
void main() {
  outTexCoord = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,
  o = (e) =>
    new Promise((t, n) => {
      let r = new Image();
      ((r.onload = () => t(r)), (r.onerror = n), (r.src = e));
    }),
  s = class s {
    canvas;
    gl;
    clocks = t(0);
    uniforms;
    constructor(e, t, n) {
      ((this.canvas = e),
        (this.gl = t),
        (this.uniforms = {
          from: t.getUniformLocation(n, `uFrom`),
          to: t.getUniformLocation(n, `uTo`),
          clocks: this.clocks.map((e, r) => t.getUniformLocation(n, `uClock${r}`)),
        }));
    }
    static async create(t, i) {
      let c = t.floors;
      if (e.some((e) => c[e].length === 0)) return null;
      let l = document.createElement(`canvas`);
      ((l.width = i.w), (l.height = i.h));
      let u = l.getContext(`webgl`, { premultipliedAlpha: !0, alpha: !0, antialias: !1 });
      if (!u) return null;
      let d;
      try {
        let t = await Promise.all(
          e.flatMap((e) =>
            [0, 1, 2].map(async (t) => {
              let n = c[e][Math.min(t, c[e].length - 1)];
              return [`${e}:${t}`, await o(n)];
            }),
          ),
        );
        d = new Map(t);
      } catch {
        return null;
      }
      let f = document.createElement(`canvas`);
      f.width = f.height = 960;
      let p = document.createElement(`canvas`);
      ((p.width = 8), (p.height = 4));
      let m = f.getContext(`2d`, { willReadFrequently: !0 }),
        h = p.getContext(`2d`);
      if (!m || !h || !n(m, h, (e, t) => d.get(`${e}:${t}`))) return null;
      let g = (e, t) => {
          let n = u.createShader(e);
          return (
            u.shaderSource(n, t),
            u.compileShader(n),
            u.getShaderParameter(n, u.COMPILE_STATUS) ? n : null
          );
        },
        _ = g(u.VERTEX_SHADER, a),
        v = g(u.FRAGMENT_SHADER, r),
        y = u.createProgram();
      if (
        !_ ||
        !v ||
        !y ||
        (u.attachShader(y, _),
        u.attachShader(y, v),
        u.linkProgram(y),
        !u.getProgramParameter(y, u.LINK_STATUS))
      )
        return null;
      u.useProgram(y);
      let { x: b, y: x, w: S, h: C } = i,
        w = b / 480,
        T = (b + S) / 480,
        E = 1 - x / 480,
        D = 1 - (x + C) / 480,
        O = new Float32Array([-1, -1, w, D, 1, -1, T, D, -1, 1, w, E, 1, 1, T, E]);
      (u.bindBuffer(u.ARRAY_BUFFER, u.createBuffer()),
        u.bufferData(u.ARRAY_BUFFER, O, u.STATIC_DRAW));
      for (let [e, t] of [
        [`aPos`, 0],
        [`aUv`, 8],
      ]) {
        let n = u.getAttribLocation(y, e);
        (u.enableVertexAttribArray(n), u.vertexAttribPointer(n, 2, u.FLOAT, !1, 16, t));
      }
      return (
        [f, p].forEach((e, t) => {
          (u.activeTexture(u.TEXTURE0 + t),
            u.bindTexture(u.TEXTURE_2D, u.createTexture()),
            u.pixelStorei(u.UNPACK_FLIP_Y_WEBGL, !0),
            u.texImage2D(u.TEXTURE_2D, 0, u.RGBA, u.RGBA, u.UNSIGNED_BYTE, e));
          for (let e of [u.TEXTURE_MIN_FILTER, u.TEXTURE_MAG_FILTER])
            u.texParameteri(u.TEXTURE_2D, e, u.NEAREST);
          for (let e of [u.TEXTURE_WRAP_S, u.TEXTURE_WRAP_T])
            u.texParameteri(u.TEXTURE_2D, e, u.CLAMP_TO_EDGE);
        }),
        u.uniform1i(u.getUniformLocation(y, `uLevels`), 0),
        u.uniform1i(u.getUniformLocation(y, `uRamps`), 1),
        u.uniform1f(u.getUniformLocation(y, `uSpread`), 1e4),
        new s(l, u, y)
      );
    }
    draw(e, n, r) {
      let { gl: a, uniforms: o } = this,
        s = i[e];
      (a.uniform1f(o.from, s),
        a.uniform1f(o.to, s),
        t(n, this.clocks).forEach((e, t) => a.uniform4fv(o.clocks[t], e)),
        a.viewport(0, 0, this.canvas.width, this.canvas.height),
        a.clearColor(0, 0, 0, 0),
        a.clear(a.COLOR_BUFFER_BIT),
        a.drawArrays(a.TRIANGLE_STRIP, 0, 4),
        r.clearRect(0, 0, r.canvas.width, r.canvas.height),
        r.drawImage(this.canvas, 0, 0));
    }
    dispose() {
      this.gl.getExtension(`WEBGL_lose_context`)?.loseContext();
    }
  };
export { s as UnoFloorPatch };
