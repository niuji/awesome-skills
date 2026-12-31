import assert from 'node:assert/strict';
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
assert.deepEqual(Object.keys(themes), ['cima','ink','pine','clay','duo','polar']);
let css = '/* Generated from themes.json by node scripts/verify.mjs --write */\n';
for (const [id, theme] of Object.entries(themes)) {
  const { ui, mode, category, sequential, diverging } = theme;
  assert.equal(mode, id === 'polar' ? 'dark' : 'light');
  assert(read('preview.html').includes('value="' + id + '">' + theme.name));
  css += '\n[data-harmony="' + id + '"] {\n';
  for (const [group, values] of Object.entries({ui, category, sequential, diverging})) {
    if (group !== 'ui') assert.equal(new Set(values).size, group === 'category' ? 4 : 5);
    for (const [key, value] of Object.entries(values)) {
      luminance(value);
      css += '  --ch-' + group + '-' + (Array.isArray(values) ? Number(key)+1 : key) + ': ' + value + ';\n';
    }
  }
  css += '}\n';
  const direction = mode === 'dark' ? 1 : -1;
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
function cli(status,...args) {
  const result = spawnSync(process.execPath,[fileURLToPath(new URL('contrast.mjs',import.meta.url)),...args],{encoding:'utf8'});
  assert.equal(result.status,status,result.stderr + result.stdout);
  return result.stdout;
}
console.log('CIMA presets',cli(0).match(/PASS/g).length);
cli(0,'#1F3143','#94D7EA');
cli(0,'#205E78','#E5E9ED','3');
cli(1,'#FFFFFF','#94D7EA');
cli(2,'#FFFFFF','#000000','5');
cli(1,'bad','#FFFFFF');

assert.match(cli(1,'#6868E2','#FFFFFF'), /4[.]500:1 .*FAIL/);
console.log('CSS, JSON, original CLI and exit codes PASS');
