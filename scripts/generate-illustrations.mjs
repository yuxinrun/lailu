import fs from 'node:fs/promises';
import path from 'node:path';
import {
  mulberry32,
  timePalettes as P,
  paperBase,
  painterlyDefs,
  rough,
  grainOverlay,
  grainStrokes,
  vignette,
  frame,
  svgDoc,
  poly,
  line,
  curve,
  rect,
  hatch,
  softGlow,
  wash,
  band
} from './illustration-kit.mjs';

const OUT = path.resolve('raw-images/generated');

// ================================================================ 物件库
// 统一画法：平涂 + 细墨线 + 一点暖光。所有函数以 (x, baseY, s) 定位。

const O = {};

O.paperSheet = (x, y, s, p, rand, { lines = 4, tilt = -2 } = {}) => {
  let o = `<g transform="rotate(${tilt} ${x} ${y})">`;
  o += poly([[x - 46 * s, y - 34 * s], [x + 42 * s, y - 38 * s], [x + 48 * s, y + 26 * s], [x - 40 * s, y + 30 * s]], p.paper, { amp: 1, rand });
  o += poly([[x - 44 * s, y - 32 * s], [x + 40 * s, y - 36 * s], [x + 44 * s, y + 22 * s], [x - 38 * s, y + 26 * s]], p.paper, { amp: 0.6, opacity: 0.7, rand });
  for (let i = 0; i < lines; i += 1) {
    o += line([[x - 32 * s, y - (20 - i * 11) * s], [x + (30 - (i % 2) * 12) * s, y - (21 - i * 11) * s]], { color: p.inkSoft, width: 0.9, opacity: 0.3, rand });
  }
  o += '</g>';
  return o;
};

O.ticket = (x, y, s, p, rand, { color = null } = {}) => {
  let o = poly([[x - 40 * s, y - 20 * s], [x + 40 * s, y - 20 * s], [x + 40 * s, y + 14 * s], [x - 40 * s, y + 14 * s]], color || p.warm, { amp: 0.8, rand, opacity: 0.9 });
  o += line([[x - 34 * s, y - 12 * s], [x + 20 * s, y - 12 * s]], { color: p.inkSoft, width: 0.9, opacity: 0.35, rand });
  o += line([[x - 34 * s, y - 4 * s], [x + 6 * s, y - 4 * s]], { color: p.inkSoft, width: 0.8, opacity: 0.28, rand });
  o += line([[x - 40 * s, y - 2 * s], [x - 34 * s, y - 2 * s]], { color: p.inkSoft, width: 0.8, opacity: 0.4, dash: '2 2' });
  o += `<circle cx="${x + 30 * s}" cy="${y - 3 * s}" r="${6 * s}" fill="none" stroke="${p.brick}" stroke-width="1.4" stroke-opacity="0.55"/>`;
  return o;
};

O.cup = (x, y, s, p, rand, { fill = null, handle = true } = {}) => {
  let o = poly([[x - 16 * s, y - 22 * s], [x + 16 * s, y - 22 * s], [x + 12 * s, y], [x - 12 * s, y]], fill || p.paper, { amp: 0.8, rand });
  o += `<ellipse cx="${x}" cy="${y - 22 * s}" rx="${16 * s}" ry="${4 * s}" fill="${p.inkSoft}" fill-opacity="0.35"/>`;
  if (handle) o += curve([[x + 15 * s, y - 16 * s], [x + 26 * s, y - 12 * s], [x + 15 * s, y - 6 * s]], { color: p.inkSoft, width: 2 * s, opacity: 0.6, rand });
  o += line([[x - 12 * s, y - 18 * s], [x + 12 * s, y - 18 * s]], { color: p.brick, width: 3 * s, opacity: 0.3 });
  return o;
};

O.glassCup = (x, y, s, p, rand) => {
  let o = poly([[x - 13 * s, y - 26 * s], [x + 13 * s, y - 26 * s], [x + 11 * s, y], [x - 11 * s, y]], p.paper, { amp: 0.6, opacity: 0.5, rand });
  o += rect(x - 9 * s, y - 12 * s, 18 * s, 9 * s, p.leafDeep, { amp: 0.4, opacity: 0.35, rand });
  o += `<ellipse cx="${x}" cy="${y - 26 * s}" rx="${13 * s}" ry="${3.4 * s}" fill="${p.paper}" fill-opacity="0.6"/>`;
  return o;
};

O.bowl = (x, y, s, p, rand, { color = null } = {}) => {
  let o = `<path d="M ${x - 26 * s} ${y - 16 * s} Q ${x} ${y + 10 * s} ${x + 26 * s} ${y - 16 * s} Z" fill="${color || p.paper}"/>`;
  o += `<ellipse cx="${x}" cy="${y - 16 * s}" rx="${26 * s}" ry="${5 * s}" fill="${p.inkSoft}" fill-opacity="0.3"/>`;
  o += curve([[x - 24 * s, y - 14 * s], [x, y + 3 * s], [x + 24 * s, y - 14 * s]], { color: p.brick, width: 1.4 * s, opacity: 0.35, rand });
  return o;
};

O.book = (x, y, s, p, rand, { open = false, color = null } = {}) => {
  let o = '';
  if (open) {
    o += poly([[x - 52 * s, y - 6 * s], [x, y - 14 * s], [x + 52 * s, y - 6 * s], [x + 48 * s, y + 4 * s], [x, y - 4 * s], [x - 48 * s, y + 4 * s]], color || p.paper, { amp: 0.8, rand });
    o += line([[x, y - 14 * s], [x, y - 4 * s]], { color: p.inkSoft, width: 1.2, opacity: 0.4 });
    for (let i = 0; i < 4; i += 1) {
      o += line([[x - 44 * s, y - (2 - i * 0.2) * s + i * 1.2 * s], [x - 10 * s, y - (8 + i * 1.2) * s]], { color: p.inkSoft, width: 0.7, opacity: 0.25 });
      o += line([[x + 10 * s, y - (8 + i * 1.2) * s], [x + 44 * s, y - (2 + i * 0.2) * s + i * 1.2 * s]], { color: p.inkSoft, width: 0.7, opacity: 0.25 });
    }
  } else {
    o += poly([[x - 40 * s, y - 14 * s], [x + 36 * s, y - 16 * s], [x + 40 * s, y + 8 * s], [x - 38 * s, y + 10 * s]], color || p.brick, { amp: 0.8, rand, opacity: 0.9 });
    o += line([[x - 38 * s, y - 8 * s], [x + 36 * s, y - 10 * s]], { color: p.highlight, width: 2 * s, opacity: 0.25 });
    o += line([[x - 38 * s, y - 2 * s], [x + 37 * s, y - 4 * s]], { color: p.highlight, width: 2 * s, opacity: 0.2 });
  }
  return o;
};

O.suitcase = (x, y, s, p, rand, { color = null, tag = true } = {}) => {
  let o = rect(x - 34 * s, y - 58 * s, 68 * s, 58 * s, color || p.wood, { amp: 1.2, rand });
  o += rect(x - 34 * s, y - 58 * s, 68 * s, 8 * s, p.woodDark, { amp: 0.8, rand, opacity: 0.6 });
  o += line([[x - 34 * s, y - 34 * s], [x + 34 * s, y - 34 * s]], { color: p.woodDark, width: 1, opacity: 0.5 });
  o += line([[x - 16 * s, y - 58 * s], [x - 18 * s, y - 68 * s]], { color: p.inkSoft, width: 2.4 * s });
  o += line([[x + 16 * s, y - 58 * s], [x + 18 * s, y - 68 * s]], { color: p.inkSoft, width: 2.4 * s });
  o += line([[x - 18 * s, y - 68 * s], [x + 18 * s, y - 68 * s]], { color: p.inkSoft, width: 2.4 * s });
  if (tag) o += `<rect x="${x + 10 * s}" y="${y - 26 * s}" width="${12 * s}" height="${17 * s}" fill="${p.paper}" fill-opacity="0.85" transform="rotate(8 ${x + 16 * s} ${y - 18 * s})"/>`;
  return o;
};

O.backpack = (x, y, s, p, rand, { color = null } = {}) => {
  let o = poly([[x - 24 * s, y - 46 * s], [x + 24 * s, y - 46 * s], [x + 28 * s, y - 6 * s], [x + 20 * s, y], [x - 20 * s, y], [x - 28 * s, y - 6 * s]], color || p.warmDeep, { amp: 1, rand });
  o += rect(x - 18 * s, y - 24 * s, 36 * s, 16 * s, p.warm, { amp: 0.8, opacity: 0.6 });
  o += curve([[x - 14 * s, y - 46 * s], [x, y - 60 * s], [x + 14 * s, y - 46 * s]], { color: p.inkSoft, width: 2.2 * s, opacity: 0.7 });
  return o;
};

O.hatStraw = (x, y, s, p, rand) => {
  let o = `<ellipse cx="${x}" cy="${y - 4 * s}" rx="${56 * s}" ry="${12 * s}" fill="${p.wood}"/>`;
  o += `<ellipse cx="${x}" cy="${y - 4 * s}" rx="${56 * s}" ry="${12 * s}" fill="none" stroke="${p.woodDark}" stroke-width="1.2" stroke-opacity="0.5"/>`;
  o += `<path d="M ${x - 25 * s} ${y - 8 * s} C ${x - 24 * s} ${y - 34 * s} ${x + 24 * s} ${y - 34 * s} ${x + 25 * s} ${y - 8 * s} Z" fill="${p.wood}"/>`;
  o += `<path d="M ${x - 25 * s} ${y - 8 * s} C ${x - 24 * s} ${y - 34 * s} ${x + 24 * s} ${y - 34 * s} ${x + 25 * s} ${y - 8 * s}" fill="none" stroke="${p.woodDark}" stroke-width="1.2" stroke-opacity="0.5"/>`;
  o += `<ellipse cx="${x}" cy="${y - 8 * s}" rx="${25 * s}" ry="${5 * s}" fill="${p.woodDark}" fill-opacity="0.5"/>`;
  o += line([[x - 23 * s, y - 12 * s], [x + 23 * s, y - 12 * s]], { color: p.brick, width: 3 * s, opacity: 0.5 });
  for (let i = 0; i < 9; i += 1) {
    const a = (Math.PI * 2 * i) / 9;
    o += line([[x + Math.cos(a) * 26 * s, y - 4 * s + Math.sin(a) * 5 * s], [x + Math.cos(a) * 52 * s, y - 4 * s + Math.sin(a) * 11 * s]], { color: p.woodDark, width: 0.7, opacity: 0.28 });
  }
  for (let i = 0; i < 4; i += 1) {
    o += line([[x - 18 * s, y - (24 + i * 4) * s], [x + 18 * s, y - (24 + i * 4) * s]], { color: p.woodDark, width: 0.8, opacity: 0.18 });
  }
  return o;
};

