import { readFileSync } from 'node:fs';
import { contrast } from './color.mjs';

function check(foreground, background, target = 4.5) {
  const ratio = contrast(foreground, background);
  const pass = ratio >= target;
  console.log(foreground, background, ratio.toFixed(3) + ':1', '>=', target, pass ? 'PASS' : 'FAIL');
  if (!pass) process.exitCode = 1;
}

const args = process.argv.slice(2);
if (!args.length) {
  const { base, accents, cards, text, fills } = JSON.parse(
    readFileSync(new URL('../assets/cima.json', import.meta.url), 'utf8'));
  for (const bg of [base.paper, base.card, base.tint, ...Object.values(cards)]) {
    check(base.ink, bg);
    check(base.muted, bg);
  }
  for (const bg of Object.values(accents)) check(base.ink, bg);
  for (const name of fills) {
    check(text[name], cards[name]);
    check(text[name], base.card);
    check(text[name], base.track, 3);
    check(text[name], accents[name], 3);
  }
  for (const color of [base.primary, base.secondary]) {
    check(color, base.card);
    check(color, base.paper);
  }
} else if (args.length === 2 || (args.length === 3 && ['3', '4.5', '7'].includes(args[2]))) {
  check(args[0], args[1], args[2] ? Number(args[2]) : 4.5);
} else {
  console.error('node contrast.mjs "#RRGGBB" "#RRGGBB" [3|4.5|7]');
  process.exitCode = 2;
}
