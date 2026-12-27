/*
 * app.js — khung ứng dụng: tab sách, mục lục, định tuyến theo #hash, tìm kiếm,
 * chế độ ngôn ngữ, nền sáng/tối, phát âm và tiến độ học.
 */
(function () {
  const LX = window.LX, ic = LX.ic, esc = LX.esc;
  const $ = (s, r) => (r || document).querySelector(s);
  const html = document.documentElement, main = $('#main'), side = $('#side');
  const done = LX.load('done', {});
  let cur = null;

  /* ---------- thanh trên cùng ---------- */
  const LOGO = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M3 11h12l5 9-5 9H3z" fill="#8ec9ff"/><path d="M19 11h18v18H19l5-9z" fill="#ffd84d"/></svg>';
  $('#top').innerHTML = `
    <button class="ib menu" type="button" aria-label="Mục lục" title="Ẩn/hiện mục lục" aria-controls="side">${ic('menu')}</button>
    <a class="brand" href="#${LX.books[0].id}">${LOGO}<span>Nhập môn<br>Ngôn ngữ học</span></a>
    <nav class="tabs" aria-label="Chọn sách">${LX.books.map((b) => `<a class="tab" data-tab="${b.id}" href="#${b.id}">${b.vi}<small lang="en">${b.en}</small></a>`).join('')}</nav>
    <div class="tools">
      <button class="find" type="button" aria-label="Tìm trong sách (phím /)">${ic('search')}<span>Tìm trong sách</span></button>
      <div class="seg" role="group" aria-label="Ngôn ngữ hiển thị">
        <button type="button" data-l="both">Song ngữ</button><button type="button" data-l="en" aria-label="Chỉ tiếng Anh">EN</button><button type="button" data-l="vi" aria-label="Chỉ tiếng Việt">VI</button>
      </div>
      <button class="ib theme" type="button"></button>
      <button class="find full" type="button"></button>
    </div>`;
  const syncLang = () => document.querySelectorAll('.seg button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.l === html.dataset.lang));
  const syncTheme = () => { const dark = html.dataset.theme === 'dark', b = $('.theme'); b.innerHTML = ic(dark ? 'sun' : 'moon'); b.title = dark ? 'Nền sáng' : 'Nền tối'; b.setAttribute('aria-label', b.title); };
  const narrow = matchMedia('(max-width: 980px)');
  const syncMenu = () => $('.menu').setAttribute('aria-expanded', narrow.matches ? side.classList.contains('open') : !html.classList.contains('no-side'));
  if (LX.load('noside', false)) html.classList.add('no-side');
  syncLang(); syncTheme(); syncMenu();
  narrow.addEventListener('change', syncMenu);

  /* ---------- mục lục ---------- */
  const nav = (p) => p.nav.replace(/–(?=\S)/g, '–\u2060');   // không ngắt dòng giữa (1–3)
  const pagesOf = (book) => LX.pages.filter((p) => p.book === book);
  const lessons = (book) => pagesOf(book).filter((p) => p.unit && p.unit !== 'tools');
  const link = (p) => `<a href="#${p.id}" ${cur && cur.id === p.id ? 'aria-current="page"' : ''}><span>${nav(p)}</span>${done[p.id] ? `<span class="ck" title="Đã học">${ic('check')}</span>` : ''}</a>`;
  const drawSide = () => {
    const b = LX.books.find((x) => x.id === cur.book), ls = lessons(b.id), n = ls.filter((p) => done[p.id]).length;
    const top = side.dataset.book === b.id ? side.scrollTop : 0;
    side.dataset.book = b.id;
    side.innerHTML = link(LX.byId.get(b.id)) +
      (ls.length ? `<div class="bar">Đã học ${n}/${ls.length} bài<i style="--v:${(100 * n / ls.length).toFixed(1)}%"></i></div>` : '') +
      b.units.map((u) => { const ps = pagesOf(b.id).filter((p) => p.unit === u.id); return `<details ${ps.some((p) => p.id === cur.id) || u.open ? 'open' : ''}><summary>${ic('chevron-right')}<span>${u.vi}<small lang="en">${u.en}</small></span></summary><div>${ps.map(link).join('')}</div></details>`; }).join('');
    side.scrollTop = top;
    const now = $('[aria-current]', side);
    if (now && (now.offsetTop < side.scrollTop || now.offsetTop > side.scrollTop + side.clientHeight - 60)) side.scrollTop = now.offsetTop - side.clientHeight / 3;
  };
  const drawer = (open) => {
    side.classList.toggle('open', open);
    syncMenu();
    const old = $('.shade'); if (old) old.remove();
    if (open) { const s = document.createElement('button'); s.className = 'shade'; s.type = 'button'; s.setAttribute('aria-label', 'Đóng mục lục'); s.onclick = () => drawer(false); document.body.append(s); const f = $('a', side); if (f) f.focus(); }
  };

  /* ---------- hiển thị một trang ---------- */
  const find = (hash) => { let id = hash; while (id && !LX.byId.has(id)) id = id.includes('-') ? id.slice(0, id.lastIndexOf('-')) : ''; return id ? LX.byId.get(id) : null; };
  const pager = (p) => {
    const ps = pagesOf(p.book), i = ps.indexOf(p), a = ps[i - 1], z = ps[i + 1];
    return `<nav class="pager" aria-label="Chuyển bài">${a ? `<a class="pv" href="#${a.id}">${ic('arrow-left')}<span><small>Bài trước</small>${nav(a)}</span></a>` : ''}
      ${p.unit && p.unit !== 'tools' ? `<button type="button" class="bt dn" aria-pressed="${!!done[p.id]}">${ic(done[p.id] ? 'circle-check' : 'check')}${done[p.id] ? 'Đã học bài này' : 'Đánh dấu đã học'}</button>` : ''}
      ${z ? `<a class="nx" href="#${z.id}"><span><small>Bài tiếp theo</small>${nav(z)}</span>${ic('arrow-right')}</a>` : ''}</nav>`;
  };
  const show = (p) => {
    cur = p;
    const b = LX.books.find((x) => x.id === p.book), u = b.units.find((x) => x.id === p.unit);
    html.dataset.book = b.id;
    document.title = (p.id === b.id ? '' : LX.plain(p.vi || p.nav) + ' · ') + b.vi + ' · Nhập môn Ngôn ngữ học';
    const toc = (p.blocks || []).filter((x) => x.k === 'h' || (x.k === 'ex')).map((x) => x.k === 'h' ? [x.id, (x.no ? x.no + (/[①-⑳]/.test(x.no) ? ' ' : '. ') : '') + LX.plain(LX.md(x.vi))] : [p.id + '-' + x.id, x.short || (x.title || 'Exercise ' + x.no)]);
    main.innerHTML = `<header class="ph${p.hero ? ' has-w' : ''}">
        <div class="phl"><p class="crumb">${u ? `${u.vi}${u.en ? ` <span lang="en">(${u.en})</span>` : ''}` : (p.crumb || '')}</p>
        <h1 tabindex="-1"><span class="ht"><span class="en" lang="en">${LX.md(p.en)}</span><span class="vi">${LX.md(p.vi)}</span></span></h1>
        ${p.pg || p.meta ? `<p class="meta">${p.pg ? 'Sách gốc: trang ' + p.pg : ''}${p.pg && p.meta ? ' · ' : ''}${p.meta || ''}</p>` : ''}</div>
        ${toc.length > 1 ? `<nav class="toc" aria-label="Trong bài này">${toc.map((t) => `<a href="#${t[0]}">${t[1]}</a>`).join('')}</nav>` : ''}
        ${p.hero ? LX.R.w({ name: p.hero, o: p.heroOpts }) : ''}
      </header>
      <article class="body">${LX.renderBlocks(p)}</article>${pager(p)}
      <footer class="foot">${b.foot || ''}</footer>`;
    main.querySelectorAll('[data-w]').forEach((el) => LX.W[el.dataset.w](el, LX._wopt[el.dataset.o]));
    LX.initEx(main); LX.drawTrees(main);
    document.querySelectorAll('.tab').forEach((t) => { if (t.dataset.tab === b.id) { t.setAttribute('aria-current', 'page'); t.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } else t.removeAttribute('aria-current'); });
    drawSide();
  };
  const route = (first) => {
    const hash = decodeURIComponent(location.hash.slice(1)) || LX.books[0].id;
    const p = find(hash) || LX.byId.get(LX.books[0].id), fresh = p !== cur;
    if (fresh) show(p);
    drawer(false);
    const target = hash !== p.id && document.getElementById(hash);
    if (target) target.scrollIntoView(); else if (fresh || hash === p.id) window.scrollTo(0, 0);
    if (fresh && first !== true) $('h1', main).focus({ preventScroll: true });
  };
  window.addEventListener('hashchange', route);

  /* ---------- toàn màn hình ----------
   * Bật bằng nút, phím F hoặc F11. Mục lục tự ẩn, thanh trên cùng thu lên khi cuộn xuống.
   * Trình duyệt không cho phóng to (iPhone, khung nhúng) thì nội dung vẫn chiếm hết cửa sổ. */
  const fsNow = matchMedia('(display-mode: fullscreen)');
  let sideWas = false, spot = null;
  const findSpot = () => { const el = window.scrollY > 40 && [...main.querySelectorAll('.body > *, .it, tbody tr, .bl > li')].find((x) => x.offsetParent && x.getBoundingClientRect().top > 60); return el ? [el, el.getBoundingClientRect().top] : null; };
  const syncFull = () => { const on = html.classList.contains('fs'), b = $('.full'), t = on ? 'Thoát toàn màn hình' : 'Toàn màn hình'; b.innerHTML = `${ic(on ? 'minimize' : 'maximize')}<span>${on ? 'Thu nhỏ' : t}</span>`; b.title = t + ' (phím F)'; b.setAttribute('aria-label', t); };
  const setFs = (on) => {
    if (on === html.classList.contains('fs')) return;
    const at = spot || findSpot(); spot = null;
    html.classList.toggle('fs', on);
    if (on) { sideWas = html.classList.contains('no-side'); html.classList.add('no-side'); } else html.classList.toggle('no-side', sideWas);
    syncFull(); syncMenu();
    if (at) window.scrollBy(0, at[0].getBoundingClientRect().top - at[1]);
  };
  const toggleFs = () => {
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    if (html.classList.contains('fs')) { setFs(false); return; }
    spot = findSpot();
    if (html.requestFullscreen) html.requestFullscreen().catch(() => setFs(true)); else setFs(true);
  };
  const onFs = () => setFs(!!document.fullscreenElement || fsNow.matches);
  document.addEventListener('fullscreenchange', onFs);
  fsNow.addEventListener('change', onFs);
  syncFull(); onFs();
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = Math.max(0, window.scrollY);
    if (Math.abs(y - lastY) < 8) return;
    html.classList.toggle('bar-up', y > lastY && y > 160); lastY = y;
  }, { passive: true });

  /* ---------- phát âm ---------- */
  const synth = window.speechSynthesis;
  if (!synth) html.classList.add('no-tts');
  let voices = [];
  const loadVoices = () => { voices = synth ? synth.getVoices().filter((v) => /^en/i.test(v.lang)) : []; };
  if (synth) { loadVoices(); if (synth.addEventListener) synth.addEventListener('voiceschanged', loadVoices); }
  const speak = (text, btn) => {
    if (!synth) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voices.find((v) => /en[-_]GB/i.test(v.lang)) || voices.find((v) => /en[-_]US/i.test(v.lang)) || voices[0] || null;
    u.lang = u.voice ? u.voice.lang : 'en-GB'; u.rate = 0.88;
    const off = () => btn.classList.remove('on');
    u.onend = off; u.onerror = off; btn.classList.add('on');
    synth.speak(u);
  };

  /* ---------- tìm kiếm ---------- */
  let index = null;
  const buildIndex = () => {
    index = [];
    LX.pages.forEach((p) => {
      let seg = { p, at: p.id, title: LX.plain(LX.md(p.vi || p.nav)) + (p.en ? ' · ' + LX.plain(LX.md(p.en)) : ''), text: '' };
      const push = () => { seg.text = seg.text.normalize('NFC').replace(/\s+/g, ' '); seg.fold = LX.fold(seg.title.normalize('NFC') + ' ' + seg.text); index.push(seg); };
      (p.blocks || []).forEach((b, i) => {
        if (b.k === 'h' || b.k === 'ex') { push(); seg = { p, at: b.k === 'h' ? b.id : p.id + '-' + b.id, title: b.k === 'h' ? LX.plain(LX.md(b.vi)) + ' · ' + LX.plain(LX.md(b.en)) : LX.plain(b.title || 'Exercise ' + b.no) + ' · ' + LX.plain(LX.md(p.vi)), text: '' }; }
        if (b.k !== 'w' && b.k !== 'h') seg.text += ' ' + LX.plain(LX.R[b.k](b, p, i));
        if (b.k === 'w' && LX.W[b.name].text) seg.text += ' ' + LX.W[b.name].text(b.o);
      });
      push();
    });
  };
  const dlg = document.createElement('dialog');
  dlg.className = 'finder'; dlg.setAttribute('aria-label', 'Tìm kiếm');
  dlg.innerHTML = `<div class="fi">${ic('search')}<input type="search" placeholder="Gõ tiếng Anh hoặc tiếng Việt (không cần dấu)" aria-label="Từ cần tìm"><button type="button" class="ib" aria-label="Đóng">${ic('x')}</button></div><div class="fr" aria-live="polite"></div>`;
  document.body.append(dlg);
  const fi = $('input', dlg), fr = $('.fr', dlg);
  const openFind = () => { if (!index) buildIndex(); dlg.showModal(); fi.select(); runFind(); };
  const runFind = () => {
    const q = LX.fold(fi.value.normalize('NFC').trim()), ws = q.split(/\s+/).filter(Boolean);
    if (q.length < 2) { fr.innerHTML = '<p>Gõ ít nhất 2 ký tự. Ví dụ: <em lang="en">allomorph</em>, tha hinh vi, <em lang="en">smog</em>, chuyen loai.</p>'; return; }
    const hits = index.map((s) => {
      if (!ws.every((w) => s.fold.includes(w))) return null;
      const t = LX.fold(s.title); let score = 0;
      if (t.includes(q)) score += 60; if (s.fold.includes(q)) score += 25;
      score += Math.min(12, s.fold.split(ws[0]).length - 1);
      return { s, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 40);
    fr.innerHTML = hits.length ? hits.map(({ s }) => {
      const f = LX.fold(s.text); let k = f.indexOf(q); if (k < 0) k = f.indexOf(ws[0]);
      const len = f.indexOf(q) >= 0 ? q.length : ws[0].length, a = Math.max(0, k - 60);
      const snip = k < 0 ? esc(s.text.slice(0, 140)) : (a ? '… ' : '') + esc(s.text.slice(a, k)) + '<mark>' + esc(s.text.slice(k, k + len)) + '</mark>' + esc(s.text.slice(k + len, k + len + 110)) + ' …';
      return `<a href="#${s.at}"><b>${esc(s.title)}</b><small>${snip}</small></a>`;
    }).join('') : '<p>Không thấy kết quả. Hãy thử từ ngắn hơn hoặc thuật ngữ tiếng Anh.</p>';
  };
  fi.addEventListener('input', runFind);
  fi.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const a = $('a', fr); if (a) a.click(); } if (e.key === 'ArrowDown') { const a = $('a', fr); if (a) { e.preventDefault(); a.focus(); } } });
  fr.addEventListener('keydown', (e) => { const a = e.target.closest('a'); if (!a) return; const n = e.key === 'ArrowDown' ? a.nextElementSibling : e.key === 'ArrowUp' ? a.previousElementSibling || fi : null; if (n) { e.preventDefault(); n.focus(); } });
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('.ib') || e.target.closest('a')) dlg.close(); });

  /* ---------- sự kiện chung ---------- */
  document.addEventListener('click', (e) => {
    const say = e.target.closest('.say'); if (say) { e.preventDefault(); speak(say.dataset.say, say); return; }
    if (e.target.closest('.full')) { toggleFs(); return; }
    if (e.target.closest('.menu')) {
      if (narrow.matches) drawer(!side.classList.contains('open'));
      else { const at = findSpot(), off = html.classList.toggle('no-side'); if (!html.classList.contains('fs')) LX.save('noside', off); syncMenu(); if (at) window.scrollBy(0, at[0].getBoundingClientRect().top - at[1]); }
      return;
    }
    if (e.target.closest('.find')) { openFind(); return; }
    const l = e.target.closest('.seg [data-l]'); if (l) { html.dataset.lang = l.dataset.l; LX.save('lang', l.dataset.l); syncLang(); return; }
    if (e.target.closest('.theme')) { html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark'; LX.save('theme', html.dataset.theme); syncTheme(); return; }
    const dn = e.target.closest('.dn');
    if (dn) { if (done[cur.id]) delete done[cur.id]; else done[cur.id] = 1; LX.save('done', done); const box = dn.closest('.pager'); box.outerHTML = pager(cur); $('.dn', main).focus(); drawSide(); return; }
    // bấm lại đúng liên kết của trang đang mở: cuộn tới chỗ đó
    const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash) route();
    if (LX.exClick(e)) return;
  });
  document.addEventListener('keydown', (e) => {
    LX.exKey(e);
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
    if (e.key === '/' && !typing && !dlg.open) { e.preventDefault(); openFind(); }
    if (/^f$/i.test(e.key) && !typing && !dlg.open && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); toggleFs(); }
    if (e.key === 'Escape' && side.classList.contains('open')) { drawer(false); $('.menu').focus(); }
  });
  document.addEventListener('toggle', (e) => { if (e.target.open) LX.drawTrees(e.target); }, true);

  route(true);
})();
