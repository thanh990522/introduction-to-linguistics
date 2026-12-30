/* Section 2: Word meaning (6). Mục 2.11 Antonymy và 2.12 Homonymy (tr. 67–78), bài tập 13–19 */
(function () {
  const { p, lead, h, h3, cards, tip, more, fix, ul, tb, q, w, sum, ex, prs, scl, twin, html } = LX.B;
  const page = (o) => LX.page('sem', { unit: 'u2', crumb: 'Section 2. Nghĩa của từ', ...o });
  const Q = LX.qs;
  /** 'hot – cold|nóng – lạnh; …' thành các ô cặp từ */
  const prl = (s) => `<ul class="prl">${s.split('; ').map((x) => { const [en, vi] = x.split('|'); return `<li><b lang="en">${en}</b><span>${vi}</span></li>`; }).join('')}</ul>`;
  const yy = '<b class="yy">✓</b>', nn = '<b class="nn">✗</b>', pp = '<b class="yy">+</b>', mm = '<b class="nn">−</b>';

  /* =============== 2.11 =============== */
  const BGR = ['*Binary*<small>lưỡng phân</small>', '*Gradable*<small>có thang độ</small>', '*Relational*<small>nghịch đảo</small>'];
  page({
    id: 'u2-11', nav: '2.11 Trái nghĩa', short: '2.11', en: 'Antonymy', vi: 'Quan hệ trái nghĩa', pg: '67–72',
    blocks: [
      lead('Not alive means dead. Not hot does not mean cold.', 'Không còn sống tức là đã chết. Nhưng không nóng thì chưa chắc đã lạnh.'),
      h('2.11.1', 'Definition', 'Định nghĩa', '67'),
      p('Antonymy {/ænˈtɒnəmi/} is a relation in which two words have **different forms**, written and spoken, and are **opposite in meaning**.',
        'Trái nghĩa (*antonymy*, đọc là {/ænˈtɒnəmi/}) là quan hệ giữa hai từ **khác nhau về hình thức**, cả chữ viết lẫn âm thanh, và **ngược nhau về nghĩa**.'),
      html(prl('pass – fail|đỗ – trượt; hot – cold|nóng – lạnh; thinner – fatter|gầy hơn – béo hơn; true – false|đúng – sai; big – small|to – nhỏ; buy – sell|mua – bán')),
      p('All six pairs are opposites, but not in the same way. English semantics separates **three kinds**.', 'Cả sáu cặp đều ngược nhau, nhưng mỗi cặp ngược một kiểu. Ngữ nghĩa học tách ra **ba loại**.'),
      html(`<div class="anp">
        <div><h4><span class="en" lang="en">Binary antonymy</span><span class="vi">trái nghĩa lưỡng phân</span></h4>
          <div class="anb"><span><span lang="en">alive</span><small>còn sống</small></span><span><span lang="en">dead</span><small>đã chết</small></span></div>
          <p><span class="en" lang="en">Two rooms, one wall. If you are not in one, you are in the other.</span><span class="vi">Hai căn phòng, một bức tường. Không ở phòng này thì ở phòng kia.</span></p></div>
        <div><h4><span class="en" lang="en">Gradable antonymy</span><span class="vi">trái nghĩa có thang độ</span></h4>
          <div class="ang"><ul><li><b lang="en">hot</b><small>nóng</small></li><li><b lang="en">warm</b><small>ấm</small></li><li><b lang="en">tepid</b><small>âm ấm</small></li><li><b lang="en">cool</b><small>mát</small></li><li><b lang="en">cold</b><small>lạnh</small></li></ul></div>
          <p><span class="en" lang="en">Two ends of one scale, with steps in between.</span><span class="vi">Hai đầu của một cái thang, ở giữa còn nhiều nấc.</span></p></div>
        <div><h4><span class="en" lang="en">Relational antonymy</span><span class="vi">trái nghĩa nghịch đảo</span></h4>
          <div class="anr"><span><b>Fred</b><small>người bán</small></span><ol lang="en"><li>sold a car to</li><li>bought a car from</li></ol><span><b>John</b><small>người mua</small></span></div>
          <p><span class="en" lang="en">One event, seen from both sides.</span><span class="vi">Cùng một việc, nhìn từ hai phía.</span></p></div>
      </div>`),

      h('2.11.2', 'Classification', 'Phân loại', '67–70'),
      h3('2.11.2.1', 'Binary antonymy and gradable antonymy', 'Trái nghĩa lưỡng phân và trái nghĩa có thang độ', '67–69'),
      p('Binary antonymy is also called **complementary** antonymy. Three tests tell it from gradable antonymy.', 'Trái nghĩa lưỡng phân còn gọi là *complementary antonymy*. Ba phép thử giúp phân biệt nó với trái nghĩa có thang độ.'),
      tb({ cap: 'Ba phép thử', pg: '68', head: ['Phép thử', '*Binary* (lưỡng phân)', '*Gradable* (có thang độ)'], rows: [
        ['*Is there anything in between?*<br>Ở giữa có gì không?', `${nn} **Không.** Hai từ loại trừ nhau (*mutually exclusive*): *not alive* là *dead*, *not dead* là *alive*.`, `${yy} **Có.** Giữa *hot* và *cold* là ba từ trung gian (*intermediate terms*, Palmer 1981: 95): *warm*, *tepid* (hoặc *lukewarm*) và *cool*.`],
        ['*Can we compare?*<br>So sánh hơn, so sánh nhất được không?', `${nn} **Không.**<br>{*}*He is **more single** / **more married** than his brother.*`, `${yy} **Được.** *wider* ‘rộng hơn’ là *less narrow* ‘bớt hẹp hơn’, *more difficult* ‘khó hơn’ là *less easy* ‘kém dễ hơn’.`],
        ['*Can we ask* how…?<br>Hỏi mức độ bằng *how* được không?', `${nn} **Không.**<br>{*}***How single** / **How married** is he?*`, `${yy} **Được.** ***How difficult** is the test?*<br>Bài kiểm tra khó tới mức nào?`],
        ['**Ví dụ**', '*alive – dead*, *married – single*', '*hot – cold*, *difficult – easy*'],
      ] }),
      p('The line between the two is sometimes **blurred** by language users. We take *dead* and *alive* to be binary antonyms: whatever is alive is not dead, and whatever is dead is not alive. Yet English does have *half-dead*, *barely alive* and *more dead than alive*, so in some contexts we treat them as gradable. The distinction is still worth keeping, because it captures an important difference between two types of word relationship.',
        'Trong thực tế, ranh giới này đôi khi bị người nói **làm nhoè đi**. Ta coi *dead* và *alive* là cặp lưỡng phân: cái gì sống thì không chết, cái gì chết thì không sống. Vậy mà tiếng Anh vẫn có *half-dead* ‘sống dở chết dở’, *barely alive* ‘thoi thóp’, *more dead than alive* ‘chết nhiều hơn sống’; ở những ngữ cảnh ấy, ta dùng chúng như cặp có thang độ. Dù vậy, vẫn nên giữ cách phân biệt này, vì nó nêu đúng một điểm khác nhau quan trọng giữa hai kiểu quan hệ.', '68–69'),

      h3('2.11.2.2', 'Relational antonymy', 'Trái nghĩa nghịch đảo', '69–70'),
      p('Relational antonyms, also called **converses**, are **symmetrical** in meaning: the two words describe one relationship from opposite ends. Test them with the formula ***if …, then …***',
        'Hai từ trái nghĩa nghịch đảo (*relational antonyms*, còn gọi là *converses*) có nghĩa **đối xứng**: chúng nói về cùng một quan hệ, nhìn từ hai đầu. Phép thử là khuôn ***if …, then …*** ‘nếu … thì …’.'),
      prs([
        ['Mr. Brown is Jack’s **employer**.', 'Ông Brown là chủ của Jack.', '⇔', 'Jack is Mr. Brown’s **employee**.', 'Jack là người làm công của ông Brown.'],
        ['Jenny is **thinner** than Mary.', 'Jenny gầy hơn Mary.', '⇔', 'Mary is **fatter** than Jenny.', 'Mary béo hơn Jenny.'],
        ['John **bought** a car **from** Fred.', 'John mua một chiếc xe của Fred.', '⇔', 'Fred **sold** a car **to** John.', 'Fred bán một chiếc xe cho John.'],
      ], { cap: 'Câu này đúng thì câu kia đúng, và ngược lại', pg: '69' }),
      tb({ cap: 'Từ trái nghĩa nghịch đảo có ở nhiều từ loại', pg: '69–70', cls: 'stk', head: ['Từ loại', 'Các cặp'], rows: [
        ['*Verbs*<br>động từ', prl('buy – sell|mua – bán; give – receive|cho – nhận; lend – borrow|cho mượn – mượn; import – export|nhập khẩu – xuất khẩu; own – belong to|sở hữu – thuộc về')],
        ['*Nouns*<br>danh từ', prl('employer – employee|chủ – người làm công; grandparent – grandchild|ông bà – cháu; father/mother – son/daughter|cha/mẹ – con trai/con gái; fiancé – fiancée|vị hôn phu – vị hôn thê; parent – child/offspring|cha mẹ – con; professor – student|giáo sư – sinh viên; teacher – pupil|thầy cô – học trò; doctor – patient|bác sĩ – bệnh nhân; debtor – creditor|con nợ – chủ nợ; landlord/landlady – tenant|chủ nhà – người thuê; husband – wife|chồng – vợ; uncle/aunt – nephew/niece|chú bác, cô dì – cháu trai, cháu gái')],
        ['*Comparative adjectives*<br>tính từ so sánh hơn', prl('thinner – fatter|gầy hơn – béo hơn; cheaper – more expensive|rẻ hơn – đắt hơn; greater than – less than|lớn hơn – nhỏ hơn')],
        ['*Comparative adverbs*<br>trạng từ so sánh hơn', prl('more efficiently – less efficiently|hiệu quả hơn – kém hiệu quả hơn; faster – more slowly|nhanh hơn – chậm hơn')],
        ['*Prepositions*<br>giới từ', prl('above – below|ở trên – ở dưới; in front of – behind|phía trước – phía sau; over – under|bên trên – bên dưới; before – after|trước khi – sau khi; north of – south of|phía bắc – phía nam; west of – east of|phía tây – phía đông')],
      ] }),
      tip('**Công tắc** cho lưỡng phân: chỉ có bật hoặc tắt, không bật tức là tắt. **Nhiệt kế** cho có thang độ: giữa nóng và lạnh còn nhiều nấc. **Hai đầu dây** cho nghịch đảo: một sợi dây, người cầm đầu này thì mua, người cầm đầu kia thì bán.', 'Công tắc – nhiệt kế – hai đầu dây'),
      w('flow', {
        title: 'Cặp này trái nghĩa kiểu nào?',
        sub: 'Chọn một cặp từ rồi trả lời từng câu. Thứ tự hỏi do trang web soạn, dựa trên các phép thử của sách.',
        nodes: {
          a: { q: 'Hai từ có nói về **cùng một quan hệ, nhìn từ hai đầu** không?', en: 'Do they describe one relationship from opposite ends?', a: [['Có', 'r:re', 'A là chồng của B ⇔ B là vợ của A'], ['Không', 'b']] },
          b: { q: 'Không X thì **chắc chắn** là Y?', en: 'If it is not X, must it be Y?', a: [['Chắc chắn', 'r:bi', 'không đỗ tức là trượt'], ['Chưa chắc', 'c', 'không nóng, có thể chỉ ấm']] },
          c: { q: 'Có so sánh hơn hoặc hỏi *how …?* được không?', en: 'Can we compare them, or ask *how …?*', a: [['Được', 'r:gr', '*How hot is it?*'], ['Không', 'r:no']] },
        },
        ends: {
          re: ['Nghịch đảo', '*Relational antonymy*', 'trái nghĩa nghịch đảo', '*buy – sell*, *employer – employee*, *above – below*'],
          bi: ['Lưỡng phân', '*Binary antonymy*', 'trái nghĩa lưỡng phân', '*alive – dead*, *pass – fail*, *true – false*'],
          gr: ['Có thang độ', '*Gradable antonymy*', 'trái nghĩa có thang độ', '*hot – cold*, *big – small*, *difficult – easy*'],
          no: ['Không trái nghĩa', '*Not antonyms*', 'chỉ là hai từ khác nhau', '*copper – tin* đồng – thiếc'],
        },
      }),

      h('2.11.3', 'Antonymy and (un)markedness', 'Trái nghĩa và tính hữu trưng, vô trưng', '70'),
      p('Two antonyms often do **not have equal status**. One member is more **unmarked** (neutral, the default choice); the other is more **marked**. Here the unmarked member comes first.',
        'Hai từ trong một cặp trái nghĩa thường **không ngang hàng**. Một từ **vô trưng** hơn (*unmarked*: trung tính, được chọn mặc định), từ kia **hữu trưng** hơn (*marked*). Dưới đây, từ vô trưng đứng trước.'),
      html(prl('<b>high</b> – low|cao – thấp; <b>tall</b> – short|cao – thấp (người); <b>heavy</b> – light|nặng – nhẹ; <b>far</b> – near|xa – gần; <b>expensive</b> – cheap|đắt – rẻ; <b>hot</b> – cold|nóng – lạnh; <b>long</b> – short|dài – ngắn; <b>wide</b> – narrow|rộng – hẹp; <b>deep</b> – shallow|sâu – nông; <b>difficult</b> – easy|khó – dễ; <b>married</b> – single|đã kết hôn – độc thân; <b>well</b> – badly|giỏi – kém').replace('class="prl"', 'class="prl umk"')),
      p('You can hear the difference in **questions of degree**: the unmarked word is the one we use to ask.', 'Nghe **câu hỏi về mức độ** là thấy ngay: từ vô trưng là từ ta dùng để hỏi.'),
      w('fit', {
        title: 'Hỏi thế nào cho tự nhiên?', sub: 'Năm câu hỏi của sách (tr. 70). Chọn cặp từ, rồi ướm thử.',
        sets: [
          ['heavy', 'light', 'How ___ is it?', 'Nó nặng bao nhiêu?', 'Hỏi *How light is it?* là đã coi như nó nhẹ rồi.'],
          ['tall', 'short', 'How ___ are you?', 'Bạn cao bao nhiêu?', 'Hỏi *How short are you?* là đã coi như người ta lùn rồi.'],
          ['deep', 'shallow', 'How ___ is the canal?', 'Con kênh sâu bao nhiêu?', 'Hỏi *How shallow is the canal?* là đã biết kênh nông rồi.'],
          ['expensive', 'cheap', 'How ___ is this bracelet?', 'Chiếc vòng tay này đắt tới mức nào?', 'Hỏi *How cheap is this bracelet?* là đã coi như nó rẻ rồi.'],
          ['well', 'badly', 'How ___ can you speak English?', 'Bạn nói tiếng Anh giỏi tới mức nào?', 'Hỏi *How badly …?* là đã coi như người ta nói kém rồi.'],
        ].map(([a, b, s, vi, no]) => ({ w: [a, b], r: [{ s, vi, ok: [1, 0], say: [`Từ vô trưng *${a}* cho một câu hỏi trung tính: người hỏi không đoán trước điều gì.`, no] }] })),
      }),
      p('*How easy is the test?* is possible too, but only in a very restricted context, for instance to show that one can pass it without any difficulty (footnote 29).', '*How easy is the test?* cũng nói được, nhưng chỉ trong ngữ cảnh rất hẹp, chẳng hạn để tỏ ra rằng mình qua bài kiểm tra chẳng khó khăn gì (chú thích 29).', '68'),
      p('In the same way, *married* is less marked than *single*: we talk about someone’s ***marital** status*, not their *single status*.', 'Cũng vậy, *married* ít hữu trưng hơn *single*: người ta nói *marital status* ‘tình trạng hôn nhân’, chứ không nói *single status* ‘tình trạng độc thân’.'),
      more('Tiếng Việt cũng hỏi ~cao bao nhiêu~, ~nặng bao nhiêu~, ~sâu bao nhiêu~, ~bao xa~. Chẳng ai mở đầu bằng ~thấp bao nhiêu~ hay ~nhẹ bao nhiêu~.', { title: 'Thử với tiếng Việt' }),

      ex({
        id: 'e13', no: 13, pg: '71', key: 'trang 196', type: 'choice', cols: 2, opts: ['Yes<small>phải</small>', 'No<small>không phải</small>'],
        en: 'Are the following pairs of words binary antonyms?', vi: 'Các cặp từ sau có phải trái nghĩa lưỡng phân không?',
        items: [
          { q: Q('chalk – cheese', 'phấn – pho mát'), a: 1, w: 'Hai vật khác nhau, chẳng ngược nhau ở điểm nào. Người Anh có thành ngữ *as different as chalk and cheese* ‘khác nhau một trời một vực’. Khác nhau không có nghĩa là trái nghĩa.' },
          { q: Q('same – different', 'giống – khác'), a: 0, w: 'Không giống tức là khác, không khác tức là giống. Hai từ chia hết mọi trường hợp, không chừa lại nấc nào ở giữa.' },
          { q: Q('copper – tin', 'đồng – thiếc'), a: 1, w: 'Hai kim loại. Không phải đồng thì còn có thể là sắt, vàng, nhôm… Đây là hai hạ danh cùng cấp của *metal*, không phải hai từ trái nghĩa.' },
          { q: Q('dead – alive', 'chết – sống'), a: 0, w: 'Không sống là chết, không chết là sống. Cách nói *half-dead* ‘sống dở chết dở’ chỉ là phóng đại, như mục 2.11.2.1 đã giải thích.' },
          { q: Q('married – unmarried', 'đã kết hôn – chưa kết hôn'), a: 0, w: 'Ai cũng chỉ ở một trong hai phía, không có nấc nào ở giữa. Cũng không so sánh được: {*}*more married* ‘đã kết hôn hơn’.' },
          { q: Q('cheap – expensive', 'rẻ – đắt'), a: 1, w: 'Đây là cặp **có thang độ**. Không rẻ chưa chắc đã đắt, và nói được *cheaper*, *How expensive is it?*' },
        ],
      }),
      ex({
        id: 'e14', no: 14, pg: '71', key: 'trang 196', type: 'choice', cols: 2, opts: ['Yes<small>phải</small>', 'No<small>không phải</small>'],
        en: 'Are the following pairs of words relational antonyms?', vi: 'Các cặp từ sau có phải trái nghĩa nghịch đảo không?',
        items: [
          { q: Q('below – above', 'ở dưới – ở trên'), a: 0, w: 'Một vị trí nhìn từ hai phía: A ở dưới B thì B ở trên A. *The kitchen is below the bedroom* ‘Bếp ở dưới phòng ngủ’ cũng là *The bedroom is above the kitchen* ‘Phòng ngủ ở trên bếp’.' },
          { q: Q('love – hate', 'yêu – ghét'), a: 1, w: 'Đây là cặp **có thang độ**. Tôi yêu bạn không kéo theo bạn ghét tôi. Ở giữa còn ~thích~, ~dửng dưng~, ~không thích~ (xem Exercise 15).' },
          { q: Q('conceal – reveal', 'che giấu – tiết lộ'), a: 1, w: 'Đây là cặp **lưỡng phân**. Hai ví dụ ở chú thích 31 cho thấy điều đó: *He tried to **conceal** / **did not reveal** his heavy drinking from his family* ‘Anh ấy tìm cách giấu gia đình chuyện mình nghiện rượu’; *The doctor **did not reveal** the truth to him / **concealed** the truth from him* ‘Bác sĩ không cho anh ấy biết sự thật’.' },
          { q: Q('grandparent – grandchild', 'ông bà – cháu'), a: 0, w: 'Một quan hệ họ hàng gọi từ hai phía: A là ông (bà) của B thì B là cháu của A. Không có cháu thì cũng không ai gọi là ông bà.' },
          { q: Q('greater than – less than', 'lớn hơn – nhỏ hơn'), a: 0, w: 'Một phép so sánh đọc từ hai phía: A lớn hơn B thì B nhỏ hơn A. Năm lớn hơn ba, vậy ba nhỏ hơn năm.' },
          { q: Q('own – belong to', 'sở hữu – thuộc về'), a: 0, w: 'Một quan hệ sở hữu nhìn từ hai phía: A sở hữu B thì B thuộc về A. *Tom owns the car* ‘Tom là chủ chiếc xe’ cũng là *The car belongs to Tom* ‘Chiếc xe là của Tom’.' },
        ],
      }),
      ex({
        id: 'e15', no: 15, pg: '71', key: 'trang 196', type: 'open',
        en: 'Identify the continuous scale of values between the two given words.', vi: 'Điền các nấc nối tiếp nhau giữa hai từ đã cho.',
        note: 'Bài này tập cảm giác về **trái nghĩa có thang độ**: hai từ đã cho là hai đầu, bạn tìm các nấc ở giữa. Không nhất thiết phải trùng từng chữ với đáp án của sách.',
        items: [
          { q: Q('love – hate', 'yêu – ghét'), a: '*love, like, be indifferent to, dislike, hate*', w: 'Điểm giữa là ~dửng dưng~: không yêu cũng không ghét. Từ đó đi về mỗi phía có hai nấc, một nhẹ một mạnh.', scl: [['love', 'yêu'], ['like', 'thích'], ['be indifferent to', 'dửng dưng'], ['dislike', 'không thích'], ['hate', 'ghét']] },
          { q: Q('hot – cold', 'nóng – lạnh'), a: '*hot, warm, tepid (lukewarm), cool, cold*', w: '*Tepid* và *lukewarm* cùng nghĩa ‘âm ấm’, thường nói về chất lỏng.', scl: [['hot', 'nóng'], ['warm', 'ấm'], ['tepid, lukewarm', 'âm ấm'], ['cool', 'mát'], ['cold', 'lạnh']] },
          { q: Q('big – small', 'to – nhỏ'), a: '*big, rather/fairly big, medium-sized, rather/fairly small, small*', w: 'Khi không có từ riêng cho nấc giữa, ta dùng trạng từ mức độ như *rather*, *fairly*.', scl: [['big', 'to'], ['rather/fairly big', 'khá to'], ['medium-sized', 'cỡ vừa'], ['rather/fairly small', 'khá nhỏ'], ['small', 'nhỏ']] },
          { q: Q('rich – poor', 'giàu – nghèo'), a: '*rich, wealthy, meager, poor*', w: 'Trên đây là thang của sách. Ghi chú thêm: *wealthy* gần như đồng nghĩa với *rich*, còn *meager* ‘ít ỏi’ thường nói về thu nhập, bữa ăn hơn là về người. Muốn nói về người, bạn có thể dùng *rich – well-off – badly off – poor*.', scl: [['rich', 'giàu'], ['wealthy', 'giàu có'], ['meager', 'ít ỏi'], ['poor', 'nghèo']] },
          { q: Q('none – all', 'không có cái nào – tất cả'), a: '*none, few/little, some (= a few/a little), half, most, almost all, all*', w: '*Few* và *little* là ít tới mức gần như không có; *a few* và *a little* là một ít, tức là có.', scl: [['none', 'không'], ['few/little', 'rất ít'], ['some', 'một ít'], ['half', 'một nửa'], ['most', 'phần lớn'], ['almost all', 'gần hết'], ['all', 'tất cả']] },
          { q: Q('possibly – certainly', 'có thể – chắc chắn'), a: '*possibly, probably, quite probably, almost certainly, certainly*', w: 'Đi từ trái sang phải, người nói càng lúc càng chắc. *Possibly* chỉ là ‘có thể’; *probably* đã là ‘nhiều khả năng’.', scl: [['possibly', 'có thể'], ['probably', 'có lẽ'], ['quite probably', 'rất có thể'], ['almost certainly', 'gần như chắc'], ['certainly', 'chắc chắn']] },
          { q: Q('never – always', 'không bao giờ – luôn luôn'), a: '*never, rarely/seldom, occasionally, sometimes, often, usually/frequently, always*', w: 'Đây là các trạng từ chỉ tần suất, xếp từ 0% (*never*) tới 100% (*always*). *Rarely* và *seldom* cùng một nấc, *usually* và *frequently* cũng vậy.', scl: [['never', 'không bao giờ'], ['rarely, seldom', 'hiếm khi'], ['occasionally', 'thỉnh thoảng'], ['sometimes', 'đôi khi'], ['often', 'hay'], ['usually, frequently', 'thường xuyên'], ['always', 'luôn luôn']] },
        ],
      }),
      ex({
        id: 'e16', no: 16, pg: '72', key: 'trang 196', type: 'choice', cols: 2, opts: BGR,
        en: 'State whether the following pairs of antonyms are binary (B), gradable (G) or relational (R).', vi: 'Các cặp trái nghĩa sau thuộc loại lưỡng phân (B), có thang độ (G) hay nghịch đảo (R)?',
        items: [
          [Q('good – bad', 'tốt – xấu'), 1, 'Giữa hai đầu còn *average* ‘trung bình’. Hỏi được *How good is it?*'],
          [Q('pass – fail', 'đỗ – trượt'), 0, 'Thi xong chỉ có hai kết quả: không đỗ là trượt, không trượt là đỗ. Không có nấc nào ở giữa.'],
          [Q('deciduous – evergreen', 'rụng lá – thường xanh'), 0, 'Hai từ chia cây ra hai nhóm: rụng lá theo mùa hoặc xanh quanh năm.'],
          [Q('expensive – cheap', 'đắt – rẻ'), 1, 'Giữa đắt và rẻ còn nhiều mức giá. So sánh được: *more expensive* ‘đắt hơn’. Hỏi mức độ được: *How expensive is it?* ‘Đắt tới mức nào?’'],
          [Q('parent – offspring', 'cha mẹ – con cái'), 2, 'Một quan hệ gọi từ hai phía: A là cha (mẹ) của B thì B là con của A. *Offspring* dùng cho cả người lẫn con vật.'],
          [Q('beautiful – ugly', 'đẹp – xấu xí'), 1, 'Không đẹp chưa chắc đã xấu xí, vì ở giữa còn bao nhiêu mức bình thường. So sánh được: *more beautiful* ‘đẹp hơn’.'],
          [Q('false – true', 'sai – đúng'), 0, 'Một câu trần thuật không đúng thì sai, không sai thì đúng. Không có nấc nào ở giữa.'],
          [Q('lessor – lessee', 'bên cho thuê – bên thuê'), 2, 'Một hợp đồng thuê, hai bên: A là *lessor* của B thì B là *lessee* của A. Đuôi *-or* chỉ người cho thuê, *-ee* chỉ người được cho thuê, giống *employer – employee* ‘chủ – người làm’.'],
          [Q('import – export', 'nhập khẩu – xuất khẩu'), 2, 'Nước A xuất khẩu gạo sang nước B thì nước B nhập khẩu gạo từ nước A.'],
          [Q('better than – worse than', 'tốt hơn – tệ hơn'), 2, 'A tốt hơn B thì B tệ hơn A. Để ý: *good – bad* có thang độ (câu 1), nhưng **cấp so sánh** của chúng lại là một cặp nghịch đảo.'],
          [Q('easy – difficult', 'dễ – khó'), 1, 'Không dễ chưa chắc đã khó. Nói được *fairly easy* ‘khá dễ’, hỏi được *How difficult is it?* ‘Khó tới mức nào?’'],
          [Q('hot – cold', 'nóng – lạnh'), 1, 'Giữa hai đầu còn *warm* ‘ấm’, *tepid* ‘âm ấm’, *cool* ‘mát’. Không nóng chưa chắc đã lạnh.'],
          [Q('legal – illegal', 'hợp pháp – bất hợp pháp'), 0, 'Việc gì không hợp pháp thì bất hợp pháp, không có mức lưng chừng. Tiền tố *il-* phủ định thẳng từ *legal*.'],
          [Q('asleep – awake', 'đang ngủ – đang thức'), 0, 'Không ngủ là thức. *Half asleep* ‘nửa thức nửa ngủ’ cũng giống *half-dead* ở mục 2.11.2.1: người nói tạm coi cặp lưỡng phân như có nấc.'],
          [Q('rude – polite', 'thô lỗ – lịch sự'), 1, 'Có nhiều mức: *rather rude* ‘hơi thô lỗ’, *very polite* ‘rất lịch sự’. Hỏi mức độ được: *How polite is she?* ‘Cô ấy lịch sự tới mức nào?’'],
          [Q('husband – wife', 'chồng – vợ'), 2, 'Một cuộc hôn nhân nhìn từ hai phía: A là chồng của B thì B là vợ của A. Thử bằng khuôn *if …, then …* đều đúng.'],
        ].map(([qq, a, why]) => ({ q: qq, a, w: why })),
      }),
      sum(
        ['Binary: no middle, no comparison, no *how*.', 'Lưỡng phân: không có nấc giữa, không so sánh, không hỏi *how*.'],
        ['Gradable: a scale with steps in between.', 'Có thang độ: một cái thang, ở giữa có nhiều nấc.'],
        ['Relational: one relationship from two sides; test it with *if …, then …*', 'Nghịch đảo: một quan hệ nhìn từ hai phía; thử bằng khuôn *if …, then …*'],
        ['We ask *how* with the unmarked member: *How tall?*', 'Khi hỏi mức độ, ta dùng từ vô trưng: *How tall?*'],
      ),
    ],
  });

  /* =============== 2.12 =============== */
  const REL = ['*binary antonymy*<small>trái nghĩa lưỡng phân</small>', '*gradable antonymy*<small>trái nghĩa có thang độ</small>', '*relational antonymy*<small>trái nghĩa nghịch đảo</small>', '*synonymy*<small>đồng nghĩa</small>', '*homonymy*<small>đồng âm đồng tự</small>', '*homophony*<small>đồng âm dị tự</small>', '*homography*<small>đồng tự</small>', '*polysemy*<small>đa nghĩa</small>'];
  const N = 'danh từ', V = 'động từ', A = 'tính từ', D = 'trạng từ';
  page({
    id: 'u2-12', nav: '2.12 Đồng âm, đồng tự', short: '2.12', en: 'Homonymy, homophony, homography', vi: 'Đồng âm đồng tự, đồng âm dị tự, đồng tự', pg: '72–78',
    blocks: [
      lead('One *bank* keeps your money. The other keeps the river in place.', 'Một *bank* giữ tiền của bạn. Một *bank* giữ dòng sông.'),
      h('2.12.1', 'Homonymy, homophony and homography', 'Phân biệt ba quan hệ', '72–73'),
      p('Take two words with different meanings and ask two questions. Are they **spelled** the same (the *written form*)? Do they **sound** the same (the *sound form*)?',
        'Lấy hai từ khác nghĩa rồi hỏi hai câu: chúng có **viết** giống nhau không (*written form*, tức chính tả)? Có **đọc** giống nhau không (*sound form*, tức phát âm)?'),
      h3('2.12.1.1', 'Homonymy', 'Đồng âm đồng tự', '72'),
      p('Homonymy is a relation in which various words have **the same form, both sound and written**, but **different meanings**. Transcriptions here are in RP.', 'Đồng âm đồng tự (*homonymy*) là quan hệ giữa những từ có **cùng hình thức, cả âm lẫn chữ**, nhưng **khác nghĩa**. Phiên âm ở đây theo giọng RP.'),
      twin([
        { w: [['bank<sub>1</sub>', 'bæŋk', N, 'a financial institution', 'ngân hàng'], ['bank<sub>2</sub>', 'bæŋk', N, 'the shore of a river', 'bờ sông']], f: '++−' },
        { w: [['bear', 'beə(r)', N, 'a large heavy animal with thick fur', 'con gấu'], ['bear<sub>1</sub>', 'beə(r)', V, 'give birth to', 'sinh con'], ['bear<sub>2</sub>', 'beə(r)', V, 'tolerate', 'chịu đựng']], f: '++−' },
      ]),
      p('RP is short for **Received Pronunciation**, the accent most announcers and newsreaders use on serious BBC channels, and the one most often recommended to foreigners who study British English (Roach 1991: 4).', 'RP là viết tắt của **Received Pronunciation**, giọng mà phần lớn phát thanh viên các kênh BBC nghiêm túc dùng, cũng là giọng hay được khuyên cho người nước ngoài học tiếng Anh Anh (Roach 1991: 4).', '72'),
      more('Âm *(r)* trong ngoặc chỉ được đọc khi từ đứng sau bắt đầu bằng nguyên âm: *a bear* {/beə/}, nhưng *a bear and a cub* {/beər/}.', { title: 'Vì sao có *(r)* trong ngoặc?' }),
      h3('2.12.1.2', 'Homophony', 'Đồng âm dị tự', '73'),
      p('Homophony is a relation in which various words **sound the same** but have different meanings **and different spellings**.', 'Đồng âm dị tự (*homophony*) là quan hệ giữa những từ **đọc giống nhau** nhưng khác nghĩa **và khác chữ viết**.'),
      twin([
        { w: [['hour', 'aʊə(r)', N, 'a twenty-fourth part of a day and night', 'giờ, một phần hai mươi tư của một ngày đêm'], ['our', 'aʊə(r)', 'tính từ sở hữu', 'belonging to us', 'của chúng ta, của chúng tôi']], f: '−+−' },
        { w: [['place', 'pleɪs', N, 'a particular area or position in space', 'nơi chốn'], ['plaice', 'pleɪs', N, 'a type of fish', 'cá bơn sao']], f: '−+−' },
      ]),
      h3('2.12.1.3', 'Homography', 'Đồng tự', '73'),
      p('Homography is a relation in which various words are **written the same** but have different meanings **and different pronunciations**.', 'Đồng tự (*homography*) là quan hệ giữa những từ **viết giống nhau** nhưng khác nghĩa **và khác cách đọc**.'),
      twin([
        { w: [['lead', 'liːd', V, 'Does this road **lead** to town?', 'Đường này có dẫn vào thị trấn không?'], ['lead', 'led', N, '**Lead** is a heavy metal.', 'Chì là một kim loại nặng.', 'led']], f: '+−−' },
        { w: [['read', 'riːd', 'động từ nguyên mẫu không *to*'.replace('*to*', '<span lang="en">to</span>'), 'the bare infinitive form', 'dạng nguyên mẫu: đọc', 'reed'], ['read', 'red', 'động từ ở quá khứ', 'the past tense form', 'dạng quá khứ: đã đọc', 'red']], f: '+−−' },
      ]),
      tip('**homo-** ‘giống’; **-nym** ‘tên’, **-phone** ‘âm’, **-graph** ‘chữ’. *Homophone*: giống **âm**. *Homograph*: giống **chữ**. *Homonym*: giống cả **tên**, tức là cả hai.', 'Nhớ theo gốc từ'),
      more('Trong [Hình thái học](#morph-u1-exb-ex10) (tr. 30–31), *homophones* được hiểu rộng hơn: cứ **đọc giống nhau mà khác nghĩa** là gọi như vậy, nên hai từ *bear* viết giống hệt nhau cũng là *homophones*. Ở cuốn này, tên gọi ấy chỉ dành cho những từ đọc giống mà **viết khác**. Khi trả lời, hãy dùng tên gọi theo cuốn đang học.', { title: 'Nếu bạn đã học Hình thái học', src: 'Tô Minh Thanh (2003: 30–31)' }),

      h('2.12.2', 'Homophones as a distinct type of homonyms', 'Có nên coi đồng âm dị tự là một loại đồng âm đồng tự?', '74–75'),
      p('The table of plus and minus signs brings five relations together: ‘+’ means the same or nearly the same, ‘−’ means different or opposite.', 'Bảng dấu cộng trừ dưới đây gom năm quan hệ lại: ‘+’ là giống hoặc gần giống, ‘−’ là khác hoặc ngược nhau.'),
      tb({ cap: 'Năm quan hệ, ba nét', pg: '74', cls: 'symt', head: ['', 'Viết<br>*written form*', 'Đọc<br>*sound form*', 'Nghĩa<br>*meaning*'], rows: [
        ['*antonymy*<br>trái nghĩa', mm, mm, mm], ['*synonymy*<br>đồng nghĩa', mm, mm, pp], ['*homonymy*<br>đồng âm đồng tự', pp, pp, mm], ['*homophony*<br>đồng âm dị tự', mm, pp, mm], ['*homography*<br>đồng tự', pp, mm, mm],
      ] }),
      w('look', {
        title: 'Ba công tắc, tám khả năng',
        sub: 'Bật **giống** hoặc **khác** cho từng nét, xem ra quan hệ gì. Bảng của sách có năm dòng; ba tổ hợp còn lại là phần bổ sung.',
        cases: {
          '−−−': { en: 'antonymy', vi: 'trái nghĩa', note: 'Với điều kiện hai nghĩa **ngược nhau**. Nếu chỉ khác nhau, như *chalk* và *cheese*, thì đó là hai từ không có quan hệ gì.', t: { w: [['hot', 'hɒt', A, '', 'nóng'], ['cold', 'kəʊld', A, '', 'lạnh']] } },
          '−−+': { en: 'synonymy', vi: 'đồng nghĩa', note: 'Hai hình thức khác hẳn nhau, một nghĩa chung.', t: { w: [['hide', 'haɪd', V, '', 'giấu'], ['conceal', 'kənˈsiːl', V, '', 'che giấu']] } },
          '++−': { en: 'homonymy', vi: 'đồng âm đồng tự', note: 'Nếu hai nghĩa có **liên quan chặt chẽ** với nhau thì đó là một từ đa nghĩa (*polysemy*, xem [mục 2.13](#sem-u2-13)).', t: { w: [['bank<sub>1</sub>', 'bæŋk', N, '', 'ngân hàng'], ['bank<sub>2</sub>', 'bæŋk', N, '', 'bờ sông']] } },
          '−+−': { en: 'homophony', vi: 'đồng âm dị tự', note: 'Nghe thì không phân biệt được, nhìn chữ mới biết.', t: { w: [['flour', 'ˈflaʊə(r)', N, '', 'bột mì'], ['flower', 'ˈflaʊə(r)', N, '', 'bông hoa']] } },
          '+−−': { en: 'homography', vi: 'đồng tự', note: 'Nhìn chữ thì không phân biệt được, đọc lên mới biết.', t: { w: [['wind', 'wɪnd', N, '', 'gió', 0], ['wind', 'waɪnd', V, '', 'lên dây (đồng hồ)', 0]] } },
          '+++': { vi: 'Vẫn là một từ', note: 'Viết giống, đọc giống, nghĩa cũng giống: không có hai từ nào để so sánh. (Ngoài sách.)' },
          '−++': { vi: 'Biến thể chính tả', note: 'Một từ, hai cách viết. (Ngoài sách.)', t: { w: [['colour', 'ˈkʌlə(r)', 'cách viết của người Anh', '', 'màu'], ['color', 'ˈkʌlə(r)', 'cách viết của người Mỹ', '', 'màu']] } },
          '+−+': { vi: 'Biến thể phát âm', note: 'Một từ, hai cách đọc. (Ngoài sách.)', t: { w: [['either', 'ˈaɪðə(r)', 'một cách đọc', '', 'một trong hai', 0], ['either', 'ˈiːðə(r)', 'cách đọc kia', '', 'một trong hai', 0]] } },
        },
      }),
      p('Textbooks do not agree on the terms. Asher and Simpson (1994: 1595) point out that homophones with different spellings are sometimes treated as **a distinct type of homonyms**, while a stricter definition keeps them out. Either way, homonyms are different words, that is, separate entries in the lexicon, and therefore “semantically distinct”.',
        'Các giáo trình không thống nhất về tên gọi. Asher và Simpson (1994: 1595) cho biết từ đồng âm dị tự đôi khi được coi là **một loại đồng âm đồng tự riêng**, nhưng theo định nghĩa chặt hơn thì chúng bị loại ra. Dù theo cách nào, đồng âm đồng tự vẫn là chuyện của những từ khác nhau, tức những mục riêng trong từ vựng, nên chúng “khác biệt về ngữ nghĩa”.', '74'),
      q('Homonyms are different words that are pronounced the same, but may or may not be spelled the same.', 'Fromkin & Rodman (1993: 129)', 'Đồng âm đồng tự là những từ khác nhau, đọc giống nhau, còn chữ viết có thể giống hoặc không.'),
      fix('Trong câu trích của Fromkin và Rodman, sách in “may or may not **spelled** the same”. Trên đây đã thêm chữ *be*.', '75'),
      p('For them *to*, *two* and *too* are homonyms, in spite of their spelling. If we follow these authors and many others, homonymy has to be **redefined**: a sense relation in which various words are written the same way **and/or** sound alike but have different meanings.',
        'Với hai tác giả này, *to*, *two* và *too* là các từ đồng âm đồng tự, dù chính tả khác nhau. Theo họ và nhiều người khác thì phải **định nghĩa lại**: đồng âm đồng tự là quan hệ giữa những từ viết giống nhau **và/hoặc** đọc giống nhau nhưng khác nghĩa.', '75'),
      tb({ cap: 'Cặp nào được gọi là *homonyms*?', pg: '72–75', cls: 'symt', head: ['Cặp từ', 'Hẹp<br>(2.12.1.1)', 'Fromkin<br>& Rodman', 'Rộng<br>(*and/or*)'], rows: [
        ['*bank – bank*<br>viết giống, đọc giống', yy, yy, yy], ['*to – two – too*<br>đọc giống, viết khác', nn, yy, yy], ['*lead – lead*<br>viết giống, đọc khác', nn, nn, yy],
      ] }),
      twin([
        { w: [['feat', 'fiːt', N, 'strength or courage', 'kỳ công'], ['feet', 'fiːt', N, 'plural of *foot*', 'những bàn chân']], f: '−+−' },
        { w: [['know', 'nəʊ', V, 'have something in one’s mind', 'biết'], ['no', 'nəʊ', 'từ hạn định', 'not any', 'không']], f: '−+−' },
        { w: [['row', 'raʊ', N, 'a quarrel', 'cuộc cãi vã', 0], ['row', 'rəʊ', N, 'a line', 'một hàng, một dãy', 'roe']], f: '+−−' },
        { w: [['wound', 'wuːnd', N, 'an injury', 'vết thương', 'woond'], ['wound', 'waʊnd', V, 'past of *wind*', 'đã lên dây, đã quấn', 0]], f: '+−−' },
      ], { cap: 'Bốn cặp minh hoạ cho định nghĩa rộng', pg: '75' }),
      tip('Trong các bài tập dưới đây, sách dùng định nghĩa **hẹp**: *homonymy* là giống cả hai, *homophony* chỉ giống âm, *homography* chỉ giống chữ.', 'Làm bài theo định nghĩa nào?'),

      ex({
        id: 'e17', no: 17, pg: '75–76', key: 'trang 197', type: 'choice', cols: 2,
        en: 'Give the phonemic transcription shared by two members of each of the given pairs of words to identify them as a pair of homophones.', vi: 'Cho biết phiên âm âm vị chung của hai từ trong mỗi cặp, để thấy chúng là cặp đồng âm dị tự.',
        note: 'Tự phiên âm trước rồi hãy chọn. Bấm loa để nghe hai từ. Câu 1 là câu mẫu của sách.',
        items: [
          ['altar', 'alter', 'bàn thờ – thay đổi', ['ˈɔːltə(r)', 'ˈæltə(r)', 'ɔːlˈtɜː(r)'], 0, 'Chữ *a* đứng trước *l* + phụ âm ở đây đọc là {/ɔː/}, giống *also*, *always*. Đuôi *-ar* và *-er* không nhấn nên đều thành {/ə(r)/}.'],
          ['beech', 'beach', 'cây dẻ gai – bãi biển', ['beɪtʃ', 'biːtʃ', 'biːʃ'], 1, '*ee* và *ea* đều cho nguyên âm dài {/iː/}, như trong *see* ‘thấy’ và *sea* ‘biển’. Âm cuối là {/tʃ/}, không phải {/ʃ/}.'],
          ['boar', 'bore', 'lợn đực, lợn rừng – làm cho chán; khoan', ['bəʊ', 'bʊə(r)', 'bɔː(r)'], 2, '*oar* và *ore* đều đọc là {/ɔː(r)/}, như trong *board* ‘tấm bảng’ và *more* ‘hơn’.'],
          ['coarse', 'course', 'thô – khoá học', ['kɔːs', 'kəʊs', 'kɜːs'], 0, '*oar* và *our* ở đây đều đọc là {/ɔː/}. Trong giọng RP, chữ *r* đứng trước phụ âm thì không đọc.'],
          ['crews', 'cruise', 'các đội – chuyến du ngoạn trên biển', ['kruːs', 'kruːz', 'kraʊz'], 1, 'Nguyên âm chung là {/uː/}. Âm cuối của cả hai là {/z/}: *-s* sau nguyên âm đọc là {/z/}, và *-ise* trong *cruise* cũng vậy.'],
          ['deer', 'dear', 'hươu nai – thân mến; đắt', ['deə(r)', 'dɜː(r)', 'dɪə(r)'], 2, '*eer* và *ear* ở đây đều cho nguyên âm đôi {/ɪə/}. Đừng lẫn với {/eə/} trong *dare* ‘dám’.'],
          ['draft', 'draught', 'bản nháp – gió lùa', ['drɑːft', 'drɔːt', 'drʌft'], 0, '*gh* trong *draught* đọc là {/f/}, giống trong *laugh* ‘cười’. Nguyên âm chung là {/ɑː/} dài.'],
          ['fare', 'fair', 'tiền vé – công bằng; hội chợ', ['fɪə(r)', 'feə(r)', 'faɪə(r)'], 1, '*are* và *air* đều cho nguyên âm đôi {/eə(r)/}, như trong *care* ‘quan tâm’ và *hair* ‘tóc’. {/fɪə(r)/} là *fear* ‘nỗi sợ’, {/faɪə(r)/} là *fire* ‘lửa’.'],
          ['flour', 'flower', 'bột mì – bông hoa', ['flɔː(r)', 'ˈfləʊə(r)', 'ˈflaʊə(r)'], 2, 'Cả hai có nguyên âm đôi {/aʊ/} của *now* ‘bây giờ’, rồi tới {/ə/}. {/flɔː(r)/} là *floor* ‘sàn nhà’.'],
          ['grate', 'great', 'nạo; vỉ lò – lớn, tuyệt vời', ['ɡreɪt', 'ɡriːt', 'ɡræt'], 0, '*Great* là một trong số ít từ có *ea* đọc là {/eɪ/}; hai từ khác là *break* ‘làm vỡ’ và *steak* ‘bít tết’.'],
          ['herd', 'heard', 'bầy – đã nghe', ['hɪəd', 'hɜːd', 'hɑːd'], 1, '*Heard* không giữ nguyên âm {/ɪə/} của *hear*, mà đổi sang {/ɜː/}, giống *bird* ‘con chim’ và *word* ‘từ’.'],
          ['knight', 'night', 'hiệp sĩ – đêm', ['knaɪt', 'nɪt', 'naɪt'], 2, 'Chữ *k* đứng đầu trước *n* thì câm, như trong *know* ‘biết’ và *knee* ‘đầu gối’. Cụm *igh* đọc là {/aɪ/}.'],
          ['nose', 'knows', 'mũi – biết', ['nəʊz', 'nəʊs', 'naʊz'], 0, 'Chữ *k* trong *knows* câm; âm cuối của cả hai từ là {/z/}.'],
          ['leek', 'leak', 'tỏi tây – rò rỉ', ['lɪk', 'liːk', 'lek'], 1, '*ee* và *ea* đều là {/iː/} dài, giống câu 2. {/lɪk/} với nguyên âm ngắn là *lick* ‘liếm’.'],
          ['maid', 'made', 'người giúp việc nữ – đã làm', ['mæd', 'maɪd', 'meɪd'], 2, '*ai* trong *maid* và *a…e* trong *made* đều cho nguyên âm đôi {/eɪ/}. {/mæd/} là *mad* ‘điên’.'],
          ['pail', 'pale', 'cái xô – tái nhợt', ['peɪl', 'pɔːl', 'pæl'], 0, 'Cùng cặp chính tả với câu 15: *ai* và *a…e* đều đọc là {/eɪ/}. {/pæl/} là *pal* ‘bạn’.'],
          ['reign', 'rain', 'trị vì – mưa', ['raɪn', 'reɪn', 'riːn'], 1, 'Chữ *g* trong *reign* câm, như trong *foreign* ‘nước ngoài’ và *sign* ‘biển báo’. *ei* và *ai* ở đây đều đọc là {/eɪ/}.'],
          ['scene', 'seen', 'cảnh – đã thấy', ['skiːn', 'sen', 'siːn'], 2, '*sc* đứng trước *e* đọc là {/s/}, như trong *scent* ‘mùi hương’. Phần còn lại của hai từ giống nhau: {/iːn/}.'],
          ['thrown', 'throne', 'đã ném – ngai vàng', ['θrəʊn', 'θraʊn', 'trəʊn'], 0, 'Cả hai mở đầu bằng {/θr/}, rồi tới nguyên âm đôi {/əʊ/}. Đọc {/θ/} thì đặt đầu lưỡi giữa hai hàm răng, đừng đọc thành {/t/}.'],
          ['whole', 'hole', 'toàn bộ – cái lỗ', ['wəʊl', 'həʊl', 'hɒl'], 1, 'Chữ *w* trong *whole* câm, như trong *who* ‘ai’ và *whose* ‘của ai’. Vì vậy không đọc là {/wəʊl/}.'],
        ].map(([x, y, vi, o, a, why]) => ({ q: `<div class="qs"><span class="en" lang="en"><b>${x}</b> ${LX.say(x)} – <b>${y}</b> ${LX.say(y)}</span><span class="vi">${vi}</span></div>`, o: o.map((z) => `{/${z}/}`), a, w: why })),
      }),
      ex({
        id: 'e18', no: 18, pg: '76–77', key: 'trang 197–198', type: 'open',
        en: 'Give the phonemic transcription shared by two members of each of the given pairs of words to identify them as a pair of homonyms.', vi: 'Cho biết phiên âm âm vị chung của hai từ trong mỗi cặp, để thấy chúng là cặp đồng âm đồng tự.',
        note: 'Sách trả lời theo một khuôn cố định, bạn nên tập viết đúng khuôn này: *Classified as two homonyms are the (từ loại) X<sub>1</sub>, which means …, and the (từ loại) X<sub>2</sub>, which means …; both being pronounced /…/ in RP.*',
        items: [
          { n: 1, w0: 'lie', a: 'Classified as two homonyms are the verb *lie*<sub>1</sub>, which means *tell lies*, and the verb *lie*<sub>2</sub>, which means *put one’s body on a horizontal surface*; both being pronounced {/laɪ/} in RP.', w: 'Câu mẫu của sách. Chia ở quá khứ thì thấy ngay đây là hai từ khác nhau: *lie – lied – lied* ‘nói dối’, *lie – lay – lain* ‘nằm’.', tw: { w: [['lie<sub>1</sub>', 'laɪ', V, 'tell lies', 'nói dối'], ['lie<sub>2</sub>', 'laɪ', V, 'put one’s body on a horizontal surface', 'nằm']], f: '++−' }, en: 'tell lies · put one’s body on a horizontal surface', vi: 'nói dối · nằm' },
          { n: 2, w0: 'bat', a: 'Classified as two homonyms are the noun *bat*<sub>1</sub>, which means *the small mouse-like animal that flies at night and feeds on fruit and insects*, and the noun *bat*<sub>2</sub>, which means *a tool for hitting in baseball*; both being pronounced {/bæt/} in RP.', w: 'Viết giống, đọc giống, nhưng con vật và cây gậy không liên quan gì với nhau, nên đây là hai từ chứ không phải một từ nhiều nghĩa.', tw: { w: [['bat<sub>1</sub>', 'bæt', N, 'the small mouse-like animal that flies at night and feeds on fruit and insects', 'con dơi'], ['bat<sub>2</sub>', 'bæt', N, 'a tool for hitting in baseball', 'gậy bóng chày']], f: '++−' }, en: 'a tool for hitting in baseball · the small mouse-like animal that flies at night and feeds on fruit and insects', vi: 'gậy bóng chày · con vật nhỏ giống chuột, bay ban đêm, ăn trái cây và côn trùng' },
          { n: 3, w0: 'too', a: 'Classified as two homonyms are the adverb *too*<sub>1</sub>, which means *more than should be*, and the adverb *too*<sub>2</sub>, which means *also*; both being pronounced {/tuː/} in RP.', w: 'Vị trí cũng khác nhau: *too hot* ‘nóng quá’, *me too* ‘tôi cũng vậy’.', tw: { w: [['too<sub>1</sub>', 'tuː', D, 'more than should be', 'quá'], ['too<sub>2</sub>', 'tuː', D, 'also', 'cũng']], f: '++−' }, en: 'more than should be · also', vi: 'quá mức nên có · cũng' },
          { n: 4, w0: 'might', a: 'Classified as two homonyms are the noun *might*, which means *great strength or power*, and the modal verb *might*, which expresses *possibility*; both being pronounced {/maɪt/} in RP.', w: 'Khác cả từ loại: một danh từ, một động từ khiếm khuyết. Vì vậy sách không cần đánh số 1, 2.', tw: { w: [['might', 'maɪt', N, 'great strength or power', 'sức mạnh, uy lực'], ['might', 'maɪt', 'động từ khiếm khuyết', 'expresses possibility', 'có lẽ, có thể']], f: '++−' }, en: 'great strength or power · expressing possibility', vi: 'sức mạnh, uy lực · diễn tả khả năng' },
          { n: 5, w0: 'bare', a: 'Classified as two homonyms are the adjective *bare*, which means *without the usual covering or protection*, and the verb *bare*, which means *uncover* or *reveal (something)*; both being pronounced {/beə(r)/} in RP.', w: 'Tính từ và động từ. Cùng cách đọc này còn có *bear* ‘con gấu’, nhưng *bear* viết khác, nên với *bare* nó chỉ là đồng âm dị tự.', tw: { w: [['bare', 'beə(r)', A, 'without the usual covering or protection', 'trần, trơ trụi'], ['bare', 'beə(r)', V, 'uncover or reveal something', 'để lộ, phơi ra']], f: '++−' }, en: 'without the usual covering or protection · uncover or reveal something', vi: 'không có lớp che phủ hay bảo vệ như thường lệ · để lộ, phơi ra' },
          { n: 6, w0: 'sound', a: 'Classified as two homonyms are the noun *sound*, which means *thing that can be heard*, and the adjective *sound*, which means *healthy* or *in good condition*; both being pronounced {/saʊnd/} in RP.', w: 'Cặp này sẽ gặp lại ở [mục 2.13](#sem-u2-13): hai từ khác gốc, tình cờ trùng hình thức.', tw: { w: [['sound', 'saʊnd', N, 'thing that can be heard', 'âm thanh'], ['sound', 'saʊnd', A, 'healthy or in good condition', 'khoẻ mạnh, lành lặn']], f: '++−' }, en: 'thing that can be heard · healthy or in good condition', vi: 'thứ nghe được · khoẻ mạnh, lành lặn' },
          { n: 7, w0: 'lead', a: 'Classified as two homonyms are the verb *lead* in *Does this road lead to town?* and the noun *lead* in *He’s the chief trouble-maker; the others just follow his lead*; both being pronounced {/liːd/} in RP.', w: 'Cả hai đều đọc là {/liːd/}. Đừng nhầm với *lead* {/led/} ‘chì’ ở mục 2.12.1.3.', tw: { w: [['lead', 'liːd', V, 'Does this road **lead** to town?', 'Đường này có dẫn vào thị trấn không?'], ['lead', 'liːd', N, 'He’s the chief trouble-maker; the others just follow his **lead**.', 'Nó là đứa đầu têu; mấy đứa kia chỉ làm theo nó.']], f: '++−' }, en: 'as in “Does this road **lead** to town?” · as in “the others just follow his **lead**”', vi: 'như trong “Đường này có dẫn vào thị trấn không?” · như trong “mấy đứa kia chỉ làm theo nó”' },
        ].map(({ w0, en, vi, ...x }) => ({ ...x, q: Q(`**${w0}** – **${w0}**`, '') + Q(en, vi) })),
      }),
      fix('Đề bài 17 và 18 in “shared **be** two members”; đúng ra là *shared **by** two members*.', '76'),
      more('Ở cặp 5 và cặp 7, hai nghĩa rõ ràng dính với nhau: động từ *bare* là làm cho *bare*; danh từ *lead* là hành động *lead*, và nó sinh ra từ động từ này vào khoảng năm 1300. Hình thái học gọi hiện tượng ấy là [chuyển loại](#morph-u4-5) (*conversion*). Vì thế có tài liệu không xếp chúng vào đồng âm đồng tự. Mục 2.13 sẽ bàn cách phân biệt.', { title: 'Cặp nào cũng là đồng âm đồng tự?', src: '[Etymonline, *lead*](https://www.etymonline.com/word/lead)' }),
      ex({
        id: 'e19', no: 19, pg: '77–78', key: 'trang 198', type: 'choice', opts: REL,
        en: 'What is the relationship between the words in the following pairs? If the words are antonyms, specify what kind of antonyms they are.', vi: 'Hai từ trong mỗi cặp có quan hệ gì? Nếu là trái nghĩa, hãy cho biết loại trái nghĩa nào.',
        note: 'Bài này ôn cả ba mục 2.10–2.12, có thêm một câu đón trước mục 2.13 (*polysemy*: một từ nhiều nghĩa liên quan với nhau). Câu 1 là câu mẫu của sách.',
        items: [
          { q: Q('true – false', 'đúng – sai'), a: 0, w: 'Không đúng là sai, không sai là đúng: hai từ loại trừ nhau và không có nấc giữa, nên là trái nghĩa **lưỡng phân**.' },
          { q: Q('gloom – darkness', 'bóng tối lờ mờ – bóng tối'), a: 3, w: 'Viết khác, đọc khác, nghĩa gần như một. Từ điển Oxford giải thích *gloom* là ‘gần như tối hẳn’ và ghi là từ văn chương, nên đây là hai từ **gần** nghĩa chứ không trùng khít.' },
          { q: Q('**dark** (a *dark* room) – **dark** (Don’t look on the *dark* side of things)', 'căn phòng tối – đừng nhìn vào mặt đen tối của sự việc'), a: 7, w: 'Nghĩa bóng ‘u ám, bi quan’ đi ra từ nghĩa đen ‘tối’. Hai nghĩa liên quan với nhau, nên đây là **một** từ đa nghĩa. (Đáp án của sách in nhầm thành *poslysemy*.)' },
          { q: Q('**wind** (The *wind* is blowing hard) – **wind** (*wind* one’s watch)', 'gió thổi mạnh – lên dây đồng hồ'), a: 6, w: 'Viết giống nhau nhưng đọc khác nhau: ‘gió’ là {/wɪnd/}, ‘lên dây’ là {/waɪnd/}. Chỉ trùng mặt chữ, nên là **đồng tự**.', tw: { w: [['wind', 'wɪnd', N, '', 'gió', 0], ['wind', 'waɪnd', V, '', 'lên dây, quấn', 0]], f: '+−−' } },
          { q: Q('deny – admit', 'phủ nhận – thừa nhận'), a: 0, w: 'Sách xếp vào lưỡng phân. Nói thật chặt thì người bị hỏi vẫn có thể im lặng, không thừa nhận cũng không phủ nhận; nhưng hai từ này không có thang độ và cũng không đối xứng, nên lưỡng phân là lựa chọn gần nhất.' },
          { q: Q('host – guest', 'chủ nhà – khách'), a: 2, w: 'Một bữa tiệc, hai vai: A là chủ nhà của B thì B là khách của A. Quan hệ nhìn từ hai phía, nên là trái nghĩa **nghịch đảo**.' },
          { q: Q('**sow** (*sow* a field with wheat) – **sow** (a female pig)', 'gieo lúa mì xuống ruộng – lợn nái'), a: 6, w: 'Viết giống nhau nhưng đọc khác nhau: ‘gieo hạt’ là {/səʊ/}, ‘lợn nái’ là {/saʊ/}. Giống câu 4, đây là **đồng tự**.', tw: { w: [['sow', 'səʊ', V, '', 'gieo hạt', 'so'], ['sow', 'saʊ', N, 'a female pig', 'lợn nái', 0]], f: '+−−' } },
          { q: Q('**pupil** (at a school) – **pupil** (of an eye)', 'học trò – con ngươi'), a: 4, w: 'Viết giống, đọc giống {/ˈpjuːpl/}, nghĩa ngày nay không còn liên quan. Bên lề: cả hai đều có gốc Latin, nghĩa ban đầu là ‘đứa trẻ’ và ‘búp bê nhỏ’, vì trong con ngươi người đối diện ta thấy hình mình bé tí ([Etymonline](https://www.etymonline.com/index.php?term=pupil)).', tw: { w: [['pupil<sub>1</sub>', 'ˈpjuːpl', N, '', 'học trò'], ['pupil<sub>2</sub>', 'ˈpjuːpl', N, '', 'con ngươi']], f: '++−' } },
          { q: Q('cheap – expensive', 'rẻ – đắt'), a: 1, w: 'Ở giữa còn nhiều mức giá; nói được *cheaper*, *How expensive is it?*' },
          { q: Q('coarse – course', 'thô – khoá học'), a: 5, w: 'Viết khác nhau nhưng đọc giống hệt nhau: {/kɔːs/}. Chỉ trùng âm, nên là **đồng âm dị tự**. Cặp này đã gặp ở bài 17, câu 4.', tw: { w: [['coarse', 'kɔːs', A, '', 'thô'], ['course', 'kɔːs', N, '', 'khoá học']], f: '−+−' } },
        ],
      }),
      sum(
        ['Homonymy: same spelling, same sound, unrelated meanings.', 'Đồng âm đồng tự: viết giống, đọc giống, nghĩa không liên quan.'],
        ['Homophony: same sound only. Homography: same spelling only.', 'Đồng âm dị tự: chỉ giống âm. Đồng tự: chỉ giống chữ.'],
        ['Some authors call all of these homonyms, so check the definition your book uses.', 'Có tác giả gọi tất cả là *homonyms*, nên hãy xem sách bạn đọc dùng định nghĩa nào.'],
      ),
    ],
  });
})();
