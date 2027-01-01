/*
 * widgets.js — các công cụ học tương tác đặt trong bài.
 * Mỗi hàm LX.W.<tên>(el, tuỳ chọn) tự vẽ vào phần tử el.
 */
(function () {
  const LX = window.LX, W = LX.W, md = LX.md, ic = LX.ic, esc = LX.esc;
  const head = (title, sub) => `<p class="wt">${title}</p>${sub ? `<p class="ws">${sub}</p>` : ''}`;
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- Máy tách từ (trang chủ của sách) ---------- */
  W.split = (el, o) => {
    let at = o.start || 0;
    el.innerHTML = `<div class="sp-word"></div><p class="sp-count" aria-live="polite"></p><div class="sp-steps" role="group" aria-label="Chọn từ để tách">${o.steps.map((s, i) => `<button type="button" class="bt" data-i="${i}"><b>${s.n}</b><span lang="en">${s.w}</span></button>`).join('')}</div>`;
    const draw = () => {
      const s = o.steps[at];
      el.querySelector('.sp-word').innerHTML = LX.parseTiles(s.t).map((t, i) => `<span class="tc" style="--i:${i}">${LX.tile(t)}<small>${t.g || '&nbsp;'}</small></span>`).join('');
      el.querySelector('.sp-count').innerHTML = `<b>${s.n} hình vị</b>: ${s.vi} ${LX.say(s.w)}`;
      el.querySelectorAll('[data-i]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.i === at));
    };
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) { at = +b.dataset.i; draw(); } });
    draw();
  };

  /* ---------- Máy chọn tha hình vị theo âm cuối ---------- */
  const SOUNDS = {
    S: {
      name: 'Đuôi –s', what: 'số nhiều {S1}, sở hữu {S2}, ngôi thứ ba số ít {S3}',
      groups: [['/–s/', 'p t k f θ', 'âm vô thanh, không xuýt'], ['/–ɪz/', 's z ʃ ʒ tʃ dʒ', 'âm xuýt'], ['/–z/', 'b d ɡ v ð m n ŋ l nguyên_âm', 'âm hữu thanh, không xuýt']],
      ex: { p: 'cup|cups|kʌps', t: 'cat|cats|kæts', k: 'book|books|bʊks', f: 'cliff|cliffs|klɪfs', θ: 'month|months|mʌnθs', s: 'class|classes|ˈklɑːsɪz', z: 'rose|roses|ˈrəʊzɪz', ʃ: 'dish|dishes|ˈdɪʃɪz', ʒ: 'garage|garages|ˈɡærɑːʒɪz', tʃ: 'church|churches|ˈtʃɜːtʃɪz', dʒ: 'page|pages|ˈpeɪdʒɪz', b: 'club|clubs|klʌbz', d: 'bed|beds|bedz', ɡ: 'dog|dogs|dɒɡz', v: 'glove|gloves|ɡlʌvz', ð: 'breathe|breathes|briːðz', m: 'arm|arms|ɑːmz', n: 'pen|pens|penz', ŋ: 'song|songs|sɒŋz', l: 'ball|balls|bɔːlz', nguyên_âm: 'chair|chairs|tʃeəz' },
    },
    D: {
      name: 'Đuôi –ed', what: 'quá khứ đơn {D1}, quá khứ phân từ {D2}',
      groups: [['/–t/', 'p k f θ s ʃ tʃ', 'âm vô thanh, trừ /t/'], ['/–ɪd/', 't d', 'âm /t/ hoặc /d/'], ['/–d/', 'b ɡ v ð z ʒ dʒ m n ŋ l nguyên_âm', 'âm hữu thanh, trừ /d/']],
      ex: { p: 'stop|stopped|stɒpt', k: 'ask|asked|ɑːskt', f: 'laugh|laughed|lɑːft', θ: 'unearth|unearthed|ʌnˈɜːθt', s: 'fix|fixed|fɪkst', ʃ: 'wash|washed|wɒʃt', tʃ: 'switch|switched|swɪtʃt', t: 'want|wanted|ˈwɒntɪd', d: 'need|needed|ˈniːdɪd', b: 'rub|rubbed|rʌbd', ɡ: 'beg|begged|beɡd', v: 'live|lived|lɪvd', ð: 'breathe|breathed|briːðd', z: 'close|closed|kləʊzd', ʒ: 'camouflage|camouflaged|ˈkæməflɑːʒd', dʒ: 'change|changed|tʃeɪndʒd', m: 'claim|claimed|kleɪmd', n: 'burn|burned|bɜːnd', ŋ: 'bang|banged|bæŋd', l: 'pull|pulled|pʊld', nguyên_âm: 'show|showed|ʃəʊd' },
    },
  };
  W.allo = (el, o) => {
    let set = o.start || 'S', key = 'k';
    const draw = () => {
      const S = SOUNDS[set], g = S.groups.find((x) => x[1].split(' ').includes(key)), [w, form, ipa] = S.ex[key].split('|');
      el.innerHTML = head('Bấm vào âm cuối của từ, xem đuôi đọc là gì', `${S.name}: ${md(S.what)}`) +
        `<div class="row" style="margin:.8rem 0">${Object.keys(SOUNDS).map((k) => `<button type="button" class="bt" data-set="${k}" aria-pressed="${k === set}">${SOUNDS[k].name}</button>`).join('')}</div>
        <div class="al">${S.groups.map((x) => `<div class="alg ${x === g ? 'on' : ''}"><p><span class="ipa alo">${x[0]}</span><span>sau ${x[2]}</span></p><div class="row">${x[1].split(' ').map((k) => `<button type="button" class="alk" data-key="${k}" aria-pressed="${k === key}">${k === 'nguyên_âm' ? 'nguyên âm' : '/' + k + '/'}</button>`).join('')}</div></div>`).join('')}</div>
        <p class="alr" aria-live="polite"><span lang="en">${w} → <b>${form}</b></span> <span class="ipa">/${ipa}/</span> ${LX.say(form)} <span>Âm cuối ${key === 'nguyên_âm' ? 'là nguyên âm' : `là <span class="ipa">/${key}/</span>`}, thuộc nhóm ${g[2]}, nên đuôi đọc <b class="ipa">${g[0]}</b>.</span></p>`;
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || b.classList.contains('say')) return;
      if (b.dataset.set) { set = b.dataset.set; if (!SOUNDS[set].ex[key]) key = 'k'; } else if (b.dataset.key) key = b.dataset.key; else return;
      const sel = b.dataset.set ? `[data-set="${set}"]` : `[data-key="${key}"]`;
      draw(); el.querySelector(sel).focus();
    });
    draw();
  };

  /* ---------- Xếp hình vị đúng thứ tự ---------- */
  W.order = (el, o) => {
    let at = 0, tray, out;
    const kinds = { p: 0, b: 1, bb: 1, d: 2, i: 3 };
    const start = () => { const all = LX.parseTiles(o.words[at].t).map((t, i) => ({ ...t, i })); do { tray = shuffle(all); } while (tray.every((t, i) => t.i === i)); out = []; draw(); };
    const draw = () => {
      const w = o.words[at], full = out.length === LX.parseTiles(w.t).length, ok = full && out.every((t, i) => t.i === i);
      let msg = '&nbsp;', cls = '';
      if (ok) { msg = `${ic('circle-check')} Đúng: <b lang="en">${w.w}</b>. ${md(w.vi)}`; cls = 'good'; }
      else if (full) {
        const bad = out.findIndex((t, i) => i && kinds[t.k] < kinds[out[i - 1].k]);
        msg = `${ic('circle-x')} Chưa phải từ tiếng Anh. ${bad > 0 ? `Mảnh <b lang="en">${out[bad].t}</b> (${LX.KIND[out[bad].k][0]}) phải đứng trước <b lang="en">${out[bad - 1].t}</b> (${LX.KIND[out[bad - 1].k][0]}).` : 'Các hậu tố phái sinh đang sai thứ tự: hậu tố sau phải gắn được vào từ loại do hậu tố trước tạo ra.'} Bấm vào mảnh để gỡ ra.`; cls = 'bad';
      }
      el.innerHTML = head('Xếp các mảnh thành một từ tiếng Anh', 'Bấm mảnh ở khay dưới để đặt lên dòng, bấm lần nữa để gỡ.') +
        `<div class="odl" aria-label="Dòng xếp từ">${out.map((t, i) => `<button type="button" data-out="${i}" aria-label="Gỡ ${t.t}">${LX.tile(t)}</button>`).join('') || '<span class="ws">Đặt mảnh đầu tiên vào đây</span>'}</div>
        <div class="odt" aria-label="Khay mảnh ghép">${tray.map((t, i) => `<button type="button" data-in="${i}" aria-label="Đặt ${t.t}">${LX.tile(t)}</button>`).join('')}</div>
        <p class="wmsg ${cls}" aria-live="polite">${msg}</p>
        <div class="row"><button type="button" class="bt" data-go="again">${ic('rotate-ccw')}Xáo lại</button><button type="button" class="bt ${ok ? 'pri' : ''}" data-go="next">Từ khác (${at + 1}/${o.words.length})${ic('arrow-right')}</button></div>`;
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.in) { out.push(tray.splice(+b.dataset.in, 1)[0]); draw(); (el.querySelector('[data-in]') || el.querySelector('[data-go="next"]')).focus(); }
      else if (b.dataset.out) { tray.push(out.splice(+b.dataset.out, 1)[0]); draw(); el.querySelector('[data-in]').focus(); }
      else if (b.dataset.go) { if (b.dataset.go === 'next') at = (at + 1) % o.words.length; const g = b.dataset.go; start(); el.querySelector(`[data-go="${g}"]`).focus(); }
    });
    start();
  };

  /* ---------- Từ di chuyển được, hình vị thì không ---------- */
  W.mob = (el, o) => {
    let mode = 'w', pos = o.start || 0;
    const draw = () => {
      let body;
      if (mode === 'w') {
        const ws = o.words, line = []; ws.forEach((w, i) => { line.push(gap(i)); line.push(`<span class="mbw">${w}</span>`); }); line.push(gap(ws.length));
        const good = o.ok.includes(pos);
        body = `<p class="ws">Bấm vào một chỗ trống để đặt <b lang="en">${o.move}</b>.</p><div class="mbl" lang="en">${line.join('')}</div>
          <p class="wmsg ${good ? 'good' : 'bad'}" aria-live="polite">${ic(good ? 'circle-check' : 'circle-x')} ${good ? 'Câu chấp nhận được.' : 'Vị trí này nghe không tự nhiên hoặc sai.'} ${md(o.why[pos] || '')}</p>`;
      } else {
        body = `<p class="ws">Thử xáo các mảnh bên trong từ:</p><div class="mbs">${o.inside.map((x) => `<div><span lang="en">${x[0]}</span>${ic('arrow-right')}<span lang="en"><span class="star">*</span>${x[1]}</span></div>`).join('')}</div>
          <p class="wmsg bad">${ic('circle-x')} Không có từ nào như vậy. Trật tự hình vị trong từ là cố định.</p>`;
      }
      el.innerHTML = head(o.title, o.sub) + `<div class="row" style="margin:.8rem 0"><button type="button" class="bt" data-m="w" aria-pressed="${mode === 'w'}">Di chuyển cả từ</button><button type="button" class="bt" data-m="i" aria-pressed="${mode === 'i'}">Di chuyển mảnh trong từ</button></div>${body}`;
    };
    const gap = (i) => i === pos ? `<span class="mbw mv">${o.move}</span>` : `<button type="button" class="mbg" data-p="${i}" aria-label="Đặt ${o.move} ở vị trí ${i + 1}"></button>`;
    el.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.m) mode = b.dataset.m; else if (b.dataset.p) pos = +b.dataset.p; else return; draw(); });
    draw();
  };

  /* ---------- Máy tạo từ: gắn phụ tố từng bước, theo dõi từ loại ---------- */
  const CLS = { n: 'danh từ', v: 'động từ', adj: 'tính từ', adv: 'trạng từ' };
  W.mach = (el, o) => {
    let path = [o.start[0]];
    const draw = () => {
      const cur = path[path.length - 1], [c, , , nx = []] = o.words[cur], prev = path.length > 1 ? o.words[path[path.length - 2]][0] : null;
      const msg = !prev ? 'Căn tố. Bấm một phụ tố bên dưới để gắn vào.'
        : prev === c ? `<b>${CLS[prev]} → ${CLS[c]}</b>: phụ tố giữ nguyên từ loại.` : `<b>${CLS[prev]} → ${CLS[c]}</b>: phụ tố làm đổi từ loại.`;
      el.innerHTML = head(o.title, 'Chọn một căn tố, rồi gắn dần từng phụ tố.') +
        `<div class="row" role="group" aria-label="Chọn căn tố" style="margin:.8rem 0">${o.start.map((x) => `<button type="button" class="bt" data-b="${x}" aria-pressed="${path[0] === x}" lang="en">${x}</button>`).join('')}</div>
        <ol class="mcp">${path.map((x, i) => { const y = o.words[x]; return `<li>${i ? ic('arrow-right') : ''}<button type="button" data-at="${i}" aria-label="Quay về ${x}"><span class="mcw" lang="en">${LX.tiles(y[2])}</span><span class="mcc c-${y[0]}">${CLS[y[0]]}</span><span class="mcv">${y[1]}</span></button></li>`; }).join('')}</ol>
        <p class="wmsg" aria-live="polite">${msg}</p>
        <div class="mca">${nx.map((x) => { const [a, r] = x.split(' '); return `<button type="button" data-n="${r}" aria-label="Gắn ${a}">${LX.tile({ t: a.replace(/^-|-$/g, '–'), k: /-$/.test(a) ? 'p' : 'd' })}</button>`; }).join('') || `<span class="ws">Hết nhánh trong sách. Bấm vào một từ ở trên để quay lại và rẽ hướng khác.</span>`}</div>`;
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.b) path = [b.dataset.b]; else if (b.dataset.n) path.push(b.dataset.n); else if (b.dataset.at) path = path.slice(0, +b.dataset.at + 1); else return;
      const sel = b.dataset.b ? `[data-b="${path[0]}"]` : '.mca button, .mcp li:last-child button';
      draw(); el.querySelector(sel).focus();
    });
    draw();
  };
  W.mach.text = (o) => Object.entries(o.words).map(([k, v]) => k + ' ' + v[1]).join(' ');

  /* ---------- Bảng biến tố: chọn từ, xem mọi dạng ---------- */
  W.para = (el, o) => {
    let g = 0, k = 0;
    const draw = () => {
      const G = o.groups[g], r = G.words[k], n = G.cols.length;
      el.innerHTML = head('Chọn một từ, xem đủ các dạng', 'Mỗi ô là một ô trong hệ hình biến tố.') +
        `<div class="row" role="group" aria-label="Từ loại" style="margin:.8rem 0">${o.groups.map((x, i) => `<button type="button" class="bt" data-g="${i}" aria-pressed="${i === g}">${x.name}</button>`).join('')}</div>
        <div class="row" role="group" aria-label="Từ">${G.words.map((x, i) => `<button type="button" class="bt" data-k="${i}" aria-pressed="${i === k}" lang="en">${x[0].split('/')[0]}</button>`).join('')}</div>
        <dl class="pr">${G.cols.map((c, i) => { const [w, ipa] = r[i].split('/'); return `<div><dt>${md(c)}</dt><dd><b lang="en">${w}</b>${LX.say(w.replace(/’/g, "'"))}<span class="ipa">/${ipa}/</span></dd></div>`; }).join('')}</dl>
        <p class="wmsg" aria-live="polite">${md(r[n])}</p>`;
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || b.classList.contains('say')) return;
      const isG = !!b.dataset.g; if (isG) { g = +b.dataset.g; k = 0; } else k = +b.dataset.k;
      draw(); el.querySelector(isG ? `[data-g="${g}"]` : `[data-k="${k}"]`).focus();
    });
    draw();
  };
  W.para.text = (o) => o.groups.map((G) => G.words.map((r) => r.map((x) => x.split('/')[0]).join(' ')).join(' ')).join(' ').replace(/[*]/g, '');

  /* ---------- Bảng tra phụ tố có lọc ---------- */
  W.affix = (el, o) => {
    const data = LX.store[o.data]; let g = 'all', q = '';
    const groups = o.groups;
    const row = (x) => `<tr><th scope="row"><span class="afa">${x.a.split(' ').map((a) => LX.tile({ t: a, k: o.kind })).join(' ')}</span></th><td class="en" lang="en">${md(x.m)}</td><td class="vi">${md(x.v)}</td><td data-h="Ví dụ">${md(x.e)}</td></tr>`;
    const rows = () => {
      const f = LX.fold(q.trim()).replace(/-/g, '–');
      const hit = data.filter((x) => (g === 'all' || x.g === g) && (!f || LX.fold([x.a, x.m, x.v, x.e].join(' ')).includes(f)));
      return `<p class="afn" aria-live="polite">${hit.length} ${o.unit}</p><div class="scroll"><table class="aft stk"><thead><tr>${o.head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${(g === 'all' ? groups : groups.filter((k) => k[0] === g)).map((k) => { const a = hit.filter((x) => x.g === k[0]); return a.length ? `<tr class="afg"><th colspan="4" scope="colgroup">${k[1]}</th></tr>` + a.map(row).join('') : ''; }).join('') || '<tr><td colspan="4">Không có phụ tố nào khớp.</td></tr>'}</tbody></table></div>`;
    };
    el.className = 'afx';
    el.innerHTML = `<div class="row"><label class="afq">${ic('search')}<input type="search" placeholder="${o.ph}" aria-label="Lọc phụ tố"></label>${[['all', 'Tất cả'], ...groups].map((x) => `<button type="button" class="bt" data-g="${x[0]}" aria-pressed="${x[0] === 'all'}">${x[1]}</button>`).join('')}</div><div class="afr">${rows()}</div>`;
    const upd = () => { el.querySelector('.afr').innerHTML = rows(); };
    el.querySelector('input').addEventListener('input', (e) => { q = e.target.value; upd(); });
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-g]'); if (!b) return; g = b.dataset.g; el.querySelectorAll('[data-g]').forEach((x) => x.setAttribute('aria-pressed', x === b)); upd(); });
  };
  W.affix.text = (o) => LX.store[o.data].map((x) => [x.a, x.m, x.v, x.e].join(' ')).join(' ').replace(/[*]/g, '');

  /* ---------- Bảng thuật ngữ có lọc ---------- */
  const terms = (o) => LX.store.terms[(o && o.book) || 'morph'];
  W.gloss = (el, o) => {
    const data = terms(o); let q = '';
    const rows = () => {
      const f = LX.fold(q.trim()), hit = data.filter((x) => !f || LX.fold(LX.plain(x.slice(0, 5).join(' '))).includes(f));
      return `<p class="afn" aria-live="polite">${hit.length} thuật ngữ</p><div class="scroll"><table class="glt stk"><thead><tr><th>Term</th><th>Thuật ngữ tiếng Việt</th><th>Giải thích ngắn</th><th>Ví dụ</th><th>Học ở</th></tr></thead><tbody>${hit.map((x) => `<tr><th scope="row" lang="en">${x[0]}</th><td><b>${x[1]}</b></td><td>${md(x[2])}</td><td data-h="Ví dụ">${md(x[3])}</td><td data-h="Học ở"><a href="#${x[4]}">${(LX.byId.get(x[4]).short || LX.byId.get(x[4]).nav).split(', ').map((t) => /\d|[A-D]$/.test(t) ? `<span class="${t.length < 11 ? 'lbw' : 'lbl'}">${t.replace(' ', '\u00a0')}</span>` : t).join(', ')}</a>${o && o.source ? o.source(x) : ''}</td></tr>`).join('') || '<tr><td colspan="5">Không có thuật ngữ nào khớp.</td></tr>'}</tbody></table></div>`;
    };
    el.className = 'afx';
    el.innerHTML = `<div class="row"><label class="afq">${ic('search')}<input type="search" placeholder="Lọc: ${(o && o.ph) || 'allomorph, tha hinh vi'}…" aria-label="Lọc thuật ngữ"></label></div><div class="afr">${rows()}</div>`;
    el.querySelector('input').addEventListener('input', (e) => { q = e.target.value; el.querySelector('.afr').innerHTML = rows(); });
  };
  W.gloss.text = (o) => terms(o).map((x) => x.slice(0, 4).join(' ')).join(' ').replace(/<br>/g, ' ').replace(/[*]/g, '');

  /* ---------- Thẻ ghi nhớ ---------- */
  W.cards = (el, o) => {
    const data = terms(o), key = o && o.book && o.book !== 'morph' ? 'known.' + o.book : 'known';
    const known = LX.load(key, {}); let deck, at, open, only = true, dir = 'en';
    const make = () => { deck = data.map((t, i) => i).filter((i) => !only || !known[data[i][0]]); at = 0; open = false; };
    const draw = () => {
      const all = data.length, k = Object.keys(known).length;
      const t = deck.length ? data[deck[at]] : null;
      el.innerHTML = head(`Thẻ ghi nhớ: đã thuộc ${k}/${all} thuật ngữ`, 'Nhìn mặt trước, tự nhớ nghĩa, rồi lật thẻ. Phím cách: lật; mũi tên trái, phải: chuyển thẻ.') +
        `<div class="row" style="margin:.8rem 0"><button type="button" class="bt" data-c="only" aria-pressed="${only}">Chỉ ôn thẻ chưa thuộc</button><button type="button" class="bt" data-c="dir">${ic('languages')}${dir === 'en' ? 'Mặt trước: tiếng Anh' : 'Mặt trước: tiếng Việt'}</button><button type="button" class="bt" data-c="mix">${ic('shuffle')}Xáo thẻ</button><button type="button" class="bt" data-c="reset">${ic('rotate-ccw')}Học lại từ đầu</button></div>` +
        (t ? `<button type="button" class="fc ${open ? 'open' : ''}" data-c="flip" aria-live="polite"><span class="fcf" ${dir === 'en' ? 'lang="en"' : ''}>${dir === 'en' ? t[0] : t[1]}</span>${open ? `<span class="fcb" ${dir === 'en' ? '' : 'lang="en"'}>${dir === 'en' ? t[1] : t[0]}</span><span class="fcd">${md(t[2])}</span><span class="fcx">${md(t[3])}</span>` : `<span class="fch">Bấm để lật</span>`}</button>
        <div class="row"><button type="button" class="bt" data-c="prev">${ic('arrow-left')}Trước</button><span>${at + 1}/${deck.length}</span><button type="button" class="bt" data-c="next">Sau${ic('arrow-right')}</button>${LX.say(t[0])}<button type="button" class="bt pri" data-c="know">${ic('check')}${known[t[0]] ? 'Bỏ đánh dấu thuộc' : 'Tôi thuộc thẻ này'}</button></div>`
          : `<p class="fc open"><span class="fcf">Bạn đã thuộc hết ${all} thẻ.</span><span class="fcd">Tắt “Chỉ ôn thẻ chưa thuộc” để xem lại, hoặc bấm “Học lại từ đầu”.</span></p>`);
    };
    const act = (c) => {
      if (c === 'flip') open = !open;
      if (c === 'next') { at = (at + 1) % deck.length; open = false; }
      if (c === 'prev') { at = (at - 1 + deck.length) % deck.length; open = false; }
      if (c === 'mix') { deck = shuffle(deck); at = 0; open = false; }
      if (c === 'only') { only = !only; make(); }
      if (c === 'dir') { dir = dir === 'en' ? 'vi' : 'en'; open = false; }
      if (c === 'reset') { Object.keys(known).forEach((k) => delete known[k]); LX.save(key, known); make(); }
      if (c === 'know') { const w = data[deck[at]][0]; if (known[w]) delete known[w]; else known[w] = 1; LX.save(key, known); if (only && known[w]) { deck.splice(at, 1); if (at >= deck.length) at = 0; } else if (deck.length) at = (at + 1) % deck.length; open = false; }
      draw(); const f = el.querySelector(`[data-c="${c}"]`) || el.querySelector('.fc'); if (f && f.focus) f.focus();
    };
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) act(b.dataset.c); });
    el.addEventListener('keydown', (e) => { if (!deck.length) return; if (e.key === 'ArrowRight') { e.preventDefault(); act('next'); } if (e.key === 'ArrowLeft') { e.preventDefault(); act('prev'); } });
    make(); draw();
  };

  /* ---------- Phòng thí nghiệm IC: tự cắt thành tố trực tiếp ---------- */
  const dash = (t) => t.replace(/^-/, '–').replace(/-$/, '–');
  const at = (n, p) => [...p].reduce((x, c) => c === 'L' ? x[2] : x[3], n);
  const inner = (n, p = '') => LX.isLeaf(n) ? [] : [p, ...inner(n[2], p + 'L'), ...inner(n[3], p + 'R')];
  /** Lời giải đầy đủ của một từ: từng nhát cắt, nghĩa hình vị và sơ đồ cây. */
  LX.icDetail = (x) => `<div class="icd"><div><p class="icdt">Các nhát cắt</p><ol class="ics">${inner(x.t).sort((a, b) => a.length - b.length).map((p, i) => { const n = at(x.t, p); return `<li><span lang="en"><b>${dash(n[0])}</b> → ${dash(n[2][0])} <i class="cut" aria-hidden="true"></i> ${dash(n[3][0])}</span>${x.why && x.why[i] ? `<span class="vi">${md(x.why[i])}</span>` : ''}</li>`; }).join('')}</ol><p class="icdt">Nghĩa từng hình vị</p><ul class="icm">${x.m.map((m) => { const [t, k, en, vi] = m.split('|'); return `<li>${LX.tiles(t + ':' + k)}<span><span class="en" lang="en">${md(en)}</span> <span class="vi">${md(vi)}</span></span></li>`; }).join('')}</ul>${x.note ? `<p class="icn2">${md(x.note)}</p>` : ''}</div><div class="scroll" data-tree='${esc(JSON.stringify(x.t))}'></div></div>`;
  /* ---------- Bóc từng lớp của một từ (mỗi nhát cắt mở thêm một tầng của cây) ---------- */
  W.peel = (el, o) => {
    const n = o.steps.length - 1; let k = 0;
    el.innerHTML = head(o.title, o.sub) + `<div class="plt scroll" data-k="0" data-tree='${esc(JSON.stringify(o.t))}'></div><div class="pls" aria-live="polite"></div>
      <div class="row"><button type="button" class="bt" data-go="-1">${ic('arrow-left')}Lắp lại</button><button type="button" class="bt pri" data-go="1">${ic('scissors')}Cắt tiếp</button></div>`;
    const [back, next] = el.querySelectorAll('[data-go]');
    const draw = () => {
      const s = o.steps[k];
      el.querySelector('.plt').dataset.k = k;
      el.querySelector('.pls').innerHTML = `<p><b>${k ? `Nhát cắt ${k}/${n}` : 'Chưa cắt'}</b> ${md(s[0])}</p>${s[1] ? `<p class="ws">Cùng kiểu: ${md(s[1])}</p>` : ''}`;
      back.disabled = !k; next.disabled = k === n; next.classList.toggle('pri', k < n);
    };
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (!b) return; k += +b.dataset.go; draw(); if (b.disabled) (b === back ? next : back).focus({ preventScroll: true }); });
    draw(); LX.drawTrees(el);
  };
  W.peel.text = (o) => o.steps.map((s) => s.join(' ')).join(' ').replace(/[*]/g, '');

  W.ic = (el) => {
    const list = LX.store.ic, done = LX.load('ic', {}); let cur = 0, cuts = new Set(), msg = ['', ''], shown = false;
    const pick = (i) => { cur = i; cuts = new Set(); msg = ['', 'Bấm vào khe giữa hai mảnh để đặt nhát cắt đầu tiên.']; shown = false; };
    const group = (n, p) => {
      if (LX.isLeaf(n)) return LX.tile({ t: dash(n[0]), k: n[1] });
      if (cuts.has(p)) return `<span class="icg cut">${group(n[2], p + 'L')}<span class="icsp" aria-hidden="true"></span>${group(n[3], p + 'R')}</span>`;
      const ls = LX.leaves(n);
      return `<span class="icg">${ls.map((l, i) => (i ? `<button type="button" class="icb" data-p="${p}" data-k="${i}" aria-label="Cắt giữa ${ls[i - 1][0]} và ${l[0]}">${ic('scissors')}</button>` : '') + LX.tile({ t: dash(l[0]), k: l[1] })).join('')}</span>`;
    };
    const draw = () => {
      const x = list[cur], total = inner(x.t).length, fin = cuts.size === total;
      el.innerHTML = head('Phòng cắt từ: tìm thành tố trực tiếp', `Đã cắt xong ${Object.keys(done).length}/${list.length} từ. Chọn một từ, rồi bấm kéo để cắt làm đôi, mỗi lần một nhát.`) +
        `<div class="icl2"><div class="icw" role="group" aria-label="Danh sách từ">${list.map((y, i) => `<button type="button" class="bt" data-w="${i}" aria-pressed="${i === cur}"><small>${y.n}</small><span lang="en">${y.w}</span>${done[y.n] ? ic('check') : ''}</button>`).join('')}</div>
        <div class="icm2"><p class="icword"><span lang="en">${x.w}</span> <span>${x.vi}</span>${LX.say(x.w)}</p><div class="icstage">${group(x.t, '')}</div>
        <p class="wmsg ${msg[0]}" aria-live="polite">${msg[1]}</p>
        <div class="row"><button type="button" class="bt" data-a="hint">${ic('lightbulb')}Gợi ý</button><button type="button" class="bt" data-a="show">${ic('eye')}Xem lời giải</button><button type="button" class="bt" data-a="again">${ic('rotate-ccw')}Cắt lại</button><button type="button" class="bt ${fin ? 'pri' : ''}" data-a="next">Từ tiếp theo${ic('arrow-right')}</button></div></div></div>
        ${fin || shown ? `<div class="icsol">${LX.icDetail(x)}</div>` : ''}`;
      LX.drawTrees(el);
      const w = el.querySelector('.icw [aria-pressed="true"]'), box = w.parentElement; box.scrollTop = w.offsetTop + w.offsetHeight / 2 - box.clientHeight / 2; box.scrollLeft = w.offsetLeft + w.offsetWidth / 2 - box.clientWidth / 2;
    };
    const hintFor = (n) => {
      const ls = LX.leaves(n), last = ls[ls.length - 1];
      if (last[1] === 'i') return 'Từ có đuôi biến tố: cắt đuôi đó trước tiên.';
      const L = n[2], R = n[3], free = (z) => LX.isLeaf(z) ? z[1] === 'b' : !/[–-]$/.test(z[0]) && !/^[–-]/.test(z[0]);
      if (free(L) && !free(R)) return `Tìm phần bên trái đứng được một mình thành từ: <b lang="en">${L[0]}</b>.`;
      if (free(R) && !free(L)) return `Tìm phần bên phải đứng được một mình thành từ: <b lang="en">${R[0]}</b>.`;
      if (free(L) && free(R)) return 'Cả hai vế đều là từ dùng độc lập.';
      return 'Không vế nào đứng được một mình; hãy dựa vào nghĩa và các từ cùng gốc.';
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || b.classList.contains('say')) return;
      const x = list[cur];
      if (b.dataset.w) { pick(+b.dataset.w); draw(); const f = el.querySelector('.icb'); if (f) f.focus({ preventScroll: true }); return; }
      if (b.dataset.k) {
        const p = b.dataset.p, n = at(x.t, p), k = +b.dataset.k;
        if (LX.leaves(n[2]).length === k) {
          cuts.add(p); const left = inner(x.t).length - cuts.size;
          msg = ['good', left ? `${ic('circle-check')} Đúng. Còn ${left} nhát cắt nữa.` : `${ic('circle-check')} Hoàn thành. Xem lại từng bước bên dưới.`];
          if (!left) { done[x.n] = 1; LX.save('ic', done); }
        } else msg = ['bad', `${ic('circle-x')} Chưa đúng. ${hintFor(n)}`];
        draw(); const f = el.querySelector('.icb') || el.querySelector('[data-a="next"]'); f.focus({ preventScroll: true }); return;
      }
      const a = b.dataset.a;
      if (a === 'next') pick((cur + 1) % list.length);
      if (a === 'again') pick(cur);
      if (a === 'show') { inner(x.t).forEach((p) => cuts.add(p)); shown = true; msg = ['', 'Lời giải đầy đủ ở bên dưới.']; }
      if (a === 'hint') { const p = inner(x.t).sort((m, n) => m.length - n.length).find((q) => !cuts.has(q)); msg = ['', p === undefined ? 'Đã cắt xong.' : `${ic('lightbulb')} ${hintFor(at(x.t, p))}`]; }
      draw(); const f = el.querySelector(`[data-a="${a}"]`); if (f) f.focus({ preventScroll: true });
    });
    pick(0); draw();
  };
  W.ic.text = () => LX.store.ic.map((x) => x.w + ' ' + x.vi).join(' ');

  /* ---------- Danh sách lời giải IC (mở từng từ) ---------- */
  W.iclist = (el) => {
    el.className = 'iclist';
    el.innerHTML = LX.store.ic.map((x) => `<details class="voc"><summary><span class="icno">${x.n}</span><span class="vs"><span class="iccut">${LX.icCut(x.t)}</span></span><span class="vc">${x.vi}</span>${ic('chevron-down')}</summary><div class="icbody">${LX.icDetail(x)}</div></details>`).join('');
  };
})();
