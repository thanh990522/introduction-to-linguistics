/* Cuốn sách tiếp theo: tab đã có, nội dung đang biên soạn.
   Mục lục, số trang và thuật ngữ tiếng Việt lấy từ sách gốc (bảng thuật ngữ, tr. 227–251). */
(function () {
  const { p, h, tb, tip, nm } = LX.B;
  const T = (rows) => tb({ cls: 'symt', head: ['Mục', 'Nội dung', 'Trang'], rows: rows.map((r) => [r[0], nm(r[1], r[2]), r[3]]) });

  LX.book({
    id: 'sem', en: 'English Semantics', vi: 'Ngữ nghĩa học', units: [],
    foot: '<p>Theo: Tô Minh Thanh (2007), <i>Giáo trình Ngữ nghĩa học tiếng Anh</i>, NXB Đại học Quốc gia TP. Hồ Chí Minh.</p>',
  });
  LX.page('sem', {
    id: '', nav: 'Trang đầu sách', en: 'English Semantics', vi: 'Giáo trình Ngữ nghĩa học tiếng Anh', crumb: 'Tô Minh Thanh · NXB Đại học Quốc gia TP. Hồ Chí Minh, 2007',
    blocks: [
      tip('Tab này hiện mới có mục lục. Bài giảng song ngữ, bài tập và lời giải sẽ làm theo đúng khuôn của hai tab Hình thái học và Cú pháp học. Trong lúc chờ, bạn có thể xem phần Ngữ nghĩa của bốn đề thi mẫu, bắt đầu từ [Đề 1](#syntax-u4-1).', 'Đang biên soạn'),
      p('Semantics studies meaning: of words, of sentences, and of what speakers do with them. The book has four parts.', 'Ngữ nghĩa học nghiên cứu ý nghĩa: nghĩa của từ, nghĩa của câu, và nghĩa của phát ngôn khi người ta dùng chúng. Sách gồm bốn phần.'),
      h('1', 'Introduction', 'Dẫn nhập', '9–11'),
      T([
        ['1.1', 'What is semantics?', 'Ngữ nghĩa học là gì?', '9'],
        ['1.2', 'Semantics and its possible included aspects', 'Ngữ nghĩa học và các bình diện có thể bao gồm', '10'],
      ]),
      h('2', 'Word meaning', 'Nghĩa của từ', '12–90'),
      T([
        ['2.1', 'Semantic features', 'Nét nghĩa', '12'],
        ['2.2', 'Componential analysis', 'Phân tích nghĩa tố', '20'],
        ['2.3', 'Semantic fields', 'Trường từ vựng', '21'],
        ['2.4', 'Lexical gaps', 'Ô trống từ vựng', '25'],
        ['2.5', 'Referent, reference and sense', 'Vật sở chỉ, sở chỉ và nghĩa', '26'],
        ['2.6', 'Denotation and connotation', 'Nghĩa sở thị và nghĩa liên tưởng', '30'],
        ['2.7', 'Multiple senses of lexical items', 'Nhiều nghĩa của một đơn vị từ vựng', '34'],
        ['2.8', 'Figures of speech', 'Các hình thái tu từ', '36'],
        ['2.9', 'Hyponymy', 'Quan hệ bao nghĩa', '57'],
        ['2.10', 'Synonymy', 'Quan hệ đồng nghĩa', '63'],
        ['2.11', 'Antonymy', 'Quan hệ trái nghĩa', '67'],
        ['2.12', 'Homonymy', 'Quan hệ đồng âm đồng tự', '72'],
        ['2.13', 'Polysemy', 'Tính đa nghĩa', '78'],
        ['2.14', 'Ambiguity', 'Tính mơ hồ về nghĩa', '81'],
        ['2.15', 'Anomaly', 'Tính bất thường', '87'],
      ]),
      h('3', 'Sentence meaning', 'Nghĩa của câu', '91–108'),
      T([
        ['3.1', 'Proposition, utterance and sentence', 'Mệnh đề, phát ngôn và câu', '91'],
        ['3.2', 'Sentence types classified according to truth value', 'Các loại câu xét theo giá trị chân lý', '96'],
        ['3.3', 'Paraphrase', 'Phỏng nghĩa', '99'],
        ['3.4', 'Entailment', 'Quan hệ kéo theo', '104'],
      ]),
      h('4', 'Utterance meaning', 'Nghĩa của phát ngôn', '109–176'),
      T([
        ['4.1', 'Presupposition', 'Tiền giả định', '109'],
        ['4.2', 'Conversational implicature', 'Hàm ngôn hội thoại', '128'],
        ['4.3', 'Conventional implicature', 'Hàm ngôn ước định', '145'],
        ['4.4', 'Speech acts', 'Hành động ngôn từ', '146'],
        ['4.5', 'Performatives and constatives', 'Câu hành ngôn và câu nhận định', '165'],
        ['4.6', 'Politeness, co-operation and indirectness', 'Tính lịch sự, tính hợp tác và tính gián tiếp', '171'],
        ['4.7', 'Deixis', 'Trực chỉ', '173'],
      ]),
    ],
  });
})();
