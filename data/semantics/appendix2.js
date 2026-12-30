/* Công cụ ôn tập của sách Ngữ nghĩa học (2): bảng ký hiệu, thuật ngữ, danh sách Anh – Việt, thẻ ghi nhớ. */
(function () {
  const { p, lead, h, ul, tb, tip, more, w, html, nm, stx } = LX.B;
  const page = (o) => LX.page('sem', { unit: 'tools', crumb: 'Công cụ ôn tập', ...o });
  const at = (id, t) => `<span class="nw">[${t}](#sem-${id})</span>`;

  /* =============== Bảng ký hiệu =============== */
  // mỗi dòng: [ký hiệu, English, tiếng Việt, ví dụ]
  const S = (cap, rows, pg) => tb({ cap, pg, cls: 'symt sytb', head: ['Ký hiệu', 'Nghĩa', 'Ví dụ'], rows: rows.map((r) => [`<b class="syk${/[a-z]/i.test(r[0]) ? '' : ' syg'}" lang="en">${r[0]}</b>`, nm(r[1], r[2]), r[3] || '']) });
  page({
    id: 'sym', nav: 'Bảng ký hiệu', short: 'Ký hiệu', en: 'Notational symbols', vi: 'Bảng ký hiệu', pg: 'iv–v',
    blocks: [
      lead('The book uses twenty-seven signs. Here they are sorted by job, each with an example.', 'Sách dùng hai mươi bảy ký hiệu. Ở đây chúng được xếp theo công việc, mỗi ký hiệu kèm một ví dụ.'),

      h('1', 'Signs between words and sentences', 'Dấu đặt giữa các từ, các câu', 'v'),
      S('Đọc từ trái sang phải', [
        ['⇒', 'one-way dependence', 'phụ thuộc một chiều: bên trái có thì bên phải cũng có, không suy ngược lại được', `[+human] ⇒ [+animate]<br>*John was killed* ⇒ *John died* ‘John bị giết ⇒ John chết’ ${at('u3-4', 'mục 3.4')}`],
        ['⇔', 'two-way dependence', 'phụ thuộc hai chiều: suy xuôi, suy ngược đều được', `*The police chased the burglar* ⇔ *The burglar was chased by the police*<br>Cảnh sát đuổi theo tên trộm ⇔ Tên trộm bị cảnh sát đuổi theo ${at('u3-3', 'mục 3.3')}`],
        ['=', 'be equivalent to', 'tương đương với, tức là', `*the kettle* = *the water in the kettle*<br>cái ấm = nước trong ấm ${at('u2-6', 'mục 2.8.3')}`],
        ['--', 'related in some way', 'có quan hệ với nhau theo một cách nào đó. Trang web in thành gạch ngang –', `*alive – dead* sống – chết ${at('u2-11', 'mục 2.11')}`],
        ['/', 'or', 'hoặc', '*landlord/landlady* chủ nhà (nam hoặc nữ)'],
        ['{*}', 'unaccepted form', 'dạng không chấp nhận được, đặt ngay trước từ hoặc câu', `{*}*He is more single than his brother.*<br>{*}Cậu ấy độc thân hơn anh trai. ${at('u2-11', 'mục 2.11')}`],
        ['[ ]', 'embedded unit', 'đơn vị nằm trong một đơn vị khác', '[dO] nằm dưới NP: cụm danh từ ấy làm tân ngữ trực tiếp. Ngoặc vuông cũng dùng để ghi nét nghĩa: [+human]'],
      ], 'iv–v'),
      tip('Mũi tên ⇒ trong sách có hai chỗ dùng ngược chiều nhau. Ở mục 2.3 (tr. 24), nó đi từ **từ chung xuống từ riêng**: *horse* ⇒ *stallion*, tức là trong loài ngựa có riêng con đực. Ở mục 3.4, nó đi từ **câu riêng lên câu chung**: *This is a stallion* ⇒ *This is a horse*. Khi làm bài kéo theo, chỉ dùng chiều thứ hai.', 'Cẩn thận với chiều mũi tên'),

      h('2', 'Signs for semantic features', 'Dấu ghi nét nghĩa', 'v'),
      S('Dấu đứng ngay trước tên nét nghĩa', [
        ['+', 'with the semantic feature specified', 'có nét nghĩa ấy', '*mother* ‘mẹ’: [+female]'],
        ['−', 'without the semantic feature specified', 'không có nét nghĩa ấy', '*child* ‘đứa trẻ’: [−mature]'],
        ['±', 'with or without the semantic feature specified', 'có hay không đều được', '*child* ‘đứa trẻ’: [±male], trai hay gái đều là *child*'],
      ], 'v'),

      h('3', 'Labels on tree diagrams', 'Nhãn trên sơ đồ cây', 'iv'),
      p('The book draws trees only in [section 2.14](#sem-u2-14), to show structural ambiguity, and in the key to Exercise 24. Most labels are the same as in *English Syntax*; only three differ.', 'Sách chỉ vẽ cây ở [mục 2.14](#sem-u2-14), để cho thấy sự mơ hồ về cấu trúc, và ở đáp án Bài tập 24. Hầu hết nhãn giống bên [Cú pháp học](#syntax-sym), chỉ ba nhãn khác: ở đây ghi **AdjP**, **mono-trans**, **A** (trạng ngữ); bên kia ghi **AP**, **monotrans**, và **A** là tính từ.'),
      stx({ cap: 'Chạm vào từng nhãn để đọc tên. Cây này nói: chúng tôi **dùng** ống nhòm để quan sát' }, { t: '(S (NP1 (Pro We)) (VP1 (VP2 (Vgrp:mono-trans watched) (NP2:dO^ the hunters)) (AdvP:opA_of_Means (PP^ with binoculars.))))', vi: 'Chúng tôi dùng ống nhòm để quan sát những người thợ săn.' }),
      S('Loại cụm từ: ghi ở nhãn lớn', [
        ['S', 'sentence', 'câu', '*We watched the hunters with binoculars.* Chúng tôi quan sát đám thợ săn bằng ống nhòm.'],
        ['NP', 'noun phrase', 'cụm danh từ', '*the hunters* những người thợ săn'],
        ['Pro', 'pronoun', 'đại từ', '*we* chúng tôi'],
        ['VP', 'verb phrase', 'cụm động từ', '*watched the hunters* quan sát những người thợ săn'],
        ['Vgrp', 'verb group', 'nhóm động từ', '*watched* quan sát'],
        ['PP', 'prepositional phrase', 'cụm giới từ', '*with binoculars* bằng ống nhòm'],
        ['AdjP', 'adjective phrase', 'cụm từ làm việc của tính từ', '*the hunters **with binoculars*** thợ săn có mang ống nhòm'],
        ['AdvP', 'adverb phrase', 'cụm từ làm việc của trạng từ', '*watched … **with binoculars*** quan sát bằng ống nhòm'],
      ], 'iv'),
      S('Chức năng: ghi trong ngoặc vuông, dưới nhãn lớn', [
        ['mono-trans', 'mono-transitive verb', 'ngoại động từ đơn: cần đúng một tân ngữ', '***watched** the hunters* **quan sát** những người thợ săn'],
        ['dO', 'direct object', 'tân ngữ trực tiếp', '*watched **the hunters*** quan sát **những người thợ săn**'],
        ['A', 'adjunct', 'trạng ngữ', 'luôn nằm trong nhãn ghép, như hai dòng dưới đây'],
        ['op', 'optional', 'tuỳ ý: bỏ đi câu vẫn đúng', '*We watched the hunters.* bỏ *with binoculars*, câu vẫn trọn'],
        ['opA of Means', 'optional adjunct of means', 'trạng ngữ tuỳ ý chỉ phương tiện', '*We watched the hunters **with binoculars**.* quan sát **bằng ống nhòm**'],
        ['opA of Place', 'optional adjunct of place', 'trạng ngữ tuỳ ý chỉ nơi chốn. Gặp ở trang 201; bảng của sách không ghi', '*The visitor rolled **up the carpet**.* Người khách lăn trên tấm thảm.'],
        ['intrans', 'intransitive verb', 'nội động từ: không có tân ngữ. Gặp ở trang 201; bảng của sách không ghi', '*The visitor **rolled** up the carpet.* Người khách lăn người trên tấm thảm.'],
      ], 'iv'),

      h('4', 'Abbreviations in the text', 'Chữ viết tắt trong bài', 'iv'),
      S('Gặp ở ví dụ và mục từ', [
        ['Ex', 'example', 'ví dụ', 'Ex<sub>1</sub>, Ex<sub>2</sub>…'],
        ['n', 'noun', 'danh từ', `*flick* **n** [C] phim ${at('u2-10', 'mục 2.10')}`],
        ['C', 'countable', 'đếm được', '*flick* n **[C]**: nói *a flick, two flicks* được'],
        ['RP', 'Received Pronunciation', 'giọng chuẩn của tiếng Anh Anh, dùng để phiên âm', `*place*, *plaice* cùng đọc là {/pleɪs/} ${at('u2-12', 'mục 2.12')}`],
      ], 'iv'),

      h('5', 'Signs added by this site', 'Ký hiệu trang web thêm vào'),
      p('The book writes these relations out in words. This site uses short signs so that you can see them at a glance.', 'Những quan hệ này sách viết thành lời. Trang web dùng ký hiệu ngắn để bạn nhìn là thấy.'),
      S('Không có trong sách in', [
        ['>>', 'presupposes', 'tiền giả định: bên phải là điều người nói coi là có sẵn', `*my watch* >> *I had a watch*<br>đồng hồ của tôi >> tôi có một cái đồng hồ ${at('u4-1', 'mục 4.1')}`],
        ['+>', 'implicates', 'hàm ý: bên phải là điều người nói gửi thêm', `*You’ve won five dollars* +> *only five*<br>cậu trúng năm đô +> chỉ năm đô thôi ${at('u4-5', 'mục 4.2')}`],
        ['→', 'turns into', 'đổi thành, dẫn tới', `*my watch* → *I had a watch*<br>đồng hồ của tôi → tôi có một cái đồng hồ ${at('u4-2', 'mục 4.1.3')}`],
        ['≠', 'does not mean the same', 'không cùng nghĩa, không cùng mệnh đề', `*John is the parent of James* ≠ *James is the parent of John*<br>John là cha của James ≠ James là cha của John ${at('u3-1', 'mục 3.1')}`],
        ['✓ ✗', 'acceptable, not acceptable', 'chấp nhận được, không chấp nhận được', '✓ *a deep river*, ✗ {*}*a profound river*: chỉ *deep* mới dùng cho sông sâu'],
      ]),
      html('<div class="dis"><div class="sd"><b>Viền liền: nói ra</b><span class="en" lang="en">what the words themselves say</span><span class="vi">điều chính câu chữ nói lên</span></div><div class="mt"><b>Viền đứt: muốn nói</b><span class="en" lang="en">what the speaker means by them</span><span class="vi">điều người nói muốn người nghe hiểu</span></div></div>'),
      ul(
        ['‘Single quotation marks’ in English text show an utterance. *Italics* show a sentence, a phrase or a word taken as an example. This is the book’s own convention (p. 11).', '‘Dấu nháy đơn’ quanh câu tiếng Anh báo hiệu một phát ngôn. *Italics* (chữ nghiêng) báo hiệu câu, cụm từ hoặc từ đem ra làm ví dụ. Đây là quy ước của chính sách (tr. 11).'],
        ['', 'Trong lời giảng tiếng Việt, ‘dấu nháy đơn’ còn dùng để ghi nghĩa: *kettle* ‘cái ấm’.'],
        ['', '<span class="pg">tr. 42</span> là số trang trong sách in. Khối có nhãn “ngoài sách” là phần trang web bổ sung.'],
      ),
      more('Một số giáo trình khác cũng viết >> cho tiền giả định và +> cho hàm ngôn, nên học quen hai dấu này thì đọc sách khác cũng tiện.', { title: 'Dấu >> và +> lấy từ đâu?', src: '<a href="https://is.muni.cz/el/ped/jaro2023/AJc307/um/Lecture_4.pdf">bài giảng ngữ dụng học, Đại học Masaryk</a>; <a href="https://en.wikipedia.org/wiki/Implicature">Wikipedia, Implicature</a>' }),
    ],
  });

  /* =============== Thuật ngữ =============== */
  // [English, tiếng Việt, giải thích ngắn, ví dụ, bài]
  LX.store.terms.sem = [
    ['semantics', 'ngữ nghĩa học', 'Ngành nghiên cứu ý nghĩa trong ngôn ngữ.', '*What does this word mean?* Từ này nghĩa là gì?', 'u1-1'],
    ['pragmatics', 'ngữ dụng học', 'Ngành nghiên cứu điều người ta muốn nói trong tình huống cụ thể.', '*What do you mean by that?* Bạn nói thế là có ý gì?', 'u1-1'],
    ['semantic meaning', 'nghĩa ngữ nghĩa', 'Nghĩa không phụ thuộc ngữ cảnh: ai nói cũng vậy.', '*I’m on a diet.* Tôi đang ăn kiêng.', 'u1-1'],
    ['pragmatic meaning', 'nghĩa ngữ dụng', 'Nghĩa phụ thuộc ngữ cảnh: đổi tình huống thì đổi theo.', '*I’m on a diet*, đáp lời mời ăn bánh: ‘Thôi, cảm ơn.’', 'u1-1'],
    ['context', 'ngôn cảnh, ngữ cảnh', 'Hoàn cảnh của lời nói: ai nói với ai, ở đâu, lúc nào.', '*It’s nine o’clock*: báo giờ, hoặc nhắc con đi ngủ', 'u1-1'],

    ['semantic feature', 'nét nghĩa', 'Một mảnh nghĩa của từ. Mỗi từ mang một bó nét nghĩa. Còn gọi là *semantic component*, *semantic property*.', '*hen* gà mái: [+animate], [+bird], [+fowl], [+fully grown], [+female]', 'u2-1'],
    ['redundancy rule', 'phép thừa', 'Có nét này thì đương nhiên có nét kia, nên khỏi ghi nét kia.', '[+human] ⇒ [+animate]', 'u2-1'],
    ['binary oppositions', 'thế đối lập có–không', 'Nét nghĩa đi thành cặp, ghi bằng dấu cộng và dấu trừ.', '[+male] thì [−female]', 'u2-1'],
    ['primitive semantic feature', 'nét nghĩa gốc', 'Nét chung nhất, ghi trước rồi mới thêm nét riêng.', '[+animate], [+human], [+male]', 'u2-1'],
    ['componential analysis', 'phân tích nghĩa tố', 'Tách nghĩa của một nhóm từ thành nét nghĩa để so sánh.', '*boy* cậu bé [−adult], *man* người đàn ông [+adult]', 'u2-2'],
    ['semantic field', 'trường từ vựng', 'Nhóm từ có liên quan với nhau về nghĩa. Còn gọi là *lexical field*, *lexical set*.', '*cup* tách, *mug* ca có quai, *tumbler* cốc vại: đồ đựng để uống', 'u2-2'],
    ['lexical gap', 'ô trống từ vựng', 'Ý thì có mà từ thì không.', 'Không có danh từ số ít nào gọi chung *bull* bò đực, *cow* bò cái, *calf* bê.', 'u2-2'],

    ['referent', 'vật sở chỉ', 'Chính người, vật được nói tới, có thật hoặc tưởng tượng.', '*Snow White*: nàng công chúa trong truyện', 'u2-3'],
    ['reference', 'sở chỉ', 'Quan hệ giữa một từ ngữ với điều nó nói tới ngoài đời.', 'mũi tên từ chữ *book* tới một quyển sách', 'u2-3'],
    ['sense', 'nghĩa', 'Quan hệ giữa một từ ngữ với các từ ngữ khác trong cùng thứ tiếng.', '*bachelor* = *unmarried man* đàn ông chưa vợ', 'u2-3'],
    ['variable reference', 'sở chỉ không cố định', 'Một lời, lúc trỏ vật này, lúc trỏ vật khác.', '*the present prime minister* thủ tướng đương nhiệm', 'u2-3'],
    ['constant reference', 'sở chỉ cố định', 'Một lời, lúc nào cũng trỏ đúng một vật.', '*Halley’s comet* sao chổi Halley', 'u2-3'],
    ['co-reference', 'đồng sở chỉ', 'Nhiều lời cùng trỏ một vật.', '*the morning star* sao Mai, *the evening star* sao Hôm: đều là sao Kim', 'u2-3'],

    ['denotation', 'nghĩa sở thị', 'Nghĩa cốt lõi, ghi trong từ điển.', '*December*: tháng mười hai', 'u2-4'],
    ['connotation', 'nghĩa liên tưởng', 'Phần nghĩa thêm vào: tình cảm, thái độ đối với điều được nói tới.', '*December*: trời xấu, Giáng sinh, cô đơn', 'u2-4'],
    ['positive connotation', 'nghĩa liên tưởng tích cực', 'Gợi ý khen.', '*slender* mảnh mai', 'u2-4'],
    ['neutral connotation', 'nghĩa liên tưởng trung hoà', 'Không khen, không chê.', '*thin* gầy', 'u2-4'],
    ['negative connotation', 'nghĩa liên tưởng tiêu cực', 'Gợi ý chê.', '*skinny* gầy nhom', 'u2-4'],
    ['content word', 'thực từ', 'Từ nói về sự vật, việc làm, tính chất: danh từ, động từ, tính từ, trạng từ.', '*mother* mẹ, *stir-fry* xào, *happy* vui', 'u2-4'],
    ['function word', 'từ chức năng, hư từ', 'Từ dùng để báo hiệu quan hệ ngữ pháp.', '*a* một, *but* nhưng, *should* nên, *nevertheless* tuy vậy', 'u2-4'],
    ['primary meaning', 'nghĩa nguyên cấp', 'Nghĩa phần đông nghĩ tới trước nhất khi từ đứng một mình.', '*wing*: cánh chim', 'u2-4'],
    ['secondary meaning', 'nghĩa thứ cấp', 'Các nghĩa còn lại, phải nhờ ngữ cảnh mới nhận ra.', '*play on the wing* đá cánh', 'u2-4'],
    ['literal meaning', 'nghĩa đen', 'Nghĩa cơ bản, thông thường của từ.', '*wing*: cánh để bay', 'u2-4'],
    ['figurative meaning', 'nghĩa bóng', 'Nghĩa khác nghĩa thông thường, gợi ra hình ảnh sống động.', '*spread his wings* mở mang hoạt động và sở thích', 'u2-4'],

    ['figure of speech', 'hình thái tu từ', 'Nói một đằng, ý một nẻo, và người nói cố tình như vậy.', '*He was a lion in the fight.* Trong trận đánh, ông ấy là một con sư tử.', 'u2-5'],
    ['simile', 'tỷ dụ', 'So sánh lộ rõ, có *like* hoặc *as*.', '*as brave as a lion* can đảm như sư tử', 'u2-5'],
    ['metaphor', 'ẩn dụ', 'So sánh ngầm: gọi A bằng tên của B vì A giống B.', '*She has a heart of stone.* Cô ấy có trái tim bằng đá.', 'u2-5'],
    ['dead metaphor', 'ẩn dụ chết', 'Dùng quen tới mức không còn ai để ý sự so sánh. Còn gọi là *fossilized metaphor*, *unconscious metaphor*.', '*the leg of the table* chân bàn', 'u2-5'],
    ['live metaphor', 'ẩn dụ sống', 'Người nói cố ý sáng tạo, người nghe phải nghĩ mới hiểu. Còn gọi là *conscious metaphor*.', '*Tom is a pig.* Tom là một con lợn.', 'u2-5'],
    ['idiom', 'thành ngữ', 'Cụm từ hoạt động như một khối, không suy được nghĩa từ từng từ.', '*wash one’s hands of something* phủi tay với việc gì', 'u2-5'],
    ['personification', 'nhân cách hoá', 'Loại ẩn dụ gán nét của con người cho vật vô tri hoặc khái niệm trừu tượng.', '*the thirsty ground* mặt đất khát nước', 'u2-5'],
    ['metonymy', 'hoán dụ', 'Gọi một vật bằng tên của thứ khác gắn liền với nó.', '*The kettle is boiling.* Ấm sôi rồi.', 'u2-6'],
    ['core meaning', 'nghĩa cốt lõi', 'Nghĩa cơ bản, từ đó mở rộng ra nghĩa ẩn dụ.', '*keep the brake on*: giữ phanh xe; nghĩa ẩn dụ: kìm lại', 'u2-6'],
    ['synecdoche', 'cải dung', 'Loại hoán dụ lấy một phần để chỉ cả, hoặc lấy cả để chỉ một phần.', '*a fleet of fifty sails* đoàn năm mươi con tàu', 'u2-6'],
    ['hyperbole', 'khoa trương, ngoa dụ', 'Nói quá sự thật để gây ấn tượng. Còn gọi là *overstatement*.', '*I haven’t seen you for ages.* Cả thế kỷ rồi mới gặp bạn.', 'u2-7'],
    ['litotes', 'nói giảm, khiêm dụ', 'Nói nhẹ hơn sự thật, hay dùng dạng phủ định. Còn gọi là *meiosis*, *understatement*.', '*It’s not bad.* Không tệ đâu. (= tốt)', 'u2-7'],
    ['irony', 'nói mỉa', 'Nói ngược hẳn điều mình nghĩ.', '*What a lovely day it was!* Một ngày mới tuyệt vời làm sao! (việc gì cũng hỏng)', 'u2-7'],
    ['euphemism', 'nói khéo, uyển ngữ', 'Dùng lời dễ nghe thay cho lời thẳng, khó nghe.', '*senior citizens* người cao tuổi, thay cho *the aged* người già', 'u2-7'],
    ['taboo word', 'từ kiêng kỵ', 'Từ mà xã hội tránh nói ra. Cùng nghĩa sở thị với uyển ngữ của nó, khác nghĩa liên tưởng.', '*spit* khạc nhổ, nói khéo là *expectorate*', 'u2-7'],
    ['onomatopoeia', 'từ tượng thanh', 'Từ bắt chước âm thanh tự nhiên.', '*hiss* kêu xì xì, *moo* kêu ụm bò, *thud* tiếng uỵch', 'u2-7'],
    ['semi-onomatopoeia', 'từ bán tượng thanh', 'Từ chỉ bắt chước âm thanh một phần.', '*growl* gầm gừ, *splash* tiếng nước bắn', 'u2-7'],

    ['hyponymy', 'quan hệ bao nghĩa', 'Vật sở chỉ của từ này nằm trọn trong vật sở chỉ của từ kia. Còn gọi là *inclusion*.', '*tulip – flower* hoa tulip – hoa', 'u2-9'],
    ['superordinate', 'thượng danh', 'Từ ở trên, chỉ loại chung. Còn gọi là *hyper(o)nym*.', '*flower* (hoa) là thượng danh của *tulip* (hoa tulip)', 'u2-9'],
    ['hyponym', 'hạ danh', 'Từ ở dưới, chỉ loại riêng. Còn gọi là *subordinate*.', '*tulip* (hoa tulip) là hạ danh của *flower* (hoa)', 'u2-9'],
    ['immediate hyponym', 'hạ danh trực tiếp', 'Hạ danh nằm ngay dưới một bậc.', '*blue* (xanh dương) của *colour* (màu)', 'u2-9'],
    ['synonymy', 'quan hệ đồng nghĩa', 'Khác chữ, khác âm, nghĩa giống hoặc gần giống nhau.', '*hide – conceal* giấu', 'u2-10'],
    ['true synonymy', 'đồng nghĩa toàn phần', 'Giống nhau về mọi mặt. Ngôn ngữ nào cũng ít có.', '*movie, film, flick* cùng là phim, vẫn khác nhau ở nghĩa liên tưởng', 'u2-10'],
    ['partial synonymy', 'đồng nghĩa bộ phận', 'Chỉ một nghĩa của từ này trùng với từ kia.', '*deep* hoặc *profound sympathy* sự cảm thông sâu sắc, nhưng chỉ *a deep river* sông sâu', 'u2-10'],
    ['collocation', 'kết hợp từ, kết ngôn', 'Những từ quen đi với nhau.', '*a herd of sheep* bầy cừu, *a flock of birds* đàn chim', 'u2-10'],
    ['antonymy', 'quan hệ trái nghĩa', 'Khác chữ, khác âm, ngược nhau về nghĩa.', '*hot – cold* nóng – lạnh', 'u2-11'],
    ['binary antonymy', 'trái nghĩa lưỡng phân', 'Không X tức là Y; ở giữa không có gì. Còn gọi là *complementary antonymy*.', '*alive – dead* sống – chết', 'u2-11'],
    ['gradable antonymy', 'trái nghĩa có thang độ', 'Ở giữa còn nhiều nấc; so sánh được, hỏi *how* được.', '*hot – warm – tepid – cool – cold*<br>nóng – ấm – âm ấm – mát – lạnh', 'u2-11'],
    ['relational antonymy', 'trái nghĩa nghịch đảo', 'Cùng một quan hệ, nhìn từ hai đầu. Mỗi từ còn gọi là *converse*.', '*buy – sell* mua – bán', 'u2-11'],
    ['mutually exclusive', 'loại trừ lẫn nhau', 'Có cái này thì không thể có cái kia.', 'đã *alive* (sống) thì không *dead* (chết)', 'u2-11'],
    ['unmarked', 'vô trưng, không đánh dấu', 'Từ trung tính trong cặp, dùng để hỏi mức độ.', '*How **difficult** is the test?* Bài kiểm tra khó tới mức nào?', 'u2-11'],
    ['marked', 'hữu trưng, có đánh dấu', 'Từ kia trong cặp, chỉ dùng để hỏi trong ngữ cảnh hẹp.', '*How **easy** is the test?*<br>Bài kiểm tra dễ tới mức nào?', 'u2-11'],
    ['homonymy', 'đồng âm đồng tự', 'Viết giống, đọc giống, khác nghĩa.', '*bank* ngân hàng, *bank* bờ sông', 'u2-12'],
    ['homophony', 'đồng âm dị tự', 'Đọc giống, viết khác, khác nghĩa.', '*to* tới, *two* hai, *too* cũng', 'u2-12'],
    ['homography', 'đồng tự', 'Viết giống, đọc khác, khác nghĩa.', '*lead* {/liːd/} dẫn dắt, *lead* {/led/} chì', 'u2-12'],
    ['Received Pronunciation', 'giọng RP', 'Giọng chuẩn của tiếng Anh Anh, sách dùng để phiên âm.', '*place* nơi chốn, *plaice* cá bơn: cùng đọc là {/pleɪs/}', 'u2-12'],
    ['polysemy', 'đa nghĩa', 'Một từ có nhiều nghĩa, hơi khác nhau nhưng liên quan chặt chẽ.', '*chip*: mảnh gỗ, lát khoai chiên, con chip máy tính', 'u2-13'],
    ['etymology', 'từ nguyên', 'Nguồn gốc của từ. Khác gốc thì thường là hai từ.', '*bank* ‘ngân hàng’ mượn từ tiếng Pháp, *bank* ‘bờ sông’ gốc Scandinavia', 'u2-13'],
    ['commonality', 'điểm chung về nghĩa', 'Một cách tả hợp với mọi nghĩa của từ.', '*plain*: ‘không rườm rà’', 'u2-13'],
    ['dictionary entry', 'mục từ trong từ điển', 'Từ đồng âm đồng tự: nhiều mục. Từ đa nghĩa: một mục.', '*bank* ngân hàng, bờ sông: hai mục; *foot* bàn chân, chân núi: một mục', 'u2-13'],
    ['ambiguity', 'tính lưỡng nghĩa, mơ hồ', 'Có thể hiểu theo hơn một cách.', '*We watched the hunters with binoculars.* Ai cầm ống nhòm?', 'u2-14'],
    ['structural ambiguity', 'mơ hồ về cấu trúc', 'Mơ hồ do có hơn một cách gom từ trong câu.', '*the hunters with binoculars* hoặc *watched with binoculars*<br>thợ săn mang ống nhòm, hoặc nhìn bằng ống nhòm', 'u2-14'],
    ['lexical ambiguity', 'mơ hồ về từ vựng', 'Mơ hồ do một từ đồng âm hoặc đa nghĩa.', '*They were waiting at the bank.* Họ đợi ở ngân hàng, hay ở bờ sông?', 'u2-14'],
    ['anomaly', 'tính bất thường', 'Đúng ngữ pháp nhưng vi phạm quy tắc ngữ nghĩa, nên câu vô nghĩa.', '*The bachelor is pregnant.* Người đàn ông độc thân ấy đang có thai.', 'u2-15'],

    ['proposition', 'mệnh đề', 'Phần nghĩa của câu trần thuật dùng để mô tả một sự tình.', '*Harry took out the garbage* và *Harry took the garbage out*<br>Harry đem rác đi đổ: hai câu, một mệnh đề', 'u3-1'],
    ['state of affairs', 'sự tình', 'Điều xảy ra hoặc đang có trong thế giới mà câu mô tả.', 'việc Harry đem rác đi đổ', 'u3-1'],
    ['sentence', 'câu', 'Chuỗi từ trừu tượng, ghép theo quy tắc ngữ pháp, đứng sau những lần nói ra.', '*Would you like some coffee?*<br>Cậu có muốn uống chút cà phê không?', 'u3-1'],
    ['utterance', 'phát ngôn', 'Một lần nói cụ thể: một người, một dịp, một mục đích.', '‘Coffee?’ ‘Cà phê nhé?’ (Jane hỏi Steve)', 'u3-1'],
    ['inscription', 'văn tự', 'Sản phẩm của việc nói hay viết ra, khác với quá trình nói. Từ này nay ít dùng.', 'dòng chữ còn lại trên giấy', 'u3-1'],
    ['truth value', 'giá trị chân lý, chân nguỵ', 'Đúng hay sai.', '*John is from Ireland* đúng, nếu John là người Ireland', 'u3-2'],
    ['analytic sentence', 'câu phân tích', 'Luôn đúng, nhờ nghĩa của các từ.', '*Sam’s wife is married.* Vợ của Sam đã có chồng.', 'u3-2'],
    ['contradictory sentence', 'câu nghịch lý', 'Luôn sai, do nghĩa của các từ. Còn gọi là *a contradiction*.', '*Sam is older than himself.* Sam già hơn chính mình.', 'u3-2'],
    ['synthetic sentence', 'câu tổng hợp', 'Đúng hay sai còn tuỳ thực tế.', '*Sam’s wife is German.* Vợ của Sam là người Đức.', 'u3-2'],
    ['paraphrase', 'phỏng nghĩa', 'Diễn đạt cùng một nghĩa bằng cách khác.', '*The police chased the burglar* ⇔ *The burglar was chased by the police*<br>Cảnh sát đuổi theo tên trộm ⇔ Tên trộm bị cảnh sát đuổi theo', 'u3-3'],
    ['entailment', 'kéo theo', 'Câu này đúng thì chắc chắn câu kia cũng đúng.', '*John was killed* ⇒ *John died*<br>John bị giết ⇒ John chết', 'u3-4'],
    ['one-way entailment', 'kéo theo một chiều', 'Suy xuôi được, suy ngược không được. Bắt nguồn từ quan hệ bao nghĩa.', '*Alfred saw a bear* ⇒ *Alfred saw an animal*<br>Alfred thấy một con gấu ⇒ Alfred thấy một con vật', 'u3-4'],
    ['two-way entailment', 'kéo theo hai chiều', 'Suy xuôi, suy ngược đều được. Còn gọi là *mutual entailment*.', 'câu chủ động ⇔ câu bị động của nó', 'u3-4'],

    ['presupposition', 'tiền giả định', 'Điều người nói cho rằng người nghe đã biết rồi, có trước lời nói.', '*Don’t sit on Annie’s sofa* >> *Annie has a sofa*<br>Đừng ngồi lên sofa của Annie >> Annie có một chiếc sofa', 'u4-1'],
    ['existential presupposition', 'tiền giả định tồn tại', 'Vật được nhắc tới thì có thật. Do cụm danh từ sở hữu hoặc xác định gợi ra.', '*my watch* >> *I had a watch*<br>đồng hồ của tôi >> tôi có một cái đồng hồ', 'u4-2'],
    ['factive presupposition', 'tiền giả định hàm thực', 'Điều đi sau *realize, regret, be glad*… thì có thật. Bảng thuật ngữ của sách ghi *factual*.', '*I regret telling him* >> *I told him*<br>Tôi tiếc là đã kể cho anh ấy >> tôi đã kể cho anh ấy', 'u4-2'],
    ['non-factive presupposition', 'tiền giả định hàm hư', 'Điều đi sau *imagine, dream, pretend* thì không có thật.', '*I dreamed I was rich* >> *I was not rich*<br>Tôi mơ thấy mình giàu >> tôi không giàu', 'u4-2'],
    ['lexical presupposition', 'tiền giả định từ vựng', 'Một từ như *again, stop, start* cho biết đã có một chuyện từ trước.', '*You’re late again* >> *You were late before*<br>Em lại đi trễ >> trước đây em từng đi trễ', 'u4-3'],
    ['structural presupposition', 'tiền giả định cấu trúc', 'Câu hỏi *wh-* coi phần còn lại của câu là đúng.', '*When did he leave?* >> *He left*<br>Anh ấy đi lúc nào? >> anh ấy đã đi', 'u4-3'],
    ['counter-factual presupposition', 'tiền giả định phản hàm thực', 'Điều kiện không có thật: ngược lại mới đúng.', '*If I had money* >> *I do not have money*<br>Nếu tôi có tiền >> tôi không có tiền', 'u4-3'],

    ['implicature', 'hàm ngôn', 'Phần nghĩa gửi kèm, nhiều hơn nghĩa của câu chữ.', '‘A hamburger is a hamburger.’<br>‘Hamburger thì cũng là hamburger thôi.’', 'u4-5'],
    ['conversational implicature', 'hàm ngôn hội thoại', 'Điều suy ra từ cuộc trò chuyện. Người nói luôn rút lại được.', '‘You’ve won five dollars.’<br>‘Cậu trúng năm đô-la.’ +> chỉ năm đô thôi', 'u4-5'],
    ['inference', 'suy ý, suy diễn', 'Bất cứ kết luận nào có lý do chính đáng để rút ra từ một câu hay một phát ngôn.', 'kéo theo và hàm ngôn đều là suy ý', 'u4-5'],
    ['co-operative principle', 'nguyên tắc hợp tác', 'Hãy giúp ích cho người nghe hết mức có thể.', 'nền của bốn phương châm hội thoại', 'u4-6'],
    ['conversational maxim', 'phương châm hội thoại', 'Lời chỉ dẫn để trò chuyện cho có hiệu quả. Grice nêu bốn.', 'thật, đủ, đúng chuyện, rõ', 'u4-6'],
    ['maxim of Quality', 'phương châm về chất', 'Nói thật, có bằng chứng.', 'bất chấp: ‘I’m dead.’ ‘Tôi chết rồi.’ (= rất mệt)', 'u4-6'],
    ['maxim of Quantity', 'phương châm về lượng', 'Nói đủ, không thừa.', 'bất chấp: ‘It is 10:44 and 35.6 seconds.’<br>‘10 giờ 44 phút 35,6 giây.’', 'u4-6'],
    ['maxim of Relevance', 'phương châm về tính quan yếu', 'Nói đúng chuyện.', 'bất chấp: ‘We’re going to the movies.’ ‘I’ve got an exam tomorrow.’<br>‘Bọn tôi đi xem phim đây.’ ‘Mai tôi có bài thi.’', 'u4-6'],
    ['maxim of Manner', 'phương châm về phương thức', 'Nói rõ, gọn, có trật tự.', 'bất chấp: ‘I veto I-C-E C-R-E-A-M-S.’<br>‘Tôi phản đối món K-E-M.’', 'u4-6'],
    ['observe a maxim', 'tuân thủ phương châm', 'Nói đúng theo phương châm; hàm ngôn vẫn có thể nảy sinh.', '‘I am out of petrol.’ ‘There is a garage just around the corner.’<br>‘Xe tôi hết xăng rồi.’ ‘Có trạm xăng ngay góc đường kia.’', 'u4-6'],
    ['flout a maxim', 'bất chấp, vi phạm phương châm', 'Cố ý phá phương châm thật lộ liễu, để người nghe nhận ra mà tìm hàm ngôn.', '‘John has two PhDs but I don’t believe he has.’<br>‘John có hai bằng tiến sĩ, nhưng tôi không tin là anh ấy có.’', 'u4-6'],
    ['conventional implicature', 'hàm ngôn ước định', 'Gắn với vài từ như *but, even, yet*; không cần ngữ cảnh.', '*Even John came* +> *We didn’t expect him*<br>Đến John cũng tới +> không ngờ anh ấy tới', 'u4-7'],

    ['speech act', 'hành động ngôn từ', 'Việc làm được bằng lời nói.', 'hứa, cảnh báo, cảm ơn, xin lỗi, đặt tên', 'u4-8'],
    ['locutionary meaning', 'nghĩa mệnh đề', 'Nghĩa cơ bản, đúng theo câu chữ. Còn gọi là *propositional meaning*.', '‘I am thirsty.’: tôi đang khát', 'u4-8'],
    ['illocutionary force', 'lực tại ngôn', 'Tác động mà phát ngôn có thể có đối với người nghe. Còn gọi là *illocutionary meaning*.', '‘I am thirsty.’: nhờ lấy cho cốc nước', 'u4-8'],
    ['representative', 'hành động biểu hiện', 'Mô tả một sự tình; nói chung có thể đúng hoặc sai.', '‘I’m from Canada.’ ‘Tôi là người Canada.’', 'u4-8'],
    ['commissive', 'hành động cam kết', 'Ràng buộc chính người nói vào một việc sẽ làm.', '‘I’ll call the police.’ ‘Tôi sẽ gọi cảnh sát.’', 'u4-8'],
    ['declarative', 'hành động tuyên bố', 'Nói xong là sự tình thay đổi. Người nói phải có thẩm quyền.', '‘I now pronounce you man and wife.’ ‘Giờ đây tôi tuyên bố hai con là vợ chồng.’', 'u4-8'],
    ['directive', 'hành động cầu khiến', 'Khiến người nghe làm một việc.', '‘Clean it up.’ ‘Dọn đi.’', 'u4-8'],
    ['expressive', 'hành động biểu cảm', 'Cho thấy tâm trạng, tình cảm, thái độ của người nói.', '‘I beg your pardon.’ ‘Xin lỗi anh.’', 'u4-8'],
    ['rogative', 'hành động cầu khiến để xin thông tin', 'Loại cầu khiến đặc biệt, thường có dạng câu hỏi. Leech bổ sung.', '‘Where did he go?’ ‘Anh ấy đi đâu rồi?’', 'u4-8'],
    ['direct speech act', 'hành động ngôn từ trực tiếp', 'Dạng câu ăn khớp với việc nó làm.', '‘Come in, please.’ ‘Mời vào.’', 'u4-8'],
    ['indirect speech act', 'hành động ngôn từ gián tiếp', 'Làm việc này thông qua dạng của một việc khác.', '‘Won’t you come in?’ ‘Bạn không vào nhà sao?’: dạng hỏi, việc mời', 'u4-8'],
    ['locutionary act', 'hành động tạo ngôn', 'Nói ra một điều có nghĩa.', 'nói ra câu ‘Shoot the snake!’ ‘Bắn con rắn đi!’', 'u4-10'],
    ['illocutionary act', 'hành động tại ngôn', 'Việc làm khi nói ra câu ấy.', 'ra lệnh bắn con rắn', 'u4-10'],
    ['perlocutionary act', 'hành động xuyên ngôn', 'Kết quả, tác động mà lời nói gây ra.', 'có người bắn con rắn', 'u4-10'],
    ['felicity condition', 'điều kiện hữu hiệu', 'Điều kiện phải có đủ thì hành động ngôn từ mới trọn vẹn.', 'lời hứa: việc sẽ làm, làm được, thật lòng định làm…', 'u4-10'],
    ['performative', 'câu hành ngôn', 'Vừa làm một việc, vừa gọi tên chính việc ấy.', '‘I promise to repay you tomorrow.’ ‘Tôi hứa ngày mai trả tiền bạn.’', 'u4-11'],
    ['constative', 'câu nhận định', 'Nêu ra một điều có thể đúng hoặc sai.', '‘John promised to repay me tomorrow.’ ‘John đã hứa ngày mai trả tiền tôi.’', 'u4-11'],
    ['performative verb', 'vị từ hành ngôn', 'Động từ gọi tên việc đang làm bằng lời.', '*promise* hứa, *warn* cảnh báo, *thank* cảm ơn, *resign* từ chức', 'u4-11'],
    ['explicit performative', 'câu hành ngôn hiển ngôn', 'Có vị từ hành ngôn.', '‘I hereby warn you that you will fail.’<br>‘Tôi cảnh báo là em sẽ trượt.’', 'u4-11'],
    ['implicit performative', 'câu hành ngôn hàm ẩn', 'Vẫn làm việc ấy mà không có vị từ hành ngôn.', '‘If you do not try your best, you’ll fail in the exam.’<br>‘Không cố hết sức thì em sẽ trượt.’', 'u4-11'],

    ['principle of politeness', 'nguyên tắc lịch sự', 'Giữ cho lời nói dễ nghe. Leech nêu hai phương châm.', 'phương châm tán đồng, phương châm xử trí', 'u4-12'],
    ['approbation maxim', 'phương châm tán đồng', 'Bớt chê người ta, thêm khen người ta.', '‘It’s Italian, isn’t it?’ ‘Vang Ý phải không anh?’ thay cho ‘Not really.’ ‘Không thích lắm.’', 'u4-12'],
    ['tact maxim', 'phương châm xử trí', 'Bớt phiền cho người ta, thêm lợi cho người ta.', 'nhờ việc càng phiền, nói càng vòng', 'u4-12'],
    ['deixis', 'trực chỉ', 'Dùng lời nói để “trỏ”.', '*What’s that?* Kia là cái gì vậy?', 'u4-13'],
    ['deictic expression', 'từ trực chỉ', 'Từ dùng để trỏ; phải biết ai nói, ở đâu, lúc nào mới hiểu. Còn gọi là *indexical*.', '*I* tôi, *you* bạn, *here* đây, *that* kia, *now* bây giờ, *tomorrow* ngày mai', 'u4-13'],
    ['personal deixis', 'trực chỉ người', 'Trỏ vào ai.', '*I* tôi, *you* bạn, *he* anh ấy, *she* cô ấy, *we* chúng ta, chúng tôi, *they* họ', 'u4-13'],
    ['spatial deixis', 'trực chỉ không gian', 'Trỏ vào chỗ nào.', '*this* cái này, *that* cái kia, *here* đây, *there* đằng kia', 'u4-13'],
    ['temporal deixis', 'trực chỉ thời gian', 'Trỏ vào lúc nào.', '*now* bây giờ, *then* lúc đó, *tomorrow* ngày mai, thì của động từ', 'u4-13'],
    ['proximal, distal', 'gần, xa người nói', 'Hai phía của từ trực chỉ, lấy người nói làm mốc.', '*here* đây, *now* bây giờ: gần; *there* đằng kia, *then* lúc đó: xa', 'u4-13'],
    ['exclusive ‘we’', 'chúng tôi', '*We* không gồm người nghe.', '‘We clean up after ourselves around here’, nói với khách', 'u4-13'],
    ['inclusive ‘we’', 'chúng ta', '*We* gồm cả người nghe.', 'cũng câu ấy, nói với người mới dọn tới ở', 'u4-13'],
  ].map((x) => [...x.slice(0, 4), 'sem-' + x[4]]);

  page({
    id: 'terms', nav: 'Bảng thuật ngữ', short: 'Thuật ngữ', en: 'Glossary', vi: 'Bảng thuật ngữ Anh – Việt', meta: `${LX.store.terms.sem.length} thuật ngữ, xếp theo thứ tự xuất hiện trong sách`,
    blocks: [
      p('', 'Gõ vào ô lọc bằng tiếng Anh hoặc tiếng Việt, không cần dấu. Lời dịch thuật ngữ theo bảng Anh – Việt in ở cuối sách; lời giải thích ngắn và phần chọn ví dụ do trang web soạn.'),
      w('gloss', { book: 'sem', ph: 'hyponym, bao nghia' }),
      p('', 'Muốn tra một từ không có ở đây? Sách còn dịch hơn hai trăm từ ngữ khác: xem [Danh sách Anh – Việt](#sem-words). Muốn tự kiểm tra? Mở [thẻ ghi nhớ](#sem-cards).'),
    ],
  });

  page({
    id: 'words', nav: 'Danh sách Anh – Việt của sách', short: 'Danh sách Anh – Việt', en: 'English–Vietnamese word list', vi: 'Danh sách thuật ngữ Anh – Việt của sách', pg: '227–251',
    blocks: [
      p('', 'Cuối sách có hai danh sách cùng nội dung: một xếp theo vần A–Z, một xếp theo nhóm ý. Ở đây chúng được gộp làm một, giữ nguyên lời dịch của sách; bấm nút để đổi cách xếp. Tên các nhóm do trang web đặt.'),
      w('wlist', { book: 'sem' }),
      p('', 'Chữ in nhầm trong hai danh sách đã được sửa và ghi ở trang [Đính chính](#sem-errata).'),
    ],
  });

  /* =============== Thẻ ghi nhớ =============== */
  page({
    id: 'cards', nav: 'Thẻ ghi nhớ', short: 'Thẻ ghi nhớ', en: 'Flashcards', vi: 'Thẻ ghi nhớ thuật ngữ', meta: 'Tiến độ được lưu trên máy của bạn',
    blocks: [w('cards', { book: 'sem' }), p('', 'Muốn xem tất cả cùng lúc? Mở [bảng thuật ngữ](#sem-terms).')],
  });
})();