O.cap = (x, y, s, p, rand) => {
  let o = `<path d="M ${x - 26 * s} ${y - 4 * s} Q ${x - 22 * s} ${y - 26 * s} ${x} ${y - 28 * s} Q ${x + 22 * s} ${y - 26 * s} ${x + 24 * s} ${y - 6 * s} Z" fill="${p.leafDeep}"/>`;
  o += `<path d="M ${x + 22 * s} ${y - 8 * s} Q ${x + 34 * s} ${y - 8 * s} ${x + 36 * s} ${y - 3 * s} L ${x + 20 * s} ${y - 3 * s} Z" fill="${p.inkSoft}"/>`;
  o += line([[x - 10 * s, y - 22 * s], [x + 12 * s, y - 22 * s]], { color: p.highlight, width: 1.4 * s, opacity: 0.25 });
  return o;
};

O.glove = (x, y, s, p, rand, { color = null } = {}) => {
  let o = poly([[x - 14 * s, y - 30 * s], [x + 6 * s, y - 34 * s], [x + 16 * s, y - 20 * s], [x + 10 * s, y], [x - 10 * s, y], [x - 18 * s, y - 16 * s]], color || p.inkSoft, { amp: 1.4, rand });
  o += line([[x - 10 * s, y - 30 * s], [x - 22 * s, y - 22 * s], [x - 24 * s, y - 14 * s]], { color: color || p.inkSoft, width: 7 * s });
  o += line([[x - 4 * s, y - 24 * s], [x + 10 * s, y - 26 * s]], { color: p.highlight, width: 1, opacity: 0.15 });
  return o;
};

O.trowel = (x, y, s, p, rand) => {
  let o = poly([[x - 2 * s, y - 4 * s], [x + 20 * s, y - 10 * s], [x + 34 * s, y - 25 * s], [x + 25 * s, y - 8 * s], [x + 8 * s, y + 2 * s]], p.inkSoft, { amp: 0.8, rand });
  o += poly([[x + 1 * s, y - 3 * s], [x + 27 * s, y - 14 * s], [x + 33 * s, y - 24 * s], [x + 20 * s, y - 8 * s]], p.highlight, { amp: 0.6, opacity: 0.12, rand });
  o += rect(x - 30 * s, y - 7 * s, 30 * s, 8 * s, p.wood, { amp: 0.8, rand });
  o += line([[x - 26 * s, y - 3 * s], [x - 2 * s, y - 3 * s]], { color: p.woodDark, width: 1, opacity: 0.4 });
  return o;
};

O.wrench = (x, y, s, p, rand) => {
  let o = line([[x - 28 * s, y - 4 * s], [x + 22 * s, y - 30 * s]], { color: p.inkSoft, width: 7 * s, rand });
  o += `<circle cx="${x + 26 * s}" cy="${y - 33 * s}" r="${8 * s}" fill="none" stroke="${p.inkSoft}" stroke-width="${5 * s}"/>`;
  o += `<circle cx="${x - 32 * s}" cy="${y - 1 * s}" r="${6 * s}" fill="none" stroke="${p.inkSoft}" stroke-width="${4 * s}"/>`;
  return o;
};

O.brick = (x, y, s, p, rand) => {
  let o = rect(x - 28 * s, y - 18 * s, 56 * s, 18 * s, p.brick, { amp: 1.2, rand });
  o += line([[x - 26 * s, y - 9 * s], [x + 26 * s, y - 9 * s]], { color: p.brickDark, width: 0.8, opacity: 0.4 });
  o += line([[x - 4 * s, y - 18 * s], [x - 4 * s, y - 9 * s]], { color: p.brickDark, width: 0.8, opacity: 0.35 });
  o += line([[x + 12 * s, y - 9 * s], [x + 12 * s, y]], { color: p.brickDark, width: 0.8, opacity: 0.35 });
  return o;
};

O.abacus = (x, y, s, p, rand) => {
  let o = rect(x - 44 * s, y - 34 * s, 88 * s, 34 * s, p.wood, { amp: 1, rand });
  for (let i = 0; i < 7; i += 1) {
    const bx = x - 36 * s + i * 12 * s;
    o += line([[bx, y - 30 * s], [bx, y - 4 * s]], { color: p.woodDark, width: 1.2, opacity: 0.6 });
    for (let j = 0; j < 3; j += 1) {
      o += `<circle cx="${bx}" cy="${y - (8 + j * 7) * s}" r="${3 * s}" fill="${j % 2 ? p.brick : p.inkSoft}"/>`;
    }
  }
  o += line([[x - 40 * s, y - 16 * s], [x + 40 * s, y - 16 * s]], { color: p.woodDark, width: 2, opacity: 0.5 });
  return o;
};

O.moneyStack = (x, y, s, p, rand) => {
  let o = '';
  for (let i = 0; i < 4; i += 1) {
    o += rect(x - 30 * s + i * 2 * s, y - 4 * s - i * 5 * s, 60 * s, 5 * s, i % 2 ? p.paper : p.warm, { amp: 0.6, opacity: 0.9 });
    o += line([[x - 26 * s + i * 2 * s, y - 2 * s - i * 5 * s], [x + 26 * s + i * 2 * s, y - 2 * s - i * 5 * s]], { color: p.inkSoft, width: 0.6, opacity: 0.2 });
  }
  o += line([[x - 32 * s, y - 12 * s], [x + 30 * s, y - 12 * s]], { color: p.brick, width: 3 * s, opacity: 0.5 });
  return o;
};

O.bankbook = (x, y, s, p, rand) => {
  let o = poly([[x - 30 * s, y - 24 * s], [x + 28 * s, y - 26 * s], [x + 30 * s, y + 2 * s], [x - 28 * s, y + 4 * s]], p.brick, { amp: 0.8, rand, opacity: 0.85 });
  o += line([[x - 24 * s, y - 16 * s], [x + 22 * s, y - 18 * s]], { color: p.highlight, width: 2, opacity: 0.25 });
  o += line([[x - 24 * s, y - 8 * s], [x + 10 * s, y - 9 * s]], { color: p.highlight, width: 1.4, opacity: 0.2 });
  return o;
};

O.telephone = (x, y, s, p, rand) => {
  let o = rect(x - 34 * s, y - 26 * s, 68 * s, 26 * s, p.inkSoft, { amp: 1, rand });
  o += poly([[x - 30 * s, y - 26 * s], [x - 20 * s, y - 40 * s], [x + 20 * s, y - 40 * s], [x + 30 * s, y - 26 * s]], p.ink, { amp: 0.8, rand });
  o += line([[x - 18 * s, y - 34 * s], [x + 18 * s, y - 34 * s]], { color: p.highlight, width: 3, opacity: 0.2 });
  o += `<circle cx="${x}" cy="${y - 12 * s}" r="${8 * s}" fill="${p.paper}" fill-opacity="0.8"/>`;
  for (let i = 0; i < 3; i += 1) {
    o += `<circle cx="${x - 6 * s + i * 6 * s}" cy="${y - 14 * s}" r="1.4" fill="${p.inkSoft}"/>`;
  }
  o += curve([[x - 36 * s, y - 20 * s], [x - 46 * s, y - 30 * s], [x - 42 * s, y - 40 * s]], { color: p.inkSoft, width: 2.4 * s, opacity: 0.6, rand });
  return o;
};

O.phone = (x, y, s, p, rand, { glow = true } = {}) => {
  let o = rect(x - 16 * s, y - 40 * s, 32 * s, 40 * s, p.ink, { amp: 0.8, rand });
  o += rect(x - 13 * s, y - 36 * s, 26 * s, 30 * s, glow ? p.warm : p.skyTop, { amp: 0.5, opacity: glow ? 0.7 : 0.4 });
  o += `<circle cx="${x}" cy="${y - 3 * s}" r="${2 * s}" fill="${p.highlight}" fill-opacity="0.5"/>`;
  if (glow) o += softGlow(x, y - 20 * s, 34 * s, 30 * s, p.warm, 0.16);
  return o;
};

O.laptop = (x, y, s, p, rand, { glow = true } = {}) => {
  let o = poly([[x - 40 * s, y], [x + 40 * s, y], [x + 32 * s, y - 6 * s], [x - 32 * s, y - 6 * s]], p.inkSoft, { amp: 0.6, rand });
  o += poly([[x - 28 * s, y - 6 * s], [x - 24 * s, y - 40 * s], [x + 24 * s, y - 40 * s], [x + 28 * s, y - 6 * s]], p.ink, { amp: 0.8, rand });
  if (glow) {
    o += rect(x - 22 * s, y - 37 * s, 44 * s, 28 * s, p.warm, { amp: 0.4, opacity: 0.75 });
    o += softGlow(x, y - 24 * s, 54 * s, 34 * s, p.warm, 0.16);
    for (let i = 0; i < 3; i += 1) {
      o += line([[x - 18 * s, y - (32 - i * 6) * s], [x + (4 + i * 4) * s, y - (32 - i * 6) * s]], { color: p.inkSoft, width: 1, opacity: 0.25 });
    }
  }
  return o;
};

O.monitor = (x, y, s, p, rand) => {
  let o = rect(x - 8 * s, y - 4 * s, 16 * s, 4 * s, p.inkSoft, { amp: 0.4, rand });
  o += rect(x - 3 * s, y - 14 * s, 6 * s, 10 * s, p.inkSoft, { amp: 0.3, rand });
  o += rect(x - 36 * s, y - 44 * s, 72 * s, 32 * s, p.ink, { amp: 0.8, rand });
  o += rect(x - 32 * s, y - 41 * s, 64 * s, 26 * s, p.warm, { amp: 0.4, opacity: 0.7 });
  for (let i = 0; i < 4; i += 1) {
    o += line([[x - 26 * s, y - (36 - i * 5) * s], [x - (8 - i * 2) * s, y - (36 - i * 5) * s]], { color: p.inkSoft, width: 1, opacity: 0.25 });
  }
  o += softGlow(x, y - 28 * s, 60 * s, 34 * s, p.warm, 0.13);
  return o;
};

O.deskLamp = (x, y, s, p, rand) => {
  let o = rect(x - 18 * s, y - 4 * s, 36 * s, 4 * s, p.inkSoft, { amp: 0.6, rand });
  o += line([[x, y - 4 * s], [x, y - 34 * s], [x + 20 * s, y - 46 * s]], { color: p.inkSoft, width: 2.6 * s, rand });
  o += poly([[x + 6 * s, y - 52 * s], [x + 36 * s, y - 42 * s], [x + 28 * s, y - 34 * s], [x + 2 * s, y - 42 * s]], p.warm, { amp: 0.8, rand });
  o += softGlow(x + 22 * s, y - 34 * s, 54 * s, 36 * s, p.warm, 0.2);
  return o;
};

