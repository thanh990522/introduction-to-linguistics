/* Sách 3: English Semantics. Khai báo sách, trang chủ của sách. */
(function () {
  const { p, lead, h, cards, tip, ul, html } = LX.B;

  LX.book({
    id: 'sem', en: 'English Semantics', vi: 'Ngữ nghĩa học',
    units: [
      { id: 'u1', en: 'Introduction', vi: 'Section 1. Dẫn nhập', open: true },
      { id: 'u2', en: 'Word meaning', vi: 'Section 2. Nghĩa của từ', open: true },
      { id: 'u3', en: 'Sentence meaning', vi: 'Section 3. Nghĩa của câu' },
      { id: 'u4', en: 'Utterance meaning', vi: 'Section 4. Nghĩa của phát ngôn' },
      { id: 'tools', en: 'Study tools', vi: 'Công cụ ôn tập', open: true },
    ],
    foot: `<p>Nội dung theo: Tô Minh Thanh (2007), <i>Giáo trình Ngữ nghĩa học tiếng Anh (English Semantics)</i>, NXB Đại học Quốc gia TP. Hồ Chí Minh. Nhãn <span class="pg">tr. N</span> chỉ số trang trong sách in.</p>
      <p>Phần giảng giải được viết lại bằng hai thứ tiếng; định nghĩa trích nguyên văn đều ghi nguồn. Khối có nhãn “ngoài sách” là phần bổ sung. Xem <a href="#sem-errata">các chỗ đính chính</a> và <a href="#sem-refs">tài liệu tham khảo</a>.</p>`,
  });

  LX.page('sem', {
    id: '', nav: 'Trang đầu sách', en: 'English Semantics', vi: 'Giáo trình Ngữ nghĩa học tiếng Anh',
    crumb: 'Tô Minh Thanh · NXB Đại học Quốc gia TP. Hồ Chí Minh, 2007',
    hero: 'level',
    heroOpts: {
      title: 'Một từ, ba tầng nghĩa',
      sub: 'Vẫn là *remarried* ‘tái hôn’. Đặt nó đứng một mình, đặt vào câu, rồi đặt vào miệng một người đang nói.',
      items: [{
        w: 'remarried', f: ['+human', '±male', '+used to be married', '+married again'],
        lv: [
          { s: '*remarried*', vi: 'tái hôn', on: [0, 1, 2, 3], say: 'Đứng một mình, từ này là một bó gồm bốn nét nghĩa: nói về người, nam hay nữ đều được, đã từng kết hôn, và nay lại kết hôn.', href: ['sem-u2-1', 'Section 2. Nghĩa của từ'] },
          { s: 'She is not *remarried*.', vi: 'Cô ấy không tái hôn.', on: [3], say: 'Vào trong câu, chỉ nét cuối cùng là điều được thông báo: từ *not* phủ định riêng [+married again]. Ba nét kia vẫn đứng yên.', href: ['sem-u3-1', 'Section 3. Nghĩa của câu'] },
          { s: '‘How is the pastor?’ – ‘He is *remarried*.’', vi: '‘Mục sư dạo này sao rồi?’ – ‘Ông ấy tái hôn rồi.’', on: [2, 3], say: 'Trong lời nói thật, một từ ấy còn cho ta biết hai điều không ai nói ra: mục sư được phép lập gia đình, và ông này đã từng có vợ.', href: ['sem-u4-1', 'Section 4. Nghĩa của phát ngôn'] },
        ],
      }],
    },
    blocks: [
      lead('Semantics is the study of meaning in language.', 'Ngữ nghĩa học là ngành nghiên cứu ý nghĩa trong ngôn ngữ.'),
      p('Climb the three steps on the board above. The word never changes, but what it tells us does. Those three steps are also the plan of the whole book: first the meaning of **words**, then the meaning of **sentences**, and finally what speakers mean when they actually **say** something to someone.',
        'Hãy bước lên từng bậc trên bảng. Từ vẫn là từ ấy, nhưng điều nó cho ta biết thì khác đi. Ba bậc này cũng là bố cục của cả cuốn sách: trước hết là nghĩa của **từ**, rồi nghĩa của **câu**, và sau cùng là điều người ta muốn nói khi thật sự **nói ra** với một ai đó.'),

      p('The book was written for fourth-year students of the Faculty of English Linguistics and Literature at the University of Social Sciences and Humanities, Ho Chi Minh City. Its preface is dated 14 December 2006.',
        'Theo lời nói đầu (đề ngày 14-12-2006), giáo trình được soạn cho sinh viên năm thứ tư Khoa Ngữ văn Anh, Trường Đại học Khoa học Xã hội và Nhân văn, Đại học Quốc gia TP. Hồ Chí Minh.', 'iii'),

      h('', 'The four sections', 'Bốn phần của sách'),
      cards([
        { href: 'sem-u1-1', ic: 'compass', en: '1. Introduction', vi: 'Dẫn nhập', body: ['What semantics studies, how it differs from pragmatics, and the three levels at which one word can be analysed.', 'Ngữ nghĩa học nghiên cứu gì, khác ngữ dụng học ở đâu, và ba tầng để phân tích nghĩa của một từ.'], ex: 'Tr. 9–11' },
        { href: 'sem-u2-1', ic: 'puzzle', en: '2. Word meaning', vi: 'Nghĩa của từ', body: ['Semantic features and fields, sense and reference, figures of speech, and the relations between words: hyponymy, synonymy, antonymy, homonymy and polysemy.', 'Nét nghĩa và trường từ vựng, nghĩa và sở chỉ, các hình thái tu từ, và quan hệ giữa các từ: bao nghĩa, đồng nghĩa, trái nghĩa, đồng âm, đa nghĩa.'], ex: 'Tr. 12–90 · 26 bài tập' },
        { href: 'sem-u3-1', ic: 'scale', en: '3. Sentence meaning', vi: 'Nghĩa của câu', body: ['Propositions, sentences and utterances; what makes a sentence true; paraphrase and entailment.', 'Mệnh đề, câu và phát ngôn; điều gì làm một câu đúng; phỏng nghĩa và kéo theo.'], ex: 'Tr. 91–108 · 7 bài tập' },
        { href: 'sem-u4-1', ic: 'messages-square', en: '4. Utterance meaning', vi: 'Nghĩa của phát ngôn', body: ['What a speaker takes for granted, hints at, and does with words: presupposition, implicature, speech acts, politeness and deixis.', 'Điều người nói mặc nhiên coi là đúng, điều họ bóng gió, và việc họ làm bằng lời: tiền giả định, hàm ngôn, hành động ngôn từ, lịch sự và trực chỉ.'], ex: 'Tr. 109–176 · 12 bài tập' },
      ], { min: 270 }),

      h('', 'Two signs used throughout', 'Hai quy ước dùng suốt tab này'),
      html(`<div class="dis"><div class="sd"><b>Viền liền: nói ra</b><span class="en" lang="en">what the words themselves say</span><span class="vi">điều chính câu chữ nói lên</span></div><div class="mt"><b>Viền đứt: muốn nói</b><span class="en" lang="en">what the speaker means by them</span><span class="vi">điều người nói muốn người nghe hiểu</span></div></div>`),
      ul(
        ['Square brackets hold **semantic features**: [+male] means the word has the feature, [−male] that it lacks it, [±male] that both are possible.', 'Ngoặc vuông chứa **nét nghĩa**: [+male] là có nét ấy, [−male] là không có, [±male] là cả hai đều được.'],
        ['‘Single quotation marks’ show an **utterance**, something actually said. *Italics* show a sentence, a phrase or a word taken as an example.', '‘Dấu nháy đơn’ báo hiệu một **phát ngôn**, tức điều thật sự được nói ra. *Italics* (chữ nghiêng) báo hiệu câu, cụm từ hoặc từ được đem ra làm ví dụ.'],
        ['**⇒** reads “entails”, **⇔** “entails and is entailed by”. An asterisk {*} marks something unacceptable.', '**⇒** đọc là “kéo theo”, **⇔** là “kéo theo hai chiều”. Dấu sao {*} đánh dấu chỗ không chấp nhận được.'],
      ),
      tip('Khi phân vân một hiện tượng thuộc phần nào của sách, hãy hỏi: **đang nói về một từ, một câu, hay một lần nói cụ thể của ai đó?** Từ thì tìm ở Section 2, câu ở Section 3, lời nói trong tình huống ở Section 4.', 'Ba bậc thang để tìm bài'),

      h('', 'How to study here', 'Cách học trên trang này'),
      ul(
        ['', '**Đọc hai cột.** Tiếng Anh bên trái (chữ có chân), tiếng Việt bên phải (chữ không chân). Nút **Song ngữ / EN / VI** ở góc trên cho phép ẩn bớt một thứ tiếng để tự kiểm tra.'],
        ['', '**Bấm thử trên bảng tím.** Mỗi bảng là một công cụ nhỏ: đổi tình huống, bật tắt nét nghĩa, lần theo sơ đồ. Bấm sai không sao cả.'],
        ['', '**Làm bài trước, mở đáp án sau.** Cả 45 bài tập trong sách đều có đáp án in ở cuối sách; trang này đưa lại từng câu kèm lời giải bằng tiếng Việt.'],
        ['', '**Chỗ đáp án còn bàn được thì trang này nói rõ.** Nghĩa không phải lúc nào cũng có ranh giới sắc nét; khi có cách trả lời khác cũng hợp lý, bạn sẽ thấy ghi chú ngay dưới đáp án của sách.'],
        ['', '**Ôn cả cuốn trên một trang.** [Tổng kết cả sách](#sem-sum) gom sơ đồ, bảng so sánh, mọi phép thử và hai mươi lăm câu ôn. Cuối trang có [các câu Ngữ nghĩa trong bốn đề thi thật](#sem-sum-h10).'],
        ['', '**Tra và thuộc từ.** [Bảng thuật ngữ](#sem-terms) có giải thích và ví dụ, [Thẻ ghi nhớ](#sem-cards) để tự kiểm tra, [Danh sách Anh – Việt](#sem-words) đủ mọi từ sách đã dịch, [Bảng ký hiệu](#sem-sym) giải nghĩa từng dấu.'],
      ),
      h('', 'What to read first', 'Nên học gì trước'),
      p('You can begin right away, without the other two books. Only two places lean on them: structural ambiguity uses the tree diagrams of [English Syntax](#syntax), and homonymy meets again some examples from [English Morphology](#morph-u1-exb-ex10).',
        'Bạn có thể bắt đầu ngay, không cần học hai cuốn kia trước. Chỉ có hai chỗ dựa vào chúng: phần mơ hồ về cấu trúc dùng sơ đồ cây của [Cú pháp học](#syntax), và phần đồng âm gặp lại vài ví dụ ở [Hình thái học](#morph-u1-exb-ex10).'),
    ],
  });
})();
