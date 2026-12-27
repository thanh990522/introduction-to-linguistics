/* Sách 1: Giáo trình Hình thái học tiếng Anh. Khai báo sách, trang chủ của sách, bảng ký hiệu. */
(function () {
  const { p, lead, h, tl, tb, cards, tip, more, ul, html } = LX.B;

  LX.book({
    id: 'morph', en: 'English Morphology', vi: 'Hình thái học',
    units: [
      { id: 'u1', en: 'Morphemes', vi: 'Unit 1. Hình vị', open: true },
      { id: 'u2', en: 'Derivation and Inflection', vi: 'Unit 2. Phái sinh và biến tố' },
      { id: 'u3', en: 'Immediate Constituents', vi: 'Unit 3. Thành tố trực tiếp' },
      { id: 'u4', en: 'Words', vi: 'Unit 4. Từ' },
      { id: 'tools', en: 'Study tools', vi: 'Công cụ ôn tập', open: true },
    ],
    foot: `<p>Nội dung theo: Tô Minh Thanh (2003), <i>Giáo trình Hình thái học tiếng Anh</i>, NXB Đại học Quốc gia TP. Hồ Chí Minh. Nhãn <span class="pg">tr. N</span> chỉ số trang trong sách in.</p>
      <p>Phần giảng giải được viết lại bằng hai thứ tiếng; định nghĩa trích nguyên văn đều ghi nguồn. Khối có nhãn “ngoài sách” là phần bổ sung. Xem <a href="#morph-errata">các chỗ đính chính</a> và <a href="#morph-refs">tài liệu tham khảo</a>.</p>`,
  });

  LX.page('morph', {
    id: '', nav: 'Trang đầu sách', en: 'English Morphology', vi: 'Giáo trình Hình thái học tiếng Anh',
    crumb: 'Tô Minh Thanh · NXB Đại học Quốc gia TP. Hồ Chí Minh, 2003',
    hero: 'split',
    heroOpts: {
      start: 4,
      steps: [
        { n: 1, w: 'boy', t: 'boy:b=cậu_bé', vi: 'không cắt nhỏ hơn được nữa.' },
        { n: 2, w: 'boyish', t: 'boy:b=cậu_bé -ish:d=có_vẻ_như', vi: 'có vẻ trẻ con, như con trai.' },
        { n: 3, w: 'boyishness', t: 'boy:b=cậu_bé -ish:d=có_vẻ_như -ness:d=sự,_tính', vi: 'vẻ trẻ con, vẻ như con trai.' },
        { n: 4, w: 'gentlemanliness', t: 'gentle:b=lịch_thiệp man:b=người_đàn_ông -li:d=như,_có_tính_chất -ness:d=sự,_tính', vi: 'phong thái lịch lãm.' },
        { n: 5, w: 'ungentlemanliness', t: 'un-:p=không gentle:b=lịch_thiệp man:b=người_đàn_ông -li:d=như,_có_tính_chất -ness:d=sự,_tính', vi: 'sự thiếu lịch lãm.' },
        { n: 7, w: 'antidisestablishmentarianism', t: 'anti-:p=chống dis-:p=làm_ngược_lại establish:b=thiết_lập -ment:d=sự -ari:d=thuộc_về -an:d=người,_thuộc_về -ism:d=chủ_nghĩa', vi: 'chủ trương chống việc tách nhà thờ khỏi nhà nước.' },
      ],
    },
    blocks: [
      lead('Morphology studies how words are built out of smaller pieces that carry meaning.', 'Hình thái học nghiên cứu cách từ được lắp ghép từ những mảnh nhỏ có nghĩa.'),
      p('Pick a word on the board above and watch it come apart. Every piece is a **morpheme**. The whole book is about four questions: what those pieces are, how they create new words or new forms, in which order they were put together, and what counts as a word.',
        'Hãy chọn một từ trên bảng ở trên và xem nó tách ra. Mỗi mảnh là một **hình vị**. Cả cuốn sách xoay quanh bốn câu hỏi: các mảnh đó là gì, chúng tạo từ mới hay dạng mới ra sao, chúng được lắp theo trình tự nào, và thế nào thì được gọi là một từ.'),
      h('', 'Colour and shape code', 'Bảng màu dùng suốt cuốn sách'),
      cards([
        { tiles: 'un-:p re-:p', en: 'Prefix', vi: 'Tiền tố', body: 'Mũi nhọn chỉ sang phải, về phía gốc từ đứng sau.' },
        { tiles: 'kind:b play:b', en: 'Free base', vi: 'Căn tố tự do', body: 'Khối vàng đặc: đứng một mình cũng thành từ.' },
        { tiles: 'audi-:bb -cide:bb', en: 'Bound base', vi: 'Căn tố phụ thuộc', body: 'Khối vàng sọc: mang nghĩa chính nhưng không dùng một mình.' },
        { tiles: '-ness:d -ish:d', en: 'Derivational suffix', vi: 'Hậu tố phái sinh', body: 'Xanh lá: tạo ra từ mới.' },
        { tiles: '-s:i -ed:i', en: 'Inflectional suffix', vi: 'Hậu tố biến tố', body: 'Hồng: chỉ đổi dạng của cùng một từ.' },
        { tiles: '-um-:x', en: 'Infix', vi: 'Trung tố', body: 'Tím: chen vào giữa từ, ví dụ trong tiếng Tagalog.' },
      ], { min: 210 }),
      h('', 'The four units', 'Bốn bài học trong sách'),
      cards([
        { href: 'morph-u1-1', ic: 'puzzle', en: '1. Morphemes', vi: 'Hình vị', body: ['What a morpheme is, how it differs from phonemes, syllables and words, how morphemes are classified, and why one morpheme can have several shapes.', 'Hình vị là gì, khác âm vị, âm tiết và từ ra sao, được phân loại thế nào, và vì sao một hình vị có nhiều dạng (tha hình vị).'], ex: 'Tr. 9–40 · 13 bài tập' },
        { href: 'morph-u2-1', ic: 'git-fork', en: '2. Derivation and Inflection', vi: 'Phái sinh và biến tố', body: ['Affixes that make new words, affixes that only change the form of a word, and how to tell the two apart.', 'Phụ tố tạo từ mới, phụ tố chỉ đổi dạng từ, và cách phân biệt hai loại.'], ex: 'Tr. 41–64 · 9 bài tập' },
        { href: 'morph-u3-1', ic: 'scissors', en: '3. Immediate Constituents', vi: 'Thành tố trực tiếp', body: ['Cutting a word in two, again and again, to show how it was assembled layer by layer.', 'Cắt từ làm đôi, rồi lại cắt đôi, để thấy nó được lắp từng lớp như thế nào.'], ex: 'Tr. 65–88 · 3 bài tập, 50 từ có sơ đồ cây' },
        { href: 'morph-u4-1', ic: 'library', en: '4. Words', vi: 'Từ', body: ['What a word is, simple, complex and compound words, and nine processes that give English its new words.', 'Từ là gì, từ đơn, từ phức, từ ghép, và chín cách tiếng Anh tạo ra từ mới.'], ex: 'Tr. 89–122 · 18 bài tập' },
      ], { min: 270 }),
      h('', 'How to study here', 'Cách học trên trang này'),
      ul(
        ['', '**Đọc hai cột.** Tiếng Anh bên trái (chữ có chân), tiếng Việt bên phải (chữ không chân). Nút **Song ngữ / EN / VI** ở góc trên cho phép ẩn bớt một thứ tiếng để tự kiểm tra.'],
        ['', '**Tự làm rồi mới xem đáp án.** Mỗi câu bài tập có đáp án và lời giải riêng, hiện ra ngay khi bạn trả lời. Kết quả được lưu trên máy của bạn.'],
        ['', '**Nghe phát âm.** Bấm biểu tượng loa cạnh từ (dùng giọng đọc có sẵn của trình duyệt).'],
        ['', '**Tìm nhanh.** Nhấn phím / rồi gõ tiếng Anh hoặc tiếng Việt, không cần dấu.'],
        ['', '**Ôn lại** bằng [thẻ ghi nhớ](#morph-cards), [bảng thuật ngữ](#morph-terms) và [trang tổng kết](#morph-sum).'],
      ),
      h('', 'What the author sets out to do', 'Mục tiêu của tác giả', '3'),
      p('In the preface the author describes the book as a hands-on way into a theoretical subject, written from material already taught to English majors at the University of Social Sciences and Humanities in Ho Chi Minh City. It covers two areas: (1) morphemes, allomorphs, words and their subtypes in modern English; (2) word-formation processes and the rules for analysing English vocabulary. It draws mainly on Arnold (1986), Jackson (1980) and Stageberg (1965), and thanks Dr Nguyễn Tiến Hùng for his review.',
        'Trong Lời nói đầu, tác giả cho biết sách giúp sinh viên tiếp cận một môn nhiều lý thuyết theo hướng thực hành, dựa trên tư liệu đã giảng dạy tại Khoa Ngữ văn Anh, Trường Đại học Khoa học Xã hội và Nhân văn, ĐHQG TP. Hồ Chí Minh. Sách bao quát hai mảng: (1) hình vị, tha hình vị, từ vựng và các tiểu loại của chúng trong tiếng Anh hiện đại; (2) các quy trình tạo từ và quy tắc phân tích từ vựng tiếng Anh. Sách tham khảo chủ yếu Arnold (1986), Jackson (1980), Stageberg (1965), và cảm ơn Tiến sĩ Nguyễn Tiến Hùng đã phản biện.'),
    ],
  });

  /* ---------- Ký hiệu và phiên âm (nhóm Công cụ) ---------- */
  const SYM = [
    ['n', 'noun', 'danh từ'], ['[U]', 'uncountable', 'không đếm được'], ['[C]', 'countable', 'đếm được'], ['pl', 'plural', 'số nhiều'], ['sing', 'singular', 'số ít'],
    ['adj', 'adjective', 'tính từ'], ['adv', 'adverb', 'trạng từ'], ['prep', 'preposition', 'giới từ'], ['v', 'verb', 'động từ'], ['phr v', 'phrasal verb', 'cụm động từ'],
    ['sth', 'something', 'cái gì, điều gì'], ['sb', 'somebody', 'ai đó'], ['mono-trans', 'mono-transitive verb', 'ngoại động từ có một tân ngữ'], ['complex trans', 'complex transitive verb', 'ngoại động từ phức (tân ngữ + bổ ngữ)'],
    ['etc', 'et cetera: “and other similar things”, “and so on”', 'vân vân'], ['fig', 'figurative', 'nghĩa bóng'], ['esp', 'especially', 'đặc biệt là'], ['usu', 'usually', 'thường'],
    ['fml', 'formal', 'trang trọng'], ['infml', 'informal', 'thân mật, khẩu ngữ'], ['derog', 'derogatory, insulting', 'có ý chê bai, xúc phạm'], ['attrib', 'attributive', 'đứng trước danh từ làm định ngữ'], ['pred', 'predicative', 'đứng sau động từ nối làm vị ngữ'],
    ['Brit', 'British', 'tiếng Anh Anh'], ['abbr', 'abbreviated', 'viết tắt'], ['I', 'intransitive verb', 'nội động từ'], ['Ipr', 'intransitive verb + prepositional phrase', 'nội động từ + cụm giới từ'], ['Ip', 'intransitive verb + adverbial particle', 'nội động từ + tiểu từ trạng ngữ'],
    ['La', 'linking verb + adjective (phrase)', 'động từ nối + (cụm) tính từ'], ['Tn', 'transitive verb + noun (phrase)', 'ngoại động từ + (cụm) danh từ'], ['Tn.pr', 'transitive verb + noun (phrase) + prepositional phrase', 'ngoại động từ + (cụm) danh từ + cụm giới từ'],
    ['Tn.p', 'transitive verb + noun (phrase) + adverbial particle', 'ngoại động từ + (cụm) danh từ + tiểu từ trạng ngữ'], ['Cn.t', 'complex transitive verb + noun (phrase) + to-infinitive phrase', 'ngoại động từ phức + (cụm) danh từ + cụm động từ nguyên mẫu có *to*'],
  ];
  const V = [['iː', 'see', 'siː'], ['ɪ', 'sit', 'sɪt'], ['e', 'ten', 'ten'], ['æ', 'cat', 'kæt'], ['ɑː', 'arm', 'ɑːm'], ['ɒ', 'got', 'ɡɒt'], ['ɔː', 'saw', 'sɔː'], ['ʊ', 'put', 'pʊt'], ['uː', 'too', 'tuː'], ['ʌ', 'cup', 'kʌp'], ['ɜː', 'bird', 'bɜːd'], ['ə', 'about', 'əˈbaʊt'],
    ['eɪ', 'page', 'peɪdʒ'], ['əʊ', 'home', 'həʊm'], ['aɪ', 'five', 'faɪv'], ['aʊ', 'now', 'naʊ'], ['ɔɪ', 'join', 'dʒɔɪn'], ['ɪə', 'near', 'nɪə'], ['eə', 'hair', 'heə'], ['ʊə', 'pure', 'pjʊə']];
  const C = [['p', 'pen', 'pen', 0], ['b', 'bad', 'bæd', 1], ['t', 'tea', 'tiː', 0], ['d', 'did', 'dɪd', 1], ['k', 'cat', 'kæt', 0], ['ɡ', 'get', 'ɡet', 1], ['f', 'fall', 'fɔːl', 0], ['v', 'van', 'væn', 1], ['θ', 'thin', 'θɪn', 0], ['ð', 'this', 'ðɪs', 1], ['s', 'so', 'səʊ', 2], ['z', 'zoo', 'zuː', 3], ['ʃ', 'she', 'ʃiː', 2], ['ʒ', 'vision', 'ˈvɪʒn', 3], ['tʃ', 'chin', 'tʃɪn', 2], ['dʒ', 'June', 'dʒuːn', 3],
    ['h', 'how', 'haʊ', 0], ['m', 'man', 'mæn', 1], ['n', 'no', 'nəʊ', 1], ['ŋ', 'sing', 'sɪŋ', 1], ['l', 'leg', 'leɡ', 1], ['r', 'red', 'red', 1], ['j', 'yes', 'jes', 1], ['w', 'wet', 'wet', 1]];
  const cell = (x) => `<li><b class="ipa">/${x[0]}/</b> <span lang="en">${x[1]}</span> <span class="ipa">/${x[2]}/</span>${LX.say(x[1])}</li>`;

  LX.page('morph', {
    id: 'sym', unit: 'tools', nav: 'Ký hiệu và phiên âm', en: 'Notational symbols', vi: 'Bảng ký hiệu và bảng phiên âm', pg: '7',
    blocks: [
      p('The book uses the dictionary-style abbreviations below in its vocabulary notes. This site keeps them only where they help.', 'Sách dùng các chữ viết tắt kiểu từ điển dưới đây trong phần chú giải từ vựng. Trang này giữ lại khi cần thiết.'),
      h('1', 'Abbreviations in the book', 'Chữ viết tắt trong sách', '7'),
      tb({ head: ['Ký hiệu', 'English', 'Tiếng Việt'], rows: SYM.map((x) => ['*' + x[0] + '*', '*' + x[1] + '*', x[2]]), cls: 'symt' }),
      h('2', 'Signs used in morphology', 'Ký hiệu hình thái học dùng trong sách và trên trang'),
      tb({ head: ['Ký hiệu', 'Cách đọc', 'Ví dụ'], rows: [
        ['{ }', 'Ngoặc nhọn: gọi tên một hình vị, bao gồm mọi tha hình vị của nó', '{S1} là hình vị số nhiều của danh từ'],
        ['/ /', 'Gạch chéo: phiên âm', '{/–s/}, {/kæt/}'],
        ['‘ ’', 'Nháy đơn: nghĩa', '*audi–* ‘nghe’'],
        ['+', 'Ghép với', '*boy* + *–ish*'],
        ['→', 'Trở thành, tạo ra', '*ox* → *oxen*'],
        ['–', 'Gạch nối đầu hoặc cuối mảnh: phía cần gắn thêm', '*un–* gắn vào đầu, *–ness* gắn vào cuối'],
        ['{*}', 'Dấu sao đứng trước: dạng không chấp nhận được', '{*}*boyses*'],
        ['∅ hoặc /-/', 'Tha hình vị zero: có nghĩa ngữ pháp nhưng không có âm', '*sheep* + ∅ → *sheep* (số nhiều)'],
      ] }),
      h('3', 'IPA key', 'Bảng phiên âm quốc tế dùng trên trang'),
      p('Transcriptions follow standard British pronunciation, as in the book.', 'Phiên âm theo giọng Anh chuẩn, giống sách. Nhóm phụ âm được chia sẵn theo tính vô thanh, hữu thanh và âm xuýt vì đó là ba yếu tố quyết định cách đọc đuôi *–s* và *–ed* trong Unit 1.'),
      html(`<div class="ipk"><section><h3>Nguyên âm</h3><ul>${V.map(cell).join('')}</ul></section>
        <section><h3>Phụ âm vô thanh (không xuýt)</h3><ul>${C.filter((x) => x[3] === 0).map(cell).join('')}</ul></section>
        <section><h3>Phụ âm hữu thanh (không xuýt)</h3><ul>${C.filter((x) => x[3] === 1).map(cell).join('')}</ul></section>
        <section><h3>Âm xuýt (sibilants)</h3><ul>${C.filter((x) => x[3] > 1).map(cell).join('')}</ul><p>Vô thanh: /s, ʃ, tʃ/. Hữu thanh: /z, ʒ, dʒ/.</p></section></div>`),
      tip('Đặt tay lên cổ họng rồi đọc kéo dài: **/z/** làm cổ rung, **/s/** thì không. Rung là *voiced* (hữu thanh), không rung là *voiceless* (vô thanh).', 'Cách nhận ra âm vô thanh'),
    ],
  });
})();
