/* T/D + trang in hoặc số bài@trang | trang gợi ý (* = tự soạn) | đề EN | VI | đáp án EN | VI | lý giải EN | VI */
(function () {
  const { chapters, pdf } = LX.store.research;
  const { ex, p, html, nm } = LX.B;
  const nav = current => html(`<nav class="workbook-nav" aria-label="Bài tập từng chương">${chapters.map(([, name], i) =>
    `<a href="#research-ex${i+1}" title="${name}" aria-label="Chương ${i+1} · ${name}" ${current === i+1 ? 'aria-current="page"' : ''}>${i+1}</a>`).join('')}</nav>`);
  const source = (page, label) => `<a class="pg" target="_blank" rel="noopener" href="${pdf(Number(page))}">${label} · ${page}</a>`;

  LX.store.research.workbook = (ch, text) => {
    const [title, name] = chapters[ch-1];
    const inside = [], end = [];
    for (const line of text.trim().split('\n')) {
      const [id, ref, en, vi, a, b, why, reason] = line.split('|');
      const [n, page] = id.includes('@') ? id.split('@') : ['', id.slice(1)];
      const items = n ? end : inside;
      const kind = n ? 'More to Do' : id[0] === 'T' ? 'Time to Think' : 'Time to Do';
      const key = ref.replace('*', '');
      const tag = ref.includes('*') ? nm('Suggested response', 'Gợi ý tự soạn') : nm('Based on the book', 'Theo gợi ý của sách');
      const anchor = 'research-ex' + ch + '-' + (n ? 'end' : 'in') + '-' + (items.length + 1);
      const material = LX.store.research.materials[id];
      items.push({
        anchor,
        n: n || String(items.length + 1),
        q: `<div class="workbook-ref" id="${anchor}">${source(page, kind)}</div>${LX.bi(en, vi)}` + (material || ''),
        a: `<span class="research-pair">${nm(a, b)}</span>`,
        w: `<div class="workbook-ref"><span class="research-pair">${nm('Explanation', 'Giải thích')}</span></div>` + LX.bi(why, reason) + `<div class="workbook-ref"><span class="research-pair">${tag}</span>${key ? source(key, 'Sample responses') : ''}</div>`,
      });
    }
    LX.page('research', {
      id: 'ex' + ch, unit: 'workbook', nav: ch + '. ' + name,
      en: 'Chapter ' + ch + ' · Exercises', vi: 'Bài tập chương ' + ch + ' · ' + name,
      blocks: [
        nav(ch),
        p(`[Review · ${title}](#research-ch${ch}). Try each task before revealing the answer. Page links open the original prompts, figures and datasets.`,
          `[Ôn bài · ${name}](#research-ch${ch}). Hãy tự làm trước khi xem lời giải. Bấm số trang để xem nguyên đề, hình và dữ liệu gốc.`),
        ex({ id: 'in', title: 'Time to Think & Time to Do', short: 'Trong chương (' + inside.length + ')', own: 'Bài trong chương',
          type: 'open', en: 'In reading order. Open-ended tasks have sample answers.', vi: 'Theo thứ tự trong sách. Bài mở có đáp án tham khảo.', items: inside }),
        ex({ id: 'end', title: 'More to Do and More to Think About', short: 'Cuối chương (' + new Set(end.map(item => parseInt(item.n, 10))).size + ')', own: 'Bài cuối chương',
          type: 'open', en: 'Follow the original exercise numbers. Explanations include teaching examples.', vi: 'Giữ số bài của sách. Phần giải thích có thêm ví dụ minh họa.', items: end }),
      ],
    });
  };
})();
