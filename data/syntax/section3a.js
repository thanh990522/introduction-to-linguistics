/* Section 3, mục 18–29. Cấu trúc, thành tố, bổ ngữ của tính từ (sách trang 99–112) */
(function () {
  const { p, lead, h, h3, q, ul, tb, cards, eq, tip, more, fix, sum, w, ex, nm, st, stx, cut, html } = LX.B;
  const page = (o) => LX.page('syntax', { unit: 'u3', ...o });
  const extra = 'câu hỏi thêm, ngoài sách';
  const odg = (...f) => html(`<div class="odg">${f.map((x) => `<figure><figcaption><span class="en" lang="en">${x[0]}</span> <span class="vi">${x[1]}</span></figcaption>${x[2]}<p class="vi">${LX.md(x[3])}</p></figure>`).join('')}</div>`);
  const T = (x, y, t) => `<text x="${x}" y="${y}">${t}</text>`;

  /* =============== 18–20 =============== */
  page({
    id: 'u3-1', nav: '18–20. Cấu trúc và bốn kiểu quan hệ', short: 'Section 3, mục 18–20', en: 'Structure and types of syntactic structures', vi: 'Cấu trúc và các kiểu cấu trúc cú pháp', pg: '99–103',
    blocks: [
      lead('Words in a phrase are not equals. To see how they are tied together, ask which one can leave.', 'Các từ trong một cụm không ngang hàng. Muốn biết chúng buộc vào nhau thế nào, hãy hỏi: từ nào bỏ đi được?'),
      h('18', 'Structure', 'Cấu trúc', '99'),
      q('The concept of STRUCTURE is essential in distinguishing between the strings of words that are well-formed expressions in the language and those that are not.', 'Burton-Roberts (1997: 8)', 'Khái niệm cấu trúc là thiết yếu để phân biệt chuỗi từ nào là biểu thức đúng của ngôn ngữ, chuỗi từ nào không.'),
      p('This book shows structure with **tree diagrams**. The trees grow upside down: the root is at the top, the words are the leaves.', 'Sách trình bày cấu trúc bằng **sơ đồ cây**. Cây mọc ngược: gốc ở trên cùng, các từ là lá.'),
      st({ vi: 'Những khái niệm này là cơ bản.', t: "(S (NP (DET (DEM These)) (N' (headN concepts))) (VP (Vgrp:intens^ are) (AP:sP/sC (A basic.))))" }),
      p('Other books draw the same sentence in other ways. You only need to recognise them.', 'Sách khác vẽ cùng câu ấy theo kiểu khác. Bạn chỉ cần nhận ra chúng.'),
      odg(
        ['① Fries’ diagram, or upside-down T', 'sơ đồ Fries, sơ đồ chữ T ngược', `<div class="scroll">${LX.cutHTML('[[These > concepts] | [are < basic]]')}</div>`, 'Vạch đứng là nhát cắt, mũi tên chỉ về trung tâm. Có trong Stageberg (1965) và Barsova et al. (1969).'],
        ['② Candelabra diagram', 'sơ đồ giá nến', `<svg viewBox="0 0 360 122" role="img" aria-label="These nối vào concepts, basic nối vào are, rồi hai nhóm nối vào nhau"><path d="M50 32V60H138M138 32V60M226 32V60M310 32V60H226M94 60V96H178M268 60V96H184"/><path class="hd" d="M138 60l-9-5v10zM226 60l9-5v10zM181 96l-9-5v10zM181 96l9-5v10z"/>${T(50, 24, 'These')}${T(138, 24, 'concepts')}${T(226, 24, 'are')}${T(310, 24, 'basic')}</svg>`, 'Mỗi từ là một ngọn nến; nhánh nào gộp trước thì nằm cao hơn. Có trong Barsova et al. (1969).'],
        ['③ Reed and Kellogg’s diagram', 'sơ đồ Reed–Kellogg', `<svg viewBox="0 0 360 122" role="img" aria-label="Đường ngang có concepts và are, ngăn bằng vạch đứng; these treo dưới concepts, basic treo dưới are"><path d="M24 44H336M84 44L108 84M234 44L258 84"/><path class="rd" d="M180 14V58"/>${T(102, 34, 'concepts')}${T(258, 34, 'are')}${T(128, 104, 'these')}${T(280, 104, 'basic')}</svg>`, 'Chủ ngữ và động từ nằm trên đường chính, từ phụ treo bên dưới. Có trong House &amp; Harman (1965).'],
      ),
      more(`Trong cách vẽ Reed–Kellogg thông dụng, tính từ đứng sau *be* nằm luôn **trên đường chính**, ngăn với động từ bằng một gạch chéo ngả về phía chủ ngữ. Sách in *basic* treo bên dưới *are*.<div class="odg"><figure><svg viewBox="0 0 360 104" role="img" aria-label="Đường ngang có concepts, are và basic; giữa are và basic là gạch chéo; these treo dưới concepts"><path d="M14 44H346M66 44L90 78"/><path class="rd" d="M146 14V58M224 14L240 44"/>${T(80, 34, 'concepts')}${T(184, 34, 'are')}${T(292, 34, 'basic')}${T(114, 96, 'these')}</svg></figure></div>`, { title: 'Sơ đồ Reed–Kellogg thường gặp', src: '[Wikipedia, “Reed–Kellogg sentence diagram”](https://en.wikipedia.org/wiki/Reed%E2%80%93Kellogg_sentence_diagram)' }),

      h('19', 'Endocentric and exocentric structures', 'Cấu trúc nội tâm và cấu trúc ngoại tâm', '99–100'),
      h3('19.1', 'Endocentric structure', 'Cấu trúc nội tâm', '99–100'),
      p('In an **endocentric** structure, one of the parts can stand for the whole (Jackson 1980: 26). That part is the **head**.', 'Trong cấu trúc **nội tâm**, một trong các thành phần thay được cho cả cụm (Jackson 1980: 26). Thành phần ấy là **trung tâm**.'),
      tb({ head: ['Cả cụm', 'Thay bằng'], noth: true, rows: [
        ['*their rather dubious jokes* những câu đùa khá khả nghi của họ', '*jokes* những câu đùa'],
        ['*big African lions roaming in the jungle* những con sư tử châu Phi to lớn lang thang trong rừng', '*lions* sư tử'],
      ] }),
      h3('19.2', 'Exocentric structure', 'Cấu trúc ngoại tâm', '100'),
      p('In an **exocentric** structure, no part can stand for the whole. The PP *beside a stream* needs both *beside* and *a stream*. This two-way dependence is written ⇔.', 'Trong cấu trúc **ngoại tâm**, không thành phần nào thay được cả cụm. PP *beside a stream* (bên một con suối) cần cả *beside* lẫn *a stream*. Sự phụ thuộc hai chiều ấy viết là ⇔.'),
      p('The same PP can also be seen as endocentric. It is *beside* that makes the phrase a phrase of place, so *beside* is its head and *a stream* is the complement of that head (Burton-Roberts 1997: 43).', 'Cũng PP ấy có thể xem là nội tâm. Chính *beside* làm cho cả cụm mang nghĩa nơi chốn, nên *beside* là trung tâm, còn *a stream* là bổ ngữ của trung tâm (Burton-Roberts 1997: 43).'),
      eq('(H) *beside* ⇔ *a stream* (C)', '(trung tâm) ⇔ (bổ ngữ)'),
      p('On this view every phrase has a head: a noun in an NP, a verb in a VP, a preposition in a PP, an adjective in an AP (Jacobs 1995: 51).', 'Theo cách nhìn này, cụm nào cũng có trung tâm: danh từ trong NP, động từ trong VP, giới từ trong PP, tính từ trong AP (Jacobs 1995: 51).'),
      tb({ cap: 'Bảng chốt của mục 19', pg: 100, head: ['Cấu trúc', 'Nội tâm', 'Ngoại tâm'], rows: [
        [nm('modification', 'bổ nghĩa'), '✓', ''],
        [nm('complementation', 'bổ túc'), '✓', ''],
        [nm('co-ordination', 'đẳng lập'), '✓', ''],
        [nm('predication', 'chủ–vị'), '', '✓'],
        [nm('prepositional phrase', 'cụm giới từ'), '✓ xem giới từ là trung tâm', '✓ xem hai bên cần nhau'],
      ] }),
      more('Hai chữ “nội tâm” đang được dùng theo hai nghĩa. **Nghĩa hẹp**: có một thành phần **thay được** cả cụm. **Nghĩa rộng**: cụm **có trung tâm**. *Saw many things* không rút lại còn *saw* được, nên theo nghĩa hẹp nó là ngoại tâm. Sách vẫn xếp bổ túc vào nội tâm, vì theo nghĩa rộng thì *saw* là trung tâm của VP. Đi thi, hãy nêu rõ bạn dùng nghĩa nào.', { title: 'Vì sao bổ túc cũng gọi là nội tâm?' }),
      tip('*Endo-* là ‘bên trong’, *exo-* là ‘bên ngoài’. **Nội tâm**: trong nhà có người đủ tư cách đứng ra đại diện cả nhà. **Ngoại tâm**: không ai trong nhà đại diện một mình được.', 'Trong nhà hay ngoài nhà'),

      h('20', 'Types of syntactic structures', 'Các kiểu cấu trúc cú pháp', '100–103'),
      cards([
        { ic: 'arrow-right', en: 'Modification', vi: 'bổ nghĩa', body: ['one-way ⇒', 'một chiều: một bên bỏ được'], ex: '*rather* ⇒ *dubious*' },
        { ic: 'arrow-left-right', en: 'Complementation', vi: 'bổ túc', body: ['two-way ⇔', 'hai chiều: thiếu bên nào cũng hỏng'], ex: '*saw* ⇔ *many things*' },
        { ic: 'equal', en: 'Coordination', vi: 'đẳng lập', body: ['equals joined by a conjunction', 'ngang hàng, nối bằng liên từ'], ex: '*Max **and** Adrian*' },
        { ic: 'split', en: 'Predication', vi: 'chủ–vị', body: ['subject + predicate', 'chủ ngữ + vị ngữ'], ex: '*Ducks* | *paddled.*' },
      ], { min: 210 }),

      h3('20.1', 'Structure of modification', 'Cấu trúc bổ nghĩa', '100–101'),
      p('Take the phrase *their rather dubious jokes* apart and see what survives.', 'Hãy tháo rời cụm *their rather dubious jokes* xem phần nào còn đứng được.'),
      w('slot', { title: 'Bỏ thử từng phần', sub: 'Bấm từng dòng: phần còn lại có còn là một cụm tiếng Anh không?', items: [
        ['their rather dubious jokes', 1, 'Nguyên cụm: những câu đùa khá khả nghi của họ.'],
        ['their dubious jokes', 1, 'Bỏ *rather* vẫn ổn. *Dubious* không cần *rather*.'],
        ['their rather jokes', 0, 'Bỏ *dubious* thì *rather* mất chỗ bám. Vậy *rather* cần *dubious*.'],
        ['their jokes', 1, 'Bỏ cả *rather dubious* vẫn ổn. *Jokes* không cần *rather dubious*.'],
        ['their rather dubious', 0, 'Bỏ *jokes* thì cả cụm sụp. Vậy *jokes* là trung tâm.'],
      ] }),
      tb({ head: ['Thành phần bổ nghĩa', 'Phụ thuộc vào', 'Trung tâm'], noth: true, rows: [
        ['*rather*', '⇒', '*dubious*'],
        ['*rather dubious*', '⇒', '*jokes*'],
        ['*their*', '⇒', '*rather dubious jokes*'],
      ] }),
      cut({ vi: 'Ba tầng bổ nghĩa, ba mũi tên cùng chỉ về phía trung tâm.', t: '[their > [[rather > dubious] > jokes]]' }),

      h3('20.2', 'Structure of complementation', 'Cấu trúc bổ túc', '101'),
      p('In *saw many things*, neither part can stand for the whole VP. *Saw* is the head, *many things* is its complement, and each needs the other.', 'Trong *saw many things* (thấy nhiều thứ), không phần nào một mình thay được cả VP. *Saw* là trung tâm, *many things* là bổ ngữ của nó; bên này cần bên kia.'),
      eq('(head) *saw* ⇔ *many things* (complement)', 'động từ đơn chuyển tiếp ⇔ cụm danh từ'),

      h3('20.3', 'Structure of coordination', 'Cấu trúc đẳng lập', '101–103'),
      p('*Max **and** Adrian* is a **coordinate noun phrase** (Co-NP). It has as many heads as there are nouns joined in it. The other coordinators are ***but*** and ***or*** (Burton-Roberts 1997: 67).', '*Max **and** Adrian* là **cụm danh từ đẳng lập** (Co-NP). Nối bao nhiêu danh từ thì có bấy nhiêu trung tâm. Hai liên từ đẳng lập khác là ***but*** và ***or*** (Burton-Roberts 1997: 67).'),
      p('The coordinator belongs to neither side (Stageberg 1965: 273). That is why it hangs on a dashed line.', 'Liên từ không thuộc về bên nào (Stageberg 1965: 273). Vì thế trong cây nó treo bằng nét đứt.'),
      st(
        { n: '(1)a', vi: 'Max và Adrian', t: '(Co-NP (NP1 (N1 Max)) (~Conj and) (NP2 (N2 Adrian)))' },
        { n: '(1)b', vi: 'bánh kẹp, đồ gia vị và cà phê', t: '(Co-NP (NP1 (N1 sandwiches,)) (NP2 (N2 relish,)) (~Conj and) (NP3 (N3 coffee)))' },
      ),
      p('*Stuffy and hot* is a coordinate adjective phrase (Co-AP). Add the degree adverb (DEG) *too*, and its place in the tree decides what it covers.', '*Stuffy and hot* (ngột ngạt và nóng) là cụm tính từ đẳng lập (Co-AP). Thêm trạng từ mức độ (DEG) *too* vào, vị trí của nó trong cây quyết định nó phủ tới đâu.'),
      stx({ cap: 'Một chữ *too*, ba vị trí' },
        { n: '(2)a', vi: 'quá ngột ngạt và quá nóng: *too* phủ **cả hai** tính từ', t: '(AP (DEG too) (Co-AP (A1 stuffy) (~Conj and) (A2 hot)))' },
        { n: '(2)b', vi: 'quá ngột ngạt, và nóng: *too* chỉ phủ *stuffy*', t: '(Co-AP (AP1 (DEG too) (A stuffy)) (~Conj and) (AP2 (A hot)))' },
        { n: '(2)c', vi: 'ngột ngạt, và quá nóng: *too* chỉ phủ *hot*', t: '(Co-AP (AP1 (A stuffy)) (~Conj and) (AP2 (DEG too) (A hot)))' },
      ),
      ex({ id: 'q102', title: 'Câu hỏi của sách về cụm (2)b', short: 'Câu hỏi trang 102', pg: 102, own: 'sách chỉ vẽ cây (2)b, lời giải tự soạn', type: 'open', qen: true, items: [
        { q: 'Describe the internal structure of the phrase marked (2)b.', a: '*Too stuffy and hot* là một Co-AP gồm hai AP: AP₁ *too stuffy* và AP₂ *hot*, nối bằng *and*.', w: 'Bên trong AP₁, *too* (DEG) bổ nghĩa cho trung tâm *stuffy*. AP₂ chỉ có một tính từ. Hai AP ngang hàng nhau, liên từ đứng ngoài cả hai.', st: { t: '(Co-AP (AP1 (DEG too) (A stuffy)) (~Conj and) (AP2 (A hot)))' } },
        { q: 'In what way(s) is it different from that of (2)a?', a: 'Khác ở **tầng** của *too*. Ở (2)a, *too* đứng **ngoài** khối đẳng lập nên phủ cả *stuffy* lẫn *hot*; ở (2)b, *too* đứng **trong** AP₁ nên chỉ phủ *stuffy*.', w: 'Kéo theo ba điểm khác. Nút trên cùng: (2)a là AP, (2)b là Co-AP. Thứ được nối: (2)a nối hai A, (2)b nối hai AP. Nghĩa: (2)a là quá ngột ngạt và **quá** nóng, (2)b là quá ngột ngạt và (chỉ) nóng. Hai cụm viết giống hệt nhau, đây là một trường hợp **mơ hồ cấu trúc**.', st: { t: '(AP (DEG too) (Co-AP (A1 stuffy) (~Conj and) (A2 hot)))' } },
      ] }),
      p('Prepositions and whole PPs can be coordinated too: (3)a is a coordination of prepositions (Co-P), (3)b a coordinate prepositional phrase (Co-PP).', 'Giới từ và cả PP cũng nối đẳng lập được: (3)a nối hai giới từ (Co-P), (3)b nối hai cụm giới từ (Co-PP).'),
      st(
        { n: '(3)a', vi: 'lên và xuống cầu thang', t: '(PP (Co-P (P1 up) (~Conj and) (P2 down)) (NP^ the stairs))' },
        { n: '(3)b', vi: 'trong nền móng và dưới các rui mái', t: '(Co-PP (PP1 (P1 in) (NP1^ the foundation)) (~Conj and) (PP2 (P2 under) (NP2^ the rafters)))' },
      ),
      p('Two rules hold for all of (1)–(3).', 'Hai quy tắc đúng với mọi ví dụ từ (1) đến (3).'),
      ul(
        ['The mother and the sisters of the coordinator carry the same category label (Burton-Roberts 1997: 71): NP + NP make a Co-NP.', 'Nút mẹ và các nút chị em của liên từ mang cùng một nhãn từ loại (Burton-Roberts 1997: 71): NP + NP thành Co-NP.'],
        ['The parts joined should be of exactly equal value (Campbell 1962: 5).', 'Các phần được nối phải ngang giá trị với nhau (Campbell 1962: 5).'],
      ),

      h3('20.4', 'Structure of predication', 'Cấu trúc chủ–vị', '103'),
      p('Divide a sentence into the fewest parts possible and you get two: an NP, the **subject**, and a VP, the **predicate**. However long the sentence, the first cut falls in the same place.', 'Chia câu thành ít phần nhất có thể, bạn được hai: NP là **chủ ngữ** và VP là **vị ngữ**. Câu dài đến đâu, nhát cắt đầu tiên vẫn rơi vào chỗ ấy.'),
      st({ n: '(4)a', vi: 'Vịt bơi.', t: '(S (NP:subject^ Ducks) (VP:predicate^ paddled.))', rows: [
        ['(4)b', 'The ducks|are paddling away.', 'Đàn vịt đang bơi đi.'],
        ['(4)c', 'Those gigantic ducks|were paddling away furiously.', 'Những con vịt khổng lồ ấy đang quẫy nước bơi đi dữ dội.'],
        ['(4)d', 'The mouth-watering duck on the table|won’t be paddling away again.', 'Con vịt thơm phức trên bàn sẽ chẳng bơi đi đâu được nữa.'],
        ['(4)e', 'The ones over there|must have paddled for a while.', 'Những con đằng kia chắc đã bơi được một lúc.'],
        ['(4)f', 'Those on the left|have been paddling noisily.', 'Những con bên trái nãy giờ bơi rất ồn.'],
        ['(4)g', 'Mine|kept on paddling quickly.', 'Con của tôi cứ bơi nhanh mãi.'],
        ['(4)h', 'These|did paddle.', 'Những con này có bơi thật.'],
        ['(4)i', 'They|did.', 'Chúng có bơi.'],
      ] }),
      q('One way of thinking of these functions is to think of the subject as being used to mention something and the predicate as used to say something true or false about the subject.', 'Burton-Roberts (1997: 31)', 'Có thể hình dung: chủ ngữ dùng để nhắc tới một cái gì đó, vị ngữ dùng để nói một điều đúng hoặc sai về nó.'),
      p('Inside an NP or a VP that has more than one word you find modification. Between the NP and the VP you find predication.', 'Bên trong NP hay VP có hơn một từ là quan hệ bổ nghĩa. Giữa NP và VP là quan hệ chủ–vị.'),
      tip('**Bổ nghĩa** là khách đi nhờ xe: khách xuống xe vẫn chạy, tài xế xuống thì xe đứng.<br>**Bổ túc** là đôi đũa: thiếu một chiếc là không gắp được.<br>**Đẳng lập** là đôi quang gánh: hai thúng nặng ngang nhau, liên từ là đòn gánh, không nằm trong thúng nào.<br>**Chủ–vị** là lời giới thiệu: nêu một người, rồi kể gì đó về người ấy.', 'Bốn hình ảnh cho bốn kiểu'),

      ex({ id: 'q1', title: 'Tự kiểm tra: kiểu cấu trúc nào?', own: extra, type: 'choice', cols: 2, en: 'Name the structure between the two parts.', vi: 'Hai phần (ngăn bằng gạch đứng) có quan hệ kiểu nào?', opts: ['Bổ nghĩa', 'Bổ túc', 'Đẳng lập', 'Chủ–vị'], items: [
        { q: '*extremely* | *quickly*', a: 0, w: 'Bỏ *extremely* vẫn còn *quickly*; bỏ *quickly* thì hỏng. Một chiều.' },
        { q: '*devoured* | *the pie*', a: 1, w: '*Devour* ‘ăn ngấu nghiến’ bắt buộc có tân ngữ: {*}*He devoured.* Hai bên cần nhau.' },
        { q: '*poor* | *but* | *honest*', a: 2, w: 'Hai tính từ ngang hàng nối bằng *but*. Bỏ một bên, bên kia vẫn dùng được.' },
        { q: '*The baby* | *slept.*', a: 3, w: 'NP chủ ngữ và VP vị ngữ. Đây là nhát cắt đầu tiên của cả câu.' },
        { q: '*a glass* | *of milk*', a: 0, w: 'Bỏ *of milk* vẫn còn *a glass*; bỏ *glass* thì hỏng.' },
        { q: '*under* | *the table*', a: 1, w: 'Giới từ là trung tâm, NP là bổ ngữ của nó: *under* ⇔ *the table*. Xem PP là ngoại tâm cũng được, quan hệ vẫn là hai chiều.' },
        { q: '*sink* | *or* | *swim*', a: 2, w: 'Hai động từ cùng loại, nối bằng *or*. Không bên nào phụ thuộc bên nào.' },
        { q: '*They* | *did.*', a: 3, w: 'Câu hai từ vẫn đủ chủ ngữ và vị ngữ, như (4)i.' },
      ] }),
      fix('Trang 99: *Candelabra’s diagrams* viết như thể Candelabra là tên người. *Candelabra* là giá nến nhiều nhánh, gọi theo hình dáng sơ đồ; chỉ Fries, Reed và Kellogg là tên người.<br>Trang 102: *The prepositional phrase … contain* phải là *contains*.', '99, 102'),
      sum(
        ['Endocentric = has a head inside. Exocentric = no part can stand for the whole.', 'Nội tâm = có trung tâm bên trong. Ngoại tâm = không phần nào thay được cả cụm.'],
        ['Modification ⇒, complementation ⇔, coordination = equals, predication = NP | VP.', 'Bổ nghĩa ⇒, bổ túc ⇔, đẳng lập = ngang hàng, chủ–vị = NP | VP.'],
        ['The test: leave a part out and see what falls.', 'Phép thử: bỏ một phần đi, xem cái gì đổ.'],
      ),
    ],
  });

  /* =============== 21–25 =============== */
  page({
    id: 'u3-2', nav: '21–25. Thành tố trực tiếp', short: 'Section 3, mục 21–25', en: 'Constructions, constituents, immediate constituents', vi: 'Kết cấu, thành tố, thành tố trực tiếp', pg: '104–107',
    blocks: [
      lead('A sentence is not a string of beads. It is boxes inside boxes.', 'Câu không phải là chuỗi hạt xâu vào nhau. Câu là hộp nằm trong hộp.'),
      h('21', 'Constructions vs. constituents', 'Kết cấu và thành tố', '104'),
      p('A **construction** is any significant group of words (or morphemes). A **constituent** is any word, construction or morpheme that enters into some larger construction.', '**Kết cấu** là một nhóm từ (hoặc hình vị) có quan hệ thật với nhau. **Thành tố** là bất kỳ từ, kết cấu hay hình vị nào tham gia vào một kết cấu lớn hơn.'),
      p('The example is *The old man who lives there has gone to his son’s house.*', 'Câu ví dụ: *The old man who lives there has gone to his son’s house.* Ông cụ sống ở đằng kia đã sang nhà con trai.'),
      tb({ head: ['Nhóm từ', 'Là kết cấu?', 'Là thành tố?'], rows: [
        ['*old man*', '✓ hai từ gắn với nhau', '✓ nằm trong *the old man*'],
        ['*the old man who lives there*', '✓', '✓ là chủ ngữ của câu'],
        ['*man*', '✗ chỉ có một từ, một hình vị', '✓'],
        ['*lives*', '✗ ở cấp cú pháp: chỉ là một từ<br>✓ ở cấp hình thái: *live* + *-s*', '✓'],
        ['*there has*', '✗ hai từ không liên hệ trực tiếp', '✗'],
        ['*man who*', '✗', '✗'],
        ['cả câu', '✓', '✗ không còn kết cấu nào lớn hơn chứa nó'],
      ] }),
      p('Other constructions in the same sentence: *lives there*, *the man who lives there*, *has gone*, *to his son’s house*, *has gone to his son’s house*.', 'Các kết cấu khác trong câu: *lives there*, *the man who lives there*, *has gone*, *to his son’s house*, *has gone to his son’s house*.'),
      eq('words ≤ constituents · constructions ≤ sentences', 'Trong cú pháp, thành tố nhỏ nhất là **từ**, kết cấu lớn nhất là **câu**. Mọi thứ nằm giữa vừa là kết cấu vừa là thành tố.'),
      tip('Viên gạch chỉ dùng **để xây**: thành tố. Ngôi nhà chỉ là thứ **được xây**: kết cấu. Bức tường thì vừa được xây từ gạch, vừa dùng để xây nhà: cả hai.', 'Gạch, tường, nhà'),

      h('22', 'Immediate and ultimate constituents', 'Thành tố trực tiếp và thành tố cuối cùng', '104–105'),
      h3('22.1', 'Immediate constituents (IC)', 'Thành tố trực tiếp', '104–105'),
      p('An **immediate constituent** is one of the two parts into which a construction is directly divided (Stageberg 1965: 263). Its ICs are its constituents on the next lower level, no further.', '**Thành tố trực tiếp** (IC) là một trong hai phần mà một kết cấu được chia ra trực tiếp (Stageberg 1965: 263). IC của một kết cấu là các thành tố ở ngay tầng dưới nó, không xuống sâu hơn.'),
      cut({ vi: 'Mỗi vạch đỏ là một nhát cắt. Vạch càng dài thì nhát cắt càng ở tầng trên.', t: '[[[the | [old | man]] | [who | [lives | there]]] | [[has | gone] | [to | [[[his | son] | ’s] | house]]]]' }),
      tb({ cap: 'Đọc hình trên theo từng tầng', head: ['Kết cấu', 'Hai IC của nó'], noth: true, rows: [
        ['cả câu', '*the old man who lives there* | *has gone to his son’s house*'],
        ['*the old man who lives there*', '*the old man* | *who lives there*'],
        ['*has gone to his son’s house*', '*has gone* | *to his son’s house*'],
        ['*the old man*', '*the* | *old man*'],
        ['*who lives there*', '*who* | *lives there*'],
        ['*has gone*', '*has* | *gone*'],
        ['*to his son’s house*', '*to* | *his son’s house*'],
        ['*old man* · *lives there*', '*old* | *man* · *lives* | *there*'],
        ['*his son’s house*', '*his son’s* | *house*'],
        ['*his son’s*', '*his son* | *’s*'],
        ['*his son*', '*his* | *son*'],
      ] }),
      h3('22.2', 'Ultimate constituents (UC)', 'Thành tố cuối cùng', '105'),
      p('**Ultimate constituents** are the smallest pieces, where cutting stops. For a word they are its morphemes (Stageberg 1965: 98). For a sentence they are its words, plus the possessive morpheme in some cases.', '**Thành tố cuối cùng** (UC) là những mảnh nhỏ nhất, cắt tới đó là dừng. Với một từ, đó là các hình vị của nó (Stageberg 1965: 98). Với một câu, đó là các từ, có khi thêm hình vị sở hữu.'),
      p('The sentence above has thirteen: *the, old, man, who, lives, there, has, gone, to, his, son, ’s, house*. Thirteen pieces always take twelve cuts.', 'Câu trên có mười ba thành tố cuối cùng: *the, old, man, who, lives, there, has, gone, to, his, son, ’s, house*. Mười ba mảnh thì luôn cần mười hai nhát cắt.'),
      w('icut', { title: 'Tập cắt thành tố trực tiếp', sub: 'Mỗi lượt chia cụm đang sáng thành hai phần. Bấm vào khe giữa hai từ để cắt.', items: [
        { t: '[[Old > Sam] | [sunbathed < [beside | [a > stream]]]]', vi: 'Bác Sam già tắm nắng bên một con suối.', why: ['Nhát đầu của mọi câu: chủ ngữ | vị ngữ.', '*Old* bổ nghĩa cho *Sam*.', '*Beside a stream* là cả một cụm chỉ chỗ, thay bằng *there* được.', 'Giới từ | NP làm bổ ngữ.', 'Từ hạn định | danh từ.'] },
        { t: '[[My > brother] | [was | [an > [outstanding > student]]]]', vi: 'Anh tôi từng là một học sinh xuất sắc.', why: ['Chủ ngữ | vị ngữ.', 'Từ hạn định | danh từ.', 'Động từ | bổ ngữ của chủ ngữ.', '*An* đứng ngoài cả khối *outstanding student*.', 'Tính từ | danh từ.'] },
        { t: '[[[the > [old > man]] < [who | [lives < there]]] | [[has > gone] < [to | [[[his > son] | ’s] > house]]]]', vi: 'Ông cụ sống ở đằng kia đã sang nhà con trai.', why: ['Chủ ngữ dài sáu từ, nhưng thay được bằng một chữ *he*.', 'Mệnh đề quan hệ đứng ngoài cả cụm *the old man*.', '*To his son’s house* thay được bằng *there*.', '*The* | *old man*.', 'Chủ ngữ *who* | vị ngữ *lives there*.', 'Trợ động từ | động từ chính.', 'Giới từ | NP.', 'Tính từ | danh từ.', 'Động từ | trạng từ.', '*His son’s* thay được bằng *his*.', 'Hình vị sở hữu bám vào **cả cụm** *his son*, không riêng gì *son*.', 'Từ hạn định | danh từ.'] },
      ] }),

      h('23', 'Immediate constituents of a sentence', 'Thành tố trực tiếp của câu', '105–106'),
      p('Are words the immediate constituents of the sentence that contains them? Suppose they are. Then the tree is flat, and it fits a jumble just as well as a real sentence.', 'Từ có phải là thành tố trực tiếp của câu chứa nó không? Cứ cho là phải. Khi đó cây sẽ phẳng lì, và nó vừa vặn với một mớ từ lộn xộn y như với một câu thật.'),
      st(
        { n: '(1)', vi: 'Bác Sam già tắm nắng bên một con suối.', t: '(S ( Old) ( Sam) ( sunbathed) ( beside) ( a) ( stream.))' },
        { n: '(2)', ok: 0, vi: 'Cùng sáu từ, xáo trộn.', t: '(S ( Stream) ( old) ( Sam) ( sunbathed) ( beside) ( a.))' },
        { n: '(3)', ok: 0, vi: 'Cùng sáu từ, xáo kiểu khác.', t: '(S ( Sunbathed) ( old) ( beside) ( stream) ( a) ( Sam.))' },
      ),
      p('The flat tree cannot say why (1) is English and (2) and (3) are not. Words first form groups, and the groups have their own places in the sentence.', 'Cây phẳng không giải thích được vì sao (1) là tiếng Anh còn (2) và (3) thì không. Từ phải họp thành nhóm trước, rồi mỗi nhóm mới có vị trí riêng trong câu.'),
      q('In short, while sentences CONTAIN words, they don’t CONSIST (just of) words.', 'Burton-Roberts (1997: 12)', 'Nói gọn: câu **có chứa** từ, nhưng câu không phải chỉ **gồm** các từ.'),
      stx({ cap: 'Cây có tầng của câu (1), vẽ thêm để so sánh' },
        { n: '(1)', vi: 'Hai nhánh chính: ai? | làm gì, ở đâu?', t: "(S (NP (N' (AP (A Old)) (N' (headN Sam)))) (VP (Vgrp:intrans^ sunbathed) (PP:opA_of_Place (P beside) (NP^ a stream.))))" }),

      h('24', 'Between word and sentence', 'Các tầng giữa từ và câu', '106'),
      p('Since words do not go straight into sentences, there must be levels in between. They are called **phrase** and **clause** (Jackson 1980: 4).', 'Vì từ không đi thẳng vào câu, phải có những tầng ở giữa. Đó là **cụm từ** và **mệnh đề** (Jackson 1980: 4).'),
      tb({ head: ['Ví dụ', 'Gồm'], noth: true, rows: [
        ['(1) *My brother was an outstanding student.* Anh tôi từng là một học sinh xuất sắc.', '**hai cụm**: NP *my brother* làm chủ ngữ, VP *was an outstanding student* làm vị ngữ'],
        ['(2) *My brother was an outstanding student, **but** I was not.* Anh tôi từng là một học sinh xuất sắc, còn tôi thì không.', '**hai mệnh đề độc lập**, nối bằng liên từ *but*'],
      ] }),
      html(`<ol class="stair">${[['word', 'từ', 'brother'], ['phrase', 'cụm từ', 'my brother'], ['clause', 'mệnh đề', 'my brother was an outstanding student'], ['sentence', 'câu', 'My brother was an outstanding student, but I was not.']].map((x, i) => `<li style="--i:${i}"><b lang="en">${x[0]}</b><span>${x[1]}</span><i class="en" lang="en">${x[2]}</i></li>`).join('')}</ol>`),

      h('25', 'Modifiers vs. complements', 'Thành phần bổ nghĩa và bổ ngữ', '106–107'),
      h3('25.1', 'Modifier', 'Thành phần bổ nghĩa', '106'),
      p('A **modifier** is a subordinate element in an endocentric structure. It describes, limits or intensifies the head, or adds to its meaning (Stageberg 1965: 230). In *the blue shirt*, *blue* describes the shirt, shuts out the other colours and adds to the bare meaning of *shirt*.', '**Thành phần bổ nghĩa** là phần phụ trong một cấu trúc nội tâm. Nó miêu tả, giới hạn, nhấn mạnh trung tâm hoặc thêm nghĩa cho trung tâm (Stageberg 1965: 230). Trong *the blue shirt* (cái áo xanh), *blue* tả cái áo, loại các màu khác ra, và thêm nghĩa cho *shirt*.'),
      p('Modifiers stand before or after the head. Sometimes other words come between them (Stageberg 1965: 231).', 'Thành phần bổ nghĩa đứng trước hoặc sau trung tâm. Có khi giữa chúng còn chen từ khác (Stageberg 1965: 231).'),
      cut({ vi: 'một con bướm trong vườn đang chấp chới giữa các khóm hoa', t: '[[[a > butterfly] < in the garden] < which was fluttering among the flowers]' }),
      p('The relative clause belongs to *butterfly*, although *in the garden* stands between them.', 'Mệnh đề quan hệ là của *butterfly*, dù *in the garden* chen vào giữa.'),
      h3('25.2', 'Complement', 'Bổ ngữ', '106–107'),
      p('A **complement** completes something. Linguists agree on that much, but not on what counts.', '**Bổ ngữ** là phần làm cho trọn vẹn. Các nhà ngôn ngữ đồng ý tới đó, nhưng không thống nhất những gì được gọi là bổ ngữ.'),
      tb({ pg: 107, head: ['Loại bổ ngữ', 'Ví dụ', 'Richards et al. (1985: 52)', 'Jacobs (1995: 58–60, 99–101)', 'Stageberg (1965: 165, 275)'], rows: [
        [nm('subject complement', 'của chủ ngữ'), '*She is **a doctor**.* Cô ấy là bác sĩ.', '✓', '✓', '✓'],
        [nm('object complement', 'của tân ngữ'), '*We made her **the chairperson**.* Chúng tôi bầu bà ấy làm chủ toạ.', '✓', '✓', '✓'],
        [nm('adjective complement', 'của tính từ'), '*I’m glad **that you can come**.* Tôi mừng là bạn đến được.', '✓', '✓', '✓'],
        [nm('complement of a preposition', 'của giới từ'), '*They argued about **what to do**.* Họ tranh cãi về việc phải làm gì.', '✓', '✓', ''],
        [nm('noun complement', 'của danh từ'), '*the story **that Eleanor had met with the senator*** chuyện Eleanor đã gặp vị thượng nghị sĩ<br>*the news **of her marriage*** tin cô ấy kết hôn', '', '✓', ''],
        [nm('direct and indirect object', 'tân ngữ trực tiếp, gián tiếp'), '(mọi tân ngữ của động từ)', '', '', '✓'],
      ] }),
      p('For Stageberg, complements are the completers of the **verb**, so objects belong there too.', 'Với Stageberg, bổ ngữ là phần làm trọn nghĩa cho **động từ**, nên tân ngữ cũng tính vào.'),
      tip('Gặp chữ *complement* trong đề thi, hãy hỏi ngay: bổ ngữ **của cái gì**? Của chủ ngữ, tân ngữ, tính từ, giới từ hay danh từ. Trả lời được câu đó là xong một nửa.', 'Bổ ngữ của ai?'),

      ex({ id: 'q1', title: 'Tự kiểm tra: kết cấu hay thành tố?', own: extra, type: 'choice', cols: 2, en: 'Look at the sentence: The tired nurse sat beside the window.', vi: 'Xét câu *The tired nurse sat beside the window.* (Cô y tá mệt mỏi ngồi bên cửa sổ.) Mỗi nhóm dưới đây là gì?', opts: ['Chỉ là kết cấu', 'Chỉ là thành tố', 'Cả hai', 'Không là gì'], items: [
        { q: '*the tired nurse*', a: 2, w: 'Ba từ gắn với nhau thành một cụm, nên là kết cấu. Cụm ấy làm chủ ngữ của câu, nên cũng là thành tố.' },
        { q: '*nurse sat*', a: 3, w: 'Nhát cắt đầu tiên đi qua đúng giữa hai từ này. Chúng không liên hệ trực tiếp.' },
        { q: '*window*', a: 1, w: 'Một từ, một hình vị, không còn gì để chia, nên không phải kết cấu. Nó là viên gạch xây nên *the window*.' },
        { q: '*beside the window*', a: 2, w: 'Một cụm giới từ gồm hai phần, nên là kết cấu. Nó nằm trong cụm động từ *sat beside the window*, nên cũng là thành tố.' },
        { q: 'cả câu', a: 0, w: 'Kết cấu lớn nhất, không nằm trong kết cấu nào nữa.' },
        { q: '*the tired*', a: 3, w: '*The* đi với cả khối *tired nurse*, không đi riêng với *tired*.' },
      ] }),
      ex({ id: 'q2', title: 'Tự kiểm tra: bổ nghĩa hay bổ ngữ?', own: extra, type: 'choice', cols: 2, en: 'Is the underlined part a modifier or a complement?', vi: 'Phần gạch chân là thành phần bổ nghĩa hay bổ ngữ? Nếu là bổ ngữ thì của cái gì?', opts: ['Bổ nghĩa', 'Bổ ngữ'], items: [
        { q: '*the <u>blue</u> shirt*', a: 0, w: 'Bỏ *blue* vẫn còn *the shirt* ✓. Phần này tuỳ ý, chỉ tả thêm.' },
        { q: '*She became <u>a judge</u>.* Cô ấy trở thành thẩm phán.', a: 1, w: '*Became* không thể thiếu phần này: {*}*She became*. *A judge* chính là *she*, nên đây là bổ ngữ của **chủ ngữ**.' },
        { q: '*the fact <u>that he lied</u>* việc anh ta nói dối', a: 1, w: 'Bổ ngữ của **danh từ** *fact*: mệnh đề cho biết sự việc đó là gì.' },
        { q: '*the lies <u>that he told</u>* những lời nói dối anh ta kể', a: 0, w: 'Mệnh đề quan hệ, bổ nghĩa cho *lies*: *that* thay cho *lies* và là tân ngữ của *told*.' },
        { q: '*He is interested in <u>old maps</u>.* Anh ấy thích bản đồ cổ.', a: 1, w: 'Giới từ *in* phải có thứ gì theo sau: {*}*He is interested in*. Vậy đây là bổ ngữ của **giới từ**.' },
        { q: '*a <u>very</u> long day*', a: 0, w: '*Very* cho biết *long* tới mức nào. Bỏ đi vẫn còn *a long day* ✓.' },
      ] }),
      fix('Trang 106: câu ví dụ in *My bother*, đúng là *My brother* (hai lần).<br>Trang 107: *Many nouns … takes* phải là *take*.', '106–107'),
      sum(
        ['Construction = built from parts. Constituent = part of something larger.', 'Kết cấu = được xây từ các phần. Thành tố = là phần của cái lớn hơn.'],
        ['IC analysis cuts in two, level by level, until only words are left.', 'Phân tích IC là cắt đôi, từng tầng một, đến khi chỉ còn từ.'],
        ['Sentences contain words, but they are made of phrases.', 'Câu có chứa từ, nhưng câu được làm bằng các cụm.'],
      ),
    ],
  });

  /* =============== 26–29 =============== */
  page({
    id: 'u3-3', nav: '26–29. Bổ ngữ của tính từ', short: 'Section 3, mục 26–29', en: 'Adjective complements and classes of adjectives', vi: 'Bổ ngữ của tính từ, phân loại tính từ', pg: '108–112',
    blocks: [
      lead('Some adjectives are complete on their own. Others leave the listener waiting: *She is fond* … of what?', 'Có tính từ tự nó đã đủ. Có tính từ nói ra là người nghe phải chờ tiếp: *She is fond* … thích cái gì?'),
      h('26', 'Types of adjective complements', 'Các loại bổ ngữ của tính từ', '108'),
      p('An **adjective complement** completes the meaning of the head adjective in a predicative AP. It comes in three forms.', '**Bổ ngữ của tính từ** làm trọn nghĩa cho tính từ trung tâm trong một cụm tính từ làm vị ngữ. Nó có ba dạng.'),
      tb({ head: ['Dạng bổ ngữ', 'Tính từ', 'Ví dụ'], rows: [
        [nm('a prepositional phrase', 'cụm giới từ'), '*averse, free, tantamount*', '(1)a *I’m not averse **to a cup of tea**.* Tôi đâu có chê một tách trà.<br>(1)b *Are you free **from all responsibilities**?* Bạn đã hết mọi trách nhiệm chưa?<br>(1)c *Her remarks were tantamount **to slander**.* Lời bà ấy nói chẳng khác nào vu khống.'],
        [nm('a non-finite *to*-infinitive clause', 'mệnh đề nguyên mẫu có *to*'), '*loath*', '(2) *They were loath **to leave this district**.* Họ rất không muốn rời khu này.'],
        [nm('a finite dependent clause', 'mệnh đề phụ thuộc hữu hạn'), '*aware*', '(3)a *He is aware **that very few jobs are available**.* Anh ấy biết rằng có rất ít việc làm.<br>(3)b *I don’t think you’re aware **how much this means to me**.* Tôi nghĩ bạn không biết điều này có ý nghĩa với tôi đến thế nào.'],
      ] }),
      p('*Aware* also takes a PP: *He was aware **of a creaking noise**.*', '*Aware* còn đi với cụm giới từ: *He was aware **of a creaking noise**.* Anh ấy nhận ra có tiếng cọt kẹt.'),

      h('27', 'Pre-adjectival and post-adjectival modifiers', 'Bổ nghĩa trước và sau tính từ', '108–109'),
      tb({ head: ['Vị trí', 'Tính từ đứng trước danh từ', 'Tính từ làm vị ngữ'], rows: [
        ['Trước tính từ<br>(luôn tuỳ ý, chỉ là **trạng từ**)', '✓ (1)a *It is a **very** exciting film.* Đó là một phim rất hấp dẫn.', '✓ (1)b *This film is **very** exciting.* Phim này rất hấp dẫn.'],
        ['Sau tính từ', '✗ (2)a {*}*She is a somewhat anxious **about her son’s health** mother.*', '✓ (2)b *She is somewhat anxious **about her son’s health**.* Bà ấy hơi lo cho sức khoẻ của con trai.'],
      ] }),
      p('Only a predicative adjective can be followed by a modifier. It takes one of three forms.', 'Chỉ tính từ làm vị ngữ mới có phần bổ nghĩa đứng sau. Phần ấy có ba dạng.'),
      tb({ head: ['Dạng', 'Ví dụ'], rows: [
        [nm('a prepositional phrase', 'cụm giới từ'), '(3)a *My roommate became tired **of studying**.* Bạn cùng phòng tôi đâm chán học.<br>(3)b *The dean was not angry **with me**.* Trưởng khoa không giận tôi.<br>(3)c *I’m worried **about your study**.* Tôi lo cho việc học của bạn.'],
        [nm('a non-finite *to*-infinitive clause', 'mệnh đề nguyên mẫu có *to*'), '(4)a *Jack appeared eager **to see her**.* Jack có vẻ nóng lòng gặp cô ấy.<br>(4)b *We were reluctant **to leave**.* Chúng tôi ngần ngại không muốn đi.<br>(4)c *Jane was delighted **to receive the gift**.* Jane rất vui khi nhận được món quà.'],
        [nm('a finite dependent clause', 'mệnh đề phụ thuộc hữu hạn'), '(5)a *I’m glad **that it is over**.* Tôi mừng là chuyện đã xong.<br>(5)b *She is indifferent **whether you come or not**.* Bạn đến hay không cô ấy cũng mặc.'],
      ] }),

      h('28', 'Complement or optional modifier?', 'Bổ ngữ hay phần bổ nghĩa tuỳ ý?', '109–110'),
      h3('28.1', 'Optional post-modification', 'Phần sau tuỳ ý', '109'),
      p('With most predicative adjectives you may stop at the adjective or go on.', 'Với phần lớn tính từ làm vị ngữ, bạn dừng ở tính từ hay nói tiếp đều được.'),
      tb({ head: ['devoted ‘tận tuỵ, hết lòng’', 'anxious ‘lo lắng; nóng lòng’'], noth: true, rows: [
        ['(1)a *Mrs Green is devoted.* Bà Green hết lòng.', '(2)a *He is anxious.* Ông ấy lo lắng.'],
        ['(1)b *Mrs Green is **really** devoted.* Bà Green thật sự hết lòng.', '(2)b *He is (**very**) anxious.* Ông ấy (rất) lo lắng.'],
        ['(1)c *Mrs Green is **really** devoted **to her daughter**.* Bà Green thật sự hết lòng với con gái.', '(2)c *He is (**very**) anxious **about his wife’s health**.* Ông ấy (rất) lo cho sức khoẻ của vợ.'],
        ['', '(2)d *He is (**very**) anxious **to please everybody**.* Ông ấy (rất) muốn làm vui lòng mọi người.'],
        ['', '(2)e *He is (**very**) anxious **that no one should accuse him of laziness**.* Ông ấy (rất) lo để không ai chê mình lười.'],
      ] }),
      h3('28.2', 'Obligatory post-modification', 'Phần sau bắt buộc', '109–110'),
      p('With other adjectives you cannot stop.', 'Với một số tính từ khác, bạn không dừng lại được.'),
      tb({ head: ['Tính từ', 'Bắt buộc có', 'Ví dụ'], rows: [
        ['*averse, free, tantamount*', 'cụm giới từ', '(3)a *I’m not averse **to a cup of tea**.* Tôi đâu có chê một tách trà.<br>(3)b *Are you free **from all responsibilities**?* Bạn đã hết mọi trách nhiệm chưa?<br>(3)c *Her remarks were tantamount **to slander**.* Lời bà ấy nói chẳng khác nào vu khống.'],
        ['*loath*', 'mệnh đề nguyên mẫu có *to*', '(4) *They were loath **to leave this district**.* Họ rất không muốn rời khu này.'],
        ['*aware*', 'cụm giới từ **hoặc** mệnh đề hữu hạn', '(5)a *He was aware **of a creaking noise**.* Anh ấy nhận ra có tiếng cọt kẹt.<br>(5)b *He is aware **that very few jobs are available**.* Anh ấy biết rằng có rất ít việc làm.<br>(5)c *I don’t think you’re aware **how much this means to me**.* Tôi nghĩ bạn không biết điều này có ý nghĩa với tôi đến thế nào.'],
        ['*afraid*', 'cụm giới từ **hoặc** mệnh đề có *that*', '(6)a *She was afraid **of what might happen** if Edward turned round and saw her.* Cô ấy sợ chuyện có thể xảy ra nếu Edward quay lại và thấy cô.<br>(6)b *She was afraid **of losing customers**.* Bà ấy sợ mất khách.<br>(6)c *She was afraid **that he might lose customers**.* Bà ấy sợ ông ta mất khách.'],
      ] }),
      tb({ cap: 'Phần đứng sau tính từ gọi là gì?', pg: 110, head: ['', 'Tuỳ ý', 'Bắt buộc'], rows: [
        ['Tên gọi', '**modifier**, phần bổ nghĩa sau tính từ', '**complement**, bổ ngữ của tính từ trung tâm'],
        ['Cả cụm là', 'cấu trúc **bổ nghĩa** ⇒', 'cấu trúc **bổ túc** ⇔'],
        ['Phần đứng **trước** tính từ', 'luôn tuỳ ý', ''],
      ] }),
      w('slot', { title: 'Dừng ở tính từ được không?', sub: 'Đặt từng tính từ vào câu *She is …* rồi đọc to lên.', pre: 'She is', post: '.', items: [
        ['devoted', 1, 'Đủ nghĩa: bà ấy tận tuỵ. Nói thêm *to her daughter* là tuỳ ý.'],
        ['fond', 0, 'Thiếu: *fond **of** …* Sau *fond* phải có PP.'],
        ['anxious', 1, 'Đủ nghĩa: bà ấy lo lắng. Ba dạng đứng sau đều tuỳ ý.'],
        ['loath', 0, 'Thiếu: *loath **to** …* Sau *loath* phải có mệnh đề nguyên mẫu.'],
        ['averse', 0, 'Thiếu: *averse **to** …* Sau *averse* phải có PP.'],
        ['aware', '?', 'Theo sách là thiếu: *aware **of** …* hoặc *aware **that** …* Đứng một mình chỉ gặp khi ngữ cảnh đã rõ, hoặc với nghĩa ‘có hiểu biết’ như *politically aware*.'],
        ['afraid', '?', 'Theo sách là thiếu. Thực tế câu *She is afraid* vẫn dùng được khi ai cũng biết cô ấy sợ gì.'],
        ['tall', 1, 'Đủ nghĩa, và sau *tall* không nối thêm được gì.'],
      ] }),
      more('Danh sách “bắt buộc” của sách đúng với *fond, averse, loath, tantamount*. Với *afraid* và *free* thì cần nới ra: từ điển Oxford còn ghi mẫu ***afraid to do something***, ví dụ *The children were afraid **to open the door***; và *free* dùng một mình hoặc với *to* rất thường, ngay trang 49 của sách cũng viết trạng từ *soon* *“is free **to move**”*. Làm bài thi theo sách thì xếp như bảng trên; viết tiếng Anh thật thì nhớ thêm hai mẫu này.', { title: '*Afraid* và *free* rộng hơn thế', src: '[Oxford Advanced Learner’s Dictionary, mục *afraid*](https://www.oxfordlearnersdictionaries.com/definition/english/afraid)' }),

      h('29', 'Classes of adjectives by what follows them', 'Phân loại tính từ theo phần đứng sau', '111–112'),
      p('Can English adjectives be classified by their post-modifiers? Yes, because they differ in what they allow after them. There are three classes.', 'Có phân loại được tính từ tiếng Anh theo phần đứng sau nó không? Được, vì mỗi tính từ cho phép những thứ khác nhau đứng sau. Có ba lớp.'),
      cards([
        { ic: 'square', en: 'Nothing after it', vi: 'Không nhận gì phía sau', body: '*big, blue, astute, sudden, tall, criminal*' },
        { ic: 'circle-help', en: 'Something, if you like', vi: 'Nhận, tuỳ ý', body: '*interesting, attentive, safe, anxious*' },
        { ic: 'lock', en: 'Something, always', vi: 'Nhận, bắt buộc', body: '*fond, tantamount, loath, aware, afraid*' },
      ], { min: 230 }),
      h3('29.1', 'No post-modifier', 'Không nhận phần đứng sau', '111'),
      p('These adjectives may still take a pre-modifier such as *really*.', 'Các tính từ này vẫn có thể nhận từ bổ nghĩa phía trước như *really*.'),
      tb({ head: ['Đứng trước danh từ', 'Làm vị ngữ'], noth: true, rows: [
        ['(1)a *This is another **really** big problem.* Đây lại là một vấn đề thật sự lớn.', '(1)b *This problem is **really** big.* Vấn đề này thật sự lớn.'],
        ['(2)a *She has blue eyes.* Cô ấy có đôi mắt xanh.', '(2)b *Her eyes are blue.* Mắt cô ấy xanh.'],
        ['(3)a *It’s a criminal waste of public money.* Đó là sự lãng phí công quỹ đáng bị kết tội.', '(3)b *Their actions are criminal.* Hành động của họ là phạm pháp.'],
      ] }),
      p('In (3)a the PP *of public money* belongs to the noun *waste*, not to *criminal*.', 'Ở (3)a, PP *of public money* là của danh từ *waste*, không phải của *criminal*.'),
      h3('29.2', 'Optional post-modifiers', 'Phần đứng sau tuỳ ý', '111'),
      tb({ head: ['Tính từ', 'Nhận dạng nào', 'Ví dụ'], rows: [
        ['*interesting*', 'chỉ nguyên mẫu có *to*', '(4) *His book is interesting **to read**.* Sách của ông ấy đọc rất hay.'],
        ['*attentive*', 'chỉ cụm giới từ', '(5) *The audience was attentive **to the speaker**.* Khán giả chăm chú nghe diễn giả.'],
        ['*safe*', 'cụm giới từ hoặc nguyên mẫu có *to*', '(6)a *This toy is safe **for children**.* Đồ chơi này an toàn cho trẻ em.<br>(6)b *This tree is safe **to climb up**.* Cây này trèo lên an toàn.'],
        ['*anxious*', 'cả ba dạng', '(7)a *He is very anxious **about his wife’s health**.* Ông ấy rất lo cho sức khoẻ của vợ.<br>(7)b *He is very anxious **to please everybody**.* Ông ấy rất muốn làm vui lòng mọi người.<br>(7)c *He is very anxious **that no one should accuse him of laziness**.* Ông ấy rất lo để không ai chê mình lười.'],
      ] }),
      h3('29.3', 'Obligatory post-modifiers: adjective complements', 'Phần đứng sau bắt buộc: bổ ngữ của tính từ', '111–112'),
      tb({ head: ['Tính từ', 'Bắt buộc có', 'Ví dụ'], rows: [
        ['*fond, tantamount*', 'cụm giới từ', '(8)a *I’m fond **of swimming**.* Tôi thích bơi.<br>(8)b *Her remarks were tantamount **to slander**.* Lời bà ấy nói chẳng khác nào vu khống.'],
        ['*loath*', 'mệnh đề nguyên mẫu có *to*', '(9) *They were loath **to leave this district**.* Họ rất không muốn rời khu này.'],
        ['*aware*', 'cụm giới từ hoặc mệnh đề hữu hạn', '(10)a *He was aware **of a creaking noise**.* Anh ấy nhận ra có tiếng cọt kẹt.<br>(10)b *He is aware **that very few jobs are available**.* Anh ấy biết rằng có rất ít việc làm.<br>(10)c *(I don’t think) you’re aware **how much this means to me**.* (Tôi nghĩ) bạn không biết điều này có ý nghĩa với tôi đến thế nào.'],
        ['*afraid*', 'cụm giới từ hoặc mệnh đề có *that*', '(11)a *She was afraid **of losing customers**.* Bà ấy sợ mất khách.<br>(11)b *She was afraid **that he might lose customers**.* Bà ấy sợ ông ta mất khách.<br>(11)c *She was afraid **of what might happen** if Edward turned round and saw her.* Cô ấy sợ chuyện có thể xảy ra nếu Edward quay lại và thấy cô.'],
      ] }),
      tb({ cap: 'Tất cả tính từ của mục 26–29 trong một bảng. ○ nhận tuỳ ý, ● phải có một trong các ô ●', cls: 'dots', head: ['Tính từ', 'Giới từ + …', '*to* + V', 'Mệnh đề hữu hạn'], rows: [
        ['*big, blue, tall, astute, sudden, criminal*', '', '', ''],
        ['*attentive*', '○ *to*', '', ''],
        ['*interesting*', '', '○', ''],
        ['*safe*', '○ *for*', '○', ''],
        ['*devoted*', '○ *to*', '', ''],
        ['*anxious*', '○ *about*', '○', '○ *that*'],
        ['*fond*', '● *of*', '', ''],
        ['*averse, tantamount*', '● *to*', '', ''],
        ['*free* (‘thoát khỏi’)', '● *from*', '', ''],
        ['*loath*', '', '●', ''],
        ['*aware*', '● *of*', '', '● *that, how*…'],
        ['*afraid*', '● *of*', '', '● *that*'],
      ] }),
      tip('Hình dung tính từ là thiết bị điện. **Lớp 1** là đèn pin: không có dây. **Lớp 2** là máy tính xách tay: cắm hay không cắm đều chạy. **Lớp 3** là quạt trần: phải cắm mới chạy, và chỉ đúng ổ của nó (*fond* cắm vào *of*, *loath* cắm vào *to*).', 'Có dây hay không dây?'),

      ex({ id: 'q1', title: 'Tự kiểm tra: bổ ngữ hay phần bổ nghĩa?', own: extra, type: 'choice', cols: 2, en: 'Is the underlined part a complement of the adjective (obligatory) or an optional modifier?', vi: 'Phần gạch chân là bổ ngữ của tính từ (bắt buộc) hay phần bổ nghĩa tuỳ ý?', opts: ['Bổ ngữ', 'Bổ nghĩa tuỳ ý'], items: [
        { q: '*He is fond <u>of music</u>.* Anh ấy thích âm nhạc.', a: 0, w: 'Bỏ đi thì câu hỏng: {*}*He is fond*. *Fond* luôn cần *of* + danh từ.' },
        { q: '*I’m glad <u>you came</u>.* Tôi mừng vì bạn đã đến.', a: 1, w: 'Bỏ đi vẫn là câu đủ: *I’m glad* ✓. Mệnh đề chỉ nói thêm lý do.' },
        { q: '*She was loath <u>to admit it</u>.* Cô ấy rất không muốn thừa nhận.', a: 0, w: 'Bỏ đi thì câu hỏng: {*}*She was loath*. *Loath* luôn cần *to* + động từ.' },
        { q: '*They were tired <u>of waiting</u>.* Họ chán chờ đợi.', a: 1, w: '*They were tired.* vẫn đúng, dù nghĩa chuyển sang ‘mệt’.' },
        { q: '*That is tantamount <u>to theft</u>.* Thế chẳng khác nào ăn cắp.', a: 0, w: '{*}*That is tantamount.* Người nghe hỏi ngay: khác nào cái gì?' },
        { q: '*The box was <u>too</u> heavy.* Cái hộp quá nặng.', a: 1, w: '*Too* đứng **trước** tính từ. Phần đứng trước luôn tuỳ ý.' },
        { q: '*We are not averse <u>to change</u>.* Chúng tôi không ngại thay đổi.', a: 0, w: 'Bỏ đi thì câu hỏng: {*}*We are not averse*. *Averse* luôn cần *to* + danh từ.' },
        { q: '*The water is safe <u>to drink</u>.* Nước này uống được.', a: 1, w: '*The water is safe.* vẫn đúng. *Safe* thuộc lớp 2.' },
      ] }),
      ex({ id: 'q2', title: 'Tự kiểm tra: chữa câu sai', own: extra, type: 'open', cols: 2, qen: true, items: [
        { q: '{*}*He is a fond of music boy.*', a: '*He is a boy who is fond of music.* hoặc *a boy fond of music*', w: 'Tính từ có phần đứng sau thì không đứng trước danh từ được. Dời cả cụm ra sau danh từ, giống ví dụ (2)a.' },
        { q: '{*}*My mother is loath.*', a: '*My mother is loath **to throw things away**.*', w: '*Loath* là ‘rất không muốn’, nên phải có mệnh đề nguyên mẫu đi sau: không muốn **làm gì**? Phần in đậm chỉ là một cách điền, bạn chọn việc khác cũng được.' },
        { q: '{*}*They are aware the risks.*', a: '*They are aware **of** the risks.*', w: 'Danh từ không đi thẳng sau tính từ được, phải có giới từ. Mệnh đề thì được: *aware (that) there are risks*.' },
        { q: '{*}*This sofa is comfortable that we sit on.*', a: '*This sofa is comfortable **to sit on**.*', w: '*Comfortable* cùng lớp với *interesting* và *safe*: nhận *to*-infinitive, không nhận mệnh đề có *that*.' },
      ] }),
      fix('Trang 108: in *somewhat anxious about **his** son’s health* với chủ ngữ *She*; nói về con của chính bà ấy thì phải là *her*.<br>Trang 111: *a affirmative answer* → *an affirmative answer*; *oblibatory* → *obligatory*; *adjectives complements* → *adjective complements*; *Anxious … take* → *takes*. Câu mở đầu mục 29 nhắc tới “câu hỏi ở trên” nhưng câu hỏi không được in, ở đây viết lại cho đủ.', '108, 111'),
      sum(
        ['Before the adjective: only an adverb, always optional.', 'Trước tính từ: chỉ có trạng từ, luôn tuỳ ý.'],
        ['After the adjective: a PP, a *to*-infinitive or a finite clause, and only when the adjective is predicative.', 'Sau tính từ: cụm giới từ, *to*-infinitive hoặc mệnh đề hữu hạn, và chỉ khi tính từ làm vị ngữ.'],
        ['Obligatory = complement. Optional = modifier.', 'Bắt buộc = bổ ngữ. Tuỳ ý = phần bổ nghĩa.'],
      ),
    ],
  });
})();
