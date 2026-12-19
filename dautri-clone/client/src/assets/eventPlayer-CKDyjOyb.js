var e = class {
  queue = [];
  lastSeq = null;
  generation = 0;
  playing = !1;
  playback;
  constructor(e) {
    this.playback = e;
  }
  get busy() {
    return this.playing;
  }
  receive(e, t, n = !0) {
    if (e === this.lastSeq) return;
    let r = this.lastSeq !== null && e === this.lastSeq + 1;
    ((this.lastSeq = e),
      r && n && !document.hidden && this.queue.length < 2
        ? (this.queue.push(t), this.pump())
        : (this.cancel(), this.playback.snap()));
  }
  cancel() {
    (this.generation++,
      (this.queue = []),
      this.playing &&
        ((this.playing = !1), this.playback.onCancel?.(), this.playback.onBusy?.(!1)));
  }
  async pump() {
    if (this.playing) return;
    ((this.playing = !0), this.playback.onBusy?.(!0));
    let e = this.generation,
      t = () => e === this.generation;
    for (; this.queue.length && t();) await this.playback.play(this.queue.shift(), t);
    t() && ((this.playing = !1), this.playback.snap(), this.playback.onBusy?.(!1));
  }
};
function t(e, t) {
  return t <= 0 ? Promise.resolve() : new Promise((n) => e.time.delayedCall(t, () => n()));
}
function n(e, t) {
  return new Promise((n) => {
    e.tweens.add({ ...t, onComplete: () => n(), onStop: () => n() });
  });
}
export { n, t as r, e as t };
