// node build.mjs → docs/ に 12ページ×11言語を書き出す。外部パッケージ不要
import fs from 'node:fs';
import { PROPOSAL, BASE, SITE_ROOT, FORM_ENDPOINT, LOCAL_MEDIA } from './config.mjs';
import * as D from './data/site.mjs';
const { langs, TEL, photo, biz } = D;
const ROOT = new URL('./', import.meta.url).pathname, OUT = ROOT + 'docs/';
const rd = f => fs.readFileSync(ROOT + f, 'utf8');
const voices = JSON.parse(rd('data/voices.json')), oldPosts = JSON.parse(rd('data/old-posts.json'));
const load = l => Object.fromEntries(rd(`data/i18n/${l}.txt`).split('\n').filter(Boolean).map(x => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const JA = load('ja'), keys = Object.keys(JA);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const HL = { zh: 'zh-Hans', pt: 'pt-BR' };
const media = new Map();
const PAGES = ['index', ...biz.map(b => b[0]), 'onlinequote', 'contact', 'companyoverview', 'certifications', 'blog', 'kyujin', '404'];

function make(lang) {
  const T = load(lang), miss = keys.filter(k => !T[k]), extra = Object.keys(T).filter(k => !JA[k]);
  if (miss.length || extra.length) throw new Error(`${lang}: 不足 ${miss} / 余分 ${extra}`);
  const ja = lang === 'ja', R = ja ? '' : '../', loc = { es: 'es', pt: 'pt-BR', id: 'id', fr: 'fr', ru: 'ru' }[lang] || 'en-US';
  const t = k => { if (!T[k]) throw new Error('文言なし: ' + k); return esc(T[k]); };
  const h = k => t(k).split('|').map(x => `<span class="ln">${x}</span>`).join(ja || lang === 'zh' ? '' : ' ');
  const src = (id, w, hh) => { const f = `${id.slice(7, 15)}-${w}x${hh}.jpg`, u = `https://static.wixstatic.com/media/${id}/v1/fill/w_${w},h_${hh},al_c,q_82/${f}`; media.set(f, u); return LOCAL_MEDIA ? `${R}img/${f}` : u; };
  const raw = id => { const f = id.replace('~', '-'), u = 'https://static.wixstatic.com/media/' + id; media.set(f, u); return LOCAL_MEDIA ? `${R}img/${f}` : u; };
  const img = (k, w, hh, alt = '', c = '', eager) => `<img src="${src(photo[k], w, hh)}" width="${w}" height="${hh}" alt="${alt}"${c && ` class="${c}"`}${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;
  const telTxt = n => ja ? n : '+81-' + n.slice(1), telA = (n, c = '') => `<a href="tel:${telTxt(n).replace(/-/g, '')}" dir="ltr"${c && ` class="${c}"`}>${telTxt(n)}</a>`;
  const yen = v => { const n = v.toLocaleString(loc, { useGrouping: 'always' }); return ja ? n + '円' : lang === 'zh' ? n + '日元' : '¥' + n; };
  const date = d => ja ? d.replace(/-0?/g, '.') : new Intl.DateTimeFormat(HL[lang] || lang, { dateStyle: 'medium', timeZone: 'UTC', numberingSystem: 'latn' }).format(new Date(d));
  const ext = (href, b, c = '') => `<a href="${href}" target="_blank" rel="noopener"${c && ` class="${c}"`}>${b}</a>`;
  const btn = (href, k, c = '') => `<a class="btn ${c}" href="${href}">${t(k)}</a>`;
  const area = a => a === 'none' ? t('a_none') : D.areas[a][ja ? 0 : 1];
  const row = (k, v) => `<div><dt>${t(k)}</dt><dd>${v}</dd></div>`;
  const steps = (list, c = '') => `<ol class="steps ${c}">${list.map(([a, b]) => `<li><h3>${t(a)}</h3>${b ? `<p>${t(b)}</p>` : ''}</li>`).join('')}</ol>`;
  const voice = v => `<li class="voice" id="${v.id}" data-area="${v.area}" data-kind="${v.kind}" data-tags="${v.tags.join(' ')}"><time datetime="${v.date}">${date(v.date)}</time><h3>${v.kind === 'none' ? t('k_none') : t('k_' + v.kind)}</h3><p class="where">${area(v.area)}</p>${v.tags.length ? `<p class="tags">${v.tags.map(x => `<span class="${x}">${t('t_' + x)}</span>`).join('')}</p>` : ''}${ext(raw(v.img), t('v_open'))}</li>`;
  const newsList = n => `<ul class="news">${D.news.slice(0, n).map(([d, k]) => `<li><time datetime="${d}">${date(d)}</time><span>${t(k)}</span></li>`).join('')}</ul>`;
  const head = (k, p, ph) => `<section class="phead"><div class="wrap"><h1>${h(k)}</h1><p class="lead">${t(p)}</p></div>${ph ? img(ph, 1600, 620, '', '', true) : ''}</section>`;
  const field = (id, k, o = {}) => { const a = `id="${id}" name="${id}"${o.req ? ' required' : ''}${o.ac ? ` autocomplete="${o.ac}"` : ''} aria-describedby="${id}-e"`;
    const c = o.area ? `<textarea ${a} rows="5"></textarea>` : o.opts ? `<select ${a}>${o.opts}</select>` : `<input ${a} type="${o.type || 'text'}"${o.type === 'number' ? ' min="0" step="any" inputmode="decimal"' : ''}>`;
    return `<div class="field"><label for="${id}">${t(k)}${o.req ? ` <em>${t('q_req')}</em>` : ''}</label>${c}${o.after || ''}<p class="err" id="${id}-e" hidden></p></div>`; };
  const form = b => `<form class="form" novalidate data-endpoint="${FORM_ENDPOINT}" data-m='${esc(JSON.stringify(Object.fromEntries(['q_err', 'q_errm', 'f_demo', 'f_ok', 'f_ng'].map(k => [k, T[k]])))).replace(/'/g, '&#39;')}'>${b}<button class="btn go">${t('q_send')}</button><p class="status" role="status"></p></form>`;
  const who = field('name', 'q_name', { req: 1, ac: 'name' }) + field('email', 'q_mail', { req: 1, type: 'email', ac: 'email' }) + field('tel', 'q_tel', { type: 'tel', ac: 'tel' });
  const other = me => `<nav class="other wrap" aria-label="${t('n_biz')}">${biz.filter(b => b[1] !== me).map(([s, k]) => `<a href="${s}.html">${t('p_' + k)}</a>`).join('')}</nav>`;
  const cnt = {}; voices.forEach(v => { if (v.area !== 'none') cnt[v.area] = (cnt[v.area] || 0) + 1; });
  const max = Math.max(...Object.values(cnt));

  const body = {
    index: () => `<section class="hero"><div class="pic">${img('hero', 1920, 1060, '', '', true)}</div><div class="wrap"><h1>${h('h_h1')}</h1><p>${t('h_lead')}</p><div class="acts">${btn('onlinequote.html', 'n_quote', 'go')}<span class="tel">${t('call')} ${telA(TEL)}</span></div></div></section>
<section class="wrap pick"><h2>${t('pick_h')}</h2><p>${t('pick_p')}</p><ul>${D.pick.map(([k, p]) => `<li><a href="onlinequote.html?k=${k}">${img(p, 400, 260)}<span>${t('k_' + k)}</span></a></li>`).join('')}</ul></section>
<section class="flow"><div class="wrap"><h2>${t('flow_h')}</h2><p class="lead">${t('flow_p')}</p><ol>${[['dem1', 'flow1', 'business-demolition'], ['truck', 'flow2', 'business-container'], ['rec2', 'flow3', 'business-recycling'], ['cew', 'flow4', 'business-cew']].map(([p, k, u]) => `<li><a href="${u}.html">${img(p, 600, 440)}<span>${t(k)}</span></a></li>`).join('')}</ol></div></section>
<section class="wrap bizl"><h2>${t('n_biz')}</h2><ul>${biz.map(([s, k]) => `<li><a href="${s}.html"><strong>${t('p_' + k)}</strong><span>${t('s_' + k)}</span></a></li>`).join('')}</ul></section>
<section class="vh"><div class="wrap two"><div><h2>${t('v_h')}</h2><p>${t('v_p')}</p>${btn('blog.html', 'v_all')}</div><figure><figcaption>${t('v_n')}<b>${voices.length}</b></figcaption><table><caption class="sr">${t('v_area')}</caption>${Object.entries(cnt).sort((a, b) => b[1] - a[1]).map(([a, n]) => `<tr><th scope="row">${area(a)}</th><td><i style="inline-size:${n / max * 82}%"></i>${n}</td></tr>`).join('')}<tr class="none"><th scope="row">${t('a_none')}</th><td>${voices.filter(v => v.area === 'none').length}</td></tr></table></figure></div></section>
<section class="wrap"><h2>${t('st_h')}</h2>${steps([1, 2, 3, 4, 5, 6].map(i => ['st' + i, `st${i}p`]))}</section>
<section class="wrap nums"><h2>${t('num_h')}</h2><dl>${[1, 2, 3, 4].map(i => `<div><dt>${t('num' + i)}</dt><dd>${t(`num${i}_v`)}</dd></div>`).join('')}</dl></section>
<section class="wrap two newsj"><div><h2>${t('nw_h')}</h2>${newsList(3)}</div><a class="jobs" href="kyujin.html">${img('team', 800, 520)}<strong>${h('j_h')}</strong><span>${t('n_job')}</span></a></section>`,
    'business-demolition': () => head('d_h', 's_dem', 'dem1') + `<section class="wrap two"><div><h2>${t('d_list')}</h2><ul class="ticks">${[1, 2, 3, 4, 5, 6].map(i => `<li>${t('d' + i)}</li>`).join('')}</ul></div>${img('dem2', 800, 600)}</section>
<section class="band"><div class="wrap"><h2>${t('d_sep')}</h2><p class="lead">${t('d_sepp')}</p><div class="ways"><div><h3>${t('d_way1')}</h3><p>${t('d_way1p')}</p></div><div><h3>${t('d_way2')}</h3><p>${t('d_way2p')}</p></div></div></div></section>
<section class="wrap two rev"><div><h2>${t('d_safe')}</h2><p>${t('d_safep')}</p></div>${img('safe', 800, 600)}</section><section class="wrap"><h2>${t('st_h')}</h2>${steps([1, 2, 3, 4, 5, 6].map(i => ['st' + i, `st${i}p`]))}</section>` + other('dem'),
    'business-asb': () => head('as_h', 'as_p') + `<section class="wrap two"><div>${steps([['as1', 'as1p'], ['as2', 'as2p'], ['as3', 'as3p']], 'col')}</div>${img('asb', 800, 800)}</section><section class="band"><div class="wrap"><p class="big">${t('as_q')}</p>${btn('onlinequote.html?k=asb', 'n_quote', 'go')}</div></section>` + other('asb'),
    'business-cew': () => head('c_h', 'c_p') + `<section class="wrap trio">${[['c1', 'cew'], ['c2', 'cew2'], ['c3', 'cew1']].map(([k, p]) => `<div>${img(p, 600, 600)}<h2>${t(k)}</h2><p>${t(k + 'p')}</p></div>`).join('')}</section>` + other('cew'),
    'business-recycling': () => head('r_h', 'r_p', 'rec1') + `<section class="wrap">${steps([['r1'], ['r2'], ['r3']])}</section><section class="wrap two"><div><h2>${t('r_why')}</h2><p>${t('r_whyp')}</p></div>${img('rec2', 800, 560)}</section>` + other('rec'),
    'business-container': () => head('o_h', 'o_p', 'con') + `<section class="wrap two"><form class="calc" data-p='${JSON.stringify(D.container)}' data-loc="${loc}" data-cur="${ja ? 'x円' : lang === 'zh' ? 'x日元' : '¥x'}"><h2>${t('o_calc')}</h2><fieldset><legend>${t('o_size')}</legend>${[2, 4, 8].map(s => `<label><input type="radio" name="s" value="${s}"${s === 2 ? ' checked' : ''}><span dir="ltr">${s}㎥</span></label>`).join('')}</fieldset><label class="chk"><input type="checkbox" name="t" checked> ${t('o_toyo')}</label>
<dl aria-live="polite">${[['o_base', 'b', 33000], ['o_ship', 'f', 18000], ['o_tax', 'x', 5100], ['o_total', 'a', 56100]].map(([k, o, v]) => `<div data-r="${o}"><dt>${t(k)}</dt><dd><bdi>${yen(v)}</bdi></dd></div>`).join('')}</dl><p class="out" hidden>${t('o_out')}</p><p class="note">${t('o_note')}</p></form><div>${img('con1', 800, 560)}<p class="note">${t('o_dim')}</p><h2>${t('o_law')}</h2><p>${t('o_lawp')}</p></div></section>` + other('con'),
    onlinequote: () => head('q_h', 'q_p') + `<section class="wrap narrow">${form(field('kind', 'q_kind', { opts: D.kinds.map(k => `<option value="${k}">${t('k_' + k)}</option>`).join('') }) + field('place', 'q_place', { ac: 'street-address' }) + `<div class="pair">${field('tsubo', 'q_tsubo', { type: 'number', after: '<output class="m2" for="tsubo" dir="ltr"></output>' })}${field('road', 'q_road', { type: 'number' })}</div>` + `<fieldset class="field"><legend>${t('q_gap')}</legend>${['yes', 'no', 'unk'].map(x => `<label><input type="radio" name="gap" value="${x}"${x === 'unk' ? ' checked' : ''}>${t('q_' + x)}</label>`).join('')}</fieldset>` + field('memo', 'q_memo', { area: 1 }) + who)}</section>`,
    contact: () => head('ct_h', 'ct_p') + `<section class="wrap two"><div><ul class="tels">${D.offices.filter(o => o[4]).map(o => `<li><h2>${t(o[0])}</h2>${telA(o[4])}<p>FAX <bdi>${telTxt(o[5])}</bdi></p></li>`).join('')}</ul></div>${form(who + field('memo', 'q_msg', { area: 1, req: 1 }))}</section>`,
    companyoverview: () => head('co_h', 'h_lead') + `<section class="wrap two" id="message"><div><h2>${t('co_msg')}</h2><p>${t('co_msgp')}</p><div id="philosophy"><h2>${t('co_phi')}</h2><blockquote lang="ja">安心　安全　感動で<br>人々の未来を創造する</blockquote><p>${t('co_phip')}</p></div></div>${img('ceo', 640, 700, ja ? '代表取締役 大羽芳樹' : 'Yoshiki Oba')}</section>
<section class="wrap"><h2>${t('co_info')}</h2><dl class="tbl">${row('co_name', ja ? t('brand') : `${t('brand')} <span lang="ja">（${esc(JA.brand)}）</span>`)}${row('co_no', '2180301005348')}${row('co_est', t('co_estv'))}${row('co_ceo', ja ? '大羽 芳樹（おおば よしき）' : 'Yoshiki Oba <span lang="ja">（大羽 芳樹）</span>')}${row('co_cap', t('co_capv'))}${row('co_emp', t('co_empv'))}${row('co_lic', D.licences.map(([k, n]) => `<p>${t(k)}<br><bdi lang="ja">${n}</bdi></p>`).join(''))}</dl></section>
<section class="wrap" id="offices"><h2>${t('co_off')}</h2><ul class="off">${D.offices.map(o => `<li><h3>${t(o[0])}</h3><p>〒${o[1]}<br>${ja ? o[2] : `<bdi>${o[3]}</bdi>`}</p>${o[4] ? `<p>${telA(o[4])}<br>FAX <bdi>${telTxt(o[5])}</bdi></p>` : ''}${ext('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(o[2]), t('map'))}</li>`).join('')}</ul></section>
<section class="wrap"><h2>${t('co_his')}</h2><ol class="his">${D.history.map(([d, k]) => `<li><time dir="ltr">${d}</time><span>${t(k)}</span></li>`).join('')}</ol></section>`,
    certifications: () => head('ce_h', 'ce_p') + `<section class="wrap certs">${[['iso', 'iso'], ['sbt', 'sbt'], ['bcp', 'bcp'], ['hlt', 'health'], ['pow', 'power'], ['div', 'diversity']].map(([k, id]) => `<div id="${id}"><h2>${t('ce_' + k)}</h2><p>${t(`ce_${k}p`)}</p></div>`).join('')}</section>
<section class="band" id="sdgs"><div class="wrap"><h2>${t('ce_sdg')}</h2><p class="lead">${t('ce_sdgp')}</p><ul class="sdg">${[[3, '#4c9f38'], [4, '#c5192d'], [7, '#8a6500'], [8, '#a21942'], [10, '#dd1367'], [11, '#b35a00'], [15, '#3a8020'], [16, '#00689d']].map(([n, c]) => `<li><b style="background:${c}">${n}</b>${t('g' + n)}</li>`).join('')}</ul></div></section>`,
    blog: () => head('v_h', 'v_p') + `<section class="wrap"><div class="filt">${[['area', 'v_area', Object.keys(D.areas).map(a => [a, area(a)]).concat([['none', t('a_none')]])], ['kind', 'v_kind', D.kinds.filter(k => voices.some(v => v.kind === k)).map(k => [k, t('k_' + k)]).concat([['none', t('k_none')]])], ['tags', 'v_tag', D.tags.map(k => [k, t('t_' + k)])]].map(([n, k, o]) => `<label>${t(k)}<select data-f="${n}"><option value="">${t('v_any')}</option>${o.map(([v, x]) => `<option value="${v}">${x}</option>`).join('')}</select></label>`).join('')}<p role="status"><b class="cnt">${voices.length}</b> ${t('v_count')}</p></div><p class="zero" hidden>${t('v_zero')}</p><ul class="voices">${voices.map(voice).join('')}</ul></section><section class="wrap" id="news"><h2>${t('nw_h')}</h2>${newsList(9)}</section>`,
    kyujin: () => head('j_h', 'j_p', 'water') + `<section class="wrap" id="people"><h2>${t('j_ppl')}</h2><ul class="ppl">${D.people.map(([k, a, b]) => `<li>${img(k, 600, 450, ja ? a : b)}<h3>${ja ? a : b}</h3><p class="where">${t(k + 'r')}</p><p>${t(k + 'p')}</p></li>`).join('')}</ul></section>
<section class="band"><div class="wrap"><h2>${t('j_car')}</h2><ol class="car">${[1, 2, 3, 4].map(i => `<li><b>${t(`j${i}y`)}</b><h3>${t('j' + i)}</h3><p>${t(`j${i}p`)}</p></li>`).join('')}</ol><p class="note">${t('j_note')}</p></div></section>
<section class="wrap" id="apply"><h2>${t('j_cond')}</h2><dl class="tbl">${[1, 2, 3, 4, 5, 6, 7, 8].map(i => row('jc' + i, t(`jc${i}v`))).join('')}</dl><p class="acts">${ext('https://en-gage.net/kaitecpublic_saiyo/', t('j_apply'), 'btn go')}${ext('https://recruit.kaitec.tv/', t('j_site'), 'btn')}</p></section>`,
    404: () => `<section class="phead"><div class="wrap"><h1>${t('nf_h')}</h1><p class="lead">${t('nf_p')}</p>${btn(SITE_ROOT, 'n_home')}</div></section>`,
  };
  const title = { index: 'h_title', onlinequote: 'n_quote', contact: 'n_contact', companyoverview: 'n_com', certifications: 'n_cert', blog: 'b_h', kyujin: 'n_job', 404: 'nf_h', ...Object.fromEntries(biz.map(([s, k]) => [s, 'p_' + k])) };
  const desc = { index: 'h_lead', onlinequote: 'q_p', contact: 'ct_p', companyoverview: 'co_phip', certifications: 'ce_p', blog: 'v_p', kyujin: 'j_p', 404: 'nf_p', ...Object.fromEntries(biz.map(([s, k]) => [s, 's_' + k])) };
  const url = (l, p) => BASE + (l === 'ja' ? '' : l + '/') + (p === 'index' ? '' : p);
  fs.mkdirSync(OUT + (ja ? '' : lang), { recursive: true });
  for (const p of PAGES) {
    if (p === '404' && !ja) continue;
    const link = (s, k) => `<a href="${s}.html"${s === p ? ' aria-current="page"' : ''}>${t(k)}</a>`;
    const main = link('companyoverview', 'n_com') + link('certifications', 'n_cert') + link('blog', 'n_voice') + link('kyujin', 'n_job') + link('contact', 'n_contact');
    const bizn = biz.map(([s, k]) => link(s, 'p_' + k)).join('');
    const pp = p === '404' ? 'index' : p;
    const alt = PROPOSAL || p === '404' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url(lang, p)}">` + langs.map(([l]) => `<link rel="alternate" hreflang="${HL[l] || l}" href="${url(l, p)}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${url('ja', p)}">`;
    const ld = p === 'index' ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'GeneralContractor', name: '株式会社カイテック', url: BASE, telephone: '+81-532-46-8196', foundingDate: '1989-05', areaServed: ['愛知県', '静岡県'], address: { '@type': 'PostalAddress', postalCode: '441-8113', addressRegion: '愛知県', addressLocality: '豊橋市', streetAddress: '西幸町字東脇211-1', addressCountry: 'JP' } })}</script>` : '';
    const A = p === '404' ? SITE_ROOT : R; // 404 は階層が不定なので絶対パス
    let html = `<!doctype html>
<html lang="${HL[lang] || lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t(title[p])} | ${t('brand')}</title><meta name="description" content="${t(desc[p])}">${alt}<meta property="og:title" content="${t(title[p])} | ${t('brand')}"><meta property="og:description" content="${t(desc[p])}"><meta property="og:type" content="website"><meta name="theme-color" content="#0b2a57">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%230f5bb5'/%3E%3Cpath d='M8 6h5v8l7-8h6l-8 9 8 11h-6l-7-9v9H8z' fill='%23fff'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@400;500;700;900&display=swap"><link rel="stylesheet" href="${A}style.css">${ld}</head>
<body class="p-${p}"><a class="skip" href="#main">${t('skip')}</a>${PROPOSAL ? `<p class="prop">${t('band')}</p>` : ''}
<header><div class="bar"><a class="logo" href="index.html"><img src="${raw(D.logo[0])}" alt="" height="34"><img src="${raw(D.logo[1])}" alt="${t('brand')}" height="26"></a>
<nav class="wide" aria-label="${t('menu')}"><details class="drop"><summary>${t('n_biz')}</summary><div>${bizn}</div></details>${main}</nav>
<label class="lang"><span class="sr">${t('lang')}</span><select>${langs.map(([l, n]) => `<option value="${R}${l === 'ja' ? '' : l + '/'}${pp}.html" lang="${l}" data-l="${l}"${l === lang ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
<a class="btn go hq" href="onlinequote.html">${t('n_quote')}</a><details class="burger"><summary>${t('menu')}</summary><nav aria-label="${t('menu')}">${link('index', 'n_home')}${bizn}${main}</nav></details></div></header>
<main id="main">${body[p]()}</main>
${['onlinequote', 'contact', 'kyujin', '404'].includes(p) ? '' : `<section class="cta"><div class="wrap"><div><h2>${t('cta_h')}</h2><p>${t('cta_p')}</p></div><div class="acts">${btn('onlinequote.html', 'n_quote', 'go')}<span class="tel">${t('call')} ${telA(TEL)}</span></div></div></section>`}
<footer><div class="wrap"><div><strong>${t('brand')}</strong><p>〒441-8113 ${ja ? D.offices[0][2] : `<bdi>${D.offices[0][3]}</bdi>`}<br>${telA(TEL)}</p><p>${ext('https://www.instagram.com/kaitec_kaitai', 'Instagram')} ${ext('https://www.tiktok.com/@kaitec_kaitai', 'TikTok')}</p></div><nav aria-label="${t('n_biz')}">${bizn}</nav><nav aria-label="${t('menu')}">${main}${ext('https://www.kaitec.tv/request', t('f_emp'))}</nav></div>${PROPOSAL ? `<p class="wrap note">${t('ph')}</p>` : ''}</footer>
<div class="mbar">${telA(TEL)}${btn('onlinequote.html', 'n_quote', 'go')}</div>
${p === '404' ? `<script>const M=${JSON.stringify(redirects)};const q=decodeURIComponent(location.pathname).replace(/\\/$/,'').normalize('NFC');const b=Object.keys(M).find(k=>q.endsWith(k));if(b)location.replace(q.slice(0,-b.length)+'/'+M[b].replace(/(#|$)/,'.html$1'))</script>` : ''}<script src="${A}app.js" defer></script></body></html>`;
    if (p === '404') html = html.replace(/href="(?!https?:|\/|#|tel:|data:)([^"]+)"/g, `href="${SITE_ROOT}$1"`); if (p === '404') html = html.replace(/<option value="(?!\/)/g, `<option value="${SITE_ROOT}`);
    fs.writeFileSync(OUT + (ja ? '' : lang + '/') + p + '.html', html);
  }
}
const redirects = { ...D.moved };
voices.forEach(v => { redirects[v.old] = 'blog#' + v.id; });
oldPosts.forEach(o => { redirects[o] = /前向き|経験値|知らない/.test(o) ? 'kyujin#people' : 'blog#news'; });
for (const k of Object.keys(redirects)) if (k !== k.normalize('NFC')) { redirects[k.normalize('NFC')] = redirects[k]; delete redirects[k]; }
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT);
const only = langs.filter(([l]) => fs.existsSync(ROOT + `data/i18n/${l}.txt`));
if (only.length < langs.length) console.log('未翻訳:', langs.filter(x => !only.includes(x)).map(x => x[0]).join(' '));
only.forEach(([l]) => make(l));
fs.copyFileSync(ROOT + 'src/style.css', OUT + 'style.css'); fs.copyFileSync(ROOT + 'src/app.js', OUT + 'app.js');
if (LOCAL_MEDIA) fs.cpSync(ROOT + 'media', OUT + 'img', { recursive: true });
fs.writeFileSync(OUT + '.nojekyll', '');
fs.writeFileSync(OUT + '_redirects', Object.entries(redirects).sort((a, b) => b[0].length - a[0].length).map(([a, b]) => `${encodeURI(a)} /${b} 301`).join('\n') + '\n');
if (PROPOSAL) fs.writeFileSync(OUT + 'robots.txt', 'User-agent: *\nDisallow: /\n');
else { fs.writeFileSync(OUT + 'robots.txt', `User-agent: *\nAllow: /\nSitemap: ${BASE}sitemap.xml\n`);
  fs.writeFileSync(OUT + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${only.flatMap(([l]) => PAGES.filter(p => p !== '404').map(p => `<url><loc>${BASE}${l === 'ja' ? '' : l + '/'}${p === 'index' ? '' : p}</loc></url>`)).join('')}</urlset>`); }
fs.writeFileSync(ROOT + 'data/media-list.json', JSON.stringify(Object.fromEntries(media), null, 0));
console.log(`${only.length}言語 × ${PAGES.length - 1}ページ、転送 ${Object.keys(redirects).length}件、写真 ${media.size}点`);
