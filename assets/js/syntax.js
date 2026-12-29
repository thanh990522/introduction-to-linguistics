/*
 * syntax.js — các khối dành cho Cú pháp học: sơ đồ cây, dải chức năng, nhát cắt trong câu.
 *
 * 1) Sơ đồ cây   B.st({ t, n, en, vi, ok, rows }, …)
 *    t viết bằng ngoặc: (S (NP (PropN Tom)) (VP (Vgrp:intens^ was) (NP:sP/sC^ an auctioneer.)))
 *      NHÃN:ghi_chú   ghi chú hiện trong ngoặc vuông dưới nhãn, dấu _ là khoảng trắng
 *      NHÃN^          tam giác: cụm không phân tích sâu hơn
 *      ~NHÃN          nhánh nét đứt (liên từ đẳng lập)
 *      số cuối nhãn   chỉ số dưới: NP2 → NP₂       { } trong lời văn là ngoặc tròn
 *    n: số thứ tự trong sách   en, vi: chú thích   ok: true/false → nhãn Đúng/Sai
 *    rows: [[số, 'từ|từ|từ', nghĩa], …]  những câu khác dùng chung cây (mỗi | là một lá)
 * 2) Dải chức năng   B.fs([số, 'S Tom | V:intens was | sC an auctioneer', nghĩa], …)
 *      mỗi đoạn: MÃ[:ghi_chú] từ ngữ. Mã xem LX.FN bên dưới.
 *      B.fsx({ key, cap, cls }, …): key = false là bỏ chú giải, key = 'S V dO' là chỉ giải các mã ấy
 * 3) Nhát cắt IC     B.cut({ t:'[she < [smiles < happily]]', n, vi }, …)
 *      <  vế phải bổ nghĩa cho vế trái   >  vế trái bổ nghĩa cho vế phải   |  không có trung tâm   +  đẳng lập
 */
