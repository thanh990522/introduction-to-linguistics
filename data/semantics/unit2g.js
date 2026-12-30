/* Section 2: Word meaning (7). Mục 2.13 Polysemy, 2.14 Ambiguity, 2.15 Anomaly (tr. 78–90), bài tập 20–26 */
(function () {
  const { p, lead, h, h3, cards, tip, more, fix, tb, q, w, sum, ex, pol, alt, clash } = LX.B;
  const page = (o) => LX.page('sem', { unit: 'u2', crumb: 'Section 2. Nghĩa của từ', ...o });
  const Q = LX.qs, extra = 'câu hỏi thêm, ngoài sách';
  const yy = '<b class="yy">✓</b>', nn = '<b class="nn">✗</b>';

  /* =============== 2.13 =============== */
  page({
    id: 'u2-13', nav: '2.13 Đa nghĩa', short: '2.13', en: 'Polysemy', vi: 'Hiện tượng đa nghĩa', pg: '78–81',
    blocks: [
      lead('A wood chip, a potato chip, a computer chip. Three things, one word.', 'Mảnh gỗ, lát khoai chiên, con chip máy tính. Ba thứ, một từ.'),
      h('2.13.1', 'Definition', 'Định nghĩa', '78–79'),
      p('Polysemy {/pəˈlɪsɪmi/} is a relation in which **a single word** has two or more slightly different but **closely related** meanings.', 'Đa nghĩa (*polysemy*, đọc là {/pəˈlɪsɪmi/}) là hiện tượng **một từ** có từ hai nghĩa trở lên, hơi khác nhau nhưng **liên quan chặt chẽ** với nhau.'),
      pol([
        { w: ['chip', 'tʃɪp'], core: ['[+small piece]', 'mảnh nhỏ: điểm chung của cả ba nghĩa'], m: [
          ['a small piece of some hard substance, broken off from something larger', 'mảnh vỡ của một vật cứng', 'a **chip** of wood/glass', 'mảnh gỗ, mảnh thuỷ tinh'],
          ['a small cut piece of potato, fried for eating', 'lát khoai tây chiên', 'Can I try one of your **chips**?', 'Cho mình thử một miếng khoai của cậu nhé?'],
          ['a small but vital piece of a computer', 'con chip: linh kiện nhỏ mà thiết yếu của máy tính', 'This computer has got a faster **chip** than the old one.', 'Máy này có con chip nhanh hơn máy cũ.'],
        ] },
        { w: ['break', 'breɪk'], core: ['[+can no longer be used]', 'không dùng được nữa: điểm chung của cả hai nghĩa'], m: [
          ['separate into two or more parts as a result of force or strain (but not cutting)', 'vỡ, gãy thành nhiều mảnh do lực tác động (không phải do cắt)', 'He **broke** that cup.', 'Nó làm vỡ cái tách đó.'],
          ['become, or make something, unusable by damage', 'hỏng, làm cho hỏng', 'My watch is **broken**.', 'Đồng hồ của tôi hỏng rồi.'],
        ] },
      ], { cap: 'Một từ, nhiều nghĩa, một điểm chung', pg: '78–79' }),

      h('2.13.2', 'Polysemy or homonymy?', 'Đa nghĩa hay đồng âm đồng tự?', '79–81'),
      p('Here is a well-known problem in semantics. *Plain* is one word with two meanings. *Port* is two words: the ship left **port**<sub>1</sub>, he drank **port**<sub>2</sub>. How do you know when you have **separate lexical items** and when a **single word** with different meanings?',
        'Đây là một bài toán nổi tiếng của ngữ nghĩa học. *Plain* là một từ có hai nghĩa. *Port* thì là hai từ: con tàu rời **cảng** (*port*<sub>1</sub>), anh ấy uống **rượu vang port** (*port*<sub>2</sub>). Làm sao biết khi nào ta có **những từ riêng biệt**, khi nào chỉ có **một từ** mang nhiều nghĩa?', '79'),
      cards([
        { ic: 'eye', en: '1. Spelling', vi: 'Chính tả: dễ lầm', body: ['Misleading. Many words that are clearly distinct are spelled the same: *sound* ‘noise’ and *sound* ‘healthy’, *bank*<sub>1</sub> and *bank*<sub>2</sub>.', 'Không tin được. Nhiều từ rõ ràng khác nhau vẫn viết giống nhau: *sound* ‘tiếng động’ và *sound* ‘khoẻ mạnh’, *bank*<sub>1</sub> và *bank*<sub>2</sub>.'] },
        { ic: 'history', en: '2. Etymology', vi: 'Nguồn gốc: tương đối tin được', body: ['Where does the word come from? *Bank*<sub>1</sub> is an early borrowing from French; *bank*<sub>2</sub> has a Scandinavian origin. Two histories, two words.', 'Từ ấy ở đâu ra? *Bank*<sub>1</sub> mượn từ tiếng Pháp từ sớm; *bank*<sub>2</sub> có gốc Scandinavia. Hai lịch sử, hai từ.'] },
        { ic: 'link', en: '3. Shared synonyms and antonyms', vi: 'Từ đồng nghĩa, trái nghĩa chung', body: ['The two senses of *plain*, ‘clear or easy’ and ‘undecorated’, share the synonym *simple* and the antonym *complex*. The two senses of *sound* share nothing.', 'Hai nghĩa của *plain*, ‘rõ ràng, dễ’ và ‘không trang trí’, có chung từ đồng nghĩa *simple* và từ trái nghĩa *complex*. Hai nghĩa của *sound* thì chẳng chung từ nào.'] },
        { ic: 'target', en: '4. Commonality', vi: 'Điểm chung về nghĩa', body: ['Is there one description that fits both meanings? For *plain* there is: ‘devoid of complexity’. For the two *banks* there is none.', 'Có một cách tả nào hợp với cả hai nghĩa không? Với *plain* thì có: ‘không rườm rà’. Với hai từ *bank* thì không.'] },
      ], { min: 290 }),
      fix('Sách viết hai từ *bank* “derive from different **Anglo-Saxon** roots”, rồi nói ngay rằng một từ mượn từ tiếng Pháp, từ kia gốc Scandinavia. Ý đúng là *different roots* ‘hai gốc khác nhau’. ([Merriam-Webster](https://www.merriam-webster.com/dictionary/bank))', '80'),
      tb({ cap: 'Áp bốn tiêu chí vào ba từ (bảng do trang web lập từ lời giải thích của sách)', pg: '79–81', head: ['Tiêu chí', '*plain*', '*sound*', '*bank*'], rows: [
        ['Chính tả', 'như nhau', 'như nhau', 'như nhau'],
        ['Có chung nguồn gốc?', yy + ' cùng từ Latin *planus* ‘bằng phẳng’ (ngoài sách)', nn + ' hai gốc khác nhau (ngoài sách)', nn + ' Pháp và Scandinavia'],
        ['Có chung từ đồng nghĩa, trái nghĩa?', yy + ' *simple*, *complex*', nn, nn],
        ['Có điểm chung về nghĩa?', yy + ' ‘không rườm rà’', nn, nn],
        ['Từ điển ghi thế nào?', 'một mục', 'hai mục', 'hai mục'],
        ['**Kết luận**', '***polysemy***<br>một từ đa nghĩa', '***homonymy***<br>hai từ đồng âm đồng tự', '***homonymy***<br>hai từ đồng âm đồng tự'],
      ] }),
      p('Dictionaries draw the same line: homonyms such as *bank*, *port* and *sound* get **distinct entries**, while the related meanings of *foot*, *chip* or *plain* are listed together in **one entry**. Still, it is often hard to decide whether a pair of look-alike, sound-alike forms are two words or one. The two notions can be told apart; the **boundary** between them is **not clear-cut**.',
        'Từ điển cũng chia như vậy: các từ đồng âm đồng tự như *bank*, *port*, *sound* nằm ở **những mục riêng**, còn các nghĩa liên quan của *foot*, *chip*, *plain* gom vào **một mục**. Dù thế, nhiều khi vẫn khó quyết định một cặp giống chữ, giống âm là hai từ hay một. Hai khái niệm thì phân biệt được, nhưng **ranh giới** giữa chúng **không rạch ròi**.', '80–81'),
      w('flow', {
        title: 'Một từ hay hai từ?', sub: 'Chọn hai nghĩa của một hình thức, rồi trả lời. Thứ tự hỏi do trang web soạn, dựa trên các tiêu chí của sách.',
        nodes: {
          a: { q: 'Có **một cách tả chung** nào hợp với cả hai nghĩa không?', en: 'Is there one description that fits both meanings?', a: [['Có', 'b', '*chip*: đều là mảnh nhỏ'], ['Không', 'c', '*bank*: tiền bạc và bờ sông']] },
          b: { q: 'Hai nghĩa có chung một từ đồng nghĩa hoặc trái nghĩa không?', en: 'Do they share a synonym or an antonym?', a: [['Có', 'r:po', '*plain*: chung *simple*, *complex*'], ['Không rõ', 'c']] },
          c: { q: 'Mở từ điển: hai nghĩa nằm trong **một mục** hay **hai mục**?', en: 'Does a dictionary list them in one entry or two?', a: [['Một mục', 'r:po'], ['Hai mục', 'r:ho', 'thường ghi số nhỏ: bank¹, bank²']] },
        },
        ends: {
          po: ['Một từ', '*Polysemy*', 'một từ đa nghĩa', '*chip*, *break*, *plain*, *foot*'],
          ho: ['Hai từ', '*Homonymy*', 'hai từ đồng âm đồng tự', '*bank*, *port*, *sound*'],
        },
      }),
      ex({
        id: 'q13', title: 'Tự kiểm tra: một từ hay hai từ?', own: extra, type: 'choice', cols: 2, opts: ['*Polysemy*<small>một từ đa nghĩa</small>', '*Homonymy*<small>hai từ đồng âm đồng tự</small>'],
        en: 'One polysemous word or two homonyms?', vi: 'Một từ đa nghĩa hay hai từ đồng âm đồng tự?',
        items: [
          { q: Q('**foot**: part of the leg · the lowest part of a hill', 'bàn chân · chân đồi'), a: 0, w: 'Điểm chung: phần dưới cùng. Tiếng Việt cũng dùng một chữ ~chân~. Sách nêu *foot* làm ví dụ về từ đa nghĩa (tr. 81).' },
          { q: Q('**port**: harbour · sweet red wine', 'bến cảng · rượu vang port'), a: 1, w: 'Bến cảng và rượu chẳng có gì chung. Đây là ví dụ của sách. Bên lề: rượu *port* được đặt tên theo Oporto, thành phố cảng của Bồ Đào Nha ([Etymonline](https://www.etymonline.com/index.php?term=port)).' },
          { q: Q('**bark**: the sound a dog makes · the outer covering of a tree', 'tiếng chó sủa · vỏ cây'), a: 1, w: 'Không có điểm chung, và gốc cũng khác nhau: từ thứ nhất là tiếng Anh cổ *beorcan*, từ thứ hai mượn từ tiếng Bắc Âu cổ ([Wiktionary](https://en.wiktionary.org/wiki/bark)).' },
          { q: Q('**mouth**: part of the face · where a river meets the sea', 'miệng · cửa sông'), a: 0, w: 'Điểm chung: chỗ mở ra. Nghĩa ‘cửa sông’ là ẩn dụ đi từ nghĩa ‘miệng’.' },
          { q: Q('**match**: a small stick for lighting a fire · a contest', 'que diêm · trận đấu'), a: 1, w: 'Hai gốc khác nhau: từ thứ nhất đi từ tiếng Pháp cổ *meiche* ‘bấc đèn’, từ thứ hai từ tiếng Anh cổ, nghĩa ban đầu là ‘bạn cặp, kẻ ngang tài’ ([Merriam-Webster](https://merriam-webster.com/dictionary/match)).' },
          { q: Q('**bright**: shining · intelligent', 'sáng · thông minh'), a: 0, w: 'Điểm chung: ánh sáng, theo nghĩa đen và nghĩa bóng. Tiếng Việt cũng nói ~sáng dạ~. Sách dùng ví dụ này ở mục 2.14.2.' },
        ],
      }),
      sum(
        ['Polysemy: one word, several related meanings.', 'Đa nghĩa: một từ, nhiều nghĩa liên quan.'],
        ['Homonymy: several words that happen to look and sound the same.', 'Đồng âm đồng tự: nhiều từ tình cờ giống nhau cả chữ lẫn âm.'],
        ['Check etymology, shared synonyms and antonyms, and a common core. Do not trust spelling.', 'Xét nguồn gốc, từ đồng nghĩa và trái nghĩa chung, và điểm chung về nghĩa. Đừng tin chính tả.'],
      ),
    ],
  });

  /* =============== 2.14 =============== */
  const T1 = "(S (NP1 (Pro We)) (VP (Vgrp:mono-trans watched) (NP2:dO (NP3^ the hunters) (AdjP^ with binoculars.))))";
  const T2 = "(S (NP1 (Pro We)) (VP1 (VP2 (Vgrp:mono-trans watched) (NP2:dO^ the hunters)) (AdvP:opA_of_Means (PP^ with binoculars.))))";
  const lx = (n, en, a, why) => ({ n, q: Q(en, ''), a: 'xem hai cách hiểu bên dưới', alt: a, w: why });
  page({
    id: 'u2-14', nav: '2.14 Tính lưỡng nghĩa, mơ hồ', short: '2.14', en: 'Ambiguity', vi: 'Tính lưỡng nghĩa, mơ hồ', pg: '81–87',
    blocks: [
      lead('We watched the hunters with binoculars. So who had the binoculars?', '*We watched the hunters with binoculars.* Vậy ai cầm ống nhòm?'),
      p('A sentence is **ambiguous** when it can be understood in more than one way. The cause may lie in its **structure** or in one of its **words**.', 'Một câu gọi là **lưỡng nghĩa** hay **mơ hồ** (*ambiguous*) khi có thể hiểu theo hơn một cách. Nguyên nhân nằm ở **cấu trúc** của câu, hoặc ở **một từ** trong câu.'),

      h('2.14.1', 'Structural ambiguity', 'Mơ hồ về cấu trúc', '81'),
      p('A sentence is **structurally ambiguous** when its structure permits more than one interpretation. In our example the phrase *with binoculars* has two possible jobs. It can be an **adjectival**, the post-nominal modifier of *the hunters*. Or it can be an **adverbial**, an optional adjunct of means that goes with the verb *watched*.',
        'Một câu **mơ hồ về cấu trúc** khi cấu trúc của nó cho phép hiểu theo hơn một cách. Ở ví dụ trên, cụm *with binoculars* có thể giữ một trong hai chức năng. Nó có thể là **tính ngữ**, bổ nghĩa sau cho *the hunters*. Hoặc nó là **trạng ngữ** tuỳ ý chỉ phương tiện, đi với động từ *watched*.'),
      w('two', { title: 'Một câu, hai cái cây', sub: 'Bấm A hoặc B để đổi cây. Chữ không đổi, chỉ chỗ gắn của *with binoculars* đổi (tr. 81).', items: [
        { w: 'We watched the hunters with binoculars.', r: [
          { en: 'The hunters had binoculars.', vi: 'Chúng tôi quan sát những người thợ săn có mang ống nhòm.', t: T1, say: '*with binoculars* nằm **trong** NP<sub>2</sub>, cạnh *the hunters*: cho biết thợ săn nào.' },
          { en: 'We used binoculars.', vi: 'Chúng tôi dùng ống nhòm để quan sát những người thợ săn.', t: T2, say: '*with binoculars* nằm **ngoài** NP<sub>2</sub>, gắn vào VP<sub>2</sub>: cho biết quan sát bằng gì.' },
        ] },
      ] }),

      h('2.14.2', 'Lexical ambiguity', 'Mơ hồ về từ vựng', '82'),
      p('Any ambiguity that comes from the ambiguity of **a word** is **lexical ambiguity**. The word may be one of a pair of homonyms, or a single polysemous word. So both homonymy and polysemy contribute to lexical ambiguity.',
        'Mơ hồ do **một từ** có nhiều cách hiểu gọi là **mơ hồ về từ vựng** (*lexical ambiguity*). Từ ấy có thể là một trong hai từ đồng âm đồng tự, hoặc là một từ đa nghĩa. Vậy cả đồng âm đồng tự lẫn đa nghĩa đều gây ra mơ hồ từ vựng.'),
      alt([
        { s: ['They were waiting at the **bank**.', 'do **đồng âm đồng tự**: hai danh từ *bank*'], a: [['They were waiting at the **financial institution**.', 'Họ đợi ở ngân hàng.'], ['They were waiting at the **shore of the river**.', 'Họ đợi ở bờ sông.']] },
        { s: ['That robot is **bright**.', 'do **đa nghĩa**: một tính từ *bright*, hai nghĩa liên quan'], a: [['That robot is **shining**.', 'Con rô-bốt đó sáng loáng.'], ['That robot is **intelligent**.', 'Con rô-bốt đó thông minh.']] },
      ]),
      tip('Thay từ đáng ngờ bằng một từ đồng nghĩa. Nếu hết mơ hồ, đó là mơ hồ **từ vựng**. Nếu mọi từ vẫn giữ nguyên nghĩa mà câu vẫn hiểu được hai cách, hãy thử vẽ ngoặc vuông để gom từ: đó là mơ hồ **cấu trúc**.', 'Phân biệt nhanh'),

      ex({
        id: 'e20', no: 20, pg: '82–83', key: 'trang 198–200', type: 'open',
        en: 'Explain the lexical ambiguity in each of the following sentences by providing two sentences that paraphrase its two different meanings.', vi: 'Giải thích chỗ mơ hồ về từ vựng trong mỗi câu bằng cách viết hai câu diễn lại hai nghĩa khác nhau của nó.',
        note: 'Trước hết hãy tìm **từ gây mơ hồ**. Đề không dịch sẵn, vì tiếng Việt thường chỉ giữ được một trong hai nghĩa; bản dịch của từng nghĩa nằm trong đáp án. Câu 1 là câu mẫu của sách. Ở vài câu, trang web bổ sung thêm một cách hiểu mà đáp án của sách chưa nhắc tới, có ghi rõ.',
        items: [
          { q: Q('They were waiting at the bank.', ''), a: '*bank*', w: 'Có hai danh từ khác nhau, tình cờ viết giống và đọc giống: *bank*<sub>1</sub> ‘ngân hàng’ và *bank*<sub>2</sub> ‘bờ sông’. Đó là hai từ **đồng âm đồng tự**. Câu không cho biết họ đợi để làm gì, nên hiểu cách nào cũng được.', alt: [['They were waiting at the **financial institution**.', 'Họ đợi ở ngân hàng.'], ['They were waiting at the **shore of the river**.', 'Họ đợi ở bờ sông.']] },
          { q: Q('The long drill is boring.', ''), a: '*drill* (và *boring*)', w: '*Drill* là ‘mũi khoan, máy khoan’ hoặc ‘buổi tập luyện lặp đi lặp lại’.', alt: [['The long **tool for drilling** makes me bored; in other words, it is **blunt**.', 'Cái mũi khoan dài làm tôi phát chán; nói cách khác, nó cùn.'], ['The long **training exercise** is uninteresting.', 'Buổi tập dài thật tẻ nhạt.'], ['The long **drill** is **making a hole**.', 'Chiếc khoan dài đang khoan.', 'Ngoài đáp án sách: *bore* còn có nghĩa ‘khoan’, nên *is boring* có thể là ‘đang khoan’.']] },
          { q: Q('When he got the clear title to the land, it was a good deed.', ''), a: '*deed*', w: '*Title* ở đây là ‘quyền sở hữu’. Đáp án của sách khai thác hai nghĩa gần nhau của *deed*.', alt: [['… it was a good **act**.', 'Khi ông ấy có được quyền sở hữu hợp pháp mảnh đất, đó là một việc làm tốt.'], ['… it was a great **achievement**.', 'Khi ông ấy có được quyền sở hữu hợp pháp mảnh đất, đó là một thành tựu lớn.'], ['… it was a good **legal document**.', 'Khi ông ấy có được quyền sở hữu mảnh đất, đó là một tờ khế ước hợp lệ.', 'Ngoài đáp án sách: *deed* còn là ‘văn tự nhà đất’. Đứng cạnh *title to the land*, cách hiểu này rất tự nhiên và làm nên câu chơi chữ.']] },
          { q: Q('The proprietor of the fish store was the sole owner.', ''), a: '*sole*', w: '*Sole* là ‘duy nhất’. Nghĩa ‘độc thân’ mà sách nêu nay rất hiếm gặp.', alt: [['The proprietor of the fish store was the **only** owner.', 'Người đứng tên cửa hàng cá là chủ sở hữu duy nhất.'], ['The proprietor of the fish store was **single/unmarried**.', 'Người đứng tên cửa hàng cá còn độc thân.'], ['The proprietor of the fish store was the owner of the **sole**.', 'Người đứng tên cửa hàng cá là chủ của con cá bơn.', 'Ngoài đáp án sách: *sole* còn là tên một loài cá (cá bơn), hợp với *fish store*.']] },
          { q: Q('We like the ball.', ''), a: '*ball*', w: 'Cũng là hai danh từ **đồng âm đồng tự**: *ball*<sub>1</sub> ‘quả bóng’ và *ball*<sub>2</sub> ‘buổi khiêu vũ’. *Like* đi với cả hai đều hợp, nên không giúp ta chọn được nghĩa nào.', alt: [['We like the **sphere**.', 'Chúng tôi thích quả bóng.'], ['We like the **formal social gathering for dancing**.', 'Chúng tôi thích buổi khiêu vũ.']] },
          { q: Q('They passed the port at night.', ''), a: '*port* (và *pass*)', w: '*Pass* cũng có hai nghĩa: ‘đi ngang qua’ và ‘chuyền tay’. Chọn nghĩa của từ này là chọn luôn nghĩa của từ kia.', alt: [['They went by the **harbour** at night.', 'Ban đêm họ đi ngang qua bến cảng.'], ['They handed round the **Portuguese wine** at night.', 'Ban đêm họ chuyền tay nhau chai rượu vang port.', 'Đáp án sách viết *delivered* ‘giao hàng’; *handed round* ‘chuyền tay’ sát nghĩa *pass* hơn. Chú thích 17: rượu vang nặng, ngọt, thường đỏ sẫm, làm ở Bồ Đào Nha.']] },
          { q: Q('The captain corrected the list.', ''), a: '*list*', w: 'Hai danh từ đồng âm đồng tự. Chú thích 18: *list* là tư thế của con tàu nghiêng về một bên. Chú thích 19: bản kê chi tiết những việc đã làm trong chuyến đi.', alt: [['The captain corrected the **tilt**.', 'Thuyền trưởng chỉnh cho tàu hết nghiêng.'], ['The captain corrected the **inventory**.', 'Thuyền trưởng sửa lại bản danh sách.']] },
          { q: Q('He was knocked over by the punch.', ''), a: '*punch* (và *by*)', w: '*Punch* là ‘cú đấm’ hoặc ‘cái máy dập lỗ’. *By* mơ hồ theo: ‘bởi, do’ hoặc ‘bên cạnh’. Chọn nghĩa của từ này là chọn luôn nghĩa của từ kia.', alt: [['He was knocked over because of **a blow given with the fist**.', 'Anh ta ngã vì một cú đấm.'], ['He was knocked over near the **tool or machine for cutting holes** in leather, metal, paper, etc.', 'Anh ta bị xô ngã cạnh cái máy dập lỗ.'], ['He got drunk on the **mixed drink**.', 'Anh ta gục vì món rượu pha.', 'Ngoài đáp án sách: *punch* còn là thức uống pha từ rượu, nước quả và đường.']] },
          { q: Q('The camel swallowed the chocolate and then ate it.', ''), a: '*swallowed*', w: '*Swallow* là ‘nuốt’, và theo nghĩa bóng là ‘cả tin’. Hiểu theo nghĩa thứ nhất thì câu còn ngược đời ở chỗ nuốt rồi mới ăn: đó là chuyện của [mục 2.15](#sem-u2-15).', alt: [['The camel **gulped** the chocolate **down** and then ate it.', 'Con lạc đà nuốt chửng miếng sô-cô-la rồi ăn nó.'], ['The camel **easily believed** something to be chocolate and then ate it.', 'Con lạc đà cả tin thứ ấy là sô-cô-la rồi ăn luôn.']] },
        ],
      }),
      ex({
        id: 'e21', no: 21, pg: '84', key: 'trang 200', type: 'choice', opts: ['*Polysemy*<small>đa nghĩa</small>', '*Homonymy*<small>đồng âm đồng tự</small>'],
        en: 'Does polysemy or homonymy contribute to the lexical ambiguity in each of the two given sentences?', vi: 'Trong hai câu sau, mơ hồ từ vựng là do đa nghĩa hay do đồng âm đồng tự?', note: 'Bản dịch của từng nghĩa nằm trong đáp án.',
        items: [
          { q: Q('She cannot **bear** children.', ''), a: 1, w: 'Theo sách, có hai động từ: *bear*<sub>1</sub> ‘sinh con’ và *bear*<sub>2</sub> ‘chịu đựng’. Ghi chú thêm: hầu hết từ điển xếp hai nghĩa này vào **một** động từ, gốc tiếng Anh cổ *beran* ‘mang, sinh, chịu’; chỉ con gấu mới là từ khác ([Etymonline](https://www.etymonline.com/word/bear)). Theo cách ấy thì đây lại là đa nghĩa: đúng là ranh giới không rạch ròi.', alt: [['She is unable to **give birth to** children.', 'Cô ấy không thể sinh con.'], ['She cannot **tolerate** children.', 'Cô ấy không chịu nổi trẻ con.']] },
          { q: Q('The cat sat on the **mat**.', ''), a: 0, w: 'Một danh từ *mat* có hai nghĩa hơi khác nhau nhưng liên quan chặt chẽ: đều là miếng lót.', alt: [['a piece of material, made of straw, fibre, rushes, etc. used to cover part of a floor', 'Con mèo ngồi trên tấm thảm, tấm chiếu trải sàn.'], ['a small piece of material placed under a hot dish, a glass, a vase, etc.', 'Con mèo ngồi trên miếng lót đĩa, lót ly.']] },
        ],
      }),
      ex({
        id: 'e22', no: 22, pg: '84', key: 'trang 200', type: 'open',
        en: 'In what way are homonyms related to lexical ambiguity?', vi: 'Các từ đồng âm đồng tự liên quan thế nào tới mơ hồ từ vựng?',
        items: [{ q: 'Trả lời bằng một câu, kèm một ví dụ.', a: 'Homonyms can create lexical ambiguity.', w: 'Từ đồng âm đồng tự có thể tạo ra mơ hồ từ vựng. Ví dụ của sách: *She cannot **bear** children* có một từ mơ hồ là *bear*. Câu này có thể nghĩa là cô ấy không sinh con được, hoặc cô ấy không chịu nổi trẻ con. Sự mơ hồ là do **hai từ** đồng âm đồng tự *bear*<sub>1</sub> và *bear*<sub>2</sub>, nghĩa khác hẳn nhau.' }],
      }),
      ex({
        id: 'e23', no: 23, pg: '84', key: 'trang 200–201', type: 'open',
        en: 'In what way is a polysemous word related to lexical ambiguity?', vi: 'Một từ đa nghĩa liên quan thế nào tới mơ hồ từ vựng?',
        items: [{ q: 'Trả lời bằng một câu, kèm một ví dụ.', a: 'A polysemous word can create lexical ambiguity.', w: 'Một từ đa nghĩa có thể tạo ra mơ hồ từ vựng. Ví dụ của sách: *That robot is **bright*** có thể nghĩa là con rô-bốt sáng loáng, hoặc con rô-bốt thông minh. Sự mơ hồ là do **một từ** *bright* có hai nghĩa hơi khác nhau nhưng liên quan chặt chẽ.' }],
      }),
      ex({
        id: 'e24', no: 24, pg: '85–87', key: 'trang 201–203', type: 'open',
        en: 'Explain the structural ambiguity in each of the following sentences.', vi: 'Giải thích chỗ mơ hồ về cấu trúc trong mỗi câu sau.',
        note: 'Với mỗi câu, hãy hỏi: từ nào có thể **đi với hai chỗ khác nhau**, hoặc thuộc **hai từ loại khác nhau**? Bản dịch của từng cách hiểu nằm trong đáp án.',
        items: [
          { q: Q('The drunkard visitor rolled up the carpet.', ''), a: '*rolled up* + *the carpet* hoặc *rolled* + *up the carpet*', w: '*Up* có thể đi với *rolled* thành cụm động từ ‘cuộn lại’, cũng có thể đi với *the carpet* thành cụm giới từ ‘lên trên tấm thảm’. Hai cây dưới đây là của sách (tr. 201).', alt: [['The visitor **folded** the carpet over on itself.', 'Vị khách say cuộn tấm thảm lại.', '*Rolled up* là cụm động từ (*phrasal verb*) ngoại động, tách được; *the carpet* là cụm danh từ làm tân ngữ trực tiếp.'], ['The visitor **turned over and over** up the carpet.', 'Vị khách say lăn người ngược lên trên tấm thảm.', '*Rolled* là nội động từ; *up the carpet* là cụm giới từ làm trạng ngữ chỉ nơi chốn.']],
            st: [{ n: '1(a)', t: '(S (NP1^ The drunkard visitor) (VP1 (Vgrp:mono-trans^ rolled up) (NP2:dO^ the carpet.)))' }, { n: '1(b)', t: '(S (NP1^ The drunkard visitor) (VP1 (VP2 (Vgrp:intrans rolled)) (AdvP:opA_of_Place (PP^ up the carpet.))))' }] },
          { q: Q('Is he really that kind?', ''), a: '*that* + danh từ *kind* hoặc *that* + tính từ *kind*', w: 'Cả *that* lẫn *kind* đều đổi từ loại, và đổi cùng lúc: *kind* là danh từ thì *that* là ‘ấy’; *kind* là tính từ thì *that* là ‘tới mức ấy’.', alt: [['Does he really belong to that kind of people?', 'Anh ta thật sự thuộc loại người đó sao?', '*That* là tính từ chỉ định, bổ nghĩa cho **danh từ** *kind* ‘loại’.'], ['Is he really so kind?', 'Anh ấy thật sự tốt bụng đến thế sao?', '*That* là trạng từ mức độ ‘tới mức ấy’, bổ nghĩa cho **tính từ** *kind* ‘tốt bụng’.']] },
          { q: Q('My fiancée is reserved.', ''), a: '*is reserved* (bị động) hoặc *is* + tính từ *reserved*', w: 'Cách nói đùa: hãy tưởng tượng tấm biển *Reserved* ‘Đã đặt chỗ’ trên bàn nhà hàng.', alt: [['My fiancée is kept only for me.', 'Vị hôn thê của tôi là để dành riêng cho tôi (nên anh hãy tránh xa cô ấy).', '*Reserved* là quá khứ phân từ, một phần của động từ hữu hạn *is reserved*.'], ['My fiancée rarely talks.', 'Vị hôn thê của tôi ít nói, kín đáo.', '*Reserved* là tính từ, nghĩa là ‘trầm lặng’.']] },
          { q: Q('I saw her slip.', ''), a: '*slip* là danh từ hoặc động từ', w: '*Her* cũng đổi theo: tính từ sở hữu ‘của cô ấy’, hoặc đại từ tân ngữ ‘cô ấy’.', alt: [['I saw the petticoat that belongs to her.', 'Tôi nhìn thấy chiếc váy lót của cô ấy.', '*Slip* là **danh từ**: áo lót dài, không tay, rộng, mặc bên trong váy.'], ['I saw her lose her balance and nearly fall.', 'Tôi nhìn thấy cô ấy trượt chân.', '*Slip* là **động từ**: mất thăng bằng và (suýt) ngã.']] },
          { q: Q('I saw her duck.', ''), a: '*duck* là danh từ hoặc động từ', w: 'Cùng kiểu với câu 4: *her* là ‘của cô ấy’ thì *duck* là danh từ ‘con vịt’; *her* là ‘cô ấy’ thì *duck* là động từ ‘cúi né’.', alt: [['I saw the domestic water bird that belongs to her.', 'Tôi nhìn thấy con vịt của cô ấy.', '*Duck* là **danh từ**: con vịt nhà.'], ['I saw her lower her head.', 'Tôi nhìn thấy cô ấy cúi né xuống.', '*Duck* là **động từ**: cúi đầu thật nhanh để khỏi bị nhìn thấy hoặc bị đánh trúng.']] },
          { q: Q('They are cooking bananas.', ''), a: '*are cooking* + *bananas* hoặc *are* + *cooking bananas*', w: '*Cooking* đi với *are* thì có người đang nấu; đi với *bananas* thì thành tên một loại chuối. *They* cũng đổi nghĩa theo: ‘họ’ hoặc ‘chúng’, tức những quả chuối.', alt: [['Bananas are being cooked.', 'Họ đang nấu chuối.', '*Cooking* là hiện tại phân từ, một phần của động từ hữu hạn *are cooking*.'], ['They are bananas for cooking.', 'Đó là loại chuối để nấu.', '*Cooking* là danh động từ, bổ nghĩa trước cho *bananas*.']] },
          { q: Q('They are moving sidewalks.', ''), a: '*are moving* + *sidewalks* hoặc *are* + *moving sidewalks*', w: 'Khác câu 6 ở chỗ cả hai *moving* đều là hiện tại phân từ. Trong tiếng Anh Mỹ, *moving sidewalk* còn là tên của lối đi tự chạy ở sân bay.', alt: [['The sidewalks are being moved.', 'Họ đang dời vỉa hè.', '*Moving* là hiện tại phân từ, một phần của động từ hữu hạn *are moving*.'], ['They are sidewalks that move.', 'Đó là những lối đi di động.', '*Moving* là hiện tại phân từ, bổ nghĩa trước cho *sidewalks*. Sách diễn đạt là *movable*.']] },
          { q: Q('John loves Richard more than Martha.', ''), a: '*than Martha (loves Richard)* hoặc *than (he loves) Martha*', w: 'Mơ hồ do **lược bớt**: phần sau *than* bị cắt, và có hai cách điền lại.', alt: [['John loves Richard more **than Martha loves Richard**.', 'John yêu quý Richard hơn là Martha yêu quý Richard.', '*Martha* là chủ ngữ; *loves Richard* bị lược.'], ['John loves Richard more **than he loves Martha**.', 'John yêu quý Richard hơn là yêu quý Martha.', '*Martha* là tân ngữ; *he loves* bị lược.']] },
          { q: Q('Old men and women will be served first.', ''), a: '*[old men] and [women]* hoặc *old [men and women]*', w: '*Old* bổ nghĩa cho mình *men*, hay cho cả nhóm *men and women*? Cùng những từ ấy, chỉ khác chỗ đặt ngoặc.', alt: [['We first serve the men who are old and **all of the women**, irrespective of their age.', 'Phục vụ trước các cụ ông và mọi phụ nữ, bất kể tuổi tác.', '*Old* chỉ bổ nghĩa cho *men*.'], ['We first serve the men and women who are **all old**.', 'Phục vụ trước các cụ ông và cụ bà.', '*Old* bổ nghĩa cho cả *men* lẫn *women*.']] },
          { q: Q('The thing that bothered Bill was crouching under the table.', ''), a: '*was crouching* + … hoặc *was* + *crouching under the table*', w: '*Was* đi với *crouching* thành động từ ‘đang nấp’, hoặc đứng riêng như dấu bằng giữa *the thing* và *crouching under the table*. Hãy hỏi: “Cái gì đang nấp dưới bàn?” hay “Điều gì làm Bill bực?”', alt: [['Bill was annoyed by the thing that was crouching under the table.', 'Cái thứ làm Bill khó chịu đang nấp dưới gầm bàn.', '*Crouching* là hiện tại phân từ, một phần của động từ hữu hạn *was crouching*.'], ['It is crouching under the table that annoyed Bill.', 'Điều làm Bill bực mình là phải chui rúc dưới gầm bàn.', '*Crouching* là danh động từ, trung tâm của cụm *crouching under the table*.']] },
        ],
      }),
      fix('Câu 1: *drunkard* là danh từ ‘kẻ nghiện rượu’; đứng trước danh từ, người ta dùng tính từ *drunken*: *the **drunken** visitor* ([American Heritage Dictionary](https://www.ahdictionary.com/word/search.html?q=drunk)). Câu 4–5: đề bài viết *I saw*, phần đáp án có chỗ đổi thành *We saw*. Câu 10: đáp án in hai lần “10(b) means”; lần đầu phải là *10(a) means*.', '85, 202–203'),
      sum(
        ['Structural ambiguity: same words, two ways of grouping them.', 'Mơ hồ cấu trúc: cùng những từ ấy, hai cách gom.'],
        ['Lexical ambiguity: one word form, two meanings (homonymy or polysemy).', 'Mơ hồ từ vựng: một hình thức từ, hai nghĩa (do đồng âm đồng tự hoặc đa nghĩa).'],
        ['To explain an ambiguity, paraphrase each reading.', 'Muốn giải thích chỗ mơ hồ, hãy diễn lại từng cách hiểu bằng một câu khác.'],
      ),
    ],
  });

  /* =============== 2.15 =============== */
  page({
    id: 'u2-15', nav: '2.15 Tính bất thường', short: '2.15', en: 'Anomaly', vi: 'Tính bất thường về nghĩa', pg: '87–90',
    blocks: [
      lead('The grammar is perfect. The meaning is impossible.', 'Ngữ pháp thì hoàn hảo. Nghĩa thì không thể nào có được.'),
      h('2.15.1', 'Definition', 'Định nghĩa', '87'),
      p('**Anomaly** {/əˈnɒməli/} is “a violation of semantic rules to create *nonsense*” (Finegan). The sentence is grammatical, but two of its parts carry semantic features that **clash**.',
        '**Tính bất thường** (*anomaly*, đọc là {/əˈnɒməli/}) là việc vi phạm quy tắc ngữ nghĩa, tạo ra câu *vô nghĩa* (Finegan). Câu vẫn đúng ngữ pháp, nhưng có hai phần mang nét nghĩa **chọi nhau**.'),
      clash([
        { s: ['That bachelor is pregnant.', 'Anh chàng độc thân đó đang mang thai.'], c: [['bachelor', '+male', 'nam'], ['pregnant', '+female', 'nữ']] },
        { s: ['My brother is the only child in the family.', 'Anh trai tôi là con một trong nhà.'], c: [['my brother', '+having at least one sibling', 'có ít nhất một anh chị em'], ['the only child', '+having no other sibling', 'không có anh chị em nào']], note: 'Đúng ngữ pháp, đúng cú pháp, nhưng tự mâu thuẫn: đã là anh trai tôi thì trong nhà ít nhất còn có tôi.' },
      ], { cap: 'Hai nét nghĩa chọi nhau', pg: '87' }),
      fix('Sách ghi nguồn câu định nghĩa là [Finegan, **1993**: 148]. Thư mục cuối sách chỉ có Finegan **1994**; năm 1993 là của Fromkin và Rodman.', '87'),
      more('Câu nổi tiếng nhất thuộc loại này là *Colorless green ideas sleep furiously* của Noam Chomsky. Bạn đã gặp nó ở [mục 2.1](#sem-u2-1).', { title: 'Bạn đã gặp một câu như thế' }),

      h('2.15.2', 'Anomaly and contradiction', 'Bất thường và mâu thuẫn', '88'),
      p('Anomaly brings in the notion of **contradiction**: semantically anomalous sentences are one type of contradictory sentence.', 'Tính bất thường kéo theo khái niệm **mâu thuẫn** (*contradiction*): câu bất thường về nghĩa là một loại câu tự mâu thuẫn.'),
      clash([
        { s: ['John **killed** Bill, who **remained alive** for many years after.', 'John giết chết Bill, và Bill còn sống nhiều năm sau đó.'], c: [['killed', '+dead at that moment', 'chết ngay lúc đó'], ['remained alive', '+living', 'còn sống']], note: 'Không sinh vật nào còn sống sau khi đã bị giết. Bill phải chết đúng vào lúc John giết anh ta.' },
      ], { pg: '88' }),
      p('You will meet contradictory sentences again in [section 3.2](#sem-u3-2), next to analytic and synthetic ones.', 'Bạn sẽ gặp lại câu mâu thuẫn ở [mục 3.2](#sem-u3-2), bên cạnh câu phân tích và câu tổng hợp.'),

      ex({
        id: 'e25', no: 25, pg: '88–89', key: 'trang 203–205', type: 'open',
        en: 'Explain the anomaly of each of the following sentences.', vi: 'Giải thích vì sao mỗi câu sau bất thường về nghĩa.',
        note: 'Hãy tìm **hai phần chọi nhau** trong câu và ghi nét nghĩa của từng phần. Câu trả lời của sách bắt đầu bằng *This sentence is semantically anomalous because …*',
        items: [
          { q: Q('Christopher is killing phonemes.', 'Christopher đang giết các âm vị.'), a: '*killing* and *phonemes* are not semantically compatible', w: '*Kill* là ‘gây ra cái chết của một **sinh vật sống**’, mà âm vị không phải sinh vật, nên không giết được.', clash: [['kill', '+living object', 'cần một sinh vật sống'], ['phonemes', '−living', 'không phải sinh vật']] },
          { q: Q('My brother is a spinster.', 'Anh trai tôi là một bà cô chưa chồng.'), a: '*my brother* is [+male] whereas *a spinster* is [+female]', w: '*Brother* có nét [+male], còn *spinster* chỉ dùng cho phụ nữ chưa chồng, thường đã lớn tuổi. Hai nét giới tính chọi nhau.', clash: [['my brother', '+male', 'nam'], ['a spinster', '+female', 'nữ']] },
          { q: Q('The boy swallowed the chocolate and then chewed it.', 'Cậu bé nuốt miếng sô-cô-la rồi nhai nó.'), a: 'the two verb phrases are in the wrong order', w: 'Hai cụm động từ bị đặt ngược thứ tự: phải nhai trước, nuốt sau. *And then* làm cho thứ tự ấy thành bắt buộc.', clash: [['swallowed', 'step 2', 'nuốt: bước sau'], ['then chewed', 'step 1', 'nhai: bước trước']] },
          { q: Q('Babies can lift one ton.', 'Trẻ sơ sinh nâng được một tấn.'), a: '*babies* are [+young] and [−strong]', w: 'Em bé làm sao nâng nổi 2.240 pound (một tấn Anh, khoảng 1.016 kg) hay 2.000 pound (một tấn Mỹ, khoảng 907 kg)?', clash: [['babies', '+young, −strong', 'còn nhỏ, chưa khoẻ'], ['lift one ton', '+very strong', 'phải cực khoẻ']] },
          { q: Q('Puppies are human.', 'Chó con là người.'), a: '*puppies* are [+animate] and thus [−human]', w: 'Chó con không phải là người. Ghi chú thêm: nét quyết định ở đây là [+canine] ‘loài chó’. Chỉ riêng [+animate] ‘hữu sinh’ thì chưa đủ, vì con người cũng [+animate].', clash: [['puppies', '−human', 'không phải người'], ['human', '+human', 'là người']] },
          { q: Q('My unmarried sister is married to a bachelor.', 'Chị gái chưa chồng của tôi lấy một anh chàng độc thân.'), a: 'both *my unmarried sister* and *a bachelor* are [+single]', w: 'Chị *unmarried*, anh kia *bachelor*: cả hai đều đang độc thân. Đã là vợ chồng thì không ai còn độc thân nữa, nên câu tự mâu thuẫn.', clash: [['my unmarried sister, a bachelor', '+single', 'độc thân'], ['is married', '−single', 'đã kết hôn']] },
          { q: Q('The bigger key and John opened the door.', 'Chiếc chìa khoá lớn hơn và John đã mở cửa.'), a: 'an instrument cannot be conjoined with an agent', w: '*The bigger key* là **công cụ** (*instrument*), *John* là **người làm** (*agent*). Hai vai khác nhau, không nối bằng *and* được.', clash: [['the bigger key', 'instrument', 'công cụ'], ['John', 'agent', 'người làm']] },
          { q: Q('James sliced the ideas.', 'James thái lát các ý tưởng.'), a: '*the ideas* are [+abstract notion]', w: 'Chỉ vật cụ thể, dài, tròn và đủ mềm như xúc xích, cà chua mới thái lát được.', clash: [['sliced', '+concrete object', 'cần một vật cụ thể'], ['the ideas', '+abstract', 'trừu tượng']] },
          { q: Q('Jack’s courage chewed the bones.', 'Lòng can đảm của Jack nhai mấy khúc xương.'), a: '*Jack’s courage* is [+abstract notion]', w: 'Lòng can đảm là khái niệm trừu tượng, không nhai được thứ gì. Phải có răng, tức là phải là sinh vật.', clash: [['Jack’s courage', '+abstract', 'trừu tượng'], ['chewed', '+animate subject', 'cần chủ thể là sinh vật']] },
          { q: Q('I hear the cloud.', 'Tôi nghe thấy đám mây.'), a: '*the cloud* is [−audible]', w: 'Theo Palmer (1981: 170), *hear* đòi hỏi tân ngữ của nó phải **nghe được**; đám mây thì không phát ra tiếng.', clash: [['hear', '+audible object', 'cần thứ nghe được'], ['the cloud', '−audible', 'không nghe được']] },
          { q: Q('The tiger remained alive for an hour after the hunter killed it.', 'Con hổ còn sống thêm một tiếng sau khi người thợ săn giết chết nó.'), a: 'no living organism can remain alive after being killed', w: 'Con hổ chết đúng vào lúc người thợ săn giết nó. Cùng kiểu với câu *John killed Bill* ở mục 2.15.2.', clash: [['remained alive', '+living', 'còn sống'], ['killed', '+dead', 'đã chết']] },
        ],
      }),
      ex({
        id: 'e26', no: 26, pg: '90', key: 'trang 205', type: 'open',
        en: 'How can each of the given sentences be changed to avoid anomaly?', vi: 'Sửa mỗi câu ở bài 25 thế nào để hết bất thường?',
        note: 'Có nhiều cách sửa. Chỉ cần thay **một** trong hai phần chọi nhau. Dưới đây là cách của sách.',
        items: [
          { q: Q('Christopher is killing phonemes.', 'Christopher đang giết các âm vị.'), a: 'Christopher is killing **himself**.', w: 'Christopher đang tự huỷ hoại mình. Đổi tân ngữ thành một sinh vật sống. Cách khác: *Christopher is killing **mosquitoes***.' },
          { q: Q('My brother is a spinster.', 'Anh trai tôi là một bà cô chưa chồng.'), a: 'My brother is **a bachelor**.', w: '‘Anh trai tôi còn độc thân.’ Thay *spinster* [+female] bằng *bachelor* [+male] thì nét giới tính khớp với *brother*.' },
          { q: Q('The boy swallowed the chocolate and then chewed it.', 'Cậu bé nuốt miếng sô-cô-la rồi nhai nó.'), a: 'The boy **chewed** the chocolate and then **swallowed** it.', w: 'Cậu bé nhai miếng sô-cô-la rồi nuốt. Trả hai động từ về đúng thứ tự.' },
          { q: Q('Babies can lift one ton.', 'Trẻ sơ sinh nâng được một tấn.'), a: '**This crane** can lift one ton.', w: 'Chiếc cần cẩu này nâng được một tấn. Đổi chủ ngữ thành thứ đủ sức.' },
          { q: Q('Puppies are human.', 'Chó con là người.'), a: 'Puppies are **not** human.', w: '‘Chó con không phải là người.’ Chó con là [−human], nên chỉ cần thêm *not* là câu hết chỏi và thành câu đúng.' },
          { q: Q('My unmarried sister is married to a bachelor.', 'Chị gái chưa chồng của tôi lấy một anh chàng độc thân.'), a: 'My unmarried sister **will be** married to a bachelor.', w: 'Chị gái chưa chồng của tôi sắp lấy một anh chàng độc thân. Đổi sang tương lai thì hiện tại chị vẫn độc thân.' },
          { q: Q('The bigger key and John opened the door.', 'Chiếc chìa khoá lớn hơn và John đã mở cửa.'), a: '**John** opened the door **with the bigger key**.', w: 'John mở cửa bằng chiếc chìa khoá lớn hơn. Người làm đứng ở vị trí chủ ngữ, công cụ đi sau *with*.' },
          { q: Q('James sliced the ideas.', 'James thái lát các ý tưởng.'), a: 'James sliced **the tomatoes**. / James **could finally come up with** the ideas.', w: 'James thái cà chua. / Cuối cùng James cũng nghĩ ra các ý tưởng. Đổi tân ngữ, hoặc đổi động từ. Sách còn đề nghị động từ *raised* ‘nêu ra’.' },
          { q: Q('Jack’s courage chewed the bones.', 'Lòng can đảm của Jack nhai mấy khúc xương.'), a: '**Jack** chewed the bones.', w: '‘Jack nhai mấy khúc xương.’ *Chew* ‘nhai’ cần chủ ngữ là một sinh vật có miệng. Lòng can đảm thì không có, Jack thì có.' },
          { q: Q('I hear the cloud.', 'Tôi nghe thấy đám mây.'), a: 'I hear **the piece of news** already. / I **see** the cloud.', w: 'Tôi nghe tin ấy rồi. / Tôi nhìn thấy đám mây. Câu đầu nói tự nhiên hơn là *I have already heard the news*.' },
          { q: Q('The tiger remained alive for an hour after the hunter killed it.', 'Con hổ còn sống thêm một tiếng sau khi người thợ săn giết chết nó.'), a: 'The tiger remained alive for an hour after the hunter **injured** it.', w: 'Con hổ còn sống thêm một tiếng sau khi bị người thợ săn làm bị thương. Bị thương thì còn sống được.' },
        ],
      }),
      sum(
        ['An anomalous sentence is grammatical but its semantic features clash.', 'Câu bất thường vẫn đúng ngữ pháp, nhưng các nét nghĩa chọi nhau.'],
        ['To explain it, name the two clashing features. To repair it, change one of them.', 'Muốn giải thích, hãy gọi tên hai nét chọi nhau. Muốn sửa, hãy đổi một trong hai.'],
        ['Anomalous sentences are a type of contradictory sentence.', 'Câu bất thường là một loại câu tự mâu thuẫn.'],
      ),
    ],
  });
})();
