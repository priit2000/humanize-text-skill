#!/usr/bin/env node
// Decode HTML dash references and remove soft hyphens, then run two passes:
//   Pass 1: "<space><dash><space>" -> ", "  (comma + space)
//   Pass 2: any remaining "<dash>" -> "-"   (keyboard hyphen, U+002D)
// Dashes covered: U+2010 hyphen, U+2011 non-breaking hyphen, U+2012 figure dash,
//                 U+2013 en dash, U+2014 em dash, U+2015 horizontal bar, U+2212 minus sign
// Usage: node fix-dashes.js <file> [<file> ...]   (edits files in place, prints counts)

const fs = require('fs');

const PASS1_DASHES = '‐‑‒–—―';   // typographic dashes only; U+2212 minus excluded so "5 − 3" keeps its meaning
const PASS2_DASHES = '‐‑‒–—―−';  // all seven, including U+2212 minus
const PASS1 = new RegExp(` [${PASS1_DASHES}] `, 'g');
const PASS2 = new RegExp(`[${PASS2_DASHES}]`, 'g');

const NAMED_DASHES = new Map([
  ['dash', '‐'],
  ['hyphen', '‐'],
  ['ndash', '–'],
  ['mdash', '—'],
  ['horbar', '―'],
  ['minus', '−'],
  ['shy', '\u00AD'],
]);

const NUMERIC_DASHES = new Map([
  [45, '-'],
  [150, '–'], // Legacy HTML numeric references use Windows-1252 here.
  [151, '—'],
  [173, '\u00AD'],
  [8208, '‐'],
  [8209, '‑'],
  [8210, '‒'],
  [8211, '–'],
  [8212, '—'],
  [8213, '―'],
  [8722, '−'],
]);

// Each escaped ampersand can wrap another reference, as in &amp;amp;ndash;.
const DASH_ENTITY = /&(?:(?:amp|AMP|#0*38|#[xX]0*26);)*(?:(dash|hyphen|ndash|mdash|horbar|minus|shy);|(shy)(?![A-Za-z0-9=])|#(?:[xX]([0-9a-fA-F]+)|([0-9]+));?)/g;

function normalizeDashEntities(text) {
  return text.replace(DASH_ENTITY, (original, name, bareShy, hex, decimal) => {
    if (name || bareShy) return NAMED_DASHES.get(name || bareShy);
    const code = hex ? parseInt(hex, 16) : Number(decimal);
    return NUMERIC_DASHES.get(code) ?? original;
  });
}

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error('Usage: node fix-dashes.js <file> [<file> ...]');
  process.exit(1);
}

for (const file of files) {
  let text = fs.readFileSync(file, 'utf8');
  text = normalizeDashEntities(text).replace(/\u00AD/g, '');
  const n1 = (text.match(PASS1) || []).length;
  text = text.replace(PASS1, ', ');
  const n2 = (text.match(PASS2) || []).length;
  text = text.replace(PASS2, '-');
  fs.writeFileSync(file, text);
  console.log(`${file}: pass1 (spaced dash -> comma): ${n1}, pass2 (bare dash -> hyphen): ${n2}`);
  const saved = fs.readFileSync(file, 'utf8');
  if (PASS2.test(saved) || saved.includes('\u00AD') || normalizeDashEntities(saved) !== saved) {
    console.error(`WARNING: dash characters or HTML dash references remain in ${file}`);
    process.exitCode = 2;
  }
  PASS2.lastIndex = 0;
}
