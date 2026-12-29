/* Section 4: Utterance meaning (1). Mục 4.1 Presupposition (tr. 109–128), bài tập 34–35 */
(function () {
  const { p, lead, h, h3, cards, tip, more, fix, tb, q, w, sum, ex, ul, prs, dia } = LX.B;
  const page = (o) => LX.page('sem', { unit: 'u4', crumb: 'Section 4. Nghĩa của phát ngôn', ...o });
  const Q = LX.qs, extra = 'câu hỏi thêm, ngoài sách';
  const yy = '<b class="yy">✓</b>', nn = '<b class="nn">✗</b>';
  /* hàng “phát ngôn >> tiền giả định” */
  const P = (n, en, vi, pen, pvi, why) => [en, vi, '>>', pen, pvi, why || '', n];

  /* =============== 4.1 (a) =============== */
  page({
    id: 'u4-1', nav: '4.1 (a) Tiền giả định là gì?', short: '4.1.1–4.1.2', en: 'Presupposition', vi: 'Tiền giả định: điều mặc nhiên coi là đúng', pg: '109–112',
    blocks: [
      lead('What nobody says, because everybody takes it for granted.', 'Điều không ai nói ra, vì ai cũng mặc nhiên coi là đúng.'),
      q('Utterance meaning is what a speaker means when he makes an utterance in a particular situation.', 'Hurford & Heasley, 1984: 269', 'Nghĩa của phát ngôn là điều người nói muốn biểu đạt khi nói ra một phát ngôn trong một tình huống cụ thể.'),
      p('Section 4 asks five questions about the person who is speaking.', 'Section 4 đặt ra năm câu hỏi về người đang nói.'),
      cards([
        { href: 'sem-u4-1', ic: 'anchor', en: '4.1 Presupposition', vi: 'Tiền giả định', body: ['What does the speaker take for granted?', 'Người nói mặc nhiên coi điều gì là đúng?'] },
        { href: 'sem-u4-5', ic: 'ear', en: '4.2–4.3 Implicature', vi: 'Hàm ngôn', body: ['What does the speaker hint at without saying it?', 'Người nói ngụ ý điều gì mà không nói thẳng?'] },
        { href: 'sem-u4-8', ic: 'megaphone', en: '4.4–4.5 Speech acts', vi: 'Hành động ngôn từ', body: ['What is the speaker doing by saying it?', 'Người nói đang làm việc gì bằng lời?'] },
        { href: 'sem-u4-12', ic: 'handshake', en: '4.6 Politeness', vi: 'Lịch sự', body: ['How does the speaker avoid hurting anyone?', 'Người nói giữ ý bằng cách nào?'] },
        { href: 'sem-u4-13', ic: 'hand', en: '4.7 Deixis', vi: 'Trực chỉ', body: ['Whom, where and when is the speaker pointing at?', 'Người nói đang trỏ vào ai, chỗ nào, lúc nào?'] },
      ], { min: 230 }),

      h('4.1.1', 'Definition', 'Định nghĩa', '109–110'),
      p('**Presupposition** {/ˌpriːsʌpəˈzɪʃn/} is “what a speaker or writer **assumes** that the receiver of the message **already knows**” (Richards et al., 1987: 228).',
        '**Tiền giả định** (*presupposition*, đọc là {/ˌpriːsʌpəˈzɪʃn/}) là điều mà người nói hay người viết **cho rằng** người nhận tin **đã biết rồi**.'),
      prs([
        ['‘John doesn’t write poems **anymore**.’', '‘John không còn làm thơ nữa.’', '>>', 'John once wrote poetry.', 'John từng làm thơ.'],
        ['‘Would you like **another** beer?’', '‘Cậu uống thêm một ly bia nữa nhé?’', '>>', 'You have already had at least one beer.', 'Cậu đã uống ít nhất một ly bia rồi.'],
      ], { pg: '109', cap: 'Dấu >> đọc là “tiền giả định rằng”' }),
      more('Dấu **>>** là cách ghi quen dùng trong sách ngữ dụng học của Yule: *p >> q* đọc là “p tiền giả định q”. Sách của cô Tô Minh Thanh viết đủ lời: *The utterance presupposes that …*', { title: 'Về dấu >>', src: '<a href="https://is.muni.cz/el/ped/jaro2023/AJc307/um/Lecture_4.pdf?lang=en">bài giảng của Đại học Masaryk về Yule</a>' }),
      p('A presupposition is **inferred**, not stated. The same piece of information can be **asserted directly** in one utterance and merely **presupposed** in another (Peccei, 1999: 19).',
        'Tiền giả định là điều **suy ra được**, không phải điều nói ra. Cùng một thông tin, có khi được **nói thẳng**, có khi chỉ **ngầm coi là đúng** (Peccei, 1999: 19).'),
      tb({ pg: '109–110', head: ['Thông tin', 'Nói thẳng ra', 'Ngầm coi là đúng'], rows: [
        ['*Faye has looked for the keys.*<br>Faye đã tìm chùm chìa khoá.', '*‘Faye has looked for the keys.’*<br>‘Faye đã tìm chùm chìa khoá.’', '*‘**Where** has Faye looked for the keys?’*<br>‘Faye đã tìm chìa khoá ở những đâu?’'],
        ['*Annie has a sofa.*<br>Annie có một chiếc sofa.', '*‘Annie has a sofa.’*<br>‘Annie có một chiếc sofa.’', '*‘Don’t sit on **Annie’s sofa**.’*<br>‘Đừng ngồi lên sofa của Annie.’'],
      ] }),
      p('Speakers make such implicit assumptions about the real world all the time, and the sense of an utterance may depend on them. Listen to A and B.', 'Khi nói, người ta luôn ngầm giả định những điều như thế về thế giới thật, và có khi phải biết chúng mới hiểu được lời nói. Hãy nghe A và B.'),
      dia([['A', '‘What about inviting Simon tonight?’', '‘Tối nay mời Simon nhé?’'], ['B', '‘What a good idea; then he can give Monica a lift.’', '‘Ý hay đấy; thế thì anh ấy chở Monica đi được luôn.’', 1]],
        { pg: '110', note: '**Cả A lẫn B đều biết:** (1) Simon và Monica là ai; (2) Simon có xe, nhiều khả năng là ô tô; (3) Monica lúc này không có xe. Không ai nói ra ba điều đó.' }),
      p('Presuppositions can therefore carry information **indirectly**. If someone says *My brother is rich*, we learn that the person has a brother, though nobody has told us so. Often, after a conversation is over, we realise that some fact was never actually mentioned. That fact is often a presupposition.',
        'Vì thế tiền giả định có thể truyền tin một cách **gián tiếp**. Ai đó nói *My brother is rich* ‘Anh tôi giàu lắm’ thì ta biết người ấy có anh trai, dù chẳng ai bảo ta vậy. Nhiều khi nói chuyện xong rồi ta mới nhận ra có một điều chưa hề được nhắc tới. Điều đó thường là một tiền giả định.'),
      ul(
        ['Authors in the field find it hard to agree on one definition, partly because the boundary between pragmatics and semantics is fuzzy (Peccei, 1999: 19).', 'Các tác giả khó thống nhất được một định nghĩa, một phần vì ranh giới giữa ngữ dụng học và ngữ nghĩa học không rõ (Peccei, 1999: 19). (Chú thích 43)'],
        ['Some linguists call the same phenomenon *implication*. *Presupposition* is the more widely accepted term (Fromkin et al., 1990: 193).', 'Có người gọi hiện tượng này là *implication*. *Presupposition* là thuật ngữ phổ biến hơn (Fromkin và cộng sự, 1990: 193). (Chú thích 44)'],
      ),

      h('4.1.2', 'Three characteristics', 'Ba đặc điểm', '111–112'),
      p('How do you know that something is presupposed? Change the form of the utterance and see whether the assumption is still standing.', 'Làm sao biết một điều có phải là tiền giả định? Hãy đổi dạng phát ngôn rồi xem điều ấy có còn đứng vững không.'),
      w('forms', {
        title: 'Thử lửa một tiền giả định', sub: 'Chọn một câu, rồi đổi dạng của nó. Điều được **kéo theo** thì đổ ngay khi gặp phủ định; **tiền giả định** thì không.',
        items: [
          { n: 'John stopped smoking', inf: [['John once smoked cigarettes.', 'John từng hút thuốc.', 'tiền giả định'], ['John doesn’t smoke now.', 'Bây giờ John không hút thuốc.', 'kéo theo']], f: [
            ['Khẳng định', '‘John stopped smoking.’', '‘John đã bỏ thuốc.’', [1, 1]],
            ['Phủ định', '‘John did**n’t** stop smoking.’', '‘John chưa bỏ thuốc.’', [1, 0], 'Chưa bỏ, tức là trước đây có hút, và giờ vẫn hút.'],
            ['Câu hỏi *yes/no*', '‘**Did** John stop smoking?’', '‘John bỏ thuốc chưa?’', [1, '?'], 'Phải biết John từng hút thì mới hỏi như thế.'],
            ['Câu hỏi *why*', '‘**Why** did John stop smoking?’', '‘Vì sao John bỏ thuốc?’', [1, 1], 'Hỏi vì sao bỏ là đã coi chuyện John bỏ thuốc là có thật.'],
          ] },
          { n: 'The dog’s tail was cut', inf: [['The dog had a tail.', 'Con chó có đuôi.', 'tiền giả định'], ['The tail is shorter now.', 'Cái đuôi giờ ngắn hơn trước.', 'kéo theo']], f: [
            ['Khẳng định', '‘The dog’s tail was cut.’', '‘Đuôi con chó bị cắt rồi.’', [1, 1]],
            ['Phủ định', '‘The dog’s tail was**n’t** cut.’', '‘Đuôi con chó không bị cắt.’', [1, 0]],
          ] },
          { n: 'I like his car', inf: [['He owns a car.', 'Anh ấy có xe.', 'tiền giả định'], ['His car pleases me.', 'Chiếc xe ấy làm tôi thích.', 'kéo theo']], f: [
            ['Khẳng định', '‘I like his car.’', '‘Tôi thích xe của anh ấy.’', [1, 1]],
            ['Phủ định', '‘I do**n’t** like his car.’', '‘Tôi không thích xe của anh ấy.’', [1, 0]],
          ] },
          { n: 'over-cooked meat', inf: [['The meat was over-cooked.', 'Món thịt bị nấu quá lửa.', 'tiền giả định']], f: [
            ['Phủ định', '‘She didn’t feel regret at the over-cooked meat.’', '‘Cô ấy không thấy tiếc món thịt nấu quá lửa.’', [1]],
            ['Nói thêm', '‘She didn’t feel regret at the over-cooked meat **because it was in fact well-done**.’', '‘Cô ấy không thấy tiếc món thịt nấu quá lửa, vì thật ra nó chín vừa tới.’', [0], 'Phần nói thêm xoá luôn tiền giả định: món thịt đâu có bị quá lửa.'],
          ] },
        ],
      }),
      prs([
        P('1', '(a) ‘John stopped smoking.’<br>(b) ‘John did**n’t** stop smoking.’', 'John đã bỏ thuốc. / John chưa bỏ thuốc.', 'John once smoked cigarettes.', 'John từng hút thuốc.'),
        P('2', '(a) ‘The dog’s tail was cut.’<br>(b) ‘The dog’s tail was**n’t** cut.’', 'Đuôi con chó bị cắt. / Đuôi con chó không bị cắt.', 'The dog had a tail.', 'Con chó có đuôi.'),
        P('3', '(a) ‘I like his car.’<br>(b) ‘I do**n’t** like his car.’', 'Tôi thích xe của anh ấy. / Tôi không thích xe của anh ấy.', 'He owns a car.', 'Anh ấy có xe.'),
      ], { cap: '4.1.2.1 Phủ định: tiền giả định **vẫn còn**', pg: '111' }),
      prs([
        P('4', '(a) ‘John stopped smoking.’<br>(b) ‘**Did** John stop smoking?’<br>(c) ‘**Why** did John stop smoking?’', 'John đã bỏ thuốc. / John bỏ thuốc chưa? / Vì sao John bỏ thuốc?', 'John once smoked cigarettes.', 'John từng hút thuốc.'),
      ], { cap: '4.1.2.2 Nghi vấn: tiền giả định **vẫn còn**', pg: '111' }),
      prs([
        P('5a', '‘She didn’t feel regret at the over-cooked meat.’', 'Cô ấy không thấy tiếc món thịt nấu quá lửa.', 'The meat was over-cooked.', 'Món thịt bị nấu quá lửa.'),
        P('5b', '‘She didn’t feel regret at the over-cooked meat **because it was in fact well-done**.’', 'Cô ấy không thấy tiếc món thịt nấu quá lửa, vì thật ra nó chín vừa tới.', 'The meat was well-done.', 'Món thịt chín vừa tới.'),
      ], { cap: '4.1.2.3 Nói thêm: tiền giả định **có thể bị xoá**', pg: '111–112' }),
      fix('Trang 111, câu (1)a thiếu dấu nháy đóng: ‘John stopped smoking**.’**', '111'),
      sum(
        ['Presupposition: what the speaker assumes to be true before speaking.', 'Tiền giả định: điều người nói coi là đúng từ trước khi nói.'],
        ['It survives negation and questions.', 'Phủ định hay hỏi lại, nó vẫn còn.'],
        ['Adding a few more words may cancel it.', 'Nói thêm vài lời thì có thể xoá được nó.'],
      ),
    ],
  });

  /* =============== 4.1 (b) =============== */
  page({
    id: 'u4-2', nav: '4.1 (b) Tồn tại, hàm thực, hàm hư', short: '4.1.3.1–4.1.3.3', en: 'Types of presupposition: existential, factive, non-factive', vi: 'Các loại tiền giả định: tồn tại, hàm thực, hàm hư', pg: '112–116',
    blocks: [
      lead('One little word gives you away.', 'Chỉ một từ nhỏ cũng đủ để lộ điều ta đang coi là đúng.'),
      p('Every presupposition is **triggered** by something in the utterance: a noun phrase, a verb, a structure. The book sorts sixty examples into **six types**, according to that trigger. Three types are on this page. In each list, press the button to cover the right-hand column and guess first.',
        'Tiền giả định nào cũng do một thứ trong phát ngôn **gợi ra**: một cụm danh từ, một động từ, một cấu trúc. Sách xếp sáu mươi ví dụ thành **sáu loại**, tuỳ theo thứ gợi ra nó. Trang này có ba loại. Ở mỗi danh sách, hãy bấm nút để che cột phải và tự đoán trước.', '112'),

      h('4.1.3.1', 'The existential presupposition', 'Tiền giả định tồn tại', '112–114'),
      p('Mention a thing as if everyone knew it, and you presuppose that it **exists**. Two kinds of noun phrase do this: **possessive** ones (*my watch*) and **definite** ones (*the king*).',
        'Nhắc tới một vật như thể ai cũng biết nó, tức là ta coi vật ấy **có thật**. Hai loại cụm danh từ làm được việc này: cụm **sở hữu** (*my watch*) và cụm **xác định** (*the king*).'),
      tb({ cap: 'Ba cách chuyển cụm danh từ thành một câu trọn vẹn', pg: '112–114', head: ['Trong phát ngôn có…', 'Chuyển thành…', 'Làm thử'], rows: [
        ['Cụm danh từ **sở hữu**: *my, your, their, John’s, the book’s…* + danh từ', 'X + *had / has / will have* + cụm danh từ **bất định**', '***my** watch* → *I **had a** watch.*'],
        ['Cụm danh từ **xác định**: *the, this, that, these, those* + danh từ', '*There is / was / are / were (not)* + cụm danh từ **bất định** (+ nơi chốn), hoặc dùng động từ *exist*', '***the** king of Sweden* → ***There is a** king in Sweden.*'],
        ['Cụm danh từ xác định có **mệnh đề quan hệ**', 'Biến cả cụm thành một câu', '***the** book you gave me* → *You gave me **a** book.*'],
      ] }),
      ul(['*A/an* makes a singular noun phrase indefinite. If the head noun is uncountable or plural, use *some* or *a number of* instead.', '*A/an* làm cho cụm danh từ số ít thành bất định. Nếu danh từ chính không đếm được hoặc ở số nhiều thì dùng *some* hoặc *a number of*. (Chú thích 46)']),
      prs([
        P(1, '‘They haven’t spoken to each other since **their last week’s quarrel**.’', 'Họ không nói với nhau câu nào từ trận cãi nhau tuần trước.', 'They had a quarrel last week.', 'Tuần trước họ có cãi nhau.'),
        P(2, '‘I lost **my watch** yesterday at Bến Thành market.’', 'Hôm qua tôi làm mất đồng hồ ở chợ Bến Thành.', 'I had a watch.', 'Tôi có một cái đồng hồ.'),
        P(3, '‘That **her turtle** ran away made Emily very sad.’', 'Con rùa bỏ đi mất làm Emily rất buồn.', 'Emily had a (pet) turtle.', 'Emily có (nuôi) một con rùa.'),
        P(4, '‘**John’s sister** has been in hospital for a week.’', 'Chị của John nằm viện một tuần rồi.', 'John has a sister.', 'John có một người chị.'),
        P(5, '‘Could you come to **our party** this weekend?’', 'Cuối tuần này bạn tới dự tiệc của chúng tôi được không?', 'We are going to have a party this weekend.', 'Cuối tuần này chúng tôi sẽ mở tiệc.', 'Dùng *be going to* vì việc này ở tương lai gần và đã sắp xếp trước: [+future], [+near], [+arrangement]. (Chú thích 47)'),
        P(6, '‘This is **my youngest sister**.’', 'Đây là em gái út của tôi.', 'I have a number of younger sisters.', 'Tôi có vài đứa em gái.', 'So sánh nhất *youngest* cho biết có từ hai em gái trở lên.'),
        P(7, '‘I try to hand in **this assignment** on time.’', 'Tôi cố nộp bài này đúng hạn.', 'I have an assignment.', 'Tôi có một bài phải nộp.', '*This assignment* ở đây tức là *my assignment*, *an assignment of mine*.'),
        P(8, '‘**Her mother’s death** was a great blow to Mary.’<br>‘Mary can’t get over **her mother’s death**.’', 'Cái chết của mẹ là cú sốc lớn với Mary. / Mary không nguôi được nỗi đau mất mẹ.', 'Mary’s mother died. / Mary’s mother is dead.', 'Mẹ của Mary đã mất.', 'Danh từ *death* chuyển thành động từ *die* hoặc tính từ *dead*.'),
        P(9, '‘**The American girl next door** is having a party.’', 'Cô gái Mỹ nhà bên đang mở tiệc.', 'There is an American girl next door. / There is a girl from the USA living next door.', 'Có một cô gái Mỹ sống ở nhà bên.'),
        P(10, '‘Children like **all the pictures in this book** very much.’', 'Trẻ con rất thích các bức tranh trong cuốn sách này.', 'There are (There exist) a number of pictures in this book. / A number of pictures can be found in this book.', 'Trong cuốn sách này có một số bức tranh.'),
        P(11, '‘**The king of Sweden** has just left for France.’', 'Vua Thuỵ Điển vừa lên đường sang Pháp.', 'There is (There exists) a king in Sweden. / The king of Sweden exists.', 'Thuỵ Điển có vua.'),
        P(12, '‘They searched everywhere for **the missing child**.’', 'Họ tìm đứa trẻ mất tích khắp nơi.', 'There was a child who was missing. / A child was missing.', 'Có một đứa trẻ bị mất tích.'),
        P(13, '‘**The book you gave me** is worth reading.’', 'Cuốn sách bạn tặng tôi rất đáng đọc.', 'You gave me a book.', 'Bạn đã tặng tôi một cuốn sách.', '*the book you gave me* = *the book which/that you gave me*.'),
      ], { hide: 1, cap: 'Mười ba ví dụ. Chữ đậm là chỗ gợi ra tiền giả định', pg: '112–114' }),
      fix('Ở câu 11, sách ghi *the king of Sweden* là “countable noun: **plural**”; đúng ra là *singular* (số ít). Câu 13 thiếu dấu nháy đóng.', '114'),
      more('Vậy nếu nhắc tới một thứ **không** tồn tại thì sao? *The king of France is bald* ‘Vua nước Pháp hói đầu’ là ví dụ được bàn nhiều nhất trong triết học ngôn ngữ, vì nước Pháp ngày nay không có vua. Russell cho rằng câu ấy **sai**. Strawson thì cho rằng nó không đúng cũng không sai: tiền giả định đã hỏng, nên chuyện đúng hay sai không đặt ra được nữa.', { title: 'Vua nước Pháp hói đầu', en: 'The king of France is bald', src: '<a href="https://home.sandiego.edu/~baber/analytic/strawson.html">Russell và Strawson (Đại học San Diego)</a>' }),

      h('4.1.3.2', 'The factive presupposition', 'Tiền giả định hàm thực', '115'),
      p('Some words can only be followed by a **fact**: *realize*, *be aware*, *be odd*, *be glad*, *regret*. Whatever comes after them is presupposed to be **true**, whether the main clause is positive or negative.',
        'Có những từ mà theo sau phải là một **sự thật**: *realize* ‘nhận ra’, *be aware* ‘biết’, *be odd* ‘kỳ lạ’, *be glad* ‘mừng’, *regret* ‘tiếc’. Điều đi sau chúng được coi là **đúng**, dù mệnh đề chính khẳng định hay phủ định.'),
      prs([
        P(14, '‘Nobody **realized that** Kelly was ill.’', 'Không ai nhận ra Kelly bị ốm.', 'Kelly was ill.', 'Kelly bị ốm.'),
        P(15, '‘Ed **realized**/**didn’t realize that** he was in debt.’', 'Ed nhận ra/không nhận ra mình đang mắc nợ.', 'Ed was in debt.', 'Ed mắc nợ.'),
        P(16, '‘I **was aware**/**wasn’t aware that** she was married.’', 'Tôi biết/không biết là cô ấy có chồng.', 'She was married.', 'Cô ấy có chồng.'),
        P(17, '‘It **is odd**/**isn’t odd that** he left early.’', 'Anh ấy về sớm thì thật lạ/chẳng có gì lạ.', 'He left early.', 'Anh ấy về sớm.'),
        P(18, '‘I **am glad that** it’s over.’', 'Tôi mừng là mọi chuyện đã qua.', 'It’s over.', 'Mọi chuyện đã qua.'),
        P(19, '‘We **regret**/**regretted telling** him the truth.’', 'Chúng tôi hối tiếc vì đã nói thật với anh ta.', 'We told him the truth.', 'Chúng tôi đã nói thật với anh ta.'),
        P(20, '‘He **regretted**/**didn’t regret not booking** the ticket in advance.’', 'Anh ấy tiếc/không tiếc vì đã không đặt vé trước.', 'He did not book the ticket in advance.', 'Anh ấy đã không đặt vé trước.', 'Người nói còn cho rằng người nghe **đã biết đó là vé gì**, vì dùng ***the** ticket*.'),
      ], { hide: 1, pg: '115' }),

      h('4.1.3.3', 'The non-factive presupposition', 'Tiền giả định hàm hư', '115–116'),
      p('Other words work the opposite way. After *imagine*, *dream* and *pretend*, what follows is presupposed to be **not true**.', 'Có những từ thì ngược lại. Sau *imagine* ‘tưởng tượng’, *dream* ‘mơ’ và *pretend* ‘giả vờ’, điều đi sau được coi là **không có thật**.'),
      prs([
        P(21, '‘I **imagined that** Kelly was ill.’', 'Tôi cứ tưởng Kelly bị ốm.', 'Kelly was **not** ill.', 'Kelly không ốm.'),
        P(22, '‘I **dreamed that** I was rich.’', 'Tôi mơ thấy mình giàu có.', 'I was **not** rich.', 'Tôi không giàu.'),
        P(23, '‘We **imagined that** we were in Hawaii.’', 'Chúng tôi tưởng tượng mình đang ở Hawaii.', 'We were **not** in Hawaii.', 'Chúng tôi không ở Hawaii.'),
        P(24, '‘He **pretends** to be ill.’', 'Nó giả vờ ốm.', 'He is **not** ill.', 'Nó không ốm.'),
        P(25, '‘She **pretended that** he had understood what she meant.’', 'Cô ấy làm như thể anh ta đã hiểu ý mình.', 'He did **not** understand what she meant.', 'Anh ta không hiểu ý cô ấy.'),
      ], { hide: 1, pg: '115–116' }),
      w('forms', {
        title: 'Đổi động từ, đổi sự thật', sub: 'Câu 14 và câu 21 của sách có chung một vế: *Kelly was ill*. Thay động từ đứng trước nó xem Kelly có ốm thật không.', res: ['không có thật', 'có thật', 'chưa biết'],
        items: [{ n: 'Kelly was ill', inf: [['Kelly was ill.', 'Kelly bị ốm.', '']], f: [
          ['*realized*', '‘I **realized** that Kelly was ill.’', '‘Tôi nhận ra là Kelly bị ốm.’', [1], 'Hàm thực: chỉ có thể nhận ra điều có thật.'],
          ['*didn’t realize*', '‘I **didn’t realize** that Kelly was ill.’', '‘Tôi đâu nhận ra là Kelly bị ốm.’', [1], 'Hàm thực: phủ định rồi mà vẫn có thật.'],
          ['*was aware*', '‘I **was aware** that Kelly was ill.’', '‘Tôi biết là Kelly bị ốm.’', [1], 'Hàm thực.'],
          ['*imagined*', '‘I **imagined** that Kelly was ill.’', '‘Tôi cứ tưởng Kelly bị ốm.’', [0], 'Hàm hư: chỉ là tưởng tượng.'],
          ['*dreamed*', '‘I **dreamed** that Kelly was ill.’', '‘Tôi mơ thấy Kelly bị ốm.’', [0], 'Hàm hư: chỉ là giấc mơ.'],
          ['*pretended*', '‘I **pretended** that Kelly was ill.’', '‘Tôi giả bộ như Kelly bị ốm.’', [0], 'Hàm hư: chỉ là giả vờ.'],
          ['*heard* (ngoài sách)', '‘I **heard** that Kelly was ill.’', '‘Tôi nghe nói Kelly bị ốm.’', ['?'], 'Động từ này không cho biết gì chắc chắn: nghe nói vậy thôi, có thể đúng, có thể sai.'],
        ] }],
      }),
      tip('**Hàm thực** (*factive*): *nhận ra, biết, tiếc, mừng* + điều **có thật**. **Hàm hư** (*non-factive*): *tưởng, mơ, giả vờ* + điều **không có thật**.', 'Dễ nhớ'),
      fix('Trong bài, sách dùng *factive* và *non-factive*; ở bảng thuật ngữ cuối sách lại ghi *factual* và *non-factual*. Đó là hai cách gọi cùng một khái niệm.', '115, 238–248'),
      sum(
        ['Existential: *my watch*, *the king*. The thing exists.', 'Tồn tại: *my watch*, *the king*. Vật ấy có thật.'],
        ['Factive: *realize*, *regret*. What follows is true.', 'Hàm thực: *realize*, *regret*. Điều đi sau là thật.'],
        ['Non-factive: *dream*, *pretend*. What follows is not true.', 'Hàm hư: *dream*, *pretend*. Điều đi sau không có thật.'],
      ),
    ],
  });

  /* =============== 4.1 (c) =============== */
  const T6 = ['tồn tại', 'hàm thực', 'hàm hư', 'từ vựng', 'cấu trúc', 'phản hàm thực'];
  page({
    id: 'u4-3', nav: '4.1 (c) Từ vựng, cấu trúc, phản hàm thực', short: '4.1.3.4–4.1.3.6', en: 'Types of presupposition: lexical, structural, counter-factual', vi: 'Các loại tiền giả định: từ vựng, cấu trúc, phản hàm thực', pg: '116–121',
    blocks: [
      lead('‘When did you stop beating your wife?’ There is no safe answer.', '‘Anh thôi đánh vợ từ bao giờ?’ Trả lời thế nào cũng mắc.'),
      p('Three more types. Watch what sets each one off: a **word**, a **question structure**, or an **unreal condition**.', 'Còn ba loại nữa. Hãy để ý thứ gợi ra mỗi loại: một **từ**, một **cấu trúc hỏi**, hay một **điều kiện không có thật**.'),

      h('4.1.3.4', 'The lexical presupposition', 'Tiền giả định từ vựng', '116–118'),
      p('Here a single word carries the assumption: *again*, *anymore*, *more*, *change*, *just*, *manage*, *stop*, *start*. *He stopped smoking* asserts one thing, that he does not smoke now, and presupposes another, that he used to.',
        'Ở đây chỉ một từ đã mang theo điều giả định: *again* ‘lại’, *anymore* ‘nữa’, *more* ‘thêm’, *change* ‘đổi’, *just* ‘vừa mới’, *manage* ‘xoay xở được’, *stop* ‘thôi’, *start* ‘bắt đầu’. *He stopped smoking* nói thẳng một điều, giờ anh ấy không hút, và tiền giả định một điều khác: trước đây anh ấy có hút.'),
      prs([
        P(26, '‘You’re late **again**.’', 'Em lại đi trễ rồi.', 'You were late before.', 'Trước đây em từng đi trễ.'),
        P(27, '‘The Brazilian team beat the French team **again**.’', 'Đội Brazil lại thắng đội Pháp.', 'The Brazilian team had beaten the French team before.', 'Trước đó Brazil từng thắng Pháp.'),
        P(28, '‘I’m not going to let him come under my roof **anymore**.’', 'Tôi sẽ không cho hắn bước chân vào nhà tôi nữa.', 'He often comes to my house.', 'Hắn vẫn hay tới nhà tôi.', '*Under my roof* ‘dưới mái nhà tôi’ là cải dung: lấy mái nhà chỉ cả căn nhà ([mục 2.8](#sem-u2-6)).'),
        P(29, '‘I’m going to **change** jobs.’', 'Tôi sắp đổi việc.', 'I have a job already.', 'Tôi đang có việc làm.'),
        P(30, '‘My sister’s going to **change** jobs.’', 'Chị tôi sắp đổi việc.', 'I have a sister and she has a job already.', 'Tôi có chị, và chị đang có việc làm.', 'Hai chỗ gợi: *my sister* (tồn tại) và *change* (từ vựng).'),
        P(31, '‘I’ve **just got** a driving license.’', 'Tôi vừa mới có bằng lái.', 'I did not have a driving license before.', 'Trước đó tôi chưa có bằng lái.'),
        P(32, '‘Jim wants **more** popcorn.’', 'Jim muốn ăn thêm bắp rang.', 'Jim has eaten some popcorn.', 'Jim đã ăn một ít bắp rang.'),
        P(33, '‘She **managed**/**didn’t manage** to pay her debt.’', 'Cô ấy xoay xở trả được/không trả được nợ.', 'She owed a debt and she tried to pay it.', 'Cô ấy có nợ, và đã cố trả.', '*Her debt*: tồn tại. *Manage*: từ vựng, đã cố gắng thì mới nói là được hay không.'),
        P(34, '‘Can you **stop** making that noise?’', 'Bạn thôi làm ồn được không?', 'There is some noise and you are making it.', 'Đang ồn, và chính bạn làm ồn.'),
        P(35, '‘He **stopped** smoking.’', 'Anh ấy đã bỏ thuốc.', 'He used to smoke. / He once smoked.', 'Anh ấy từng hút thuốc.'),
        P(36, '‘After a while they **stopped** arguing.’', 'Một lúc sau họ thôi cãi nhau.', 'They had been arguing.', 'Trước đó họ cãi nhau.'),
        P(37, '‘The police ordered the teenagers to **stop** drinking.’', 'Cảnh sát ra lệnh cho mấy thiếu niên ngừng uống rượu.', 'The teenagers had been drinking.', 'Mấy thiếu niên đó đang uống rượu.', 'Người nói còn cho rằng người nghe **đã biết mấy thiếu niên đó là ai**.'),
        P(38, '‘They **started** complaining.’', 'Họ bắt đầu phàn nàn.', 'They had never complained before.', 'Trước đó họ chưa hề phàn nàn.', 'Ghi chú thêm: nói cho chặt thì *start* chỉ cho biết **ngay trước đó** họ không phàn nàn.'),
      ], { hide: 1, cap: 'Mười ba ví dụ. Chữ đậm là từ gợi ra tiền giả định', pg: '116–118' }),
      fix('Câu 29 và 30 sách in *change **job***. Thành ngữ này dùng số nhiều: *change **jobs***, vì đổi từ việc này sang việc khác là có hai việc.', '116'),

      h('4.1.3.5', 'The structural presupposition', 'Tiền giả định cấu trúc', '118–120'),
      p('A **wh-question** presupposes everything in it except the piece it asks for. *Where did you buy the bike?* takes it for granted that you bought one; only the place is unknown. A **wh-clause** inside another sentence does the same.',
        'Một **câu hỏi có từ để hỏi** (*wh-question*) coi là đúng mọi điều trong câu, trừ đúng chỗ đang hỏi. *Where did you buy the bike?* mặc nhiên coi là bạn có mua xe; chỉ chưa biết mua ở đâu. **Mệnh đề wh-** nằm trong một câu khác cũng vậy.'),
      prs([
        P(39, '‘**Where** did you buy the bike?’', 'Bạn mua chiếc xe đạp ở đâu?', 'You bought a bike.', 'Bạn có mua một chiếc xe đạp.', 'Người nghe **đã biết là chiếc xe nào**: ***the** bike*.'),
        P(40, '‘**How long** has your grandfather been in hospital?’', 'Ông bạn nằm viện bao lâu rồi?', 'Your grandfather has been in hospital.', 'Ông bạn đang nằm viện.'),
        P(41, '‘**When** did he leave?’', 'Anh ấy đi lúc nào?', 'He left.', 'Anh ấy đã đi.'),
        P(42, '‘**What** do you usually do in your free time?’', 'Lúc rảnh bạn thường làm gì?', 'You have some free time, and you do something at leisure.', 'Bạn có lúc rảnh, và lúc rảnh bạn có làm gì đó.'),
        P(43, '‘**When** did you get your bachelor’s degree?’', 'Bạn lấy bằng cử nhân khi nào?', 'You got a bachelor’s degree.', 'Bạn đã có bằng cử nhân.'),
        P(44, '‘**How long** have you been selling cocaine?’', 'Mày bán ma tuý bao lâu rồi?', 'You have been selling cocaine.', 'Mày có bán ma tuý.', 'Một câu hỏi **gài bẫy**: trả lời “một năm” hay “mới đây” đều là nhận tội. Muốn thoát phải bác luôn tiền giả định: ‘I have never sold cocaine.’'),
        P(45, '‘**Why** don’t pigs have wings?’', 'Sao lợn không có cánh nhỉ?', 'Pigs don’t have wings.', 'Lợn không có cánh.'),
        P(46, '‘**How** did you know the defendant had bought a knife?’', 'Sao anh biết bị cáo đã mua một con dao?', 'You knew the defendant had bought a knife.', 'Anh biết bị cáo đã mua một con dao.', 'Người nghe **đã biết bị cáo là ai**.'),
        P(47, '‘**Who** is going to give me a lift to the airport?’', 'Ai sẽ chở tôi ra sân bay đây?', '(1) I need to go to the airport. (2) You know what airport it is and where it is. (3) You own a vehicle, most probably a car, and are able to drive.', '(1) Tôi cần ra sân bay. (2) Các bạn biết đó là sân bay nào, ở đâu. (3) Các bạn có xe, nhiều khả năng là ô tô, và biết lái.'),
      ], { hide: 1, cap: 'Câu hỏi có từ để hỏi', pg: '118–119' }),
      prs([
        P(48, '‘I was eating popcorn **when** Mike smashed the television set.’', 'Tôi đang ăn bắp rang thì Mike đập cái ti vi.', 'Mike smashed the television set.', 'Mike đã đập cái ti vi.', 'Người nghe **đã biết là cái ti vi nào**.'),
        P(49, '‘I don’t know **why** I’ve got an average mark.’', 'Tôi không hiểu sao mình chỉ được điểm trung bình.', 'I’ve got an average mark.', 'Tôi được điểm trung bình.'),
        P(50, '‘How fast was the car going **when** it ran the red light?’', 'Chiếc xe chạy nhanh cỡ nào khi vượt đèn đỏ?', 'The car ran the red light.', 'Chiếc xe đã vượt đèn đỏ.', 'Người nghe **đã biết là chiếc xe nào**.'),
        P(51, '‘It is odd **how** proud he was.’', 'Lạ thật, anh ta mà lại tự hào đến thế.', 'He was proud.', 'Anh ta tự hào.'),
        P(52, '‘I wonder **how** he managed to get the job.’', 'Tôi tự hỏi anh ta xoay xở cách nào mà xin được việc ấy.', 'He managed to get a job.', 'Anh ta xin được việc.', '*Managed* lại gợi thêm một điều nữa: anh ta **đã cố** xin việc. (Chú thích 49)'),
      ], { hide: 1, cap: 'Mệnh đề wh- nằm trong câu', pg: '119–120' }),
      fix('Câu 43 sách in *your **bachelor** degree*; viết đúng là *your **bachelor’s** degree*.', '118'),

      h('4.1.3.6', 'The counter-factual presupposition', 'Tiền giả định phản hàm thực', '120–121'),
      p('Unreal conditions presuppose **the opposite** of what they say. Three structures do this: an **if-clause** about something unreal, a clause after **wish**, and a **modal perfect** (*should have*, *could have* + past participle).',
        'Điều kiện không có thật thì tiền giả định **điều ngược lại**. Có ba cấu trúc như vậy: **mệnh đề if** nói chuyện không có thật, mệnh đề sau **wish**, và **động từ tình thái hoàn thành** (*should have*, *could have* + quá khứ phân từ).'),
      prs([
        P(53, '‘**If I had** enough money, I would buy that house.’', 'Nếu tôi đủ tiền, tôi sẽ mua căn nhà đó.', 'I do **not** have enough money.', 'Tôi không đủ tiền.'),
        P(54, '‘**If I had had** enough money, I would have bought that house.’', 'Nếu hồi đó tôi đủ tiền, tôi đã mua căn nhà đó.', 'I did **not** have enough money.', 'Hồi đó tôi không đủ tiền.'),
        P(55, '‘**If you were** my friend, you’d have helped me.’', 'Nếu anh là bạn tôi, anh đã giúp tôi rồi.', 'You are **not** my friend.', 'Anh không phải là bạn tôi.'),
        P(56, '‘**If he hadn’t made** such a terrible mistake, we would be very happy now.’', 'Nếu anh ta không phạm sai lầm khủng khiếp ấy, giờ chúng ta đã rất hạnh phúc.', 'He **did** make a terrible mistake.', 'Anh ta **đã** phạm một sai lầm khủng khiếp.', 'Trong câu là phủ định, nên điều có thật là khẳng định.'),
        P(57, '‘They **wish they could go** on vacation now.’', 'Họ ước gì bây giờ được đi nghỉ.', 'They can**not** go on vacation now.', 'Bây giờ họ không đi nghỉ được.'),
        P(58, '‘I **wish I had studied** medicine.’', 'Ước gì hồi đó tôi học ngành y.', 'I did **not** study medicine.', 'Tôi đã không học ngành y.'),
        P(59, '‘You **shouldn’t have seen** such a horror film.’', 'Đáng lẽ em không nên xem bộ phim kinh dị như thế.', 'You **did** see a horror film.', 'Em **đã** xem một bộ phim kinh dị.'),
        P(60, '‘You **could have talked** to the dean.’', 'Đáng lẽ bạn đã có thể nói chuyện với trưởng khoa.', 'You did **not** talk to the dean.', 'Bạn đã không nói chuyện với trưởng khoa.'),
      ], { hide: 1, pg: '120–121' }),
      tip('**Lật ngược.** Trong câu là khẳng định thì sự thật là phủ định, và ngược lại. *If I **had** money* → *I do **not** have money*. *If he **hadn’t** made a mistake* → *He **did** make a mistake*.', 'Mẹo cho loại phản hàm thực'),

      h('', 'All six types at a glance', 'Nhìn lại cả sáu loại'),
      tb({ head: ['Loại', 'Dấu hiệu', 'Ví dụ', 'Tiền giả định'], rows: [
        ['**Tồn tại**<br>*existential*', 'cụm danh từ sở hữu hoặc xác định', '*my watch*', 'vật ấy có thật'],
        ['**Hàm thực**<br>*factive*', '*realize, be aware, be odd, be glad, regret*', '*I regret telling him.*', 'điều đi sau **có thật**'],
        ['**Hàm hư**<br>*non-factive*', '*imagine, dream, pretend*', '*I dreamed I was rich.*', 'điều đi sau **không có thật**'],
        ['**Từ vựng**<br>*lexical*', '*again, anymore, more, change, just, manage, stop, start*', '*You’re late again.*', 'một điều đã có từ trước'],
        ['**Cấu trúc**<br>*structural*', 'câu hỏi *wh-* và mệnh đề *wh-*', '*When did he leave?*', 'phần còn lại của câu là đúng'],
        ['**Phản hàm thực**<br>*counter-factual*', '*if* không có thật, *wish*, *should/could have* + V3', '*I wish I had studied.*', 'điều **ngược lại** mới đúng'],
      ] }),
      p('In brief, presuppositions are **closely linked to the words and grammatical structures** actually used, and to our knowledge of how language users conventionally interpret them. That is why they can be drawn even when there is **little or no surrounding context** (Peccei, 1999: 22).',
        'Tóm lại, tiền giả định **gắn chặt với từ ngữ và cấu trúc ngữ pháp** được dùng, và với hiểu biết của ta về cách người ta quen hiểu chúng. Vì vậy có thể suy ra tiền giả định ngay cả khi **có rất ít hoặc không có ngữ cảnh** (Peccei, 1999: 22).', '121'),
      w('flow', {
        title: 'Tiền giả định loại nào?', sub: 'Cầm một phát ngôn trên tay, tìm chỗ gợi ra tiền giả định rồi trả lời. Thứ tự hỏi do trang web soạn.',
        nodes: {
          a: { q: 'Điều gợi ra là một **cụm danh từ** có *my, John’s, the, this…* không?', en: 'Is the trigger a possessive or definite noun phrase?', a: [['Phải', 'r:ex', '*the king of Sweden*'], ['Không', 'b']] },
          b: { q: 'Câu có nói chuyện **không có thật** bằng *if*, *wish* hay *should/could have* không?', en: 'Is there an unreal if, a wish or a modal perfect?', a: [['Có', 'r:cf', '*If I had enough money…*'], ['Không', 'c']] },
          c: { q: 'Có **từ để hỏi** (*who, what, when, where, why, how*) đứng đầu câu hỏi hay đầu mệnh đề không?', en: 'Is there a wh-question or a wh-clause?', a: [['Có', 'r:st', '*When did he leave?*'], ['Không', 'd']] },
          d: { q: 'Từ gợi ra có đi với một **mệnh đề hay một việc** theo sau và cho biết việc ấy thật hay không thật không?', en: 'Does the word tell you whether the following clause is true?', a: [['Có, việc ấy **có thật**', 'r:fa', '*realize, regret*'], ['Có, việc ấy **không có thật**', 'r:nf', '*dream, pretend*'], ['Không, nó cho biết một điều **có từ trước**', 'r:le', '*again, stop*']] },
        },
        ends: {
          ex: ['Tồn tại', '*Existential*', 'vật được nhắc tới có thật', '*my watch* >> *I had a watch*'],
          cf: ['Phản hàm thực', '*Counter-factual*', 'điều ngược lại mới đúng', '*I wish I had studied medicine* >> *I didn’t*'],
          st: ['Cấu trúc', '*Structural*', 'phần còn lại của câu hỏi là đúng', '*When did he leave?* >> *He left*'],
          fa: ['Hàm thực', '*Factive*', 'điều đi sau có thật', '*I’m glad that it’s over* >> *It’s over*'],
          nf: ['Hàm hư', '*Non-factive*', 'điều đi sau không có thật', '*He pretends to be ill* >> *He is not ill*'],
          le: ['Từ vựng', '*Lexical*', 'điều đã có từ trước', '*You’re late again* >> *You were late before*'],
        },
      }),
      ex({
        id: 'q13', title: 'Tự kiểm tra: loại nào?', own: extra, type: 'choice', cols: 2, opts: T6,
        en: 'Which type is the presupposition triggered by the words in bold?', vi: 'Tiền giả định do chữ in đậm gợi ra thuộc loại nào?',
        items: [
          { q: Q('‘**His new wife** is a doctor.’', 'Vợ mới của anh ấy là bác sĩ.'), a: 0, w: 'Cụm danh từ sở hữu: anh ấy có vợ mới.' },
          { q: Q('‘She **regrets** leaving Hà Nội.’', 'Cô ấy tiếc vì đã rời Hà Nội.'), a: 1, w: '*Regret* đi với điều có thật: cô ấy đã rời Hà Nội.' },
          { q: Q('‘Let’s **pretend** that this box is a boat.’', 'Mình giả vờ cái hộp này là con thuyền nhé.'), a: 2, w: '*Pretend* đi với điều không có thật: cái hộp không phải là thuyền.' },
          { q: Q('‘Mai has **stopped** learning French.’', 'Mai thôi học tiếng Pháp rồi.'), a: 3, w: '*Stop*: trước đây Mai có học.' },
          { q: Q('‘**Why** did you call me?’', 'Sao bạn gọi cho tôi?'), a: 4, w: 'Câu hỏi *why* coi chuyện bạn gọi là có thật.' },
          { q: Q('‘You **should have told** me.’', 'Đáng lẽ bạn phải nói với tôi.'), a: 5, w: '*Should have told*: bạn đã không nói.' },
          { q: Q('‘It’s **odd that** nobody called.’', 'Lạ thật, chẳng ai gọi cả.'), a: 1, w: '*It is odd that …*: chuyện không ai gọi là có thật.' },
          { q: Q('‘Would you like **another** cup of tea?’', 'Bạn uống thêm tách trà nữa nhé?'), a: 3, w: '*Another*: bạn đã uống ít nhất một tách.' },
        ],
      }),
    ],
  });

  /* =============== 4.1 bài tập =============== */
  const K = (n, en, a, vi, why) => ({ n, q: Q(`‘${en}’`, ''), a, w: `${vi}<br>${why}` });
  page({
    id: 'u4-4', nav: '4.1 (d) Bài tập 34–35', short: 'Bài tập 34–35', en: 'Exercises on presupposition', vi: 'Bài tập về tiền giả định', pg: '122–128',
    blocks: [
      p('Thirty-nine utterances. For each one, find the word or structure that gives the speaker away, then write a complete statement.', 'Ba mươi chín phát ngôn. Với mỗi câu, hãy tìm từ hay cấu trúc làm lộ điều người nói đang coi là đúng, rồi viết thành một câu trọn vẹn.'),
      ex({
        id: 'e34', no: 34, pg: '122–127', key: 'trang 208–212', type: 'open',
        en: 'Identify the presupposition(s) in each of the following sentences.', vi: 'Tìm tiền giả định trong mỗi câu sau.',
        note: 'Câu trả lời bắt đầu bằng *The utterance presupposes that …* Sách nhảy từ câu 14 sang câu 16, không có câu 15; trang này giữ nguyên số của sách. Quên sáu loại thì xem lại [bảng tổng kết](#sem-u4-3-h4).',
        items: [
          K(1, 'I am sorry I cannot find **your book** right now.', 'You have/own a book, and you have lent it to me.', 'Bạn có một cuốn sách, và đã cho tôi mượn.', '*Your book*: tồn tại. Ý ‘đã cho tôi mượn’ suy thêm từ tình huống: sách của bạn mà tôi phải đi tìm.'),
          K(2, 'On the occasion of **my friend’s birthday**, I intend to buy her a **new** vase.', '(1) I have a friend. (2) Her birthday comes soon. (3) She has a vase already.', 'Tôi có một người bạn; sắp tới sinh nhật bạn ấy; bạn ấy đã có một chiếc bình.', '(1) và (2): tồn tại. (3) dựa vào *new*: từ vựng. Ghi chú thêm: ý (3) không chắc bằng hai ý kia, vì *a new vase* có khi chỉ là ‘một chiếc bình mới tinh’.'),
          K(3, '**The exam** is not so difficult.', 'There is an exam, and the hearer already knows what the exam is.', 'Có một kỳ thi, và người nghe đã biết đó là kỳ thi nào.', '***The** exam*: tồn tại.'),
          K(4, 'She is not happy about **the chemistry course she’s taking**.', 'There is a chemistry course, and she is taking it.', 'Có một khoá hoá học, và cô ấy đang theo học.', 'Cụm danh từ xác định có mệnh đề quan hệ: tồn tại.'),
          K(5, 'We haven’t heard anything from **Barbara**.', 'The hearer already knows who Barbara is.', 'Người nghe đã biết Barbara là ai.', 'Tên riêng cũng là một cách nhắc tới người như thể ai cũng biết: tồn tại.'),
          K(6, '**They** were rich.', 'The hearer already knows who they are.', 'Người nghe đã biết “họ” là ai.', 'Đại từ *they*: tồn tại.'),
          K(7, 'Can you **stop** playing with **your cat**?', 'You have a cat, and you are playing with it.', 'Bạn có một con mèo, và bạn đang chơi với nó.', '*Your cat*: tồn tại. *Stop*: từ vựng, việc ấy đang diễn ra.'),
          K(8, 'She was not **aware that her son** had an accident.', 'She has a son, and he had an accident.', 'Cô ấy có con trai, và cậu bé bị tai nạn.', '*Her son*: tồn tại. *Be aware that*: hàm thực, phủ định vẫn còn.'),
          K(9, '**The explosion** was so loud that it could be heard from miles away.', 'There was an explosion somewhere.', 'Đã có một vụ nổ ở đâu đó.', '***The** explosion*: tồn tại.'),
          K(10, 'I **wish I had not booked the tickets**.', 'I booked the tickets.', 'Tôi đã đặt vé.', '*Wish* + quá khứ hoàn thành phủ định: phản hàm thực, lật ngược thành khẳng định. Người nghe đã biết đó là vé gì: ***the** tickets*.'),
          K(11, 'Tom might find **the chocolate cake** in the kitchen.', 'There is a chocolate cake in the kitchen.', 'Trong bếp có một cái bánh sô-cô-la.', 'Tồn tại. Ghi chú thêm: điều chắc chắn chỉ là **có một cái bánh**; *might* cho thấy người nói chưa chắc nó nằm trong bếp.'),
          K(12, 'You will be amazed **when you see the view**.', 'There is a beautiful view somewhere, and you will see it soon.', 'Có một cảnh đẹp ở đâu đó, và bạn sắp được thấy.', '***The** view*: tồn tại. *When …*: cấu trúc.'),
          K(13, 'I am so sorry, I am in a hurry and I can’t answer **your question** right now.', 'You’ve asked me a question.', 'Bạn vừa hỏi tôi một câu.', '*Your question*: tồn tại.'),
          K(14, 'She was not **aware that** it would hurt her so much.', 'It did hurt her very much.', 'Chuyện ấy đã làm cô rất đau.', '*Be aware that*: hàm thực.'),
          K(16, 'Could you drive me to **the airport**?', 'The hearer already knows what the airport is and where it is located.', 'Người nghe đã biết đó là sân bay nào và ở đâu.', '***The** airport*: tồn tại. So với câu 47 ở [mục 4.1.3.5](#sem-u4-3): người nói còn cho rằng người nghe có xe và biết lái.'),
          K(17, 'It took us two days to **come back** from Hanoi by train.', 'We once went to Hanoi.', 'Chúng tôi từng đi Hà Nội.', '*Come back* ‘trở về’: từ vựng. Có đi thì mới có về.'),
          K(18, 'It is going to rain **for a long time**.', 'It is raining now, or it has been raining.', 'Trời đang mưa.', 'Đây là lời dự báo nhấn vào *for a long time* ‘còn lâu mới tạnh’. Ghi chú thêm: nếu trời chưa mưa, câu này vẫn nói được, và khi ấy không có tiền giả định này.'),
          K(19, 'I **am going to** have a final examination in Semantics.', 'I haven’t taken the final exam in Semantics yet.', 'Tôi chưa thi cuối khoá môn Ngữ nghĩa học.', '*Be going to*: việc sắp tới, đã có kế hoạch, nên chưa xảy ra.'),
          K(20, 'We **are going to be** teachers of English.', '(1) The hearer already knows who the other members of this group are. (2) They haven’t been teachers of English yet.', 'Người nghe đã biết “chúng tôi” gồm những ai; và những người ấy chưa là giáo viên tiếng Anh.', '*We*: tồn tại. *Are going to be*: việc chưa xảy ra.'),
          K(21, 'I think I will pass **the exam**.', 'There was an exam and I have taken it. / There will be an exam soon and I am going to take it.', 'Đã có kỳ thi và tôi thi rồi. / Sắp có kỳ thi và tôi sẽ thi.', '***The** exam*: tồn tại. *Will pass* không cho biết là đã thi hay chưa, nên sách nêu cả hai khả năng.'),
          K(22, 'I hope to have a good result for **this exam**.', 'There was an exam and I have taken it. / There will be an exam soon and I am going to take it.', 'Đã có kỳ thi và tôi thi rồi. / Sắp có kỳ thi và tôi sẽ thi.', 'Như câu 21. ***This** exam*: tồn tại.'),
          K(23, '**But for your encouragement**, we would have given up.', 'You encouraged us.', 'Bạn đã động viên chúng tôi.', '*But for* ‘nếu không nhờ có’: phản hàm thực. *Your encouragement*: tồn tại.'),
          K(24, 'I got an excellent mark for **my essay** last time.', 'I had written an essay.', 'Tôi đã viết một bài luận.', '*My essay*: tồn tại.'),
          K(25, 'I missed **my class** on Monday because I overslept.', 'I had a class on Monday.', 'Thứ Hai tôi có giờ học.', '*My class*: tồn tại.'),
          K(26, '**My sister is going to** graduate from university.', 'I have a sister, and she hasn’t graduated from university yet.', 'Tôi có chị, và chị chưa tốt nghiệp đại học.', '*My sister*: tồn tại. *Is going to*: việc chưa xảy ra.'),
          K(27, 'I’ve got a good mark for **the exam in American Literature**.', 'There was an exam in American Literature, and I have taken it.', 'Đã có kỳ thi môn Văn học Mỹ, và tôi đã thi.', '***The** exam*: tồn tại. So với câu 21: ở đây đã có điểm, nên chắc chắn đã thi.'),
          K(28, 'I am going to have a **new** grammar book.', 'I have a grammar book, and I haven’t bought any new one yet.', 'Tôi đang có một cuốn ngữ pháp, và chưa mua cuốn mới.', '*New* ‘mới’, tức là đã có cuốn cũ: từ vựng.'),
          K(29, '**When** did you give up teaching?', 'You gave up teaching.', 'Bạn đã bỏ nghề dạy.', 'Câu hỏi *when*: cấu trúc. *Give up* còn gợi thêm: trước kia bạn có dạy (từ vựng).'),
          K(30, '**When** did you **stop** beating your wife?', 'You once beat your wife, and you stopped beating her.', 'Anh từng đánh vợ, và nay đã thôi.', 'Hai tầng: *when* (cấu trúc) coi việc thôi đánh là có thật, *stop* (từ vựng) coi việc từng đánh là có thật. Vì thế trả lời thẳng câu này là mắc bẫy.'),
          K(31, 'Fred **continued**/didn’t **continue** speaking.', 'Fred was speaking previously.', 'Trước đó Fred đang nói.', '*Continue* ‘tiếp tục’: từ vựng. Người nghe đã biết Fred là ai.'),
          K(32, 'I **cleaned**/didn’t **clean the room**.', 'The room was dirty.', 'Căn phòng bị bẩn.', '*Clean* ‘làm cho sạch’: từ vựng. Người nghe đã biết là phòng nào.'),
          K(33, 'He **killed**/didn’t **kill the bird**.', 'The bird was alive.', 'Con chim lúc ấy còn sống.', '*Kill* chỉ làm được với vật đang sống: từ vựng. Người nghe đã biết là con chim nào.'),
          K(34, '**What** was John worried about?', 'John was worried.', 'John lo lắng.', 'Câu hỏi *what*: cấu trúc. Người nghe đã biết John là ai.'),
          K(35, 'Bill drank **another** glass of beer.', 'Bill had drunk at least one glass.', 'Bill đã uống ít nhất một ly.', '*Another* ‘một ly nữa’: từ vựng. Người nghe đã biết Bill là ai.'),
          K(36, 'Could you lend me **the novel when you finish it**?', 'You haven’t finished reading the novel yet.', 'Bạn chưa đọc xong cuốn tiểu thuyết.', '*When you finish it* nói về lúc sắp tới, nên việc đọc xong chưa xảy ra. Người nghe đã biết là cuốn nào.'),
          K(37, 'I can’t guess **when the rain stops**.', 'The rain is falling. / It is raining.', 'Trời đang mưa.', 'Mưa có đang rơi thì mới có chuyện tạnh: *stop*, từ vựng.'),
          K(38, 'Please take me to **the circus again**.', 'The speaker has been to the circus at least once before. / The hearer has taken the speaker to the circus before.', 'Người nói đã từng đi xiếc. / Người nghe đã từng dẫn người nói đi xiếc.', '*Again*: từ vựng. Tuỳ *again* đi với cái gì mà có hai cách hiểu. Người nghe đã biết là rạp xiếc nào.'),
          K(39, 'He **pretended** to be pleased with the gift.', 'He was not pleased with the gift.', 'Anh ấy không thích món quà.', '*Pretend*: hàm hư.'),
          K(40, '**If only you had taken** his offer.', 'You didn’t take his offer.', 'Bạn đã không nhận lời đề nghị của anh ấy.', '*If only* + quá khứ hoàn thành: phản hàm thực, lật ngược.'),
        ],
      }),
      fix('Câu 23 sách in *But **before** your encouragement*; đúng phải là *But **for** your encouragement* ‘nếu không nhờ bạn động viên’. Câu 35 và 37 là câu trần thuật mà sách in dấu hỏi; trang này đã đổi thành dấu chấm.', '125–127'),
      ex({
        id: 'e35', no: 35, pg: '127–128', key: 'trang 212', type: 'choice', opts: ['Mike **đã đập** cái ti vi', '**chưa biết** Mike có đập hay không'],
        en: 'Which of the following utterances share the same presupposition?', vi: 'Những phát ngôn nào có chung một tiền giả định?',
        note: 'Với mỗi câu, hỏi: người nói đang coi điều gì là đúng? Cả bảy câu đều tiền giả định rằng có một cái ti vi và người nghe biết Mike là ai; hãy chú ý vào **việc đập**.',
        items: [
          { q: Q('‘Did Mike smash the television set?’', 'Mike có đập cái ti vi không?'), a: 1, w: 'Câu hỏi *yes/no* hỏi chính việc ấy, nên người nói chưa biết.' },
          { q: Q('‘**When** did Mike smash the television set?’', 'Mike đập cái ti vi lúc nào?'), a: 0, w: 'Chỉ hỏi thời điểm; việc đập coi như đã rồi.' },
          { q: Q('‘I was eating popcorn **when** Mike smashed the television set.’', 'Tôi đang ăn bắp rang thì Mike đập cái ti vi.'), a: 0, w: 'Mệnh đề *when* coi việc đập là có thật.' },
          { q: Q('‘**Why** did Mike smash the television set?’', 'Sao Mike lại đập cái ti vi?'), a: 0, w: 'Chỉ hỏi lý do.' },
          { q: Q('‘I don’t understand **why** Mike smashed the television set.’', 'Tôi không hiểu vì sao Mike đập cái ti vi.'), a: 0, w: 'Không hiểu lý do, nhưng biết chắc việc đã xảy ra.' },
          { q: Q('‘I wonder **if** Mike smashed the television set.’', 'Tôi tự hỏi không biết Mike có đập cái ti vi không.'), a: 1, w: '*If* ở đây là ‘có … không’. Đây là câu hỏi *yes/no* chuyển thành gián tiếp.' },
          { q: Q('‘I wonder **how** Mike smashed the television set.’', 'Tôi tự hỏi Mike đập cái ti vi bằng cách nào.'), a: 0, w: 'Chỉ thắc mắc cách làm.' },
        ],
      }),
      p('So (2), (3), (4), (5) and (7) all presuppose that Mike smashed the television set. (1) and (6) presuppose that the speaker does not know whether he did.', 'Vậy (2), (3), (4), (5) và (7) cùng tiền giả định rằng Mike đã đập cái ti vi. (1) và (6) thì tiền giả định rằng người nói chưa biết Mike có đập hay không.', '212'),
    ],
  });
})();
