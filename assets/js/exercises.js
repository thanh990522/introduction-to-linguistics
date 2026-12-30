/*
 * exercises.js — bài tập tương tác. Mỗi câu đều có đáp án và lời giải.
 *
 * B.ex({ id, no, pg, key, type, en, vi, opts, cols, items, note })
 *   key  : 'tr. 123' nếu sách có đáp án; bỏ trống nếu lời giải do trang web tự soạn
 *   type : 'choice' | 'text' | 'pick' | 'open'   (từng câu có thể ghi đè bằng it.type)
 * Mỗi câu: { q, a, w, o }
 *   q: đề   a: đáp án   w: lời giải   o: lựa chọn riêng của câu
 *   - choice: a là chỉ số (hoặc mảng chỉ số cùng đúng)
 *   - text  : a là chuỗi, các cách viết chấp nhận được ngăn bằng '|'
 *             (set: true → nhiều mảnh, không xét thứ tự, bỏ qua gạch nối và dấu phẩy)
 *   - pick  : pc = mảng mảnh ghép, a là chỉ số mảnh đúng
 *   - open  : a là đáp án mẫu
 *   qen: true ở cấp bài tập → mọi đề bài đều là câu tiếng Anh
 *   fs, st, cut: dải chức năng, sơ đồ cây, nhát cắt IC kèm theo lời giải (xem syntax.js)
 */
