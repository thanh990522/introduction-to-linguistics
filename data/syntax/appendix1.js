/* Công cụ ôn tập của sách Cú pháp (1): đề cương ôn thi, tổng kết cả sách. */
(function () {
  const { p, lead, h, h3, ul, tb, cards, tip, more, sum, w, ex, map, st, nm } = LX.B;
  const page = (o) => LX.page('syntax', { unit: 'tools', crumb: 'Công cụ ôn tập', ...o });
  const at = (id, t) => `<span class="nw">[${t}](#syntax-${id})</span>`;
  /* liên kết sang bài học ở tab Ngữ nghĩa học */
  const se = (id, t) => `<span class="nw">[${t}](#sem-${id})</span>`;
  const own = 'câu hỏi thêm, ngoài sách';

  /* =============== Đề cương ôn thi =============== */
  page({
    id: 'plan', nav: 'Đề cương ôn thi', short: 'Đề cương', en: 'The examination outline', vi: 'Đề cương ôn thi, đánh dấu từng mục', pg: 'viii, x–xi',
    meta: 'Các ô đã đánh dấu được lưu trên máy của bạn',
    blocks: [
      lead('The book opens with the official outline for the entrance examination. Here it becomes a checklist.', 'Đầu sách in đề cương thi tuyển sinh. Ở đây đề cương ấy thành một danh sách để bạn đánh dấu.'),

      h('1', 'What the examination covers', 'Kỳ thi gồm những gì?', 'viii'),
      p('The subject is called *Linguistics*, for the Master’s programme in TESOL. It has three parts, answered in one sitting.', 'Môn thi cơ sở tên là *Linguistics* ‘Ngôn ngữ học’, dành cho cao học chuyên ngành Giảng dạy tiếng Anh. Môn này có ba phần, làm trong cùng một buổi.'),
      cards([
        { ic: 'message-circle', en: 'Semantics', vi: 'Ngữ nghĩa', body: ['How English expresses meaning in words and in sentences. How kinds of meaning are related. How words shift their meaning. How language is used in social interaction.', 'Cách tiếng Anh biểu đạt nghĩa ở cấp độ từ và câu. Quan hệ giữa các loại nghĩa. Sự chuyển nghĩa của từ. Cách dùng ngôn ngữ trong giao tiếp xã hội.'] },
        { ic: 'network', en: 'Syntax', vi: 'Cú pháp', body: ['Word classes. Grammatical relations. Types of phrases, clauses and sentences.', 'Từ loại. Quan hệ ngữ pháp. Các loại cụm từ, mệnh đề và câu.'] },
        { ic: 'file-pen', en: 'Academic writing', vi: 'Viết luận học thuật', body: ['An essay of 250–300 words on an issue of second language teaching and learning.', 'Một bài luận 250–300 từ về một vấn đề dạy và học ngôn ngữ thứ hai.'] },
      ], { min: 260 }),

      h('2', 'What the four sample tests asked', 'Bốn đề mẫu đã hỏi những gì?', '178–196'),
      p('This table is counted from the four tests in Section 4. Tap a question to open it with its key.', 'Bảng này đếm từ bốn đề in ở Section 4. Bấm vào một câu để mở câu ấy kèm đáp án.'),
      tb({ cap: 'Phần Cú pháp', head: ['Dạng câu hỏi', 'Đề 1 (2000)', 'Đề 2', 'Đề 3 (2003)', 'Đề 4', 'Ôn ở'], rows: [
        ['Ngữ pháp miêu tả hay quy phạm', at('u4-1-s1', 'Câu 1'), '', '', at('u4-4-s1', 'Câu 1'), at('u4-1-s1', 'lời giải Đề 1')],
        ['Cấu trúc sâu, cấu trúc bề mặt', at('u4-1-s1', 'Câu 1'), '', '', '', at('u3-12', 'mục 39')],
        ['Từ loại, vị trí, chức năng', at('u4-1-s2', 'Câu 2'), '', at('u4-3-s2', 'Phần 2'), '', at('u1-2', 'mục 2.2.1') + ', ' + at('u1-3', '2.2.2')],
        ['Thành tố, phân tích IC', at('u4-1-s3', 'Câu 3'), '', at('u4-3-s1', 'Phần 1'), '', at('u3-2', 'mục 21–25') + ', ' + at('u3-11', '37')],
        ['Mơ hồ cấu trúc, vẽ hai cây', '', at('u4-2-s4', 'Câu 4'), '', at('u4-4-s2', 'Câu 2'), at('u3-6', 'mục 33') + ', ' + at('u3-10', '36')],
        ['Hai câu trông giống nhau', '', at('u4-2-s3', 'Câu 3'), '', at('u4-4-s3', 'Câu 3'), at('u3-8', 'mục 34') + ', ' + at('u3-9', '35')],
        ['Mệnh đề lồng, mệnh đề danh ngữ', '', at('u4-2-s1', 'Câu 1'), at('u4-3-s5', 'Phần 5'), '', at('u2-12', 'mục 17')],
        ['Cụm tính từ', '', at('u4-2-s2', 'Câu 2'), at('u4-3-s3', 'Phần 3'), '', at('u3-3', 'mục 26–29')],
        ['Loại động từ và câu bị động', '', '', at('u4-3-s4', 'Phần 4'), '', at('u2-9', 'mục 11.7')],
      ] }),
      tb({ cap: 'Phần Ngữ nghĩa và phần Viết', head: ['Dạng câu hỏi', 'Đề 1 (2000)', 'Đề 2', 'Đề 3 (2003)', 'Đề 4', 'Ôn ở'], rows: [
        ['Nét nghĩa', at('u4-1-m1', 'Câu 1a'), at('u4-2-m1', 'Câu 1'), '', '', se('u2-1', 'Ngữ nghĩa 2.1')],
        ['Tiền giả định', at('u4-1-m1b', 'Câu 1b'), at('u4-2-m3', 'Câu 3'), '', at('u4-4-m1', 'Câu 1'), se('u4-1', 'Ngữ nghĩa 4.1')],
        ['Đồng nghĩa, đa nghĩa, bao nghĩa', at('u4-1-m2', 'Câu 2'), at('u4-2-m2', 'Câu 2'), at('u4-3-m3', 'Phần 3'), '', se('u2-9', 'Ngữ nghĩa 2.9') + ', ' + se('u2-10', '2.10') + ', ' + se('u2-13', '2.13')],
        ['Hình thái tu từ', at('u4-1-m2', 'Câu 2'), at('u4-2-m4', 'Câu 4'), at('u4-3-m3', 'Phần 3'), at('u4-4-m2', 'Câu 2'), se('u2-5', 'Ngữ nghĩa 2.8')],
        ['Hành động ngôn từ', at('u4-1-m3', 'Câu 3'), at('u4-2-m5', 'Câu 5'), at('u4-3-m4', 'Phần 4'), at('u4-4-m3', 'Câu 3'), se('u4-8', 'Ngữ nghĩa 4.4')],
        ['Nghĩa, sở chỉ, nghĩa liên tưởng', '', '', at('u4-3-m1', 'Phần 1') + ', ' + at('u4-3-m2', '2'), '', se('u2-3', 'Ngữ nghĩa 2.5') + ', ' + se('u2-4', '2.6')],
        ['Từ thay (*proforms*)', '', '', '', at('u4-4-m1', 'Câu 1'), at('u3-11', 'mục 37')],
        ['Bài viết: số từ', at('u4-1-w', '300–350'), at('u4-2-w', '300–350'), at('u4-3-w', 'không ghi'), at('u4-4-w', '250–300'), '[mục 5 trang này](#syntax-plan-h5)'],
      ] }),
      tip('**Hình thái tu từ** và **hành động ngôn từ** có mặt ở cả bốn đề. **Tiền giả định** có ở ba đề. Bên cú pháp, dạng nào cũng quay về một việc: chỉ ra cụm này gắn vào đâu, rồi chứng minh bằng phép thử.', 'Dạng nào gặp nhiều nhất?'),

      h('3', 'Syntax checklist', 'Danh sách ôn Cú pháp', 'xi'),
      p('The items below follow the printed outline *English Syntax*.', 'Các mục dưới đây theo đúng đề cương *English Syntax* in ở trang xi.'),
      w('todo', { id: 'syn', groups: [
        { en: 'Introduction', vi: 'Dẫn nhập', items: [
          ['syn1', 'What syntax is', 'Cú pháp là gì', at('u3-13', 'mục 41')],
          ['syn2', 'Traditional grammar, structural grammar, transformational grammar', 'Ngữ pháp truyền thống, ngữ pháp cấu trúc, ngữ pháp cải biến', '[mục 7 trang này](#syntax-plan-h7)'],
          ['syn3', 'Five signals: word order, prosody, function words, inflections, derivational contrast', 'Năm tín hiệu: trật tự từ, ngôn điệu, hư từ, biến tố, đối lập phái sinh', at('u3-13', 'mục 40')],
        ] },
        { en: 'Word classes', vi: 'Từ loại', items: [
          ['wc1', 'Open classes: nouns, verbs, adjectives, adverbs', 'Lớp mở: danh từ, động từ, tính từ, trạng từ', at('u1-1', 'mục 1–2') + ', ' + at('u1-2', '2.2.1') + ', ' + at('u1-3', '2.2.2')],
          ['wc2', 'Closed classes: pronouns, numerals, determiners, prepositions, conjunctions', 'Lớp đóng: đại từ, số từ, từ hạn định, giới từ, liên từ', at('u1-4', 'mục 2.3')],
        ] },
        { en: 'Immediate constituents', vi: 'Thành tố trực tiếp', items: [
          ['ic1', 'Cutting a sentence into immediate constituents', 'Cắt câu thành các thành tố trực tiếp', at('u3-2', 'mục 21–25')],
          ['ic2', 'Four structures: modification, predication, complementation, coordination', 'Bốn kiểu cấu trúc: bổ nghĩa, chủ–vị, bổ túc, đẳng lập', at('u3-1', 'mục 20')],
          ['ic3', 'Endocentric and exocentric constructions', 'Cấu trúc nội tâm và cấu trúc ngoại tâm', at('u3-1', 'mục 19')],
        ] },
        { en: 'Phrases', vi: 'Các loại cụm từ', items: [
          ['ph1', 'Pre-modification of nouns: identifier, numeral or quantifier, adjective, noun modifier', 'Bổ nghĩa trước danh từ: từ hạn định, số từ hoặc từ chỉ lượng, tính từ, danh từ', at('u2-3', 'mục 8.1–8.4') + ', ' + at('u2-4', '8.5–8.9')],
          ['ph2', 'Post-modification of nouns: relative clauses, non-finite clauses, prepositional phrases', 'Bổ nghĩa sau danh từ: mệnh đề quan hệ, mệnh đề không hữu hạn, cụm giới từ', at('u2-5', 'mục 9–10')],
          ['ph3', 'Verb phrases: classes of verbs', 'Cụm động từ: các lớp động từ', at('u2-6', 'mục 11.1–2') + ', ' + at('u2-7', '11.3–4') + ', ' + at('u2-8', '11.5–6') + ', ' + at('u2-9', '11.7–8')],
          ['ph4', 'Verb phrases: tense, aspect, mood, voice', 'Cụm động từ: thì, thể, thức, dạng', '[mục 7 trang này](#syntax-plan-h7)'],
          ['ph5', 'Adjective phrases, adverb phrases, prepositional phrases', 'Cụm tính từ, cụm trạng từ, cụm giới từ', at('u2-1', 'mục 3–5') + ', ' + at('u3-3', '26–29') + ', ' + at('u3-4', '30')],
        ] },
        { en: 'Clauses', vi: 'Mệnh đề', items: [
          ['cl1', 'Structures and types of clauses', 'Cấu trúc và các loại mệnh đề', at('u2-10', 'mục 12–14') + ', ' + at('u2-12', '17')],
          ['cl2', 'Dependent clauses', 'Mệnh đề phụ thuộc', at('u2-11', 'mục 15–16') + ', ' + at('u2-13', '17.3.1.2') + ', ' + at('u2-14', '17.3.1.3–6') + ', ' + at('u2-15', '17.3.2–17.4')],
        ] },
        { en: 'Rules', vi: 'Quy tắc', items: [
          ['ru1', 'Phrase structure rules and transformational rules', 'Quy tắc cấu trúc cụm từ và quy tắc cải biến', at('u3-12', 'mục 38–39')],
        ] },
      ] }),

      h('4', 'Semantics checklist', 'Danh sách ôn Ngữ nghĩa', 'x'),
      p('This book prints the Semantics outline but teaches Semantics only through the keys of Section 4. The author treats the subject in full in another book, which has its own tab on this site. Each line below points to the lessons first, then to the test questions.', 'Sách này in đề cương Ngữ nghĩa, nhưng chỉ bàn tới Ngữ nghĩa qua đáp án của Section 4. Tác giả viết riêng một cuốn về môn này; cuốn đó có tab [Ngữ nghĩa học](#sem). Mỗi dòng dưới đây trỏ tới bài học trước, rồi tới câu trong đề thi.'),
      w('todo', { id: 'sem', groups: [
        { en: 'Word meaning', vi: 'Nghĩa của từ', items: [
          ['m1', 'I. Semantic properties and semantic fields', 'Nét nghĩa và trường từ vựng', se('u2-1', 'mục 2.1') + ', ' + se('u2-2-h2', '2.3') + ' · ' + at('u4-1-m1', 'Đề 1') + ', ' + at('u4-2-m1', 'Đề 2')],
          ['m2', 'II. Reference and sense', 'Sở chỉ và nghĩa', se('u2-3', 'mục 2.5') + ' · ' + at('u4-3-m1', 'Đề 3')],
          ['m3', 'III. Denotation and connotation', 'Nghĩa sở thị và nghĩa liên tưởng', se('u2-4', 'mục 2.6') + ' · ' + at('u4-3-m2', 'Đề 3')],
          ['m4', 'IV. Taxonomy: hypernyms and hyponyms', 'Phân cấp nghĩa: thượng danh và hạ danh', se('u2-9', 'mục 2.9') + ' · ' + at('u4-3-m3', 'Đề 3')],
          ['m5', 'V. Primary sense and secondary senses (polysemy)', 'Nghĩa nguyên cấp và nghĩa thứ cấp (tính đa nghĩa)', se('u2-4-h3', 'mục 2.7') + ', ' + se('u2-13', '2.13') + ' · ' + at('u4-1-m2', 'Đề 1') + ', ' + at('u4-3-m3', 'Đề 3')],
          ['m6', 'Figurative senses: metaphor, simile, metonymy, synecdoche, euphemism, hyperbole, litotes', 'Nghĩa bóng: ẩn dụ, tỷ dụ, hoán dụ, cải dung, nói khéo, nói khoa trương, nói giảm', se('u2-5', 'mục 2.8') + ', ' + se('u2-8', 'bài tập 8') + ' · ' + at('u4-1-m2', 'Đề 1') + ', ' + at('u4-2-m4', 'Đề 2') + ', ' + at('u4-3-m3', 'Đề 3') + ', ' + at('u4-4-m2', 'Đề 4')],
          ['m7', 'Sound patterns: alliteration, assonance, consonance', 'Phép điệp âm: lặp phụ âm đầu, lặp nguyên âm, lặp phụ âm cuối', se('u2-7-h5', 'ô “ngoài sách” ở mục 2.8.9')],
          ['m8', 'VI. Synonymy and antonymy', 'Đồng nghĩa và trái nghĩa', se('u2-10', 'mục 2.10') + ', ' + se('u2-11', '2.11') + ' · ' + at('u4-1-m2', 'Đề 1') + ', ' + at('u4-2-m2', 'Đề 2') + ', ' + at('u4-3-m3', 'Đề 3')],
          ['m9', 'VII. Homonyms (homophones and homographs), acronyms, anomaly', 'Từ đồng âm đồng tự, từ đồng âm, từ đồng tự; từ viết tắt chữ đầu; tính bất thường về nghĩa', se('u2-12', 'mục 2.12') + ', ' + se('u2-15', '2.15') + ' · <span class="nw">[Hình thái học, mục 3.2](#morph-u4-4)</span>'],
        ] },
        { en: 'Speech acts', vi: 'VIII. Hành động ngôn từ', items: [
          ['s1', 'Propositions, utterances, sentences', 'Mệnh đề, phát ngôn, câu', se('u3-1', 'mục 3.1')],
          ['s2', 'Performative sentences', 'Câu hành ngôn', se('u4-11', 'mục 4.5')],
          ['s3', 'Presuppositions and implicatures', 'Tiền giả định và hàm ngôn', se('u4-1', 'mục 4.1') + ', ' + se('u4-5', '4.2') + ', ' + se('u4-7-h2', '4.3') + ' · ' + at('u4-1-m1b', 'Đề 1') + ', ' + at('u4-2-m3', 'Đề 2') + ', ' + at('u4-4-m1', 'Đề 4')],
          ['s4', 'Felicity conditions', 'Điều kiện hữu hiệu', se('u4-10-h2', 'mục 4.4.6')],
          ['s5', 'Speech events: deixis of time, place and person', 'Sự kiện lời nói: trực chỉ thời gian, nơi chốn và người', se('u4-13', 'mục 4.7')],
          ['s6', 'Pragmatic meaning', 'Nghĩa ngữ dụng', se('u1-1', 'mục 1.2') + ', ' + se('u4-8', '4.4') + ' · ' + at('u4-2-m5', 'Đề 2') + ', ' + at('u4-3-m4', 'Đề 3')],
          ['s7', 'Maxims of conversation and of politeness', 'Phương châm hội thoại và phương châm lịch sự', se('u4-6', 'mục 4.2.4') + ', ' + se('u4-12', '4.6')],
        ] },
      ] }),

      h('5', 'Essay topics from the tests', 'Bảy đề viết đã ra', '179–194'),
      tb({ head: ['Đề', 'Topic', 'Đề bài', 'Trên trang này'], cls: 'k1', rows: [
        ['Đề 1', '*Should all errors made by foreign language learners be corrected at any cost?*', 'Có nên sửa mọi lỗi của người học ngoại ngữ bằng mọi giá không?', at('u4-1-w', 'xem lời giải')],
        ['Đề 1', '*Games can help to learn a foreign language.*', 'Trò chơi có thể giúp học ngoại ngữ.', at('u4-1-w', 'xem lời giải')],
        ['Đề 2', '*How can you help your students to enlarge their vocabulary?*', 'Bạn giúp học trò mở rộng vốn từ bằng cách nào?', at('u4-2-w', 'xem lời giải')],
        ['Đề 2', '*Is it true that one who is good at English grammar can write well in English?*', 'Có đúng là ai giỏi ngữ pháp tiếng Anh thì viết tiếng Anh hay không?', at('u4-2-w', 'xem lời giải')],
        ['Đề 3', '*Are you for or against the idea that the Communicative Approach greatly expands the notion of communicative competence?*', 'Bạn tán thành hay phản đối ý kiến rằng Đường hướng Giao tiếp mở rộng rất nhiều khái niệm năng lực giao tiếp? (đề gốc là một câu trích dài)', at('u4-3-w', 'xem lời giải')],
        ['Đề 4', '*English and employment opportunities*', 'Tiếng Anh và cơ hội việc làm (đề gốc là một câu trọn vẹn)', at('u4-4-w', 'xem lời giải')],
        ['Đề 4', '*Advantages and disadvantages in teaching English to adult learners*', 'Thuận lợi và khó khăn khi dạy tiếng Anh cho người lớn', at('u4-4-w', 'xem lời giải')],
      ] }),

      h('6', 'The reading list of the outline', 'Sách nên đọc, theo đề cương', 'viii, xi'),
      tb({ head: ['Tài liệu', 'Đọc phần nào', 'Cho chủ đề'], rows: [
        ['Jackson, H. (1980). *Analyzing English*', 'chương 1–2', 'dẫn nhập; lớp từ mở và lớp từ đóng'],
        ['', 'chương 3', 'cụm danh từ'],
        ['', 'chương 4', 'cụm động từ: thì, thể, thức, dạng'],
        ['', 'chương 5', 'cụm tính từ, cụm trạng từ, cụm giới từ'],
        ['', 'chương 6 và 7', 'mệnh đề'],
        ['Francis, W. N. (1958). *The Structure of American English*', 'chương 5', 'dẫn nhập; năm tín hiệu của cấu trúc cú pháp (tr. 234)'],
        ['', 'chương 6', 'thành tố trực tiếp; bốn kiểu cấu trúc'],
        ['Heatherington. “The Grammar of English”, trong Clark et al. (1981)', 'tr. 329–342', 'dẫn nhập'],
        ['Jacobs & Rosenbaum. “What do native speakers know about their language?”, trong Clark et al. (1981)', 'tr. 343–349', 'dẫn nhập'],
        ['Fromkin et al. (1990). *An Introduction to Language*', 'chương 6', 'thành tố trực tiếp'],
        ['', 'chương 5', 'quy tắc cấu trúc cụm từ và quy tắc cải biến'],
        ['Nida, E. A. (1966)', 'chương 1', 'thành tố trực tiếp; cấu trúc nội tâm, ngoại tâm'],
        ['Lyons, J. (bản dịch)', 'tr. 368–370', 'cấu trúc nội tâm, ngoại tâm'],
        ['Hurford, J. R. & Heasley, B. (1984). *Semantics: A Course Book*', 'cả cuốn', 'ngữ nghĩa'],
        ['Jordan, R. R. (1990). *Academic Writing Course*', 'cả cuốn', 'viết luận'],
        ['Kaplan, J. P. (1989). *English Grammar: Principles and Facts*', 'cả cuốn', 'cú pháp'],
      ] }),

      h('7', 'Two items the book does not teach', 'Hai mục có trong đề cương mà sách không giảng riêng'),
      more('Đề cương trang xi có ghi *Traditional grammar — Structural grammar — Transformational grammar*, nhưng thân sách không có mục nào giải thích ba tên gọi này. Tóm tắt như sau:', { title: 'Ba trường phái ngữ pháp', src: 'tóm lược của trang web; tác phẩm tiêu biểu: Bloomfield 1933 (*Language*), Chomsky 1957 (*Syntactic Structures*)' }),
      tb({ head: ['Trường phái', 'Nhìn ngôn ngữ thế nào?', 'Dấu vết trong sách này'], rows: [
        [nm('traditional', 'truyền thống'), 'Lấy khuôn từ ngữ pháp Hy Lạp và La-tinh. Định nghĩa từ loại bằng **ý nghĩa** (“danh từ là tên của người, vật…”). Hay đặt luật đúng, sai.', 'Cách phân loại theo nghĩa của House & Harman, ' + at('u1-1', 'mục 2.2') + '; sơ đồ Reed–Kellogg, ' + at('u3-1', 'mục 18')],
        [nm('structural', 'cấu trúc'), 'Ghi lại ngôn ngữ như người ta dùng. Dựa vào **hình thức và vị trí**, không dựa vào nghĩa. Công cụ chính: phép thay thế và phép cắt thành tố trực tiếp.', 'Phân loại theo hình thức và vị trí, ' + at('u1-2', 'mục 2.2.1') + '–' + at('u1-3', '2.2.2') + '; phân tích IC, ' + at('u3-2', 'mục 21–25') + '; năm tín hiệu, ' + at('u3-13', 'mục 40')],
        [nm('transformational', 'cải biến'), 'Tìm **hệ quy tắc** mà người bản ngữ nắm trong đầu: quy tắc cấu trúc cụm từ dựng cấu trúc sâu, phép cải biến biến nó thành cấu trúc bề mặt.', 'Bốn phép thử cụm từ, ' + at('u3-11', 'mục 37') + '; quy tắc và hai tầng cấu trúc, ' + at('u3-12', 'mục 38–39')],
      ] }),
      more('Đề cương giao phần *tense, aspect, mood, voice* cho chương 4 của Jackson (1980). Sách này chỉ bàn về **lớp** động từ và câu bị động. Bốn phạm trù ấy hỏi bốn câu khác nhau về cùng một động từ:', { title: 'Thì, thể, thức, dạng', src: 'Quirk et al. 1985, chương 3–4' }),
      tb({ head: ['Phạm trù', 'Hỏi điều gì?', 'Gồm có', 'Ví dụ với *write* ‘viết’'], rows: [
        [nm('tense', 'thì'), 'Việc ấy ở **lúc nào**?', 'hiện tại, quá khứ (tiếng Anh chỉ đánh dấu hai thì này ngay trên động từ)', '*She writes.* Cô ấy viết.<br>*She wrote.* Cô ấy đã viết.'],
        [nm('aspect', 'thể'), 'Việc ấy **đang dở** hay **đã xong**?', 'tiếp diễn: *be* + *–ing*; hoàn thành: *have* + phân từ quá khứ', '*She is writing.* Cô ấy đang viết.<br>*She has written.* Cô ấy đã viết xong.'],
        [nm('mood', 'thức'), 'Người nói coi đó là **sự thật, mệnh lệnh** hay **điều mong muốn**?', 'trình bày, mệnh lệnh, giả định', '*She writes.* Cô ấy viết.<br>*Write!* Viết đi!<br>*I suggest that she write.* Tôi đề nghị cô ấy viết.'],
        [nm('voice', 'dạng'), 'Chủ ngữ **làm** hay **chịu** hành động?', 'chủ động, bị động', '*She wrote the letter.* Cô ấy viết lá thư.<br>*The letter was written.* Lá thư được viết ra.'],
      ] }),
      sum(
        ['Three parts, one sitting: Semantics, Syntax, an essay.', 'Ba phần, một buổi: Ngữ nghĩa, Cú pháp, một bài luận.'],
        ['Tick a box only when you can explain the item aloud with an example of your own.', 'Chỉ đánh dấu một mục khi bạn nói lại được thành lời, kèm một ví dụ tự nghĩ ra.'],
      ),
    ],
  });

  /* =============== Tổng kết =============== */
  page({
    id: 'sum', nav: 'Tổng kết cả sách', short: 'Tổng kết', en: 'The whole book on one page', vi: 'Cả cuốn sách trên một trang', pg: '1–177',
    meta: 'Dùng để ôn nhanh',
    blocks: [
      lead('Three questions run through the book: what kind of word is this, what kind of phrase does it build, and what does that phrase do?', 'Cả cuốn sách xoay quanh ba câu hỏi: đây là loại từ gì, nó dựng nên cụm gì, và cụm ấy làm việc gì?'),
      map('Sơ đồ cả cuốn sách', { en: 'A sentence', vi: 'một câu', kids: [
        { k: 'b', en: '1. Word classes', vi: 'mỗi từ thuộc loại nào?', kids: [
          { en: 'By form', vi: 'xem đuôi: 2 – 4 – 2 – 2', x: 'assist | –ance' },
          { en: 'By position', vi: 'xem chỗ ngồi: nominal, verbal, adjectival, adverbial', x: 'the Monday washing' },
        ] },
        { k: 'd', en: '2. Phrases, clauses, sentences', vi: 'từ dựng nên cụm nào?', kids: [
          { en: 'Noun phrases', vi: 'DET + các tầng N’ + phần đứng sau', x: 'the lonely man' },
          { en: 'Verb classes', vi: 'sáu lớp, đếm phần bắt buộc', x: 'give · make · glance at' },
          { en: 'Clauses', vi: 'hữu hạn hay không, lồng hay phụ', x: 'that … / to … / –ing' },
        ] },
        { k: 'p', en: '3. Grammatical relations', vi: 'cụm ấy làm việc gì, gắn vào đâu?', kids: [
          { en: 'Four structures', vi: 'bổ nghĩa ⇒, bổ túc ⇔, đẳng lập, chủ–vị' },
          { en: 'Constituents', vi: 'Thay – Ghép – Dời – Chỉ' },
          { en: 'Ambiguity', vi: 'một chuỗi từ, hai cây', x: 'more exciting ideas' },
          { en: 'Rules', vi: 'cấu trúc sâu → cải biến → cấu trúc bề mặt' },
        ] },
        { k: 'x', en: '4. Sample tests', vi: 'bốn đề thi thật' },
      ] }),

      h('1', 'Analysing any sentence, step by step', 'Phân tích một câu bất kỳ, từng bước'),
      p('The sentence below joins two examples of the book: *the nuclear scientist from Germany* and *They gave Steven a prize*. Draw it on paper first, then press the button under the tree to compare.',
        'Câu dưới đây ghép từ hai ví dụ của sách: *the nuclear scientist from Germany* (tr. 33) và *They gave Steven a prize* (tr. 44). Hãy tự vẽ ra giấy trước, rồi bấm **Vẽ từng bước** để so.'),
      st({ en: 'The nuclear scientist from Germany gave Steven a prize yesterday.', vi: 'Hôm qua nhà khoa học hạt nhân người Đức trao cho Steven một giải thưởng.',
        t: '(S (NP1 (NP2 (DET (ART The)) (N\'1 (AP2 (A nuclear)) (N\'2 (headN scientist)))) (AP1 (PP (P from) (NP3 (PropN Germany))))) (VP1 (VP2 (Vgrp:ditrans^ gave) (NP4:iO (PropN Steven)) (NP5:dO (DET (ART a)) (N\'3 (headN prize)))) (AdvP:opA_of_Time (Adv yesterday.))))' }),
      tb({ cap: 'Tám bước, câu nào cũng dùng được', head: ['Bước', 'Làm gì', 'Với câu này', 'Xem lại'], rows: [
        ['1', 'Đếm động từ có chủ ngữ để biết có mấy **mệnh đề**', 'một động từ *gave*: một mệnh đề, câu đơn', at('u2-12', 'mục 17')],
        ['2', 'Cắt nhát đầu: **NP | VP**. Thử thay cả chủ ngữ bằng một đại từ', '*The nuclear scientist from Germany* | *gave … yesterday*; thay được bằng *He*', at('u3-2', 'mục 23')],
        ['3', '**Bỏ thử, dời thử** từng phần sau động từ để tách trạng ngữ tuỳ ý', '*Yesterday* bỏ được, dời lên đầu câu được: opA, treo ở tầng VP₁', at('u2-7', 'mục 11.4')],
        ['4', 'Đếm các phần **bắt buộc** còn lại, gọi tên **lớp động từ**', '*Steven* và *a prize*: ai nhận, nhận gì. *Gave* là ditrans', at('u2-9', 'mục 11.7')],
        ['5', 'Gọi tên **chức năng** từng phần, kèm phép thử', '*gave a prize **to** Steven* đúng, vậy *Steven* là iO, *a prize* là dO', at('u2-7', 'mục 11.3')],
        ['6', 'Mở từng cụm danh từ: cắt **bên phải** trước', '*from Germany* bổ nghĩa sau: NP₁ gồm NP₂ và AP₁', at('u2-5', 'mục 9')],
        ['7', 'Rồi cắt **bên trái**: DET một ghế, mỗi phần bổ nghĩa một tầng N’', '*the* | *nuclear* | *scientist*: hai tầng N’', at('u2-3', 'mục 8')],
        ['8', '**Soát lại**: từ nào cũng có nhãn; cụm nào thiếu từ hạn định thì ghi φ, trừ tên riêng và đại từ', '*Germany, Steven* là tên riêng: không vẽ ghế DET', at('u2-3', 'mục 8.1.4')],
      ] }),

      h('2', 'Six verb classes on one page', 'Sáu lớp động từ trên một trang', '57–59'),
      tb({ head: ['Lớp', 'Khuôn câu', 'Ví dụ của sách', 'Thử nhanh', 'Bị động'], rows: [
        [nm('intensive', 'động từ nối'), 'S V sC', '*The reason was simple.*<br>Lý do thật đơn giản.', 'chủ ngữ **=** phần sau', 'không'],
        [nm('complex transitive', 'ngoại động từ phức'), 'S V dO oC', '*He called her an angel.*<br>Anh ấy gọi cô là thiên thần.', 'tân ngữ **=** phần sau: *she is an angel*', 'có'],
        [nm('ditransitive', 'ngoại động từ kép'), 'S V iO dO<br>S V dO *to / for* iO', '*I gave Esther a present.*<br>Tôi tặng Esther một món quà.', 'có **người nhận**; đổi sang *to / for* được', 'có'],
        [nm('monotransitive', 'ngoại động từ đơn'), 'S V dO (obA)', '*I’ve seen that film.*<br>Tôi xem phim ấy rồi.', 'đúng một tân ngữ, là người hay vật **khác** chủ ngữ', 'có; loại đi với predC thì không'],
        [nm('prepositional', 'động từ giới từ'), 'S V prepO<br>S V dO prepO', '*Max glanced at the falling acrobat.*<br>Max liếc nhìn người diễn viên nhào lộn đang rơi.', 'giới từ do **động từ** chọn; hỏi bằng *what / who*', 'một số có'],
        [nm('intransitive', 'nội động từ'), 'S V (obA)', '*He turned up.*<br>Anh ấy đã tới.', 'không tân ngữ, không bổ ngữ', 'không'],
      ] }),
      tip('**Đếm người trong cảnh.** Một mình: nội động từ. Một mình soi gương: động từ nối. Hai người: ngoại động từ đơn. Hai người, người sau soi gương: ngoại động từ phức. Trao quà cho nhau: ngoại động từ kép. Có giới từ dắt tay: động từ giới từ.', 'Sáu lớp trong một cảnh'),

      h('3', 'Complement or modifier?', 'Bổ ngữ hay phần bổ nghĩa?'),
      p('The same question comes back with every kind of head. A complement is required by its head (⇔). A modifier is only allowed (⇒).', 'Câu hỏi này lặp lại với mọi loại trung tâm. Bổ ngữ là phần mà trung tâm **đòi phải có** (⇔). Phần bổ nghĩa chỉ là phần **được phép có** (⇒).'),
      tb({ head: ['Trung tâm', 'Bổ ngữ', 'Phần bổ nghĩa', 'Phép thử', 'Xem lại'], rows: [
        ['động từ', 'dO, iO, sC, oC, prepO, obA<br>*They blamed **the fire on the gardener**.*<br>Họ đổ lỗi vụ cháy cho người làm vườn.', 'opA<br>*Phil sunbathed **beside a stream**.*<br>Phil tắm nắng bên bờ suối.', 'bỏ thử, dời thử', at('u2-2', 'mục 6.2')],
        ['danh từ', 'nC: nội dung của danh từ<br>*the rumour **that Ed’s wife falls in love with his brother***', 'cho biết cái nào<br>*the man **in the iron mask***', 'đổi *that* thành *which*: được thì là phần bổ nghĩa', at('u2-5', 'mục 10')],
        ['tính từ', '*fond **of music***', '***very** happy*', 'để tính từ đứng một mình sau *be*', at('u3-3', 'mục 28')],
        ['giới từ', 'prepC: lúc nào cũng phải có<br>*in **the engine room***', 'sách không xét', 'giới từ không đứng một mình được', at('u2-14', 'mục 17.3.1.6')],
      ] }),

      h('4', 'Dependent clauses on one page', 'Mệnh đề phụ thuộc trên một trang'),
      tb({ head: ['Loại', 'Làm việc của', 'Hữu hạn', 'Không hữu hạn', 'Thử thay bằng'], rows: [
        [nm('nominal', 'danh ngữ'), 'danh từ: chủ ngữ, tân ngữ, bổ ngữ', '***That the problems are immense** is obvious.*<br>Rõ ràng là các vấn đề ấy rất lớn.', '*Peter enjoys **playing football**.*<br>Peter thích chơi bóng đá.', '*it, this*'],
        [nm('adjectival', 'tính ngữ'), 'tính từ: nằm trong cụm danh từ', '*the boy **who was standing near the gate***<br>cậu bé đang đứng gần cổng', '*the car **coming down the road***<br>chiếc xe đang chạy tới', 'một tính từ'],
        [nm('adverbial', 'trạng ngữ'), 'trạng từ: khi nào, vì sao, để làm gì', '*I have been working here **since I graduated**.*<br>Tôi làm ở đây từ khi tốt nghiệp.', '*She locked the door **so as to prevent any more intrusions**.*<br>Cô ấy khoá cửa để ngăn không cho ai đột nhập nữa.', '*then, so, there*'],
      ] }),
      ul(
        ['**Embedded** clauses are walls: take one away and the sentence falls. **Subordinate** clauses are porches: take one away and it stands.', '**Mệnh đề lồng** là tường chịu lực: bỏ đi là câu sập. **Mệnh đề phụ** là mái hiên: bỏ đi câu vẫn đứng.'],
        ['One clause makes a **simple** sentence, equal clauses a **compound** one, unequal clauses a **complex** one, and both together a **compound–complex** one.', 'Một mệnh đề là **câu đơn**, các mệnh đề ngang hàng là **câu ghép**, không ngang hàng là **câu phức**, có cả hai là **câu ghép – phức**.'],
      ),

      h('5', 'Every test in one place', 'Gom mọi phép thử vào một chỗ'),
      tb({ head: ['Muốn biết …', 'Hãy thử', 'Ví dụ', 'Xem lại'], rows: [
        ['có phải một thành tố không', '**Thay – Ghép – Dời – Chỉ**', '*Old Sam sunbathed …* → *He sunbathed …*', at('u3-11', 'mục 37.2')],
        ['trạng ngữ tuỳ ý hay bắt buộc', '**bỏ** thử, **dời** thử', '*Beside a stream, Phil sunbathed.* ✓<br>Bên bờ suối, Phil tắm nắng.', at('u2-7', 'mục 11.4')],
        ['bổ ngữ của chủ ngữ hay tân ngữ', 'đặt **dấu bằng**; chuyển sang bị động', '*Tom = an auctioneer*', at('u3-8', 'mục 34.1')],
        ['hai tân ngữ, hay tân ngữ và bổ ngữ', 'chèn *be* vào giữa', '*her = an angel* ✓, *her = a taxi* ✗', at('u3-9', 'mục 35.3')],
        ['cụm có *to / for* có phải tân ngữ gián tiếp không', 'đưa người nhận lên trước tân ngữ', '{*}*Holden is writing Africa letters.*', at('u3-9', 'mục 35.2')],
        ['tiểu từ hay giới từ', 'dời chữ nhỏ ra **sau** tân ngữ', '*looked the street up* ✓ (tra bản đồ)', at('u3-8', 'mục 34.5')],
        ['mệnh đề *that* là bổ ngữ hay phần bổ nghĩa của danh từ', 'đổi *that* thành *which*', '{*}*the fact which fire burns*', at('u2-5', 'mục 10')],
        ['mệnh đề hữu hạn hay không hữu hạn', 'chuyển câu sang **“hôm qua”**', '*lets him **do** it* → *let him **do** it*', at('u2-10', 'mục 13.1')],
        ['*–ing* trước danh từ: phân từ hay danh động từ', 'đọc “**đang** …” rồi đọc “**để** …”', '*sleeping guard* / *sleeping car*', at('u2-4', 'mục 8.8')],
        ['mệnh đề có làm việc của danh từ không', 'thay bằng *it*', '*I started **it**.*<br>Tôi bắt đầu việc ấy.', at('u2-11', 'mục 16')],
        ['*to* hay *for* khi đổi chỗ hai tân ngữ', 'trao tận tay: *to*; làm giúp: *for*', '*gave … to*, *baked … for*', at('u2-7', 'mục 11.3')],
        ['tiền giả định của một câu (Ngữ nghĩa)', '**phủ định** câu gốc, xem điều gì còn nguyên', '*I didn’t lose my grammar book.*<br>Tôi không làm mất sách ngữ pháp.', at('u4-1-m1b', 'Đề 1')],
      ] }),

      h('6', 'Pairs that are easy to mix up', 'Những cặp dễ nhầm'),
      tb({ head: ['Cặp', 'Hỏi câu này', 'Ví dụ', 'Xem lại'], rows: [
        [nm('form class / positional class', 'loại theo hình thức / theo vị trí'), 'Nhìn **đuôi** hay nhìn **chỗ ngồi**?', '*Monday* luôn là danh từ về hình thức, nhưng trong *the Monday washing* là adjectival', at('u1-1', 'mục 2.2')],
        [nm('phrase / clause', 'cụm từ / mệnh đề'), 'Có **ai làm** (kể cả hiểu ngầm) không?', '*the lonely man* / *Phil sunbathed*', at('u2-1', 'mục 3')],
        [nm('attributive / predicative', 'định ngữ / vị ngữ'), 'Tính từ đứng **trước danh từ** hay **sau động từ nối**?', '*a lonely man* một người đàn ông cô đơn<br>*The man is lonely.* Người đàn ông ấy cô đơn.', at('u2-1', 'mục 5')],
        [nm('NP / N’', 'cụm danh từ / bậc giữa'), 'Đã có **từ hạn định** chưa?', '*the lonely man* / *lonely man*', at('u2-2', 'mục 7')],
        ['*few* / *a few*', 'Có *a* đứng trước không?', '*few* là QA trong N’ / *a few* là **một** từ hạn định', at('u3-5', 'mục 32')],
        [nm('PossCommN / PossNP', 'danh từ sở hữu / cụm danh từ sở hữu'), '*The* đi với danh từ **sau** hay danh từ **trước**?', '*the summer’s roses* / *the book’s cover*', at('u2-4', 'mục 8.6')],
        [nm('participle / gerund', 'phân từ / danh động từ'), '“Đang …” hay “để …”?', '*sleeping guard* / *sleeping car*', at('u2-4', 'mục 8.8')],
        [nm('complement / modifier', 'bổ ngữ / phần bổ nghĩa'), 'Trung tâm **đòi** hay chỉ **cho phép**?', '*belief **in God*** / *man **in the iron mask***', at('u2-5', 'mục 10')],
        [nm('complement clause / relative clause', 'mệnh đề nội dung / mệnh đề quan hệ'), 'Phần sau *that* **đã trọn câu** chưa?', '*the fact that fire burns* / *the shirt that I borrowed*', at('u2-15', 'mục 17.3.2')],
        [nm('embedded / subordinate', 'lồng / phụ'), '**Bỏ đi** câu có sập không?', '*I think that …* / *… since I graduated*', at('u2-10', 'mục 13.3')],
        [nm('ready / eager / easy', 'chủ ngữ ẩn là ai?'), '[E] là **chủ ngữ** hay là **người khác**?', '*The chicken is ready to eat.* hiểu được cả hai', at('u2-15', 'mục 17.3.3')],
        [nm('phrasal verb / verb + PP', 'động từ cụm / động từ + cụm giới từ'), 'Chữ nhỏ **nắm tay ai**?', '*looked up the street* hiểu được cả hai', at('u3-8', 'mục 34.5')],
        [nm('Means / Instrument', 'phương tiện / công cụ'), '**Đường lối** hay **món đồ** cầm tay?', '*by bus* / *with a razor blade*', at('u3-4', 'mục 30.2')],
        [nm('Purpose / Result', 'mục đích / kết quả'), '**Cố ý** hay **tự nhiên thành**?', '*so as to prevent …* / *so much that …*', at('u3-4', 'mục 30.2')],
        [nm('endocentric / exocentric', 'nội tâm / ngoại tâm'), 'Có phần nào **đại diện** cho cả cụm được không?', '*lonely man* → *man* / *in the garden* → không', at('u3-1', 'mục 19')],
        [nm('deep / surface structure', 'cấu trúc sâu / bề mặt'), 'Phần **hiểu** hay phần **nghe thấy**?', 'một bề mặt, hai cấu trúc sâu = mơ hồ', at('u3-12', 'mục 39')],
      ] }),

      h('7', 'Every memory aid in one place', 'Gom lại mọi mẹo nhớ'),
      cards([
        { ic: 'key', vi: 'Từ loại', body: 'Ô trống trong câu là **ổ khoá**. Chìa nào mở được thì cùng một loại.' },
        { ic: 'user', vi: 'Hình thức và vị trí', body: 'Hình thức là **căn cước**, vị trí là **chỗ ngồi**.' },
        { ic: 'calendar', vi: 'Số đuôi biến tố', body: '**2 – 4 – 2 – 2**: danh từ, động từ, tính từ, trạng từ.' },
        { ic: 'list-ordered', vi: 'Bảy chỗ của danh từ', body: '**Chủ – trực – gián – giữ – bổ – bổ – giới.**' },
        { ic: 'circle-slash', vi: 'Từ hạn định φ', body: '**Ghế trống vẫn phải vẽ**, như số 0 trong toán.' },
        { ic: 'layers', vi: 'Các tầng N’', body: 'Mỗi phần bổ nghĩa trước là một **lớp áo**. Thêm một lớp, thêm một tầng.' },
        { ic: 'users', vi: 'Bổ ngữ và trạng ngữ', body: 'Bổ ngữ là **người nhà**, trạng ngữ tuỳ ý là **khách**.' },
        { ic: 'equal', vi: 'Bổ ngữ của chủ ngữ, tân ngữ', body: '**Tấm gương**: đặt dấu bằng được thì là bổ ngữ.' },
        { ic: 'package', vi: 'Bổ ngữ của danh từ', body: '*News, fact, rumour* là **hộp chưa mở**; mệnh đề *that* là thứ trong hộp.' },
        { ic: 'hourglass', vi: 'Mệnh đề hữu hạn', body: 'Phép thử **“hôm qua”**: động từ đổi dạng là hữu hạn.' },
        { ic: 'flag', vi: 'Chủ ngữ giả *it*', body: '**Khăn giữ chỗ**: người ngồi thật xuống cuối toa.' },
        { ic: 'arrow-right', vi: '*To* V hay *–ing*?', body: '*To* là **mũi tên** tới trước, *–ing* là **tấm ảnh cũ**.' },
        { ic: 'message-circle', vi: '*Explain, suggest, announce*', body: 'Cần **cái cầu** *to* mới tới được người nghe.' },
        { ic: 'git-fork', vi: 'Bốn kiểu cấu trúc', body: '**Khách đi nhờ – đôi đũa – quang gánh – lời giới thiệu.**' },
        { ic: 'zap', vi: 'Tính từ có đòi phần sau không?', body: '**Đèn pin – máy tính xách tay – quạt trần.**' },
        { ic: 'puzzle', vi: 'Bốn phép thử cụm từ', body: '**Thay – Ghép – Dời – Chỉ.**' },
        { ic: 'scan-search', vi: 'Năm tín hiệu khử mơ hồ', body: '**Giống – Người – Số – Chỗ – Nối.**' },
        { ic: 'audio-lines', vi: 'Năm tín hiệu cú pháp', body: '**Chỗ – Chữ – Đuôi – Đuôi – Giọng.**' },
        { ic: 'replace', vi: 'Cấu trúc sâu và bề mặt', body: '**Tảng băng**: phần nổi giống nhau, phần chìm khác nhau.' },
        { ic: 'clipboard-list', vi: 'Quy tắc cấu trúc cụm từ', body: '**Công thức nấu câu**: mũi tên đọc là “gồm có”, trong ngoặc là tuỳ thích.' },
      ], { min: 250 }),

      ex({ id: 'q1', title: 'Hai mươi lăm câu ôn cả sách', own, type: 'choice', cols: 2, en: 'All sections, mixed. When you miss one, follow the link in the explanation to reread the right section.', vi: 'Trộn cả ba phần lý thuyết. Sai câu nào, bấm đường dẫn trong lời giải để đọc lại đúng mục đó.',
        items: [
          { q: 'Trong *the **Monday** washing*, *Monday* là', o: ['nominal', 'adjectival', 'adverbial'], a: 1, w: 'Nó ngồi ghế của tính từ, trước danh từ *washing*. Về hình thức nó vẫn là danh từ. ' + at('u1-1', 'mục 2.2') },
          { q: 'Động từ tiếng Anh có mấy đuôi biến tố?', o: ['hai', 'ba', 'bốn'], a: 2, w: '{S3} *writes*, {ing1} *writing*, {D1} *wrote*, {D2} *written*. ' + at('u1-2', 'mục 2.2.1') },
          { q: 'Từ loại nào là lớp **đóng**?', o: ['trạng từ', 'giới từ', 'tính từ'], a: 1, w: 'Hầu như không ai đặt thêm giới từ mới. ' + at('u1-4', 'mục 2.3') },
          { q: 'Trong *the lonely man*, chuỗi *lonely man* mang nhãn', o: ['NP', 'N’', 'AP'], a: 1, w: 'Phần còn lại sau khi tách từ hạn định *the*. ' + at('u2-2', 'mục 7') },
          { q: 'Vẽ cây cho *essays* trong *Essays are due today*, ghế DET ghi gì?', o: ['không vẽ ghế DET', 'φ', '[E]'], a: 1, w: 'Danh từ đếm được số nhiều dùng không có mạo từ: ghế vẫn vẽ, ghi φ. ' + at('u2-3', 'mục 8.1.4') },
          { q: '*the book’s cover*: cụm *the book’s* ngồi ở đâu?', o: ['ghế DET', 'trong N’'], a: 0, w: '*The* đi với *book*, nên cả cụm *the book’s* là PossNP ở ghế DET. ' + at('u2-4', 'mục 8.6') },
          { q: '*a **sleeping** car* ‘toa giường nằm’: *sleeping* là', o: ['phân từ', 'danh động từ', 'tính từ'], a: 1, w: 'Toa **để** ngủ, không phải toa **đang** ngủ. ' + at('u2-4', 'mục 8.8') },
          { q: '*her belief **that the company was not making a profit***: mệnh đề này là', o: ['bổ ngữ của danh từ', 'bổ nghĩa sau'], a: 0, w: 'Nó nêu nội dung của niềm tin; không đổi *that* thành *which* được. ' + at('u2-5', 'mục 10') },
          { q: '*The water **feels** warm.* Động từ thuộc lớp', o: ['intens', 'monotrans', 'intrans'], a: 0, w: 'Sau nó là đúng một cụm tính từ. ' + at('u2-6', 'mục 11.1') },
          { q: '*He called her **an angel**.* Cụm in đậm là', o: ['dO', 'iO', 'oC'], a: 2, w: '*Her = an angel*: bổ ngữ của tân ngữ. ' + at('u2-6', 'mục 11.2') },
          { q: '*William baked a cake **for Mary**.* Cụm in đậm là', o: ['iO', 'opA', 'prepO'], a: 0, w: 'Đưa lên trước được: *baked Mary a cake*. ' + at('u3-9', 'mục 35.2') },
          { q: '*Joe resembles **his father**.* Vì sao cụm in đậm không phải là dO?', o: ['Nó không phải là NP.', 'Câu không có dạng bị động.', 'Nó bỏ đi được.'], a: 1, w: '{*}*His father is resembled by Joe.* Sách gọi nó là **predC**. ' + at('u2-7', 'mục 11.4') },
          { q: '*She placed the baby **on the blanket**.* Cụm in đậm là trạng ngữ', o: ['tuỳ ý', 'bắt buộc'], a: 1, w: 'Bỏ đi thì câu hỏng: {*}*She placed the baby.* ' + at('u2-7', 'mục 11.4') },
          { q: '*They **blamed** the fire on the gardener.* Động từ thuộc lớp', o: ['ditrans', 'ditrans-prep', 'complex'], a: 1, w: 'Giới từ *on* do động từ *blame* chọn. ' + at('u2-8', 'mục 11.5') },
          { q: 'Mệnh đề nào là **không hữu hạn**?', o: ['*that he left*', '*to win her heart*', '*because it rained*'], a: 1, w: 'Động từ nguyên mẫu không đổi theo thì. ' + at('u2-10', 'mục 13.1') },
          { q: '***It** is obvious that the problems are immense.* Chủ ngữ **thật** là', o: ['*It*', '*obvious*', '*that the problems are immense*'], a: 2, w: '*It* chỉ giữ chỗ. ' + at('u2-12', 'mục 17.3.1.1') },
          { q: 'Câu nào đúng?', o: ['*He explained me the rule.*', '*He explained the rule to me.*'], a: 1, w: '*Explain* luôn cần cái cầu *to*. ' + at('u2-13', 'mục 17.3.1.2') },
          { q: '*made him **work*** → bị động là *He was made …*', o: ['*work*', '*to work*', '*working*'], a: 1, w: 'Chủ động mượn mất *to*, bị động phải trả lại. ' + at('u2-14', 'mục 17.3.1.5') },
          { q: '*Max and Adrian* là cấu trúc', o: ['bổ nghĩa', 'đẳng lập', 'chủ–vị'], a: 1, w: 'Hai vế ngang hàng, nối bằng *and*. ' + at('u3-1', 'mục 20.3') },
          { q: '*fond* trong *fond of music* giống thiết bị nào?', o: ['đèn pin', 'máy tính xách tay', 'quạt trần'], a: 2, w: 'Phải có phần đứng sau: {*}*She is fond.* ' + at('u3-3', 'mục 29') },
          { q: '*I go to work **by bus**.* Trạng ngữ này thuộc loại', o: ['Means', 'Instrument', 'Accompaniment'], a: 0, w: 'Cách đi, không phải món đồ cầm trong tay. ' + at('u3-4', 'mục 30.2') },
          { q: '*a foreign language teacher* hiểu là ‘giáo viên dạy ngoại ngữ’ khi *foreign* bổ nghĩa cho', o: ['*teacher*', '*language*', '*language teacher*'], a: 1, w: '*Foreign language* thành một khối, bổ nghĩa cho *teacher*. ' + at('u3-6', 'mục 33.2') },
          { q: 'Dời được *up* ra sau danh từ trong câu nào?', o: ['*Mother called up the stairs.*', '*We called up the plumber.*'], a: 1, w: '*We called the plumber up* ✓: *up* là tiểu từ. Còn {*}*Mother called the stairs up* ✗: *up* là giới từ. ' + at('u3-8', 'mục 34.5') },
          { q: 'Trong quy tắc *NP → (DET) (A) N (PP)*, ngoặc tròn nghĩa là', o: ['bắt buộc', 'có cũng được, không cũng được', 'chọn một trong hai'], a: 1, w: 'Món trong ngoặc thì thích mới cho vào. ' + at('u3-12', 'mục 38') },
          { q: 'Một cấu trúc bề mặt có hai cấu trúc sâu thì câu ấy', o: ['sai ngữ pháp', 'mơ hồ', 'là câu phức'], a: 1, w: 'Phần nổi giống nhau, phần chìm khác nhau. ' + at('u3-12', 'mục 39') },
        ] }),
      sum(
        ['Name the word, build the phrase, then say what the phrase does.', 'Gọi tên từ, dựng thành cụm, rồi nói cụm ấy làm việc gì.'],
        ['Never answer from the look of a sentence. Run a test, then conclude.', 'Đừng trả lời theo vẻ ngoài của câu. Thử trước, kết luận sau.'],
      ),
    ],
  });
})();