O.bulb = (x, y, s, p, rand) => {
  let o = line([[x, y - 86 * s], [x, y - 62 * s]], { color: p.inkSoft, width: 1.4, rand });
  o += `<circle cx="${x}" cy="${y - 46 * s}" r="${17 * s}" fill="${p.warm}" fill-opacity="0.9"/>`;
  o += `<path d="M ${x - 9 * s} ${y - 52 * s} q ${4 * s} ${8 * s} ${9 * s} 0 q ${5 * s} ${-8 * s} ${9 * s} 0" fill="none" stroke="${p.inkSoft}" stroke-width="1" stroke-opacity="0.5"/>`;
  o += rect(x - 8 * s, y - 32 * s, 16 * s, 5 * s, p.inkSoft, { amp: 0.3, rand });
  for (let i = 0; i < 3; i += 1) {
    o += line([[x - 8 * s, y - (30 - i * 2.4) * s], [x + 8 * s, y - (31 - i * 2.4) * s]], { color: p.woodDark, width: 0.7, opacity: 0.3 });
  }
  o += rect(x - 5 * s, y - 27 * s, 10 * s, 16 * s, p.inkSoft, { amp: 0.3, rand });
  o += softGlow(x, y - 46 * s, 60 * s, 50 * s, p.warm, 0.22);
  return o;
};

O.key = (x, y, s, p, rand) => {
  let o = `<circle cx="${x - 22 * s}" cy="${y - 14 * s}" r="${11 * s}" fill="none" stroke="${p.warmDeep}" stroke-width="${4 * s}"/>`;
  o += line([[x - 12 * s, y - 10 * s], [x + 26 * s, y - 2 * s]], { color: p.warmDeep, width: 4 * s, rand });
  o += line([[x + 16 * s, y - 4 * s], [x + 16 * s, y + 4 * s]], { color: p.warmDeep, width: 3 * s });
  o += line([[x + 22 * s, y - 3 * s], [x + 22 * s, y + 5 * s]], { color: p.warmDeep, width: 3 * s });
  return o;
};

O.glasses = (x, y, s, p, rand) => {
  let o = `<circle cx="${x - 18 * s}" cy="${y - 10 * s}" r="${20 * s}" fill="${p.paper}" fill-opacity="0.25" stroke="${p.ink}" stroke-width="${2.4 * s}" stroke-opacity="0.7"/>`;
  o += `<circle cx="${x + 20 * s}" cy="${y - 10 * s}" r="${20 * s}" fill="${p.paper}" fill-opacity="0.25" stroke="${p.ink}" stroke-width="${2.4 * s}" stroke-opacity="0.7"/>`;
  o += line([[x - 2 * s, y - 12 * s], [x + 4 * s, y - 12 * s]], { color: p.ink, width: 2 * s, opacity: 0.6 });
  o += line([[x - 36 * s, y - 14 * s], [x - 48 * s, y - 18 * s]], { color: p.ink, width: 2 * s, opacity: 0.5 });
  o += line([[x + 38 * s, y - 14 * s], [x + 50 * s, y - 18 * s]], { color: p.ink, width: 2 * s, opacity: 0.5 });
  return o;
};

O.headset = (x, y, s, p, rand) => {
  let o = curve([[x - 30 * s, y - 6 * s], [x - 30 * s, y - 40 * s], [x, y - 52 * s], [x + 30 * s, y - 40 * s], [x + 30 * s, y - 6 * s]], { color: p.inkSoft, width: 4 * s, opacity: 0.8, rand });
  o += rect(x - 38 * s, y - 20 * s, 14 * s, 22 * s, p.ink, { amp: 0.8, rand });
  o += rect(x + 24 * s, y - 20 * s, 14 * s, 22 * s, p.ink, { amp: 0.8, rand });
  o += curve([[x - 31 * s, y + 2 * s], [x - 26 * s, y + 16 * s], [x - 6 * s, y + 16 * s]], { color: p.inkSoft, width: 2.4 * s, opacity: 0.6, rand });
  o += `<circle cx="${x - 6 * s}" cy="${y + 16 * s}" r="${3 * s}" fill="${p.brick}"/>`;
  return o;
};

O.badge = (x, y, s, p, rand, { color = null } = {}) => {
  let o = line([[x - 14 * s, y - 50 * s], [x - 6 * s, y - 70 * s]], { color: p.inkSoft, width: 2 * s, opacity: 0.6 });
  o += line([[x + 14 * s, y - 50 * s], [x + 6 * s, y - 70 * s]], { color: p.inkSoft, width: 2 * s, opacity: 0.6 });
  o += rect(x - 24 * s, y - 50 * s, 48 * s, 50 * s, color || p.paper, { amp: 1, rand });
  o += rect(x - 18 * s, y - 44 * s, 22 * s, 26 * s, p.skyTop, { amp: 0.5, opacity: 0.5 });
  o += line([[x + 8 * s, y - 40 * s], [x + 18 * s, y - 40 * s]], { color: p.inkSoft, width: 1, opacity: 0.35 });
  o += line([[x + 8 * s, y - 34 * s], [x + 16 * s, y - 34 * s]], { color: p.inkSoft, width: 1, opacity: 0.3 });
  o += line([[x - 18 * s, y - 10 * s], [x + 18 * s, y - 10 * s]], { color: p.brick, width: 3 * s, opacity: 0.35 });
  return o;
};

O.fanBlade = (x, y, s, p, rand) => {
  let o = `<circle cx="${x}" cy="${y - 26 * s}" r="${30 * s}" fill="none" stroke="${p.inkSoft}" stroke-width="2" stroke-opacity="0.6"/>`;
  for (let i = 0; i < 5; i += 1) {
    const a = (Math.PI * 2 * i) / 5;
    o += poly(
      [
        [x, y - 26 * s],
        [x + Math.cos(a) * 26 * s, y - 26 * s + Math.sin(a) * 26 * s],
        [x + Math.cos(a + 0.5) * 28 * s, y - 26 * s + Math.sin(a + 0.5) * 28 * s]
      ],
      p.skyTop,
      { amp: 0.8, opacity: 0.75, rand }
    );
  }
  o += `<circle cx="${x}" cy="${y - 26 * s}" r="${5 * s}" fill="${p.inkSoft}"/>`;
  return o;
};

O.gear = (x, y, s, p, rand) => {
  let o = '';
  for (let i = 0; i < 8; i += 1) {
    const a = (Math.PI * 2 * i) / 8;
    o += `<rect x="${x + Math.cos(a) * 24 * s - 4 * s}" y="${y - 20 * s + Math.sin(a) * 24 * s - 4 * s}" width="${8 * s}" height="${8 * s}" fill="${p.inkSoft}" fill-opacity="0.75" transform="rotate(${(a * 180) / Math.PI} ${x} ${y - 20 * s})"/>`;
  }
  o += `<circle cx="${x}" cy="${y - 20 * s}" r="${22 * s}" fill="none" stroke="${p.inkSoft}" stroke-width="${8 * s}" stroke-opacity="0.75"/>`;
  o += `<circle cx="${x}" cy="${y - 20 * s}" r="${7 * s}" fill="${p.paper}"/>`;
  return o;
};

O.wheel = (x, y, s, p, rand) => {
  let o = `<circle cx="${x}" cy="${y - 28 * s}" r="${30 * s}" fill="none" stroke="${p.inkSoft}" stroke-width="${7 * s}" stroke-opacity="0.8"/>`;
  o += `<circle cx="${x}" cy="${y - 28 * s}" r="${6 * s}" fill="${p.inkSoft}"/>`;
  for (let i = 0; i < 6; i += 1) {
    const a = (Math.PI * 2 * i) / 6;
    o += line([[x, y - 28 * s], [x + Math.cos(a) * 26 * s, y - 28 * s + Math.sin(a) * 26 * s]], { color: p.inkSoft, width: 2, opacity: 0.5 });
  }
  return o;
};

O.caliper = (x, y, s, p, rand) => {
  let o = line([[x - 40 * s, y - 8 * s], [x + 40 * s, y - 12 * s]], { color: p.inkSoft, width: 4 * s, rand });
  o += line([[x - 12 * s, y - 14 * s], [x - 12 * s, y + 4 * s]], { color: p.inkSoft, width: 3 * s });
  o += line([[x + 16 * s, y - 14 * s], [x + 16 * s, y + 4 * s]], { color: p.inkSoft, width: 3 * s });
  for (let i = 0; i < 10; i += 1) {
    o += line([[x - 34 * s + i * 7 * s, y - 12 * s], [x - 34 * s + i * 7 * s, y - 8 * s]], { color: p.inkSoft, width: 0.8, opacity: 0.4 });
  }
  return o;
};

O.scanner = (x, y, s, p, rand) => {
  let o = poly([[x - 16 * s, y], [x + 14 * s, y], [x + 10 * s, y - 34 * s], [x - 10 * s, y - 34 * s]], p.inkSoft, { amp: 0.8, rand });
  o += rect(x - 8 * s, y - 28 * s, 16 * s, 10 * s, p.warm, { amp: 0.4, opacity: 0.65 });
  o += `<rect x="${x - 1.5 * s}" y="${y - 60 * s}" width="${3 * s}" height="${26 * s}" fill="${p.warm}" fill-opacity="0.55"/>`;
  o += softGlow(x, y - 62 * s, 24 * s, 14 * s, p.warm, 0.2);
  return o;
};

O.box = (x, y, s, p, rand) => {
  let o = poly([[x - 25 * s, y - 30 * s], [x + 21 * s, y - 32 * s], [x + 25 * s, y], [x - 22 * s, y]], p.warmDeep, { amp: 0.8, rand, opacity: 0.85 });
  o += line([[x - 23 * s, y - 24 * s], [x + 22 * s, y - 26 * s]], { color: p.inkSoft, width: 1.4, opacity: 0.3 });
  o += line([[x + 2 * s, y - 30 * s], [x + 2 * s, y]], { color: p.inkSoft, width: 1, opacity: 0.25 });
  return o;
};

O.bun = (x, y, s, p, rand) => {
  let o = `<ellipse cx="${x}" cy="${y - 8 * s}" rx="${20 * s}" ry="${14 * s}" fill="${p.paper}"/>`;
  o += curve([[x - 14 * s, y - 10 * s], [x, y - 22 * s], [x + 14 * s, y - 10 * s]], { color: p.inkSoft, width: 1, opacity: 0.2, rand });
  o += `<circle cx="${x}" cy="${y - 20 * s}" r="${1.6 * s}" fill="${p.brick}" fill-opacity="0.7"/>`;
  return o;
};

O.orange = (x, y, s, p, rand) => {
  let o = `<circle cx="${x}" cy="${y - 14 * s}" r="${15 * s}" fill="${p.warmDeep}" fill-opacity="0.9"/>`;
  o += line([[x, y - 28 * s], [x + 2 * s, y - 34 * s]], { color: p.leafDeep, width: 1.6 * s });
  o += `<ellipse cx="${x + 7 * s}" cy="${y - 32 * s}" rx="${6 * s}" ry="${3 * s}" fill="${p.leaf}" fill-opacity="0.8"/>`;
  return o;
};

