// node test.mjs … 旧URLの行き先、内部リンク、訳し漏れ、料金計算を検査する
import { SITE_ROOT } from './config.mjs';
import fs from 'node:fs';
import { container as c, langs } from './data/site.mjs';
const D = new URL('./docs/', import.meta.url).pathname, bad = [];
const files = langs.flatMap(([l]) => fs.readdirSync(D + (l === 'ja' ? '' : l)).filter(f => f.endsWith('.html')).map(f => (l === 'ja' ? '' : l + '/') + f));
const html = Object.fromEntries(files.map(f => [f, fs.readFileSync(D + f, 'utf8')]));
const has = (f, id) => html[f] && (!id || html[f].includes(`id="${id}"`));
let links = 0;
for (const f of files) {
  const dir = f.includes('/') ? f.split('/')[0] + '/' : '';
  for (const [, h] of html[f].matchAll(/(?:href|value)="([^"]*\.html[^"]*)"/g)) { links++;
    const [p, id] = h.split('#'); const q = p.split('?')[0]; const t = q.startsWith(SITE_ROOT) ? q.slice(SITE_ROOT.length) || 'index.html' : q.startsWith('../') ? q.slice(3) : dir + q;
    if (!has(t, id)) bad.push(`リンク切れ ${f} → ${h}`); }
  const ids = [...html[f].matchAll(/ id="([^"]+)"/g)].map(m => m[1]); if (new Set(ids).size < ids.length) bad.push('id重複 ' + f);
  if ((html[f].match(/<h1/g) || []).length !== 1) bad.push('h1が1つでない ' + f);
  if (dir && dir !== 'zh/') { const s = html[f].replace(/<(\w+)[^>]*lang="(?:ja|zh)"[^>]*>[\s\S]*?<\/\1>/g, '').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ''); const m = s.match(/[ぁ-んァ-ヶ一-龠]{2,}/); if (m) bad.push(`日本語が残る ${f}: ${m[0]}`); }
}
const red = Object.fromEntries(fs.readFileSync(D + '_redirects', 'utf8').trim().split('\n').map(l => { const [a, b] = l.split(' '); return [decodeURI(a), b.slice(1)]; }));
const old = fs.readFileSync(new URL('./data/old-urls.txt', import.meta.url), 'utf8').trim().split('\n');
for (const u of old) { if (u === '/request') continue; // パスワード付きの従業員用。READMEの「公開前」を参照
  const to = red[u.normalize('NFC')] || (u === '/' ? 'index' : u.slice(1)), [p, id] = to.split('#'); if (!has(p + '.html', id)) bad.push('旧URLの行き先なし ' + u); }
if (Math.round((c[2] + c.ship) * 1.1) !== 56100) bad.push('料金');
console.log(`${files.length}ファイル、リンク${links}本、旧URL${old.length}件`); console.log(bad.length ? [...new Set(bad)].slice(0, 40).join('\n') : 'すべて合格'); process.exit(bad.length ? 1 : 0);
