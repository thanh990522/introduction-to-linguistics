/* Section 3, mục 37–41. Cấu trúc cụm từ, quy tắc, cấu trúc sâu, tín hiệu cú pháp (sách trang 162–177) */
(function () {
  const { p, lead, h, h3, q, ul, tb, tip, more, fix, sum, w, ex, st, cut, cards, html } = LX.B;
  const page = (o) => LX.page('syntax', { unit: 'u3', ...o });
  const extra = 'câu hỏi thêm, ngoài sách';

  /* =============== 37 =============== */
  page({
    id: 'u3-11', nav: '37. Cấu trúc cụm từ', short: 'Section 3, mục 37', en: 'Phrase structure', vi: 'Cấu trúc cụm từ', pg: '162–170',
    blocks: [
      lead('Is *a white* a phrase, or is it *white horse*? Four tests can tell.', 'Trong *a white horse*, đâu là một cụm: *a white* hay *white horse*? Có bốn phép thử để biết.'),
      h('37', 'Phrase structure', 'Cấu trúc cụm từ', '162–170'),
      h3('37.1', 'Definition', 'Định nghĩa', 162),
      q('Phrase structure is the division of a sentence into parts, and the division of those parts into subparts.', 'Kaplan 1989: 191, dẫn ở trang 162', 'Cấu trúc cụm từ là việc chia câu thành các phần, rồi chia mỗi phần ấy thành những phần nhỏ hơn.'),
      p('The first cut is usually easy: subject on the left, predicate on the right.', 'Nhát chia đầu tiên thường dễ: bên trái là chủ ngữ, bên phải là vị ngữ.'),
      cut({ t: '[Our French teachers | have just left for France]', vi: 'Các giáo viên tiếng Pháp (hoặc người Pháp) của chúng tôi vừa lên đường sang Pháp.' }),
      p('Inside each part it is not always so simple. The subject *our French teachers* can be divided in two ways.', 'Chia tiếp bên trong mỗi phần thì không phải lúc nào cũng đơn giản. Riêng chủ ngữ *our French teachers* đã có hai cách chia.'),
      st(
        { n: '(1)', en: 'our teachers, who come from France', vi: 'các giáo viên **người Pháp**. *French* là **tính từ** chỉ quốc tịch ‘of or concerning France’, bổ nghĩa cho *teachers*.', t: "(NP (DET (PossA our)) (N'1 (AP (A French)) (N'2 (headN teachers))))" },
        { n: '(2)', en: 'our teachers whose subject is French', vi: 'các giáo viên **dạy tiếng Pháp**. *French* là **danh từ** ‘the language spoken in France’, một trong hai căn tố tự do của danh từ ghép.', t: "(NP (DET (PossA our)) (N' (headComN (ModN French) (headN teachers))))" },
      ),
      more('Nghe là biết. Danh từ ghép nhấn mạnh vào từ **đầu**: *our **FRENCH** teachers* là giáo viên tiếng Pháp. Cụm danh từ nhấn vào từ **sau**: *our French **TEACHERS*** là giáo viên người Pháp. Xem thêm [cách nhận ra từ ghép](#morph-u4-3) ở tab Hình thái học.', { title: 'Trọng âm giúp phân biệt' }),

      h3('37.2', 'Four tests for phrases', 'Bốn phép thử tìm cụm từ', '162–167'),
      tb({ noth: true, head: ['Phép thử', 'Làm gì', 'Hình dung'], rows: [
        ['**① Substitution**<br>thay thế', 'thay cả chuỗi bằng một từ, hoặc bằng chuỗi khác, mà câu vẫn đúng', 'tháo cả khối Lego ra, lắp khối khác vào vừa khít'],
        ['**② Conjoinability**<br>nối đẳng lập', 'nối với một chuỗi cùng kiểu bằng *and*', 'hai khối cùng cỡ xếp cạnh nhau được'],
        ['**③ Movement**<br>dời chỗ', 'dời cả chuỗi đi như một khối', 'nhấc lên là đi cả khối, không rơi mảnh nào'],
        ['**④ Antecedent**<br>làm tiền ngữ', 'có một từ như *they, it, there, so* thay mặt cho cả chuỗi', 'chỉ tay vào khối và gọi “cái đó”'],
      ] }),
      tip('**Thay – Ghép – Dời – Chỉ.** Khối Lego nào **thay** được, **ghép** được, **dời** được, **chỉ** vào được thì đúng là một khối.', 'Bốn chữ để nhớ'),

      h3('37.2.1', 'Substitution', 'Phép thay thế', '162–165'),
      p('Whatever you can replace with a single word, keeping the sentence grammatical, is a chunk, a phrase (Kaplan 1989: 191). Try it on *A white horse cantered eagerly around the corral.*', 'Chuỗi nào thay được bằng **một từ** mà câu vẫn đúng ngữ pháp thì chuỗi ấy là một mảnh, một cụm từ (Kaplan 1989: 191). Hãy thử với câu *A white horse cantered eagerly around the corral.* Một con ngựa trắng hăm hở chạy nước kiệu quanh bãi quây.'),
      w('slot', { title: 'Thử thay từng mảnh', sub: 'Chọn mảnh cần thử, rồi bấm một từ để lắp vào chỗ đó.', sets: [
        { s: 'mảnh đầu câu', post: 'cantered eagerly around the corral.', items: [['A white horse', 1, 'Câu gốc.'], ['Max', 1, 'Max hăm hở chạy … Một từ thay được cả *a white horse*.'], ['You', 1, 'Đại từ cũng thay được.'], ['I', 1, 'Vậy *a white horse* là một cụm từ: chủ ngữ.'], ['They', 1, 'Vẫn đúng ngữ pháp.']] },
        { s: 'mảnh cuối câu', pre: 'A white horse', post: '.', items: [['cantered eagerly around the corral', 1, 'Câu gốc.'], ['burped', 1, 'Một con ngựa trắng ợ một cái.'], ['snored', 1, 'Một con ngựa trắng ngáy.'], ['laughed', 1, 'Một con ngựa trắng cười.'], ['dozed', 1, 'Một con ngựa trắng ngủ gà ngủ gật. Vậy cả phần vị ngữ là một cụm từ.']] },
        { s: '*horse cantered eagerly*', pre: 'A white', post: 'around the corral.', items: [['letter', 0, 'Danh từ: hỏng.'], ['existed', 0, 'Động từ: hỏng.'], ['of', 0, 'Giới từ: hỏng.'], ['clearly', 0, 'Trạng từ: hỏng.'], ['green', 0, 'Tính từ: hỏng. Không từ nào lắp vừa, vậy *horse cantered eagerly* **không** phải là cụm từ.']] },
      ] }),
      p('The test can be widened: replace a word sequence with another word sequence, and do it in many sentences. The more places two sequences can swap, the more likely both are phrases (Kaplan 1989: 193).', 'Có thể mở rộng phép thử: thay một chuỗi từ bằng một chuỗi từ khác, và làm ở nhiều câu. Càng nhiều chỗ hoán đổi được, càng chắc rằng cả hai đều là cụm từ (Kaplan 1989: 193).'),
      tb({ cap: 'Bốn ứng viên trong bảy môi trường', pg: '164–165', head: ['Môi trường', '*the puppy*<br>chú chó con', '*that little striped kitten*<br>con mèo vằn bé tí ấy', '*Little Susie*<br>bé Susie', '*swimming in the reservoir*<br>bơi trong hồ chứa'], rows: [
        ['(1) *___ scratched at the screen door.*<br>… cào vào cửa lưới', '✓', '✓', '✓', '{*}'],
        ['(2) *I want ___.*<br>Tôi muốn …', '✓', '✓', '✓', '{*}'],
        ['(3) *___ yawned.*<br>… ngáp', '✓', '✓', '✓', '{*}'],
        ['(4) *I really like ___.*<br>Tôi rất thích …', '✓', '✓', '✓', '✓'],
        ['(5) *___ can really be fun.*<br>… vui lắm đấy', '✓', '✓', '✓', '✓'],
        ['(6) *I just love ___.*<br>Tôi mê …', '✓', '✓', '✓', '✓'],
        ['(7) *What ___ means to me is a good time.*<br>Với tôi, … có nghĩa là vui', '✓', '✓', '✓', '✓'],
      ] }),
      p('*Swimming in the reservoir* fails three times, but in other places it swaps freely with the rest. So we can tentatively say that all four are phrases.', '*Swimming in the reservoir* hỏng ba lần, nhưng ở những chỗ khác nó hoán đổi thoải mái với ba chuỗi kia. Vậy có thể tạm kết luận: cả bốn đều là cụm từ. (Ở (6) sách chỉ in ba câu sau; *I just love the puppy* cũng đúng.)'),

      h3('37.2.2', 'Conjoinability', 'Phép nối đẳng lập', '165–166'),
      p('Phrases can be joined with *and* (Kaplan 1989: 194). Non-phrases cannot.', 'Cụm từ thì nối được với nhau bằng *and* (Kaplan 1989: 194). Chuỗi không phải cụm từ thì không.'),
      tb({ head: ['', 'Ví dụ', 'Hai phần được nối'], rows: [
        ['(8)a', '***Max left** and **Stella stayed**.*<br>Max đi còn Stella ở lại.', 'hai mệnh đề'],
        ['(8)b', '***King Arthur** and **Queen Guinevere** both lust after gold.*<br>Vua Arthur và hoàng hậu Guinevere đều thèm khát vàng.', 'hai NP'],
        ['(8)c', '*Mark **runs the office** and **deals with clients**.*<br>Mark điều hành văn phòng và tiếp khách hàng.', 'hai VP'],
        ['(8)d', '*A **very large** and **kind of scary** dog is barking next door.*<br>Một con chó rất to và hơi đáng sợ đang sủa bên nhà hàng xóm.', 'hai AP'],
        ['(9)', '{*}*The **boy ran into the** and **girl dashed out of the** schoolyard.*', 'không phải cụm từ nên không nối được'],
      ] }),
      p('How to use it: join your candidate to another sequence with different words but the same build. Is *the sweet jam* a phrase in *Max devoured the sweet jam*? Try *On the table is the sweet jam and the stale toast.* It works, so *the sweet jam* is a phrase (Kaplan 1989: 195).', 'Cách dùng: nối chuỗi cần thử với một chuỗi khác từ nhưng cùng kiểu cấu tạo. Trong *Max devoured the sweet jam* (Max ngốn hết chỗ mứt ngọt), *the sweet jam* có phải cụm từ không? Thử *On the table is the sweet jam and the stale toast* (Trên bàn là chỗ mứt ngọt và miếng bánh mì cũ). Câu đúng, vậy *the sweet jam* là cụm từ (Kaplan 1989: 195).'),

      h3('37.2.3', 'Movement', 'Phép dời chỗ', '166–167'),
      p('A sequence of words that moves as a unit is a unit (Kaplan 1989: 196).', 'Chuỗi từ nào dời đi như một khối thì chính là một khối (Kaplan 1989: 196).'),
      tb({ head: ['', 'Trước khi dời (a)', 'Sau khi dời (b)', 'Kèm theo'], rows: [
        ['(10)', '*Max bought **some great toys** for **Alison’s four-year-old daughter**.*<br>Max mua mấy món đồ chơi thật hay cho con gái bốn tuổi của Alison.', '*Max bought **Alison’s four-year-old daughter** **some great toys**.*', 'bỏ *for*'],
        ['(11)', '***A moron** burned **that old house**.*<br>Một kẻ ngu ngốc đã đốt ngôi nhà cũ đó.', '***That old house** was burned by **a moron**.*', 'thêm *was* và *by*'],
        ['(12)', '*Jane bought **a new leather handbag**.*<br>Jane mua một cái túi da mới.', '***A new leather handbag** is what Jane bought.*', 'thêm *is what*'],
        ['(13)', '***That Max loves blue cheese dressing** is surprising to no one.*<br>Chuyện Max mê xốt phô mai xanh chẳng làm ai ngạc nhiên.', '*It is surprising to no one **that Max loves blue cheese dressing**.*', 'thêm *it* giữ chỗ'],
        ['(14)', '*Ed cried **when Sally left**.*<br>Ed khóc khi Sally ra đi.', '***When Sally left**, Ed cried.*', 'không thêm bớt'],
        ['(15)', '*She said he would wash the dishes, and he did **wash the dishes**.*<br>Cô ấy nói anh ta sẽ rửa chén, và anh ta rửa thật.', '*She said he would wash the dishes, and **wash the dishes** he did.*', 'không thêm bớt'],
      ] }),

      h3('37.2.4', 'Antecedent for a pro-form', 'Làm tiền ngữ cho một từ thay', 167),
      p('A **pro-form** stands for a phrase already mentioned, never for a string that is not a phrase. The phrase it stands for is its **antecedent** (Kaplan 1989: 198).', '**Từ thay** (*pro-form*) đứng thay cho một cụm từ đã nhắc đến, không bao giờ thay cho một chuỗi không phải cụm từ. Cụm từ được thay gọi là **tiền ngữ** (Kaplan 1989: 198).'),
      tb({ cap: '(16) Năm loại từ thay', pg: 167, head: ['Từ thay cho', 'Ví dụ', 'Dịch'], rows: [
        ['a. danh từ, NP<br><i lang="en">pronoun</i>', '***The old men** stopped because <u>they</u> were tired.*', 'Các ông già dừng lại vì **họ** mệt.'],
        ['b. cụm động từ<br><i lang="en">pro-verb phrase</i>', '*Jeff **asked Sandy to dance** before Peter could <u>do so</u>.*', 'Jeff mời Sandy nhảy trước khi Peter kịp **làm thế**.'],
        ['c. cả câu<br><i lang="en">pro-sentence</i>', '***Smith now plays the horses**, and <u>it</u> doesn’t surprise me one bit.*', 'Smith giờ chơi cá ngựa, và **điều đó** chẳng làm tôi ngạc nhiên chút nào.'],
        ['d. cụm giới từ<br><i lang="en">pro-prepositional phrase</i>', '*We put the bugs **in the jar** and left them <u>there</u> overnight.*', 'Chúng tôi bỏ lũ bọ vào hũ và để chúng **ở đó** qua đêm.'],
        ['e. cụm tính từ<br><i lang="en">pro-adjective phrase</i>', '*Lavern is **really obese** but she didn’t become <u>so</u> until after she inherited all the money.*', 'Lavern béo phì thật, nhưng chỉ **thành ra thế** sau khi thừa kế cả đống tiền.'],
      ] }),
      p('One test may mislead. When several tests agree, the case for a phrase is much stronger (Kaplan 1989: 196).', 'Một phép thử có thể đánh lừa ta. Nhiều phép thử cùng cho một kết quả thì chắc hơn nhiều (Kaplan 1989: 196).'),

      h3('37.3', 'Exercise: *a white horse*', 'Bài tập: *a white horse*', '167–170'),
      ex({ id: 'horse', title: '*A white horse* chia thế nào?', short: 'Bài tập mục 37.3', pg: '167–170', key: 'trang 167–170', type: 'open', qen: true, en: 'Which criterion (substitution, conjoinability, movement or checking the antecedent for a pro-form) can satisfactorily discover the phrase structure of *a white horse*? Support your choice.', vi: 'Phép thử nào (thay thế, nối đẳng lập, dời chỗ, hay tìm tiền ngữ cho từ thay) cho biết chắc chắn cấu trúc của *a white horse*? Nêu lý lẽ.', items: [
        { q: 'Substitution', a: 'Không quyết định được. Cả hai cách chia đều qua.', w: '(1) Thay *a white*: ***the** horse*, ***my** horse*, ***this** horse*, ***one** horse* đều đúng → *a white | horse*.<br>(2) Thay *white horse*: *a **piano***, *a **horse***, *a **tree***, *a **man***, *a **soul*** cũng đều đúng → *a | white horse*.<br>Phép thử không cho biết cách nào mới phải.' },
        { q: 'Conjoinability', a: 'Cũng không quyết định được.', w: '(3)a *A **white horse** and **gray pony** were delivered yesterday.* Hôm qua người ta giao tới một con ngựa trắng và một con ngựa lùn xám. (*pony* {/ˈpəʊni/} là giống ngựa nhỏ.) Mạo từ *a* thứ hai được lược.<br>(3)b ***A white** and **a gray** horse were delivered yesterday.* Hôm qua người ta giao tới một con ngựa trắng và một con ngựa xám. Danh từ *horse* thứ nhất được lược.<br>Cả *white horse* lẫn *a white* đều nối được. Nhưng hai mảnh ấy **chồng lên nhau** ở chữ *white*, nên không thể cùng là thành tố.' },
        { q: 'Movement', a: 'Quyết định được: ***a | white horse***.', w: 'Có một kiểu câu nhượng bộ đưa danh từ lên đầu, bỏ lại mạo từ:<br>(4) *Though he is a **careful typist**, …* → ***Careful typist** though he is, he still makes mistakes.* Dù đánh máy cẩn thận, anh ấy vẫn sai.<br>(5) *Though she was a **fast finisher**, …* → ***Fast finisher** though she was, she didn’t win all her races.* Dù về đích nhanh, cô ấy không thắng mọi cuộc đua.<br>Áp vào ví dụ của ta:<br>(6) *Though he is a **white horse**, …* → ***White horse** though he is, he will fit in with the rest of the herd.* ✓ Dù là ngựa trắng, nó sẽ hoà vào bầy được.<br>(7) → {*}***A white** though he is horse, he will fit in with the rest of the herd.*<br>*White horse* dời được, *a white* thì không.' },
        { q: 'Antecedent for a pro-form', a: 'Ủng hộ *white horse*.', w: '(8) *I want **the white horse** by the gate, not **the one** in the stall.* Tôi muốn con ngựa trắng cạnh cổng, không phải con trong chuồng. *One* thay cho *white horse*, vậy *white horse* là một khối.' },
        { q: 'So what is the structure of *a white horse*?', a: '*a | white horse*, nhờ hai phép thử ③ và ④.', w: 'Cây thứ nhất đúng. Cây thứ hai sai: không có loại cụm từ nào gồm *a white*.', st: [{ ok: 1, t: "(NP (DET (ART a)) (N'1 (AP (A white)) (N'2 (headN horse))))" }, { ok: 0, t: '(NP (? (ART a) (A white)) (headN horse))' }] },
      ] }),
      ex({ id: 'q1', title: 'Tự kiểm tra: phần gạch chân có phải cụm từ không?', own: extra, type: 'choice', cols: 2, qen: true, opts: ['là cụm từ', 'không phải'], items: [
        { q: '*The boy <u>in the red hat</u> smiled.*', a: 0, w: 'Cậu bé đội mũ đỏ mỉm cười. Chỉ được: *the boy **there***.' },
        { q: '*The boy <u>in the red</u> hat smiled.*', a: 1, w: 'Cắt thiếu *hat* nên cụm bị gãy: không từ nào thay được *in the red*, cũng không dời nó đi đâu được.' },
        { q: '*She bought <u>the book on the shelf</u>.*', a: 0, w: 'Cô ấy mua cuốn sách trên kệ. Thay cả khối bằng một từ được: *She bought **it*** ✓' },
        { q: '*She put <u>the book on the shelf</u>.*', a: 1, w: 'Cô ấy đặt cuốn sách lên kệ. {*}*She put it.* Đây là **hai** cụm: *She put **it there*** ✓' },
        { q: '*He <u>ran up the hill</u> yesterday.*', a: 0, w: 'Hôm qua anh ấy chạy lên đồi. *… and I **did so** today* ✓' },
        { q: '*<u>My old</u> car broke down.*', a: 1, w: 'Bẫy giống *a white*: thay bằng *the* thì được, nhưng dời hay chỉ đều không được. Đúng ra là *my | old car*.' },
      ] }),
      fix('Trang 163: *around the **coral*** (san hô) → ***corral*** (bãi quây ngựa). Trang 165, (8)b: *both **lustre** after gold* → *both **lust** after gold*. Trang 168: *preserving **grammatically*** → *preserving **grammaticality***; *similar **sequence*** → *similar **sequences***; phiên âm của *pony* in hỏng font, đúng là {/ˈpəʊni/}. Trang 170: *the **identity** structured the white horse* → *the **identically** structured …*', '163–170'),
      sum(
        ['Four tests: substitution, conjoinability, movement, antecedent.', 'Bốn phép thử: thay thế, nối đẳng lập, dời chỗ, tiền ngữ.'],
        ['Two overlapping strings cannot both be constituents.', 'Hai chuỗi chồng lên nhau không thể cùng là thành tố.'],
        ['Trust a result only when several tests agree.', 'Chỉ tin khi nhiều phép thử cho cùng kết quả.'],
      ),
    ],
  });

  /* =============== 38–39 =============== */
  page({
    id: 'u3-12', nav: '38–39. Quy tắc cấu trúc. Cấu trúc sâu', short: 'Section 3, mục 38–39', en: 'Phrase structure rules. Surface and deep structure', vi: 'Quy tắc cấu trúc cụm từ. Cấu trúc bề mặt và cấu trúc sâu', pg: '170–174',
    blocks: [
      lead('Four short rules can build an endless number of sentences.', 'Bốn quy tắc ngắn dựng được vô số câu.'),
      h('38', 'Phrase structure rules', 'Quy tắc cấu trúc cụm từ', '170–172'),
      h3('38.1', 'What the rules say', 'Quy tắc nói gì?', 170),
      p('A **phrase structure rule** states what a syntactic category is made of. *NP → Art N* says two things: an NP can be an article followed by a noun, and an article followed by a noun is an NP. The rules spell out what speakers already know about the order and the grouping of words (Fromkin & Rodman 1993: 87–88).', '**Quy tắc cấu trúc cụm từ** cho biết một phạm trù cú pháp gồm những gì. *NP → Art N* nói hai điều: NP có thể là mạo từ + danh từ, và mạo từ + danh từ là một NP. Các quy tắc viết ra điều người bản ngữ vốn đã biết về trật tự và cách gom nhóm các từ (Fromkin & Rodman 1993: 87–88).'),
      tip('Đọc quy tắc như đọc **công thức nấu ăn**. Mũi tên → đọc là “gồm có”. Món nào trong **ngoặc ( )** thì thích mới cho vào. Món ngoài ngoặc là bắt buộc.', 'Công thức nấu câu'),
      h3('38.2.1', 'Rules for noun phrases', 'Quy tắc cho cụm danh từ', '170–171'),
      tb({ head: ['', 'Quy tắc', 'NP gồm có', 'Ví dụ thêm'], rows: [
        ['1', '**NP → N**', 'N', '*Lou*'], ['2', '**NP → DET N**', 'DET + N', '*the cook* người đầu bếp'], ['3', '**NP → DET A N**', 'DET + A + N', '*the angry cook* người đầu bếp đang giận'],
        ['4', '**NP → DET A N PP**', 'DET + A + N + PP', '*the angry cook from Boston* … quê Boston'],
        ['5', '**NP → (DET) (A) N (PP)**', 'gộp cả bốn: chỉ N là bắt buộc', 'thay cho 1–4, và cho luôn cả 6, 7'],
        ['6', '**NP → A N**', 'A + N', '*angry cooks* những người đầu bếp đang giận'], ['7', '**NP → DET N PP**', 'DET + N + PP', '*the cook from Boston* người đầu bếp quê Boston'],
      ] }),
      h3('38.2.2', 'Rules for sentences and verb phrases', 'Quy tắc cho câu và cụm động từ', 171),
      p('Every sentence and clause has two basic constituents: **S → NP VP** (rule 8). The verb phrase then opens in several ways.', 'Câu nào, mệnh đề nào cũng có hai thành tố cơ bản: **S → NP VP** (quy tắc 8). Sau đó cụm động từ mở ra theo nhiều cách.'),
      tb({ head: ['', 'Quy tắc', 'Ví dụ của sách', 'Dịch'], rows: [
        ['9', '**VP → V**', '*Lou **won**.*', 'Lou thắng.'], ['10', '**VP → V NP**', '*Lou won **a bicycle**.*', 'Lou thắng được một chiếc xe đạp.'],
        ['11', '**VP → V NP (S)**', '*Lou warned **[the cook] [that he must wash the celery]**.*', 'Lou cảnh báo đầu bếp rằng anh ta phải rửa cần tây.'],
        ['12', '**VP → V (NP) (PP) (S)**', '*Lou warned **[the cook] [on Monday] [that he must wash the celery]**.*', 'Hôm thứ Hai, Lou cảnh báo đầu bếp rằng …'],
        ['13', '**VP → V (S)**', '*The indictment charged **[that Lou embezzled funds]**.*', 'Bản cáo trạng buộc tội Lou biển thủ tiền quỹ.'],
        ['14', '**VP → V PP**', '*Lou flew **to Miami**.*', 'Lou bay đến Miami.'], ['15', '**VP → V NP PP**', '*Lou won **the bike in a contest**.*', 'Lou thắng chiếc xe đạp trong một cuộc thi.'],
        ['16', '**VP → V PP S**', '*Lou denied **in court that he flew to Miami**.*', 'Trước toà, Lou phủ nhận chuyện mình bay đến Miami.'],
      ] }),
      h3('38.2.3', 'Rule for prepositional phrases', 'Quy tắc cho cụm giới từ', 171),
      p('**PP → PREP NP** (rule 17). A preposition always lives inside a PP and always has a nominal complement right after it (Stageberg 1965: 196–199).', '**PP → PREP NP** (quy tắc 17). Giới từ luôn nằm trong một PP và luôn có một bổ ngữ danh tính đứng ngay sau (Stageberg 1965: 196–199).'),
      h3('38.2.4', 'The whole grammar in four lines', 'Cả bộ quy tắc gọn trong bốn dòng', 172),
      tb({ noth: true, head: ['Quy tắc', 'Đọc là'], rows: [
        ['**S → NP VP**', 'câu gồm một cụm danh từ và một cụm động từ'],
        ['**NP → (DET) (A) N (PP)**', 'cụm danh từ gồm một danh từ, thêm từ hạn định, tính từ, cụm giới từ nếu muốn'],
        ['**VP → V (NP) (PP) (S)**', 'cụm động từ gồm một động từ, thêm NP, PP, mệnh đề nếu động từ ấy cần'],
        ['**PP → PREP NP**', 'cụm giới từ gồm một giới từ và một cụm danh từ'],
      ] }),
      w('gen', { title: 'Máy sinh câu', sub: 'Bật tắt các phần trong ngoặc. Chỉ với bốn quy tắc trên và vài từ vựng, máy tạo được 64 câu. Từ vựng của máy là ví dụ thêm.' }),
      more('Để ý hai quy tắc *NP → … N (PP)* và *PP → PREP NP*: NP chứa PP, PP lại chứa NP. Vòng này quay mãi được: *the cat on the mat in the hall of the house …* Mệnh đề cũng vậy: *VP → V (S)*, mà S lại có VP. Tính chất này gọi là **đệ quy** (*recursion*). Nhờ nó, bộ quy tắc hữu hạn sinh ra số câu vô hạn, giống con búp bê Nga không có con cuối.', { title: 'Vì sao bốn quy tắc cho ra vô số câu?' }),

      h('39', 'Surface structures vs. deep structures', 'Cấu trúc bề mặt và cấu trúc sâu', '172–174'),
      p('Every sentence has two levels. Its **surface structure** is the string of words we speak, hear, read or write. Its **deep structure** (also **underlying structure**) is abstract: it is what the speaker or reader has in mind (Richards, Platt & Weber 1987: 74; Finegan 1994: 141–142).', 'Câu nào cũng có hai tầng. **Cấu trúc bề mặt** là chuỗi từ ta nói, nghe, đọc, viết. **Cấu trúc sâu** (còn gọi là **cấu trúc nền**) thì trừu tượng, nằm trong đầu người nói hay người đọc (Richards, Platt & Weber 1987: 74; Finegan 1994: 141–142).'),
      tb({ noth: true, head: ['Tầng', 'Ví dụ', 'Ghi chú'], rows: [
        ['**bề&nbsp;mặt**', '*The newspaper was not delivered today.*<br>Hôm nay báo không được giao.', 'câu bị động, phủ định, đúng như ta nghe'],
        ['**sâu**', '(NEGATIVE) ***someone*** (PAST TENSE) ***deliver the newspaper today*** (PASSIVE)', 'phần trong ngoặc không phải là từ mà là **khái niệm ngữ pháp** định hình câu cuối cùng: phủ định, quá khứ, bị động'],
      ] }),
      html(`<ol class="pipe"><li><span class="en" lang="en">Phrase structure rules</span><span class="vi">Quy tắc cấu trúc cụm từ<br>(thành phần nền, <i lang="en">base component</i>)</span></li><li class="st2"><span class="en" lang="en">Deep structure</span><span class="vi">Cấu trúc sâu</span></li><li><span class="en" lang="en">Transformational rules</span><span class="vi">Quy tắc cải biến<br>(thành phần cải biến, <i lang="en">transformational component</i>)</span></li><li class="st2"><span class="en" lang="en">Surface structure</span><span class="vi">Cấu trúc bề mặt</span></li></ol>`),
      p('**Transformational rules**, or **transformations**, turn a deep structure into a surface structure. One of them is **omission**: leave out what is repeated.', '**Quy tắc cải biến** biến cấu trúc sâu thành cấu trúc bề mặt. Một trong số đó là phép **lược**: bỏ đi phần lặp lại.'),
      html(`<div class="odg">${[
        ['Ex1. Martha được yêu', 'than <tspan class="cut">he loves</tspan> Martha', 'John yêu Richard nhiều hơn yêu Martha', 'lược chủ ngữ <i lang="en">he</i> và động từ <i lang="en">loves</i>'],
        ['Ex2. Martha yêu', 'than Martha <tspan class="cut">loves Richard</tspan>', 'John yêu Richard nhiều hơn Martha yêu Richard', 'lược động từ <i lang="en">loves</i> và tân ngữ <i lang="en">Richard</i>'],
      ].map(([t, d, vi, how]) => `<figure><figcaption>${t}</figcaption><svg viewBox="0 0 420 300" role="img" aria-label="Tảng băng: phần nổi là John loves Richard more than Martha, phần chìm là ${d.replace(/<[^>]+>/g, '')}"><text class="i" x="210" y="22">John loves Richard more than Martha.</text><path class="ice" d="M112 118l34-46 28 8 34-44 42 34 22-6 38 54z"/><text class="v" x="212" y="104">bề mặt</text><path class="deep" d="M70 122H352L330 196l-52 74-66 14-72-20-46-62z"/><path class="sea" d="M8 120H412"/><text class="v" x="210" y="152">cấu trúc sâu</text><text class="i" x="210" y="186">John loves Richard more</text><text class="i" x="210" y="214">${d}</text></svg><p>${vi}.</p><p class="vi">Phép cải biến: ${how}.</p></figure>`).join('')}</div>`),
      p('In both examples the starting rules are S → NP VP, NP → PropN, VP → V NP AdvP. Two different deep structures end up with the same surface structure. That is what makes a sentence **structurally ambiguous**: one surface structure, two or more deep structures.', 'Cả hai ví dụ đều bắt đầu từ các quy tắc S → NP VP, NP → PropN, VP → V NP AdvP. Hai cấu trúc sâu khác nhau cho ra cùng một cấu trúc bề mặt. Câu **mơ hồ về cấu trúc** chính là vậy: một cấu trúc bề mặt, hai hay nhiều cấu trúc sâu.'),
      tip('Nghĩ tới **tảng băng**. Phần nổi giống hệt nhau, phần chìm khác nhau. Muốn hiểu câu mơ hồ, hãy lặn xuống: khôi phục những từ đã bị lược.', 'Phần nổi, phần chìm'),
      ex({ id: 'q1', title: 'Tự kiểm tra: lặn xuống tìm cấu trúc sâu', own: extra, type: 'open', qen: true, en: 'Restore the omitted words. Give the deep structure or structures.', vi: 'Khôi phục phần bị lược. Câu có mấy cấu trúc sâu?', items: [
        { q: '*Nam visits Lan more often than Mai.*', a: 'Hai: *… than **he visits** Mai* / *… than Mai **visits Lan***', w: 'Nam thăm Lan thường xuyên hơn thăm Mai, hoặc: Nam thăm Lan thường xuyên hơn Mai thăm Lan. Thêm *does* vào cuối (*than Mai does*) là hết mơ hồ.' },
        { q: '*The window was broken.*', a: '***someone** (PAST TENSE) **break the window** (PASSIVE)*', w: 'Cửa sổ bị làm vỡ. Phép cải biến bị động đưa *the window* lên đầu và lược *someone*. (Câu này còn có thể hiểu là tả trạng thái: cửa sổ đang vỡ.)' },
        { q: '*Flying planes can be dangerous.*', a: 'Hai: *someone **flies planes*** / ***planes fly***', w: 'Lái máy bay có thể nguy hiểm, hoặc: máy bay đang bay có thể nguy hiểm. *Planes* là tân ngữ ở cấu trúc sâu thứ nhất, là chủ ngữ ở cấu trúc sâu thứ hai.' },
        { q: '*He did not come because he was ill.*', a: 'Hai, tuỳ NEGATIVE phủ định phần nào.', w: 'Anh ấy không đến, vì anh ấy ốm. Hoặc: anh ấy có đến, nhưng không phải vì ốm.' },
      ] }),
      fix('Trang 171: *various **expansion** of NP* → *various **expansions***; *Other **well-form** English sentences* → ***well-formed***. Trang 172: *TRANSFOMATIONAL COMPONENT* → *TRANSFO**R**MATIONAL COMPONENT*.', '171–172'),
      sum(
        ['Arrow = consists of. Brackets = optional.', 'Mũi tên = gồm có. Ngoặc = không bắt buộc.'],
        ['PS rules build deep structures. Transformations turn them into surface structures.', 'Quy tắc cấu trúc cụm từ dựng cấu trúc sâu. Phép cải biến biến nó thành cấu trúc bề mặt.'],
        ['One surface, two deep structures = structural ambiguity.', 'Một bề mặt, hai cấu trúc sâu = mơ hồ cấu trúc.'],
      ),
    ],
  });

  /* =============== 40–41 =============== */
  const house = '<path d="M84 46l36-28 36 28M92 40v48h56V40M112 88V64h16v24"/>';
  const rhy = (s, vi) => `<li>${s.split(' ').map((t) => t.split('-').map((y) => `<span class="sy${y === y.toUpperCase() && /[A-Z]{2}/.test(y) ? ' x' : ''}" lang="en">${y}</span>`).join('')).join('<span class="sp"></span>')}<span class="vi">${vi}</span></li>`;
  page({
    id: 'u3-13', nav: '40–41. Tín hiệu cú pháp. Cú pháp là gì?', short: 'Section 3, mục 40–41', en: 'Signals of syntactic structures. What is syntax?', vi: 'Tín hiệu của cấu trúc cú pháp. Cú pháp là gì?', pg: '174–177',
    blocks: [
      lead('How does a listener hear structure in a line of words? English gives five signals.', 'Nghe một dãy từ, làm sao người nghe nhận ra cấu trúc? Tiếng Anh phát ra năm tín hiệu.'),
      h('40', 'Signals of syntactic structures', 'Tín hiệu của cấu trúc cú pháp', '174–177'),
      cards([
        { ic: 'list-ordered', en: '1. Word order', vi: 'Trật tự từ', body: ['Position shows function.', 'Chỗ đứng cho biết chức năng.'] },
        { ic: 'puzzle', en: '2. Function words', vi: 'Hư từ', body: ['*and, to, the …*', 'Chữ nhỏ nối các mảnh lại.'] },
        { ic: 'refresh-cw', en: '3. Inflections', vi: 'Biến tố', body: ['*mother – mothers*', 'Đuôi đổi dạng của cùng một từ.'] },
        { ic: 'shuffle', en: '4. Derivational contrast', vi: 'Đối lập phái sinh', body: ['*flirt – flirtation*', 'Đuôi cho biết từ loại.'] },
        { ic: 'volume-2', en: '5. Prosody', vi: 'Ngôn điệu', body: ['stress, pitch, rhythm', 'Trọng âm, cao độ, nhịp.'] },
      ], { min: 190 }),
      tip('**Chỗ – Chữ – Đuôi – Đuôi – Giọng.** Chỗ đứng, chữ nhỏ, đuôi biến tố, đuôi phái sinh, giọng nói.', 'Năm tín hiệu trong năm tiếng'),

      h3('40.1', 'Word order {/ˈwɜːd ˌɔːdə/}', 'Trật tự từ', 174),
      p('In English the position of a word often signals its function. In *Dogs eat meat*, *dogs* comes first, so it is the subject; *meat* follows the verb, so it is the object.', 'Trong tiếng Anh, vị trí của từ thường cho biết chức năng của nó. Ở *Dogs eat meat* (Chó ăn thịt), *dogs* đứng đầu nên là chủ ngữ; *meat* đứng sau động từ nên là tân ngữ.'),
      p('Changing the usual order gives emphasis or contrast: ***That cheese** I really don’t like.* The object has moved to the front (Richards, Platt & Weber 1987: 313).', 'Đổi trật tự quen thuộc để nhấn mạnh hoặc đối lập: ***That cheese** I really don’t like.* Cái thứ phô mai **ấy** thì tôi không ưa nổi. Tân ngữ đã lên đầu câu (Richards, Platt & Weber 1987: 313).'),

      h3('40.2', 'Function words {/ˈfʌŋkʃən ˌwɜːdz/}', 'Hư từ', '174–175'),
      p('Function words have little meaning of their own. They show grammatical relationships in and between sentences: conjunctions, prepositions, articles such as *and, to, the* (Richards, Platt & Weber 1987: 61).', 'Hư từ tự nó có rất ít nghĩa. Nó cho thấy quan hệ ngữ pháp trong câu và giữa các câu: liên từ, giới từ, mạo từ như *and, to, the* (Richards, Platt & Weber 1987: 61).'),
      p('A **preposition** shows the relation between a noun or a pronoun and other words. Change the preposition and the picture changes.', '**Giới từ** cho biết quan hệ giữa danh từ hoặc đại từ với các từ khác. Đổi giới từ là đổi cả bức tranh.'),
      html(`<div class="odg sm"><figure><figcaption lang="en">I walked <b>to</b> the house.</figcaption><svg viewBox="0 0 240 112" aria-hidden="true">${house}<path class="rt" d="M12 78H70"/><path class="hd" d="M82 78l-13-7v14z"/></svg><span class="vi">Tôi đi bộ <b>đến</b> ngôi nhà.</span></figure><figure><figcaption lang="en">I walked <b>around</b> the house.</figcaption><svg viewBox="0 0 240 112" aria-hidden="true">${house}<path class="rt" d="M40 100H176Q206 100 206 60T176 8H64"/><path class="hd" d="M50 8l13-7v14z"/></svg><span class="vi">Tôi đi bộ <b>quanh</b> ngôi nhà.</span></figure><figure><figcaption lang="en">I walked <b>through</b> the house.</figcaption><svg viewBox="0 0 240 112" aria-hidden="true">${house}<path class="rt" d="M12 72H214"/><path class="hd" d="M228 72l-13-7v14z"/></svg><span class="vi">Tôi đi bộ <b>xuyên qua</b> ngôi nhà.</span></figure></div>`),
      tb({ head: ['*the book …*', 'Nghĩa'], noth: true, rows: [['*the book **by** him*', 'cuốn sách do anh ấy **viết**'], ['*the book **for** him*', 'cuốn sách **dành cho** anh ấy'], ['*the book **about** him*', 'cuốn sách viết **về** anh ấy']] }),
      p('**Co-ordinate conjunctions** join equals into one bigger phrase.', '**Liên từ đẳng lập** nối các phần ngang hàng thành một cụm lớn hơn.'),
      st(
        { n: '(1)a', en: 'a co-ordinate adjective phrase', vi: 'dốt nhưng kiên trì: hai cụm tính từ nối bằng *but*', t: '(Co-AP (AP1 (A1 stupid)) (~Conj but) (AP2 (A2 persevering)))' },
        { n: '(1)b', en: 'a co-ordinate noun phrase', vi: 'bánh mì kẹp, dưa món và cà phê: ba cụm danh từ nối bằng *and*', t: '(Co-NP (NP1 (N1 sandwiches,)) (NP2 (N2 relish,)) (~Conj and) (NP3 (N3 coffee)))' },
      ),

      h3('40.3', 'Inflection', 'Biến tố', 175),
      q('Inflection is the change, or modification, in the form of a word to indicate a change in its meaning.', 'House & Harman 1965: 15, dẫn ở trang 175', 'Biến tố là sự thay đổi hình thức của từ để báo một thay đổi về nghĩa.'),
      p('Kaplan (1989: 28) puts it another way: inflection makes related forms of words of the same part of speech, such as plurals and possessives of nouns and past tenses of verbs.', 'Kaplan (1989: 28) nói cách khác: biến tố tạo ra các dạng họ hàng của từ trong **cùng một từ loại**, như số nhiều và sở hữu của danh từ, thì quá khứ của động từ.'),
      tb({ cap: 'Hệ hình bốn dạng của danh từ', pg: 175, head: ['Dạng gốc', 'Ba dạng biến tố'], noth: true, rows: [
        ['= thân từ', '= thân từ + hậu tố biến tố'],
        ['*mother* danh từ số ít', '*mother**s*** danh từ số nhiều<br>*mother**’s*** sở hữu, số ít<br>*mother**s’*** sở hữu, số nhiều'],
      ] }),
      p('Not every noun has all three inflected forms. Verbs are more complicated: an irregular verb such as *break* has four, *breaks, breaking, broke, broken* (Tô Minh Thanh 2003: 45).', 'Không phải danh từ nào cũng có đủ ba dạng biến tố. Động từ phức tạp hơn: động từ bất quy tắc như *break* có bốn dạng, *breaks, breaking, broke, broken* (Tô Minh Thanh 2003: 45). Học kỹ hơn ở [mục Biến tố](#morph-u2-3), tab Hình thái học.'),

      h3('40.4', 'Derivational contrast {/ˌderɪˈveɪʃnl ˈkɒntrɑːst/}', 'Đối lập phái sinh', 176),
      p('**Derivation** forms new words by adding affixes. The noun *insanity* comes from the adjective *sane* with the negative prefix *in–* and the noun-forming suffix *–ity* (Richards, Platt & Weber 1987: 77). The endings tell word classes apart.', '**Phái sinh** tạo từ mới bằng cách thêm phụ tố. Danh từ *insanity* (chứng điên) đi từ tính từ *sane* (tỉnh táo) với tiền tố phủ định *in–* và hậu tố tạo danh từ *–ity* (Richards, Platt & Weber 1987: 77). Nhìn đuôi là phân biệt được từ loại.'),
      tb({ head: ['Động từ', 'Danh từ', 'Tính từ', 'Trạng từ'], noth: true, rows: [['*flirt* tán tỉnh', '*flirt**ation*** sự tán tỉnh', '*flirt**atious*** hay tán tỉnh', '*flirt**atiously*** một cách lả lơi']] }),

      h3('40.5', 'Prosody {/ˈprɒsədi/}', 'Ngôn điệu', '176–177'),
      p('**Prosody** is a collective term for variation in loudness, pitch and speech rhythm (Richards, Platt & Weber 1987: 233).', '**Ngôn điệu** là tên gọi chung cho những biến đổi về độ to, cao độ và nhịp nói (Richards, Platt & Weber 1987: 233).'),
      p('Stress can be stronger or weaker. For greater emphasis, make the stressed syllable longer, louder, or higher.', 'Trọng âm có mạnh có nhẹ. Muốn nhấn hơn nữa, hãy kéo âm tiết ấy **dài** hơn, đọc **to** hơn, hoặc nâng **cao độ** lên.'),
      tb({ noth: true, head: ['Câu hỏi', 'Nhấn', 'Nhấn mạnh hơn'], rows: [
        ['*How was the ship?* Con tàu thế nào?', '*It was **huge**.* Nó to lắm.', '*It was **HUGE**!* Nó to **khổng lồ**!'],
        ['*Was it a bad storm?* Bão có dữ không?', '*It was **ter**rible.* Dữ lắm.', '*It was **TER**rible!* Dữ **khủng khiếp**!'],
        ['*How was the sunset?* Hoàng hôn thế nào?', '*It was **awe**some.* Đẹp lắm.', '*It was **AWE**some!* Đẹp **ngất ngây**!'],
      ] }),
      p('**Rhythm** is a pattern in timing, as in dancing and music. In speech it is built on syllables (Lujan 2004: 4.1). English gives stressed syllables more time than unstressed ones, and that unevenness is its characteristic beat.', '**Nhịp** là khuôn mẫu về thời gian, như trong khiêu vũ và âm nhạc. Trong lời nói, nhịp dựng trên các âm tiết (Lujan 2004: 4.1). Tiếng Anh dành cho âm tiết có trọng âm nhiều thời gian hơn âm tiết không trọng âm. Chính sự không đều ấy tạo nên nhịp riêng của tiếng Anh.'),
      html(`<ul class="rhy">${rhy('I’d LIKE to TAKE my DOG for a WALK.', 'Tôi muốn dắt chó đi dạo.')}${rhy('It is-n’t MERE-ly e-NOUGH.', 'Đâu chỉ là vừa đủ.')}${rhy('They DID it ALL by them-SELVES.', 'Họ tự làm hết.')}</ul>`),
      p('Function words are normally unstressed. In this dialogue *and* is sometimes reduced, sometimes stressed.', 'Hư từ thường không mang trọng âm. Trong đoạn thoại dưới đây, *and* khi thì đọc lướt, khi thì được nhấn.'),
      tb({ pg: 177, noth: true, head: ['Người phục vụ', 'Khách', '*and*'], rows: [
        ['*Would you like soup or salad?* Quý khách dùng xúp hay salad?', '*I’d like soup **AND** salad.* Tôi muốn cả xúp **và** salad.', 'nhấn'],
        ['*What kind of dressing?* Nước xốt loại nào ạ?', '*Oil **AND** vinegar.* Dầu **và** giấm.', 'nhấn'],
        ['*What to drink?* Quý khách uống gì?', '*Coffee with cream and sugar.* Cà phê có kem và đường.', 'đọc lướt'],
        ['*And for dessert, we have cake or ice cream.* Tráng miệng có bánh ngọt hoặc kem.', '*I’ll take cake **AND** ice cream.* Tôi lấy cả bánh **và** kem.', 'nhấn'],
      ] }),
      more('Lewis Carroll mở đầu bài thơ *Jabberwocky* (1871) bằng những từ bịa: *’Twas brillig, and the **slithy toves** / Did **gyre** and **gimble** in the **wabe***. Không ai biết *tove* là gì, vậy mà ai cũng thấy: có nhiều *tove* (**the … –s**), chúng thế nào đó (***slith–y***), chúng đã làm hai việc (**did** *gyre* **and** *gimble*), ở một nơi nào đó (**in the** *wabe*). Từ vựng thì bịa, năm tín hiệu thì thật. Vì sao *slithy* là từ hoà trộn, xem [mục 4](#morph-u4-4) tab Hình thái học.', { title: 'Hiểu cấu trúc mà không hiểu từ nào', src: 'Lewis Carroll, *Through the Looking-Glass*, 1871' }),
      ex({ id: 'q1', title: 'Tự kiểm tra: tín hiệu nào làm hai bên khác nhau?', own: extra, type: 'choice', cols: 2, qen: true, opts: ['trật tự từ', 'hư từ', 'biến tố', 'phái sinh', 'ngôn điệu'], items: [
        { q: '*The dog bit the man.* ≠ *The man bit the dog.*', a: 0, w: 'Chó cắn người, hay người cắn chó: cùng các từ ấy, đổi chỗ.' },
        { q: '*He looked at her.* ≠ *He looked for her.*', a: 1, w: 'Nhìn cô ấy, hay tìm cô ấy: hai câu chỉ khác nhau ở giới từ, mà giới từ là hư từ.' },
        { q: '*They walk home.* ≠ *They walked home.*', a: 2, w: 'Đuôi *–ed* báo thì quá khứ. Từ loại không đổi, vẫn là động từ, nên đây là biến tố.' },
        { q: '*a danger* ≠ *dangerous*', a: 3, w: 'Đuôi *–ous* biến danh từ thành tính từ. Đổi từ loại là việc của phái sinh.' },
        { q: '*a GREENhouse* ≠ *a green HOUSE*', a: 4, w: 'Nhà kính trồng cây, hay ngôi nhà màu xanh: khác trọng âm.' },
        { q: '*She is ready.* ≠ *Is she ready?*', a: 0, w: 'Vẫn ba từ ấy, đảo *is* lên trước là thành câu hỏi.' },
      ] }),

      h('41', 'What is syntax?', 'Cú pháp là gì?', 177),
      p('After forty items, here is the definition. Read it now and every word will mean something.', 'Sau bốn mươi mục, giờ mới đến định nghĩa. Đọc lúc này thì chữ nào cũng có nghĩa.'),
      q('a term used for the study of the rules governing the way words are combined to form sentences', 'Finch 2000: 77, dẫn ở trang 177', 'thuật ngữ chỉ việc nghiên cứu các quy tắc chi phối cách kết hợp từ thành câu'),
      q('the study of how words combine to form sentences and the rules which govern the formation of sentences', 'Richards, Platt & Weber 1987: 285, dẫn ở trang 177', 'môn học về cách các từ kết hợp thành câu và các quy tắc chi phối việc cấu tạo câu'),
      q('Syntax is the only level of language directly linked to the expression of thought, and the sentence is the means of directly forming and expressing a complete thought.', 'Cao Xuân Hạo 1991: 24, dẫn ở trang 177 (bản tiếng Anh do trang web dịch)', 'Cú pháp là cấp độ duy nhất của ngôn ngữ trực tiếp liên hệ với việc biểu đạt tư tưởng và câu là phương tiện hình thành và diễn đạt trực tiếp một tư duy trọn vẹn.'),
      ul(
        ['The first two look at **form**: rules for putting words together.', 'Hai định nghĩa đầu nhìn vào **hình thức**: quy tắc ghép từ thành câu.'],
        ['The third looks at **function**: the sentence carries a whole thought.', 'Định nghĩa thứ ba nhìn vào **chức năng**: câu chở một ý trọn vẹn.'],
      ),
      fix('Trang 174, 176: *Richards, Platt and **Webber*** → ***Weber***. Phiên âm trên hai trang này in hỏng font, ở đây ghi lại bằng IPA. Trang 175: *a set of **relative** forms of a noun* → ***related** forms*. Trang 176: *derivational contrast … **is*** thừa chữ *is*. Trang 177: *the rules which govern the **information** of sentences* → ***formation***.', '174–177'),
      sum(
        ['Five signals: word order, function words, inflections, derivational contrast, prosody.', 'Năm tín hiệu: trật tự từ, hư từ, biến tố, đối lập phái sinh, ngôn điệu.'],
        ['Syntax studies how words combine into sentences.', 'Cú pháp nghiên cứu cách từ kết hợp thành câu.'],
        ['You have finished the theory. Next: four real examinations.', 'Phần lý thuyết đã xong. Tiếp theo là bốn đề thi thật.'],
      ),
    ],
  });
})();
