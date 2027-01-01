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

  /* ---------- khối cuộn ngang (cây, sơ đồ, bảng rộng): mờ dần ở mép còn nội dung ---------- */
  const edge = (s) => { s.classList.toggle('cut-l', s.scrollLeft > 4); s.classList.toggle('cut-r', s.scrollLeft + s.clientWidth < s.scrollWidth - 4); };
  let sweep = 0;
  const edges = () => { sweep = sweep || requestAnimationFrame(() => { sweep = 0; main.querySelectorAll('.scroll').forEach(edge); }); };
  new MutationObserver(edges).observe(main, { childList: true, subtree: true });
  new ResizeObserver(edges).observe(main);
  document.addEventListener('scroll', (e) => { if (e.target.classList && e.target.classList.contains('scroll')) edge(e.target); }, { capture: true, passive: true });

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
  const flat = (t) => LX.fold(t).replace(/[–—‑−]/g, '-');   // bỏ dấu, coi mọi loại gạch là một
  const buildIndex = () => {
    index = [];
    LX.pages.forEach((p) => {
      let seg = { p, at: p.id, title: LX.plain(LX.md(p.vi || p.nav)) + (p.en ? ' · ' + LX.plain(LX.md(p.en)) : ''), text: '' };
      const push = () => { const tidy = (t) => t.normalize('NFC').replace(/\s+/g, ' ').trim(); seg.text = tidy(seg.text); seg.show = seg.show === undefined ? seg.text : tidy(seg.show); seg.tf = flat(tidy(seg.title)); seg.fold = seg.tf + ' ' + flat(seg.text); seg.low = (tidy(seg.title) + ' ' + seg.text).toLowerCase(); index.push(seg); };
      (p.blocks || []).forEach((b, i) => {
        if (b.k === 'h' || b.k === 'ex') { push(); seg = { p, at: b.k === 'h' ? b.id : p.id + '-' + b.id, title: b.k === 'h' ? LX.plain(LX.md(b.vi)) + ' · ' + LX.plain(LX.md(b.en)) : LX.plain(LX.md(b.title || 'Exercise ' + b.no)) + ' · ' + LX.plain(LX.md(p.vi)), text: '' };
          if (b.k === 'ex') { seg.ex = true; seg.show = LX.plain(LX.md(b.vi || '')) + ' ' + LX.plain(LX.md(b.en || '')); } }   // kết quả tìm kiếm không để lộ đáp án
        // Bài có liên kết tới từng câu. Tìm cả lời giải nhưng chỉ hiển thị đề.
        if (b.k === 'ex' && b.items[0]?.anchor) {
          const group = seg;
          group.text = group.show;
          b.items.forEach((item) => {
            push();
            const show = LX.plain(item.q);
            seg = { p, at: item.anchor, title: group.title + ' · Câu ' + item.n, ex: true,
              show, text: show + ' ' + LX.plain(item.a + ' ' + item.w) };
          });
          return;
        }
        if (b.k !== 'w' && b.k !== 'h') seg.text += ' ' + LX.plain(LX.R[b.k](b, p, i).replace(/<button\b[^>]*\sdata-(?:g|act)=[\s\S]*?<\/button>/g, ' '));   // bỏ chữ trên nút điều khiển
        if (b.k === 'w' && LX.W[b.name].text) seg.text += ' ' + LX.plain(LX.W[b.name].text(b.o));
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
  // vị trí w đứng ở đầu một từ trong f, không có thì -1 ("hinh" không khớp với "chinh")
  const at = (f, w) => { let k = f.indexOf(w); while (k > 0 && /[a-z0-9]/.test(f[k - 1])) k = f.indexOf(w, k + 1); return k; };
  const runFind = () => {
    const raw = fi.value.normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase(), q = flat(raw), ws = q.split(' ').filter(Boolean);
    if (q.length < 2) { fr.innerHTML = `<p>Gõ ít nhất 2 ký tự. Ví dụ: ${{ syntax: '<em lang="en">N-bar</em>, ve cau, <em lang="en">auctioneer</em>, mo ho', research: '<em lang="en">triangulation</em>, bien doc lap, <em lang="en">mixed methods</em>, dinh tinh', sem: '<em lang="en">bachelor</em>, tien gia dinh, <em lang="en">hereby</em>, trai nghia' }[cur.book] || '<em lang="en">allomorph</em>, tha hinh vi, <em lang="en">smog</em>, chuyen loai'}.</p>`; return; }
    // 1. thuật ngữ khớp: đưa định nghĩa lên đầu
    const home = (id) => (id.startsWith(cur.book + '-') || id === cur.book ? 1 : 0);   // ưu tiên cuốn đang mở
    const defs = Object.values(LX.store.terms).flat().map((x) => { const e = flat(x[0]), v = flat(x[1].normalize('NFC')); return { x, r: e === q || v === q ? 3 : !at(e, q) || !at(v, q) ? 2 : at(e, q) > 0 || at(v, q) > 0 ? 1 : 0 }; })
      .filter((d) => d.r).sort((a, b) => b.r + home(b.x[4]) * .5 - a.r - home(a.x[4]) * .5).slice(0, 3);
    // 2. bài giảng trước, bài tập sau; tên mục khớp thì xếp trên
    const hits = index.map((s) => {
      if (!ws.every((w) => s.fold.includes(w))) return null;
      let score = s.ex ? -45 : /-(errata|refs)$/.test(s.p.id) ? -40 : /-ex\w*$/.test(s.p.id) ? -30 : s.at === s.p.id && /-u\d-\d+$/.test(s.p.id) ? 6 : 0;
      score += 14 * home(s.p.id);
      if (s.tf.split(' · ').includes(q)) score += 95; else if (at(s.tf, q) >= 0) score += at(s.tf, q) ? 60 : 75; else if (ws.every((w) => at(s.tf, w) >= 0)) score += 30;
      if (at(s.fold, q) >= 0) score += 25; else if (ws.every((w) => at(s.fold, w) >= 0)) score += 10;
      if (raw !== q && s.low.includes(raw)) score += 12;   // gõ có dấu: ưu tiên chỗ khớp cả dấu
      return { s, score: score + Math.min(6, s.fold.split(q).length - 1) };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 40);
    const snip = (s) => {
      const f = flat(s.show); let w = q, k = raw === q ? -1 : at(s.show.toLowerCase(), raw); if (k < 0) k = at(f, w); if (k < 0) k = f.indexOf(w);
      if (k < 0) { w = ws.find((x) => at(f, x) >= 0); k = w ? at(f, w) : -1; }
      if (k < 0) return esc(s.show.slice(0, 150)) + (s.show.length > 150 ? ' …' : '');
      const a = k > 60 ? s.show.indexOf(' ', k - 60) + 1 : 0, z = k + w.length + 110;
      return (a ? '… ' : '') + esc(s.show.slice(a, k)) + '<mark>' + esc(s.show.slice(k, k + w.length)) + '</mark>' + esc(s.show.slice(k + w.length, z).replace(s.show.length > z ? /\s\S*$/ : /$/, '')) + (s.show.length > z ? ' …' : '');
    };
    const many = new Set([...defs.map((d) => LX.byId.get(d.x[4]).book), ...hits.map((h) => h.s.p.book)]).size > 1;
    const from = (book) => (many ? `<span class="bk">${LX.books.find((b) => b.id === book).vi}</span>` : '');
    fr.innerHTML = defs.map(({ x }) => `<a class="df" href="#${x[4]}">${from(LX.byId.get(x[4]).book)}<b><span lang="en">${x[0]}</span> · ${x[1]}</b><small>${LX.md(x[2])}${LX.plain(x[2]).endsWith('.') ? '' : '.'} Ví dụ: ${LX.md(x[3])}</small></a>`).join('')
      + hits.map(({ s }) => `<a href="#${s.at}">${from(s.p.book)}<b>${esc(s.title)}</b><small>${snip(s)}</small></a>`).join('')
      || '<p>Không thấy kết quả. Hãy thử từ ngắn hơn hoặc thuật ngữ tiếng Anh.</p>';
  };
  fi.addEventListener('input', runFind);
  fi.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const a = $('a', fr); if (a) a.click(); } if (e.key === 'ArrowDown') { const a = $('a', fr); if (a) { e.preventDefault(); a.focus(); } } });
  fr.addEventListener('keydown', (e) => { const a = e.target.closest('a'); if (!a) return; const n = e.key === 'ArrowDown' ? a.nextElementSibling : e.key === 'ArrowUp' ? a.previousElementSibling || fi : null; if (n) { e.preventDefault(); n.focus(); } });
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('.ib') || e.target.closest('a')) dlg.close(); });
  window.addEventListener('hashchange', () => { if (dlg.open) dlg.close(); });   // bấm nút Back khi đang mở ô tìm kiếm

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
