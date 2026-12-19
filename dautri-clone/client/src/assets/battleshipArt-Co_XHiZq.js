var e = `/assets/crater-hqAG4NOH.webp`,
  t = `/assets/ship-battleship-wreck-DqkJ7RAr.webp`,
  n = `/assets/ship-carrier-Ce5B2Xt1.webp`,
  r = Object.assign({
    "../../assets/battleship/art/default/crater.png": e,
    "../../assets/battleship/art/default/flame.png": `/assets/flame-BWKrKe9j.webp`,
    "../../assets/battleship/art/default/miss.png": `/assets/miss-DI3OVkWp.webp`,
    "../../assets/battleship/art/default/puff.png": `/assets/puff-BG0lPP73.webp`,
    "../../assets/battleship/art/default/ship-battleship-wreck.png": t,
    "../../assets/battleship/art/default/ship-battleship.png": `/assets/ship-battleship-BJkUk2EA.webp`,
    "../../assets/battleship/art/default/ship-carrier-wreck.png": `/assets/ship-carrier-wreck-BZfsV0MY.webp`,
    "../../assets/battleship/art/default/ship-carrier.png": n,
    "../../assets/battleship/art/default/ship-cruiser-wreck.png": `/assets/ship-cruiser-wreck-CBVngTuJ.webp`,
    "../../assets/battleship/art/default/ship-cruiser.png": `/assets/ship-cruiser-Bv1kybbu.webp`,
    "../../assets/battleship/art/default/ship-destroyer-wreck.png": `/assets/ship-destroyer-wreck-mT34MXYZ.webp`,
    "../../assets/battleship/art/default/ship-destroyer.png": `/assets/ship-destroyer-Bcd5WPpk.webp`,
    "../../assets/battleship/art/default/ship-patrol-wreck.png": `/assets/ship-patrol-wreck-YTJJJoyU.webp`,
    "../../assets/battleship/art/default/ship-patrol.png": `/assets/ship-patrol-B49CYN5F.webp`,
    "../../assets/battleship/art/default/ship-submarine-wreck.png": `/assets/ship-submarine-wreck-C4pIsWNb.webp`,
    "../../assets/battleship/art/default/ship-submarine.png": `/assets/ship-submarine-DZzXfhdL.webp`,
    "../../assets/battleship/art/default/spark.png": `/assets/spark-BfAE8owM.webp`,
    "../../assets/battleship/art/default/water.png": `/assets/water-IpWwsFVx.webp`,
  }),
  i = (e) => {
    let t = r[`../../assets/battleship/art/default/${e}.png`];
    if (!t) throw Error(`Missing Bắn Tàu art ${e}.png`);
    return t;
  },
  a = {
    carrier: `Tàu sân bay`,
    battleship: `Thiết giáp hạm`,
    cruiser: `Tuần dương hạm`,
    submarine: `Tàu ngầm`,
    destroyer: `Khu trục hạm`,
    patrol: `Tàu tuần tra`,
  },
  o = [`carrier`, `battleship`, `cruiser`, `submarine`, `destroyer`, `patrol`],
  s = {
    ships: Object.fromEntries(
      o.map((e) => [e, { whole: i(`ship-${e}`), wreck: i(`ship-${e}-wreck`) }]),
    ),
    miss: i(`miss`),
    crater: i(`crater`),
    flame: i(`flame`),
    puff: i(`puff`),
    spark: i(`spark`),
    water: i(`water`),
  },
  c = {
    5: [`carrier`],
    4: [`battleship`],
    3: [`cruiser`, `submarine`],
    2: [`destroyer`, `patrol`],
  };
function l(e) {
  let t = new Map();
  return e.map(({ length: e }) => {
    let n = t.get(e) ?? 0;
    t.set(e, n + 1);
    let r = c[e] ?? [`destroyer`];
    return r[n % r.length];
  });
}
export { n as a, l as i, o as n, t as o, a as r, e as s, s as t };
