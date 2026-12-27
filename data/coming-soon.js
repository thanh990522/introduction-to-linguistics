/* Hai cuốn sách tiếp theo: tab đã có, nội dung đang biên soạn. Mục lục lấy từ sách gốc. */
(function () {
  const { p, h, tb, more } = LX.B;
  const soon = more('Phần này hiện chỉ có mục lục. Bài giảng song ngữ, bài tập và lời giải sẽ được làm theo đúng khuôn của tab Hình thái học.', { title: 'Đang biên soạn' });

  LX.book({
    id: 'syntax', en: 'English Syntax', vi: 'Cú pháp học', units: [],
    foot: '<p>Theo: Tô Minh Thanh (2008), <i>English Syntax: Tài liệu ôn thi tuyển sinh sau đại học chuyên ngành Giảng dạy tiếng Anh</i>, NXB Đại học Quốc gia TP. Hồ Chí Minh.</p>',
  });
  LX.page('syntax', {
    id: '', nav: 'Trang đầu sách', en: 'English Syntax', vi: 'Cú pháp học tiếng Anh', crumb: 'Tô Minh Thanh · NXB Đại học Quốc gia TP. Hồ Chí Minh, 2008',
    blocks: [
      soon,
      p('Syntax studies how words combine into phrases, clauses and sentences. The book has four sections.', 'Cú pháp học nghiên cứu cách từ kết hợp thành cụm từ, mệnh đề và câu. Sách gồm bốn phần.'),
      h('1', 'Word classes', 'Từ loại', '1–14'),
      tb({ head: ['Mục', 'English', 'Tiếng Việt'], rows: [['1', '*Parts of speech, word classes and grammatical categories*', 'Từ loại và phạm trù ngữ pháp'], ['2', '*Classification of word classes: major and minor classes, form classes, positional classes*', 'Phân loại từ loại: lớp chính và lớp phụ, lớp theo hình thức, lớp theo vị trí']] }),
      h('2', 'Types of phrases, clauses and sentences', 'Các loại cụm từ, mệnh đề và câu', '15–98'),
      tb({ head: ['Mục', 'English', 'Tiếng Việt'], rows: [
        ['3–5', '*Phrases vs. clauses; adjective and adverb phrases; attributive vs. predicative adjectives*', 'Cụm từ và mệnh đề; cụm tính từ, cụm trạng từ; tính từ làm định ngữ và vị ngữ'],
        ['6–10', '*Noun phrases: N-bar, pre-nominal and post-nominal modifiers, noun complements*', 'Cụm danh từ: bậc N’, bổ nghĩa trước và sau danh từ, bổ ngữ của danh từ'],
        ['11', '*Classification of English verbs and verb phrases*', 'Phân loại động từ và cụm động từ'],
        ['12–16', '*Clause links; types of clauses; covert and overt subjects; finite and non-finite clauses*', 'Liên kết mệnh đề; các loại mệnh đề; chủ ngữ ẩn và hiện; mệnh đề hữu hạn và không hữu hạn'],
        ['17', '*Simple, compound, complex and compound-complex sentences*', 'Câu đơn, câu ghép, câu phức, câu ghép phức'],
      ] }),
      h('3', 'Grammatical relations', 'Quan hệ ngữ pháp', '99–177'),
      tb({ head: ['Mục', 'English', 'Tiếng Việt'], rows: [
        ['18–20', '*Structure; endocentric vs. exocentric structures; types of syntactic structures*', 'Cấu trúc; cấu trúc nội tâm và ngoại tâm; các kiểu cấu trúc cú pháp'],
        ['21–30', '*Constituents, modifiers, complements, adverbial adjuncts*', 'Thành tố, bổ nghĩa, bổ ngữ, trạng ngữ'],
        ['31–36', '*Analysing noun phrases, verb phrases and sentences; structural ambiguity*', 'Phân tích cụm danh từ, cụm động từ và câu; mơ hồ về cấu trúc'],
        ['37–41', '*Phrase structure and its rules; surface and deep structures; signals of syntactic structure*', 'Cấu trúc ngữ đoạn và quy tắc; cấu trúc bề mặt và bề sâu; dấu hiệu nhận biết cấu trúc cú pháp'],
      ] }),
      h('4', 'Sample tests in English linguistics', 'Đề thi mẫu môn Ngôn ngữ học tiếng Anh', '178–196'),
    ],
  });

  LX.book({
    id: 'sem', en: 'English Semantics', vi: 'Ngữ nghĩa học', units: [],
    foot: '<p>Theo: Tô Minh Thanh (2007), <i>Giáo trình Ngữ nghĩa học tiếng Anh</i>, NXB Đại học Quốc gia TP. Hồ Chí Minh.</p>',
  });
  LX.page('sem', {
    id: '', nav: 'Trang đầu sách', en: 'English Semantics', vi: 'Giáo trình Ngữ nghĩa học tiếng Anh', crumb: 'Tô Minh Thanh · NXB Đại học Quốc gia TP. Hồ Chí Minh, 2007',
    blocks: [
      soon,
      p('Semantics studies meaning: of words, of sentences, and of what speakers do with them. The book has four parts.', 'Ngữ nghĩa học nghiên cứu ý nghĩa: nghĩa của từ, nghĩa của câu, và nghĩa của phát ngôn khi người ta dùng chúng. Sách gồm bốn phần.'),
      h('1', 'Introduction', 'Dẫn nhập', '9–11'),
      tb({ head: ['Mục', 'English', 'Tiếng Việt'], rows: [['1.1', '*What is semantics?*', 'Ngữ nghĩa học là gì?'], ['1.2', '*Semantics and its possible included aspects*', 'Ngữ nghĩa học và các bình diện có thể bao gồm']] }),
      h('2', 'Word meaning', 'Nghĩa của từ', '12–90'),
      tb({ head: ['Mục', 'English', 'Tiếng Việt'], rows: [['2.1–2.4', '*Semantic features, componential analysis, semantic fields, lexical gaps*', 'Nét nghĩa, phân tích thành tố nghĩa, trường nghĩa, khoảng trống từ vựng'], ['2.5–2.7', '*Referent, reference and sense; denotation and connotation; multiple senses*', 'Vật quy chiếu, sự quy chiếu và nghĩa; nghĩa biểu vật và nghĩa liên tưởng; từ nhiều nghĩa'], ['2.8', '*Figures of speech*', 'Các biện pháp tu từ'], ['2.9–2.13', '*Hyponymy, synonymy, antonymy, homonymy, polysemy*', 'Quan hệ bao nghĩa, đồng nghĩa, trái nghĩa, đồng âm, đa nghĩa'], ['2.14–2.15', '*Ambiguity, anomaly*', 'Hiện tượng mơ hồ, hiện tượng bất thường về nghĩa']] }),
      h('3', 'Sentence meaning', 'Nghĩa của câu', '91–108'),
      tb({ head: ['Mục', 'English', 'Tiếng Việt'], rows: [['3.1', '*Proposition, utterance and sentence*', 'Mệnh đề (logic), phát ngôn và câu'], ['3.2', '*Sentence types classified according to truth value*', 'Các loại câu xét theo giá trị chân lý'], ['3.3–3.4', '*Paraphrase, entailment*', 'Câu diễn giải tương đương, sự kéo theo']] }),
      h('4', 'Utterance meaning', 'Nghĩa của phát ngôn', '109–176'),
      tb({ head: ['Mục', 'English', 'Tiếng Việt'], rows: [['4.1–4.3', '*Presupposition, conversational and conventional implicature*', 'Tiền giả định, hàm ngôn hội thoại và hàm ngôn quy ước'], ['4.4–4.5', '*Speech acts, performatives and constatives*', 'Hành động lời nói, câu ngôn hành và câu tường thuật'], ['4.6–4.7', '*Politeness, co-operation and indirectness; deixis*', 'Lịch sự, cộng tác và gián tiếp; trực chỉ']] }),
    ],
  });
})();