O.shoeChild = (x, y, s, p, rand) => {
  let o = `<path d="M ${x - 22 * s} ${y - 2 * s} Q ${x - 18 * s} ${y - 16 * s} ${x - 4 * s} ${y - 14 * s} Q ${x + 8 * s} ${y - 12 * s} ${x + 18 * s} ${y - 2 * s} Z" fill="${p.brick}"/>`;
  o += line([[x - 18 * s, y - 3 * s], [x + 16 * s, y - 3 * s]], { color: p.inkSoft, width: 2 * s, opacity: 0.5 });
  o += line([[x - 8 * s, y - 12 * s], [x - 4 * s, y - 7 * s]], { color: p.highlight, width: 1.2 * s, opacity: 0.3 });
  return o;
};

O.bottle = (x, y, s, p, rand) => {
  let o = poly([[x - 10 * s, y], [x - 10 * s, y - 22 * s], [x - 6 * s, y - 30 * s], [x - 6 * s, y - 36 * s], [x + 6 * s, y - 36 * s], [x + 6 * s, y - 30 * s], [x + 10 * s, y - 22 * s], [x + 10 * s, y]], p.paper, { amp: 0.6, rand, opacity: 0.9 });
  o += rect(x - 8 * s, y - 16 * s, 16 * s, 8 * s, p.warm, { amp: 0.4, opacity: 0.4 });
  o += rect(x - 6 * s, y - 38 * s, 12 * s, 4 * s, p.warmDeep, { amp: 0.4 });
  return o;
};

O.jarCandy = (x, y, s, p, rand) => {
  let o = rect(x - 16 * s, y - 30 * s, 32 * s, 30 * s, p.paper, { amp: 0.8, opacity: 0.6 });
  o += rect(x - 18 * s, y - 34 * s, 36 * s, 5 * s, p.brick, { amp: 0.4, opacity: 0.8 });
  for (let i = 0; i < 6; i += 1) {
    o += `<circle cx="${x - 9 * s + (i % 3) * 9 * s}" cy="${y - 8 * s - Math.floor(i / 3) * 8 * s}" r="${3 * s}" fill="${i % 2 ? p.warm : p.brick}" fill-opacity="0.85"/>`;
  }
  return o;
};

O.basinRed = (x, y, s, p, rand) => {
  let o = poly([[x - 60 * s, y - 30 * s], [x + 60 * s, y - 30 * s], [x + 50 * s, y], [x - 50 * s, y]], p.brick, { amp: 1.4, rand });
  o += `<ellipse cx="${x}" cy="${y - 30 * s}" rx="${60 * s}" ry="${12 * s}" fill="${p.brickDark}"/>`;
  o += `<ellipse cx="${x}" cy="${y - 30 * s}" rx="${54 * s}" ry="${9 * s}" fill="${p.paper}" fill-opacity="0.18"/>`;
  o += line([[x - 56 * s, y - 22 * s], [x - 46 * s, y - 4 * s]], { color: p.highlight, width: 2 * s, opacity: 0.2 });
  return o;
};

O.apron = (x, y, s, p, rand) => {
  let o = poly([[x - 24 * s, y - 62 * s], [x + 24 * s, y - 62 * s], [x + 30 * s, y - 6 * s], [x + 12 * s, y], [x - 12 * s, y], [x - 30 * s, y - 6 * s]], p.brick, { amp: 1.2, rand, opacity: 0.85 });
  o += curve([[x - 18 * s, y - 62 * s], [x, y - 76 * s], [x + 18 * s, y - 62 * s]], { color: p.brickDark, width: 2.4 * s, opacity: 0.7 });
  o += rect(x - 14 * s, y - 34 * s, 28 * s, 16 * s, p.brickDark, { amp: 0.6, opacity: 0.4 });
  return o;
};

O.steamer = (x, y, s, p, rand) => {
  let o = '';
  for (let i = 0; i < 3; i += 1) {
    o += `<ellipse cx="${x}" cy="${y - i * 12 * s}" rx="${34 * s}" ry="${8 * s}" fill="${p.wood}"/>`;
    o += line([[x - 34 * s, y - i * 12 * s], [x - 34 * s, y - (i + 1) * 12 * s]], { color: p.woodDark, width: 1.2, opacity: 0.5 });
  }
  o += `<ellipse cx="${x}" cy="${y - 36 * s}" rx="${34 * s}" ry="${9 * s}" fill="${p.woodDark}"/>`;
  o += line([[x - 30 * s, y - 36 * s], [x + 30 * s, y - 36 * s]], { color: p.highlight, width: 1.4, opacity: 0.25 });
  return o;
};

O.tinBox = (x, y, s, p, rand) => {
  let o = rect(x - 24 * s, y - 22 * s, 48 * s, 20 * s, p.warmDeep, { amp: 0.8, rand });
  o += rect(x - 24 * s, y - 24 * s, 48 * s, 4 * s, p.warm, { amp: 0.4 });
  o += line([[x - 18 * s, y - 12 * s], [x + 18 * s, y - 12 * s]], { color: p.inkSoft, width: 1, opacity: 0.3 });
  o += `<circle cx="${x}" cy="${y - 2 * s}" r="${2.4 * s}" fill="${p.brick}"/>`;
  return o;
};

O.dumplings = (x, y, s, p, rand) => {
  let o = `<ellipse cx="${x}" cy="${y}" rx="${44 * s}" ry="${10 * s}" fill="${p.paper}" stroke="${p.wood}" stroke-width="2"/>`;
  for (let i = 0; i < 5; i += 1) {
    o += `<ellipse cx="${x - 32 * s + i * 14 * s}" cy="${y - 4 * s}" rx="${9 * s}" ry="${5 * s}" fill="${p.paper}" stroke="${p.inkSoft}" stroke-width="0.7" stroke-opacity="0.4"/>`;
    o += curve([[x - 37 * s + i * 14 * s, y - 4 * s], [x - 32 * s + i * 14 * s, y - 8 * s], [x - 27 * s + i * 14 * s, y - 4 * s]], { color: p.inkSoft, width: 0.7, opacity: 0.35 });
  }
  return o;
};

O.blackboardChalk = (x, y, s, p, rand) => {
  let o = rect(x - 60 * s, y - 80 * s, 120 * s, 80 * s, p.ink, { amp: 1, rand });
  o += rect(x - 56 * s, y - 76 * s, 112 * s, 72 * s, p.fieldDeep, { amp: 0.6, opacity: 0.25 });
  o += `<circle cx="${x}" cy="${y - 38 * s}" r="${24 * s}" fill="none" stroke="${p.paper}" stroke-width="1.6" stroke-opacity="0.5" stroke-dasharray="4 3"/>`;
  o += `<circle cx="${x}" cy="${y - 38 * s}" r="${14 * s}" fill="none" stroke="${p.paper}" stroke-width="1.4" stroke-opacity="0.4"/>`;
  o += `<circle cx="${x}" cy="${y - 38 * s}" r="3" fill="${p.paper}" fill-opacity="0.5"/>`;
  o += line([[x - 58 * s, y - 2 * s], [x + 58 * s, y - 2 * s]], { color: p.wood, width: 4, opacity: 0.8 });
  return o;
};

O.bookStack = (x, y, s, p, rand) => {
  let o = '';
  const colors = [p.brick, p.leafDeep, p.warmDeep, p.skyTop];
  for (let i = 0; i < 4; i += 1) {
    o += rect(x - 34 * s + i * 2 * s, y - (i + 1) * 9 * s, 68 * s, 8 * s, colors[i], { amp: 0.6, opacity: 0.9 });
    o += line([[x - 30 * s + i * 2 * s, y - (i + 1) * 9 * s + 4 * s], [x + 30 * s + i * 2 * s, y - (i + 1) * 9 * s + 4 * s]], { color: p.highlight, width: 1.2, opacity: 0.2 });
  }
  return o;
};

O.examPaper = (x, y, s, p, rand) => {
  let o = O.paperSheet(x, y, s, p, rand, { lines: 3, tilt: 2 });
  o += `<circle cx="${x + 26 * s}" cy="${y - 22 * s}" r="${11 * s}" fill="none" stroke="${p.brick}" stroke-width="2" stroke-opacity="0.55"/>`;
  o += line([[x + 26 * s, y - 31 * s], [x + 26 * s, y - 24 * s]], { color: p.brick, width: 1.6, opacity: 0.5 });
  o += line([[x + 24 * s, y - 27 * s], [x + 36 * s, y - 27 * s]], { color: p.brick, width: 1.4, opacity: 0.45 });
  return o;
};

O.form = (x, y, s, p, rand) => {
  let o = O.paperSheet(x, y, s, p, rand, { lines: 5, tilt: 0 });
  o += line([[x + 18 * s, y - 28 * s], [x + 34 * s, y - 30 * s]], { color: p.brick, width: 1.2, opacity: 0.4 });
  return o;
};

O.ledger = (x, y, s, p, rand) => {
  let o = O.book(x, y, s, p, rand, { open: true });
  o += line([[x - 44 * s, y - 4 * s], [x - 10 * s, y - 8 * s]], { color: p.inkSoft, width: 1, opacity: 0.4 });
  o += line([[x + 10 * s, y - 8 * s], [x + 44 * s, y - 4 * s]], { color: p.inkSoft, width: 1, opacity: 0.4 });
  o += `<circle cx="${x + 30 * s}" cy="${y - 4 * s}" r="${8 * s}" fill="${p.warm}" fill-opacity="0.7"/>`;
  return o;
};

O.calculator = (x, y, s, p, rand) => {
  let o = rect(x - 22 * s, y - 36 * s, 44 * s, 36 * s, p.inkSoft, { amp: 0.8, rand });
  o += rect(x - 17 * s, y - 31 * s, 34 * s, 8 * s, p.warm, { amp: 0.4, opacity: 0.55 });
  for (let r = 0; r < 3; r += 1) {
    for (let c = 0; c < 4; c += 1) {
      o += `<rect x="${x - 16 * s + c * 8 * s}" y="${y - 19 * s + r * 6 * s}" width="${4.5 * s}" height="${3.5 * s}" fill="${p.paper}" fill-opacity="0.65"/>`;
    }
  }
  return o;
};

O.folder = (x, y, s, p, rand) => {
  let o = poly([[x - 34 * s, y - 30 * s], [x + 34 * s, y - 32 * s], [x + 36 * s, y + 2 * s], [x - 32 * s, y + 4 * s]], p.warm, { amp: 0.8, rand, opacity: 0.85 });
  o += line([[x - 32 * s, y - 20 * s], [x + 32 * s, y - 22 * s]], { color: p.highlight, width: 2, opacity: 0.25 });
  return o;
};

