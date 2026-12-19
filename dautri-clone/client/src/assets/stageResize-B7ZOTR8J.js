function e(e, t) {
  let n = () => `${e.width}x${e.height}@${e.zoom}`,
    r = n();
  e.on(`resize`, () => {
    let e = n();
    e !== r && ((r = e), t());
  });
}
export { e as t };
