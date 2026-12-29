const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
// 言語：選択を記憶し、外から来た最初の1ページだけ前回の言語へ移す
const lg = $('.lang select'), store = { get: () => { try { return localStorage.getItem('kaitec-lang'); } catch { return null; } }, set: v => { try { localStorage.setItem('kaitec-lang', v); } catch {} } };
lg.addEventListener('change', () => { store.set(lg.selectedOptions[0].dataset.l); location.href = lg.value + location.search + location.hash; });
const want = store.get(), cur = $('option[selected]', lg)?.dataset.l;
if (want && want !== cur && cur === 'ja' && !document.referrer.startsWith(location.origin) && !$('.p-404')) { const o = $$('option', lg).find(x => x.dataset.l === want); if (o) location.replace(o.value + location.search + location.hash); }
// メニュー：外側クリックとEscで閉じる
document.addEventListener('click', e => $$('header details[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; }));
document.addEventListener('keydown', e => { if (e.key === 'Escape') $$('header details[open]').forEach(d => { d.open = false; $('summary', d).focus(); }); });
// 見積：トップで選んだ種類を引き継ぐ、坪→㎡
const kind = $('#kind'), k = new URLSearchParams(location.search).get('k');
if (kind && k && $$('option', kind).some(o => o.value === k)) kind.value = k;
$('#tsubo')?.addEventListener('input', e => { const v = +e.target.value; $('.m2').textContent = v > 0 ? `≈ ${(v * 3.30579).toFixed(1)} m²` : ''; });
// フォーム
$$('.form').forEach(f => {
  const m = JSON.parse(f.dataset.m), st = $('.status', f);
  const check = i => { const e = $('#' + i.id + '-e'); if (!e) return true; const bad = i.required && !i.value.trim() ? m.q_err : i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value) ? m.q_errm : ''; e.textContent = bad; e.hidden = !bad; i.setAttribute('aria-invalid', !!bad); return !bad; };
  f.addEventListener('focusout', e => { if (e.target.id && (e.target.value || e.target.getAttribute('aria-invalid') === 'true')) check(e.target); });
  f.addEventListener('submit', async e => {
    e.preventDefault(); st.textContent = '';
    const bad = $$('input[id],textarea[id]', f).filter(i => !check(i)); if (bad.length) return bad[0].focus();
    if (!f.dataset.endpoint) { st.textContent = m.f_demo; return; }
    const b = $('button', f); b.disabled = true;
    try { const r = await fetch(f.dataset.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(f))) }); if (!r.ok) throw 0; st.textContent = m.f_ok; f.reset(); } catch { st.textContent = m.f_ng; }
    b.disabled = false;
  });
});
// コンテナ料金
const c = $('.calc');
if (c) { const p = JSON.parse(c.dataset.p), show = (r, v) => { $(`[data-r=${r}] bdi`, c).textContent = c.dataset.cur.replace('x', v.toLocaleString(c.dataset.loc, { useGrouping: 'always' })); };
  const run = () => { const b = p[c.elements.s.value], f = c.elements.t.checked ? p.ship : 0, x = Math.round((b + f) * .1); show('b', b); show('f', f); show('x', x); show('a', b + f + x); $('[data-r=f]', c).hidden = !f; $('.out', c).hidden = !!f; };
  c.addEventListener('change', run); run(); }
// 声の絞り込み
const fs = $$('[data-f]');
if (fs.length) { const run = () => { let n = 0; $$('.voice').forEach(v => { const ok = fs.every(s => !s.value || v.dataset[s.dataset.f].split(' ').includes(s.value)); v.hidden = !ok; n += ok; }); $('.cnt').textContent = n; $('.zero').hidden = n > 0; }; fs.forEach(s => s.addEventListener('change', run)); run(); }