O.osmanthus = (x, y, s, p, rand) => {
  let o = line([[x - 30 * s, y], [x - 6 * s, y - 34 * s], [x + 20 * s, y - 44 * s]], { color: p.wood, width: 3 * s, rand });
  o += line([[x - 10 * s, y - 18 * s], [x - 24 * s, y - 30 * s]], { color: p.wood, width: 2 * s, rand });
  o += line([[x - 2 * s, y - 32 * s], [x + 10 * s, y - 50 * s]], { color: p.wood, width: 2 * s, rand });
  for (let i = 0; i < 14; i += 1) {
    o += `<circle cx="${x + (rand() - 0.4) * 60 * s}" cy="${y - (20 + rand() * 34) * s}" r="${1.6 + rand() * 1.8}" fill="${p.warm}" fill-opacity="0.9"/>`;
  }
  return o;
};

O.plant = (x, y, s, p, rand) => {
  let o = poly([[x - 12 * s, y], [x + 12 * s, y], [x + 9 * s, y - 18 * s], [x - 9 * s, y - 18 * s]], p.brick, { amp: 0.8, rand });
  for (let i = 0; i < 5; i += 1) {
    o += curve([[x, y - 18 * s], [x + (rand() - 0.5) * 16 * s, y - (30 + rand() * 14) * s], [x + (rand() - 0.5) * 24 * s, y - (44 + rand() * 12) * s]], { color: i % 2 ? p.leaf : p.leafDeep, width: 2.2 * s, opacity: 0.8, rand });
  }
  return o;
};

O.cribSmall = (x, y, s, p, rand) => {
  let o = rect(x - 40 * s, y - 26 * s, 80 * s, 26 * s, p.wood, { amp: 1, rand });
  o += rect(x - 36 * s, y - 48 * s, 72 * s, 22 * s, p.paper, { amp: 0.8, opacity: 0.85 });
  for (let i = 0; i < 6; i += 1) {
    o += line([[x - 32 * s + i * 13 * s, y - 48 * s], [x - 32 * s + i * 13 * s, y - 28 * s]], { color: p.woodDark, width: 1.4, opacity: 0.5 });
  }
  o += line([[x - 36 * s, y - 48 * s], [x + 36 * s, y - 48 * s]], { color: p.woodDark, width: 2.4 });
  return o;
};

O.babySwaddle = (x, y, s, p, rand) => {
  let o = `<ellipse cx="${x}" cy="${y - 18 * s}" rx="${34 * s}" ry="${18 * s}" fill="${p.paper}"/>`;
  o += curve([[x - 26 * s, y - 24 * s], [x, y - 34 * s], [x + 26 * s, y - 24 * s]], { color: p.inkSoft, width: 1, opacity: 0.2, rand });
  o += `<circle cx="${x + 16 * s}" cy="${y - 22 * s}" r="${9 * s}" fill="${p.skin}" fill-opacity="0.9"/>`;
  o += line([[x - 8 * s, y - 20 * s], [x + 6 * s, y - 20 * s]], { color: p.brick, width: 2, opacity: 0.3 });
  o += `<circle cx="${x - 6 * s}" cy="${y - 8 * s}" r="${4 * s}" fill="${p.skin}"/>`;
  return o;
};

O.handAdult = (x, y, s, p, rand) => {
  let o = `<path d="M ${x - 30 * s} ${y} Q ${x - 26 * s} ${y - 16 * s} ${x - 10 * s} ${y - 18 * s} Q ${x + 6 * s} ${y - 18 * s} ${x + 14 * s} ${y - 8 * s} Q ${x + 30 * s} ${y - 4 * s} ${x + 28 * s} ${y} Z" fill="${p.skin}"/>`;
  for (let i = 0; i < 3; i += 1) {
    o += line([[x - 6 * s + i * 8 * s, y - 14 * s], [x - 2 * s + i * 8 * s, y - 4 * s]], { color: p.inkSoft, width: 0.8, opacity: 0.2 });
  }
  return o;
};

O.nightLight = (x, y, s, p, rand) => {
  let o = `<path d="M ${x - 12 * s} ${y} Q ${x - 12 * s} ${y - 24 * s} ${x} ${y - 26 * s} Q ${x + 12 * s} ${y - 24 * s} ${x + 12 * s} ${y} Z" fill="${p.warm}" fill-opacity="0.85"/>`;
  o += rect(x - 13 * s, y - 3 * s, 26 * s, 3 * s, p.inkSoft, { amp: 0.3 });
  o += softGlow(x, y - 12 * s, 54 * s, 40 * s, p.warm, 0.2);
  return o;
};

O.magpie = (x, y, s, p, rand) => {
  let o = `<ellipse cx="${x}" cy="${y - 12 * s}" rx="${12 * s}" ry="${7 * s}" fill="${p.ink}"/>`;
  o += `<circle cx="${x + 10 * s}" cy="${y - 18 * s}" r="${5 * s}" fill="${p.ink}"/>`;
  o += `<path d="M ${x + 14 * s} ${y - 18 * s} l ${8 * s} ${-2 * s} l ${-7 * s} ${4 * s} Z" fill="${p.ink}"/>`;
  o += `<path d="M ${x - 10 * s} ${y - 14 * s} l ${-14 * s} ${4 * s} l ${12 * s} ${-1 * s} Z" fill="${p.inkSoft}"/>`;
  o += `<path d="M ${x - 4 * s} ${y - 6 * s} l ${-2 * s} ${6 * s} M ${x + 4 * s} ${y - 6 * s} l ${1 * s} ${6 * s}" stroke="${p.inkSoft}" stroke-width="1.2" stroke-opacity="0.7"/>`;
  o += `<circle cx="${x + 11 * s}" cy="${y - 19 * s}" r="${0.9}" fill="${p.paper}" fill-opacity="0.7"/>`;
  return o;
};

O.roadLine = (x, y, s, p, rand) => {
  let o = curve([[x - 90 * s, y], [x - 30 * s, y - 6 * s], [x + 30 * s, y + 2 * s], [x + 90 * s, y - 4 * s]], { color: p.soil, width: 3 * s, opacity: 0.5, rand });
  o += line([[x - 90 * s, y + 4 * s], [x + 90 * s, y]], { color: p.inkSoft, width: 0.8, opacity: 0.15, rand });
  return o;
};

O.houseSmall = (x, y, s, p, rand) => {
  let o = rect(x - 24 * s, y - 20 * s, 48 * s, 20 * s, p.brick, { amp: 1, rand, opacity: 0.9 });
  o += poly([[x - 30 * s, y - 20 * s], [x, y - 40 * s], [x + 30 * s, y - 20 * s]], p.roof, { amp: 0.8, rand });
  o += rect(x - 5 * s, y - 12 * s, 10 * s, 12 * s, p.woodDark, { amp: 0.4 });
  o += rect(x + 9 * s, y - 16 * s, 8 * s, 6 * s, p.warm, { amp: 0.4, opacity: 0.7 });
  return o;
};

O.villageLine = (w, h, p, rand) => {
  let o = line([[0, h * 0.78], [w, h * 0.76]], { color: p.inkSoft, width: 1, opacity: 0.18 });
  o += line([[0, h * 0.86], [w * 0.42, h * 0.84]], { color: p.inkSoft, width: 0.7, opacity: 0.1 });
  o += O.houseSmall(w * 0.16, h * 0.79, 2.0, p, rand);
  o += O.houseSmall(w * 0.38, h * 0.785, 1.4, p, rand);
  o += line([[w * 0.52, h * 0.79], [w * 0.52, h * 0.56]], { color: p.inkSoft, width: 1.6, opacity: 0.25 });
  o += `<ellipse cx="${w * 0.52}" cy="${h * 0.54}" rx="${w * 0.055}" ry="${h * 0.035}" fill="${p.leafDeep}" fill-opacity="0.3"/>`;
  o += `<ellipse cx="${w * 0.56}" cy="${h * 0.575}" rx="${w * 0.035}" ry="${h * 0.022}" fill="${p.leaf}" fill-opacity="0.25"/>`;
  o += line([[w * 0.62, h * 0.8], [w * 0.78, h * 0.79]], { color: p.inkSoft, width: 0.7, opacity: 0.12 });
  return o;
};

O.cityLine = (w, h, p, rand) => {
  let o = '';
  for (let i = 0; i < 5; i += 1) {
    const bh = h * (0.06 + rand() * 0.1);
    o += rect(w * (0.52 + i * 0.09), h * 0.78 - bh, w * 0.06, bh, p.farDeep, { amp: 1, opacity: 0.2, rand });
  }
  return o;
};

O.railLine = (w, h, p, rand) => {
  let o = line([[0, h * 0.82], [w, h * 0.78]], { color: p.inkSoft, width: 2, opacity: 0.15 });
  o += line([[0, h * 0.84], [w, h * 0.8]], { color: p.inkSoft, width: 2, opacity: 0.15 });
  for (let i = 0; i < 8; i += 1) {
    o += line([[w * (0.08 + i * 0.11), h * 0.81], [w * (0.1 + i * 0.11), h * 0.85]], { color: p.inkSoft, width: 1, opacity: 0.12 });
  }
  return o;
};

O.pen = (x, y, s, p, rand) => {
  let o = line([[x - 34 * s, y - 6 * s], [x + 30 * s, y - 22 * s]], { color: p.inkSoft, width: 3 * s, rand });
  o += poly([[x + 30 * s, y - 22 * s], [x + 40 * s, y - 24 * s], [x + 32 * s, y - 18 * s]], p.ink, { amp: 0.5 });
  return o;
};

O.notebook = (x, y, s, p, rand) => O.paperSheet(x, y, s * 0.9, p, rand, { lines: 4, tilt: -4 });

O.map = (x, y, s, p, rand) => {
  let o = poly([[x - 40 * s, y - 28 * s], [x + 38 * s, y - 32 * s], [x + 42 * s, y + 4 * s], [x - 36 * s, y + 6 * s]], p.paper, { amp: 1, rand });
  o += line([[x - 30 * s, y - 18 * s], [x - 10 * s, y - 2 * s], [x + 6 * s, y - 16 * s], [x + 28 * s, y - 6 * s]], { color: p.brick, width: 1.2, opacity: 0.5, rand });
  o += `<circle cx="${x + 24 * s}" cy="${y - 10 * s}" r="${3 * s}" fill="${p.brick}"/>`;
  return o;
};

O.receipt = (x, y, s, p, rand) => {
  let o = poly([[x - 22 * s, y - 34 * s], [x + 22 * s, y - 36 * s], [x + 24 * s, y], [x - 20 * s, y + 2 * s]], p.paper, { amp: 0.8, rand });
  for (let i = 0; i < 5; i += 1) o += line([[x - 16 * s, y - (26 - i * 6) * s], [x + 14 * s, y - (27 - i * 6) * s]], { color: p.inkSoft, width: 0.7, opacity: 0.25 });
  o += `<circle cx="${x + 10 * s}" cy="${y - 6 * s}" r="${8 * s}" fill="none" stroke="${p.brick}" stroke-width="1.4" stroke-opacity="0.5"/>`;
  return o;
};

