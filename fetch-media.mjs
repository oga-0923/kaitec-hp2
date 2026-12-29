// 公式サイトの写真を docs/img/ 用に保存する。カイテックの使用許可を得てから実行し、config.mjs の LOCAL_MEDIA を true にする
import fs from 'node:fs';
const dir = new URL('./media/', import.meta.url).pathname; fs.mkdirSync(dir, { recursive: true });
for (const [f, u] of Object.entries(JSON.parse(fs.readFileSync(new URL('./data/media-list.json', import.meta.url))))) {
  if (fs.existsSync(dir + f)) continue;
  const r = await fetch(u); if (!r.ok) { console.error('失敗', r.status, f); continue; }
  fs.writeFileSync(dir + f, Buffer.from(await r.arrayBuffer())); console.log(f);
}
