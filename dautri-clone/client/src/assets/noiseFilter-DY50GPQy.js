AudioWorkletNode;
var e = async (e, t) => await (await fetch(e, t)).arrayBuffer();
AudioWorkletNode;
var t = async () =>
    WebAssembly.validate(
      new Uint8Array([
        0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0,
        253, 15, 253, 98, 11,
      ]),
    ),
  n = async ({ url: n, simdUrl: r }, i) => await e((await t()) ? r : n, i),
  r = `@sapphi-red/web-noise-suppressor/rnnoise`,
  i = class extends AudioWorkletNode {
    constructor(e, { maxChannels: t, wasmBinary: n }) {
      super(e, r, { processorOptions: { maxChannels: t, wasmBinary: n } });
    }
    destroy() {
      this.port.postMessage(`destroy`);
    }
  };
AudioWorkletNode;
var a = `/assets/workletProcessor-CTUsFnsu.js`,
  o = `/assets/rnnoise-lVVwgm0Y.wasm`,
  s = `/assets/rnnoise_simd-BsE3sPy6.wasm`,
  c = null;
function l() {
  let e = null,
    t = null,
    r = {
      name: `rnnoise`,
      async init({ track: l, audioContext: u }) {
        c ??= n({ url: o, simdUrl: s });
        let [d] = await Promise.all([c, u.audioWorklet.addModule(a)]);
        ((e = u.createMediaStreamSource(new MediaStream([l]))),
          (t = new i(u, { wasmBinary: d, maxChannels: 1 })));
        let f = u.createMediaStreamDestination();
        (e.connect(t).connect(f),
          (r.processedTrack = f.stream.getAudioTracks()[0]),
          await u.resume());
      },
      async restart(e) {
        (await r.destroy(), await r.init(e));
      },
      async destroy() {
        (e?.disconnect(),
          t?.disconnect(),
          t?.destroy(),
          (e = null),
          (t = null),
          (r.processedTrack = void 0));
      },
    };
  return r;
}
export { l as createNoiseFilter };
