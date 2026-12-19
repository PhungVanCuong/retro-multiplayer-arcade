var e = [
    [29, 47],
    [37, 23],
  ],
  t = { stiffness: 900, damping: 30 },
  n = 6,
  r = class {
    trauma = 0;
    time = 0;
    kick = { x: 0, y: 0, vx: 0, vy: 0 };
    add(e) {
      e > 0 && (this.trauma = Math.min(1, this.trauma + e));
    }
    knock(e, t, r) {
      let i = Math.hypot(e, t);
      if (i === 0 || r <= 0) return;
      let a = n * Math.min(1, r);
      ((this.kick.x += (e / i) * a), (this.kick.y += (t / i) * a));
    }
    update(n) {
      ((this.time += n), (this.trauma = Math.max(0, this.trauma - 1.6 * n)));
      let r = this.kick;
      for (let e = n; e > 0; e -= 1 / 240) {
        let n = Math.min(e, 1 / 240);
        ((r.vx += (-t.stiffness * r.x - t.damping * r.vx) * n),
          (r.vy += (-t.stiffness * r.y - t.damping * r.vy) * n),
          (r.x += r.vx * n),
          (r.y += r.vy * n));
      }
      Math.hypot(r.x, r.y) < 0.05 && Math.hypot(r.vx, r.vy) < 1 && (r.x = r.y = r.vx = r.vy = 0);
      let i = this.trauma * this.trauma * 7,
        a = this.time,
        [[o, s], [c, l]] = e;
      return {
        x: r.x + i * 0.5 * (Math.sin(a * o) + Math.sin(a * s + 1.3)),
        y: r.y + i * 0.5 * (Math.sin(a * c + 0.7) + Math.sin(a * l + 2.1)),
      };
    }
    get settled() {
      return this.trauma === 0 && this.kick.x === 0 && this.kick.y === 0;
    }
  };
export { r as t };