(function () {
  const LX = window.LX, { md, ic, esc, R, B } = LX;

  /* ---------- tên đầy đủ của các nhãn ---------- */
  const L = LX.LAB = {
    S: ['sentence', 'câu'], "S'": ['S-bar (complementizer + sentence)', 'S-bar (từ dẫn + câu)'], Sentence: ['sentence', 'câu'], Subject: ['subject', 'chủ ngữ'], Predicate: ['predicate', 'vị ngữ'],
    NP: ['noun phrase', 'cụm danh từ'], "N'": ['N-bar', 'bậc N’ (trung gian giữa cụm và từ)'], VP: ['verb phrase', 'cụm động từ'], AP: ['adjective phrase', 'cụm tính từ'], AdvP: ['adverb phrase', 'cụm trạng từ'], PP: ['prepositional phrase', 'cụm giới từ'],
    InfP: ['infinitive phrase', 'cụm động từ nguyên mẫu'], PartP: ['participial phrase', 'cụm phân từ'], GerP: ['gerund phrase', 'cụm danh động từ'],
    'Co-NP': ['co-ordinate noun phrase', 'cụm danh từ đẳng lập'], 'Co-AP': ['co-ordinate adjective phrase', 'cụm tính từ đẳng lập'], 'Co-P': ['co-ordination of prepositions', 'các giới từ đẳng lập'], 'Co-PP': ['co-ordinate prepositional phrase', 'cụm giới từ đẳng lập'], 'Co-VP': ['co-ordinate verb phrase', 'cụm động từ đẳng lập'],
    ModNP: ['pre-modifying noun phrase', 'cụm danh từ làm bổ nghĩa trước'], PossNP: ['possessive noun phrase', 'cụm danh từ sở hữu'],
    N: ['noun', 'danh từ'], headN: ['head noun', 'danh từ trung tâm'], ModN: ['pre-modifying noun', 'danh từ bổ nghĩa trước'], ComN: ['compound noun', 'danh từ ghép'], headComN: ['head compound noun', 'danh từ ghép trung tâm'], ModComN: ['pre-modifying compound noun', 'danh từ ghép bổ nghĩa trước'],
    PropN: ['proper noun', 'danh từ riêng'], headPropN: ['head proper noun', 'danh từ riêng trung tâm'], PRO: ['pronoun', 'đại từ'], Pro: ['pronoun', 'đại từ'], headPRO: ['head pronoun', 'đại từ trung tâm'], headGer: ['head gerund', 'danh động từ trung tâm'], 'V-Ger': ['gerund', 'danh động từ'],
    PossCommN: ['possessive common noun', 'danh từ chung ở sở hữu cách'], PossPropN: ['possessive proper noun', 'danh từ riêng ở sở hữu cách'], PossMarker: ['possessive marker', 'dấu sở hữu'], PossA: ['possessive adjective', 'tính từ sở hữu'], 'PossA/PossPropN': ['possessive adjective or possessive proper noun', 'tính từ sở hữu hoặc danh từ riêng sở hữu'],
    DET: ['determiner', 'từ hạn định'], 'PRE-DET': ['pre-determiner', 'tiền hạn định'], 'POST-DET': ['post-determiner', 'hậu hạn định'], ART: ['article', 'mạo từ'], DEM: ['demonstrative', 'từ chỉ định'], 'INTERROG. DET': ['interrogative determiner', 'từ hạn định nghi vấn'], 'EXCLAM. DET': ['exclamatory determiner', 'từ hạn định cảm thán'], 'Q/DEM/ART': ['quantifier, demonstrative or article', 'từ chỉ lượng, từ chỉ định hoặc mạo từ'],
    Q: ['quantifier', 'từ chỉ lượng'], QA: ['quantifying adjective', 'tính từ chỉ lượng'], NUM: ['numeral', 'số từ'], RESTRIC: ['restricter', 'từ giới hạn'],
    A: ['adjective', 'tính từ'], headA: ['head adjective', 'tính từ trung tâm'], headAP: ['head adjective phrase', 'cụm tính từ trung tâm'], ComA: ['compound adjective', 'tính từ ghép'], ComparA: ['comparative adjective', 'tính từ so sánh hơn'], headComparA: ['head comparative adjective', 'tính từ so sánh hơn, trung tâm'], SuperA: ['superlative adjective', 'tính từ so sánh nhất'], 'V-Part': ['verb participle', 'phân từ'],
    Adv: ['adverb', 'trạng từ'], headAdv: ['head adverb', 'trạng từ trung tâm'], DEG: ['degree adverb', 'trạng từ mức độ'],
    Vgrp: ['verb group', 'nhóm động từ'], V: ['verb', 'động từ'], P: ['preposition', 'giới từ'], Prep: ['preposition', 'giới từ'], PREP: ['preposition', 'giới từ'], Prt: ['adverbial particle', 'tiểu từ trạng ngữ'], Conj: ['co-ordinate conjunction', 'liên từ đẳng lập'], Comp: ['complementizer', 'từ dẫn mệnh đề'], COMP: ['COMP slot (complementizer or subordinator)', 'ô COMP, chỗ của từ dẫn mệnh đề'], Art: ['article', 'mạo từ'],
    EmNCl: ['embedded nominal clause', 'mệnh đề danh ngữ lồng'], SubACl: ['subordinate adjective clause', 'mệnh đề tính ngữ phụ thuộc'], EmACl: ['embedded adjective clause', 'mệnh đề tính ngữ lồng'], SubAdvCl: ['subordinate adverbial clause', 'mệnh đề trạng ngữ phụ thuộc'], EmAdvCl: ['embedded adverbial clause', 'mệnh đề trạng ngữ lồng'],
    'AP/NP/PP': ['adjective, noun or prepositional phrase', 'cụm tính từ, cụm danh từ hoặc cụm giới từ'], 'AP/NP': ['adjective or noun phrase', 'cụm tính từ hoặc cụm danh từ'], 'AP/NP/PP/non-finite Cl': ['adjective, noun or prepositional phrase, or non-finite clause', 'cụm tính từ, danh từ, giới từ hoặc mệnh đề không hữu hạn'],
  };
  L['EXCLAMATORY DET'] = L['EXCLAM. DET'];
  /* ghi chú trong ngoặc vuông */
  const A = LX.ANN = {
    intrans: 'nội động từ', intens: 'động từ nối', monotrans: 'ngoại động từ đơn', trans: 'ngoại động từ', transitive: 'ngoại động từ', ditrans: 'ngoại động từ kép', complex: 'ngoại động từ phức', 'monotrans-prep': 'động từ giới từ đơn', 'ditrans-prep': 'động từ giới từ kép', intransVAC: 'nội động từ cụm', monotransVAC: 'ngoại động từ cụm',
    dO: 'tân ngữ trực tiếp', 'direct object': 'tân ngữ trực tiếp', iO: 'tân ngữ gián tiếp', 'sP/sC': 'bổ ngữ của chủ ngữ', sC: 'bổ ngữ của chủ ngữ', 'oP/oC': 'bổ ngữ của tân ngữ', oC: 'bổ ngữ của tân ngữ', predC: 'bổ ngữ của vị từ', 'dO/predC': 'tân ngữ trực tiếp hoặc bổ ngữ của vị từ', prepO: 'tân ngữ giới từ', prepC: 'bổ ngữ của giới từ', nC: 'bổ ngữ của danh từ', aC: 'bổ ngữ của tính từ', 'POST-M': 'bổ nghĩa sau', subject: 'chủ ngữ', predicate: 'vị ngữ',
    ordinal: 'số thứ tự', cardinal: 'số đếm', ComparA: 'tính từ so sánh hơn', ComparAdv: 'trạng từ so sánh hơn', 'anticipatory subject': 'chủ ngữ giả, đứng thế chỗ', 'real subject': 'chủ ngữ thật', 'anticipatory dO': 'tân ngữ giả, đứng thế chỗ',
    'finite clause': 'mệnh đề hữu hạn', 'embedded finite clause': 'mệnh đề hữu hạn lồng', 'finite that-clause': 'mệnh đề hữu hạn có that', 'non-finite clause': 'mệnh đề không hữu hạn', 'non-finite -ing clause': 'mệnh đề –ing không hữu hạn', 'non-finite subordinate clause': 'mệnh đề phụ không hữu hạn',
    '(non-)finite clause': 'mệnh đề hữu hạn hoặc không hữu hạn', 'finite wh-clause': 'mệnh đề hữu hạn có từ wh-', 'non-finite wh-clause': 'mệnh đề không hữu hạn có từ wh-', 'non-finite –ing clause': 'mệnh đề –ing không hữu hạn', 'non-finite –ing or –ed clause': 'mệnh đề –ing hoặc –ed không hữu hạn', 'non-finite bare infinitive clause': 'mệnh đề nguyên mẫu không to', 'non-finite to-infinitive clause': 'mệnh đề nguyên mẫu có to',
  };
  const PLACE = { Time: 'thời gian', 'Point of Time': 'thời điểm', Duration: 'thời lượng', Frequency: 'tần suất', Place: 'nơi chốn', Location: 'địa điểm', Direction: 'hướng', Terminus: 'điểm đến', Source: 'điểm xuất phát', Path: 'đường đi', Distance: 'khoảng cách', Extent: 'phạm vi', 'Extent in Time or Space': 'phạm vi thời gian hoặc không gian', Manner: 'cách thức', Purpose: 'mục đích', Agent: 'tác nhân', 'Terminus ⇒ Purpose': 'điểm đến, suy ra mục đích', Means: 'phương tiện', Cause: 'nguyên nhân', Reason: 'lý do', Instrument: 'công cụ', Behalf: 'người được làm thay', Guise: 'tư cách', Comparison: 'so sánh', Accompaniment: 'người, vật đi cùng', Contingency: 'điều kiện hoàn cảnh', Result: 'kết quả', Concession: 'nhượng bộ', Condition: 'điều kiện', Degree: 'mức độ', Addition: 'bổ sung', Restriction: 'giới hạn', 'Extent in Time': 'khoảng thời gian', 'Extent in Space': 'khoảng cách, tầm rộng', 'Degree of Certainty': 'mức độ chắc chắn', Topic: 'chủ đề' };
  const annVi = (a) => a.includes('; ') ? a.split('; ').map(annVi).join('; ') : A[a] || (() => {
    const m = a.match(/^(opA|obA|optional Adjunct)(?: of (.+))?$/); if (!m) return '';
    return `trạng ngữ ${m[1] === 'obA' ? 'bắt buộc' : 'tuỳ ý'}${m[2] ? ' chỉ ' + (PLACE[m[2]] || m[2]) : ''}`;
  })();
  const CAT = (l) => /^(NP|N'|ModNP|PossNP|Co-NP)$/.test(l) ? 'n' : /^(VP|Co-VP|InfP|PartP|GerP)$/.test(l) ? 'v' : /^(AP|Co-AP|headAP|AP\/NP.*)$/.test(l) ? 'a' : /^AdvP$/.test(l) ? 'd' : /^(PP|Co-PP|Co-P)$/.test(l) ? 'p' : /^(S|S'|Sentence|\w*Cl)$/.test(l) ? 's' : '';

  /* ---------- đọc cây viết bằng ngoặc ---------- */
  const parse = LX.synParse = (src) => {
    let i = 0;
    const ws = () => { while (/\s/.test(src[i] || '')) i++; };
    const node = () => {
      if (src[i] !== '(') throw new Error('Cây sai ngoặc: ' + src.slice(Math.max(0, i - 20), i + 20) + ' trong ' + src);
      i++;
      const n = { kids: [] }; let lab = '', text = '';
      while (i < src.length && !/[\s()]/.test(src[i])) lab += src[i++];
      if (lab[0] === '~') { n.dash = true; lab = lab.slice(1); }
      if (lab.endsWith('^')) { n.tri = true; lab = lab.slice(0, -1); }
      const k = lab.indexOf(':'); if (k > 0) { n.ann = tidy(lab.slice(k + 1).replace(/_/g, ' ')); lab = lab.slice(0, k); }
      const m = lab.match(/^(.*?)(\d*)$/); n.lab = m[1].replace(/_/g, ' '); n.sub = m[2];
      while (i < src.length && src[i] !== ')') { if (src[i] === '(') n.kids.push(node()); else text += src[i++]; }
      if (src[i] !== ')') throw new Error('Cây thiếu ngoặc đóng: ' + src);
      i++;
      text = text.trim(); if (text) n.text = tidy(text);
      if (n.text && n.kids.length) throw new Error('Nút vừa có từ vừa có nhánh: ' + n.lab + ' trong ' + src);
      return n;
    };
    ws(); const n = node(); ws();
    if (i < src.length) throw new Error('Thừa chữ sau cây: ' + src.slice(i));
    return n;
  };
  const tidy = (t) => t.replace(/\s+/g, ' ').replace(/'/g, '’').replace(/\{/g, '(').replace(/\}/g, ')');
  const leaves = LX.synLeaves = (n) => n.kids.length ? n.kids.flatMap(leaves) : [n];
  const sentence = (ws) => ws.map((w) => (w || '').replace(/^\((φ|\[E\])$/, '(')).filter((w) => w && !/^(φ|\[E\])$/.test(w)).join(' ').replace(/\( /g, '(').replace(/ (’(?:s|ll|ve|d|re|m)\b)/g, '$1').replace(/ ([,.;!?])/g, '$1');
  const bracket = (n) => `[${n.lab}${n.sub || ''} ${n.kids.length ? n.kids.map(bracket).join(' ') : n.text || ''}]`;

  /* ---------- vẽ ---------- */
  let ctx;
  const F = { lab: "600 14px 'Be Vietnam Pro', sans-serif", sub: "600 10px 'Be Vietnam Pro', sans-serif", ann: "400 12px 'Be Vietnam Pro', sans-serif", w: "400 20px 'LX Serif', Georgia, serif", wb: "700 20px 'LX Serif', Georgia, serif" };
  const width = (t, f) => { ctx = ctx || document.createElement('canvas').getContext('2d'); ctx.font = F[f]; return ctx.measureText(t).width; };
  const bold = (l) => /^(head|Vgrp$|V$)/.test(l);
  const wrap2 = (t) => {   // ghi chú dài thì ngắt thành hai dòng ở khoảng trắng gần giữa
    t = '[' + t + ']'; if (t.length < 15 || !t.includes(' ')) return [t];
    let best = -1; for (let i = 0; i < t.length; i++) if (t[i] === ' ' && (best < 0 || Math.abs(i - t.length / 2) < Math.abs(best - t.length / 2))) best = i;
    return [t.slice(0, best), t.slice(best + 1)];
  };
  const draw = LX.synDraw = (root, words) => {
    let id = 0, depth = 0, lf = 0;
    const annAt = [];
    const prep = (n, d, up) => {
      const o = { n, d, id: id++, up, cat: CAT(n.lab), ann: n.ann ? wrap2(n.ann) : [] };
      depth = Math.max(depth, d); annAt[d] = Math.max(annAt[d] || 0, o.ann.length);
      o.lw = width(n.lab, 'lab') + (n.sub ? width(n.sub, 'sub') + 1 : 0) + (o.cat ? 16 : 0);
      const aw = Math.max(0, ...o.ann.map((x) => width(x, 'ann')));
      o.kids = n.kids.map((k) => prep(k, d + 1, o));
      if (!o.kids.length) {
        o.i = lf; o.text = words ? words[lf] : n.text || ''; lf++;
        o.b = bold(n.lab); o.ww = width(o.text, o.b ? 'wb' : 'w');
        const half = Math.max(o.lw, aw, o.ww + (n.tri ? 14 : 0)) / 2 + 7;
        o.w = half * 2; o.c = half; o.from = o.to = o.i;
      } else {
        let x = 0; o.kids.forEach((k) => { k.x = x; x += k.w; });
        const a = o.kids[0], z = o.kids[o.kids.length - 1], half = Math.max(o.lw, aw) / 2 + 7;
        o.c = (a.x + a.c + z.x + z.c) / 2; o.w = x;
        if (o.c < half) { const m = half - o.c; o.kids.forEach((k) => { k.x += m; }); o.c += m; o.w += m; }
        if (o.w - o.c < half) o.w = o.c + half;
        o.from = a.from; o.to = z.to;
      }
      return o;
    };
    const top = prep(root, 0, null);
    const y = [4]; for (let d = 0; d <= depth; d++) y[d + 1] = y[d] + 24 + (annAt[d] || 0) * 15 + 22;
    const base = y[depth + 1] + 2, H = base + 28, all = [];
    const place = (o, x) => { o.px = x + o.c; o.kids.forEach((k) => place(k, x + k.x)); all.push(o); };
    place(top, 0);
    all.sort((a, b) => a.id - b.id);
    const lfs = all.filter((o) => !o.kids.length);
    const foot = (o) => o.n.lab ? y[o.d] + 24 + o.ann.length * 15 : y[o.d] - 3;   // nhánh không nhãn: nối thẳng xuống từ
    let e = '', g = '';
    all.forEach((o) => {
      if (o.up) e += `<path class="se${o.n.dash ? ' dash' : ''}" data-e="${o.id}" data-d="${o.d}" d="M${o.up.px.toFixed(1)} ${foot(o.up) + 2}L${o.px.toFixed(1)} ${y[o.d] - 1}"/>`;
      if (!o.kids.length) e += o.n.tri
        ? `<path class="se tri" data-e="${o.id}" data-d="${o.d}" d="M${o.px.toFixed(1)} ${foot(o) + 2}L${(o.px - o.ww / 2 - 4).toFixed(1)} ${base - 1}H${(o.px + o.ww / 2 + 4).toFixed(1)}Z"/>`
        : o.text ? `<path class="se${o.n.dash ? ' dash' : ''}" data-e="${o.id}" data-d="${o.d}" d="M${o.px.toFixed(1)} ${foot(o) + 2}V${base - 1}"/>` : '';
      else {   // tam giác tạm, chỉ hiện khi vẽ từng bước
        const a = lfs[o.from], z = lfs[o.to];
        e += `<path class="se tri tmp" data-f="${o.d}" d="M${o.px.toFixed(1)} ${foot(o) + 2}L${(a.px - a.ww / 2 - 4).toFixed(1)} ${base - 1}H${(z.px + z.ww / 2 + 4).toFixed(1)}Z"/>`;
      }
      const lab = `${esc(o.n.lab)}${o.n.sub ? `<tspan class="ssub" dy="4">${o.n.sub}</tspan>` : ''}`;
      if (o.n.lab) g += `<g class="sn${o.cat ? ' c' + o.cat : ''}" data-i="${o.id}" data-d="${o.d}">${o.cat ? `<rect class="sp" x="${(o.px - o.lw / 2).toFixed(1)}" y="${y[o.d]}" width="${o.lw.toFixed(1)}" height="24" rx="6"/>` : ''}<text class="sl" x="${o.px.toFixed(1)}" y="${y[o.d] + 17}">${lab}</text>${o.ann.map((t, k) => `<text class="sa" x="${o.px.toFixed(1)}" y="${y[o.d] + 24 + 12 + k * 15}">${esc(t)}</text>`).join('')}<rect class="sh" x="${(o.px - Math.max(o.lw, 40) / 2).toFixed(1)}" y="${y[o.d] - 9}" width="${Math.max(o.lw, 40).toFixed(1)}" height="${42 + o.ann.length * 13}"/></g>`;
    });
    const w = lfs.map((o) => `<text class="sw2${o.b ? ' b' : ''}${/^(φ|\[E\])$/.test(o.text) ? ' nil' : ''}" data-w="${o.i}" x="${o.px.toFixed(1)}" y="${base + 19}">${esc(o.text)}</text>`).join('');
    const W = Math.ceil(top.w);
    return { svg: `<svg class="synt" viewBox="0 0 ${W} ${H}" style="width:${(W / 16).toFixed(2)}rem;min-width:${(W / 16 * .74).toFixed(2)}rem" role="img" aria-label="Sơ đồ cây: ${esc(bracket(root))}"><g>${e}</g><g>${w}</g><g>${g}</g></svg>`, all, depth, lfs, w: W };
  };

  /* ---------- khối sơ đồ cây ---------- */
  const labHTML = (n) => `<span class="sk ${CAT(n.lab) ? 'c' + CAT(n.lab) : ''}">${esc(n.lab)}${n.sub ? `<sub>${n.sub}</sub>` : ''}</span>`;
  const nameVi = (n) => (L[n.lab] || ['', ''])[1];
  const synTree = LX.synTree = (x) => {
    const root = parse(x.t), base = leaves(root).map((n) => n.text || '');
    const rows = x.rows ? [[x.n || '', base.join('|'), x.vi || ''], ...x.rows] : null;
    if (rows) rows.forEach((r) => { if (r[1].split('|').length !== base.length) throw new Error('Hàng lệch số lá: ' + r[1] + ' / ' + base.join('|')); });
    const say = sentence(base), first = rows ? rows[0] : null;
    const data = { t: x.t, rows: rows ? rows.map((r) => [r[0], tidy(r[1]).split('|'), r[2] ? md(r[2]) : '']) : null };
    return `<div class="stw${x.ok === false ? ' bad' : x.ok ? ' good' : ''}" data-st='${esc(JSON.stringify(data)).replace(/'/g, '&#39;')}'>
      ${x.n || x.en || x.vi || x.ok !== undefined ? `<div class="stc">${x.ok !== undefined ? `<span class="icxt ${x.ok ? 'good' : 'bad'}">${ic(x.ok ? 'check' : 'x')}${x.ok ? 'Đúng' : 'Sai'}</span>` : ''}${x.n ? `<b class="stn">${x.n}</b>` : ''}<span class="stt">${x.en ? `<span class="en" lang="en">${md(x.en)}</span>` : ''}${x.vi || first ? `<span class="vi">${md(x.vi || '')}</span>` : ''}</span></div>` : ''}
      ${rows ? `<div class="str" role="group" aria-label="Các câu có chung sơ đồ này">${rows.map((r, i) => `<button type="button" class="bt" data-r="${i}" aria-pressed="${!i}">${r[0] ? `<b>${r[0]}</b>` : ''}<span lang="en">${esc(sentence(tidy(r[1]).split('|')))}</span></button>`).join('')}</div>` : ''}
      <div class="scroll stv"></div><p class="sr">${esc(say)}</p>
      <div class="stb"><button type="button" class="bt" data-g="on">${ic('play')}Vẽ từng bước</button><p class="sti" aria-live="polite"></p></div></div>`;
  };
  R.st = (b) => `<figure class="sts${b.cls ? ' ' + b.cls : ''}">${b.cap ? `<figcaption>${md(b.cap)}</figcaption>` : ''}${b.items.map(synTree).join('')}</figure>`;
  B.st = (...items) => ({ k: 'st', items });
  B.stx = (o, ...items) => ({ k: 'st', items, ...o });

  const boot = (el) => {
    const data = JSON.parse(el.dataset.st); el.removeAttribute('data-st');
    const root = parse(data.t), view = el.querySelector('.stv'), info = el.querySelector('.sti'), bar = el.querySelector('.stb');
    let cur = 0, d, k = -1, sel = null;
    const lead = document.querySelector('main .stw') === el ? 'Chạm vào một nhãn trên cây để xem tên và phạm vi của nó. ' : '';
    const wide = () => view.scrollWidth > view.clientWidth + 8, hint = (w) => lead + (w ? 'Kéo ngang để xem hết cây.' : '');
    const svg = () => view.firstElementChild;
    const paint = () => { d = draw(root, data.rows ? data.rows[cur][1] : null); view.innerHTML = d.svg; el.style.setProperty('--w', (d.w / 16 + 2.4).toFixed(1) + 'rem'); if (k >= 0) step(); };
    const text = (o) => sentence(d.lfs.slice(o.from, o.to + 1).map((z) => z.text));
    const about = (o) => {
      const n = o.n, nm = L[n.lab] || ['', ''], a = n.ann ? annVi(n.ann) : '';
      return `${labHTML(n)} <span class="en" lang="en">${nm[0]}</span> · ${nm[1]}${n.ann ? ` <b>[${esc(n.ann)}]</b>${a ? ' ' + a : ''}` : ''}: <em lang="en">${esc(text(o)) || 'φ'}</em>${o.kids.length > 1 ? `. Gồm ${o.kids.map((c) => labHTML(c.n)).join(' + ')}` : ''}${n.tri ? '. Tam giác: không phân tích sâu hơn' : ''}`;
    };
    const pick = (o) => {
      sel = o; const s = svg(); s.classList.toggle('sel', !!o);
      s.querySelectorAll('.in, .on').forEach((x) => x.classList.remove('in', 'on'));
      if (!o) { info.innerHTML = k >= 0 ? stepText() : hint(wide()); return; }
      const mark = (z) => { s.querySelectorAll(`[data-i="${z.id}"], [data-e="${z.id}"]`).forEach((x) => { if (z !== o || x.matches('.sn') || !z.kids.length) x.classList.add('in'); }); z.kids.forEach(mark); };
      mark(o);
      const own = s.querySelector(`.sn[data-i="${o.id}"]`); own.classList.add('on');
      for (let j = o.from; j <= o.to; j++) s.querySelector(`[data-w="${j}"]`).classList.add('in');
      info.innerHTML = about(o);
    };
    const stepText = () => {
      if (k === 0) return `<b>Bước 1/${d.depth + 1}.</b> Cả chuỗi từ là một ${labHTML(root)} ${nameVi(root)}.`;
      const seen = new Set(d.all.filter((o) => o.d < k).map((o) => o.n.lab));
      const list = d.all.filter((o) => o.d === k - 1 && o.kids.length);
      const fresh = [...new Set(d.all.filter((o) => o.d === k && !seen.has(o.n.lab)).map((o) => o.n.lab))].filter((l) => L[l]);
      return `<b>Bước ${k + 1}/${d.depth + 1}.</b> ${list.map((o) => `${labHTML(o.n)} → ${o.kids.map((c) => labHTML(c.n)).join(' + ')}`).join('; ')}${fresh.length ? `. <span class="stf">${fresh.map((l) => `${esc(l)}: ${L[l][1]}`).join('; ')}</span>` : ''}`;
    };
    const step = () => {
      const s = svg(); s.classList.toggle('stp', k >= 0);
      s.querySelectorAll('[data-d]').forEach((x) => x.classList.toggle('off', k >= 0 && +x.dataset.d > k));
      s.querySelectorAll('.tmp').forEach((x) => x.classList.toggle('show', k >= 0 && +x.dataset.f === k));
    };
    const buttons = () => {
      bar.querySelectorAll('button').forEach((b) => b.remove());
      info.insertAdjacentHTML('beforebegin', k < 0 ? `<button type="button" class="bt" data-g="on">${ic('play')}Vẽ từng bước</button>`
        : `<span class="stg"><button type="button" class="bt" data-g="prev" aria-label="Lùi một bước">${ic('arrow-left')}</button><button type="button" class="bt pri" data-g="next">${k < d.depth ? 'Tiếp' + ic('arrow-right') : ic('check') + 'Xong'}</button></span>`);
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b && b.dataset.r) {
        cur = +b.dataset.r; el.querySelectorAll('[data-r]').forEach((x) => x.setAttribute('aria-pressed', x === b));
        const vi = el.querySelector('.stt .vi'); if (vi) vi.innerHTML = data.rows[cur][2]; const no = el.querySelector('.stn'); if (no && data.rows[cur][0]) no.textContent = data.rows[cur][0];
        paint(); pick(null); return;
      }
      if (b && b.dataset.g) {
        const g = b.dataset.g; sel = null;
        if (g === 'on') k = 0; else if (g === 'prev') k -= 1; else if (g === 'next') k = k < d.depth ? k + 1 : -1;
        pick(null); step(); buttons(); info.innerHTML = k >= 0 ? stepText() : hint(wide());
        const f = bar.querySelector(g === 'prev' && k >= 0 ? '[data-g="prev"]' : '.pri') || bar.querySelector('button'); f.focus({ preventScroll: true }); return;
      }
      const n = e.target.closest('.sn'); if (!n || n.classList.contains('off')) { if (sel && e.target.closest('.stv')) pick(null); return; }
      const o = d.all[+n.dataset.i]; pick(sel === o ? null : o);
    });
    paint();
    return { wide, tell: (w) => { info.innerHTML = hint(w); } };
  };
  /** Vẽ các cây còn chờ trong một vùng (bỏ qua phần đang ẩn). */
  const old = LX.drawTrees;
  LX.drawTrees = (root) => {
    old(root);
    const todo = [...root.querySelectorAll('[data-st]')].filter((el) => !el.closest('[hidden]') && !el.closest('details:not([open])'));
    if (!todo.length) return;
    const run = () => { const made = todo.filter((el) => el.dataset.st && el.isConnected).map(boot), w = made.map((x) => x.wide()); made.forEach((x, i) => x.tell(w[i])); };   // vẽ hết rồi mới đo
    if (document.fonts && document.fonts.load) Promise.all(Object.values(F).map((f) => document.fonts.load(f, 'aà'))).then(run, run); else run();
  };

  /* ---------- dải chức năng ---------- */
  /* mã: [nhãn, English, tiếng Việt, màu] */
  const FN = LX.FN = {
    S: ['S', 'subject', 'chủ ngữ', 's'], V: ['Vgrp', 'verb group', 'nhóm động từ', 'v'], dO: ['dO', 'direct object', 'tân ngữ trực tiếp', 'o'], iO: ['iO', 'indirect object', 'tân ngữ gián tiếp', 'i'],
    sC: ['sP/sC', 'subject-predicative / subject(ive) complement', 'bổ ngữ của chủ ngữ', 'c'], oC: ['oP/oC', 'object-predicative / object(ive) complement', 'bổ ngữ của tân ngữ', 'c'], predC: ['predC', 'predicator complement', 'bổ ngữ của vị từ', 'c'],
    prepO: ['prepO', 'prepositional object', 'tân ngữ giới từ', 'p'], prepC: ['prepC', 'complement of a preposition', 'bổ ngữ của giới từ', 'p'], opA: ['opA', 'optional adverbial adjunct', 'trạng ngữ tuỳ ý', 'a'], obA: ['obA', 'obligatory adverbial adjunct', 'trạng ngữ bắt buộc', 'a'], A: ['A', 'adjunct', 'trạng ngữ', 'a'],
    rO: ['retained O', 'retained object', 'tân ngữ giữ lại', 'o'], P: ['P', 'preposition', 'giới từ', ''], C: ['Conj', 'conjunction', 'liên từ', ''], M: ['M', 'modifier', 'thành phần bổ nghĩa', 'm'], H: ['H', 'head', 'trung tâm', 'h'], D: ['disjunct', 'disjunct (sentence modifier)', 'biệt ngữ, bổ nghĩa cho cả câu', 'a'], Prt: ['Prt', 'adverbial particle', 'tiểu từ trạng ngữ', 'v'], nC: ['nC', 'noun complement', 'bổ ngữ của danh từ', 'c'], aC: ['aC', 'adjective complement', 'bổ ngữ của tính từ', 'c'],
    ant: ['it', 'anticipatory it', '*it* giả, đứng thế chỗ', ''], x: ['', '', '', ''],
  };
  const segs = (s) => s.split('|').map((p) => {
    p = p.trim(); const m = p.match(/^(\S+)\s*(.*)$/), [k, ...a] = m[1].split(':');
    if (!FN[k]) throw new Error('Mã chức năng lạ: ' + k + ' trong ' + s);
    return { k, ann: a.join(':').replace(/_/g, ' '), t: tidy(m[2]) };
  });
  const fsLine = LX.fsLine = (s) => `<span class="fnl" lang="en">${segs(s).map((x) => `<span class="fg f-${FN[x.k][3]}${x.k === 'opA' ? ' may' : ''}"><b>${md(x.t.replace(/\*/g, '{*}'))}</b>${FN[x.k][0] || x.ann ? `<small>${FN[x.k][0]}${x.ann ? `${FN[x.k][0] ? ' ' : ''}${/^of /.test(x.ann) ? esc(x.ann) : `[${esc(x.ann)}]`}` : ''}</small>` : ''}</span>`).join('')}</span>`;
  const legend = (keys) => `<p class="fnk">${keys.filter((k) => FN[k][0]).map((k) => `<span><i class="fk f-${FN[k][3]}${k === 'opA' ? ' may' : ''}">${FN[k][0]}</i> <span class="en" lang="en">${FN[k][1]}</span> <span class="vi">${md(FN[k][2])}</span></span>`).join('')}</p>`;
  R.fs = (b) => {
    const keys = [...new Set(b.rows.flatMap((r) => segs(r[1]).map((x) => x.k)))];
    return `<figure class="fnc${b.cls ? ' ' + b.cls : ''}">${b.cap ? `<figcaption>${md(b.cap)}</figcaption>` : ''}${b.key === false ? '' : legend(b.key ? b.key.split(' ') : keys)}<div class="fnb">${b.rows.map((r) => `<div class="fnr">${b.rows.some((y) => y[0]) ? `<span class="fnn">${r[0]}</span>` : ''}<div>${fsLine(r[1])}${r[2] ? `<span class="vi">${md(r[2])}</span>` : ''}</div></div>`).join('')}</div></figure>`;
  };
  B.fs = (...rows) => ({ k: 'fs', rows });
  B.fsx = (o, ...rows) => ({ k: 'fs', rows, ...o });

  /* ---------- nhát cắt IC trong câu (sơ đồ chữ T ngược) ---------- */
  const cutParse = LX.cutParse = (src) => {
    let i = 0;
    const ws = () => { while (src[i] === ' ') i++; };
    const node = () => {
      ws();
      if (src[i] !== '[') { let t = ''; while (i < src.length && !/[[\]<>|+]/.test(src[i])) t += src[i++]; return { t: tidy(t.trim()) }; }
      i++; const kids = [node()]; ws(); const op = src[i++]; kids.push(node()); ws();
      while (op === '+' && src[i] === '+') { i++; kids.push(node()); ws(); }
      if (src[i] !== ']') throw new Error('Nhát cắt sai ngoặc ở ' + i + ': ' + src); i++;
      return { op, kids };
    };
    const n = node(); ws(); if (i < src.length) throw new Error('Thừa chữ: ' + src.slice(i)); return n;
  };
  const cutDepth = (n) => n.kids ? 1 + Math.max(...n.kids.map(cutDepth)) : 0;
  const cutText = LX.cutText = (n) => n.kids ? n.kids.map(cutText).join(' ') : n.t;
  const cutNode = (n, lv) => n.kids ? `<span class="tcn go-${n.op === '<' ? 'l' : n.op === '>' ? 'r' : n.op === '+' ? 'c' : 'x'}" style="--l:${lv}">${n.kids.map((k, i) => (i ? `<i class="tcv" aria-hidden="true">${n.op === '<' || n.op === '>' ? `<u></u>` : ''}</i>` : '') + cutNode(k, lv + 1)).join('')}</span>` : `<span class="tcl">${md(n.t)}</span>`;
  LX.cutHTML = (src) => { const n = cutParse(src); return `<span class="tct" lang="en" style="--h:${cutDepth(n)}">${cutNode(n, 0)}</span>`; };
  R.cut = (b) => `<figure class="cuts">${b.items.map((x) => `<div class="cuti">${x.n || x.vi || x.en ? `<div class="stc">${x.n ? `<b class="stn">${x.n}</b>` : ''}<span class="stt">${x.en ? `<span class="en" lang="en">${md(x.en)}</span>` : ''}${x.vi ? `<span class="vi">${md(x.vi)}</span>` : ''}</span></div>` : ''}<div class="scroll">${LX.cutHTML(x.t)}</div></div>`).join('')}</figure>`;
  B.cut = (...items) => ({ k: 'cut', items });

  /* hình minh hoạ trong lời giải bài tập */
  LX.exMore = (it) => (it.fs ? `<div class="exf">${[].concat(it.fs).map((r) => Array.isArray(r) ? `<div class="fnr"><span class="fnn">${r[0]}</span><div>${fsLine(r[1])}${r[2] ? `<span class="vi">${md(r[2])}</span>` : ''}</div></div>` : fsLine(r)).join('')}</div>` : '')
    + (it.st ? `<div class="sts">${[].concat(it.st).map((x) => synTree(typeof x === 'string' ? { t: x } : x)).join('')}</div>` : '')
    + (it.cut ? `<div class="scroll">${LX.cutHTML(it.cut)}</div>` : '');

  /* ---------- một chuỗi từ, hai (hay ba) cây ---------- */
  /* o.items: [{ w: 'chuỗi từ', r: [{ t: cây, en, vi }, …] }, …] */
  LX.W.two = (el, o) => {
    let i = 0, r = 0;
    const draw = (focus) => {
      const x = o.items[i];
      el.innerHTML = `<p class="wt">${md(o.title)}</p>${o.sub ? `<p class="ws">${md(o.sub)}</p>` : ''}
        ${o.items.length > 1 ? `<div class="row twc" role="group" aria-label="Chọn ví dụ">${o.items.map((y, k) => `<button type="button" class="bt" data-i="${k}" aria-pressed="${k === i}" lang="en">${esc(y.s || y.w)}</button>`).join('')}</div>` : ''}
        <p class="tww" lang="en">${esc(x.w)}</p>
        <div class="twr" role="group" aria-label="Chọn cách hiểu">${x.r.map((y, k) => `<button type="button" data-k="${k}" aria-pressed="${k === r}"><b>${'ABCD'[k]}</b><span><span class="en" lang="en">${md(y.en)}</span><span class="vi">${md(y.vi)}</span></span></button>`).join('')}</div>
        <div class="twt" aria-live="polite">${synTree({ t: x.r[r].t })}${x.r[r].say ? `<p class="tws">${md(x.r[r].say)}</p>` : ''}</div>`;
      LX.drawTrees(el);
      if (focus) { const f = el.querySelector(focus); if (f) f.focus({ preventScroll: true }); }
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-i], .twr [data-k]'); if (!b || b.closest('.stw')) return;
      if (b.dataset.k) { r = +b.dataset.k; draw(`.twr [data-k="${r}"]`); } else { i = +b.dataset.i; r = 0; draw(`.twc [data-i="${i}"]`); }
    });
    draw();
  };
  /* ---------- thử thế vào ô trống ---------- */
  /* o: { title, sub, pre, post, items: [[từ, 1|0|'?', lời giải], …] } */
  LX.W.slot = (el, o) => {
    /* o.sets: [{ s: 'nhãn khung', pre, post, items }, …] nếu có nhiều khung câu */
    let at = 0, si = 0;
    const draw = (focus) => {
      const f = o.sets ? o.sets[si] : o, x = f.items[at], k = x[1] === 1 ? 'good' : x[1] ? 'may' : 'bad';
      el.innerHTML = `<p class="wt">${md(o.title)}</p>${o.sub ? `<p class="ws">${md(o.sub)}</p>` : ''}
        ${o.sets ? `<div class="row sls" role="group" aria-label="Chọn mảnh để thử">${o.sets.map((y, i) => `<button type="button" class="bt" data-s="${i}" aria-pressed="${i === si}">${md(y.s)}</button>`).join('')}</div>` : ''}
        <p class="slt" lang="en">${x[1] === 1 ? '' : `<span class="star">${x[1] ? '?' : '*'}</span>`}${f.pre ? md(f.pre) + ' ' : ''}<span class="slg ${k}">${esc(tidy(x[0]))}</span>${f.post ? (/^[.,?!]/.test(f.post) ? '' : ' ') + md(f.post) : ''}</p>
        <div class="row slc" role="group" aria-label="Chọn từ để thử vào ô trống">${f.items.map((y, i) => `<button type="button" class="bt" lang="en" data-i="${i}" aria-pressed="${i === at}">${esc(tidy(y[0]))}</button>`).join('')}</div>
        <p class="slm ${k}" aria-live="polite"><b>${ic(k === 'good' ? 'circle-check' : k === 'may' ? 'circle-help' : 'circle-x')}${k === 'good' ? 'Dùng được.' : k === 'may' ? 'Đáng ngờ.' : 'Không dùng được.'}</b> ${md(x[2] || '')}</p>`;
      if (focus) el.querySelector(focus).focus({ preventScroll: true });
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-i], [data-s]'); if (!b) return;
      if (b.dataset.s) { si = +b.dataset.s; at = 0; draw(`[data-s="${si}"]`); } else { at = +b.dataset.i; draw(`[data-i="${at}"]`); }
    });
    draw();
  };
  LX.W.slot.text = (o) => (o.sets || [o]).map((f) => `${f.pre || ''} ${f.items.map((x) => x[0] + ' ' + (x[2] || '')).join(' ')} ${f.post || ''}`).join(' ').replace(/[*]/g, '');

  /* ---------- máy sinh câu từ bốn quy tắc cấu trúc cụm từ ---------- */
  LX.W.gen = (el, o) => {
    const on = { D: 1, A: 1, P: 0, n: 1, p: 0, s: 0 };
    const SUBJ = { '000': 'Lou', 100: 'Người phục vụ', '010': 'Những người phục vụ bực bội', 110: 'Người phục vụ bực bội', '001': 'Những người phục vụ quê Boston', 101: 'Người phục vụ quê Boston', '011': 'Những người phục vụ bực bội quê Boston', 111: 'Người phục vụ bực bội quê Boston' };
    const PRED = {
      '000': [9, 'won', 'đã thắng'], 100: [10, 'won', 'thắng được một chiếc xe đạp', '(NP (DET a) (N bicycle))'],
      101: [11, 'warned', 'cảnh báo đầu bếp rằng anh ta phải rửa cần tây', '(NP (DET the) (N cook))', '', 'that he must wash the celery'],
      111: [12, 'warned', 'cảnh báo đầu bếp hôm thứ Hai rằng anh ta phải rửa cần tây', '(NP (DET the) (N cook))', 'on Monday', 'that he must wash the celery'],
      '001': [13, 'charged', 'tố rằng đầu bếp biển thủ tiền', '', '', 'that the cook embezzled funds'], '010': [14, 'flew', 'bay đến Miami', '', 'to Miami'],
      110: [15, 'won', 'thắng chiếc xe đạp trong một cuộc thi', '(NP (DET the) (N bike))', 'in a contest'], '011': [16, 'denied', 'phủ nhận trước toà rằng đầu bếp đã bay đến Miami', '', 'in court', 'that the cook flew to Miami'],
    };
    const pp = (t) => { const [a, ...r] = t.split(' '); return `(PP (PREP ${a}) (NP ${r.length > 1 ? `(DET ${r[0]}) (N ${r[1]})` : `(N ${r[0]})`}))`; };
    const draw = (focus) => {
      const a = `${on.D}${on.A}${on.P}`, b = `${on.n}${on.p}${on.s}`, [no, v, vi, np, p, s] = PRED[b];
      const noun = on.D ? 'waiter' : on.A || on.P ? 'waiters' : 'Lou';
      const t = `(S (NP ${on.D ? '(DET the)' : ''} ${on.A ? '(A angry)' : ''} (N ${noun}) ${on.P ? pp('from Boston') : ''}) (VP (V ${v}) ${np || ''} ${p ? pp(p) : ''} ${s ? `(S^ ${s})` : ''}))`;
      const text = [on.D && 'the', on.A && 'angry', noun, on.P && 'from Boston', v, np && np.replace(/\((NP|DET|N) ?|\)/g, '').trim(), p, s].filter(Boolean).join(' ');
      const rule = (l, r) => `${l} → ${r.filter(Boolean).join(' ')}`;
      const used = [...new Set([rule('S', ['NP', 'VP']), rule('NP', [on.D && 'DET', on.A && 'A', 'N', on.P && 'PP']), rule('VP', ['V', np && 'NP', p && 'PP', s && 'S']), np && 'NP → DET N', (on.P || p) && 'PP → PREP NP', (on.P || (p && p.split(' ').length === 2)) && 'NP → N', p === 'in a contest' && 'NP → DET N'].filter(Boolean))];
      const tg = (k, l, w) => `<button type="button" class="bt" data-t="${k}" aria-pressed="${!!on[k]}"><b>(${l})</b><small lang="${/[DAP]/.test(k) ? 'en' : 'vi'}">${w}</small></button>`;
      el.innerHTML = `<p class="wt">${md(o.title)}</p>${o.sub ? `<p class="ws">${md(o.sub)}</p>` : ''}
        <div class="row gnf" role="group" aria-label="Cụm danh từ làm chủ ngữ"><span class="gnl">NP →</span>${tg('D', 'DET', 'the')}${tg('A', 'A', 'angry')}<span class="gnh"><b>N</b><small lang="en">${noun}</small></span>${tg('P', 'PP', 'from Boston')}</div>
        <div class="row gnf" role="group" aria-label="Cụm động từ"><span class="gnl">VP →</span><span class="gnh"><b>V</b><small lang="en">${v}</small></span>${tg('n', 'NP', 'tân ngữ')}${tg('p', 'PP', 'cụm giới từ')}${tg('s', 'S', 'mệnh đề')}</div>
        <p class="slt" lang="en">${esc(text[0].toUpperCase() + text.slice(1))}.</p><p class="gnv">${SUBJ[a]} ${vi}.</p>
        <div class="twt" aria-live="polite">${synTree({ t })}</div>
        <p class="gnr"><span>Quy tắc đã dùng:</span> ${used.map((x) => `<code>${x}</code>`).join(' ')} <span>(VP theo quy tắc ${no})</span></p>
        <div class="row"><button type="button" class="bt" data-t="r">${ic('refresh-cw')}Câu ngẫu nhiên</button></div>`;
      LX.drawTrees(el);
      if (focus) { const f = el.querySelector(focus); if (f) f.focus({ preventScroll: true }); }
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-t]'); if (!b) return;
      if (b.dataset.t === 'r') { const was = JSON.stringify(on); do { Object.keys(on).forEach((k) => { on[k] = Math.random() < .5 ? 1 : 0; }); } while (JSON.stringify(on) === was); } else on[b.dataset.t] = on[b.dataset.t] ? 0 : 1;
      draw(`[data-t="${b.dataset.t}"]`);
    });
    draw();
  };
  LX.W.gen.text = (o) => `${o.title} ${o.sub || ''}`.replace(/[*]/g, '');

  /* ---------- đồng hồ làm bài thi: chạy tiếp cả khi sang trang khác hay tải lại ---------- */
  /* o: { id, title, sub, parts: [['Syntax', 60], …] } (phút) */
  LX.W.clock = (el, o) => {
    const all = o.parts.reduce((n, x) => n + x[1], 0) * 60, key = 'clock';
    const put = (v) => { const m = LX.load(key, {}); m[o.id] = v; LX.save(key, m); };
    let st = LX.load(key, {})[o.id] || { left: all }, tm = 0;
    const left = () => Math.max(0, st.end ? Math.round((st.end - Date.now()) / 1000) : st.left);
    const two = (x) => String(x).padStart(2, '0'), fmt = (s) => `${Math.floor(s / 3600)}:${two(Math.floor(s % 3600 / 60))}:${two(s % 60)}`;
    el.innerHTML = `<p class="wt">${md(o.title)}</p>${o.sub ? `<p class="ws">${md(o.sub)}</p>` : ''}
      <div class="ckb"><p class="ckt" role="timer" aria-label="Thời gian còn lại"></p><div class="row"><button type="button" class="bt pri" data-c="go"></button><button type="button" class="bt" data-c="new">${ic('rotate-ccw')}Đặt lại</button></div></div>
      <ol class="ckp">${o.parts.map((x) => `<li style="flex-grow:${x[1]}"><i><b></b></i><span><span lang="en">${x[0]}</span> ${x[1]} phút</span></li>`).join('')}</ol><p class="cks" aria-live="polite"></p>`;
    const q = (c) => el.querySelector(c), bars = el.querySelectorAll('.ckp li');
    const show = () => {
      const n = left(), used = all - n; let from = 0;
      q('.ckt').textContent = fmt(n);
      bars.forEach((b, i) => { const len = o.parts[i][1] * 60; b.querySelector('b').style.transform = `scaleX(${Math.min(1, Math.max(0, (used - from) / len))})`; b.classList.toggle('on', !!st.end && used >= from && used < from + len); from += len; });
      if (!n && st.end) { st = { left: 0 }; put(st); }
      const run = !!st.end;
      if (q('[data-c="go"]').dataset.run !== String(run) + (n > 0)) { q('[data-c="go"]').dataset.run = String(run) + (n > 0); q('[data-c="go"]').innerHTML = run ? `${ic('pause')}Tạm dừng` : `${ic('play')}${n === all ? 'Bắt đầu' : 'Tiếp tục'}`; q('[data-c="go"]').disabled = !n; q('.cks').textContent = n ? '' : 'Hết giờ. Dừng bút, rồi mở đáp án để tự chấm.'; }
      if (!run) { clearInterval(tm); tm = 0; }
    };
    const start = () => { clearInterval(tm); tm = setInterval(() => (el.isConnected ? show() : clearInterval(tm)), 500); };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-c]'); if (!b) return;
      if (b.dataset.c === 'new') st = { left: all }; else if (st.end) st = { left: left() }; else { st = { end: Date.now() + st.left * 1000 }; start(); }
      put(st); show();
    });
    if (st.end) start();
    show();
  };
  LX.W.clock.text = (o) => o.title;

  /* ---------- anh, chị, em trong ba thứ tiếng ---------- */
  LX.W.kin = (el, o) => {
    const P = [['anh trai', 'an older brother', '+male', '+older'], ['em trai', 'a younger brother', '+male', '−older'], ['em gái', 'a younger sister', '−male', '−older'], ['chị gái', 'an older sister', '−male', '+older']];
    /* [từ, hàng bắt đầu, số hàng, ngôn ngữ] theo đúng bảng in ở trang 181 */
    const C = [o.ms ? ['sadara', 0, 4, 'ms'] : ['sibling', 0, 4, 'en'], ['brother', 0, 2, 'en'], ['anh', 0, 1, 'vi'], ['huynh', 0, 1, 'zh'], ['em', 1, 2, 'vi'], ['đệ', 1, 1, 'zh'], ['sister', 2, 2, 'en'], ['muội', 2, 1, 'zh'], ['chị', 3, 1, 'vi'], ['tỷ', 3, 1, 'zh']];
    let i = 0;
    const draw = (focus) => {
      const has = (c) => i >= c[1] && i < c[1] + c[2], w = (l) => C.filter((c) => c[3] === l && has(c)).map((c) => `<em lang="${l === 'zh' ? 'vi' : l}">${c[0]}</em>`).join(' hoặc ');
      el.innerHTML = `<p class="wt">${md(o.title)}</p>${o.sub ? `<p class="ws">${md(o.sub)}</p>` : ''}
        <div class="row" role="group" aria-label="Chọn một người">${P.map((x, k) => `<button type="button" class="bt" data-i="${k}" aria-pressed="${k === i}">${x[0]}</button>`).join('')}</div>
        <div class="scroll"><table class="kin"><thead><tr>${o.ms ? '<th scope="col">Tiếng Mã Lai</th><th scope="col">Tiếng Anh</th>' : '<th scope="col" colspan="2">Tiếng Anh</th>'}<th scope="col">Tiếng Việt</th><th scope="col">Tiếng Hán</th></tr></thead><tbody>${[0, 1, 2, 3].map((r) => `<tr>${C.filter((c) => c[1] === r).map((c) => `<td rowspan="${c[2]}" class="${has(c) ? 'on' : ''}" lang="${c[3] === 'zh' ? 'vi' : c[3]}">${c[0]}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
        <p class="kis" aria-live="polite">Để gọi <b>${P[i][0]}</b>: ${o.ms ? `tiếng Mã Lai dùng ${w('ms')}, ` : ''}tiếng Anh dùng ${w('en')}, tiếng Việt dùng ${w('vi')}, tiếng Hán dùng ${w('zh')}. ${LX.feat('+born by the same parents', P[i][2], P[i][3])}</p>`;
      if (focus) el.querySelector(focus).focus({ preventScroll: true });
    };
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) { i = +b.dataset.i; draw(`[data-i="${i}"]`); } });
    draw();
  };
  LX.W.kin.text = (o) => `${o.title} ${o.ms ? 'sadara' : 'sibling'} brother sister anh em chị huynh đệ muội tỷ`;
  /* nét nghĩa: LX.feat('+human', '−male') */
  LX.feat = (...a) => `<span class="fts" lang="en">${a.map((x) => `<span class="ft ${x[0] === '+' ? 'p' : x[0] === '−' ? 'm' : 'z'}">${x}</span>`).join('')}</span>`;

  /* ---------- hỏi từng câu để ra kết luận ---------- */
  /* o: { title, sub, ex: [[câu ví dụ, [lựa chọn…]], …], nodes: { a: { q, vi, a: [[nhãn, 'b' | 'r:x', lời thêm], …] } }, ends: { x: [nhãn, en, vi, ví dụ] } } */
  LX.W.flow = (el, o) => {
    let path = [];
    const node = () => path.reduce((n, k) => o.nodes[n].a[k][1], 'a');
    const draw = (focus) => {
      let n = 'a'; const seen = path.map((k) => { const d = o.nodes[n], c = d.a[k]; const r = `<li><span>${md(d.q)}</span><b>${md(c[0])}</b></li>`; n = c[1]; return r; });
      const end = n.startsWith('r:') ? o.ends[n.slice(2)] : null, d = end ? null : o.nodes[n];
      el.innerHTML = `<p class="wt">${md(o.title)}</p>${o.sub ? `<p class="ws">${md(o.sub)}</p>` : ''}${seen.length ? `<ol class="flp">${seen.join('')}</ol>` : ''}
        <div class="flq" aria-live="polite">${end ? `<p class="fle"><b>${end[0]}</b> <span class="en" lang="en">${md(end[1])}</span><span class="vi">${md(end[2])}</span></p>${end[3] ? `<p class="flx">${md(end[3])}</p>` : ''}`
        : `<p class="flh"><span class="en" lang="en">${md(d.en || '')}</span><span class="vi">${md(d.q)}</span></p><div class="fla">${d.a.map((c, k) => `<button type="button" class="bt" data-k="${k}"><b>${md(c[0])}</b>${c[2] ? `<small>${md(c[2])}</small>` : ''}</button>`).join('')}</div>`}</div>
        ${path.length ? `<div class="row"><button type="button" class="bt" data-g="back">${ic('undo-2')}Lùi lại</button><button type="button" class="bt" data-g="new">${ic('rotate-ccw')}Làm lại từ đầu</button></div>` : ''}`;
      if (focus) { const f = el.querySelector('.fla .bt') || el.querySelector('[data-g="new"]'); if (f) f.focus({ preventScroll: true }); }
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-k], [data-g]'); if (!b) return;
      if (b.dataset.k) path.push(+b.dataset.k); else if (b.dataset.g === 'back') path.pop(); else path = [];
      draw(true);
    });
    draw();
  };
  LX.W.flow.text = (o) => (Object.values(o.nodes).map((n) => `${n.en || ''} ${n.q}`).join(' ') + ' ' + Object.values(o.ends).map((x) => x.join(' ')).join(' ')).replace(/[*]/g, '');
  /* ---------- phòng tập gắn nhãn: cây trống, chọn nhãn cho từng nút ---------- */
  /* o: { title, sub, groups: [{ en, vi, items: [{ id, nav, en, vi, t, why, see }] }] }; nav: chữ ngắn trên nút chọn cây
     Nút nào cũng hỏi “nhãn gì”; nút có ghi chú [ ] thì hỏi thêm “lớp nào / việc gì”. */
  const PHR = ['S', "S'", 'NP', "N'", 'VP', 'AP', 'AdvP', 'PP'];
  const WRD = ['PRE-DET', 'DET', 'ART', 'DEM', 'PossA', 'PossNP', 'PossMarker', 'Q', 'QA', 'NUM', 'RESTRIC', 'DEG', 'A', 'headA', 'V-Part', 'V-Ger', 'ModNP', 'ModN', 'N', 'headN', 'ComN', 'headComN', 'PropN', 'PRO', 'Vgrp', 'V', 'Prt', 'P', 'Adv', 'headAdv', 'Comp', 'Conj'];
  const NEAR = { ART: 'DEM PossA', DEM: 'ART Q', PossA: 'PRO', Q: 'ART QA', 'PRE-DET': 'RESTRIC', A: 'V-Part ModN', headA: 'Adv', 'V-Part': 'V-Ger A', ModN: 'A', headN: 'ModN PropN', N: 'PropN A', ComN: 'ModN', headComN: 'ModN', PropN: 'PRO headN', PRO: 'PropN', Vgrp: 'Prt', V: 'Vgrp P', Prt: 'P', P: 'Prt Comp', Comp: 'P Conj', Conj: 'Comp P', Adv: 'A DEG', DEG: 'Adv', NUM: 'Q QA', QA: 'Q NUM', RESTRIC: 'PRE-DET DEG', PossNP: 'PossA', PossMarker: 'Prt', ModNP: 'ModN' };
  const TWIN = [['A', 'headA'], ['N', 'headN'], ['ComN', 'headComN'], ['Adv', 'headAdv']];   // hai cách ghi của cùng một thứ: chỉ đưa ra cách cây đang dùng
  const FAM = [
    ['Nhóm động từ này thuộc lớp nào?', ['intens', 'complex', 'ditrans', 'monotrans', 'monotrans-prep', 'intrans', 'monotransVAC', 'intransVAC']],
    ['Cụm này làm việc gì trong câu?', ['sP/sC', 'oP/oC', 'dO', 'iO', 'prepO', 'nC', 'obA', 'opA']],
    ['Mệnh đề này có thì hay không?', ['finite clause', 'non-finite clause']],
    ['Số từ này thuộc loại nào?', ['cardinal', 'ordinal']],
  ];
  const norm = (a) => /^(opA|optional Adjunct)/.test(a) ? 'opA' : /^obA/.test(a) ? 'obA' : /non-finite/.test(a) ? 'non-finite clause' : /finite/.test(a) ? 'finite clause' : a;
  const NAME = { opA: ['optional adverbial adjunct', 'trạng ngữ tuỳ ý'], obA: ['obligatory adverbial adjunct', 'trạng ngữ bắt buộc'] };
  const CLUE = {
    S: 'Nhóm này có cả chủ ngữ lẫn cụm động từ.', "S'": 'Nhóm này gồm một từ dẫn (có khi chỉ là φ) và một câu.', NP: 'Thử thay cả nhóm bằng một đại từ: *it, him, they*…', "N'": 'Đây là phần còn lại của cụm danh từ sau khi tách phần đứng trước.', VP: 'Nhóm này xoay quanh một động từ.', AP: 'Nhóm này cho biết danh từ ấy thế nào, hoặc là cái nào.', AdvP: 'Nhóm này trả lời câu hỏi khi nào, ở đâu, thế nào, vì sao.', PP: 'Từ đầu tiên của nhóm là một giới từ.',
    DET: 'Chiếc ghế đầu tiên của cụm danh từ, dù có người ngồi hay để trống.', 'PRE-DET': 'Từ này đứng trước cả ghế DET.', ART: 'Từ này là *a, an* hoặc *the*.', DEM: 'Nhóm *this, that, these, those*.', PossA: 'Nhóm *my, your, his, her*…', PossNP: 'Cả một cụm danh từ mang *’s*, ngồi ở ghế DET.', PossMarker: 'Chỉ riêng dấu *’s*.', Q: 'Từ chỉ lượng ngồi ở ghế DET.', QA: 'Từ chỉ lượng nằm **trong** N’: *many, much, few, little*.', NUM: 'Đây là một con số.', RESTRIC: 'Từ giới hạn phủ lên cả cụm: *just, only, even*…', DEG: 'Từ này cho biết mức độ: *very, so, too, more*…',
    A: 'Từ này nêu một đặc điểm của danh từ.', headA: 'Tính từ mà cả cụm xoay quanh.', 'V-Part': 'Động từ đuôi *–ing* hoặc *–ed*, nghĩa là ‘đang’ hoặc ‘đã’.', 'V-Ger': 'Động từ đuôi *–ing*, nghĩa là ‘để làm gì’.', ModNP: 'Cả một cụm danh từ nhỏ làm việc của tính từ.', ModN: 'Một danh từ đứng trước để nói rõ cho danh từ sau.', N: 'Danh từ mà cả cụm xoay quanh.', headN: 'Danh từ mà cả cụm xoay quanh.', ComN: 'Hai danh từ đứng sát nhau làm thành **một** danh từ.', headComN: 'Hai danh từ đứng sát nhau làm thành **một** danh từ.', PropN: 'Tên riêng, viết hoa.', PRO: 'Từ này đứng thay cho một danh từ.',
    Vgrp: 'Động từ chính cùng các trợ động từ của nó.', V: 'Phần động từ của một động từ cụm.', Prt: 'Chữ nhỏ này nắm tay động từ, dời ra sau tân ngữ được.', P: 'Chữ nhỏ này nắm tay danh từ đứng sau nó.', Adv: 'Từ này nói khi nào, ở đâu, thế nào.', headAdv: 'Trạng từ mà cả cụm xoay quanh.', Comp: 'Từ dẫn mở đầu mệnh đề, có khi là φ.', Conj: 'Từ nối hai vế ngang hàng.',
    intens: 'Đặt thử dấu bằng: chủ ngữ = phần sau động từ.', complex: 'Sau động từ có hai phần, và phần sau nói về tân ngữ.', ditrans: 'Sau động từ có hai phần: ai nhận, và nhận gì.', monotrans: 'Sau động từ chỉ cần đúng một tân ngữ.', 'monotrans-prep': 'Động từ này luôn kéo theo một giới từ nhất định.', intrans: 'Động từ này không có tân ngữ, cũng không có bổ ngữ.', monotransVAC: 'Động từ + tiểu từ thành một nghĩa mới, và có tân ngữ.', intransVAC: 'Động từ + tiểu từ thành một nghĩa mới, không có tân ngữ.',
    'sP/sC': 'Chủ ngữ = cụm này.', 'oP/oC': 'Tân ngữ = cụm này.', dO: 'Cụm này trả lời câu hỏi *what?* hoặc *who?* ngay sau động từ.', iO: 'Có ai đưa tay ra nhận không?', prepO: 'Cụm này đi theo một động từ giới từ.', nC: 'Cụm này cho biết **nội dung** của danh từ đứng trước.', obA: 'Cụm này nói về nơi chốn, và bỏ đi thì câu hỏng.', opA: 'Bỏ cụm này đi, câu vẫn đứng vững.',
    'finite clause': 'Đổi thử sang “hôm qua”: động từ có đổi dạng không?', 'non-finite clause': 'Đổi thử sang “hôm qua”: động từ có đổi dạng không?', cardinal: 'Bao nhiêu, hay thứ mấy?', ordinal: 'Bao nhiêu, hay thứ mấy?',
  };
  LX.W.lab = (el, o) => {
    const all = o.groups.flatMap((g) => g.items); let g = 0, it = o.groups[0].items[0], d, asks, at, miss, msg;
    el.innerHTML = `<p class="wt">${md(o.title)}</p>${o.sub ? `<p class="ws">${md(o.sub)}</p>` : ''}<div class="lbn"></div><div class="lbp"><div class="lbh"></div><div class="stv scroll"></div></div><p class="tmsg" aria-live="polite"></p><div class="lbq"></div>`;
    const q = (c) => el.querySelector(c), svg = () => q('.stv').firstElementChild;
    const pr = (l) => esc(l.replace(/'/g, '’'));
    const words = (z) => sentence(d.lfs.slice(z.from, z.to + 1).map((x) => x.text)) || 'φ';
    const nav = () => {
      const best = LX.load('synlab', {});
      q('.lbn').innerHTML = `<div class="row" role="group" aria-label="Chọn nhóm bài">${o.groups.map((x, i) => `<button type="button" class="bt" data-g="${i}" aria-pressed="${i === g}">${i + 1}. ${x.vi}</button>`).join('')}</div>
        <div class="row lbi" role="group" aria-label="Chọn cây">${o.groups[g].items.map((x) => { const b = best[x.id]; return `<button type="button" class="bt" data-t="${x.id}" aria-pressed="${x === it}">${b ? ic(b[0] === b[1] ? 'star' : 'check') : ''}<span${x.nav && !/^[A-Z]/.test(x.nav) ? '' : ' lang="en"'}>${esc(x.nav || LX.plain(md(x.en)))}</span>${b ? `<small>${b[0]}/${b[1]}</small>` : ''}</button>`; }).join('')}</div>`;
    };
    const paint = () => {
      const s = svg();
      d.all.forEach((z) => {
        const n = s.querySelector(`.sn[data-i="${z.id}"]`); if (!n) return;
        const mine = asks.map((a, i) => [a, i]).filter((x) => x[0].z === z), lab = mine.find((x) => x[0].k === 'lab'), ann = mine.find((x) => x[0].k === 'ann');
        n.classList.toggle('blk', !!lab && lab[1] >= at); n.classList.toggle('bla', !!ann && ann[1] >= at);
        n.classList.toggle('now', at < asks.length && asks[at].z === z); n.classList.toggle('mis', mine.some((x) => x[1] < at && x[0].bad));
      });
      const c = asks[at]; s.querySelectorAll('.sw2').forEach((x) => { const i = +x.dataset.w; x.classList.toggle('hl', !!c && i >= c.z.from && i <= c.z.to); });
      if (c) { const box = q('.stv'), a = s.querySelector(`.sn[data-i="${c.z.id}"]`).getBoundingClientRect(), b = box.getBoundingClientRect(); if (a.left < b.left || a.right > b.right) box.scrollLeft += (a.left + a.right) / 2 - (b.left + b.right) / 2; }
    };
    const chip = (l) => `<button type="button" class="bt lbk${CAT(l) ? ' c' + CAT(l) : ''}" data-l="${esc(l)}">${pr(l)}</button>`;
    const ask = () => {
      const c = asks[at], box = q('.lbq');
      if (!c) {
        const ok = asks.filter((a) => !a.bad).length, best = LX.load('synlab', {}), was = best[it.id];
        if (!was || ok > was[0]) { best[it.id] = [ok, asks.length]; LX.save('synlab', best); nav(); }
        const i = all.indexOf(it), nx = all[(i + 1) % all.length];
        box.innerHTML = `<p class="lbr">${ic(ok === asks.length ? 'trophy' : 'flag')}<span><b>Đúng ngay lần đầu ${ok}/${asks.length} nhãn.</b> ${ok === asks.length ? 'Không sai nhãn nào.' : 'Nút viền đỏ là nút đã phải sửa.'} ${it.why ? md(it.why) : ''}</span></p>
          <div class="row"><button type="button" class="bt" data-a="new">${ic('rotate-ccw')}Làm lại cây này</button><button type="button" class="bt pri" data-t="${nx.id}">Cây tiếp theo${ic('arrow-right')}</button>${it.see ? `<a class="bt" href="#${it.see[1]}">${ic('book-open')}${it.see[0]}</a>` : ''}</div>`;
        return;
      }
      const has = [...new Set(d.all.map((z) => z.n.lab).filter((l) => L[l]))];
      const pick = c.k === 'lab' ? [PHR, WRD.filter((l) => !PHR.includes(l) && (has.includes(l) || has.some((h) => (NEAR[h] || '').split(' ').includes(l)))).filter((l) => has.includes(l) || !TWIN.some((t) => t.includes(l) && t.some((y) => has.includes(y))))] : [c.set];
      box.innerHTML = `<p class="lbt"><b>${at + 1}/${asks.length}</b> ${c.k === 'lab' ? `<em lang="en">${esc(words(c.z))}</em> mang nhãn gì?` : `${labHTML(c.z.n)} <em lang="en">${esc(words(c.z))}</em>: ${c.ask}`}</p>
        ${pick.map((r, i) => `<div class="row lbs" role="group" aria-label="${c.k !== 'lab' ? 'Chức năng' : i ? 'Nhãn của từ' : 'Nhãn của câu và cụm'}">${r.map(chip).join('')}</div>`).join('')}
        <div class="row lbe"><button type="button" class="bt" data-a="tell">${ic('eye')}Cho xem nhãn này</button></div>`;
    };
    const load = (x) => {
      it = x; g = o.groups.findIndex((k) => k.items.includes(x)); at = 0; msg = '';
      const root = parse(x.t); d = draw(root);
      q('.lbh').innerHTML = `<p class="en" lang="en">${md(x.en)}</p><p class="vi">${md(x.vi)}</p>`;
      q('.stv').innerHTML = d.svg;
      asks = d.all.filter((z) => L[z.n.lab]).sort((a, b) => a.d - b.d || a.px - b.px).flatMap((z) => {
        const r = [{ z, k: 'lab', key: z.n.lab }];
        if (z.n.ann) { const key = norm(z.n.ann), f = FAM.find((y) => y[1].includes(key)); if (f) r.push({ z, k: 'ann', key, ask: f[0], set: f[1] }); }
        return r;
      });
      const s = svg();
      d.all.forEach((z) => {
        const n = s.querySelector(`.sn[data-i="${z.id}"]`); if (!n) return;
        const t = n.querySelector('.sl'), X = +t.getAttribute('x'), Y = +t.getAttribute('y');
        n.insertAdjacentHTML('beforeend', `<g class="bq" aria-hidden="true"><rect x="${X - 17}" y="${Y - 18}" width="34" height="26" rx="7"/><text x="${X}" y="${Y}">?</text></g>${asks.some((c) => c.z === z && c.k === 'ann') ? `<text class="bqa" x="${X}" y="${Y + 20}" aria-hidden="true">[ ? ]</text>` : ''}`);
      });
      s.setAttribute('aria-label', 'Sơ đồ cây chưa có nhãn');
      nav(); info(); ask(); paint();
    };
    const info = () => { q('.tmsg').innerHTML = msg || 'Chọn nhãn cho nút đang sáng. Các từ thuộc nút ấy được gạch chân.'; };
    const say = (c) => { const nm = c.k === 'lab' ? L[c.key] : NAME[c.key] || ['', A[c.key] || '']; const full = c.k === 'ann' && c.z.n.ann !== c.key ? annVi(c.z.n.ann) : ''; return `<b>${pr(c.k === 'ann' ? c.z.n.ann : c.key)}</b> ${full || nm[1]}`; };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const to = (sel) => { const f = q(sel); if (f) f.focus({ preventScroll: true }); };
      if (b.dataset.g) { g = +b.dataset.g; load(o.groups[g].items[0]); to(`[data-g="${g}"]`); return; }
      if (b.dataset.t) { const below = b.closest('.lbq'); load(all.find((x) => x.id === b.dataset.t)); if (below) { el.scrollIntoView({ block: 'start' }); to('.lbk'); } else to(`.lbi [data-t="${it.id}"]`); return; }
      if (b.dataset.a === 'new') { load(it); to('.lbk'); return; }
      const c = asks[at]; if (!c) return;
      if (b.dataset.a === 'tell') { c.bad = true; msg = `Đáp án: ${say(c)}. ${md(CLUE[c.key] || '')}`; at++; }
      else if (b.dataset.l) {
        const l = b.dataset.l;
        if (l !== c.key) {
          c.bad = true; const nm = c.k === 'lab' ? L[l] : NAME[l] || ['', A[l] || ''];
          msg = `<b class="no">${ic('circle-x')}Chưa đúng.</b> <b>${pr(l)}</b> là ${nm[1]}. Gợi ý: ${md(CLUE[c.key] || '')}`; b.classList.add('bad'); b.disabled = true; info(); const f = b.nextElementSibling || b.previousElementSibling; if (f) f.focus({ preventScroll: true }); return;
        }
        msg = `<b class="yes">${ic('circle-check')}Đúng.</b> <em lang="en">${esc(words(c.z))}</em>: ${say(c)}.`; at++;
      } else return;
      const old = b.dataset.l; info(); ask(); paint();
      const f = (old && [...el.querySelectorAll('.lbk')].find((x) => x.dataset.l === old)) || q('.lbk') || q('.lbq .pri'); if (f) f.focus({ preventScroll: true });
    });
    const go = () => load(it);
    if (document.fonts && document.fonts.load) Promise.all(Object.values(F).map((f) => document.fonts.load(f, 'aà'))).then(go, go); else go();
  };
  LX.W.lab.text = (o) => o.groups.map((x) => x.vi + ' ' + x.items.map((y) => `${y.en} ${y.vi}`).join(' ')).join(' ').replace(/[*]/g, '');

  /* ---------- danh sách đánh dấu đã ôn ---------- */
  /* o: { id, title, groups: [{ en, vi, items: [[khoá, en, vi, đường dẫn (md)], …] }] } */
  LX.W.todo = (el, o) => {
    const key = 'todo.' + o.id, on = LX.load(key, {}), n = o.groups.reduce((a, x) => a + x.items.length, 0);
    el.className = 'tdo';
    el.innerHTML = `<div class="tdp"><p class="tdn" aria-live="polite"></p><div class="tdb" role="progressbar" aria-label="Phần đã ôn" aria-valuemin="0" aria-valuemax="${n}"><i></i></div></div>${o.groups.map((x) => `<section><h4><span class="en" lang="en">${md(x.en)}</span><span class="vi">${md(x.vi)}</span></h4><ul>${x.items.map((y) => `<li><label><input type="checkbox" data-k="${y[0]}"${on[y[0]] ? ' checked' : ''}><span><span class="en" lang="en">${md(y[1])}</span><span class="vi">${md(y[2])}</span></span></label><span class="tdl">${md(y[3])}</span></li>`).join('')}</ul></section>`).join('')}`;
    const show = () => { const k = el.querySelectorAll('input:checked').length; el.querySelector('.tdn').innerHTML = `Đã ôn <b>${k}/${n}</b> mục`; const b = el.querySelector('.tdb'); b.setAttribute('aria-valuenow', k); b.firstElementChild.style.transform = `scaleX(${k / n})`; };
    el.addEventListener('change', (e) => { const k = e.target.dataset.k; if (!k) return; if (e.target.checked) on[k] = 1; else delete on[k]; LX.save(key, on); show(); });
    show();
  };
  LX.W.todo.text = (o) => o.groups.map((x) => `${x.en} ${x.vi} ` + x.items.map((y) => `${y[1]} ${y[2]}`).join(' ')).join(' ').replace(/[*]/g, '');

  /* ---------- tập cắt thành tố: tìm đúng chỗ cắt ở từng tầng ---------- */
  /* o: { title, sub, items: [{ t: '[[Max < [sat < here]] …]', vi, why: ['lời giải cho nhát 1', …] }, …] }, các nhát đi theo từng tầng, từ trên xuống */
  LX.W.icut = (el, o) => {
    let at = 0, list, done, miss, msg, hint;
    const wordsOf = (n) => n.kids ? n.kids.flatMap(wordsOf) : n.t.split(' ');
    const join = (a) => a.join(' ').replace(/ (’)/g, '$1');
    const start = () => {
      const root = cutParse(o.items[at].t); list = []; done = 0; miss = 0; msg = ''; hint = false;
      const q = [root]; while (q.length) { const n = q.shift(); if (n.kids) { list.push(n); q.push(...n.kids); } }
      list.forEach((n) => { n.split = false; });
    };
    const show = (n, cur) => {
      if (n.split) return `<span class="tcn go-${n.op === '<' ? 'l' : n.op === '>' ? 'r' : n.op === '+' ? 'c' : 'x'}">${n.kids.map((k, i) => (i ? `<i class="tcv" aria-hidden="true">${n.op === '<' || n.op === '>' ? '<u></u>' : ''}</i>` : '') + show(k, cur)).join('')}</span>`;
      const w = wordsOf(n);
      if (n !== cur) return `<span class="tcl">${w.map(esc).join(' ').replace(/ ’/g, '’')}</span>`;
      const ok = n.kids.slice(0, -1).reduce((a, k) => [...a, (a[a.length - 1] || 0) + wordsOf(k).length], []);
      return `<span class="tcl icu">${w.map((x, i) => (i ? `<button type="button" class="tcg${hint && ok.includes(i) ? ' hint' : ''}" data-g="${i}" aria-label="Cắt giữa ${esc(w[i - 1])} và ${esc(x)}">${ic('scissors')}</button>` : '') + `<span>${esc(x)}</span>`).join('')}</span>`;
    };
    const draw = (focus) => {
      const cur = list[done], x = o.items[at];
      el.innerHTML = `<p class="wt">${md(o.title)}</p>${o.sub ? `<p class="ws">${md(o.sub)}</p>` : ''}
        ${o.items.length > 1 ? `<div class="row icc" role="group" aria-label="Chọn câu">${o.items.map((y, k) => `<button type="button" class="bt" data-i="${k}" aria-pressed="${k === at}" lang="en">${esc(join(wordsOf(cutParse(y.t))))}</button>`).join('')}</div>` : ''}
        <div class="icp"><div class="scroll"><span class="tct" lang="en">${show(list[0], cur)}</span></div>${x.vi ? `<p class="vi">${md(x.vi)}</p>` : ''}</div>
        <p class="tmsg" aria-live="polite">${msg || `Nhát 1 trong ${list.length}: bấm vào chỗ chia cụm này thành hai phần lớn nhất.`}</p>
        <div class="row">${cur ? `<button type="button" class="bt" data-a="hint">${ic('lightbulb')}Gợi ý</button>` : ''}<button type="button" class="bt" data-a="new">${ic('rotate-ccw')}Làm lại</button></div>`;
      const t = el.querySelector('.icu'); if (t) { const s = el.querySelector('.icp .scroll'), a = t.getBoundingClientRect(), b = s.getBoundingClientRect(); if (a.left < b.left || a.right > b.right) s.scrollLeft += a.left - b.left - 12; }
      if (focus) { const f = el.querySelector(focus) || el.querySelector('.tcg') || el.querySelector('[data-a="new"]'); if (f) f.focus({ preventScroll: true }); }
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-g], [data-a], [data-i]'); if (!b) return;
      if (b.dataset.i) { at = +b.dataset.i; start(); draw(`[data-i="${at}"]`); return; }
      if (b.dataset.a === 'new') { start(); draw('.tcg'); return; }
      if (b.dataset.a === 'hint') { hint = true; miss++; msg = 'Chỗ cắt đúng đang sáng lên.'; draw('.tcg.hint'); return; }
      const n = list[done], g = +b.dataset.g, w = wordsOf(n);
      const cuts = n.kids.slice(0, -1).reduce((a, k) => [...a, (a[a.length - 1] || 0) + wordsOf(k).length], []);
      if (!cuts.includes(g)) { miss++; msg = `<b class="no">${ic('circle-x')}Chưa đúng.</b> <span lang="en">“${esc(join(w.slice(0, g)))}”</span> và <span lang="en">“${esc(join(w.slice(g)))}”</span> không phải hai phần trực tiếp của cụm này. Thử thay từng phần bằng một từ xem.`; draw(`[data-g="${g}"]`); return; }
      const why = (o.items[at].why || [])[done]; n.split = true; done++; hint = false;
      msg = `<b class="yes">${ic('circle-check')}Đúng.</b> ${n.kids.map((k) => `<span lang="en">${esc(join(wordsOf(k)))}</span>`).join(' | ')}${why ? `. ${md(why)}` : ''}${done === list.length ? `<br><b class="yes">Xong!</b> ${list.length} nhát cắt, ${miss ? miss + ' lần cần sửa hoặc gợi ý' : 'không sai lần nào'}.` : `<br>Nhát ${done + 1} trong ${list.length}.`}`;
      draw('.tcg');
    });
    start(); draw();
  };
  LX.W.icut.text = (o) => o.items.map((x) => cutText(cutParse(x.t)) + ' ' + (x.vi || '') + ' ' + (x.why || []).join(' ')).join(' ').replace(/[*]/g, '');
  LX.W.two.text = (o) => o.items.map((x) => x.w + ' ' + x.r.map((y) => `${y.en} ${y.vi}`).join(' ')).join(' ').replace(/[*]/g, '');
})();