O.boatLight = (x, y, s, p, rand) => {
  let o = `<path d="M ${x - 40 * s} ${y - 6 * s} Q ${x} ${y + 10 * s} ${x + 38 * s} ${y - 8 * s} L ${x + 30 * s} ${y} L ${x - 32 * s} ${y + 2 * s} Z" fill="${p.woodDark}"/>`;
  o += line([[x - 2 * s, y - 6 * s], [x - 2 * s, y - 34 * s]], { color: p.wood, width: 2 * s });
  o += `<circle cx="${x + 4 * s}" cy="${y - 34 * s}" r="${5 * s}" fill="${p.warm}"/>`;
  o += softGlow(x + 4 * s, y - 34 * s, 24 * s, 20 * s, p.warm, 0.2);
  return o;
};

O.testStick = (x, y, s, p, rand) => {
  let o = rect(x - 5 * s, y - 54 * s, 10 * s, 36 * s, p.paper, { amp: 0.6 });
  o += rect(x - 5 * s, y - 18 * s, 10 * s, 12 * s, p.paper, { amp: 0.6, opacity: 0.9 });
  o += line([[x - 2.5 * s, y - 38 * s], [x - 2.5 * s, y - 26 * s]], { color: p.brick, width: 1.6 });
  o += line([[x + 2.5 * s, y - 38 * s], [x + 2.5 * s, y - 26 * s]], { color: p.brick, width: 1.6 });
  return o;
};

// ================================================================ 构图

const seal = (w, h, p) =>
  `<rect x="${w - 96}" y="${h - 96}" width="38" height="38" fill="${p.brick}" fill-opacity="0.75"/><rect x="${w - 90}" y="${h - 90}" width="26" height="26" fill="none" stroke="${p.paper}" stroke-width="1.2" stroke-opacity="0.5"/><path d="M ${w - 84} ${h - 74} h 14 M ${w - 77} ${h - 81} v 14" stroke="${p.paper}" stroke-width="1.2" stroke-opacity="0.5"/>`;

const stillLife = (w, h, { seed = 1, palette = 'indoorWarm', bg = 'village', objects = [], table = true, sealMark = true, boost = 2 } = {}) => {
  const p = P[palette] || P.indoorWarm;
  const rand = mulberry32(seed);
  let s = paperBase(w, h, p, rand);
  s += painterlyDefs();
  if (bg === 'village') s += O.villageLine(w, h, p, rand);
  if (bg === 'city') s += O.cityLine(w, h, p, rand);
  if (bg === 'rail') s += O.railLine(w, h, p, rand);
  if (bg === 'window') {
    s += rect(w * 0.56, h * 0.1, w * 0.3, h * 0.34, p.paper, { amp: 0.6, opacity: 0.25 });
    s += line([[w * 0.56, h * 0.1], [w * 0.56, h * 0.44], [w * 0.86, h * 0.44]], { color: p.inkSoft, width: 1, opacity: 0.18 });
    s += line([[w * 0.71, h * 0.1], [w * 0.71, h * 0.44]], { color: p.inkSoft, width: 0.8, opacity: 0.12 });
  }
  s += wash(w * 0.5, h * 0.4, w * 0.36, h * 0.16, p.warm, 0.045);
  if (table) {
    s += band(0, w, h * 0.845, h + 10, p.wood, { amp: 2, rand, opacity: 0.18 });
    s += line([[0, h * 0.845], [w, h * 0.845]], { color: p.inkSoft, width: 1.2, opacity: 0.2 });
  }
  let obj = '';
  for (const item of objects) {
    const fn = O[item.type];
    if (!fn) continue;
    const sc = (item.s || 1) * boost * Math.min(w, h) / 600;
    obj += fn(w * item.x, h * item.y, sc, p, rand, item.options || {});
  }
  s += rough(obj, 'roughFine');
  s += softGlow(w * 0.42, h * 0.38, w * 0.26, h * 0.2, p.warm, 0.1);
  s += line([[w * 0.06, h * 0.96], [w * 0.94, h * 0.96]], { color: p.inkSoft, width: 0.8, opacity: 0.1 });
  if (sealMark) s += seal(w, h, p);
  s += hatch(w * 0.1, h * 0.14, w * 0.8, h * 0.03, p.ink, rand, { rows: 3, length: 18, opacity: 0.06 });
  s += grainStrokes(w, h, rand, p.ink, { count: 100, opacity: 0.05, length: 14 });
  s += grainOverlay(w, h, 0.07);
  s += vignette(w, h, p);
  s += frame(w, h, p);
  return svgDoc(w, h, s);
};

// ================================================================ 61 篇配置

