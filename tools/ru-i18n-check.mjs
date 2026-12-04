// Проверка русского перевода StageTracks RU против английского en.ts.
// Запуск из корня проекта (нужен Node 22.13+ или новее, у пользователя Node 24):
//   node tools/ru-i18n-check.mjs
//   LIST=transport. node tools/ru-i18n-check.mjs     (список непереведённых ключей с префиксом)
// Что проверяет: ключи ru существуют в en; плейсхолдеры {{...}} совпадают;
// у каждого множественного числа есть формы one/few/many/other.
import fs from 'node:fs';
import m from 'node:module';
import path from 'node:path';

const root = process.cwd();
const dir = path.join(root, 'apps/desktop/src/shared/i18n');

function load(p, stubs = {}) {
  let src = fs.readFileSync(p, 'utf8');
  src = m.stripTypeScriptTypes(src, { mode: 'strip' });
  src = src.replace(/^import .*$/mg, '').replace(/^export default (\w+);?$/mg, 'return $1;');
  return new Function(...Object.keys(stubs), src)(...Object.values(stubs));
}
const stubs = { EQ_TEXTS: { en: {}, es: {}, ru: {} }, CHART_SOURCE_TEXTS: { en: {}, es: {}, ru: {} } };
const en = load(path.join(dir, 'en.ts'), stubs);
const flat = (o, p = '', out = {}) => {
  for (const [k, v] of Object.entries(o)) {
    const kk = p ? p + '.' + k : k;
    if (v && typeof v === 'object') flat(v, kk, out); else out[kk] = v;
  }
  return out;
};
const fe = flat(en);
const ru = {};
for (const f of fs.readdirSync(path.join(dir, 'ru')).filter((f) => f.endsWith('.ts'))) {
  Object.assign(ru, flat(load(path.join(dir, 'ru', f))));
}
const ph = (s) => [...String(s).matchAll(/\{\{(\w+)\}\}/g)].map((x) => x[1]).sort().join(',');
const pl = /_(zero|one|two|few|many|other)$/;
let bad = 0;
const covered = new Set();
for (const [k, v] of Object.entries(ru)) {
  let ek = k;
  if (!(k in fe)) {
    const b = k.replace(pl, '');
    if (pl.test(k) && (b + '_other') in fe) ek = b + '_other';
  }
  if (!(ek in fe)) { console.log('UNKNOWN KEY', k); bad++; continue; }
  covered.add(ek);
  const isPl = pl.test(k) && (k.replace(pl, '') + '_other') in fe;
  let ok;
  if (isPl) {
    const b = k.replace(pl, '');
    const allowed = new Set((ph(fe[b + '_one'] ?? '') + ',' + ph(fe[b + '_other'])).split(',').filter(Boolean));
    const got = ph(v).split(',').filter(Boolean);
    ok = got.every((x) => allowed.has(x));
    if (/_other$/.test(k) || /_(few|many)$/.test(k)) {
      ok = ok && ph(fe[b + '_other']).split(',').filter(Boolean).every((x) => got.includes(x));
    }
  } else ok = ph(v) === ph(fe[ek]);
  if (!ok) { console.log('PLACEHOLDER MISMATCH', k, '|', ph(fe[ek]), 'vs', ph(v)); bad++; }
  if (typeof v !== 'string' || !v.trim()) { console.log('EMPTY', k); bad++; }
}
for (const k of Object.keys(ru)) {
  if (k.endsWith('_one')) {
    const b = k.slice(0, -4);
    for (const s of ['few', 'many', 'other']) if (!((b + '_' + s) in ru)) { console.log('MISSING PLURAL', b + '_' + s); bad++; }
  }
}
const total = Object.keys(fe).length;
console.log(`translated en-keys: ${covered.size}/${total} (${(100 * covered.size / total).toFixed(1)}%), problems: ${bad}`);
if (process.env.LIST) for (const k of Object.keys(fe)) if (!covered.has(k) && k.startsWith(process.env.LIST)) console.log(k, '=', JSON.stringify(fe[k]));
