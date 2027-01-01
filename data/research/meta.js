/* Sách 4 · Mackey & Gass (2022). Số trang theo bản in, ấn bản thứ ba. */
(function () {
  const { lead, p, cards, nm } = LX.B;
  LX.book({
    id: 'research', en: 'Second Language Research', vi: 'Nghiên cứu L2',
    units: [
      { id: 'start', en: 'Getting started', vi: 'Đặt vấn đề', open: true },
      { id: 'data', en: 'Data and measurement', vi: 'Dữ liệu và đo lường', open: true },
      { id: 'design', en: 'Research designs', vi: 'Thiết kế nghiên cứu', open: true },
      { id: 'report', en: 'Writing up', vi: 'Viết báo cáo', open: true },
      { id: 'workbook', en: 'Book exercises', vi: 'Bài tập trong sách' },
      { id: 'tools', en: 'Review and reference', vi: 'Ôn tập và tra cứu', open: true },
    ],
    foot: `<p>Alison Mackey &amp; Susan M. Gass (2022). <i lang="en">Second Language Research: Methodology and Design</i> (3rd ed.). Routledge. <a href="https://doi.org/10.4324/9781003188414">DOI 10.4324/9781003188414</a></p>
      ${LX.bi('The workbook restates the 104 in-text activities and 58 end-of-chapter exercises. Page numbers refer to the printed book. The 30-second task, its data and the quiz are original teaching examples.',
        'Phần bài tập diễn đạt lại 104 bài trong chương và 58 bài cuối chương, dẫn theo số trang in. Tình huống 30 giây, dữ liệu minh họa và câu hỏi ôn tập do trang tự soạn.')}`,
  });

  // Tên chương, tên ngắn, trang mở đầu, bài tập cuối chương, hai phần giải mẫu, nhóm.
  const chapters = [
    ['Introduction to Research', 'Nhập môn và đạo đức', 1, 31, 32, 38, 'start'],
    ['Research Reporting, Research Questions, and Replication', 'Câu hỏi và nghiên cứu lặp lại', 42, 71, 72, 75, 'start'],
    ['Common Data Collection Measures', 'Thu thập dữ liệu', 78, 134, 136, 141, 'data'],
    ['Coding', 'Mã hóa dữ liệu', 149, 192, 193, 199, 'data'],
    ['Research Variables, Validity, and Reliability', 'Biến, độ giá trị và độ tin cậy', 202, 237, 242, 249, 'data'],
    ['Designing a Quantitative Study', 'Nghiên cứu định lượng', 257, 283, 285, 296, 'design'],
    ['Qualitative and Interpretive Research', 'Định tính và diễn giải', 298, 326, 328, 334, 'design'],
    ['Classroom Research', 'Nghiên cứu lớp học', 342, 387, 388, 394, 'design'],
    ['Mixed Methods', 'Phương pháp hỗn hợp', 398, 412, 415, 419, 'design'],
    ['Concluding and Reporting Research', 'Kết luận và báo cáo', 423, 453, 455, 459, 'report'],
  ];
  const endPage = i => chapters[i+1] ? chapters[i+1][2]-1 : 462;
  const file = encodeURI('Second Language Research Methodology and Design By Alison Mackey, Susan M, 3rd Edition.pdf');
  // 19 trang PDF đứng trước trang in số 1.
  const pdf = page => file + '#page=' + (page + 19);
  const chapter = (number, blocks, question, options, answer, explanation) => {
    const [en, vi, start, task, key, solutions, unit] = chapters[number-1];
    const links = labels => [start, task, key, solutions].map((n, i) => `[${labels[i]} (${n})](${pdf(n)})`).join(' · ');
    LX.page('research', {
      id: 'ch' + number, unit, nav: number + '. ' + vi, short: 'Ch. ' + number,
      en, vi, pg: start + '–' + endPage(number-1),
      blocks: [
        p(`[Chapter ${number} exercises and answers →](#research-ex${number})`,
          `[Bài tập và lời giải chương ${number} →](#research-ex${number})`),
        ...blocks,
        LX.B.ex({
          id: 'check', type: 'choice', title: 'Quick check · Tự kiểm tra', short: 'Tự kiểm tra', own: 'Câu hỏi thêm',
          en: question[0], vi: question[1], opts: options.map(o => nm(...o)),
          items: [{ a: answer, w: LX.bi(...explanation) }],
        }),
        LX.store.research.task(number, task),
        p('**PDF** · ' + links(['Chapter', 'Practice', 'In-text answers', 'Practice answers']),
          '**PDF** · ' + links(['Đầu chương', 'Bài tập', 'Gợi ý trong chương', 'Giải bài tập'])),
      ],
    });
  };
  // Một dòng gồm tên Anh, tên Việt, lời giải thích Anh, lời giải thích Việt.
  const rows = (...entries) => LX.B.tb({ cls: 'research-table',
    rows: entries.map(([en, vi, a, b]) => [nm(en, vi), LX.bi(a,b)]) });
  LX.store.research = { chapter, rows, pdf, chapters };

  LX.page('research', {
    id: '', nav: 'Trang đầu sách', en: 'Second Language Research', vi: 'Nghiên cứu ngôn ngữ thứ hai',
    crumb: 'Alison Mackey &amp; Susan M. Gass · 2022',
    meta: nm('Methodology and Design · Third edition', 'Phương pháp luận và thiết kế nghiên cứu · Ấn bản 3'),
    blocks: [
      lead('A learner has **30 seconds to plan** before telling a story in English. What would you like to find out?',
        'Người học có **30 giây chuẩn bị** trước khi kể chuyện bằng tiếng Anh. Bạn muốn tìm hiểu điều gì?'),
      cards([
        { href: 'research-ch7', ic: 'messages-square', en: 'Qualitative', vi: 'Định tính',
          body: ['How do learners use those 30 seconds?', 'Người học dùng 30 giây ấy như thế nào?'],
          ex: nm('Interviews → themes', 'Phỏng vấn → chủ đề') },
        { href: 'research-ch6', ic: 'gauge', en: 'Quantitative', vi: 'Định lượng',
          body: ['How much does planning change the number of pauses?', 'Khi có thời gian chuẩn bị, số lần ngừng nói thay đổi bao nhiêu?'],
          ex: nm('Counts → differences', 'Đếm → so sánh') },
        { href: 'research-ch9', ic: 'combine', en: 'Mixed methods', vi: 'Hỗn hợp',
          body: ['Why do some learners pause less while others pause just as often?', 'Vì sao có người ngừng nói ít hơn, còn người khác vẫn ngừng như cũ?'],
          ex: nm('Differences → interviews', 'Chênh lệch → phỏng vấn') },
      ], { cls: 'research-paths' }),
      p('**One recording, different uses.** You can count pauses or replay them and ask what the speaker was thinking. A mixed study connects both analyses to answer a shared question.',
        '**Cùng một bản ghi âm**, bạn có thể đếm khoảng ngừng hoặc phát lại để hỏi lúc đó người nói đang nghĩ gì. Nghiên cứu hỗn hợp kết nối hai kết quả phân tích để trả lời một câu hỏi chung.', '3–7, 398–404'),
      p('[Start with Chapter 1](#research-ch1) · [Book exercises](#research-ex1) · [Plan a study](#research-plan) · [Review the methods](#research-quiz) · [Glossary](#research-glossary)',
        '[Đọc từ chương 1](#research-ch1) · [Bài tập trong sách](#research-ex1) · [Lập đề cương](#research-plan) · [Ôn ba phương pháp](#research-quiz) · [Thuật ngữ](#research-glossary)'),
      p('**162 book exercises** · 104 in the text and 58 at chapter ends. Select Exercises beside a chapter to reveal answers and explanations at your own pace.',
        '**162 bài tập trong sách** · 104 bài trong chương và 58 bài cuối chương. Chọn Bài tập cạnh tên chương để tự làm rồi mở đáp án và giải thích từng câu.'),
      LX.B.h('', 'All ten chapters', 'Mục lục 10 chương'),
      LX.B.html(`<div class="research-index">${chapters.map(([title, vi, start], i) =>
        `<div><a href="#research-ch${i+1}"><b>${i+1}</b>${LX.bi(title, vi)}<small>${start}–${endPage(i)}</small></a><a href="#research-ex${i+1}">${LX.bi('Exercises', 'Bài tập')}</a></div>`).join('')}</div>`),
      p(`[Preface](${file + '#page=16'}) · [Glossary](${pdf(463)}) · [References](${pdf(479)}) · [Index](${pdf(514)})`,
        `[Lời nói đầu](${file + '#page=16'}) · [Bảng thuật ngữ gốc](${pdf(463)}) · [Tài liệu tham khảo](${pdf(479)}) · [Chỉ mục](${pdf(514)})`),
    ],
  });
})();