const S = [
  { id: 1, palette: 'night', bg: 'village', objects: [{ type: 'bulb', x: 0.68, y: 0.7, s: 1.4 }, { type: 'hatStraw', x: 0.38, y: 0.86, s: 1.3 }, { type: 'basinRed', x: 0.58, y: 0.9, s: 0.7 }] },
  { id: 2, palette: 'indoorWarm', bg: 'village', objects: [{ type: 'book', x: 0.4, y: 0.86, s: 1.5, options: { open: true } }, { type: 'deskLamp', x: 0.7, y: 0.85, s: 1.4 }, { type: 'bun', x: 0.26, y: 0.88, s: 1 }] },
  { id: 3, palette: 'indoorWarm', bg: 'village', objects: [{ type: 'cup', x: 0.32, y: 0.88, s: 1.2 }, { type: 'cup', x: 0.62, y: 0.88, s: 1.2 }, { type: 'hatStraw', x: 0.78, y: 0.72, s: 0.8 }] },
  { id: 4, palette: 'dusk', bg: 'none', objects: [{ type: 'glove', x: 0.36, y: 0.86, s: 1.6 }, { type: 'bun', x: 0.6, y: 0.86, s: 1.2 }, { type: 'ticket', x: 0.72, y: 0.92, s: 0.9 }] },
  { id: 5, palette: 'indoorWarm', bg: 'village', objects: [{ type: 'telephone', x: 0.34, y: 0.86, s: 1.1 }, { type: 'abacus', x: 0.62, y: 0.88, s: 1.2 }, { type: 'cap', x: 0.8, y: 0.8, s: 1 }] },
  { id: 6, palette: 'winter', bg: 'rail', objects: [{ type: 'suitcase', x: 0.36, y: 0.88, s: 1.5 }, { type: 'ticket', x: 0.66, y: 0.9, s: 1.1 }, { type: 'hatStraw', x: 0.8, y: 0.78, s: 0.7 }] },
  { id: 7, palette: 'dawn', bg: 'village', objects: [{ type: 'houseSmall', x: 0.36, y: 0.88, s: 1.8 }, { type: 'brick', x: 0.6, y: 0.9, s: 1.1 }, { type: 'plant', x: 0.76, y: 0.88, s: 1.2 }] },
  { id: 8, palette: 'dawn', bg: 'village', objects: [{ type: 'basinRed', x: 0.48, y: 0.9, s: 1.5 }, { type: 'jarCandy', x: 0.74, y: 0.86, s: 1.1 }] },
  { id: 9, palette: 'dawn', bg: 'village', objects: [{ type: 'trowel', x: 0.33, y: 0.86, s: 1.5 }, { type: 'brick', x: 0.54, y: 0.9, s: 1.3 }, { type: 'hatStraw', x: 0.72, y: 0.8, s: 1.1 }] },
  { id: 10, palette: 'wedding', bg: 'village', objects: [{ type: 'steamer', x: 0.36, y: 0.9, s: 1.3 }, { type: 'ticket', x: 0.62, y: 0.9, s: 1.3, options: { color: '#b3543c' } }, { type: 'bowl', x: 0.8, y: 0.9, s: 0.9 }] },
  { id: 11, palette: 'winter', bg: 'none', objects: [{ type: 'backpack', x: 0.38, y: 0.88, s: 1.5 }, { type: 'cup', x: 0.62, y: 0.9, s: 1 }, { type: 'book', x: 0.77, y: 0.88, s: 1.1 }] },
  { id: 12, palette: 'indoorWarm', bg: 'none', objects: [{ type: 'jarCandy', x: 0.36, y: 0.9, s: 1.4 }, { type: 'bookStack', x: 0.62, y: 0.9, s: 1.3 }, { type: 'plant', x: 0.8, y: 0.88, s: 1 }] },
  { id: 13, palette: 'noon', bg: 'village', objects: [{ type: 'blackboardChalk', x: 0.44, y: 0.8, s: 1.2 }, { type: 'cap', x: 0.74, y: 0.88, s: 1.2 }] },
  { id: 14, palette: 'morning', bg: 'village', objects: [{ type: 'backpack', x: 0.42, y: 0.88, s: 1.6 }, { type: 'paperSheet', x: 0.68, y: 0.9, s: 1.1 }, { type: 'plant', x: 0.82, y: 0.88, s: 1 }] },
  { id: 15, palette: 'night', bg: 'village', objects: [{ type: 'bowl', x: 0.33, y: 0.9, s: 1.3 }, { type: 'bun', x: 0.5, y: 0.9, s: 1.1 }, { type: 'tinBox', x: 0.7, y: 0.89, s: 1.2 }, { type: 'deskLamp', x: 0.84, y: 0.84, s: 1 }] },
  { id: 16, palette: 'morning', bg: 'city', objects: [{ type: 'ticket', x: 0.38, y: 0.88, s: 1.4 }, { type: 'suitcase', x: 0.62, y: 0.9, s: 1.2 }, { type: 'book', x: 0.8, y: 0.9, s: 1 }] },
  { id: 17, palette: 'indoorCool', bg: 'none', objects: [{ type: 'bookStack', x: 0.34, y: 0.9, s: 1.5 }, { type: 'deskLamp', x: 0.6, y: 0.86, s: 1.4 }, { type: 'examPaper', x: 0.78, y: 0.9, s: 1.1 }] },
  { id: 18, palette: 'dusk', bg: 'none', objects: [{ type: 'shoeChild', x: 0.38, y: 0.9, s: 1.6 }, { type: 'ticket', x: 0.62, y: 0.9, s: 1.4 }, { type: 'cup', x: 0.8, y: 0.9, s: 1 }] },
  { id: 19, palette: 'indoorCool', bg: 'none', objects: [{ type: 'glasses', x: 0.44, y: 0.84, s: 1.9 }, { type: 'paperSheet', x: 0.7, y: 0.9, s: 1 }] },
  { id: 20, palette: 'indoorWarm', bg: 'window', objects: [{ type: 'telephone', x: 0.38, y: 0.88, s: 1.5 }, { type: 'examPaper', x: 0.64, y: 0.9, s: 1.2 }, { type: 'cup', x: 0.82, y: 0.9, s: 0.9 }] },
  { id: 21, palette: 'indoorWarm', bg: 'window', objects: [{ type: 'form', x: 0.44, y: 0.86, s: 1.7 }, { type: 'cup', x: 0.7, y: 0.9, s: 0.9 }, { type: 'book', x: 0.8, y: 0.9, s: 0.9 }] },
  { id: 22, palette: 'indoorCool', bg: 'none', objects: [{ type: 'abacus', x: 0.36, y: 0.88, s: 1.5 }, { type: 'ledger', x: 0.62, y: 0.9, s: 1.5 }, { type: 'calculator', x: 0.82, y: 0.9, s: 1 }] },
  { id: 23, palette: 'indoorCool', bg: 'none', objects: [{ type: 'headset', x: 0.38, y: 0.9, s: 1.6 }, { type: 'badge', x: 0.62, y: 0.9, s: 1.2 }, { type: 'cup', x: 0.8, y: 0.9, s: 0.9 }] },
  { id: 24, palette: 'morning', bg: 'city', objects: [{ type: 'suitcase', x: 0.38, y: 0.9, s: 1.7 }, { type: 'book', x: 0.64, y: 0.9, s: 1.1 }, { type: 'ticket', x: 0.8, y: 0.92, s: 1 }] },
  { id: 25, palette: 'noon', bg: 'city', objects: [{ type: 'suitcase', x: 0.34, y: 0.9, s: 1.6 }, { type: 'paperSheet', x: 0.6, y: 0.9, s: 1.3 }, { type: 'receipt', x: 0.78, y: 0.9, s: 1.1 }] },
  { id: 26, palette: 'noon', bg: 'none', objects: [{ type: 'ticket', x: 0.33, y: 0.9, s: 1.3 }, { type: 'backpack', x: 0.54, y: 0.9, s: 1.3 }, { type: 'badge', x: 0.75, y: 0.88, s: 1.1 }] },
  { id: 27, palette: 'night', bg: 'none', objects: [{ type: 'fanBlade', x: 0.4, y: 0.88, s: 1.7 }, { type: 'cup', x: 0.68, y: 0.9, s: 1 }] },
  { id: 28, palette: 'dusk', bg: 'rail', objects: [{ type: 'phone', x: 0.36, y: 0.88, s: 1.5 }, { type: 'ticket', x: 0.6, y: 0.9, s: 1.3 }, { type: 'cup', x: 0.78, y: 0.9, s: 0.9 }] },
  { id: 29, palette: 'winter', bg: 'city', objects: [{ type: 'folder', x: 0.38, y: 0.9, s: 1.5 }, { type: 'badge', x: 0.6, y: 0.88, s: 1.2 }, { type: 'key', x: 0.78, y: 0.9, s: 1 }] },
  { id: 30, palette: 'night', bg: 'none', objects: [{ type: 'fanBlade', x: 0.38, y: 0.88, s: 1.5 }, { type: 'bowl', x: 0.64, y: 0.9, s: 1.1 }, { type: 'cup', x: 0.8, y: 0.9, s: 0.8 }] },
  { id: 31, palette: 'dusk', bg: 'none', objects: [{ type: 'wheel', x: 0.36, y: 0.88, s: 1.6 }, { type: 'caliper', x: 0.62, y: 0.9, s: 1.4 }, { type: 'glove', x: 0.8, y: 0.9, s: 1 }] },
  { id: 32, palette: 'indoorCool', bg: 'none', objects: [{ type: 'scanner', x: 0.38, y: 0.9, s: 1.6 }, { type: 'box', x: 0.6, y: 0.9, s: 1.3 }, { type: 'badge', x: 0.8, y: 0.88, s: 0.9 }] },
  { id: 33, palette: 'dusk', bg: 'city', objects: [{ type: 'notebook', x: 0.38, y: 0.9, s: 1.4 }, { type: 'phone', x: 0.62, y: 0.9, s: 1.2 }, { type: 'suitcase', x: 0.82, y: 0.9, s: 0.9 }] },
  { id: 34, palette: 'indoorWarm', bg: 'none', objects: [{ type: 'moneyStack', x: 0.36, y: 0.88, s: 1.5 }, { type: 'bankbook', x: 0.6, y: 0.9, s: 1.3 }, { type: 'cup', x: 0.8, y: 0.9, s: 0.9 }] },
  { id: 35, palette: 'dawn', bg: 'rail', objects: [{ type: 'ticket', x: 0.34, y: 0.88, s: 1.4 }, { type: 'suitcase', x: 0.56, y: 0.9, s: 1.4 }, { type: 'map', x: 0.8, y: 0.9, s: 1 }] },
  { id: 36, palette: 'night', bg: 'window', objects: [{ type: 'key', x: 0.36, y: 0.9, s: 1.4 }, { type: 'cup', x: 0.58, y: 0.9, s: 1.1 }, { type: 'laptop', x: 0.76, y: 0.9, s: 1.1 }] },
  { id: 37, palette: 'indoorCool', bg: 'none', objects: [{ type: 'monitor', x: 0.38, y: 0.9, s: 1.5 }, { type: 'book', x: 0.64, y: 0.9, s: 1.2 }, { type: 'cup', x: 0.82, y: 0.9, s: 0.9 }] },
  { id: 38, palette: 'night', bg: 'none', objects: [{ type: 'monitor', x: 0.42, y: 0.9, s: 1.9 }, { type: 'cup', x: 0.72, y: 0.9, s: 1 }] },
  { id: 39, palette: 'night', bg: 'none', objects: [{ type: 'book', x: 0.36, y: 0.9, s: 1.5, options: { open: true } }, { type: 'deskLamp', x: 0.66, y: 0.86, s: 1.3 }, { type: 'cup', x: 0.84, y: 0.9, s: 0.8 }] },
  { id: 40, palette: 'morning', bg: 'rail', objects: [{ type: 'backpack', x: 0.38, y: 0.9, s: 1.4 }, { type: 'paperSheet', x: 0.62, y: 0.9, s: 1.2 }, { type: 'cup', x: 0.8, y: 0.9, s: 0.8 }] },
  { id: 41, palette: 'morning', bg: 'rail', objects: [{ type: 'ticket', x: 0.34, y: 0.88, s: 1.4 }, { type: 'suitcase', x: 0.56, y: 0.9, s: 1.5 }, { type: 'phone', x: 0.8, y: 0.9, s: 1 }] },
  { id: 42, palette: 'indoorCool', bg: 'window', objects: [{ type: 'paperSheet', x: 0.38, y: 0.88, s: 1.5 }, { type: 'phone', x: 0.62, y: 0.9, s: 1.3 }, { type: 'cup', x: 0.8, y: 0.9, s: 0.9 }] },
  { id: 43, palette: 'indoorCool', bg: 'none', objects: [{ type: 'form', x: 0.38, y: 0.88, s: 1.4 }, { type: 'cup', x: 0.62, y: 0.9, s: 1.1 }, { type: 'pen', x: 0.8, y: 0.9, s: 1.1 }] },
  { id: 44, palette: 'indoorCool', bg: 'none', objects: [{ type: 'badge', x: 0.38, y: 0.86, s: 1.7 }, { type: 'cup', x: 0.62, y: 0.9, s: 1 }, { type: 'key', x: 0.8, y: 0.9, s: 0.9 }] },
  { id: 45, palette: 'indoorCool', bg: 'window', objects: [{ type: 'monitor', x: 0.38, y: 0.9, s: 1.6 }, { type: 'cup', x: 0.64, y: 0.9, s: 1 }, { type: 'notebook', x: 0.8, y: 0.9, s: 1 }] },
  { id: 46, palette: 'indoorCool', bg: 'window', objects: [{ type: 'glassCup', x: 0.38, y: 0.9, s: 1.7 }, { type: 'notebook', x: 0.62, y: 0.9, s: 1.3 }, { type: 'pen', x: 0.8, y: 0.9, s: 1 }] },
  { id: 47, palette: 'indoorWarm', bg: 'window', objects: [{ type: 'cup', x: 0.36, y: 0.9, s: 1.3 }, { type: 'folder', x: 0.58, y: 0.9, s: 1.3 }, { type: 'glasses', x: 0.8, y: 0.88, s: 0.9 }] },
  { id: 48, palette: 'dusk', bg: 'city', objects: [{ type: 'badge', x: 0.38, y: 0.88, s: 1.5 }, { type: 'osmanthus', x: 0.66, y: 0.92, s: 1.3 }, { type: 'phone', x: 0.86, y: 0.9, s: 0.8 }] },
  { id: 49, palette: 'indoorWarm', bg: 'none', objects: [{ type: 'cup', x: 0.34, y: 0.9, s: 1.2 }, { type: 'cup', x: 0.52, y: 0.9, s: 1.2 }, { type: 'bowl', x: 0.7, y: 0.9, s: 1.1 }, { type: 'plant', x: 0.86, y: 0.88, s: 0.9 }] },
  { id: 50, palette: 'dusk', bg: 'none', objects: [{ type: 'orange', x: 0.36, y: 0.9, s: 1.4 }, { type: 'boatLight', x: 0.6, y: 0.88, s: 1.2 }, { type: 'ticket', x: 0.8, y: 0.92, s: 0.9 }] },
  { id: 51, palette: 'hospital', bg: 'none', objects: [{ type: 'testStick', x: 0.4, y: 0.86, s: 1.8 }, { type: 'cup', x: 0.64, y: 0.9, s: 0.9 }, { type: 'paperSheet', x: 0.8, y: 0.92, s: 0.9 }] },
  { id: 52, palette: 'indoorWarm', bg: 'none', objects: [{ type: 'cup', x: 0.32, y: 0.9, s: 1.2 }, { type: 'cup', x: 0.48, y: 0.9, s: 1.2 }, { type: 'cup', x: 0.64, y: 0.9, s: 1.2 }, { type: 'plant', x: 0.82, y: 0.88, s: 1 }] },
  { id: 53, palette: 'wedding', bg: 'village', objects: [{ type: 'apron', x: 0.32, y: 0.9, s: 1.4 }, { type: 'bowl', x: 0.56, y: 0.9, s: 1.2 }, { type: 'ticket', x: 0.74, y: 0.9, s: 1.2, options: { color: '#b3543c' } }, { type: 'bulb', x: 0.88, y: 0.78, s: 0.8 }] },
  { id: 54, palette: 'indoorCool', bg: 'window', objects: [{ type: 'laptop', x: 0.38, y: 0.9, s: 1.5 }, { type: 'cup', x: 0.64, y: 0.9, s: 1 }, { type: 'paperSheet', x: 0.8, y: 0.92, s: 0.9 }] },
  { id: 55, palette: 'hospital', bg: 'window', objects: [{ type: 'bulb', x: 0.36, y: 0.78, s: 1.2 }, { type: 'cup', x: 0.58, y: 0.9, s: 1.1 }, { type: 'ticket', x: 0.76, y: 0.92, s: 0.9 }] },
  { id: 56, palette: 'hospital', bg: 'window', objects: [{ type: 'babySwaddle', x: 0.42, y: 0.9, s: 1.6 }, { type: 'handAdult', x: 0.62, y: 0.92, s: 1.2 }, { type: 'cup', x: 0.82, y: 0.9, s: 0.8 }] },
  { id: 57, palette: 'indoorWarm', bg: 'window', objects: [{ type: 'bottle', x: 0.36, y: 0.9, s: 1.6 }, { type: 'nightLight', x: 0.56, y: 0.9, s: 1.2 }, { type: 'cribSmall', x: 0.78, y: 0.9, s: 1.1 }] },
  { id: 58, palette: 'night', bg: 'city', objects: [{ type: 'laptop', x: 0.38, y: 0.9, s: 1.6 }, { type: 'cup', x: 0.62, y: 0.9, s: 1 }, { type: 'magpie', x: 0.8, y: 0.74, s: 1.1 }] },
  { id: 59, palette: 'indoorWarm', bg: 'none', objects: [{ type: 'ledger', x: 0.38, y: 0.9, s: 1.5 }, { type: 'phone', x: 0.64, y: 0.9, s: 1.2 }, { type: 'jarCandy', x: 0.82, y: 0.88, s: 0.9 }] },
  { id: 60, palette: 'night', bg: 'window', objects: [{ type: 'ledger', x: 0.36, y: 0.9, s: 1.4 }, { type: 'calculator', x: 0.58, y: 0.9, s: 1.2 }, { type: 'deskLamp', x: 0.78, y: 0.86, s: 1.2 }] },
  { id: 61, palette: 'dawn', bg: 'village', objects: [{ type: 'roadLine', x: 0.5, y: 0.86, s: 1.6 }, { type: 'suitcase', x: 0.3, y: 0.9, s: 0.9 }, { type: 'houseSmall', x: 0.72, y: 0.9, s: 1 }] }
];

