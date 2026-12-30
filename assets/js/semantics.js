/*
 * semantics.js — khối trình bày và công cụ riêng của tab Ngữ nghĩa học.
 *
 * B.hy(cây, { cap, pg })           sơ đồ bao nghĩa: thượng danh ở trên, hạ danh ở dưới
 *     cây = ['cook|nấu', 'boil|luộc', ['fry|rán', 'stir-fry|xào', …], …]
 * B.hys([cây, cây, …], { cap, pg })  nhiều sơ đồ nhỏ đặt cạnh nhau
 * B.dia([[ai, en, vi, 'đích' ], …], { cap, pg, said, meant })   hội thoại, kèm "nói ra" và "muốn nói"
 * B.sw([[câu, dịch, 'nói ra|nghĩa', 'muốn nói|nghĩa', lời thêm], …])   mỗi câu một mũi tên từ lời tới ý
 * B.prs([[câu a, dịch, dấu, câu b, dịch, lời giải], …], { cap, pg })   từng cặp câu và quan hệ giữa chúng
 * B.ref([{ en, vi, l, r, note }, …])   mũi tên từ biểu thức (l) tới vật được nói tới (r)
 * B.scl({ cap, pg, l, r, items: [[từ, nghĩa], …] })             thang độ
 *     trong hàng của sift: '+' có, '−' không, '±' cả hai đều được, '0' không có và không cần ghi ra
 * B.twin([{ w: [[từ, phiên âm, từ loại, nghĩa en, nghĩa vi, chữ để máy đọc | 0], …], f: '++−' }, …])   cặp từ: viết, đọc, nghĩa giống (+) hay khác (−)
 * B.pol([{ w: [từ, phiên âm], core: [en, vi], m: [[nghĩa en, nghĩa vi, ví dụ, dịch], …] }, …])   một từ nhiều nghĩa, nối bằng điểm chung
 * LX.alt([en, vi, lời thêm], …)   các cách hiểu của một câu, đặt cạnh nhau
 * LX.clash([[từ, nét nghĩa, dịch nét], [từ, nét nghĩa, dịch nét]])   hai nét nghĩa chọi nhau
 * B.chain([[tên, câu, dịch], …], { cap, pg, end })   chuỗi kéo theo
 * Công cụ: hypo (bấm vào sơ đồ), dom (đúng, sai và kéo theo), sift (lọc theo nét nghĩa), ctx (đổi ngữ cảnh), level (ba tầng nghĩa),
 *          forms (thử tiền giả định), fit (ướm từ vào chỗ trống), look (viết, đọc, nghĩa), wlist (danh sách Anh – Việt)
 * Trong bài tập: it.hy, it.scl, it.dia, it.tw, it.alt, it.clash vẽ thêm hình dưới lời giải.
 */
