// 纸刻水粉风插画核心：手切多边形、分层色块、笔触纹理、剪影人物
export const mulberry32 = (seed) => {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const round = (value) => Math.round(value * 100) / 100;
const jitter = (points, amp, rand) =>
  points.map(([x, y]) => [x + (rand() - 0.5) * amp, y + (rand() - 0.5) * amp]);

export const palettes = {
  base: {
    paper: '#eee6d4',
    skyTop: '#c3d2cf',
    skyMid: '#ddd9c4',
    skyLow: '#f0e3c7',
    sun: '#e4bb7f',
    far: '#c5c2a3',
    farDeep: '#a9a689',
    field: '#bcae86',
    fieldDeep: '#a2946d',
    soil: '#8b7a5b',
    roof: '#54483b',
    roofLight: '#685a49',
    brick: '#a15a43',
    brickDark: '#7f4534',
    wood: '#6b5743',
    woodDark: '#4f4134',
    leaf: '#68765c',
    leafDeep: '#4b5745',
    ink: '#383229',
    inkSoft: '#5a5144',
    warm: '#eec47c',
    warmDeep: '#d79f55',
    water: '#a4b4af',
    highlight: '#f6edda',
    skin: '#b98f6b',
    hair: '#2e2a24'
  }
};

const make = (overrides) => ({ ...palettes.base, ...overrides });

export const timePalettes = {
  dawn: make({}),
  morning: make({
    skyTop: '#cedad3',
    skyMid: '#e8e0cb',
    skyLow: '#f5ecd6',
    sun: '#efcf98',
    field: '#c3b58b'
  }),
  day: null,
  noon: make({
    skyTop: '#b9cecf',
    skyMid: '#d8e1d6',
    skyLow: '#eee9d6',
    sun: '#f0d49f',
    field: '#c2b489',
    fieldDeep: '#a89b74'
  }),
  dusk: make({
    skyTop: '#7f8f98',
    skyMid: '#c7ad8a',
    skyLow: '#ecd0a2',
    sun: '#df9d58',
    far: '#a39780',
    field: '#a08e66',
    fieldDeep: '#83734f',
    roof: '#493d33',
    ink: '#2f2821',
    warm: '#eeb668',
    water: '#8d9c94'
  }),
  night: make({
    paper: '#d9d0be',
    skyTop: '#2b363d',
    skyMid: '#3e4a50',
    skyLow: '#66604f',
    sun: '#e7d6ae',
    far: '#4a534f',
    farDeep: '#39413e',
    field: '#484a3b',
    fieldDeep: '#373a2e',
    soil: '#2f3229',
    roof: '#23231e',
    roofLight: '#31312a',
    brick: '#774233',
    brickDark: '#593026',
    wood: '#3f362b',
    woodDark: '#2c261f',
    leaf: '#3c463a',
    leafDeep: '#2c352b',
    ink: '#1e1b16',
    inkSoft: '#37322a',
    warm: '#f0bf6b',
    warmDeep: '#d19648',
    water: '#415055',
    highlight: '#e7dcc3'
  }),
  indoorWarm: make({
    paper: '#e5dbc4',
    skyTop: '#8b7a63',
    skyMid: '#b39a77',
    skyLow: '#d5bb90',
    warm: '#f1c576',
    warmDeep: '#d89a4d',
    ink: '#302820',
    field: '#b39d76'
  }),
  indoorCool: make({
    paper: '#e2e3da',
    skyTop: '#a5b3b5',
    skyMid: '#c2cfcb',
    skyLow: '#dde3d8',
    warm: '#e6cd98',
    ink: '#2d312d',
    field: '#b2b4a2'
  }),
  hospital: make({
    paper: '#e8eae3',
    skyTop: '#c2cfce',
    skyMid: '#d9e1dc',
    skyLow: '#eaede4',
    warm: '#e8d5a4',
    ink: '#30342f',
    field: '#b9c1b5'
  }),
  wedding: make({
    paper: '#ebddc5',
    skyTop: '#b3bfba',
    skyMid: '#d9cdb4',
    skyLow: '#eedfc1',
    brick: '#984b35',
    brickDark: '#773929',
    warm: '#e7b05c',
    highlight: '#f7e8cc'
  }),
  winter: make({
    paper: '#e7e3d6',
    skyTop: '#bcc9ce',
    skyMid: '#d9dfd9',
    skyLow: '#ece8dc',
    sun: '#e4cd9f',
    far: '#c2c2b1',
    field: '#d2cebc',
    fieldDeep: '#b9b5a2',
    soil: '#9f9c8a',
    leaf: '#5a6557',
    leafDeep: '#434d44',
    water: '#9fafaf'
  })
};

timePalettes.day = { ...timePalettes.noon };

// ---------------------------------------------------------------- basic shapes

export const poly = (points, fill, { amp = 1.4, opacity = 1, rand = Math.random } = {}) => {
  const pts = jitter(points, amp, rand);
  const d = pts.map(([x, y], index) => `${index ? 'L' : 'M'} ${round(x)} ${round(y)}`).join(' ');
  return `<path d="${d} Z" fill="${fill}" ${opacity < 1 ? `fill-opacity="${round(opacity)}"` : ''}/>`;
};

export const line = (points, { color, width = 1.4, opacity = 1, amp = 0.8, rand = Math.random, dash = '' } = {}) => {
  const pts = jitter(points, amp, rand);
  const d = pts.map(([x, y], index) => `${index ? 'L' : 'M'} ${round(x)} ${round(y)}`).join(' ');
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${opacity < 1 ? `stroke-opacity="${round(opacity)}"` : ''} ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
};

export const curve = (points, { color, width = 1.4, opacity = 1, amp = 0.6, rand = Math.random } = {}) => {
  if (points.length < 3) return line(points, { color, width, opacity, amp, rand });
  const pts = jitter(points, amp, rand);
  let d = `M ${round(pts[0][0])} ${round(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i += 1) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += ` Q ${round(pts[i][0])} ${round(pts[i][1])} ${round(mx)} ${round(my)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${round(last[0])} ${round(last[1])}`;
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${opacity < 1 ? `stroke-opacity="${round(opacity)}"` : ''}/>`;
};

export const band = (x0, x1, topY, bottomY, fill, { amp = 4, opacity = 1, rand = Math.random, steps = 6 } = {}) => {
  const top = [];
  const bottom = [];
  for (let i = 0; i <= steps; i += 1) {
    const x = x0 + ((x1 - x0) * i) / steps;
    top.push([x, topY + (rand() - 0.5) * amp]);
    bottom.push([x, bottomY + (rand() - 0.5) * amp]);
  }
  return poly([...top, ...bottom.reverse()], fill, { amp: 0, opacity, rand });
};

export const rect = (x, y, w, h, fill, { amp = 1.2, opacity = 1, rand = Math.random } = {}) =>
  poly(
    [
      [x, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h]
    ],
    fill,
    { amp, opacity, rand }
  );

export const quad = (x, y, w, h, { top = 0, bottom = 0, fill, amp = 1, opacity = 1, rand = Math.random }) =>
  poly(
    [
      [x + top / 2, y],
      [x + w - top / 2, y],
      [x + w + bottom / 2, y + h],
      [x - bottom / 2, y + h]
    ],
    fill,
    { amp, opacity, rand }
  );

// ---------------------------------------------------------------- texture

export const hatch = (x, y, w, h, color, rand, { rows = 8, length = 10, opacity = 0.14, vertical = false } = {}) => {
  let out = '';
  for (let i = 0; i < rows; i += 1) {
    const px = x + rand() * w;
    const py = y + (i + 0.3) * (h / rows);
    if (vertical) {
      out += line([[px, py], [px, py + length]], { color, width: 0.8, opacity: opacity * (0.5 + rand()), rand });
    } else {
      out += line([[px, py], [px + length, py]], { color, width: 0.8, opacity: opacity * (0.5 + rand()), rand });
    }
  }
  return out;
};

export const brickRows = (x, y, w, h, color, rand, { rows = 8, opacity = 0.16 } = {}) => {
  let out = '';
  for (let i = 0; i < rows; i += 1) {
    const py = y + ((i + 0.6) * h) / rows;
    out += line([[x + 2, py], [x + w - 2, py]], { color, width: 0.7, opacity, rand, amp: 0.4 });
    for (let j = 0; j < 4; j += 1) {
      const px = x + ((j + (i % 2 ? 0.5 : 0.15)) * w) / 4;
      out += line([[px, py - h / rows + 1], [px, py - 1]], { color, width: 0.6, opacity: opacity * 0.8, rand, amp: 0.3 });
    }
  }
  return out;
};

export const tileRows = (points, color, rand, { count = 9, opacity = 0.18 } = {}) => {
  // 在三角屋顶内画短瓦线
  let out = '';
  const [a, b, c] = points;
  for (let i = 1; i < count; i += 1) {
    const t = i / count;
    const left = [a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t];
    const right = [b[0] + (c[0] - b[0]) * t, b[1] + (c[1] - b[1]) * t];
    out += line([left, right], { color, width: 0.8, opacity, rand, amp: 0.3 });
  }
  return out;
};

export const grassTufts = (x0, x1, y, count, p, rand, { scale = 1, color = null, opacity = 0.5 } = {}) => {
  let out = '';
  const stroke = color || p.leafDeep;
  for (let i = 0; i < count; i += 1) {
    const gx = x0 + rand() * (x1 - x0);
    const gy = y + (rand() - 0.5) * 8;
    const h = (6 + rand() * 12) * scale;
    out += line(
      [
        [gx, gy],
        [gx + (rand() - 0.5) * 3, gy - h * 0.6],
        [gx + (rand() - 0.3) * 5, gy - h]
      ],
      { color: stroke, width: 0.9 * scale, opacity: opacity * (0.5 + rand()), rand }
    );
  }
  return out;
};

// ---------------------------------------------------------------- sky & ground

export const sky = (w, h, p, rand, { horizon = h * 0.62, sunX = w * 0.76, sunY = h * 0.2, sunR = 34, sunOpacity = 0.9, gradientId = 'sky' } = {}) => {
  let out = `<defs>
    <linearGradient id="${gradientId}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${p.skyTop}"/>
      <stop offset="0.55" stop-color="${p.skyMid}"/>
      <stop offset="1" stop-color="${p.skyLow}"/>
    </linearGradient>
  </defs>`;
  out += `<rect width="${w}" height="${horizon + 12}" fill="url(#${gradientId})"/>`;
  // 稀薄云带：细长弧线
  for (let i = 0; i < 4; i += 1) {
    const cy = horizon * (0.16 + rand() * 0.45);
    const cx = rand() * w;
    const cw = w * (0.12 + rand() * 0.2);
    out += line(
      [
        [cx - cw, cy],
        [cx - cw * 0.2, cy - 5 - rand() * 4],
        [cx + cw * 0.4, cy + 2],
        [cx + cw, cy - 2]
      ],
      { color: p.highlight, width: 5 + rand() * 7, opacity: 0.14 + rand() * 0.1, rand, amp: 2 }
    );
  }
  out += `<circle cx="${round(sunX)}" cy="${round(sunY)}" r="${round(sunR)}" fill="${p.sun}" fill-opacity="${sunOpacity}"/>`;
  out += `<circle cx="${round(sunX)}" cy="${round(sunY)}" r="${round(sunR * 1.5)}" fill="${p.sun}" fill-opacity="0.08"/>`;
  return out;
};

export const stars = (w, h, rand, count = 30) => {
  let out = '';
  for (let i = 0; i < count; i += 1) {
    out += `<circle cx="${round(rand() * w)}" cy="${round(rand() * h * 0.38)}" r="${round(0.7 + rand() * 1.1)}" fill="#e9dfc6" fill-opacity="${round(0.2 + rand() * 0.4)}"/>`;
  }
  return out;
};

export const birds = (x, y, s, p, { count = 3, color = null } = {}) => {
  let out = '';
  const stroke = color || p.inkSoft;
  for (let i = 0; i < count; i += 1) {
    const bx = x + i * 24 * s;
    const by = y + (i % 2) * 11 * s;
    out += line(
      [
        [bx - 9 * s, by],
        [bx - 3 * s, by - 5 * s],
        [bx, by - 1 * s],
        [bx + 3 * s, by - 5 * s],
        [bx + 9 * s, by]
      ],
      { color: stroke, width: 1.4 * s, opacity: 0.55, rand: mulberry32(i + 7) }
    );
  }
  return out;
};

export const landscape = (w, h, p, rand, { horizon = h * 0.62, fieldTone = null, farTone = null } = {}) => {
  let out = band(0, w, horizon - 4, horizon + h * 0.06, farTone || p.far, { amp: 5, rand });
  out += band(0, w, horizon + h * 0.04, horizon + h * 0.18, fieldTone || p.field, { amp: 6, rand });
  out += band(0, w, horizon + h * 0.16, h + 10, p.fieldDeep, { amp: 6, rand });
  // 田垄
  for (let i = 0; i < 9; i += 1) {
    const y = horizon + h * 0.18 + i * (h * 0.085);
    out += line(
      [
        [0, y],
        [w * 0.3, y + 2],
        [w * 0.62, y - 2],
        [w, y + 1]
      ],
      { color: p.soil, width: 1.1, opacity: 0.16, rand }
    );
  }
  out += grassTufts(0, w, horizon + h * 0.24, Math.round(w / 90), p, rand, { scale: 1, opacity: 0.3 });
  return out;
};

// ---------------------------------------------------------------- buildings

export const house = (
  x,
  baseY,
  w,
  h,
  p,
  rand,
  { roofH = h * 0.55, wall = null, roof = null, lit = true, windows = 2, chimney = true, sideW = 0, sideH = 0, door = true } = {}
) => {
  let out = '';
  const wallColor = wall || p.brick;
  const roofColor = roof || p.roof;
  const eave = w * 0.09;
  // 侧屋
  if (sideW > 0) {
    const sx = x + w + w * 0.02;
    const sy = baseY - sideH;
    out += rect(sx, sy, sideW, sideH, p.brickDark, { amp: 2, rand });
    out += poly(
      [
        [sx - 6, sy],
        [sx + sideW * 0.55, sy - sideH * 0.32],
        [sx + sideW + 6, sy],
        [sx + sideW + 6, sy + sideH * 0.08],
        [sx - 6, sy + sideH * 0.08]
      ],
      roofColor,
      { amp: 2, rand }
    );
    out += rect(sx + sideW * 0.18, sy + sideH * 0.45, sideW * 0.2, sideH * 0.3, p.warm, { amp: 1, opacity: lit ? 0.6 : 0.12, rand });
    out += brickRows(sx + 2, sy + 4, sideW - 4, sideH - 6, p.brickDark, rand, { rows: 5, opacity: 0.12 });
  }
  // 主墙
  out += rect(x, baseY - h, w, h, wallColor, { amp: 2.2, rand });
  out += rect(x, baseY - h, w, h * 0.08, p.brickDark, { amp: 1, opacity: 0.25, rand });
  out += brickRows(x + 3, baseY - h + 6, w - 6, h - 8, p.brickDark, rand, { rows: Math.max(5, Math.round(h / 16)), opacity: 0.15 });
  // 屋顶（人字坡）
  const ridge = [x + w * 0.5, baseY - h - roofH];
  const leftEave = [x - eave, baseY - h];
  const rightEave = [x + w + eave, baseY - h];
  out += poly([leftEave, ridge, rightEave, [x + w + eave * 0.7, baseY - h + roofH * 0.14], [x + w * 0.5, baseY - h - roofH * 0.72], [x - eave * 0.7, baseY - h + roofH * 0.14]], roofColor, {
    amp: 1.6,
    rand
  });
  out += tileRows([leftEave, rightEave, ridge], p.roofLight, rand, { count: 8, opacity: 0.22 });
  out += line([ridge, leftEave], { color: p.ink, width: 1.2, opacity: 0.3, rand });
  out += line([ridge, rightEave], { color: p.ink, width: 1.2, opacity: 0.3, rand });
  out += line([leftEave, rightEave], { color: p.ink, width: 1.6, opacity: 0.28, rand });
  if (chimney) {
    const cx = x + w * 0.74;
    out += rect(cx, baseY - h - roofH * 0.78, w * 0.08, roofH * 0.5, p.roofLight, { amp: 1, rand });
    out += rect(cx - 1, baseY - h - roofH * 0.8, w * 0.08 + 2, 4, p.inkSoft, { amp: 0.6, rand });
    out += smoke(cx + w * 0.04, baseY - h - roofH * 0.84, 0.8, p, rand);
  }
  // 门
  if (door) {
    const dw = w * 0.17;
    const dh = h * 0.5;
    const dx = x + w * 0.41;
    out += rect(dx - 3, baseY - dh - 2, dw + 6, dh + 2, p.woodDark, { amp: 1.2, rand });
    out += rect(dx, baseY - dh, dw, dh, p.wood, { amp: 1, rand });
    out += `<rect x="${round(dx + 2)}" y="${round(baseY - dh + 2)}" width="${round(dw - 4)}" height="${round(dh - 2)}" fill="${p.warm}" fill-opacity="${lit ? 0.5 : 0.08}"/>`;
    out += line([[dx + dw / 2, baseY - dh + 2], [dx + dw / 2, baseY - 2]], { color: p.woodDark, width: 0.8, opacity: 0.4, rand });
    out += rect(dx - w * 0.02, baseY - 3, dw + w * 0.04, 4, p.inkSoft, { amp: 0.8, rand });
  }
  // 窗
  for (let i = 0; i < windows; i += 1) {
    const ww = w * 0.16;
    const wh = h * 0.18;
    const wx = x + w * (0.09 + i * 0.7);
    const wy = baseY - h * 0.66;
    out += rect(wx - 2, wy - 2, ww + 4, wh + 4, p.woodDark, { amp: 0.8, rand });
    out += `<rect x="${round(wx)}" y="${round(wy)}" width="${round(ww)}" height="${round(wh)}" fill="${p.warm}" fill-opacity="${lit ? 0.72 : 0.1}"/>`;
    out += line([[wx + ww / 2, wy], [wx + ww / 2, wy + wh]], { color: p.woodDark, width: 1, opacity: 0.55, rand });
    out += line([[wx, wy + wh / 2], [wx + ww, wy + wh / 2]], { color: p.woodDark, width: 1, opacity: 0.55, rand });
  }
  return out;
};

export const smoke = (x, y, s, p, rand) => {
  let out = '';
  for (let i = 0; i < 3; i += 1) {
    const cy = y - i * 16 * s;
    const cx = x + Math.sin(i * 1.8) * 7 * s;
    out += `<ellipse cx="${round(cx)}" cy="${round(cy)}" rx="${round((5 + i * 2.4) * s)}" ry="${round((3.6 + i * 1.6) * s)}" fill="${p.highlight}" fill-opacity="${round(0.26 - i * 0.06)}"/>`;
  }
  return out;
};

export const kiln = (x, baseY, s, p, rand) => {
  let out = '';
  out += poly(
    [
      [x - 30 * s, baseY],
      [x - 25 * s, baseY - 34 * s],
      [x - 12 * s, baseY - 50 * s],
      [x + 12 * s, baseY - 50 * s],
      [x + 26 * s, baseY - 32 * s],
      [x + 30 * s, baseY]
    ],
    p.brickDark,
    { amp: 2, rand }
  );
  out += brickRows(x - 24 * s, baseY - 44 * s, 48 * s, 40 * s, p.ink, rand, { rows: 5, opacity: 0.22 });
  out += rect(x - 4 * s, baseY - 84 * s, 12 * s, 38 * s, p.roof, { amp: 1, rand });
  out += rect(x - 3 * s, baseY - 86 * s, 10 * s, 3 * s, p.inkSoft, { amp: 0.5, rand });
  out += `<rect x="${round(x - 11 * s)}" y="${round(baseY - 16 * s)}" width="${round(12 * s)}" height="${round(16 * s)}" fill="${p.warm}" fill-opacity="0.75"/>`;
  out += smoke(x, baseY - 88 * s, 0.9, p, rand);
  return out;
};

export const lowWall = (x, baseY, w, h, p, rand) => {
  let out = rect(x, baseY - h, w, h, p.brickDark, { amp: 1.6, rand, opacity: 0.9 });
  out += brickRows(x + 2, baseY - h + 2, w - 4, h - 4, p.ink, rand, { rows: 3, opacity: 0.14 });
  out += poly(
    [
      [x - 4, baseY - h],
      [x + w + 4, baseY - h + 1],
      [x + w + 4, baseY - h + 5],
      [x - 4, baseY - h + 4]
    ],
    p.roofLight,
    { amp: 1, rand }
  );
  return out;
};

// ---------------------------------------------------------------- trees

export const poplar = (x, baseY, s, p, rand) => {
  let out = line(
    [
      [x, baseY],
      [x - 1 * s, baseY - 30 * s],
      [x + 1 * s, baseY - 58 * s]
    ],
    { color: p.wood, width: 3.2 * s, opacity: 0.9, rand }
  );
  for (let i = 0; i < 5; i += 1) {
    const cy = baseY - (34 + i * 12) * s;
    const cx = x + (rand() - 0.5) * 12 * s;
    out += poly(
      [
        [cx - 6 * s, cy + 8 * s],
        [cx - 2 * s, cy - 8 * s],
        [cx + 2 * s, cy - 10 * s],
        [cx + 6 * s, cy + 6 * s]
      ],
      i % 2 ? p.leafDeep : p.leaf,
      { amp: 2.2 * s, opacity: 0.8, rand }
    );
  }
  out += grassTufts(x - 5 * s, x + 5 * s, baseY, 3, p, rand, { scale: s });
  return out;
};

export const dateTree = (x, baseY, s, p, rand) => {
  let out = line(
    [
      [x, baseY],
      [x - 4 * s, baseY - 22 * s],
      [x + 5 * s, baseY - 42 * s],
      [x - 3 * s, baseY - 60 * s]
    ],
    { color: p.wood, width: 5 * s, opacity: 0.95, rand }
  );
  out += line([[x + 1 * s, baseY - 38 * s], [x - 20 * s, baseY - 52 * s], [x - 26 * s, baseY - 66 * s]], {
    color: p.wood,
    width: 2.2 * s,
    opacity: 0.9,
    rand
  });
  out += line([[x + 3 * s, baseY - 46 * s], [x + 22 * s, baseY - 56 * s], [x + 28 * s, baseY - 70 * s]], {
    color: p.wood,
    width: 2.2 * s,
    opacity: 0.9,
    rand
  });
  for (let i = 0; i < 14; i += 1) {
    const cx = x + (rand() - 0.5) * 62 * s;
    const cy = baseY - (56 + rand() * 32) * s;
    out += `<ellipse cx="${round(cx)}" cy="${round(cy)}" rx="${round((3.4 + rand() * 3.4) * s)}" ry="${round((2.4 + rand() * 2.6) * s)}" fill="${i % 3 ? p.leaf : p.leafDeep}" fill-opacity="${round(0.55 + rand() * 0.25)}"/>`;
  }
  out += grassTufts(x - 8 * s, x + 8 * s, baseY, 4, p, rand, { scale: s });
  return out;
};

export const willow = (x, baseY, s, p, rand) => {
  let out = line([[x, baseY], [x - 2 * s, baseY - 36 * s], [x + 2 * s, baseY - 60 * s]], {
    color: p.wood,
    width: 4.4 * s,
    opacity: 0.92,
    rand
  });
  for (let i = 0; i < 16; i += 1) {
    const sx = x + (rand() - 0.5) * 66 * s;
    const sy = baseY - (50 + rand() * 20) * s;
    out += curve(
      [
        [sx, sy],
        [sx + (rand() - 0.5) * 12 * s, sy + 22 * s],
        [sx + (rand() - 0.5) * 18 * s, sy + 46 * s]
      ],
      { color: i % 3 ? p.leafDeep : p.leaf, width: 1 * s, opacity: 0.55, rand }
    );
  }
  return out;
};

export const planeTree = (x, baseY, s, p, rand) => {
  let out = line([[x, baseY], [x - 2 * s, baseY - 34 * s], [x + 2 * s, baseY - 56 * s]], {
    color: p.wood,
    width: 4.8 * s,
    opacity: 0.95,
    rand
  });
  out += line([[x, baseY - 34 * s], [x - 22 * s, baseY - 48 * s]], { color: p.wood, width: 2.4 * s, opacity: 0.9, rand });
  out += line([[x + 1 * s, baseY - 44 * s], [x + 24 * s, baseY - 56 * s]], { color: p.wood, width: 2.4 * s, opacity: 0.9, rand });
  for (let i = 0; i < 12; i += 1) {
    const cx = x + (rand() - 0.5) * 70 * s;
    const cy = baseY - (54 + rand() * 30) * s;
    out += `<ellipse cx="${round(cx)}" cy="${round(cy)}" rx="${round((6 + rand() * 6) * s)}" ry="${round((4 + rand() * 4) * s)}" fill="${i % 2 ? p.leaf : p.leafDeep}" fill-opacity="${round(0.45 + rand() * 0.25)}"/>`;
  }
  // 斑驳树皮
  out += hatch(x - 3 * s, baseY - 30 * s, 7 * s, 26 * s, p.highlight, rand, { rows: 5, length: 3 * s, opacity: 0.3 });
  return out;
};

export const reeds = (x, y, s, p, rand, count = 10, direction = 1) => {
  let out = '';
  for (let i = 0; i < count; i += 1) {
    const bx = x + i * 4.5 * s * direction;
    const hh = (14 + rand() * 24) * s;
    out += line(
      [
        [bx, y],
        [bx + (rand() - 0.5) * 6 * s, y - hh * 0.55],
        [bx + (rand() - 0.3) * 10 * s, y - hh]
      ],
      { color: i % 3 ? p.leafDeep : p.leaf, width: 1.2 * s, opacity: 0.65, rand }
    );
    if (rand() > 0.6) {
      out += `<ellipse cx="${round(bx + (rand() - 0.3) * 10 * s)}" cy="${round(y - hh)}" rx="${round(1.4 * s)}" ry="${round(3.6 * s)}" fill="${p.warmDeep}" fill-opacity="0.65"/>`;
    }
  }
  return out;
};

// ---------------------------------------------------------------- people

export const person = (
  x,
  baseY,
  s,
  p,
  { pose = 'stand', accessory = null, shirt = null, pants = null, hair = true, skin = false, hat = false } = {}
) => {
  const shirtColor = shirt || p.ink;
  const pantsColor = pants || (shirt ? p.inkSoft : p.ink);
  const headR = 6.6 * s;
  const hipY = baseY - 36 * s;
  const shoulderY = baseY - 62 * s;
  const headY = shoulderY - headR - 2.5 * s;
  let out = '';
  let legs = [
    [[x - 3 * s, hipY], [x - 4 * s, baseY - 1.5 * s]],
    [[x + 3 * s, hipY], [x + 4 * s, baseY - 1.5 * s]]
  ];
  let arms = [
    [[x - 5 * s, shoulderY + 3 * s], [x - 9 * s, hipY - 2 * s]],
    [[x + 5 * s, shoulderY + 3 * s], [x + 9 * s, hipY - 2 * s]]
  ];
  if (pose === 'walk') {
    legs = [
      [[x - 2 * s, hipY], [x - 9 * s, baseY - 2 * s]],
      [[x + 2 * s, hipY], [x + 8 * s, baseY - 4 * s]]
    ];
    arms = [
      [[x - 5 * s, shoulderY + 4 * s], [x - 9 * s, hipY + 4 * s]],
      [[x + 5 * s, shoulderY + 4 * s], [x + 8 * s, hipY - 8 * s]]
    ];
  } else if (pose === 'sit') {
    legs = [
      [[x - 4 * s, hipY], [x - 11 * s, hipY + 4 * s], [x - 9 * s, baseY - 2 * s]],
      [[x + 4 * s, hipY], [x + 11 * s, hipY + 4 * s], [x + 9 * s, baseY - 2 * s]]
    ];
    arms = [
      [[x - 6 * s, shoulderY + 4 * s], [x - 8 * s, hipY + 10 * s]],
      [[x + 6 * s, shoulderY + 4 * s], [x + 8 * s, hipY + 10 * s]]
    ];
  } else if (pose === 'carry') {
    arms = [
      [[x - 5 * s, shoulderY + 4 * s], [x - 10 * s, shoulderY - 4 * s]],
      [[x + 5 * s, shoulderY + 4 * s], [x + 10 * s, shoulderY - 4 * s]]
    ];
  } else if (pose === 'child') {
    return person(x, baseY, s * 0.66, p, { pose: 'stand', accessory, shirt, pants, hair, skin, hat });
  }
  // 影子
  out += `<ellipse cx="${round(x)}" cy="${round(baseY + 1)}" rx="${round(11 * s)}" ry="${round(2.4 * s)}" fill="${p.ink}" fill-opacity="0.16"/>`;
  // 腿
  for (const leg of legs) {
    out += line(leg, { color: pantsColor, width: 3.6 * s, opacity: 0.95, rand: mulberry32(Math.round(x + 1)) });
  }
  // 躯干
  out += poly(
    [
      [x - 6 * s, shoulderY],
      [x + 6 * s, shoulderY],
      [x + 5.4 * s, hipY + 1 * s],
      [x - 5.4 * s, hipY + 1 * s]
    ],
    shirtColor,
    { amp: 0.8, rand: mulberry32(Math.round(x + 2)) }
  );
  if (pose === 'sit') {
    out += poly(
      [
        [x - 6 * s, hipY - 2 * s],
        [x + 6 * s, hipY - 2 * s],
        [x + 9 * s, hipY + 4 * s],
        [x - 9 * s, hipY + 4 * s]
      ],
      pantsColor,
      { amp: 0.8, rand: mulberry32(Math.round(x + 3)) }
    );
  }
  // 手臂
  for (const arm of arms) {
    out += line(arm, { color: shirtColor, width: 2.2 * s, opacity: 0.95, rand: mulberry32(Math.round(x + 4)) });
  }
  // 头
  out += `<circle cx="${round(x)}" cy="${round(headY)}" r="${round(headR)}" fill="${skin ? p.skin : p.ink}"/>`;
  if (skin) {
    out += `<path d="M ${round(x - headR)} ${round(headY - headR * 0.12)} Q ${round(x)} ${round(headY - headR * 1.35)} ${round(x + headR)} ${round(headY - headR * 0.12)} Q ${round(x + headR * 0.7)} ${round(headY - headR * 0.55)} ${round(x)} ${round(headY - headR * 0.5)} Q ${round(x - headR * 0.7)} ${round(headY - headR * 0.55)} ${round(x - headR)} ${round(headY - headR * 0.12)} Z" fill="${p.hair}"/>`;
  } else if (hair) {
    out += `<path d="M ${round(x - headR)} ${round(headY - headR * 0.1)} Q ${round(x)} ${round(headY - headR * 1.4)} ${round(x + headR)} ${round(headY - headR * 0.1)} Q ${round(x)} ${round(headY - headR * 0.55)} ${round(x - headR)} ${round(headY - headR * 0.1)} Z" fill="${p.ink}"/>`;
  }
  if (hat) {
    out += `<ellipse cx="${round(x)}" cy="${round(headY - headR * 0.7)}" rx="${round(headR * 1.5)}" ry="${round(headR * 0.32)}" fill="${p.wood}"/>`;
    out += `<rect x="${round(x - headR * 0.7)}" y="${round(headY - headR * 1.35)}" width="${round(headR * 1.4)}" height="${round(headR * 0.7)}" rx="${round(headR * 0.2)}" fill="${p.wood}"/>`;
  }
  if (accessory === 'suitcase') {
    const sx = x + 10 * s;
    out += rect(sx - 5 * s, baseY - 15 * s, 10 * s, 15 * s, p.wood, { amp: 0.8, rand: mulberry32(Math.round(sx)) });
    out += line([[sx, baseY - 15 * s], [sx, baseY - 18 * s], [x + 5 * s, baseY - 22 * s]], { color: p.ink, width: 1.2 * s });
    out += line([[sx - 5 * s, baseY - 10 * s], [sx + 5 * s, baseY - 10 * s]], { color: p.woodDark, width: 0.8, opacity: 0.5 });
  } else if (accessory === 'bag') {
    out += line([[x - 4 * s, shoulderY + 4 * s], [x + 7 * s, hipY + 1 * s]], { color: p.inkSoft, width: 1.4 * s });
    out += rect(x + 5 * s, hipY, 8 * s, 10 * s, p.wood, { amp: 0.8 });
  } else if (accessory === 'stick') {
    out += line([[x + 9 * s, shoulderY + 8 * s], [x + 11 * s, baseY - 2 * s]], { color: p.wood, width: 1.6 * s });
  }
  return out;
};

export const twoHands = (x, baseY, s, p, { adultShirt = null, childShirt = null } = {}) => {
  let out = person(x - 9 * s, baseY, s, p, { pose: 'walk', shirt: adultShirt });
  out += person(x + 11 * s, baseY, s * 0.6, p, { pose: 'stand', shirt: childShirt || p.brick });
  out += line([[x + 1 * s, baseY - 40 * s], [x + 8 * s, baseY - 30 * s]], { color: p.ink, width: 2 * s });
  return out;
};

// ---------------------------------------------------------------- interior & props

export const room = (w, h, p, rand, { floorY = h * 0.78, wallTop = null, window = null, lamp = null } = {}) => {
  let out = rect(0, 0, w, floorY, p.indoorWarm ? p.paper : p.paper, { amp: 0, rand });
  out += rect(0, 0, w, floorY, p.skyMid, { amp: 0, opacity: 0.25, rand });
  out += rect(0, floorY, w, h - floorY, p.wood, { amp: 0.05, rand });
  // 地板缝
  for (let i = 0; i < 6; i += 1) {
    const y = floorY + ((i + 1) * (h - floorY)) / 7;
    out += line([[0, y], [w, y + 2]], { color: p.woodDark, width: 0.8, opacity: 0.25, rand });
  }
  out += rect(0, 0, w, h * 0.08, p.inkSoft, { amp: 0, opacity: 0.12, rand });
  if (window) {
    const { x, y, w: ww, h: wh, night = false } = window;
    out += rect(x - 5, y - 5, ww + 10, wh + 10, p.woodDark, { amp: 0.8 });
    out += `<rect x="${round(x)}" y="${round(y)}" width="${round(ww)}" height="${round(wh)}" fill="${night ? p.skyTop : p.skyLow}" fill-opacity="0.9"/>`;
    out += line([[x + ww / 2, y], [x + ww / 2, y + wh]], { color: p.woodDark, width: 2, opacity: 0.7 });
    out += line([[x, y + wh / 2], [x + ww, y + wh / 2]], { color: p.woodDark, width: 2, opacity: 0.7 });
    out += rect(x - 8, y + wh + 4, ww + 16, 5, p.woodDark, { amp: 0.5 });
  }
  if (lamp) {
    const { x, y } = lamp;
    out += line([[x, 0], [x, y - 14]], { color: p.inkSoft, width: 1.4, opacity: 0.7 });
    out += poly(
      [
        [x - 16, y],
        [x + 16, y],
        [x + 9, y + 13],
        [x - 9, y + 13]
      ],
      p.warm,
      { amp: 0.8, opacity: 0.9 }
    );
    out += `<ellipse cx="${round(x)}" cy="${round(y + 16)}" rx="${round(46)}" ry="${round(30)}" fill="${p.warm}" fill-opacity="0.12"/>`;
  }
  return out;
};

export const table = (x, baseY, w, h, p) => {
  let out = rect(x, baseY - h, w, h, p.wood, { amp: 1 });
  out += rect(x + 3, baseY - h + 2, w - 6, 2, p.highlight, { amp: 0.5, opacity: 0.2 });
  out += line([[x + 6, baseY - h + h], [x + 6, baseY]], { color: p.woodDark, width: 3 });
  out += line([[x + w - 6, baseY - h + h], [x + w - 6, baseY]], { color: p.woodDark, width: 3 });
  return out;
};

export const chair = (x, baseY, s, p) => {
  let out = rect(x - 10 * s, baseY - 24 * s, 20 * s, 2.6 * s, p.wood, { amp: 0.6 });
  out += line([[x - 8 * s, baseY - 24 * s], [x - 8 * s, baseY]], { color: p.woodDark, width: 1.8 * s });
  out += line([[x + 8 * s, baseY - 24 * s], [x + 8 * s, baseY]], { color: p.woodDark, width: 1.8 * s });
  out += line([[x - 8 * s, baseY - 62 * s], [x - 8 * s, baseY - 24 * s]], { color: p.woodDark, width: 1.8 * s });
  out += line([[x - 8 * s, baseY - 58 * s], [x + 8 * s, baseY - 58 * s]], { color: p.woodDark, width: 1.8 * s });
  return out;
};

export const lampDesk = (x, baseY, s, p) => {
  let out = line([[x, baseY], [x, baseY - 30 * s]], { color: p.inkSoft, width: 1.6 * s });
  out += poly(
    [
      [x - 12 * s, baseY - 30 * s],
      [x + 12 * s, baseY - 30 * s],
      [x + 7 * s, baseY - 40 * s],
      [x - 7 * s, baseY - 40 * s]
    ],
    p.warm,
    { amp: 0.6 }
  );
  out += `<ellipse cx="${round(x)}" cy="${round(baseY - 24 * s)}" rx="${round(34 * s)}" ry="${round(20 * s)}" fill="${p.warm}" fill-opacity="0.14"/>`;
  return out;
};

export const laptop = (x, baseY, s, p) => {
  let out = poly(
    [
      [x - 16 * s, baseY],
      [x + 16 * s, baseY],
      [x + 12 * s, baseY - 3 * s],
      [x - 12 * s, baseY - 3 * s]
    ],
    p.inkSoft,
    { amp: 0.6 }
  );
  out += poly(
    [
      [x - 11 * s, baseY - 3 * s],
      [x - 9 * s, baseY - 19 * s],
      [x + 10 * s, baseY - 19 * s],
      [x + 12 * s, baseY - 3 * s]
    ],
    p.ink,
    { amp: 0.6 }
  );
  out += `<rect x="${round(x - 8.5 * s)}" y="${round(baseY - 17.5 * s)}" width="${round(17 * s)}" height="${round(12.5 * s)}" fill="${p.warm}" fill-opacity="0.72"/>`;
  out += `<rect x="${round(x - 8.5 * s)}" y="${round(baseY - 17.5 * s)}" width="${round(17 * s)}" height="${round(12.5 * s)}" fill="${p.highlight}" fill-opacity="0.14"/>`;
  out += `<ellipse cx="${round(x)}" cy="${round(baseY + 2)}" rx="${round(30 * s)}" ry="${round(6 * s)}" fill="${p.warm}" fill-opacity="0.06"/>`;
  return out;
};

export const monitor = (x, baseY, s, p) => {
  let out = rect(x - 5 * s, baseY - 3 * s, 10 * s, 3 * s, p.inkSoft, { amp: 0.4 });
  out += rect(x - 1.5 * s, baseY - 13 * s, 3 * s, 10 * s, p.inkSoft, { amp: 0.3 });
  out += rect(x - 17 * s, baseY - 32 * s, 34 * s, 20 * s, p.ink, { amp: 0.6 });
  out += `<rect x="${round(x - 15.5 * s)}" y="${round(baseY - 30.5 * s)}" width="${round(31 * s)}" height="${round(17 * s)}" fill="${p.warm}" fill-opacity="0.62"/>`;
  out += `<rect x="${round(x - 15.5 * s)}" y="${round(baseY - 30.5 * s)}" width="${round(31 * s)}" height="${round(17 * s)}" fill="${p.skyTop}" fill-opacity="0.3"/>`;
  // 屏幕上抽象代码行
  for (let i = 0; i < 4; i += 1) {
    out += line([[x - 12 * s, baseY - 27 * s + i * 3.4 * s], [x - 4 * s - (i % 2) * 4 * s, baseY - 27 * s + i * 3.4 * s]], {
      color: p.inkSoft,
      width: 1 * s,
      opacity: 0.25
    });
  }
  return out;
};

export const books = (x, baseY, s, p) => {
  let out = '';
  const colors = [p.brick, p.leafDeep, p.wood, p.skyTop];
  for (let i = 0; i < 4; i += 1) {
    out += rect(x + i * 9 * s, baseY - (3 + i * 2.2) * s, 8 * s, 2.6 * s, colors[i % colors.length], { amp: 0.4 });
  }
  return out;
};

export const cup = (x, baseY, s, p) => {
  let out = poly(
    [
      [x - 4 * s, baseY - 7 * s],
      [x + 4 * s, baseY - 7 * s],
      [x + 3 * s, baseY],
      [x - 3 * s, baseY]
    ],
    p.paper,
    { amp: 0.4 }
  );
  out += `<ellipse cx="${round(x)}" cy="${round(baseY - 7 * s)}" rx="${round(4 * s)}" ry="${round(1.2 * s)}" fill="${p.warmDeep}" fill-opacity="0.7"/>`;
  out += steam(x, baseY - 9 * s, 0.55, p, mulberry32(Math.round(x)));
  return out;
};

export const steam = (x, y, s, p, rand) => {
  let out = '';
  for (let i = 0; i < 3; i += 1) {
    out += curve(
      [
        [x + i * 4 * s, y],
        [x + i * 4 * s + (rand() - 0.5) * 5 * s, y - 10 * s],
        [x + i * 4 * s + (rand() - 0.5) * 8 * s, y - 20 * s]
      ],
      { color: p.highlight, width: 1.8 * s, opacity: 0.35, rand }
    );
  }
  return out;
};

export const bowlStack = (x, baseY, s, p) => {
  let out = '';
  for (let i = 0; i < 4; i += 1) {
    out += `<ellipse cx="${round(x)}" cy="${round(baseY - i * 2.6 * s)}" rx="${round(8 * s)}" ry="${round(2.2 * s)}" fill="${p.paper}" stroke="${p.inkSoft}" stroke-width="0.6" stroke-opacity="0.35"/>`;
  }
  return out;
};

export const stove = (x, baseY, s, p, rand) => {
  let out = rect(x - 12 * s, baseY - 18 * s, 24 * s, 18 * s, p.inkSoft, { amp: 1 });
  out += `<ellipse cx="${round(x)}" cy="${round(baseY - 18 * s)}" rx="${round(11 * s)}" ry="${round(3 * s)}" fill="${p.woodDark}"/>`;
  out += `<ellipse cx="${round(x)}" cy="${round(baseY - 18 * s)}" rx="${round(6 * s)}" ry="${round(1.8 * s)}" fill="${p.warm}" fill-opacity="0.8"/>`;
  out += steam(x, baseY - 21 * s, 0.8, p, rand);
  return out;
};

export const wok = (x, baseY, s, p) => {
  let out = `<path d="M ${round(x - 14 * s)} ${round(baseY - 8 * s)} Q ${round(x)} ${round(baseY + 6 * s)} ${round(x + 14 * s)} ${round(baseY - 8 * s)} Z" fill="${p.ink}"/>`;
  out += `<ellipse cx="${round(x)}" cy="${round(baseY - 8 * s)}" rx="${round(14 * s)}" ry="${round(3.4 * s)}" fill="${p.inkSoft}"/>`;
  out += steam(x, baseY - 10 * s, 1, p, mulberry32(Math.round(x)));
  return out;
};

// ---------------------------------------------------------------- vehicles & city

export const cityBlocks = (x, baseY, w, h, p, rand, { count = 6, maxH = 160 } = {}) => {
  let out = '';
  for (let i = 0; i < count; i += 1) {
    const bw = w / count - 8 + rand() * 6;
    const bh = maxH * (0.35 + rand() * 0.65);
    const bx = x + i * (w / count);
    out += rect(bx, baseY - bh, bw, bh, p.farDeep, { amp: 1.4, opacity: 0.5, rand });
    for (let j = 0; j < 4; j += 1) {
      out += `<rect x="${round(bx + 6 + (j % 2) * 14)}" y="${round(baseY - bh + 12 + Math.floor(j / 2) * 20)}" width="7" height="9" fill="${p.warm}" fill-opacity="${round(0.12 + rand() * 0.3)}"/>`;
    }
  }
  return out;
};

export const bus = (x, baseY, s, p, rand) => {
  let out = rect(x, baseY - 46 * s, 150 * s, 42 * s, p.paper, { amp: 1.2 });
  out += rect(x, baseY - 46 * s, 150 * s, 42 * s, p.warm, { amp: 1.2, opacity: 0.1 });
  out += rect(x + 6 * s, baseY - 38 * s, 136 * s, 18 * s, p.skyTop, { amp: 0.8 });
  for (let i = 0; i < 2; i += 1) {
    out += rect(x + 30 + i * 92 * s, baseY - 36 * s, 26 * s, 13 * s, p.warm, { amp: 0.5, opacity: 0.6 });
  }
  out += `<circle cx="${round(x + 32 * s)}" cy="${round(baseY - 2 * s)}" r="${round(10 * s)}" fill="${p.ink}"/>`;
  out += `<circle cx="${round(x + 118 * s)}" cy="${round(baseY - 2 * s)}" r="${round(10 * s)}" fill="${p.ink}"/>`;
  out += `<circle cx="${round(x + 32 * s)}" cy="${round(baseY - 2 * s)}" r="${round(4 * s)}" fill="${p.paper}"/>`;
  out += `<circle cx="${round(x + 118 * s)}" cy="${round(baseY - 2 * s)}" r="${round(4 * s)}" fill="${p.paper}"/>`;
  return out;
};

export const trainWindow = (x, y, w, h, p, rand, { night = false } = {}) => {
  let out = rect(x - 8, y - 8, w + 16, h + 16, p.woodDark, { amp: 0.8 });
  out += rect(x, y, w, h, night ? p.skyTop : p.skyMid, { amp: 0.8 });
  // 窗外掠过的田野线条
  for (let i = 0; i < 6; i += 1) {
    out += line([[x + 4, y + h * 0.55 + i * 8], [x + w - 4, y + h * 0.52 + i * 7]], {
      color: p.fieldDeep,
      width: 1,
      opacity: 0.3,
      rand
    });
  }
  out += `<circle cx="${round(x + w * 0.8)}" cy="${round(y + h * 0.22)}" r="${round(w * 0.06)}" fill="${p.sun}" fill-opacity="0.8"/>`;
  return out;
};

export const factoryGate = (x, baseY, w, s, p, rand) => {
  let out = rect(x, baseY - 90 * s, w, 90 * s, p.farDeep, { amp: 1.5, opacity: 0.45 });
  out += rect(x + 18 * s, baseY - 66 * s, w - 36 * s, 66 * s, p.inkSoft, { amp: 1.2, opacity: 0.6 });
  out += rect(x + w * 0.4, baseY - 50 * s, w * 0.2, 50 * s, p.warm, { amp: 0.8, opacity: 0.25 });
  out += line([[x + w * 0.1, baseY - 82 * s], [x + w * 0.1, baseY]], { color: p.ink, width: 2 * s, opacity: 0.4 });
  out += line([[x + w * 0.9, baseY - 82 * s], [x + w * 0.9, baseY]], { color: p.ink, width: 2 * s, opacity: 0.4 });
  return out;
};

export const shelves = (x, y, w, h, p, rand, { rows = 3 } = {}) => {
  let out = rect(x, y, w, h, p.woodDark, { amp: 1 });
  for (let r = 0; r < rows; r += 1) {
    const ry = y + ((r + 1) * h) / (rows + 1);
    out += line([[x, ry], [x + w, ry]], { color: p.wood, width: 3, opacity: 0.8 });
    for (let c = 0; c < 4; c += 1) {
      const bx = x + 8 + c * (w - 16) / 4 + rand() * 4;
      const bw = (w - 24) / 4 - rand() * 6;
      const bh = 10 + rand() * 12;
      out += rect(bx, ry - bh, bw, bh, p.paper, { amp: 0.6, opacity: 0.85 });
      out += line([[bx + 2, ry - bh + 3], [bx + bw - 2, ry - bh + 3]], { color: p.inkSoft, width: 0.7, opacity: 0.3 });
    }
  }
  return out;
};

export const box = (x, baseY, w, h, p, rand) => {
  let out = rect(x, baseY - h, w, h, p.warmDeep, { amp: 0.8, opacity: 0.85 });
  out += line([[x + 3, baseY - h + 3], [x + w - 3, baseY - h + 3]], { color: p.inkSoft, width: 1, opacity: 0.25 });
  out += line([[x + w / 2, baseY - h + 3], [x + w / 2, baseY - 3]], { color: p.inkSoft, width: 1.2, opacity: 0.22 });
  return out;
};

export const hospitalCorridor = (w, h, p, rand) => {
  let out = rect(0, 0, w, h, p.paper, { amp: 0, rand });
  out += rect(0, 0, w, h * 0.72, p.skyMid, { amp: 0, opacity: 0.3, rand });
  // 地砖
  out += rect(0, h * 0.72, w, h * 0.28, p.field, { amp: 0, opacity: 0.35, rand });
  for (let i = 0; i < 5; i += 1) {
    out += line([[i * (w / 4), h * 0.72], [w * 0.25 + i * (w / 4) - w * 0.06, h]], { color: p.inkSoft, width: 1, opacity: 0.12, rand });
  }
  // 天花灯
  for (let i = 0; i < 3; i += 1) {
    out += rect(w * (0.22 + i * 0.24), 0, w * 0.12, 8, p.warm, { amp: 0.4, opacity: 0.8 });
    out += `<ellipse cx="${round(w * (0.28 + i * 0.24))}" cy="${round(h * 0.12)}" rx="${round(w * 0.1)}" ry="${round(h * 0.06)}" fill="${p.highlight}" fill-opacity="0.18"/>`;
  }
  // 门
  out += rect(w * 0.44, h * 0.28, w * 0.16, h * 0.44, p.woodDark, { amp: 1 });
  out += rect(w * 0.455, h * 0.3, w * 0.13, h * 0.4, p.inkSoft, { amp: 0.8 });
  out += `<rect x="${round(w * 0.47)}" y="${round(h * 0.33)}" width="${round(w * 0.1)}" height="${round(h * 0.18)}" fill="${p.warm}" fill-opacity="0.55"/>`;
  // 长椅
  out += rect(w * 0.08, h * 0.62, w * 0.24, 6, p.wood, { amp: 0.8 });
  out += line([[w * 0.1, h * 0.62], [w * 0.1, h * 0.7]], { color: p.woodDark, width: 2 });
  out += line([[w * 0.3, h * 0.62], [w * 0.3, h * 0.7]], { color: p.woodDark, width: 2 });
  return out;
};

export const weddingCanopy = (w, h, p, rand) => {
  let out = '';
  // 院子与房子
  out += rect(0, h * 0.28, w, h * 0.72, p.paper, { amp: 0, rand });
  out += house(w * 0.06, h * 0.62, w * 0.34, h * 0.3, p, rand, { windows: 2, lit: true, chimney: false });
  out += house(w * 0.62, h * 0.6, w * 0.3, h * 0.28, p, rand, { windows: 2, lit: false, chimney: false });
  // 红棚
  out += poly(
    [
      [w * 0.12, h * 0.28],
      [w * 0.5, h * 0.16],
      [w * 0.88, h * 0.28],
      [w * 0.9, h * 0.34],
      [w * 0.5, h * 0.23],
      [w * 0.1, h * 0.34]
    ],
    p.brick,
    { amp: 1.5, rand }
  );
  out += line([[w * 0.12, h * 0.28], [w * 0.12, h * 0.6]], { color: p.woodDark, width: 3, opacity: 0.7 });
  out += line([[w * 0.88, h * 0.28], [w * 0.88, h * 0.6]], { color: p.woodDark, width: 3, opacity: 0.7 });
  out += rect(w * 0.12, h * 0.58, w * 0.76, h * 0.26, p.paper, { amp: 1, opacity: 0.5, rand });
  // 圆桌与蒸汽
  for (let i = 0; i < 3; i += 1) {
    const tx = w * (0.24 + i * 0.26);
    out += `<ellipse cx="${round(tx)}" cy="${round(h * 0.7)}" rx="${round(w * 0.09)}" ry="${round(h * 0.025)}" fill="${p.paper}" stroke="${p.wood}" stroke-width="2"/>`;
    out += line([[tx, h * 0.7], [tx, h * 0.8]], { color: p.woodDark, width: 3 });
    out += steam(tx - 12, h * 0.68, 0.8, p, mulberry32(i + 30));
  }
  // 鞭炮屑
  for (let i = 0; i < 26; i += 1) {
    out += `<rect x="${round(w * (0.1 + rand() * 0.8))}" y="${round(h * (0.78 + rand() * 0.18))}" width="${round(2 + rand() * 4)}" height="${round(1 + rand() * 2)}" fill="${p.brick}" fill-opacity="${round(0.4 + rand() * 0.4)}" transform="rotate(${round(rand() * 60 - 30)} ${round(w * 0.5)} ${round(h * 0.8)})"/>`;
  }
  return out;
};

// ---------------------------------------------------------------- extra props

export const fence = (x, baseY, w, h, p, rand) => {
  let out = '';
  const posts = Math.max(2, Math.round(w / 26));
  for (let i = 0; i <= posts; i += 1) {
    const px = x + (i * w) / posts;
    out += line([[px, baseY], [px, baseY - h]], { color: p.wood, width: 2.2, opacity: 0.85, rand });
  }
  out += line([[x, baseY - h * 0.72], [x + w, baseY - h * 0.7]], { color: p.wood, width: 2, opacity: 0.75, rand });
  out += line([[x, baseY - h * 0.38], [x + w, baseY - h * 0.36]], { color: p.wood, width: 2, opacity: 0.7, rand });
  return out;
};

export const haystack = (x, baseY, s, p, rand) => {
  let out = poly(
    [
      [x - 34 * s, baseY],
      [x - 26 * s, baseY - 30 * s],
      [x, baseY - 44 * s],
      [x + 26 * s, baseY - 30 * s],
      [x + 34 * s, baseY]
    ],
    p.warmDeep,
    { amp: 2.4, opacity: 0.75, rand }
  );
  out += hatch(x - 26 * s, baseY - 34 * s, 52 * s, 30 * s, p.wood, rand, { rows: 8, length: 9 * s, opacity: 0.25 });
  return out;
};

export const clothesline = (x1, x2, y, p, rand, { items = 3 } = {}) => {
  let out = line([[x1, y], [(x1 + x2) / 2, y + 8], [x2, y]], { color: p.inkSoft, width: 1.1, opacity: 0.5, rand });
  for (let i = 0; i < items; i += 1) {
    const t = (i + 0.7) / (items + 0.4);
    const px = x1 + (x2 - x1) * t;
    const py = y + 8 - Math.sin(t * Math.PI) * 8;
    const ww = 18 + rand() * 12;
    const hh = 26 + rand() * 16;
    out += poly(
      [
        [px - ww / 2, py],
        [px + ww / 2, py],
        [px + ww / 2 - 2, py + hh],
        [px - ww / 2 + 2, py + hh]
      ],
      i % 2 ? p.paper : p.brick,
      { amp: 1.4, opacity: 0.45, rand }
    );
  }
  return out;
};

export const streetLamp = (x, baseY, s, p, { on = true } = {}) => {
  let out = line([[x, baseY], [x, baseY - 78 * s], [x + 16 * s, baseY - 84 * s]], { color: p.inkSoft, width: 2.6 * s, opacity: 0.8 });
  out += rect(x + 10 * s, baseY - 88 * s, 14 * s, 6 * s, p.ink, { amp: 0.4 });
  if (on) {
    out += `<ellipse cx="${round(x + 17 * s)}" cy="${round(baseY - 82 * s)}" rx="${round(14 * s)}" ry="${round(9 * s)}" fill="${p.warm}" fill-opacity="0.75"/>`;
    out += `<ellipse cx="${round(x + 17 * s)}" cy="${round(baseY - 66 * s)}" rx="${round(44 * s)}" ry="${round(50 * s)}" fill="${p.warm}" fill-opacity="0.08" filter="url(#soft)"/>`;
  }
  return out;
};

export const powerLines = (points, p, rand, { color = null, opacity = 0.5 } = {}) => {
  let out = '';
  const stroke = color || p.inkSoft;
  for (let i = 0; i < points.length - 1; i += 1) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    out += curve(
      [
        [x1, y1],
        [(x1 + x2) / 2, (y1 + y2) / 2 + 10],
        [x2, y2]
      ],
      { color: stroke, width: 1, opacity, rand }
    );
  }
  return out;
};

export const windowFrame = (x, y, w, h, p, rand, { night = false, cross = true } = {}) => {
  let out = rect(x - 6, y - 6, w + 12, h + 12, p.woodDark, { amp: 0.8, rand });
  out += `<rect x="${round(x)}" y="${round(y)}" width="${round(w)}" height="${round(h)}" fill="${night ? p.skyTop : p.skyLow}" fill-opacity="0.9"/>`;
  if (!night) {
    out += `<circle cx="${round(x + w * 0.72)}" cy="${round(y + h * 0.24)}" r="${round(w * 0.08)}" fill="${p.sun}" fill-opacity="0.7"/>`;
  } else {
    out += `<circle cx="${round(x + w * 0.72)}" cy="${round(y + h * 0.24)}" r="${round(w * 0.06)}" fill="${p.sun}" fill-opacity="0.8"/>`;
  }
  if (cross) {
    out += line([[x + w / 2, y], [x + w / 2, y + h]], { color: p.woodDark, width: 2.2, opacity: 0.7 });
    out += line([[x, y + h / 2], [x + w, y + h / 2]], { color: p.woodDark, width: 2.2, opacity: 0.7 });
  }
  out += rect(x - 9, y + h + 5, w + 18, 6, p.woodDark, { amp: 0.4 });
  return out;
};

export const crib = (x, baseY, s, p) => {
  let out = rect(x - 34 * s, baseY - 20 * s, 68 * s, 20 * s, p.wood, { amp: 1 });
  out += rect(x - 30 * s, baseY - 46 * s, 60 * s, 26 * s, p.paper, { amp: 1.2, opacity: 0.8 });
  out += line([[x - 34 * s, baseY - 46 * s], [x + 34 * s, baseY - 46 * s]], { color: p.woodDark, width: 3 });
  for (let i = 0; i < 5; i += 1) {
    out += line([[x - 28 * s + i * 14 * s, baseY - 46 * s], [x - 28 * s + i * 14 * s, baseY - 24 * s]], {
      color: p.woodDark,
      width: 1.4,
      opacity: 0.6
    });
  }
  out += line([[x - 30 * s, baseY - 20 * s], [x - 33 * s, baseY]], { color: p.woodDark, width: 2.4 });
  out += line([[x + 30 * s, baseY - 20 * s], [x + 33 * s, baseY]], { color: p.woodDark, width: 2.4 });
  return out;
};

export const sofa = (x, baseY, w, h, p, rand) => {
  let out = rect(x, baseY - h * 0.55, w, h * 0.55, p.leafDeep, { amp: 1.4, opacity: 0.85, rand });
  out += rect(x + 8, baseY - h, w - 16, h * 0.5, p.leafDeep, { amp: 1.6, opacity: 0.9, rand });
  out += rect(x - 8, baseY - h * 0.8, 16, h * 0.8, p.leafDeep, { amp: 1, opacity: 0.9, rand });
  out += rect(x + w - 8, baseY - h * 0.8, 16, h * 0.8, p.leafDeep, { amp: 1, opacity: 0.9, rand });
  out += line([[x + 20, baseY - h + 14], [x + w - 20, baseY - h + 14]], { color: p.highlight, width: 1.4, opacity: 0.16 });
  return out;
};

export const bassinet = (x, baseY, s, p) => {
  let out = poly(
    [
      [x - 40 * s, baseY],
      [x - 34 * s, baseY - 26 * s],
      [x + 34 * s, baseY - 26 * s],
      [x + 40 * s, baseY]
    ],
    p.paper,
    { amp: 1.4, opacity: 0.9 }
  );
  out += `<ellipse cx="${round(x)}" cy="${round(baseY - 24 * s)}" rx="${round(32 * s)}" ry="${round(10 * s)}" fill="${p.warm}" fill-opacity="0.28"/>`;
  out += line([[x - 34 * s, baseY - 20 * s], [x - 42 * s, baseY - 36 * s]], { color: p.woodDark, width: 2 });
  out += line([[x + 34 * s, baseY - 20 * s], [x + 42 * s, baseY - 36 * s]], { color: p.woodDark, width: 2 });
  return out;
};

export const hospitalBed = (x, baseY, s, p) => {
  let out = rect(x - 70 * s, baseY - 34 * s, 140 * s, 12 * s, p.paper, { amp: 0.8 });
  out += `<ellipse cx="${round(x)}" cy="${round(baseY - 34 * s)}" rx="${round(54 * s)}" ry="${round(10 * s)}" fill="${p.highlight}" fill-opacity="0.5"/>`;
  out += line([[x - 64 * s, baseY - 22 * s], [x - 64 * s, baseY]], { color: p.inkSoft, width: 2.4 });
  out += line([[x + 64 * s, baseY - 22 * s], [x + 64 * s, baseY]], { color: p.inkSoft, width: 2.4 });
  out += line([[x - 70 * s, baseY - 46 * s], [x - 70 * s, baseY - 14 * s]], { color: p.inkSoft, width: 2.4 });
  out += line([[x + 70 * s, baseY - 46 * s], [x + 70 * s, baseY - 14 * s]], { color: p.inkSoft, width: 2.4 });
  return out;
};

export const deskRows = (w, h, p, rand, { rows = 3, cols = 4, glow = false } = {}) => {
  let out = '';
  const baseY = h * 0.88;
  for (let r = 0; r < rows; r += 1) {
    const scale = 0.78 + r * 0.16;
    for (let c = 0; c < cols; c += 1) {
      const x = w * (0.16 + c * 0.23) + (r % 2) * 10;
      const y = baseY - (rows - 1 - r) * h * 0.16;
      out += rect(x - 34 * scale, y - 4, 68 * scale, 5, p.wood, { amp: 0.8, rand });
      out += line([[x - 30 * scale, y], [x - 30 * scale, y + 24 * scale]], { color: p.woodDark, width: 2 });
      out += line([[x + 30 * scale, y], [x + 30 * scale, y + 24 * scale]], { color: p.woodDark, width: 2 });
      if (glow) {
        out += rect(x - 12 * scale, y - 12 * scale, 24 * scale, 10 * scale, p.warm, { amp: 0.6, opacity: 0.55 });
      } else {
        out += rect(x - 10 * scale, y - 9 * scale, 20 * scale, 8 * scale, p.paper, { amp: 0.6, opacity: 0.7 });
      }
    }
  }
  return out;
};

export const whiteboard = (x, y, w, h, p, rand) => {
  let out = rect(x - 5, y - 5, w + 10, h + 10, p.woodDark, { amp: 0.6 });
  out += rect(x, y, w, h, p.paper, { amp: 0.4, opacity: 0.75 });
  for (let i = 0; i < 5; i += 1) {
    out += line([[x + 12, y + 18 + i * 14], [x + w * (0.4 + rand() * 0.5), y + 18 + i * 14]], {
      color: p.inkSoft,
      width: 1.2,
      opacity: 0.2
    });
  }
  return out;
};

export const monitorRow = (x, y, count, gap, s, p) => {
  let out = '';
  for (let i = 0; i < count; i += 1) {
    out += monitor(x + i * gap, y, s, p);
  }
  return out;
};

export const forklift = (x, baseY, s, p) => {
  let out = rect(x - 24 * s, baseY - 38 * s, 40 * s, 24 * s, p.warmDeep, { amp: 1.2 });
  out += rect(x + 16 * s, baseY - 62 * s, 6 * s, 60 * s, p.inkSoft, { amp: 0.6 });
  out += line([[x + 22 * s, baseY - 58 * s], [x + 36 * s, baseY - 58 * s]], { color: p.inkSoft, width: 2 });
  out += line([[x + 36 * s, baseY - 58 * s], [x + 36 * s, baseY - 26 * s]], { color: p.inkSoft, width: 2 });
  out += `<circle cx="${round(x - 14 * s)}" cy="${round(baseY - 4 * s)}" r="${round(9 * s)}" fill="${p.ink}"/>`;
  out += `<circle cx="${round(x + 8 * s)}" cy="${round(baseY - 4 * s)}" r="${round(9 * s)}" fill="${p.ink}"/>`;
  return out;
};

export const trainCar = (x, baseY, w, h, p, rand) => {
  let out = rect(x, baseY - h, w, h, p.paper, { amp: 1.2, opacity: 0.9 });
  out += line([[x, baseY - h * 0.62], [x + w, baseY - h * 0.62]], { color: p.inkSoft, width: 2, opacity: 0.4 });
  for (let i = 0; i < 6; i += 1) {
    const wx = x + 14 + i * (w - 28) / 6;
    out += rect(wx, baseY - h * 0.8, (w - 40) / 6, h * 0.28, p.skyTop, { amp: 0.6, opacity: 0.75 });
    out += rect(wx, baseY - h * 0.8, (w - 40) / 6, h * 0.28, p.warm, { amp: 0.6, opacity: 0.12 });
  }
  out += rect(x, baseY - 6, w, 6, p.inkSoft, { amp: 0.5, opacity: 0.7 });
  return out;
};

export const busShelter = (x, baseY, s, p, rand) => {
  let out = rect(x - 60 * s, baseY - 96 * s, 120 * s, 6 * s, p.inkSoft, { amp: 0.8 });
  out += line([[x - 56 * s, baseY - 90 * s], [x - 56 * s, baseY]], { color: p.inkSoft, width: 3 * s });
  out += line([[x + 56 * s, baseY - 90 * s], [x + 56 * s, baseY]], { color: p.inkSoft, width: 3 * s });
  out += rect(x - 56 * s, baseY - 60 * s, 112 * s, 4 * s, p.wood, { amp: 0.6 });
  out += line([[x - 40 * s, baseY - 56 * s], [x - 40 * s, baseY]], { color: p.woodDark, width: 2 });
  out += line([[x + 40 * s, baseY - 56 * s], [x + 40 * s, baseY]], { color: p.woodDark, width: 2 });
  // 站牌（无字）
  out += line([[x + 70 * s, baseY], [x + 70 * s, baseY - 120 * s]], { color: p.inkSoft, width: 2.4 * s });
  out += rect(x + 62 * s, baseY - 146 * s, 18 * s, 26 * s, p.warm, { amp: 0.6, opacity: 0.8 });
  return out;
};

export const movingBoxes = (x, baseY, p, rand, count = 3) => {
  let out = '';
  let offset = 0;
  for (let i = 0; i < count; i += 1) {
    const s = 26 + rand() * 18;
    out += box(x + offset, baseY, s, s * 0.72, p, rand);
    offset += s + 4;
  }
  return out;
};

export const plant = (x, baseY, s, p, rand) => {
  let out = poly(
    [
      [x - 9 * s, baseY],
      [x + 9 * s, baseY],
      [x + 7 * s, baseY - 14 * s],
      [x - 7 * s, baseY - 14 * s]
    ],
    p.brick,
    { amp: 0.8, rand }
  );
  for (let i = 0; i < 5; i += 1) {
    out += line(
      [
        [x, baseY - 14 * s],
        [x + (rand() - 0.5) * 20 * s, baseY - (26 + rand() * 22) * s]
      ],
      { color: i % 2 ? p.leaf : p.leafDeep, width: 2 * s, opacity: 0.8, rand }
    );
  }
  return out;
};

export const cat = (x, baseY, s, p) => {
  let out = `<ellipse cx="${round(x)}" cy="${round(baseY - 6 * s)}" rx="${round(12 * s)}" ry="${round(6 * s)}" fill="${p.inkSoft}"/>`;
  out += `<circle cx="${round(x + 10 * s)}" cy="${round(baseY - 12 * s)}" r="${round(4.4 * s)}" fill="${p.inkSoft}"/>`;
  out += `<path d="M ${round(x + 7 * s)} ${round(baseY - 15 * s)} l ${round(-1 * s)} ${round(-4 * s)} l ${round(3 * s)} ${round(2 * s)} Z" fill="${p.inkSoft}"/>`;
  out += `<path d="M ${round(x + 12 * s)} ${round(baseY - 16 * s)} l ${round(2 * s)} ${round(-4 * s)} l ${round(1.4 * s)} ${round(4 * s)} Z" fill="${p.inkSoft}"/>`;
  out += curve([[x - 12 * s, baseY - 6 * s], [x - 18 * s, baseY - 14 * s], [x - 14 * s, baseY - 20 * s]], {
    color: p.inkSoft,
    width: 1.6 * s
  });
  return out;
};

export const profileBust = (
  w,
  h,
  p,
  rand,
  { facing = 'right', skin = null, hairStyle = 'short', collar = null, glasses = false, cloth = null, scale = 1 } = {}
) => {
  const dir = facing === 'right' ? 1 : -1;
  const cx = w / 2;
  const cy = h * 0.34;
  const R = w * 0.155 * scale;
  const skinTone = skin || p.skin;
  const coat = cloth || p.ink;
  const headTop = cy - R;
  let out = '';
  // 背景圆形、细线与斑点
  out += `<circle cx="${round(cx)}" cy="${round(h * 0.42)}" r="${round(w * 0.34)}" fill="${p.brick}" fill-opacity="0.1"/>`;
  out += `<circle cx="${round(cx)}" cy="${round(h * 0.42)}" r="${round(w * 0.295)}" fill="none" stroke="${p.inkSoft}" stroke-width="1" stroke-opacity="0.16"/>`;
  out += `<circle cx="${round(cx)}" cy="${round(h * 0.42)}" r="${round(w * 0.245)}" fill="none" stroke="${p.inkSoft}" stroke-width="0.7" stroke-opacity="0.12"/>`;
  for (let i = 0; i < 9; i += 1) {
    const ang = (Math.PI * 2 * i) / 9 + 0.3;
    out += `<circle cx="${round(cx + Math.cos(ang) * w * 0.33)}" cy="${round(h * 0.42 + Math.sin(ang) * h * 0.255)}" r="${round(1.4 + rand())}" fill="${p.inkSoft}" fill-opacity="0.28"/>`;
  }
  // 肩与外套
  const shoulderY = h * 0.64;
  const neckBase = h * 0.575;
  const leftX = cx - w * 0.36;
  const rightX = cx + w * 0.36;
  out += `<path d="M ${round(leftX)} ${round(h * 0.98)}
    C ${round(leftX + 8)} ${round(h * 0.79)} ${round(cx - w * 0.21)} ${round(shoulderY)} ${round(cx - w * 0.1)} ${round(neckBase)}
    L ${round(cx + w * 0.1)} ${round(neckBase)}
    C ${round(cx + w * 0.21)} ${round(shoulderY)} ${round(rightX - 8)} ${round(h * 0.79)} ${round(rightX)} ${round(h * 0.98)}
    Z" fill="${coat}"/>`;
  // 衣领
  out += `<path d="M ${round(cx - w * 0.095)} ${round(neckBase - 2)} L ${round(cx - w * 0.16)} ${round(h * 0.72)} L ${round(cx - w * 0.02)} ${round(h * 0.79)}" fill="none" stroke="${p.paper}" stroke-width="2.2" stroke-opacity="0.16"/>`;
  out += `<path d="M ${round(cx + w * 0.095)} ${round(neckBase - 2)} L ${round(cx + w * 0.16)} ${round(h * 0.72)} L ${round(cx + w * 0.02)} ${round(h * 0.79)}" fill="none" stroke="${p.paper}" stroke-width="2.2" stroke-opacity="0.16"/>`;
  out += hatch(leftX + 30, shoulderY + 40, w * 0.22, h * 0.24, p.highlight, rand, { rows: 9, length: 14, opacity: 0.1 });
  out += hatch(rightX - w * 0.25, shoulderY + 40, w * 0.2, h * 0.24, p.highlight, rand, { rows: 9, length: 14, opacity: 0.08 });
  // 脖子
  out += `<path d="M ${round(cx - R * 0.36)} ${round(cy + R * 0.38)}
    L ${round(cx - R * 0.4)} ${round(neckBase + 6)}
    L ${round(cx + R * 0.26)} ${round(neckBase + 6)}
    L ${round(cx + R * 0.16)} ${round(cy + R * 0.46)}
    Z" fill="${skinTone}" fill-opacity="0.94"/>`;
  out += `<path d="M ${round(cx - R * 0.36)} ${round(cy + R * 0.4)} L ${round(cx + R * 0.1)} ${round(cy + R * 0.58)} L ${round(cx + R * 0.2)} ${round(neckBase + 4)} L ${round(cx - R * 0.36)} ${round(neckBase + 4)} Z" fill="${p.ink}" fill-opacity="0.12"/>`;
  // 侧脸
  const facePath = `M ${round(cx - dir * R * 0.8)} ${round(cy - R * 0.38)}
    C ${round(cx - dir * R * 0.86)} ${round(cy - R * 0.82)} ${round(cx - dir * R * 0.38)} ${round(cy - R * 1.02)} ${round(cx + dir * R * 0.08)} ${round(cy - R)}
    C ${round(cx + dir * R * 0.52)} ${round(cy - R * 0.98)} ${round(cx + dir * R * 0.74)} ${round(cy - R * 0.72)} ${round(cx + dir * R * 0.74)} ${round(cy - R * 0.5)}
    C ${round(cx + dir * R * 0.74)} ${round(cy - R * 0.42)} ${round(cx + dir * R * 0.76)} ${round(cy - R * 0.36)} ${round(cx + dir * R * 0.8)} ${round(cy - R * 0.3)}
    L ${round(cx + dir * R * 0.9)} ${round(cy - R * 0.18)}
    L ${round(cx + dir * R * 0.79)} ${round(cy - R * 0.13)}
    L ${round(cx + dir * R * 0.83)} ${round(cy - R * 0.08)}
    L ${round(cx + dir * R * 0.76)} ${round(cy - R * 0.03)}
    L ${round(cx + dir * R * 0.81)} ${round(cy + R * 0.04)}
    C ${round(cx + dir * R * 0.77)} ${round(cy + R * 0.14)} ${round(cx + dir * R * 0.68)} ${round(cy + R * 0.24)} ${round(cx + dir * R * 0.56)} ${round(cy + R * 0.3)}
    C ${round(cx + dir * R * 0.4)} ${round(cy + R * 0.45)} ${round(cx + dir * R * 0.14)} ${round(cy + R * 0.5)} ${round(cx - dir * R * 0.04)} ${round(cy + R * 0.5)}
    C ${round(cx - dir * R * 0.4)} ${round(cy + R * 0.5)} ${round(cx - dir * R * 0.68)} ${round(cy + R * 0.3)} ${round(cx - dir * R * 0.78)} ${round(cy + R * 0.05)}
    Z`;
  out += `<path d="${facePath}" fill="${skinTone}"/>`;
  // 面部淡影（鼻下、下颌）
  out += wash(cx + dir * R * 0.52, cy + R * 0.12, R * 0.28, R * 0.34, p.ink, 0.08);
  out += wash(cx + dir * R * 0.62, cy - R * 0.42, R * 0.24, R * 0.14, p.highlight, 0.18);
  // 耳
  out += `<ellipse cx="${round(cx - dir * R * 0.26)}" cy="${round(cy + R * 0.02)}" rx="${round(R * 0.09)}" ry="${round(R * 0.14)}" fill="${skinTone}"/>`;
  out += `<path d="M ${round(cx - dir * R * 0.28)} ${round(cy - R * 0.05)} q ${round(dir * R * 0.08)} ${round(R * 0.1)} 0 ${round(R * 0.18)}" fill="none" stroke="${p.ink}" stroke-width="1" stroke-opacity="0.22"/>`;
  // 头发
  if (hairStyle === 'bun') {
    out += `<circle cx="${round(cx - dir * R * 0.92)}" cy="${round(cy - R * 0.5)}" r="${round(R * 0.28)}" fill="${p.hair}"/>`;
  }
  if (hairStyle === 'long') {
    out += `<path d="M ${round(cx - dir * R * 0.8)} ${round(cy - R * 0.3)}
      C ${round(cx - dir * R * 1.05)} ${round(cy + R * 0.4)} ${round(cx - dir * R * 0.9)} ${round(h * 0.62)} ${round(cx - dir * R * 0.66)} ${round(h * 0.7)}
      L ${round(cx - dir * R * 0.34)} ${round(h * 0.7)}
      C ${round(cx - dir * R * 0.56)} ${round(h * 0.58)} ${round(cx - dir * R * 0.56)} ${round(cy + R * 0.2)} ${round(cx - dir * R * 0.5)} ${round(cy - R * 0.3)}
      Z" fill="${p.hair}"/>`;
  }
  const hairTop = hairStyle === 'child' ? R * 1.04 : R * 1.0;
  out += `<path d="M ${round(cx - dir * R * 0.84)} ${round(cy - R * 0.16)}
    C ${round(cx - dir * R * 0.92)} ${round(cy - R * 0.78)} ${round(cx - dir * R * 0.42)} ${round(cy - hairTop * 1.02)} ${round(cx + dir * R * 0.04)} ${round(cy - hairTop)}
    C ${round(cx + dir * R * 0.5)} ${round(cy - hairTop * 0.98)} ${round(cx + dir * R * 0.7)} ${round(cy - R * 0.76)} ${round(cx + dir * R * 0.66)} ${round(cy - R * 0.56)}
    C ${round(cx + dir * R * 0.5)} ${round(cy - R * 0.72)} ${round(cx + dir * R * 0.2)} ${round(cy - R * 0.8)} ${round(cx - dir * R * 0.1)} ${round(cy - R * 0.76)}
    C ${round(cx - dir * R * 0.45)} ${round(cy - R * 0.7)} ${round(cx - dir * R * 0.66)} ${round(cy - R * 0.46)} ${round(cx - dir * R * 0.72)} ${round(cy - R * 0.18)}
    Z" fill="${p.hair}"/>`;
  // 发丝
  out += hatch(cx - R * 0.55, cy - R * 0.92, R * 0.9, R * 0.38, p.highlight, rand, { rows: 6, length: R * 0.16, opacity: 0.1 });
  if (hairStyle === 'child') {
    out += `<path d="M ${round(cx + dir * R * 0.56)} ${round(cy - R * 0.9)} l ${round(dir * R * 0.12)} ${round(-R * 0.06)} l ${round(-dir * R * 0.02)} ${round(R * 0.12)} Z" fill="${p.brick}"/>`;
  }
  if (glasses) {
    const lensX = cx + dir * R * 0.4;
    const lensY = cy - R * 0.12;
    out += `<circle cx="${round(lensX)}" cy="${round(lensY)}" r="${round(R * 0.23)}" fill="none" stroke="${p.ink}" stroke-width="3" stroke-opacity="0.8"/>`;
    out += line(
      [
        [lensX - dir * R * 0.23, lensY - R * 0.02],
        [cx - dir * R * 0.56, lensY - R * 0.12]
      ],
      { color: p.ink, width: 2, opacity: 0.6 }
    );
    out += line(
      [
        [lensX - dir * R * 0.2, lensY - R * 0.18],
        [cx + dir * R * 0.05, lensY - R * 0.3]
      ],
      { color: p.ink, width: 1.4, opacity: 0.45 }
    );
  }
  // 衣物细节
  out += line([[cx - w * 0.03, h * 0.79], [cx - w * 0.05, h * 0.98]], { color: p.ink, width: 1.2, opacity: 0.25 });
  return out;
};

// ---------------------------------------------------------------- filters & washes

export const painterlyDefs = () => `<defs>
  <filter id="rough" x="-8%" y="-8%" width="116%" height="116%">
    <feTurbulence type="fractalNoise" baseFrequency="0.016 0.028" numOctaves="2" seed="8" result="t"/>
    <feDisplacementMap in="SourceGraphic" in2="t" scale="6" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
  <filter id="roughFine" x="-10%" y="-10%" width="120%" height="120%">
    <feTurbulence type="fractalNoise" baseFrequency="0.035 0.05" numOctaves="2" seed="4" result="t"/>
    <feDisplacementMap in="SourceGraphic" in2="t" scale="3.2" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
  <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
    <feGaussianBlur stdDeviation="7"/>
  </filter>
  <filter id="softSmall" x="-30%" y="-30%" width="160%" height="160%">
    <feGaussianBlur stdDeviation="2.4"/>
  </filter>
  <filter id="grain" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="3" stitchTiles="stitch"/>
    <feColorMatrix type="saturate" values="0"/>
  </filter>
</defs>`;

export const rough = (content, mode = 'rough') => `<g filter="url(#${mode})">${content}</g>`;

export const softGlow = (cx, cy, rx, ry, color, opacity = 0.2) =>
  `<ellipse cx="${round(cx)}" cy="${round(cy)}" rx="${round(rx)}" ry="${round(ry)}" fill="${color}" fill-opacity="${opacity}" filter="url(#soft)"/>`;

export const wash = (cx, cy, rx, ry, color, opacity = 0.16) =>
  `<ellipse cx="${round(cx)}" cy="${round(cy)}" rx="${round(rx)}" ry="${round(ry)}" fill="${color}" fill-opacity="${opacity}" filter="url(#softSmall)"/>`;

export const grainOverlay = (w, h, opacity = 0.055) =>
  `<rect width="${w}" height="${h}" filter="url(#grain)" opacity="${opacity}"/>`;

// ---------------------------------------------------------------- paper & finish

export const paperBase = (w, h, p, rand) => {
  let out = `<rect width="${w}" height="${h}" fill="${p.paper}"/>`;
  for (let i = 0; i < 7; i += 1) {
    out += `<ellipse cx="${round(rand() * w)}" cy="${round(rand() * h)}" rx="${round(w * (0.12 + rand() * 0.2))}" ry="${round(h * (0.07 + rand() * 0.13))}" fill="#7a6a52" fill-opacity="${round(0.01 + rand() * 0.018)}"/>`;
  }
  return out;
};

export const grainStrokes = (w, h, rand, color, { count = 80, opacity = 0.06, length = 10 } = {}) => {
  let out = '';
  for (let i = 0; i < count; i += 1) {
    const x = rand() * w;
    const y = rand() * h;
    out += `<line x1="${round(x)}" y1="${round(y)}" x2="${round(x + length * (0.4 + rand()))}" y2="${round(y + (rand() - 0.5) * 2)}" stroke="${color}" stroke-width="${round(0.5 + rand() * 0.7)}" stroke-opacity="${round(opacity * (0.4 + rand()))}" stroke-linecap="round"/>`;
  }
  return out;
};

export const vignette = (w, h, p) => `<defs>
  <radialGradient id="vig" cx="0.5" cy="0.46" r="0.78">
    <stop offset="0.62" stop-color="${p.ink}" stop-opacity="0"/>
    <stop offset="1" stop-color="${p.ink}" stop-opacity="0.1"/>
  </radialGradient>
</defs>
<rect width="${w}" height="${h}" fill="url(#vig)"/>`;

export const frame = (w, h, p) =>
  `<rect x="16" y="16" width="${w - 32}" height="${h - 32}" fill="none" stroke="${p.inkSoft}" stroke-opacity="0.12" stroke-width="1"/>`;

export const svgDoc = (w, h, content) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">${content}</svg>`;