// ================================================================ 章节封面

const chapterConfigs = [
  { id: 1, objects: [{ type: 'houseSmall', x: 0.32, y: 0.92, s: 2 }, { type: 'brick', x: 0.55, y: 0.94, s: 1.2 }, { type: 'basinRed', x: 0.74, y: 0.94, s: 1.1 }, { type: 'bulb', x: 0.85, y: 0.76, s: 0.9 }], bg: 'village', palette: 'dusk' },
  { id: 2, objects: [{ type: 'bowl', x: 0.3, y: 0.94, s: 1.5 }, { type: 'steamer', x: 0.5, y: 0.94, s: 1.3 }, { type: 'jarCandy', x: 0.68, y: 0.92, s: 1.1 }, { type: 'deskLamp', x: 0.84, y: 0.86, s: 1.2 }], bg: 'village', palette: 'night' },
  { id: 3, objects: [{ type: 'bookStack', x: 0.3, y: 0.94, s: 1.7 }, { type: 'examPaper', x: 0.5, y: 0.94, s: 1.4 }, { type: 'glasses', x: 0.68, y: 0.9, s: 1.1 }, { type: 'cup', x: 0.85, y: 0.94, s: 0.9 }], bg: 'window', palette: 'indoorCool' },
  { id: 4, objects: [{ type: 'suitcase', x: 0.3, y: 0.94, s: 1.6 }, { type: 'ticket', x: 0.5, y: 0.94, s: 1.3 }, { type: 'badge', x: 0.68, y: 0.92, s: 1.1 }, { type: 'gear', x: 0.84, y: 0.92, s: 1 }], bg: 'rail', palette: 'dusk' },
  { id: 5, objects: [{ type: 'monitor', x: 0.32, y: 0.94, s: 1.6 }, { type: 'ticket', x: 0.52, y: 0.94, s: 1.2 }, { type: 'bottle', x: 0.68, y: 0.94, s: 1.1 }, { type: 'deskLamp', x: 0.84, y: 0.88, s: 1.2 }], bg: 'city', palette: 'night' },
  { id: 6, objects: [{ type: 'badge', x: 0.3, y: 0.92, s: 1.5 }, { type: 'glassCup', x: 0.5, y: 0.94, s: 1.4 }, { type: 'notebook', x: 0.67, y: 0.94, s: 1.3 }, { type: 'gear', x: 0.84, y: 0.92, s: 1 }], bg: 'window', palette: 'indoorCool' },
  { id: 7, objects: [{ type: 'apron', x: 0.3, y: 0.92, s: 1.5 }, { type: 'bowl', x: 0.5, y: 0.94, s: 1.3 }, { type: 'cribSmall', x: 0.7, y: 0.94, s: 1.2 }, { type: 'magpie', x: 0.87, y: 0.78, s: 1 }], bg: 'village', palette: 'wedding' }
];

// ================================================================ 人物静物

const portraitConfigs = [
  { kind: 'me', objects: [{ type: 'laptop', x: 0.34, y: 0.94, s: 1.6 }, { type: 'glasses', x: 0.58, y: 0.9, s: 1.2 }, { type: 'cup', x: 0.76, y: 0.94, s: 1 }, { type: 'roadLine', x: 0.5, y: 0.62, s: 1 }], bg: 'city', palette: 'night' },
  { kind: 'father', objects: [{ type: 'hatStraw', x: 0.32, y: 0.94, s: 1.5 }, { type: 'trowel', x: 0.52, y: 0.92, s: 1.5 }, { type: 'cup', x: 0.7, y: 0.94, s: 1.2 }, { type: 'brick', x: 0.85, y: 0.94, s: 1 }], bg: 'village', palette: 'indoorWarm' },
  { kind: 'mother', objects: [{ type: 'apron', x: 0.3, y: 0.92, s: 1.5 }, { type: 'steamer', x: 0.5, y: 0.94, s: 1.3 }, { type: 'tinBox', x: 0.7, y: 0.94, s: 1.2 }, { type: 'dumplings', x: 0.85, y: 0.94, s: 0.9 }], bg: 'village', palette: 'indoorWarm' },
  { kind: 'great-grandma', objects: [{ type: 'basinRed', x: 0.36, y: 0.94, s: 1.6 }, { type: 'jarCandy', x: 0.62, y: 0.92, s: 1.2 }, { type: 'plant', x: 0.82, y: 0.94, s: 1 }], bg: 'village', palette: 'dawn' },
  { kind: 'wife', objects: [{ type: 'cup', x: 0.32, y: 0.94, s: 1.2 }, { type: 'cup', x: 0.48, y: 0.94, s: 1.2 }, { type: 'osmanthus', x: 0.7, y: 0.94, s: 1.3 }, { type: 'phone', x: 0.87, y: 0.94, s: 0.9 }], bg: 'none', palette: 'indoorWarm' },
  { kind: 'daughter', objects: [{ type: 'shoeChild', x: 0.32, y: 0.94, s: 1.4 }, { type: 'shoeChild', x: 0.44, y: 0.94, s: 1.4 }, { type: 'book', x: 0.62, y: 0.94, s: 1.3, options: { open: true } }, { type: 'magpie', x: 0.83, y: 0.82, s: 0.9 }], bg: 'none', palette: 'morning' },
  { kind: 'ouyang', objects: [{ type: 'glassCup', x: 0.32, y: 0.94, s: 1.6 }, { type: 'notebook', x: 0.54, y: 0.94, s: 1.4 }, { type: 'pen', x: 0.72, y: 0.92, s: 1.2 }, { type: 'plant', x: 0.86, y: 0.94, s: 0.9 }], bg: 'window', palette: 'indoorCool' },
  { kind: 'lihengjun', objects: [{ type: 'caliper', x: 0.34, y: 0.92, s: 1.6 }, { type: 'gear', x: 0.54, y: 0.92, s: 1.2 }, { type: 'glove', x: 0.72, y: 0.94, s: 1.1 }, { type: 'cup', x: 0.86, y: 0.94, s: 0.8 }], bg: 'none', palette: 'dusk' }
];

// ================================================================ 生成

const heroSvg = () => {
  const w = 1792;
  const h = 1024;
  const p = P.dawn;
  const rand = mulberry32(900);
  let s = paperBase(w, h, p, rand);
  s += painterlyDefs();
  s += O.villageLine(w, h, p, rand);
  s += O.cityLine(w, h, p, rand);
  s += curve([[0, h * 0.8], [w * 0.22, h * 0.74], [w * 0.46, h * 0.8], [w * 0.7, h * 0.73], [w, h * 0.78]], { color: p.soil, width: 5, opacity: 0.45, rand });
  s += curve([[0, h * 0.84], [w * 0.22, h * 0.78], [w * 0.46, h * 0.84], [w * 0.7, h * 0.77], [w, h * 0.82]], { color: p.inkSoft, width: 1, opacity: 0.15, rand });
  let obj = '';
  obj += O.houseSmall(w * 0.08, h * 0.79, 2.1, p, rand);
  obj += O.suitcase(w * 0.22, h * 0.87, 1.8, p, rand);
  obj += O.ticket(w * 0.32, h * 0.9, 2.1, p, rand);
  obj += O.gear(w * 0.42, h * 0.85, 1.9, p, rand);
  obj += O.badge(w * 0.52, h * 0.89, 2.0, p, rand);
  obj += O.monitor(w * 0.63, h * 0.89, 1.9, p, rand);
  obj += O.houseSmall(w * 0.74, h * 0.81, 1.7, p, rand);
  obj += O.cribSmall(w * 0.85, h * 0.89, 1.7, p, rand);
  obj += O.magpie(w * 0.94, h * 0.6, 2.0, p, rand);
  s += rough(obj, 'roughFine');
  s += softGlow(w * 0.5, h * 0.42, w * 0.4, h * 0.26, p.warm, 0.07);
  s += seal(w, h, p);
  s += grainStrokes(w, h, rand, p.ink, { count: 160, opacity: 0.05, length: 16 });
  s += grainOverlay(w, h, 0.07);
  s += vignette(w, h, p);
  s += frame(w, h, p);
  return svgDoc(w, h, s);
};

await fs.mkdir(OUT, { recursive: true });
const write = (name, svg) => fs.writeFile(path.join(OUT, `${name}.svg`), svg, 'utf8');

for (const item of S) {
  const svg = stillLife(1024, 768, { seed: 1000 + item.id, palette: item.palette, bg: item.bg, objects: item.objects, boost: 1.35 });
  await write(`story-${String(item.id).padStart(2, '0')}`, svg);
}
for (const item of chapterConfigs) {
  const svg = stillLife(1536, 1024, { seed: 2000 + item.id, palette: item.palette, bg: item.bg, objects: item.objects, boost: 1.25 });
  await write(`chapter-${item.id}`, svg);
}
for (const item of portraitConfigs) {
  const svg = stillLife(900, 1200, { seed: 3000 + item.kind.length, palette: item.palette, bg: item.bg, objects: item.objects, boost: 1.2 });
  await write(`character-${item.kind}`, svg);
}
await write('hero-home', heroSvg());

console.log('Object-study illustrations generated:', S.length + chapterConfigs.length + portraitConfigs.length + 1);
