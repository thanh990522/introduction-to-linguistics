/*
 * core.js — phần lõi: cú pháp soạn thảo ngắn gọn, các khối nội dung (block),
 * mảnh ghép hình vị và sơ đồ cây. Không dùng thư viện ngoài.
 *
 * Cú pháp trong chuỗi nội dung:
 *   **đậm**   *nghiêng (từ tiếng Anh được trích dẫn)*   ~từ tiếng Việt được trích dẫn~
 *   {/kæt/}              phiên âm IPA
 *   {S1} {D2} {ing3}     ký hiệu hình vị trong ngoặc nhọn: {–S₁} …
 *   {*}                  dấu sao "không chấp nhận được"
 *   [chữ](#trang)        liên kết
 *   [[un-:p kind:b]]     mảnh ghép hình vị; thêm nghĩa: [[un-:p=không kind:b=tử_tế]]
 *     loại: p tiền tố · b gốc tự do · bb gốc phụ thuộc · d hậu tố phái sinh · i hậu tố biến tố · x trung tố
 */
(function () {
  const LX = window.LX;
  LX.books = [];
  LX.pages = [];
  LX.byId = new Map();
  LX.W = {};          // widget tương tác
  LX.store = { terms: {} };      // dữ liệu dùng chung (thuật ngữ, phụ tố, IC…)

  /* ---------- tiện ích ---------- */
  LX.esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  LX.plain = (html) => html.replace(/\u2060/g, '').replace(/<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g, ' ').replace(/<\/?(?:em|strong|sub|sup|u|i|b|mark)\b[^>]*>/g, '').replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#42;/g, '*').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  LX.fold = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  LX.save = (k, v) => { try { localStorage.setItem('lx.' + k, JSON.stringify(v)); } catch (e) { /* chế độ riêng tư */ } };
  LX.load = (k, d) => { try { const v = localStorage.getItem('lx.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };

  /* ---------- mảnh ghép hình vị ---------- */
  LX.KIND = {
    p: ['tiền tố', 'prefix'], b: ['gốc tự do', 'free base'], bb: ['gốc phụ thuộc', 'bound base'],
    d: ['hậu tố phái sinh', 'derivational suffix'], i: ['hậu tố biến tố', 'inflectional suffix'], x: ['trung tố', 'infix'],
  };
  const dash = (t) => t.replace(/^-/, '–').replace(/-$/, '–');
  LX.parseTiles = (src) => src.trim().split(/\s+/).map((part) => {
    const m = part.match(/^(.*?):(bb|[pbdix])(?:=(.*))?$/);
    if (!m) throw new Error('Mảnh ghép sai cú pháp: ' + part + ' trong [' + src + ']');
    return { t: dash(m[1].replace(/_/g, ' ')), k: m[2], g: m[3] ? m[3].replace(/_/g, ' ') : '' };
  });
  LX.tile = (o) => `<span class="t t-${o.k}" title="${LX.KIND[o.k][0]} (${LX.KIND[o.k][1]})">${o.t}</span>`;
  LX.tiles = (src, big) => {
    const a = LX.parseTiles(src);
    const gloss = a.some((o) => o.g);
    if (big) return `<span class="strip">${a.map((o) => `<span class="tc">${LX.tile(o)}${gloss ? `<small>${o.g || '&nbsp;'}</small>` : ''}</span>`).join('')}</span>`;
    return `<span class="tl">${a.map(LX.tile).join('')}</span>`;
  };

  /** Từ bị cắt bớt: phần trong ngoặc tròn là phần bỏ đi. LX.cw('sm(oke)') */
  LX.cw = (s) => `<span class="cw" lang="en">${s.replace(/\(([^)]*)\)/g, '<s>$1</s>')}</span>`;
  /** Trọng âm hai vế: chấm lớn là trọng âm chính. LX.sw('green|house') là từ ghép, thêm true là cụm từ. */
  LX.sw = (s, phrase) => { const [a, b] = s.split('|'); return `<span class="sw" lang="en"><span class="${phrase ? 's2' : 's1'}">${a}</span>${phrase ? ' ' : ''}<span class="${phrase ? 's1' : 's2'}">${b}</span></span>`; };

  /* ---------- cú pháp chữ ---------- */
  LX.md = (s) => {
    if (s === undefined || s === null) return '';
    const keep = [];
    const put = (h) => { keep.push(h); return '\u0001' + (keep.length - 1) + '\u0002'; };
    s = String(s)
      .replace(/\[\[(.+?)\]\]/g, (_, x) => put(LX.tiles(x)))
      .replace(/\{\/(.+?)\/\}/g, (_, x) => put(`<span class="ipa">/${x}/</span>`))
      .replace(/\[([^\]\[]+)\]\(([^)\s]+)\)/g, (_, t, u) => put(`<a href="${u}"${u[0] === '#' ? '' : ' target="_blank" rel="noopener"'}>`) + t + put('</a>'))
      .replace(/\{\*\}/g, () => put('<span class="star" title="không chấp nhận được">&#42;</span>'))   // viết &#42; để HTML đã dựng có thể đi qua md lần nữa
      .replace(/\{(S|D|ing|er|est|ly)(\d)\}/g, (_, a, n) => put(`<span class="mph">{–${a}<sub>${n}</sub>}</span>`))
      .replace(/~([^~]+)~/g, '<i class="vx2">$1</i>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em lang="en">$1</em>')
      .replace(/–(?=[^\s<])/g, '–\u2060')   // không ngắt dòng giữa dấu gạch và phụ tố: –ing
      .replace(/(\p{L})([ˈˌ])(?=\p{L})/gu, '$1\u2060$2');   // cũng không ngắt trước dấu trọng âm nằm giữa từ: reˈcord
    return s.replace(/\u0001(\d+)\u0002/g, (_, i) => keep[+i]);
  };
  const md = LX.md;
  LX.say = (w) => `<button class="say" type="button" data-say="${LX.esc(w)}" aria-label="Nghe phát âm: ${LX.esc(w)}">${LX.ic('volume-2')}</button>`;
  const bi = (en, vi, cls) => `<div class="bi ${cls || ''}">${en ? `<div class="en" lang="en">${md(en)}</div>` : ''}${vi ? `<div class="vi">${md(vi)}</div>` : ''}</div>`;
  LX.bi = bi;
  const pg = (n) => n ? `<span class="pg" title="Trang trong sách gốc">tr. ${n}</span>` : '';

  /* ---------- sơ đồ IC ---------- */
  // Nút trong: [chữ, từ loại, nút trái, nút phải]. Lá: [chữ, loại hình vị, nghĩa].
  LX.leaves = (n) => n.length === 4 && Array.isArray(n[2]) ? [...LX.leaves(n[2]), ...LX.leaves(n[3])] : [n];
  const isLeaf = (n) => !(n.length === 4 && Array.isArray(n[2]));
  LX.isLeaf = isLeaf;
  // Ký hiệu cắt tầng như trong sách: mỗi tầng một gạch dưới, vạch đứng là nhát cắt.
  LX.icCut = (n) => isLeaf(n) ? `<span class="icl">${dash(n[0])}</span>` : `<span class="icn">${LX.icCut(n[2])}<i aria-hidden="true"></i>${LX.icCut(n[3])}</span>`;
  let ctx;
  const width = (t, font) => {
    ctx = ctx || document.createElement('canvas').getContext('2d');
    ctx.font = font; return ctx.measureText(t).width;
  };
  const F1 = "700 20px 'LX Serif', Georgia, serif", F2 = "400 13px 'Be Vietnam Pro', sans-serif";
  /** Vẽ sơ đồ cây. data-d là tầng của nút, để có thể mở dần từng tầng. */
  LX.tree = (root) => {
    const H = 78, out = { l: '', n: '' };
    let bottom = 0;
    // l, r: khoảng cách từ tâm nút ra mép trái, mép phải của cả nhánh
    const lay = (n, d) => {
      const leaf = isLeaf(n), label = dash(n[0]), t = width(label, F1) + 30;
      const half = (leaf ? Math.max(t, n[2] ? width(n[2], F2) + 8 : 0) : t + width(n[1], F2) + 6) / 2;
      if (leaf) return { n, d, l: half, r: half, leaf, label };
      const a = lay(n[2], d + 1), b = lay(n[3], d + 1), off = (a.r + 26 + b.l) / 2;
      return { n, d, l: Math.max(half, off + a.l), r: Math.max(half, off + b.r), leaf, label, kids: [a, b], off };
    };
    const draw = (o, cx) => {
      const y = o.d * H + 4;
      if (o.kids) {
        const ca = cx - o.off, cb = cx + o.off;
        draw(o.kids[0], ca); draw(o.kids[1], cb);
        out.l += `<path data-d="${o.d + 1}" d="M${cx} ${y + 34}L${ca} ${y + H - 1}M${cx} ${y + 34}L${cb} ${y + H - 1}"/>`;
      }
      const tw = width(o.label, F1) + 24;
      out.n += `<g data-d="${o.d}">`;
      if (o.leaf) {
        const k = o.n[1], l = cx - tw / 2, r = cx + tw / 2, a = 8;
        const pts = k === 'p' ? [l, y, r - a, y, r, y + 17, r - a, y + 34, l, y + 34]
          : k === 'd' || k === 'i' ? [l + a, y, r, y, r, y + 34, l + a, y + 34, l, y + 17]
            : [l, y, r, y, r, y + 34, l, y + 34];
        out.n += `<polygon class="tf tf-${k}" points="${pts.join(' ')}"/><text class="tw" x="${cx}" y="${y + 24}">${o.label}</text>`;
        if (o.n[2]) out.n += `<text class="tg" x="${cx}" y="${y + 51}">${o.n[2]}</text>`;
        bottom = Math.max(bottom, y + (o.n[2] ? 58 : 38));
      } else {
        out.n += `<text class="tw tn" x="${cx}" y="${y + 24}">${o.label}<tspan class="tcat" dx="6">${o.n[1]}</tspan></text>`;
        bottom = Math.max(bottom, y + 40);
      }
      out.n += '</g>';
    };
    const o = lay(root, 0); draw(o, o.l + 6);
    const W = Math.ceil(o.l + o.r + 12);
    const words = LX.leaves(root).map((l) => dash(l[0])).join(' + ');
    return `<svg class="tree" viewBox="0 0 ${W} ${bottom}" style="width:${(W / 16).toFixed(2)}rem;min-width:${(W / 20).toFixed(2)}rem" role="img" aria-label="Sơ đồ cây của ${LX.esc(root[0])}: ${LX.esc(words)}"><g class="tlines">${out.l}</g>${out.n}</svg>`;
  };

  /* ---------- các khối nội dung ---------- */
  const R = LX.R = {
    p: (b) => bi(b.en, b.vi) + pgTag(b),
    lead: (b) => bi(b.en, b.vi, 'lead'),
    h: (b) => `<h2 id="${b.id}" class="hh">${b.no ? `<span class="hn">${b.no}</span>` : ''}<span class="ht"><span class="en" lang="en">${md(b.en)}</span><span class="vi">${md(b.vi)}</span></span>${pg(b.pg)}</h2>`,
    h3: (b) => `<h3 class="hh h3">${b.no ? `<span class="hn">${b.no}</span>` : ''}<span class="ht"><span class="en" lang="en">${md(b.en)}</span><span class="vi">${md(b.vi)}</span></span>${pg(b.pg)}</h3>`,
    q: (b) => `<figure class="quote">${LX.ic('quote')}<blockquote>${bi(b.en, b.vi)}</blockquote><figcaption>${b.by}</figcaption></figure>`,
    ul: (b) => `<ul class="bl">${b.items.map((x) => `<li>${bi(x[0], x[1])}</li>`).join('')}</ul>`,
    tl: (b) => `<div class="tlb ${b.cls || ''}">${b.rows.map((r) => `<div class="tlr">${r.say ? LX.say(r.say) : ''}<div class="trb">${LX.tiles(r.t, true)}${r.en || r.vi ? `<div class="tln">${r.en ? `<span class="en" lang="en">${md(r.en)}</span>` : ''}${r.vi ? `<span class="vi">${md(r.vi)}</span>` : ''}</div>` : ''}</div></div>`).join('')}</div>`,
    // Bảng từ 3 cột trở lên: màn hình hẹp thì mỗi hàng xếp dọc, tên cột (data-h) hiện trước từng ô.
    tb: (b) => { let last = ''; const wide = (b.head || b.rows[0]).length > 2 && !/\bsymt\b/.test(b.cls || ''), lab = (i) => wide && b.head && b.head[i] ? ` data-h="${LX.esc(LX.plain(md(b.head[i]).replace(/<\/span><span class="vi">/g, ' · ')))}"` : ''; return `<figure class="tbw">${b.cap ? `<figcaption><span>${md(b.cap)}</span>${pg(b.pg)}</figcaption>` : ''}<div class="scroll"><table class="${b.cls || ''}${wide ? ' stk' : ''}">${b.head ? `<thead><tr>${b.head.map((c) => `<th scope="col">${md(c)}</th>`).join('')}</tr></thead>` : ''}<tbody>${b.rows.map((r) => `<tr>${r.map((c, i) => i === 0 && !b.noth ? `<th scope="row"${/^\(\d+\).*\*/.test(c || last) ? ' class="xh"' : ''}>${c ? md(last = c) : `<span class="cont">${md(last)}</span>`}</th>` : `<td${lab(i)}${lab(i) && c && /^[✓✗×*○●⇒⇔]$/.test(LX.plain(md(c)).trim()) ? ' class="tick1"' : ''}>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></figure>`; },
    cards: (b) => `<div class="cards ${b.cls || ''}" ${b.min ? `style="--min:${b.min}px"` : ''}>${b.items.map((c) => `<${c.href ? `a href="#${c.href}"` : 'article'} class="card">${c.ic ? LX.ic(c.ic) : ''}${c.en || c.vi ? `<h4>${c.en ? `<span class="en" lang="en">${md(c.en)}</span>` : ''}${c.vi ? `<span class="vi">${md(c.vi)}</span>` : ''}</h4>` : ''}${c.body ? (Array.isArray(c.body) ? bi(c.body[0], c.body[1]) : `<div class="cb">${md(c.body)}</div>`) : ''}${c.tiles ? `<div class="ct">${[].concat(c.tiles).map((t) => LX.tiles(t)).join(' ')}</div>` : ''}${c.ex ? `<p class="cx">${md(c.ex)}</p>` : ''}</${c.href ? 'a' : 'article'}>`).join('')}</div>`,
    eq: (b) => `<div class="eq"><p class="en" lang="en">${md(b.en)}</p>${b.vi ? `<p class="vi">${md(b.vi)}</p>` : ''}</div>`,
    tip: (b) => `<aside class="tip">${LX.ic('lightbulb')}<div><h4>${b.title ? md(b.title) : 'Mẹo nhớ'}</h4><div class="vi">${md(b.vi)}</div></div></aside>`,
    more: (b) => `<aside class="more">${LX.ic('plus')}<div><h4>${b.title ? `<span>${md(b.title)}</span>` : 'Bổ sung'}<span class="tagx">ngoài sách</span></h4>${b.en ? bi(b.en, b.vi) : `<div class="vi">${md(b.vi)}</div>`}${b.src ? `<p class="src">Nguồn: ${md(b.src)}</p>` : ''}</div></aside>`,
    fix: (b) => `<aside class="fix">${LX.ic('spell-check')}<div><h4>Đính chính${pg(b.pg)}</h4><div class="vi">${md(b.vi)}</div></div></aside>`,
    sum: (b) => `<section class="sum"><h2>${LX.ic('list-checks')}Chốt lại</h2><ul>${b.items.map((x) => `<li>${bi(x[0], x[1])}</li>`).join('')}</ul></section>`,
    icx: (b) => `<div class="icx">${b.items.map((x) => `<div class="icxi">${x.tag ? `<span class="icxt ${x.ok === false ? 'bad' : x.ok ? 'good' : ''}">${x.ok === false ? LX.ic('x') : x.ok ? LX.ic('check') : ''}${x.tag}</span>` : ''}<span class="iccut">${LX.icCut(x.t)}</span>${x.vi ? `<span class="vi">${md(x.vi)}</span>` : ''}</div>`).join('')}</div>`,
    tree: (b) => `<figure class="trees">${b.items.map((x) => `<div class="treew"><div class="scroll" data-tree='${LX.esc(JSON.stringify(x.t))}'></div>${x.cap ? `<figcaption>${md(x.cap)}</figcaption>` : ''}</div>`).join('')}</figure>`,
    voc: (b) => `<details class="voc" ${b.open ? 'open' : ''}><summary><span class="vs">${LX.md(b.title)}</span><span class="vc">${b.items.length} từ</span>${LX.ic('chevron-down')}</summary><div class="scroll"><table class="vt stk"><thead><tr><th>Từ</th><th>Phiên âm</th><th>Loại</th><th>Meaning</th><th>Nghĩa tiếng Việt</th></tr></thead><tbody>${b.items.map((s) => {
      const [w, ipa, pos, en, vi, ex] = s.split('|');
      return `<tr><th scope="row"><span class="vw" lang="en">${w}</span>${LX.say(w.replace(/[()]/g, ''))}</th><td class="ipa">${ipa ? '/' + ipa.replace(/ ; /g, '/, /') + '/' : ''}</td><td class="pos">${pos}</td><td class="en" lang="en">${md(en)}${ex ? `<span class="vx">${md(ex)}</span>` : ''}</td><td class="vi">${md(vi)}</td></tr>`;
    }).join('')}</tbody></table></div></details>`,
    w: (b) => { const id = 'w' + (LX._wid = (LX._wid || 0) + 1); LX._wopt = LX._wopt || {}; LX._wopt[id] = b.o || {}; return `<div class="widget w-${b.name}" data-w="${b.name}" data-o="${id}"></div>`; },
    map: (b) => `<figure class="map">${b.cap ? `<figcaption>${md(b.cap)}</figcaption>` : ''}<div class="scroll">${node(b.root)}</div></figure>`,
    html: (b) => b.html,
  };
  // Nút sơ đồ: { k: loại màu, en, vi, x: ví dụ, kids: [...] }
  const node = (n) => `<div class="mn"><div class="ml ${n.k ? 'k-' + n.k : ''}">${n.en ? `<span class="en" lang="en">${md(n.en)}</span>` : ''}${n.vi ? `<span class="vi">${md(n.vi)}</span>` : ''}${n.x ? `<span class="mx" lang="en">${n.x}</span>` : ''}</div>${n.kids ? `<div class="mk">${n.kids.map(node).join('')}</div>` : ''}</div>`;
  const pgTag = (b) => b.pg ? `<p class="pgl">${pg(b.pg)}</p>` : '';

  /* Hàm soạn thảo: mỗi hàm tạo một khối */
  LX.B = {
    p: (en, vi, pg) => ({ k: 'p', en, vi, pg }),
    lead: (en, vi) => ({ k: 'lead', en, vi }),
    h: (no, en, vi, pg) => ({ k: 'h', no, en, vi, pg }),
    h3: (no, en, vi, pg) => ({ k: 'h3', no, en, vi, pg }),
    q: (en, by, vi) => ({ k: 'q', en, by, vi }),
    ul: (...items) => ({ k: 'ul', items }),
    tl: (rows, cls) => ({ k: 'tl', rows, cls }),
    tb: (o) => ({ k: 'tb', ...o }),
    cards: (items, o) => ({ k: 'cards', items, ...o }),
    eq: (en, vi) => ({ k: 'eq', en, vi }),
    tip: (vi, title) => ({ k: 'tip', vi, title }),
    more: (vi, o) => ({ k: 'more', vi, ...o }),
    fix: (vi, pg) => ({ k: 'fix', vi, pg }),
    sum: (...items) => ({ k: 'sum', items }),
    icx: (...items) => ({ k: 'icx', items }),
    tree: (...items) => ({ k: 'tree', items }),
    voc: (title, items, open) => ({ k: 'voc', title, items, open }),
    w: (name, o) => ({ k: 'w', name, o }),
    ex: (o) => ({ k: 'ex', ...o }),
    map: (cap, root) => ({ k: 'map', cap, root }),
    html: (html) => ({ k: 'html', html }),
    /** Tên song ngữ cho ô đầu hàng của bảng: tiếng Anh ở trên, tiếng Việt ở dưới. */
    nm: (en, vi) => `<span class="en" lang="en">${en}</span><span class="vi">${vi}</span>`,
  };
  /** Vẽ các sơ đồ cây còn chờ trong một vùng. Cần phông chữ tải xong để đo bề rộng chữ. */
  LX.drawTrees = (root) => {
    const todo = [...root.querySelectorAll('[data-tree]')].filter((el) => !el.closest('[hidden]') && !el.closest('details:not([open])'));
    if (!todo.length) return;
    const run = () => todo.forEach((el) => { if (el.dataset.tree) { el.innerHTML = LX.tree(JSON.parse(el.dataset.tree)); el.removeAttribute('data-tree'); } });
    if (document.fonts && document.fonts.load) Promise.all([document.fonts.load(F1), document.fonts.load(F2)]).then(run, run); else run();
  };

  /* ---------- đăng ký sách và trang ---------- */
  LX.book = (o) => { o.units = o.units || []; LX.books.push(o); };
  LX.page = (book, o) => {
    o.book = book; o.id = o.id ? book + '-' + o.id : book;
    let n = 0;
    (o.blocks || []).forEach((b) => { if (b.k === 'h') b.id = o.id + '-h' + (++n); });
    LX.pages.push(o); LX.byId.set(o.id, o);
  };
  LX.renderBlocks = (page) => (page.blocks || []).map((b, i) => R[b.k](b, page, i)).join('');
})();
