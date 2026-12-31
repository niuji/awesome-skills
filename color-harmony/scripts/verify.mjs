import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { contrast, luminance } from './color.mjs';

const asset = name => new URL('../assets/' + name, import.meta.url);
const read = name => readFileSync(asset(name), 'utf8').replaceAll('\r\n', '\n');
const themes = JSON.parse(read('themes.json'));
const legacy = JSON.parse(read('cima.json'));
assert.deepEqual(Object.values(legacy.accents), ['#94D7EA','#B39DCB','#FADAE7','#93C594','#EAB883','#F3F0B9']);
for (const group of ['base','accents','cards','text']) {
  for (const [key, value] of Object.entries(legacy[group])) {
    assert(read('cima.css').includes('--cima-' + group + '-' + key + ': ' + value + ';'));
    if (group === 'base') assert.equal(themes.cima.ui[key], value);
  }
}
assert.deepEqual(themes.cima.category, legacy.fills.map(key => legacy.text[key]));
const families = ['cima','ink','pine','clay','duo','polar'];
const originals = Object.fromEntries(families.map(id => [id,themes[id]]));
// Freeze the six complete default records from 75d69b9, independent of whitespace.
assert.equal(createHash('sha256').update(JSON.stringify(originals)).digest('hex'),
  '81608a46abd389586a895c560dad3aea3e31d01fcee5622c42ec0aea28344085');
const alternate = id => id + (id === 'polar' ? '-light' : '-dark');
assert.deepEqual(Object.keys(themes).sort(), [...families,...families.map(alternate)].sort());
// Hue drift is a guard against swapping series or signs, not a perceptual metric.
function hue(hex) {
  const [r,g,b] = hex.slice(1).match(/../g).map(x => parseInt(x,16));
  const hi = Math.max(r,g,b), delta = hi - Math.min(r,g,b);
  return 60 * (hi === r ? (g-b)/delta : hi === g ? 2+(b-r)/delta : 4+(r-g)/delta);
}
function paired(a,b) {
  const gap = Math.abs(hue(a)-hue(b));
  assert(Math.min(gap,360-gap) < 35, 'Check paired hues ' + a + ' ' + b);
}
for (const family of families) {
  const a = themes[family], b = themes[alternate(family)];
  a.category.forEach((hex,i) => paired(hex,b.category[i]));
  for (const i of [0,4]) paired(a.diverging[i],b.diverging[i]);
}
let css = '/* Generated from themes.json by node scripts/verify.mjs --write */\n';
for (const [id, theme] of Object.entries(themes)) {
  const { ui, mode, category, sequential, diverging } = theme;
  const family = id.split('-')[0];
  assert.equal(mode, id === 'polar' || id.endsWith('-dark') ? 'dark' : 'light');
  assert.deepEqual(Object.keys(theme).sort(),Object.keys(themes.cima).sort());
  assert.deepEqual(Object.keys(ui).sort(),Object.keys(themes.cima.ui).sort());
  for (const key of ['name','use','avoid']) assert(theme[key].trim());
  assert(read('preview.html').includes('value="' + family + '"'));
  css += '\n[data-harmony="' + id + '"]';
  if (id !== family) css += ',\n[data-harmony="' + family + '"][data-mode="' + mode + '"]';
  css += ' {\n';
  for (const [group, values] of Object.entries({ui, category, sequential, diverging})) {
    if (group !== 'ui') {
      assert(Array.isArray(values));
      assert.equal(values.length,group === 'category' ? 4 : 5);
      assert.equal(new Set(values).size,values.length);
    }
    for (const [key, value] of Object.entries(values)) {
      luminance(value);
      css += '  --ch-' + group + '-' + (Array.isArray(values) ? Number(key)+1 : key) + ': ' + value + ';\n';
    }
  }
  css += '}\n';
  const direction = mode === 'dark' ? 1 : -1;
  assert(direction * (luminance(ui.ink)-luminance(ui.paper)) > 0,id + ' ink direction');
  assert(direction * (luminance(ui.primary)-luminance(ui['on-primary'])) > 0,id + ' button direction');
  function ordered(scale) {
    for (let i = 1; i < scale.length; i++) {
      assert(direction * (luminance(scale[i]) - luminance(scale[i-1])) > 0, id + ' ' + scale);
    }
  }
  ordered(sequential);
  ordered(diverging.slice(0,3).reverse());
  ordered(diverging.slice(2));
  const minima = {};
  function check(role, fg, bg, target) {
    const ratio = contrast(fg,bg);
    assert(ratio >= target, [id,role,fg,bg,ratio].join(' '));
    minima[role] = Math.min(minima[role] ?? Infinity, ratio);
  }
  for (const bg of [ui.paper,ui.card,ui.tint]) {
    for (const fg of [ui.ink,ui.muted,ui.primary,ui.secondary]) check('text',fg,bg,4.5);
    check('large',ui.ink,bg,3);
    check('control',ui.primary,bg,3);
  }
  check('button',ui['on-primary'],ui.primary,4.5);
  if (id === 'cima') {
    legacy.fills.forEach((key,i) => check('outline',category[i],legacy.accents[key],3));
  }
  for (const fg of category) {
    check('bar',fg,ui.card,3);
    check('bar',fg,ui.track,3);
  }
  console.log(id, Object.entries(minima).map(([k,v])=>k+'='+v.toFixed(3)).join(' '), 'scales PASS');
}
if (process.argv[2] === '--write') writeFileSync(asset('themes.css'), css);
assert.equal(read('themes.css'),css);
// Preview toolbar: normal text, selected mode, focus and control outline.
for (const bg of ['#EEF0F2','#FFFFFF']) {
  for (const color of ['#172737','#475569','#23384B']) assert(contrast(color,bg) >= 4.5);
  for (const color of ['#64748B','#1254AA']) assert(contrast(color,bg) >= 3);
}
function cli(status,...args) {
  const result = spawnSync(process.execPath,[fileURLToPath(new URL('contrast.mjs',import.meta.url)),...args],{encoding:'utf8'});
  assert.equal(result.status,status,result.stderr + result.stdout);
  return result.stdout;
}
assert.equal(cli(0).match(/PASS/g).length,40);
console.log('CIMA presets 40 PASS');
cli(0,'#1F3143','#94D7EA');
cli(0,'#205E78','#E5E9ED','3');
cli(1,'#FFFFFF','#94D7EA');
cli(2,'#FFFFFF','#000000','5');
cli(1,'bad','#FFFFFF');

assert.match(cli(1,'#6868E2','#FFFFFF'), /4[.]500:1 .*FAIL/);
console.log('CSS, JSON, original CLI and exit codes PASS');