(function () {
  const LX = window.LX, { md, ic, esc, R, B } = LX;
  const pg = (n) => n ? `<span class="pg" title="Trang trong sách gốc">tr. ${n}</span>` : '';
  const cap = (b) => b.cap ? `<figcaption><span>${md(b.cap)}</span>${pg(b.pg)}</figcaption>` : '';
  const two = (en, vi) => `${en ? `<span class="en" lang="en">${md(en)}</span>` : ''}${vi ? `<span class="vi">${md(vi)}</span>` : ''}`;
  const head = (o) => `<p class="wt">${md(o.title)}</p>${o.sub ? `<p class="ws">${md(o.sub)}</p>` : ''}`;
  /** Nạp lại nội dung công cụ mà không làm mất vị trí con trỏ bàn phím. */
  const back = (el, sel) => { const f = sel && el.querySelector(sel); if (f) f.focus({ preventScroll: true }); };

  /* nhãn cây chỉ sách Ngữ nghĩa học dùng */
  LX.LAB.AdjP = ['adjectival phrase', 'cụm tính ngữ']; LX.ANN['mono-trans'] = 'ngoại động từ đơn';

  /* ---------- sơ đồ bao nghĩa ---------- */
  const own = (n) => Array.isArray(n) ? n[0] : n, kids = (n) => Array.isArray(n) ? n.slice(1) : [];
  const hyLab = (s) => { const [en, vi] = s.split('|'); return /^\s*[?φ]\s*$/.test(en) ? `<span class="gap">?</span>${vi ? `<span class="vi">${md(vi)}</span>` : ''}` : two(en, vi); };
  const hyn = (n, at, btn) => {
    const k = kids(n); if (/^…/.test(own(n))) btn = 0;
    const t = btn ? 'button' : 'div';
    return `<li class="hyn"><${t} class="hyl${/^[?φ]/.test(own(n)) ? ' hole' : ''}"${btn ? ` type="button" data-at="${at}"` : ''}>${hyLab(own(n))}</${t}>${k.length ? `<ul class="hyk">${k.map((x, i) => hyn(x, at + '.' + i, btn)).join('')}</ul>` : ''}</li>`;
  };
  LX.hyHTML = (root, btn) => `<div class="hyw"><ul class="hy">${hyn(root, '0', btn)}</ul></div>`;
  B.hy = (root, o) => ({ k: 'hy', root, ...o });
  R.hy = (b) => `<figure class="tbw hyf">${cap(b)}${LX.hyHTML(b.root)}</figure>`;
  B.hys = (roots, o) => ({ k: 'hys', roots, ...o });   // nhiều sơ đồ nhỏ đặt cạnh nhau
  R.hys = (b) => `<figure class="tbw hyf">${cap(b)}<div class="hyr">${b.roots.map((r) => LX.hyHTML(r)).join('')}</div></figure>`;
  /* Sơ đồ rộng hơn chỗ chứa thì đổi sang dạng dàn ý thụt dòng. */
  const fit = (w) => { const h = w.firstElementChild; h.classList.remove('out'); if (h.scrollWidth > w.clientWidth + 1) h.classList.add('out'); };
  const seen = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver((es) => es.forEach((e) => { const w = e.target, now = w.clientWidth; if (w.isConnected && now && w._cw !== now) { w._cw = now; fit(w); } }));
  const fitAll = (root) => root.querySelectorAll('.hyw').forEach((w) => { if (w.clientWidth) { w._cw = w.clientWidth; fit(w); } if (seen) seen.observe(w); });
  const draw0 = LX.drawTrees;
  LX.drawTrees = (root) => { draw0(root); fitAll(root); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitAll(document));

  const flat = (n) => [own(n), ...kids(n).flatMap(flat)];
  const words = (n) => flat(n).join(' ').replace(/[|*?φ]/g, ' ');

  /* o: { title, sub, root, verb: true nếu là động từ ("một cách …") } */
  LX.W.hypo = (el, o) => {
    let at = '0';
    const find = (p) => p.split('.').slice(1).reduce((n, i) => kids(n)[+i], o.root);
    const nm = (n) => { const [en, vi] = own(n).split('|'); return /^[?φ]/.test(en) ? '<em lang="en">?</em>' : `<em lang="en">${en}</em>${vi ? ` (${vi})` : ''}`; };
    const list = (a) => a.filter((x) => !/^…/.test(own(x))).map(nm).join(', ');
    const draw = (focus) => {
      const n = find(at), parts = at.split('.'), up = parts.slice(1).map((_, i) => find(parts.slice(0, parts.length - 1 - i).join('.')));
      const sib = parts.length > 1 ? kids(up[0]).filter((x) => x !== n) : [], k = kids(n);
      const kind = o.verb ? 'một cách' : o.adj ? 'một sắc độ của' : 'một loại';
      el.innerHTML = head(o) + `<div class="hyx">${LX.hyHTML(o.root, true)}<div class="hys" aria-live="polite">
        <p class="hyb"><b lang="en">${own(n).split('|')[0]}</b>${own(n).split('|')[1] ? ` <span>${own(n).split('|')[1]}</span>` : ''}</p>
        <ul>${up.length ? `<li>Là <b>hạ danh</b> của ${list(up)}${up.length > 1 ? `; hạ danh <b>trực tiếp</b> của ${nm(up[0])}` : ''}. Đọc: ${nm(n)} là ${kind} ${nm(up[0])}.</li>` : '<li>Đứng cao nhất trong sơ đồ này, không là hạ danh của từ nào ở đây.</li>'}
        ${k.length ? `<li>Là <b>thượng danh</b> của ${list(k)}.</li>` : '<li>Không có hạ danh nào trong sơ đồ này.</li>'}
        ${sib.length ? `<li>Cùng cấp với ${list(sib)}.</li>` : ''}</ul></div></div>`;
      el.querySelectorAll('.hyl[data-at]').forEach((b) => {
        const a = b.dataset.at;
        b.setAttribute('aria-pressed', a === at);
        if (a !== at && at.startsWith(a + '.')) b.classList.add('hup');
        if (a !== at && a.startsWith(at + '.')) b.classList.add('hdn');
      });
      fitAll(el);
      if (focus) back(el, `[data-at="${at}"]`);
    };
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-at]'); if (b) { at = b.dataset.at; draw(true); } });
    draw();
  };
  LX.W.hypo.text = (o) => words(o.root);

  /* ---------- hội thoại: nói ra và muốn nói ---------- */
  const bub = (ls) => { const who = [...new Set(ls.map((x) => x[0]))]; return ls.map((x) => x[1] || x[2] ? `<div class="dil s${who.indexOf(x[0]) % 3}${x[3] ? ' hit' : ''}">${x[0] ? `<b class="diw">${esc(x[0])}</b>` : ''}<div class="dib">${two(x[1], x[2])}</div></div>` : '').join(''); };
  /* câu tiếng Anh kèm bản dịch, dùng làm đề bài */
  LX.qs = (en, vi) => `<div class="qs">${two(en, vi)}</div>`;
  LX.dia = (...ls) => `<div class="dia">${bub(ls)}</div>`;
  const sm = (b) => b.said || b.meant ? `<div class="dis">${b.said ? `<div class="sd"><b>${md(b.saidL || 'Nói ra')}</b>${two(b.said[0], b.said[1])}</div>` : ''}${b.meant ? `<div class="mt"><b>${md(b.meantL || 'Muốn nói')}</b>${two(b.meant[0], b.meant[1])}</div>` : ''}</div>` : '';
  B.dia = (lines, o) => ({ k: 'dia', lines, ...o });
  R.dia = (b) => `<figure class="tbw diaf">${cap(b)}<div class="dia">${bub(b.lines)}</div>${sm(b)}${b.note ? `<div class="din">${md(b.note)}</div>` : ''}</figure>`;

  /* ---------- nói ra → muốn nói, từng câu một ---------- */
  /* rows: [câu, dịch, 'điều nói ra|nghĩa', 'điều muốn nói|nghĩa', lời thêm] */
  const pr = (t) => { const [en, vi] = t.split('|'); return two(en, vi); };
  B.sw = (rows, o) => ({ k: 'sw', rows, ...o });
  R.sw = (b) => `<figure class="tbw swf">${cap(b)}<ul class="swl">${b.rows.map((r) => `<li class="swr">${r[0] ? `<div class="sws">${two(r[0], r[1])}</div>` : ''}<div class="swp"><div class="swa">${pr(r[2])}</div>${ic('arrow-right')}<div class="swb">${pr(r[3])}</div></div>${r[4] ? `<div class="sww vi">${md(r[4])}</div>` : ''}</li>`).join('')}</ul></figure>`;

  /* ---------- từng cặp câu ---------- */
  const SG = { '⇒': 'kéo theo', '⇔': 'kéo theo hai chiều', '⇏': 'không kéo theo', '≠': 'khác nghĩa', '=': 'cùng nghĩa', '→': 'suy ra', '↛': 'không suy ra', '×': 'mâu thuẫn', '>>': 'tiền giả định', '+>': 'hàm ngôn' };
  const sg = (x) => `<span class="prg ${x === '>>' ? 'gp' : x === '+>' ? 'gi' : 'g' + '⇒⇔⇏≠=→↛×'.indexOf(x)}" role="img" aria-label="${SG[x] || x}" title="${SG[x] || ''}">${esc(x)}</span>`;
  /* o.hide: thêm nút che cột phải để người học tự đoán trước */
  B.prs = (rows, o) => ({ k: 'prs', rows, ...o });
  R.prs = (b) => `<figure class="tbw prf">${cap(b)}${b.hide ? `<button type="button" class="bt cvb" data-cov aria-pressed="false">${ic('eye-off')}Che cột phải để tự đoán</button>` : ''}<div class="prs">${b.rows.map((r) => `<div class="prr">${b.no || r[6] ? `<span class="prn">${r[6] || ''}</span>` : ''}<div class="pra">${two(r[0], r[1])}</div>${sg(r[2])}<div class="pra prb">${two(r[3], r[4])}</div>${r[5] ? `<div class="prw vi">${md(r[5])}</div>` : ''}</div>`).join('')}</div></figure>`;
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-cov]');
    if (b) {
      const f = b.closest('.prf'), on = f.classList.toggle('cov');
      b.setAttribute('aria-pressed', on);
      f.querySelectorAll('.prb').forEach((x) => { x.classList.remove('open'); if (on) { x.tabIndex = 0; x.setAttribute('role', 'button'); x.setAttribute('aria-label', 'Bấm để xem'); } else ['tabindex', 'role', 'aria-label'].forEach((a) => x.removeAttribute(a)); });
      return;
    }
    const c = e.target.closest('.cov .prr'); if (c && !e.target.closest('a')) reveal(c.querySelector('.prb'));
  });
  const reveal = (x) => { x.classList.add('open'); ['role', 'aria-label'].forEach((a) => x.removeAttribute(a)); };
  document.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.cov .prb:not(.open)')) { e.preventDefault(); reveal(e.target); } });

  /* ---------- khung bao: tên lớn bao các tên nhỏ ---------- */
  /* rows: [tên en, vi, [en, vi], [en, vi], …] */
  B.nst = (rows) => B.html(`<div class="nst">${rows.map((r) => `<div><h4><span class="en" lang="en">${r[0]}</span><span class="vi">${r[1]}</span></h4><ul>${r.slice(2).map((x) => `<li><span class="en" lang="en">${x[0]}</span><span class="vi">${x[1]}</span></li>`).join('')}</ul></div>`).join('')}</div>`);

  /* ---------- thang độ ---------- */
  LX.scl = (b) => `<div class="scl">${b.l ? `<p class="sce">${two(b.l[0], b.l[1])}</p>` : ''}<ol class="sci">${b.items.map((x) => `<li${x[2] ? ` class="${x[2]}"` : ''}><i aria-hidden="true"></i>${two(x[0], x[1])}</li>`).join('')}</ol>${b.r ? `<p class="sce r">${two(b.r[0], b.r[1])}</p>` : ''}</div>`;
  B.scl = (o) => ({ k: 'scl', ...o });
  R.scl = (b) => `<figure class="tbw scf">${cap(b)}${LX.scl(b)}</figure>`;

  /* ---------- mũi tên từ lời tới vật: một–nhiều, một–một, nhiều–một ---------- */
  /* o.items: [{ en, vi, l: [[en, vi], …], r: [[en, vi], …], note }] */
  B.ref = (items, o) => ({ k: 'ref', items, ...o });
  R.ref = (b) => `<figure class="tbw rff">${cap(b)}<div class="rfs">${b.items.map((x) => {
    const y = (a, i) => (i + .5) / a.length * 100, col = (a, c) => `<ul class="${c}">${a.map((z) => `<li>${two(z[0], z[1])}</li>`).join('')}</ul>`;
    return `<div class="rfi">${x.en || x.vi ? `<h4>${two(x.en, x.vi)}</h4>` : ''}<div class="rfg">${col(x.l, 'rl')}<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${x.l.map((_, i) => x.r.map((_, j) => `<path d="M0 ${y(x.l, i)}L100 ${y(x.r, j)}"/>`).join('')).join('')}</svg>${col(x.r, 'rr')}</div>${x.note ? `<p class="vi">${md(x.note)}</p>` : ''}</div>`;
  }).join('')}</div></figure>`;

  /* ---------- cặp từ: viết, đọc, nghĩa giống hay khác ---------- */
  const TW = ['viết', 'đọc', 'nghĩa'];
  LX.twin = (t) => {
    const mid = t.f ? `<ul class="tpm">${[...t.f].map((c, i) => `<li class="${c === '+' ? 'y' : 'n'}"><b aria-hidden="true">${c === '+' ? '=' : '≠'}</b>${TW[i]} ${c === '+' ? 'giống' : 'khác'}</li>`).join('')}</ul>` : '';
    const say = (x) => x[5] === 0 ? '' : LX.say(x[5] || x[0].replace(/<sub>.*?<\/sub>|<[^>]+>/g, ''));
    const box = (x) => `<div class="tpb"><p class="tpt"><b lang="en">${md(x[0])}</b>${x[1] ? md(`{/${x[1]}/}`) : ''}${say(x)}</p>${x[2] ? `<p class="tpc">${x[2]}</p>` : ''}${two(x[3], x[4])}</div>`;
    return `<div class="tpw${t.w.length > 2 ? ' tp3' : ''}">${t.w.length === 2 ? box(t.w[0]) + mid + box(t.w[1]) : mid + t.w.map(box).join('')}</div>`;
  };
  B.twin = (list, o) => ({ k: 'twin', list, ...o });
  R.twin = (b) => `<figure class="tbw">${cap(b)}<div class="tps">${b.list.map(LX.twin).join('')}</div></figure>`;

  /* ---------- một từ nhiều nghĩa ---------- */
  B.pol = (list, o) => ({ k: 'pol', list, ...o });
  R.pol = (b) => `<figure class="tbw">${cap(b)}${b.list.map((x) => `<div class="plw"><p class="plh"><b lang="en">${x.w[0]}</b>${x.w[1] ? md(`{/${x.w[1]}/}`) : ''}${LX.say(x.w[0])}</p><ul class="plm">${x.m.map((m) => `<li>${two(m[0], m[1])}${m[2] ? `<p class="plx">${two(m[2], m[3])}</p>` : ''}</li>`).join('')}</ul><p class="plc"><b lang="en">${x.core[0]}</b> <span>${md(x.core[1])}</span></p></div>`).join('')}</figure>`;

  /* ---------- các cách hiểu của một câu ---------- */
  LX.alt = (...a) => `<div class="alw">${a.map((x, i) => `<div class="alb"><b class="aln">Nghĩa ${i + 1}</b>${two(x[0], x[1])}${x[2] ? `<p class="als">${md(x[2])}</p>` : ''}</div>`).join('')}</div>`;
  B.alt = (list, o) => ({ k: 'alt', list, ...o });
  R.alt = (b) => `<figure class="tbw">${cap(b)}${b.list.map((x) => `${x.s ? LX.qs(x.s[0], x.s[1]) : ''}${LX.alt(...x.a)}`).join('')}</figure>`;

  /* ---------- hai nét nghĩa chọi nhau ---------- */
  LX.clash = (c) => `<div class="clw">${c.map((x) => `<div class="clb"><b lang="en">${md(x[0])}</b><span class="clf" lang="en">[${x[1]}]</span>${x[2] ? `<span class="vi">${md(x[2])}</span>` : ''}</div>`).join('<i class="clx" aria-label="chọi với">≠</i>')}</div>`;
  B.clash = (list, o) => ({ k: 'clash', list, ...o });
  R.clash = (b) => `<figure class="tbw">${cap(b)}${b.list.map((x) => `<div class="clr">${LX.qs(x.s[0], x.s[1])}${LX.clash(x.c)}${x.note ? `<p class="vi">${md(x.note)}</p>` : ''}</div>`).join('')}</figure>`;

  /* ---------- chuỗi kéo theo: X ⇒ Y ⇒ Z, vậy X ⇒ Z ---------- */
  B.chain = (items, o) => ({ k: 'chain', items, ...o });
  R.chain = (b) => `<figure class="tbw">${cap(b)}<div class="chn"><ol>${b.items.map((x) => `<li><b>${x[0]}</b>${two(x[1], x[2])}</li>`).join('')}</ol>${b.end ? `<p class="chz"><span class="prg" role="img" aria-label="kéo theo">⇒</span><span>${md(b.end)}</span></p>` : ''}</div></figure>`;

  const more0 = LX.exMore;
  LX.exMore = (it) => more0(it) + (it.hy ? [].concat(it.hys ? it.hys : [it.hy]).map((r) => LX.hyHTML(r)).join('') : '') + (it.scl ? LX.scl({ items: it.scl }) : '') + (it.tw ? LX.twin(it.tw) : '') + (it.alt ? LX.alt(...it.alt) : '') + (it.clash ? LX.clash(it.clash) : '');

  /* ---------- lọc từ theo nét nghĩa ---------- */
  /* o: { title, sub, feats: [[tên, nghĩa], …], rows: [[từ, nghĩa, '+−0…'], …], say(bật, khớp) → câu bình } */
  LX.W.sift = (el, o) => {
    let on = o.on ? [...o.on] : o.feats.map(() => '');
    const NEXT = { '': '+', '+': '−', '−': '' };
    const draw = (focus) => {
      const hit = o.rows.filter((r) => on.every((s, i) => !s || r[2][i] === s || r[2][i] === '±' || (r[2][i] === '0' && s === '−')));
      const used = on.map((s, i) => s && `[${s}${o.feats[i][0]}]`).filter(Boolean);
      el.innerHTML = `${head(o)}<div class="sfb" role="group" aria-label="Chọn nét nghĩa">${o.feats.map((f, i) => `<button type="button" class="sfk ${on[i] === '+' ? 'p' : on[i] === '−' ? 'm' : ''}" data-i="${i}" aria-label="${esc(f[1])}: ${on[i] === '+' ? 'có' : on[i] === '−' ? 'không' : 'chưa xét'}"><b>${on[i] || '·'}</b><span>${two(f[0], f[1])}</span></button>`).join('')}</div>
        <ul class="sfw">${o.rows.map((r) => `<li class="${hit.includes(r) ? 'hit' : 'off'}">${two(r[0], r[1])}<small>${o.feats.map((f, i) => r[2][i] === '0' ? '' : `<i class="${r[2][i] === '+' ? 'p' : r[2][i] === '−' ? 'm' : 'z'}${on[i] && r[2][i] !== '0' ? ' k' : ''}">${r[2][i]}${f[2] || f[0]}</i>`).join('')}</small></li>`).join('')}</ul>
        <p class="wmsg" aria-live="polite">${!used.length ? (o.start || 'Bấm vào một nét nghĩa để bắt đầu lọc: lần một là có, lần hai là không, lần ba là bỏ qua.') : hit.length ? `${used.join(' ')} → còn ${hit.length} từ: ${hit.map((r) => `<em lang="en">${r[0]}</em>`).join(', ')}.` : `${used.join(' ')} → không có từ nào trong bảng.${o.none ? ' ' + md(o.none) : ''}`}</p>
        <div class="row"><button type="button" class="bt" data-g="new">${ic('rotate-ccw')}Bỏ lọc</button>${(o.pre || []).map((x, i) => `<button type="button" class="bt" data-p="${i}">${md(x[0])}</button>`).join('')}</div>`;
      back(el, focus);
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-i], [data-g], [data-p]'); if (!b) return;
      if (b.dataset.i) { on[+b.dataset.i] = NEXT[on[+b.dataset.i]]; draw(`[data-i="${b.dataset.i}"]`); }
      else if (b.dataset.p) { on = [...o.pre[+b.dataset.p][1]].map((c) => c === '·' ? '' : c); draw(`[data-p="${b.dataset.p}"]`); }
      else { on = o.feats.map(() => ''); draw('[data-g]'); }
    });
    draw();
  };
  LX.W.sift.text = (o) => o.feats.map((f) => f[0] + ' ' + f[1]).join(' ') + ' ' + o.rows.map((r) => r[0] + ' ' + r[1]).join(' ');

  /* ---------- ướm từ vào chỗ trống ---------- */
  /* o: { title, sub, sets: [{ w: [từ…], r: [{ s: 'câu có ___', vi, ok: [1|0|null…], say: [lời bình cho từng từ] }] }] } */
  LX.W.fit = (el, o) => {
    let i = 0, j = 0, k = -1;
    const draw = (focus) => {
      const x = o.sets[i], r = x.r[j], v = k < 0 ? '' : r.ok[k] === null ? 'may' : r.ok[k] ? 'yes' : 'no';
      const [a, z] = md(r.s).split('___');
      el.innerHTML = `${head(o)}${o.sets.length > 1 ? `<div class="row twc" role="group" aria-label="Chọn nhóm từ">${o.sets.map((y, n) => `<button type="button" class="bt" data-i="${n}" aria-pressed="${n === i}" lang="en">${y.w.join(' · ')}</button>`).join('')}</div>` : ''}
        <p class="lvw" lang="en">${a}<span class="fib ${v}">${k < 0 ? '?' : x.w[k]}</span>${z}</p><p class="lvv">${md(r.vi)}</p>
        <div class="row fiw" role="group" aria-label="Ướm từ vào chỗ trống">${x.w.map((y, n) => `<button type="button" class="bt" data-k="${n}" aria-pressed="${n === k}" lang="en">${y}</button>`).join('')}</div>
        <p class="wmsg" aria-live="polite">${k < 0 ? 'Bấm một từ để ướm thử vào chỗ trống.' : `<b>${v === 'yes' ? 'Dùng được.' : v === 'no' ? 'Không dùng.' : 'Sách không bàn tới.'}</b> ${md((r.say || [])[k] || '')}`}</p>
        <div class="row">${x.r.length > 1 ? `<button type="button" class="bt" data-g="prev">${ic('arrow-left')}Câu trước</button><span class="fin">${j + 1}/${x.r.length}</span><button type="button" class="bt" data-g="next">Câu sau${ic('arrow-right')}</button>` : ''}</div>`;
      back(el, focus);
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-i], [data-k], [data-g]'); if (!b) return;
      if (b.dataset.i) { i = +b.dataset.i; j = 0; k = -1; draw(`[data-i="${i}"]`); }
      else if (b.dataset.k) { k = +b.dataset.k; draw(`[data-k="${k}"]`); }
      else { const n = o.sets[i].r.length; j = (j + (b.dataset.g === 'next' ? 1 : n - 1)) % n; k = -1; draw(`[data-g="${b.dataset.g}"]`); }
    });
    draw();
  };
  LX.W.fit.text = (o) => o.sets.map((x) => x.w.join(' ') + ' ' + x.r.map((r) => `${r.s} ${r.vi} ${(r.say || []).join(' ')}`).join(' ')).join(' ').replace(/[*]|___/g, ' ');

  /* ---------- viết, đọc, nghĩa: bật tắt để ra tên quan hệ ---------- */
  /* o: { title, sub, start, lab: tên các nút gạt, val: ['giống', 'khác'], cases: { '++−': { en, vi, note, t } } } */
  LX.W.look = (el, o) => {
    let on = o.start || '++−';
    const L = o.lab || TW, V = o.val || ['giống', 'khác'];
    const draw = (focus) => {
      const c = o.cases[on];
      el.innerHTML = `${head(o)}<div class="lkw${o.lab ? ' lkl' : ''}"><div class="lkr">${L.map((t, i) => `<div class="lki" role="group" aria-label="${t}"><span>${t}</span>${['+', '−'].map((v) => `<button type="button" data-i="${i}" data-v="${v}" aria-pressed="${on[i] === v}">${v === '+' ? V[0] : V[1]}</button>`).join('')}</div>`).join('')}</div>
        <div class="lkz" aria-live="polite"><p class="lvw">${c.en ? `<span lang="en">${c.en}</span>` : c.vi}</p>${c.en ? `<p class="lvv">${c.vi}</p>` : ''}${c.note ? `<p class="wmsg">${md(c.note)}</p>` : ''}</div></div>${c.t ? LX.twin({ ...c.t, f: on }) : ''}`;
      back(el, focus);
    };
    el.addEventListener('click', (e) => { const b = e.target.closest('.lki [data-i]'); if (!b) return; const i = +b.dataset.i; on = on.slice(0, i) + b.dataset.v + on.slice(i + 1); draw(`[data-i="${i}"][data-v="${b.dataset.v}"]`); });
    draw();
  };
  LX.W.look.text = (o) => Object.values(o.cases).map((c) => `${c.en || ''} ${c.vi} ${c.note || ''}`).join(' ').replace(/[*]/g, ' ');

  /* ---------- giả sử một câu đúng hoặc sai, xem câu kia bị kéo theo ra sao ---------- */
  /* o: { title, sub, sets: [{ n, a: [en, vi], b: [en, vi], two: 1 nếu kéo theo hai chiều, say: [a đúng, a sai, b đúng, b sai] }] } */
  LX.W.dom = (el, o) => {
    let i = 0, k = 0;
    const RES = { y: ['circle-check', 'phải đúng'], n: ['circle-x', 'phải sai'], q: ['circle-help', 'chưa biết'] };
    const draw = (focus) => {
      const x = o.sets[i], on = k < 2 ? 0 : 1, val = k % 2 === 0, res = x.two ? (val ? 'y' : 'n') : k === 0 ? 'y' : k === 3 ? 'n' : 'q';
      const card = (s, j) => `<div class="dmc ${j === on ? 'set ' + (val ? 'y' : 'n') : res}"><div class="dms"><b>${'ab'[j]}</b><div>${two(s[0], s[1])}</div></div>
        <div class="row" role="group" aria-label="Câu ${'ab'[j]}">${['Giả sử đúng', 'Giả sử sai'].map((t, v) => `<button type="button" class="bt" data-k="${j * 2 + v}" aria-pressed="${k === j * 2 + v}">${t}</button>`).join('')}</div>
        <p class="dmr">${j === on ? `${ic(val ? 'circle-check' : 'circle-x')}cho là ${val ? 'đúng' : 'sai'}` : ic(RES[res][0]) + RES[res][1]}</p></div>`;
      el.innerHTML = `${head(o)}<div class="row twc" role="group" aria-label="Chọn cặp câu">${o.sets.map((z, n) => `<button type="button" class="bt" data-i="${n}" aria-pressed="${n === i}">${md(z.n)}</button>`).join('')}</div>
        <div class="dmw">${card(x.a, 0)}<span class="prg" role="img" aria-label="${x.two ? 'kéo theo hai chiều' : 'kéo theo một chiều'}">${x.two ? '⇔' : '⇒'}</span>${card(x.b, 1)}</div><p class="wmsg" aria-live="polite">${md(x.say[k])}</p>`;
      back(el, focus);
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-i], [data-k]'); if (!b) return;
      if (b.dataset.i) { i = +b.dataset.i; k = 0; draw(`[data-i="${i}"]`); } else { k = +b.dataset.k; draw(`[data-k="${k}"]`); }
    });
    draw();
  };
  LX.W.dom.text = (o) => o.sets.map((x) => [...x.a, ...x.b, ...x.say].join(' ')).join(' ').replace(/[*]/g, ' ');

  /* ---------- cùng câu nói, đổi ngữ cảnh ---------- */
  /* o: { title, sub, items: [{ s, vi, sem: [en, vi], c: [{ n: nhãn, q: [ai, en, vi], p: [en, vi], x: 1 nếu ngoài sách }] }] } */
  LX.W.ctx = (el, o) => {
    let i = 0, c = 0;
    const draw = (focus) => {
      const x = o.items[i], y = x.c[c];
      el.innerHTML = `${head(o)}${o.items.length > 1 ? `<div class="row twc" role="group" aria-label="Chọn câu nói">${o.items.map((z, k) => `<button type="button" class="bt" data-i="${k}" aria-pressed="${k === i}" lang="en">${esc(z.s)}</button>`).join('')}</div>` : ''}
        <div class="cxr"><div class="cxl"><p class="cxh">Tình huống</p><div class="row" role="group" aria-label="Chọn tình huống">${x.c.map((z, k) => `<button type="button" class="bt" data-c="${k}" aria-pressed="${k === c}">${md(z.n)}</button>`).join('')}</div>
          <div class="dia">${bub([y.q, [x.by || 'B', x.s, x.vi, 1]])}</div></div>
          <div class="cxm"><div class="sd"><b>${o.semL || 'Nghĩa ngữ nghĩa'} <small>không đổi</small></b>${two(x.sem[0], x.sem[1])}</div>
          <div class="mt" aria-live="polite"><b>${o.prL || 'Nghĩa ngữ dụng'} <small>đổi theo tình huống</small></b>${two(y.p[0], y.p[1])}${y.x ? '<span class="tagx">ngoài sách</span>' : ''}</div></div></div>`;
      back(el, focus);
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-i], [data-c]'); if (!b) return;
      if (b.dataset.i) { i = +b.dataset.i; c = 0; draw(`[data-i="${i}"]`); } else { c = +b.dataset.c; draw(`[data-c="${c}"]`); }
    });
    draw();
  };
  LX.W.ctx.text = (o) => o.items.map((x) => [x.s, x.vi, ...x.sem, ...x.c.flatMap((c) => [c.q[1], c.q[2], ...c.p])].join(' ')).join(' ').replace(/[*]/g, '');

  /* ---------- một từ, ba tầng nghĩa ---------- */
  /* o: { title, sub, items: [{ w, vi, f: [nét nghĩa…], lv: [{ t, s, vi, on: [chỉ số nét nghĩa], say, href }] }] } */
  LX.W.level = (el, o) => {
    let i = 0, l = 0;
    const N = [['Word', 'Từ'], ['Sentence', 'Câu'], ['Utterance', 'Phát ngôn']];
    const draw = (focus) => {
      const x = o.items[i], y = x.lv[l];
      el.innerHTML = `${head(o)}${o.items.length > 1 ? `<div class="row twc" role="group" aria-label="Chọn từ">${o.items.map((z, k) => `<button type="button" class="bt" data-i="${k}" aria-pressed="${k === i}" lang="en">${esc(z.w)}</button>`).join('')}</div>` : ''}
        <div class="lvb"><ol class="lvs">${N.map((n, k) => `<li><button type="button" data-l="${k}" aria-pressed="${k === l}"><b>${k + 1}</b><span>${two(n[0], n[1])}</span></button></li>`).join('')}</ol>
        <div class="lvx" aria-live="polite"><p class="lvw" lang="en">${md(y.s)}</p><p class="lvv">${md(y.vi)}</p>
          <p class="fts" lang="en">${x.f.map((f, k) => `<span class="ft ${y.on.includes(k) ? (f[0] === '−' ? 'm' : f[0] === '±' ? 'z' : 'p') : 'dim'}">${f}</span>`).join('')}</p>
          <p class="lvn">${md(y.say)}</p>${y.href ? `<a class="bt" href="#${y.href[0]}">${md(y.href[1])}${ic('arrow-right')}</a>` : ''}</div></div>`;
      back(el, focus);
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-i], [data-l]'); if (!b) return;
      if (b.dataset.i) { i = +b.dataset.i; draw(`[data-i="${i}"]`); } else { l = +b.dataset.l; draw(`[data-l="${l}"]`); }
    });
    draw();
  };
  LX.W.level.text = (o) => o.items.map((x) => `${x.w} ${x.f.join(' ')} ${x.lv.map((y) => `${y.s} ${y.vi} ${y.say}`).join(' ')}`).join(' ').replace(/[*]/g, '');

  /* ---------- thử tiền giả định: đổi dạng câu, xem cái gì còn đứng vững ---------- */
  /* o: { title, sub, res: ['mất', 'vẫn đứng vững', 'không chắc'], items: [{ n, inf: [[en, vi, 'loại'], …], f: [[nhãn, en, vi, [1|0|'?', …], lời thêm], …] }] } */
  LX.W.forms = (el, o) => {
    let i = 0, k = 0;
    const W = o.res || ['mất', 'vẫn đứng vững', 'không chắc'];
    const draw = (focus) => {
      const x = o.items[i], f = x.f[k];
      el.innerHTML = `${head(o)}${o.items.length > 1 ? `<div class="row twc" role="group" aria-label="Chọn câu">${o.items.map((z, j) => `<button type="button" class="bt" data-i="${j}" aria-pressed="${j === i}" lang="en">${esc(z.n)}</button>`).join('')}</div>` : ''}
        <div class="row fmt" role="group" aria-label="Chọn dạng câu">${x.f.map((z, j) => `<button type="button" class="bt" data-k="${j}" aria-pressed="${j === k}">${md(z[0])}</button>`).join('')}</div>
        <p class="lvw" lang="en">${md(f[1])}</p><p class="lvv">${md(f[2])}</p>
        <ul class="fmi" aria-live="polite">${x.inf.map((y, j) => { const v = f[3][j]; return `<li class="${v === 1 ? 'good' : v ? 'may' : 'bad'}">${ic(v === 1 ? 'circle-check' : v ? 'circle-help' : 'circle-x')}<span>${two(y[0], y[1])}<small>${y[2] ? md(y[2]) + ': ' : ''}${v === 1 ? W[1] : v ? W[2] : W[0]}</small></span></li>`; }).join('')}</ul>${f[4] ? `<p class="lvn">${md(f[4])}</p>` : ''}`;
      back(el, focus);
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-i], [data-k]'); if (!b) return;
      if (b.dataset.i) { i = +b.dataset.i; k = 0; draw(`[data-i="${i}"]`); } else { k = +b.dataset.k; draw(`[data-k="${k}"]`); }
    });
    draw();
  };
  LX.W.forms.text = (o) => o.items.map((x) => x.inf.map((y) => y.slice(0, 2).join(' ')).join(' ') + ' ' + x.f.map((f) => f[1] + ' ' + f[2]).join(' ')).join(' ').replace(/[*]/g, '');

  /* Nét nghĩa viết liền trong câu: LX.fe('+human', '−male') cho ra dãy nhãn; LX.fe1 cho một nhãn. */
  LX.fe = (...a) => `<span class="fts" lang="en">${a.map((x) => `<span class="ft ${x[0] === '+' ? 'p' : x[0] === '−' ? 'm' : 'z'}">${x}</span>`).join('')}</span>`;

  /* ---------- danh sách Anh – Việt in ở cuối sách: lọc, xếp theo nhóm hoặc theo vần ---------- */
  LX.W.wlist = (el, o) => {
    const G = LX.store.words[o.book], key = (x) => x[0].toLowerCase().replace(/[^a-z0-9 ]/g, '');
    const az = new Map();
    G.flatMap(([, r]) => r.flatMap(([en, vi]) => en.split(' / ').map((x) => [x, vi]))).sort((a, b) => key(a) < key(b) ? -1 : 1)
      .forEach((x) => { const c = key(x)[0].toUpperCase(); if (!az.has(c)) az.set(c, []); az.get(c).push(x); });
    let q = '', by = 'gr';
    const rows = () => {
      const f = LX.fold(q.trim()), hit = (by === 'az' ? [...az] : G).map(([t, r]) => [t, r.filter((x) => !f || LX.fold(x.join(' ')).includes(f))]).filter((x) => x[1].length);
      return `<p class="afn" aria-live="polite">${hit.reduce((n, x) => n + x[1].length, 0)} mục</p><div class="wdl">${hit.map(([t, r]) => `<section class="wdg"><h3>${t}</h3><dl>${r.map((x) => `<div><dt lang="en">${esc(x[0])}</dt><dd>${esc(x[1])}</dd></div>`).join('')}</dl></section>`).join('') || '<p>Không có mục nào khớp.</p>'}</div>`;
    };
    el.className = 'afx';
    el.innerHTML = `<div class="row"><label class="afq">${ic('search')}<input type="search" placeholder="Lọc: truth, chan nguy…" aria-label="Lọc danh sách"></label>${[['gr', 'Xếp theo nhóm'], ['az', 'Xếp A–Z']].map((x) => `<button type="button" class="bt" data-by="${x[0]}" aria-pressed="${x[0] === by}">${x[1]}</button>`).join('')}</div><div class="afr">${rows()}</div>`;
    const upd = () => { el.querySelector('.afr').innerHTML = rows(); };
    el.querySelector('input').addEventListener('input', (e) => { q = e.target.value; upd(); });
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-by]'); if (!b) return; by = b.dataset.by; el.querySelectorAll('[data-by]').forEach((x) => x.setAttribute('aria-pressed', x === b)); upd(); });
  };
  LX.W.wlist.text = (o) => LX.store.words[o.book].map(([t, r]) => t + ' ' + r.map((x) => x.join(' ')).join(' ')).join(' ');
})();