(function () {
  const LX = window.LX, md = LX.md, ic = LX.ic;
  const defs = LX.exs = new Map();
  const state = LX.load('ex', {});
  const norm = (s) => s.normalize('NFC').toLowerCase().replace(/[–—−]/g, '-').replace(/[’‘]/g, "'")
    .replace(/\s*([,/;+])\s*/g, '$1 ').replace(/\s+/g, ' ').replace(/^[\s.,;:!?"“”]+|[\s.,;:!?"“”]+$/g, '');
  LX.norm = norm;
  const bag = (s) => norm(s).split(/[\s,;+&/]+|\bvà\b|\band\b/).map((x) => x.replace(/^-+|-+$/g, '')).filter(Boolean).sort().join('+');

  const typeOf = (it, b) => it.type || b.type || 'open';
  const okList = (it) => [].concat(it.a);
  const answerHTML = (it, b) => {
    const t = typeOf(it, b);
    if (it.sol) return md(it.sol);
    if (t === 'choice') return okList(it).map((j) => md((it.o || b.opts)[j].replace(/<small>(.*?)<\/small>/, ' ($1)'))).join(' / ');
    if (t === 'pick') return `<em lang="en">${it.pc[it.a]}</em>`;
    if (t === 'text') return `<em lang="en">${String(it.a).split('|').slice(0, it.all ? 99 : 1).join(' / ')}</em>`;
    return md(it.a);
  };
  const control = (it, b, i) => {
    const t = typeOf(it, b);
    if (t === 'choice') return `<div class="ops${(it.o || b.opts).some((o) => /<small>/.test(o) && o.split('<small>')[0].replace(/[*]/g, '').length > 26) ? ' opl' : ''}" role="group" aria-label="Chọn đáp án câu ${i + 1}">${(it.o || b.opts).map((o, j) => `<button type="button" class="op" data-v="${j}">${md(o)}</button>`).join('')}</div>`;
    if (t === 'pick') return `<div class="ops pick" role="group" aria-label="Bấm vào phần đúng, câu ${i + 1}">${it.pc.map((o, j) => `<button type="button" class="op" data-v="${j}" lang="en">${o}</button>`).join('')}</div>`;
    if (t === 'text') return `<div class="inp"><input type="text" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Trả lời câu ${i + 1}" ${it.ph ? `placeholder="${LX.esc(it.ph)}"` : ''}><button type="button" class="bt chk">Kiểm tra</button><button type="button" class="bt see">Đáp án</button></div>`;
    return `<button type="button" class="bt see">${ic('eye')}Xem đáp án</button>`;
  };

  LX.R.ex = (b, page) => {
    const id = page.id + '-' + b.id;
    defs.set(id, b);
    const scored = b.items.some((it) => typeOf(it, b) !== 'open');
    return `<section class="ex" id="${id}" data-ex="${id}">
      <header class="exh">
        <h2><span class="exn ${b.title ? 'vn' : ''}">${b.title ? LX.md(b.title) : 'Exercise ' + b.no}</span>${b.pg ? `<span class="pg">tr. ${b.pg}</span>` : ''}${b.key ? `<span class="exk">đáp án sách: ${b.key}</span>` : `<span class="exk own">${b.own || 'sách không in đáp án, lời giải tự soạn'}</span>`}</h2>
        ${LX.bi(b.en, b.vi)}
        ${b.note ? `<div class="exnote">${md(b.note)}</div>` : ''}
        <div class="exb">${scored ? '<span class="exs" aria-live="polite"></span>' : ''}<button type="button" class="bt" data-act="all">${ic('eye')}Hiện mọi đáp án</button><button type="button" class="bt" data-act="reset">${ic('rotate-ccw')}Làm lại</button></div>
      </header>
      <ol class="exl" style="--cols:${b.cols || 1}">${b.items.map((it, i) => `<li class="it" data-i="${i}">
        <span class="ino" aria-hidden="true">${it.n || i + 1}</span>
        <div class="ibody">
          ${it.q ? `<div class="iq"${b.qen ? ' lang="en"' : ''}>${md(it.q)}${it.say ? LX.say(it.say) : ''}</div>` : ''}
          ${control(it, b, i)}
          <div class="iw" hidden><p class="ians"><span class="verdict"></span><span class="lab">Đáp án:</span> <strong>${answerHTML(it, b)}</strong></p>${it.w ? `<div class="why">${md(it.w)}</div>` : ''}${it.t ? `<div class="scroll" data-tree='${LX.esc(JSON.stringify(it.t))}'></div>` : ''}${LX.exMore ? LX.exMore(it) : ''}</div>
        </div></li>`).join('')}</ol>
    </section>`;
  };

  /* ok: 1 đúng, 0 sai, 2 chỉ mở đáp án */
  const mark = (li, it, b, v, ok) => {
    const t = typeOf(it, b);
    li.classList.remove('ok', 'no', 'seen');
    li.classList.add(ok === 1 ? 'ok' : ok === 0 ? 'no' : 'seen');
    li.querySelector('.iw').hidden = false;
    li.querySelector('.verdict').innerHTML = ok === 1 ? ic('circle-check') + 'Đúng rồi. ' : ok === 0 ? ic('circle-x') + 'Chưa đúng. ' : '';
    if (t === 'choice' || t === 'pick') {
      const good = okList(it);
      li.querySelectorAll('.op').forEach((o) => {
        const j = +o.dataset.v;
        o.disabled = true;
        o.classList.toggle('good', good.includes(j));
        o.classList.toggle('bad', ok === 0 && j === v);
      });
    }
    if (t === 'text') { const f = li.querySelector('input'); if (v !== null && v !== undefined) f.value = v; f.disabled = ok === 1; }
    const see = li.querySelector('.see'); if (see && t === 'open') see.hidden = true;
    if (LX.drawTrees) LX.drawTrees(li);
  };
  const score = (el) => {
    const out = el.querySelector('.exs'); if (!out) return;
    const b = defs.get(el.dataset.ex), s = state[el.dataset.ex] || {};
    const tot = b.items.filter((it) => typeOf(it, b) !== 'open').length;
    const good = Object.values(s).filter((x) => x[1] === 1).length, done = Object.values(s).filter((x) => x[1] < 2).length;
    out.textContent = done ? `Đúng ${good}/${done} câu đã làm · tổng ${tot} câu` : `${tot} câu`;
  };
  const put = (id, i, v, ok) => { (state[id] = state[id] || {})[i] = [v, ok]; LX.save('ex', state); };

  /** Khôi phục bài đã làm khi mở lại trang. */
  LX.initEx = (root) => root.querySelectorAll('.ex').forEach((el) => {
    const id = el.dataset.ex, b = defs.get(id), s = state[id] || {};
    Object.keys(s).forEach((i) => { const li = el.querySelector(`.it[data-i="${i}"]`); if (li && b.items[i]) mark(li, b.items[i], b, s[i][0], s[i][1]); });
    score(el);
  });

  LX.exClick = (e) => {
    const el = e.target.closest('.ex'); if (!el) return false;
    const id = el.dataset.ex, b = defs.get(id);
    const act = e.target.closest('[data-act]');
    if (act) {
      if (act.dataset.act === 'all') {
        el.querySelectorAll('.it').forEach((li) => { if (li.querySelector('.iw').hidden) mark(li, b.items[li.dataset.i], b, null, 2); });
      } else {
        delete state[id]; LX.save('ex', state);
        el.outerHTML = LX.R.ex(b, { id: id.slice(0, id.length - b.id.length - 1) });
        const fresh = document.getElementById(id); score(fresh); fresh.querySelector('.exb').lastElementChild.focus();
      }
      return true;
    }
    const li = e.target.closest('.it'); if (!li) return false;
    const i = +li.dataset.i, it = b.items[i];
    const op = e.target.closest('.op');
    if (op) { const v = +op.dataset.v, ok = okList(it).includes(v) ? 1 : 0; put(id, i, v, ok); mark(li, it, b, v, ok); score(el); return true; }
    if (e.target.closest('.see')) { mark(li, it, b, null, 2); return true; }
    if (e.target.closest('.chk')) { check(el, li, it, b, id, i); return true; }
    return false;
  };
  const check = (el, li, it, b, id, i) => {
    const f = li.querySelector('input'), v = f.value; if (!v.trim()) { f.focus(); return; }
    const f2 = it.set || b.set ? bag : norm;
    const ok = String(it.a).split('|').some((a) => f2(a) === f2(v)) ? 1 : 0;
    put(id, i, v, ok); mark(li, it, b, v, ok); score(el);
  };
  LX.exKey = (e) => {
    if (e.key !== 'Enter' || !e.target.matches('.it input')) return;
    const li = e.target.closest('.it'), el = li.closest('.ex'), b = defs.get(el.dataset.ex), i = +li.dataset.i;
    e.preventDefault(); check(el, li, b.items[i], b, el.dataset.ex, i);
  };
})();
