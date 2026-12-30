/* Section 4: Utterance meaning (2). Mục 4.2 Conversational implicature, 4.3 Conventional implicature (tr. 128–145), bài tập 36–39 */
(function () {
  const { p, lead, h, h3, cards, tip, more, fix, tb, q, w, sum, ex, ul, prs, dia, nst } = LX.B;
  const page = (o) => LX.page('sem', { unit: 'u4', crumb: 'Section 4. Nghĩa của phát ngôn', ...o });
  const Q = LX.qs, D = LX.dia, extra = 'câu hỏi thêm, ngoài sách';
  /* hàng hội thoại +> hàm ngôn; câu của người thứ hai in đậm */
  const I = (n, a, en, vi, b, en2, vi2, pen, pvi, why) => [`${a}: ‘${en}’<br>${b}: ‘**${en2}**’`, `${a}: ‘${vi}’<br>${b}: ‘${vi2}’`, '+>', pen, pvi, why || '', n];

  /* =============== 4.2 (a) =============== */
  page({
    id: 'u4-5', nav: '4.2 (a) Hàm ngôn hội thoại', short: '4.2.1–4.2.3', en: 'Conversational implicature', vi: 'Hàm ngôn hội thoại: nói một, hiểu hai', pg: '128–132',
    blocks: [
      lead('Say little, mean much.', 'Nói ít, hiểu nhiều.'),
      h('4.2.1', 'Introduction', 'Dẫn nhập', '128–129'),
      p('It is lunchtime. A woman is eating a hamburger. Another woman asks her how she likes it, and gets this answer.', 'Đang giờ ăn trưa. Một chị ăn bánh hamburger. Chị kia hỏi bánh có ngon không, và được trả lời thế này.'),
      dia([['', '(1) ‘A hamburger is a hamburger.’', '‘Hamburger thì cũng là hamburger thôi.’', 1]],
        { pg: '128', saidL: 'Câu chữ', said: ['Nothing new. The sentence is always true.', 'Chẳng có gì mới. Câu này lúc nào cũng đúng.'], meantL: 'Có thể muốn nói', meant: ['It’s nothing special.', 'Cũng thường thôi, chẳng có gì đặc biệt.'], note: 'Sách không ghi lời giải cho câu (1); phần “có thể muốn nói” là gợi ý của trang web.' }),
      p('The answer looks empty, yet the listener does not give up. She assumes that the speaker is being **co-operative** and wants to communicate something. “That something must be more than just what the words mean. It is an additional conveyed meaning, called an **implicature**” (Yule, 1996: 35).',
        'Câu trả lời nghe như chẳng nói gì, nhưng người nghe không bỏ cuộc. Chị tin rằng người kia **có ý hợp tác** và muốn truyền đạt một điều gì đó. Điều ấy phải nhiều hơn nghĩa của câu chữ. Phần nghĩa được gửi kèm thêm này gọi là **hàm ngôn** (*implicature*; Yule, 1996: 35).'),
      p('*Implicature* here is short for **conversational implicature**. (The other kind, conventional implicature, comes in [section 4.3](#sem-u4-7-h2).) The notion explains how it is possible to **mean more than what is really said**.',
        'Ở đây *implicature* là cách nói gọn của **hàm ngôn hội thoại** (*conversational implicature*). Còn một loại nữa là hàm ngôn ước định, sẽ học ở [mục 4.3](#sem-u4-7-h2). Khái niệm này giải thích vì sao người ta **muốn nói nhiều hơn điều thật sự nói ra** được.'),
      prs([I('2', 'A', 'I hope you brought the bread and the cheese.', 'Chắc bạn mang cả bánh mì lẫn phô mai rồi nhỉ?', 'B', 'Ah, I brought the bread.', 'À, tôi có mang bánh mì.', 'B did **not** bring the cheese.', 'B không mang phô mai.', 'Điều **không được nhắc tới** là điều **không được mang theo**.')],
        { cap: 'Dấu +> đọc là “hàm ý rằng”', pg: '129' }),
      more('Dấu **+>** là cách ghi quen dùng trong sách ngữ dụng học. Sách của cô Tô Minh Thanh viết đủ lời: *B’s utterance may implicate that …* Chữ *may* ‘có thể’ rất đáng nhớ: hàm ngôn là điều người nghe **suy ra**, không phải điều người nói cam đoan.', { title: 'Về dấu +>', src: '<a href="https://en.wikipedia.org/wiki/Implicature">Wikipedia: Implicature</a>' }),

      h('4.2.2', 'Definition', 'Định nghĩa', '129'),
      p('Conversational implicature promises to bridge “**the gap between what is literally said and what is conveyed**” (Levinson, 1983: 98).', 'Hàm ngôn hội thoại hứa hẹn bắc cầu qua **khoảng cách giữa điều nói ra theo câu chữ và điều được truyền đạt** (Levinson, 1983: 98).'),
      prs([
        I('3a', 'A', 'Coffee?', 'Cà phê nhé?', 'B', 'It would keep me awake all night.', 'Nó sẽ làm tôi thức trắng đêm mất.', 'B would rather **not** drink coffee.', 'B không muốn uống cà phê.'),
        I('4a', 'A', 'Have you finished the student’s evaluation form and reading list?', 'Bạn làm xong phiếu đánh giá sinh viên với danh mục sách đọc chưa?', 'B', 'I’ve done the reading list.', 'Tôi làm xong danh mục sách đọc rồi.', 'B has **not** done the evaluation form.', 'B chưa làm phiếu đánh giá.', 'Điều **không được nhắc tới** là điều **chưa làm**.'),
        I('5a', 'Phil', 'Are you going to Mark’s barbecue?', 'Bạn có đi tiệc nướng nhà Mark không?', 'Jean', 'Well, Mark’s got those dogs now.', 'À, giờ Mark nuôi mấy con chó ấy mà.', 'She is **not** going to Mark’s barbecue.', 'Jean sẽ không đi tiệc nướng nhà Mark.'),
      ], { hide: 1, pg: '129' }),

      h('4.2.3', 'Characteristics', 'Đặc điểm', '129–132'),
      h3('4.2.3.1', 'It depends on the hearer and on the context', 'Tuỳ người nghe, tuỳ ngữ cảnh', '130–131'),
      p('People may draw somewhat **different** implicatures from the same utterance. Not everyone infers from (6)a that Mike was not very keen on the dessert, or from (7)a that Mary does not like the hat.',
        'Cùng một phát ngôn, mỗi người có thể suy ra hàm ngôn **khác nhau** đôi chút. Không phải ai nghe (6)a cũng cho rằng Mike không mê món tráng miệng, hay nghe (7)a cũng cho rằng Mary không thích cái mũ.'),
      prs([
        I('6a', 'Annie', 'Was the dessert any good?', 'Món tráng miệng có ngon không?', 'Mike', 'Annie, cherry pie is cherry pie.', 'Annie này, bánh anh đào thì cũng là bánh anh đào thôi.', 'He was **not** very keen on the dessert.', 'Mike không mê món tráng miệng lắm.'),
        I('7a', 'Virginia', 'Do you like my new hat?', 'Bạn thích cái mũ mới của tôi không?', 'Mary', 'It’s pink.', 'Nó màu hồng.', 'She does **not** like the hat.', 'Mary không thích cái mũ.'),
      ], { hide: 1, pg: '130' }),
      p('Now keep the answer exactly as it is and change the situation. The implicature changes too.', 'Bây giờ giữ nguyên câu đáp và đổi tình huống. Hàm ngôn đổi theo.'),
      w('ctx', {
        title: 'Một câu đáp, hai hàm ngôn', sub: 'Chọn một câu, rồi đổi tình huống. Câu chữ không đổi, điều muốn nói thì đổi.', semL: 'Câu chữ', prL: 'Hàm ngôn',
        items: [
          { s: 'It would keep me awake all night.', vi: 'Nó sẽ làm tôi thức trắng đêm mất.', by: 'B', sem: ['That thing would stop me from sleeping.', 'Thứ ấy sẽ làm tôi mất ngủ.'], c: [
            { n: '(3)a Được mời cà phê', q: ['A', 'Coffee?', 'Cà phê nhé?'], p: ['B would rather not drink coffee.', 'B không muốn uống cà phê.'] },
            { n: '(3)b Nghe kể về một bộ phim', q: ['A', 'We went to see *The Omen* last night but it wasn’t very scary.', 'Tối qua bọn tôi xem *The Omen*, mà chẳng sợ mấy.'], p: ['B thinks *The Omen* is scary.', 'B thấy *The Omen* đáng sợ.'] }] },
          { s: 'I’ve done the reading list.', vi: 'Tôi làm xong danh mục sách đọc rồi.', by: 'B', sem: ['The reading list is finished.', 'Danh mục sách đọc đã xong.'], c: [
            { n: '(4)a Bị hỏi hai việc', q: ['A', 'Have you finished the student’s evaluation form and reading list?', 'Bạn làm xong phiếu đánh giá sinh viên với danh mục sách đọc chưa?'], p: ['B has not done the evaluation form.', 'B chưa làm phiếu đánh giá.'] },
            { n: '(4)b Được khen là trông vui', q: ['A', 'You look very pleased with yourself.', 'Trông bạn hài lòng ghê.'], p: ['B is pleased with himself because he has done the reading list.', 'B hài lòng vì đã làm xong danh mục sách đọc.'] }] },
          { s: 'Well, Mark’s got those dogs now.', vi: 'À, giờ Mark nuôi mấy con chó ấy mà.', by: 'Jean', sem: ['Mark now has some dogs.', 'Bây giờ Mark có nuôi chó.'], c: [
            { n: '(5)a Được hỏi có đi tiệc không', q: ['Phil', 'Are you going to Mark’s barbecue?', 'Bạn có đi tiệc nướng nhà Mark không?'], p: ['She is not going to Mark’s barbecue.', 'Jean sẽ không đi.'] },
            { n: '(5)b Nghe chê khu vườn', q: ['Phil', 'His garden looks awful.', 'Vườn nhà cậu ấy trông tệ quá.'], p: ['Mark’s dogs have wrecked the garden.', 'Mấy con chó của Mark đã phá nát khu vườn.'] }] },
          { s: 'Annie, cherry pie is cherry pie.', vi: 'Annie này, bánh anh đào thì cũng là bánh anh đào thôi.', by: 'Mike', sem: ['A sentence that is always true.', 'Một câu lúc nào cũng đúng.'], c: [
            { n: '(6)a Được hỏi món bánh có ngon không', q: ['Annie', 'Was the dessert any good?', 'Món tráng miệng có ngon không?'], p: ['He was not very keen on the dessert.', 'Mike không mê món tráng miệng lắm.'] },
            { n: '(6)b Được an ủi bằng bánh', q: ['Annie', 'I thought the pie would cheer you up.', 'Em tưởng cái bánh sẽ làm anh vui lên.'], p: ['It takes more than cherry pie to cheer him up.', 'Phải hơn một cái bánh anh đào thì Mike mới vui lên được.'] }] },
          { s: 'It’s pink.', vi: 'Nó màu hồng.', by: 'Mary', sem: ['The colour of the thing is pink.', 'Vật ấy có màu hồng.'], c: [
            { n: '(7)a Được hỏi về cái mũ', q: ['Virginia', 'Do you like my new hat?', 'Bạn thích cái mũ mới của tôi không?'], p: ['She does not like the hat.', 'Mary không thích cái mũ.'] },
            { n: '(7)b Được mời thịt', q: ['Virginia', 'Try the roast pork.', 'Ăn thử thịt lợn quay đi.'], p: ['She is not having the roast pork.', 'Mary không ăn thịt lợn quay.'] }] },
        ],
      }),
      prs([
        I('3b', 'A', 'We went to see *The Omen* last night but it wasn’t very scary.', 'Tối qua bọn tôi xem *The Omen*, mà chẳng sợ mấy.', 'B', 'It would keep me awake all night.', 'Nó sẽ làm tôi thức trắng đêm mất.', 'B thinks *The Omen* is scary.', 'B thấy *The Omen* (một phim kinh dị) đáng sợ.'),
        I('4b', 'A', 'You look very pleased with yourself.', 'Trông bạn hài lòng ghê.', 'B', 'I’ve done the reading list.', 'Tôi làm xong danh mục sách đọc rồi.', 'B is pleased with himself **because** he’s done the reading list.', 'B hài lòng **vì** đã làm xong danh mục sách đọc.'),
        I('5b', 'Phil', 'His garden looks awful.', 'Vườn nhà cậu ấy trông tệ quá.', 'Jean', 'Well, Mark’s got those dogs now.', 'À, giờ Mark nuôi mấy con chó ấy mà.', 'Mark’s dogs have wrecked the garden.', 'Mấy con chó của Mark đã phá nát khu vườn.'),
        I('6b', 'Annie', 'I thought the pie would cheer you up.', 'Em tưởng cái bánh sẽ làm anh vui lên.', 'Mike', 'Annie, cherry pie is cherry pie.', 'Annie này, bánh anh đào thì cũng là bánh anh đào thôi.', 'It takes **more than cherry pie** to cheer him up.', 'Phải hơn một cái bánh anh đào thì Mike mới vui lên được.'),
        I('7b', 'Virginia', 'Try the roast pork.', 'Ăn thử thịt lợn quay đi.', 'Mary', 'It’s pink.', 'Nó màu hồng.', 'She is **not** having the roast pork.', 'Mary không ăn thịt lợn quay.', 'Thịt lợn còn hồng là thịt chưa chín.'),
      ], { hide: 1, cap: 'So từng câu (b) này với câu (a) cùng số ở trên', pg: '130–131' }),
      q('Unlike presuppositions and entailments, implicatures are inferences that cannot be made in isolated utterances. They are dependent on the context of the utterance and shared knowledge between the speaker and the hearer.', 'Peccei, 1999: 30', 'Khác với tiền giả định và quan hệ kéo theo, hàm ngôn là loại suy ý không thể rút ra từ những phát ngôn đứng riêng lẻ. Chúng phụ thuộc vào ngữ cảnh của phát ngôn và vào hiểu biết chung giữa người nói với người nghe.'),
      ul(
        ['This is true only for **conversational** implicatures, not for conventional ones.', 'Điều này chỉ đúng với hàm ngôn **hội thoại**, không đúng với hàm ngôn ước định. (Chú thích 50)'],
        ['An **inference** is any conclusion that one is reasonably entitled to draw from a sentence or utterance. All entailments are inferences, but not all inferences are entailments. Implicature is another kind of inference (Hurford & Heasley, 1984: 279–280).', '**Suy ý** (*inference*) là bất cứ kết luận nào ta có lý do chính đáng để rút ra từ một câu hay một phát ngôn. Kéo theo nào cũng là suy ý, nhưng không phải suy ý nào cũng là kéo theo. Hàm ngôn là một loại suy ý khác (Hurford & Heasley, 1984: 279–280). (Chú thích 51)'],
      ),
      nst([['inference', 'suy ý', ['entailment', 'kéo theo'], ['presupposition', 'tiền giả định'], ['implicature', 'hàm ngôn']]]),

      h3('4.2.3.2', 'It can be suspended or denied', 'Có thể treo lại hoặc bác bỏ', '131–132'),
      p('A conversational implicature is communicated, not said. So the speaker can always take it back. Tell a friend *You have won five dollars* and he will understand ‘only five’. Watch what happens to that *only*.',
        'Hàm ngôn hội thoại được truyền đạt chứ không được nói ra. Vì vậy người nói luôn rút lại được. Bảo bạn mình *You have won five dollars* ‘Cậu trúng năm đô-la’ thì bạn sẽ hiểu là ‘**chỉ** năm đô’. Hãy xem chữ *chỉ* ấy ra sao.'),
      tb({ pg: '132', noth: true, head: ['Câu nói', 'Người nói làm gì', 'Hàm ngôn *only five* ‘chỉ năm đô’'], rows: [
        ['(8)a *‘You have won five dollars.’*<br>‘Cậu trúng năm đô-la.’', 'Nói bình thường', '**có**'],
        ['(8)b *‘You have **at least** won five dollars.’*<br>‘Cậu trúng **ít nhất** năm đô-la.’', '**Treo lại** (*suspend*) bằng *at least*', '**chưa chắc**: có thể nhiều hơn'],
        ['(8)c *‘You have won five dollars, **in fact, you’ve won ten!**’*<br>‘Cậu trúng năm đô-la, **mà thật ra tới mười đô!**’', '**Bác bỏ** (*deny*) bằng cách nói thêm, thường sau *in fact*', '**bị xoá**'],
        ['(8)d *‘You have won five dollars, **that’s four more than one**.’*<br>‘Cậu trúng năm đô-la, **tức là hơn một đô tới bốn đô**.’', '**Củng cố** (*reinforce*) bằng thông tin thêm', '**mạnh hơn**'],
      ] }),
      more('Sách nói gộp (8)c và (8)d là hai cách *bác bỏ* hàm ngôn. Xét theo nghĩa thì chỉ (8)c bác bỏ; (8)d làm cho ‘chỉ năm đô’ rõ hơn. Từ điển triết học Stanford cũng tách hai khả năng này: hàm ngôn hội thoại vừa **xoá được** (*cancelable*) vừa **củng cố được** (*reinforceable*).', { title: 'Xoá hay củng cố?', src: '<a href="https://plato.stanford.edu/archives/fall2006/entries/implicature/">Stanford Encyclopedia of Philosophy: Implicature</a>' }),
      h3('4.2.3.3', 'It belongs to an occasion, not to a sentence', 'Gắn với một lần nói, không gắn với câu', '132'),
      p('Implicatures are “conclusions drawn from utterances on particular occasions and not from isolated sentences” (Hurford & Heasley, 1984: 280). In this respect they resemble the **indirect illocutions** that you will meet in [section 4.4](#sem-u4-8).',
        'Hàm ngôn là **kết luận rút ra từ phát ngôn trong từng dịp cụ thể**, không phải từ câu đứng một mình (Hurford & Heasley, 1984: 280). Về mặt này, nó giống các **hành động ngôn từ gián tiếp** mà bạn sẽ gặp ở [mục 4.4](#sem-u4-8).'),
      fix('Câu (4)b sách in *I’ve done the reading **lists***, còn (4)a là *reading **list***. Đây phải là cùng một câu, nên trang này dùng *list* cho cả hai. Trang 130 in *a different **conversation** implicature*; đúng là ***conversational***. Chú thích 51 thiếu *is*: *one **is** reasonably entitled*.', '130–131'),
      sum(
        ['An implicature is meant but not said.', 'Hàm ngôn: có ý đó nhưng không nói ra.'],
        ['Same words, different situation, different implicature.', 'Cùng câu chữ, khác tình huống, khác hàm ngôn.'],
        ['The speaker can take it back without contradicting himself.', 'Người nói rút lại được mà không tự mâu thuẫn.'],
      ),
    ],
  });

  /* =============== 4.2 (b) =============== */
  const MX = ['*Quality*<small>chất</small>', '*Quantity*<small>lượng</small>', '*Relevance*<small>quan yếu</small>', '*Manner*<small>phương thức</small>'];
  const R = (n, a, en, vi, b, en2, vi2, ans, avi, why) => ({ q: D([a, `‘${en}’`, `‘${vi}’`], [b, `‘${en2}’`, `‘${vi2}’`, 1]), a: ans, w: `${avi}<br>${why}` });
  page({
    id: 'u4-6', nav: '4.2 (b) Bốn phương châm hội thoại', short: '4.2.4–4.2.5', en: 'The co-operative principle', vi: 'Nguyên tắc hợp tác và bốn phương châm hội thoại', pg: '132–142',
    blocks: [
      lead('We break the rules of conversation all the time, on purpose, and we are understood.', 'Ta cố ý phá luật nói chuyện suốt ngày, thế mà ai cũng hiểu.'),
      h('4.2.4', 'Grice’s theory of conversational implicature', 'Lý thuyết của Grice về hàm ngôn hội thoại', '132–134'),
      p('How does the hearer get from the words to the implicature? Grice (1975, 1978) answered with one principle and four maxims. The **co-operative principle** can be stated simply: “be as helpful to your hearer as you can” (Hurford & Heasley, 1984: 281). It controls the way in which a conversation may proceed (Palmer, 1981: 173).',
        'Làm sao người nghe đi từ câu chữ tới hàm ngôn? Grice (1975, 1978) trả lời bằng một nguyên tắc và bốn phương châm. **Nguyên tắc hợp tác** (*the co-operative principle*) nói gọn là: hãy giúp ích cho người nghe hết mức có thể (Hurford & Heasley, 1984: 281). Nó điều khiển cách một cuộc trò chuyện diễn ra (Palmer, 1981: 173).'),
      q('Make your contribution such as is required, at the stage at which it occurs, by the accepted purpose or direction of the talk exchange in which you are engaged.', 'The co-operative principle; Levinson, 1983: 101', 'Hãy góp phần của mình vào cuộc trò chuyện đúng như yêu cầu của giai đoạn đang diễn ra, theo mục đích hay hướng đi mà mọi người đã chấp nhận.'),
      p('The **maxims** are “guidelines for the efficient and effective use of language in conversation” (Levinson, 1983: 101).', 'Các **phương châm** (*maxims*) là lời chỉ dẫn để dùng ngôn ngữ trong hội thoại cho có hiệu quả (Levinson, 1983: 101).'),
      cards([
        { ic: 'scale', en: 'Quality', vi: 'Chất: nói thật', body: ['Try to make your contribution one that is **true**.<br>(i) Do not say what you believe to be false.<br>(ii) Do not say that for which you lack adequate evidence.', 'Hãy nói điều **đúng sự thật**.<br>(i) Đừng nói điều mình tin là sai.<br>(ii) Đừng nói điều mình không đủ bằng chứng.'] },
        { ic: 'gauge', en: 'Quantity', vi: 'Lượng: nói đủ', body: ['(i) Make your contribution **as informative as is required** for current purposes.<br>(ii) Do not make it **more informative than is required**.', '(i) Cho **đủ thông tin** mà lúc này cần.<br>(ii) Đừng cho **nhiều hơn mức cần**.'] },
        { ic: 'target', en: 'Relevance', vi: 'Quan yếu: nói đúng chuyện', body: ['Make your contribution **relevant**.', 'Nói điều **có liên quan** tới câu chuyện.'] },
        { ic: 'glasses', en: 'Manner', vi: 'Phương thức: nói rõ', body: ['Be **perspicuous**.<br>(i) Avoid obscurity.<br>(ii) Avoid ambiguity.<br>(iii) Be brief.<br>(iv) Be orderly.', 'Nói cho **sáng sủa**.<br>(i) Tránh tối nghĩa.<br>(ii) Tránh mơ hồ.<br>(iii) Ngắn gọn.<br>(iv) Có trật tự.'] },
      ], { min: 240 }),
      p('*Be perspicuous* means ‘express yourself clearly’, and *obscurity* means ‘state of being unclear’.', '*Be perspicuous* là ‘diễn đạt cho rõ ràng’, còn *obscurity* là ‘tình trạng không rõ ràng’. (Chú thích 53, 54)', '133'),
      tip('**Thật, đủ, đúng chuyện, rõ.** Bốn chữ này ứng với *Quality, Quantity, Relevance, Manner*.', 'Dễ nhớ'),
      p('In short, the participants should speak **sincerely, relevantly and clearly, while providing sufficient information** (Levinson, 1983: 102). In fact, these maxims are **not** always observed. Grice saw two ways in which an implicature may arise.',
        'Tóm lại, người tham gia trò chuyện nên nói **thật lòng, đúng chuyện, rõ ràng, và cho đủ thông tin** (Levinson, 1983: 102). Thực tế thì các phương châm này **không** phải lúc nào cũng được tuân theo. Grice thấy có hai con đường làm nảy sinh hàm ngôn.'),
      more('Các ý chính về hàm ngôn hội thoại được Grice đưa ra trong loạt bài giảng mang tên William James ở Harvard năm 1967. Khi Levinson viết sách (1983), loạt bài ấy mới chỉ in được một phần (chú thích 52 của sách). Về sau nó được in trong cuốn *Studies in the Way of Words* (1989).', { title: 'Bài giảng năm 1967', src: '<a href="https://plato.stanford.edu/archives/win2015/entries/grice/">Stanford Encyclopedia of Philosophy: Paul Grice</a>' }),
      h3('', 'One way: the speaker observes the maxims', 'Cách một: người nói tuân thủ phương châm', '134'),
      dia([['A', '(9) ‘I **am out of** petrol.’', '‘Xe tôi hết xăng rồi.’ (nói với người qua đường)'], ['B', '‘Oh; there is a garage just around the corner.’', '‘À, có trạm xăng ngay góc đường kia.’', 1]],
        { pg: '134', meantL: 'Hàm ngôn', meant: ['The garage is probably open, and A may obtain petrol there.', 'Trạm xăng chắc đang mở cửa, và A mua được xăng ở đó.'], note: 'B nói thẳng, và A chỉ việc suy thêm một bước. Nếu B biết trạm đang đóng cửa mà vẫn trả lời như thế thì B đâu có hợp tác.' }),
      h3('', 'Another way: the speaker flouts them', 'Cách hai: người nói cố ý bất chấp phương châm', '134'),
      p('The speaker breaks a maxim **deliberately and openly**, so that the hearer is bound to notice. Grice called this **flouting**.', 'Người nói phá một phương châm **cố ý và lộ liễu**, để người nghe không thể không nhận ra. Grice gọi đó là **bất chấp phương châm** (*flouting*).'),
      dia([['A', '(10) ‘Let’s get the kids something.’', '‘Mua gì cho bọn trẻ đi.’'], ['B', '‘Okay, but I veto **I-C-E C-R-E-A-M-S**.’', '‘Được, nhưng tôi phản đối món **K-E-M** nhé.’', 1]],
        { pg: '134', meantL: 'Hàm ngôn', meant: ['Don’t mention ice-cream directly in front of the kids.', 'Đừng nhắc thẳng tới kem trước mặt bọn trẻ.'], note: 'Đánh vần từng chữ thì khó hiểu hơn, tức là trái với **phương thức** (hãy nói rõ). Chính chỗ cố tình khó hiểu ấy báo cho A biết: đừng nói to từ *ice-creams*, kẻo bọn trẻ nghe thấy lại đòi (Levinson, 1983: 104–105). *Veto* là ‘phủ quyết, không cho’.' }),

      h('4.2.5', 'Classification', 'Phân loại', '134–137'),
      p('So there are two types of conversational implicature: those that come from **observing** the maxims, and those that come from **violating** them.', 'Vậy có hai loại hàm ngôn hội thoại: loại nảy sinh khi **tuân thủ** phương châm, và loại nảy sinh khi **vi phạm** phương châm.'),
      h3('4.2.5.1', 'From the observation of maxims', 'Do tuân thủ phương châm', '135'),
      dia([['Mother', '(11) ‘Have you finished your homework and put your books away?’', '‘Con làm bài xong và cất sách vở chưa?’'], ['Son', '‘I have finished my homework.’', '‘Con làm bài xong rồi.’', 1]],
        { cap: 'Phương châm về **lượng**', pg: '135', meantL: 'Hàm ngôn', meant: ['The son has **not** put his books away yet.', 'Cậu con trai **chưa** cất sách vở.'], note: 'Bị hỏi hai việc mà chỉ trả lời một. Mẹ tin rằng con cho đủ thông tin, nên hiểu việc còn lại là chưa làm.' }),
      dia([['A', '(12) ‘Can you tell me the time?’', '‘Bạn cho tôi hỏi mấy giờ rồi?’'], ['B', '‘Well, the milkman has come.’', '‘À, người giao sữa tới rồi.’', 1]],
        { cap: 'Phương châm về **tính quan yếu**', pg: '135', meantL: 'Hàm ngôn', meant: ['B does **not** know the exact time, but this may help A to work out the approximate time.', 'B **không** biết chính xác mấy giờ, nhưng cho một thông tin để A đoán được khoảng mấy giờ.'], note: 'Nghe thì như lạc đề. Nhưng A tin rằng B nói đúng chuyện, nên tìm mối liên hệ: người giao sữa thường tới vào một giờ nhất định.' }),
      h3('4.2.5.2', 'From the violation of maxims', 'Do vi phạm phương châm', '135–137'),
      dia([['A', '(13) ‘John has two PhDs.’', '‘John có hai bằng tiến sĩ.’'], ['B', '‘John has two PhDs but I don’t believe he has.’', '‘John có hai bằng tiến sĩ, nhưng tôi không tin là anh ấy có.’', 1]],
        { cap: 'Phương châm về **chất**', pg: '135–136', meantL: 'Hàm ngôn', meant: ['A should be suspicious of the true value of John’s two PhDs.', 'A nên nghi ngờ giá trị thật của hai tấm bằng tiến sĩ ấy.'], note: 'Hiểu theo câu chữ thì lời của B **bất thường về mặt ngữ dụng**. Bình thường, hễ ai khẳng định điều gì thì ta hiểu là người ấy tin điều đó. Levinson (1983: 104) gọi những suy ý nảy sinh khi phương châm được tuân thủ là *standard implicatures* ‘hàm ngôn chuẩn’ (chú thích 55). Xét ở tầng sâu hơn thì lời của B không còn bất thường, vì hàm ngôn vốn bác bỏ được.' }),
      more('Kiểu câu *p, but I don’t believe that p* được triết học gọi là **nghịch lý Moore** (*Moore’s paradox*). Ví dụ quen thuộc: *It’s raining, but I don’t believe that it is raining* ‘Trời đang mưa, nhưng tôi không tin là trời đang mưa’. Hai vế không mâu thuẫn nhau về lôgic, thế mà không ai nói vậy được.', { title: 'Nghịch lý Moore', src: '<a href="https://en.wikipedia.org/wiki/Moore%27s_paradox">Wikipedia: Moore’s paradox</a>' }),
      dia([['A', '(14) ‘Does your farm contain 400 acres?’', '‘Trang trại của ông rộng 400 mẫu Anh à?’'], ['B', '‘I don’t know that it does, and I want to know if it does.’', '‘Tôi không biết là có rộng vậy không, và tôi cũng muốn biết đây.’', 1]],
        { cap: 'Phương châm về **chất**', pg: '136', meantL: 'Hàm ngôn', meant: ['B does **not** think that the farm contains 400 acres.', 'B **không** nghĩ trang trại rộng tới 400 mẫu Anh.'], note: 'Theo sách, B cho thấy A hỏi không thật lòng: A đâu có thiếu thông tin ấy, cũng chẳng cần nó. Đã vậy thì B cũng không buộc phải nói thật. Một mẫu Anh (*acre*) là 4.050 m², tức 4.840 yard vuông (chú thích 56); 400 mẫu là khoảng 162 héc-ta.' }),
      dia([['A', '(15) ‘Where’s Bill?’', '‘Bill đâu rồi?’'], ['B', '‘There’s a yellow VW outside Sue’s house.’', '‘Có chiếc Volkswagen màu vàng đậu trước nhà Sue.’', 1]],
        { cap: 'Phương châm về **tính quan yếu** (và cả về **lượng**)', pg: '136–137', meantL: 'Hàm ngôn', meant: ['If Bill has a yellow VW, he is now in Sue’s house.', 'Nếu Bill có một chiếc Volkswagen màu vàng, thì giờ anh ấy đang ở nhà Sue.'], note: 'Theo câu chữ, B không trả lời câu hỏi. Nhưng A vẫn tin B đang hợp tác, nên tìm mối liên hệ giữa Bill và chiếc xe. Ở tầng sâu hơn, câu đáp ấy **rất** hợp tác.' }),
      more('Khoa trương (*I’m dead* ‘tôi mệt chết đi được’), ẩn dụ, nói mỉa và nói giảm ở [mục 2.8](#sem-u2-5) cũng có chung một cơ chế: điều nói ra lộ liễu là không đúng theo nghĩa đen. Vì vậy chúng thường được giải thích là **bất chấp phương châm về chất**.', { title: 'Hình thái tu từ nhìn từ Grice', src: '<a href="https://doi.org/10.1075/pbns.276.06dyn">Dynel, về các hình thái tu từ dựa trên phương châm về chất</a>' }),
      fix('Trang 132 in *Grice’ theory*; đúng là *Grice’**s***. Ở (11), sách ghi *B’s utterance*, nhưng người nói là *Son*.', '132–135'),
      w('flow', {
        title: 'Phương châm nào bị bất chấp?', sub: 'Dùng cho Exercise 37. Đọc câu đáp rồi trả lời lần lượt. Thứ tự hỏi do trang web soạn.',
        nodes: {
          a: { q: 'Hiểu theo nghĩa đen, câu đáp có **sai sự thật** một cách lộ liễu không?', en: 'Taken literally, is the answer obviously untrue?', a: [['Có', 'r:ql', '*I’m dead.*'], ['Không', 'b']] },
          b: { q: 'Câu đáp có **nhảy sang chuyện khác** không?', en: 'Does the answer jump to another topic?', a: [['Có', 'r:rl', '*There’s a yellow VW outside Sue’s house.*'], ['Không', 'c']] },
          c: { q: 'Câu đáp có **thiếu** hay **thừa** thông tin không?', en: 'Is there too little or too much information?', a: [['Có', 'r:qn', '*It is 10:44 and 35.6 seconds.*'], ['Không', 'd']] },
          d: { q: 'Câu đáp có **vòng vo, ấp úng, đánh vần**, tóm lại là khó hiểu không?', en: 'Is it roundabout, hesitant or hard to follow?', a: [['Có', 'r:mn', '*I-C-E C-R-E-A-M-S*'], ['Không', 'r:ok']] },
        },
        ends: {
          ql: ['Chất', '*Quality*', 'điều nói ra không đúng theo nghĩa đen', '*I’m dead* +> *I’m very tired*'],
          rl: ['Quan yếu', '*Relevance*', 'điều nói ra như lạc đề', '*I’ve got an exam tomorrow* +> *I’m not going to the movies*'],
          qn: ['Lượng', '*Quantity*', 'thông tin thiếu hoặc thừa', '*It is 10:44 and 35.6 seconds* +> *I was bored*'],
          mn: ['Phương thức', '*Manner*', 'nói không rõ ràng', '*I veto I-C-E C-R-E-A-M-S* +> *Don’t say it in front of the kids*'],
          ok: ['Không phương châm nào', '*Observed*', 'người nói tuân thủ cả bốn; hàm ngôn vẫn có thể nảy sinh', '*There is a garage just around the corner*'],
        },
      }),

      h('', 'Exercises 36 and 37', 'Bài tập 36 và 37', '137–142'),
      ex({
        id: 'e36', no: 36, pg: '137–140', key: 'trang 212–214', type: 'open', cols: 2,
        en: 'Write down one implicature that can be drawn from the second speaker’s response in each of the following conversations.', vi: 'Viết một hàm ngôn có thể rút ra từ câu đáp của người thứ hai trong mỗi đoạn hội thoại.',
        note: 'Câu trả lời bắt đầu bằng *His/Her utterance may implicate that …* Người khác có thể suy ra hơi khác bạn, miễn là hợp với tình huống.',
        items: [
          R(1, 'Mary', 'Did you manage to fix that leak?', 'Anh sửa được chỗ rò nước chưa?', 'Jim', 'I tried to.', 'Anh có thử rồi.', 'Jim did not fix the leak.', 'Jim chưa sửa được chỗ rò.', 'Sửa được thì anh đã nói *Yes*. Chỉ nói “có thử” là nói ít hơn điều được hỏi (lượng).'),
          R(2, 'Steve', 'What happened to your flowers?', 'Hoa của bạn bị làm sao thế?', 'Jane', '**A** dog got into the garden.', 'Có **một con chó** chui vào vườn.', 'The dog was not Jane’s, and her flowers got destroyed.', 'Đó không phải là chó của Jane, và hoa của cô đã bị phá nát.', '*A dog*, không phải *my dog*, nên là chó lạ. Và chuyện con chó chỉ ăn nhập với câu hỏi nếu nó phá hoa (quan yếu).'),
          R(3, 'Laura', 'Who used all the printer paper?', 'Ai dùng hết giấy in rồi?', 'Dick', 'I used **some** of it.', 'Tôi có dùng **một ít**.', 'Dick did not use all the paper.', 'Dick không dùng hết chỗ giấy.', '*Some* ‘một ít’ gợi ra ‘không phải tất cả’.'),
          R(4, 'Gina', 'I hear you’re always late with the rent.', 'Nghe nói anh lúc nào cũng trả tiền nhà trễ.', 'Robin', 'Well, **sometimes** I am.', 'À, **thỉnh thoảng** thôi.', 'Robin is not always late with the rent.', 'Không phải lúc nào Robin cũng trả tiền nhà trễ.', '*Sometimes* gợi ra ‘không phải luôn luôn’.'),
          R(5, 'Jenny', 'Mike and Annie should be here by now. Was their plane late?', 'Giờ này Mike với Annie phải tới rồi chứ. Máy bay trễ à?', 'Alfred', '**Possibly**.', '**Có thể**.', 'Alfred is not certain that the plane was late.', 'Alfred không chắc là máy bay trễ.', '*Possibly* yếu hơn *Yes*: biết chắc thì đã nói chắc.'),
          R(6, 'Gwen', 'This cheese looks funny. The label said not to store the cheese in the freezer.', 'Miếng phô mai này trông lạ quá. Nhãn ghi là không để trong ngăn đá mà.', 'Alvin', 'Yeah, I did see the label.', 'Ừ, tôi có đọc nhãn.', 'Alvin did not freeze the cheese.', 'Alvin không để phô mai trong ngăn đá.', 'Đã đọc lời dặn thì ắt không làm trái. Alvin gạt đi lời trách ngầm của Gwen.'),
          R(7, 'Mat', 'What’s with your mother?', 'Mẹ cậu có chuyện gì thế?', 'Bob', 'Let’s go to the garden.', 'Ra vườn đi.', 'Bob cannot talk about his mother’s problem right here.', 'Bob không tiện nói chuyện của mẹ ở ngay chỗ này.', 'Đổi sang chuyện khác đột ngột (quan yếu): có lẽ mẹ đang ở gần đó.'),
          R(8, 'Carmen', 'Did you buy the car?', 'Bạn mua chiếc xe chưa?', 'Maria', 'It cost twice as much as I thought it would.', 'Giá gấp đôi tôi tưởng.', 'Maria did not buy the car.', 'Maria không mua xe.', 'Đắt gấp đôi dự tính là lý do để không mua.'),
          R(9, 'Robert', 'Where’s the salad dressing?', 'Nước xốt trộn rau đâu rồi?', 'Gabriela', 'We’ve run out of olive oil.', 'Nhà mình hết dầu ô-liu rồi.', 'There is not any salad dressing left.', 'Không còn chút nước xốt nào.', 'Nước xốt trộn rau hay làm từ dầu ô-liu. Hết dầu thì không có nước xốt.'),
          R(10, 'Maggie', 'The bathroom’s flooded!', 'Phòng tắm ngập nước rồi!', 'Jim', '**Someone** must have left the tap on.', 'Chắc **ai đó** quên khoá vòi.', 'Jim did not leave the tap on.', 'Jim không quên khoá vòi.', 'Nếu là mình thì đã nói *I*. *Someone* gợi ra ‘không phải tôi’.'),
          R(11, 'Austin', 'Want some fudge brownies?', 'Ăn bánh brownie sô-cô-la không?', 'Jenny', 'There must be 20,000 calories there.', 'Chỗ đó chắc phải 20.000 calo.', 'Jenny does not want any fudge brownies.', 'Jenny không muốn ăn bánh.', 'Chê nhiều calo là một lý do để từ chối.'),
          R(12, 'Alice', 'Have you seen my sweater?', 'Bạn có thấy cái áo len của tôi không?', 'Max', 'There’s **a** sweater on the sofa.', 'Có **một cái** áo len trên sofa.', 'Max is not sure whether the sweater on the sofa is Alice’s.', 'Max không chắc cái áo len trên sofa có phải của Alice không.', '*A sweater*, không phải *your sweater*. Biết chắc thì đã nói *It’s on the sofa*.'),
          R(13, 'Phil’s mother', 'How did you do on these exams?', 'Mấy bài thi con làm sao?', 'Phil', 'I failed physics.', 'Con trượt môn vật lý.', 'Phil passed (did not fail) the other exams.', 'Phil đậu các môn còn lại.', 'Chỉ kể môn trượt. Môn không nhắc tới tức là không trượt (lượng).'),
          R(14, 'Paul', 'I didn’t take it.', 'Tôi không lấy nó.', 'Virginia', 'Why do you always lie?', 'Sao lúc nào anh cũng nói dối thế?', 'It is Paul who took it.', 'Chính Paul đã lấy.', 'Bảo Paul nói dối, tức là cho rằng điều ngược lại với lời Paul mới đúng.'),
          R(15, 'Tom', 'It works now.', 'Giờ nó chạy được rồi.', 'Janet', 'When did Eric fix it?', 'Eric sửa nó lúc nào thế?', 'It is Eric, not Tom, who fixed it.', 'Người sửa là Eric, không phải Tom.', 'Riêng ý ‘Eric đã sửa’ là **tiền giả định** của câu hỏi *when* ([Exercise 39, câu 6](#sem-u4-7-e39)). Ý ‘không phải Tom’ mới là hàm ngôn.'),
          R(16, 'Liza', 'I hear you’ve invited Mat and Chris.', 'Nghe nói bạn mời Mat với Chris.', 'Ed', 'I didn’t invite Mat.', 'Tôi đâu có mời Mat.', 'Ed invited Chris.', 'Ed có mời Chris.', 'Liza nhắc tới hai người mà Ed chỉ cãi lại một: nửa không cãi coi như đúng. Không mời ai thì Ed đã nói *I didn’t invite them.*'),
          R(17, 'A', 'What **are** the Nelsons like?', 'Nhà Nelson là người thế nào?', 'B', 'They **were** rich.', 'Họ **từng** giàu.', 'The Nelsons are not rich any more.', 'Nhà Nelson không còn giàu nữa.', 'Hỏi bằng hiện tại *are* mà đáp bằng quá khứ *were*.'),
          R(18, 'A', 'What is this examination in Semantics like?', 'Bài thi Ngữ nghĩa học lần này thế nào?', 'B', 'It is so easy **this time**.', '**Lần này** dễ lắm.', 'The last examination in Semantics was really difficult.', 'Bài thi Ngữ nghĩa học lần trước khó thật.', '*This time* gợi ra so sánh với lần trước.'),
          R(19, 'A', 'Did you get the milk and the eggs?', 'Bạn mua sữa với trứng chưa?', 'B', 'I got the milk.', 'Tôi mua sữa rồi.', 'He/she did not get the eggs.', 'Người ấy chưa mua trứng.', 'Giống ví dụ (2) và (11): không nhắc tới tức là chưa làm.'),
          R(20, 'A', 'Did Carmen like the party?', 'Carmen có thích bữa tiệc không?', 'B', 'She left after an hour.', 'Cô ấy về sau một tiếng.', 'Carmen did not like the party.', 'Carmen không thích bữa tiệc.', 'A hỏi có thích không, B lại kể chuyện cô ấy về sớm, nên câu trả lời nằm trong chuyện về sớm (quan yếu). Thích thì đã ở lại lâu hơn.'),
        ],
      }),
      ex({
        id: 'e37', no: 37, pg: '140–142', key: 'trang 214–215', type: 'choice', opts: MX,
        en: 'In each case below decide which maxim has not been observed and what conversational implicature might be drawn. Background information is given in square brackets.', vi: 'Mỗi trường hợp dưới đây, phương châm nào không được tuân thủ, và có thể rút ra hàm ngôn gì? Thông tin nền đặt trong ngoặc vuông.',
        note: 'Chọn phương châm trước, rồi tự nói thành lời hàm ngôn. Lời giải ghi cả hai.',
        items: [
          { q: D(['A', '‘I really like that dinner.’', '‘Tôi thích bữa tối đó ghê.’'], ['B', '‘I’m a vegetarian.’', '‘Tôi ăn chay.’', 1]), a: 2, w: 'Nghe như lạc đề. **Hàm ngôn:** nếu món chính là thịt thì B **không thích bữa tối đó**.' },
          { q: D(['A', '‘Would you like a cocktail? It’s my own invention.’', '‘Uống cocktail nhé? Tôi tự pha chế đấy.’'], ['B', '‘Well, mmm uh it’s not that we don’t drink.’', '‘Ờ, ừm, à, không phải là chúng tôi không uống được rượu…’', 1]), a: 3, w: 'Ấp úng, vòng vo, không rõ. **Hàm ngôn:** B **hơi ngại** món cocktail đó.' },
          { q: D(['A', '‘How are you?’', '‘Khoẻ không?’'], ['B', '‘I’m dead.’', '‘Tôi chết rồi.’', 1]), a: 0, w: 'Chết rồi thì sao trả lời được: rõ ràng không đúng theo nghĩa đen. **Hàm ngôn:** B **rất mệt**. Đây cũng là khoa trương ([mục 2.8](#sem-u2-7)).' },
          { q: D(['A', '‘We’re going to the movies.’', '‘Bọn tôi đi xem phim đây.’'], ['B', '‘I’ve got an exam tomorrow.’', '‘Mai tôi có bài thi.’', 1]), a: 2, w: 'Bài thi thì liên quan gì tới chuyện xem phim? **Hàm ngôn:** B **không đi** xem phim.' },
          { q: D(['A', '‘Are you going to Steve’s barbecue?’', '‘Bạn có đi tiệc nướng nhà Steve không?’'], ['B', '‘A barbecue is an outdoor party.’', '‘Tiệc nướng là tiệc ngoài trời mà.’', 1]), a: 1, w: 'Vừa thừa vừa thiếu: ai chẳng biết tiệc nướng là tiệc ngoài trời, còn câu hỏi thì không được trả lời. **Hàm ngôn:** B **có lẽ không đi**.' },
          { q: D(['Teacher', '‘What time is it?’', '[gần cuối buổi giảng] ‘Mấy giờ rồi?’'], ['Student', '‘It is 10:44 and 35.6 seconds.’', '‘Dạ 10 giờ 44 phút 35,6 giây.’', 1]), a: 1, w: 'Thông tin nhiều hơn hẳn mức cần thiết. **Hàm ngôn:** sinh viên **chán**, đang đếm từng phút chờ hết giờ.' },
          { q: D(['Policeman', '‘Is your father or your mother at home?’', '[ở cửa trước] ‘Bố hay mẹ cháu có nhà không?’'], ['Small boy', '‘Either my mother’s gone out shopping or she hasn’t.’', '[biết là bố đang ở nhà] ‘Mẹ cháu hoặc là đi mua đồ, hoặc là không ạ.’', 1]), a: 1, w: 'Cậu bé cho thiếu thông tin: **không nhắc gì tới bố**, trong khi bố đang ở nhà. Câu *hoặc có hoặc không* thì lúc nào cũng đúng, nên chẳng cho biết gì.' },
          { q: D(['Mother', '‘Now tell me the truth. Who put the ferret in the bathtub?’', '‘Nói thật cho mẹ biết. Ai bỏ con chồn vào bồn tắm?’'], ['Son', '‘Someone put it there.’', '[biết ai làm] ‘Có người bỏ nó vào đó.’', 1]), a: [0, 1], w: 'Đáp án của sách là **chất**: cậu bé biết ai làm mà không chịu nói ra. **Hàm ngôn:** **không phải cậu** bỏ con chồn vào bồn tắm. Ghi chú thêm: *Someone put it there* là một câu đúng sự thật, chỉ nói thiếu, nên cũng có thể xếp vào **lượng** như câu 7. Trang này chấp nhận cả hai.' },
        ],
      }),
      fix('Ở câu 8 của Exercise 36, người nói là *Maria* nhưng chỗ trống ghi *Patricia’s utterance*.', '138'),
    ],
  });

  /* =============== 4.2.6 và 4.3 =============== */
  const PI = ['P: *presupposition*<small>tiền giả định</small>', 'I: *implicature*<small>hàm ngôn</small>'];
  const J = (l, inf, ivi, a, why) => ({ q: D(...l) + Q(`(${inf})`, ivi), a, w: why });
  page({
    id: 'u4-7', nav: '4.2 (c), 4.3 Tiền giả định hay hàm ngôn?', short: '4.2.6–4.3', en: 'Presupposition or implicature?', vi: 'Phân biệt tiền giả định với hàm ngôn; hàm ngôn ước định', pg: '142–145',
    blocks: [
      lead('One comes before the utterance, the other after it.', 'Một cái có trước lời nói, một cái có sau.'),
      h('4.2.6', 'Presupposition versus conversational implicature', 'Phân biệt tiền giả định với hàm ngôn hội thoại', '142–144'),
      p('A **presupposition** is “anything the speaker assumes to be true **before** making the utterance” (Peccei, 1999: 19). A **conversational implicature** is an inference, an additional unstated meaning, drawn from a conversation.',
        '**Tiền giả định** là bất cứ điều gì người nói coi là đúng **trước khi** nói ra phát ngôn (Peccei, 1999: 19). **Hàm ngôn hội thoại** là một điều suy ra, một phần nghĩa thêm không nói ra, rút ra từ cuộc trò chuyện.'),
      p('One conversation can contain both.', 'Trong một cuộc trò chuyện có thể có cả hai.'),
      dia([['A', '(1) ‘What happened to **my calculator**?’', '‘Máy tính của tôi bị sao thế này?’'], ['B', '‘Someone used it this morning.’', '‘Sáng nay có người dùng nó.’', 1]],
        { pg: '142', saidL: 'Câu của A tiền giả định', said: ['A has a calculator, and it worked well before.', 'A có một cái máy tính, và trước đó nó chạy tốt.'], meantL: 'Câu của B hàm ý', meant: ['It is not B who broke the calculator.', 'B không phải là người làm hỏng máy.'] }),
      dia([['A', '(2) ‘Will **your brother** go to **the conference** this afternoon?’', '‘Chiều nay anh của bạn có đi dự hội nghị không?’'], ['B', '‘He’s gone to Hanoi.’', '‘Anh ấy đi Hà Nội rồi.’', 1]],
        { pg: '142–143', saidL: 'Câu của A tiền giả định', said: ['B has a brother, and there will be a conference this afternoon.', 'B có anh trai, và chiều nay có một hội nghị.'], meantL: 'Câu của B hàm ý', meant: ['B’s brother will not go to the conference.', 'Anh của B sẽ không đi dự hội nghị.'] }),
      tb({ cap: 'Ba điểm khác nhau chính', pg: '143', head: ['', '**Tiền giả định** *presupposition*', '**Hàm ngôn hội thoại** *conversational implicature*'], rows: [
        ['Tính chất', 'thẳng hơn, **khách quan** hơn', 'ít thẳng hơn, **chủ quan**, tuỳ từng người hơn'],
        ['Khi nào suy ra', 'dễ suy ra **trước khi** phát ngôn được nói ra', '**sau khi** cuộc trò chuyện kết thúc, từ việc tuân thủ hoặc vi phạm một hay nhiều phương châm'],
        ['Ví dụ', '*‘Is the Pope Catholic?’*<br>‘Giáo hoàng có theo Công giáo không?’<br>>> *The Pope does exist in the world.*<br>Trên đời có Giáo hoàng.', 'A: *‘Do you like apples?’* ‘Bạn thích táo không?’<br>B: *‘Is the Pope Catholic?’*<br>+> *B does like apples.*<br>B rất thích táo.'],
      ] }),
      more('*Is the Pope Catholic?* là câu hỏi tu từ quen miệng của người nói tiếng Anh, dùng thay cho một tiếng “có” thật mạnh: chuyện hiển nhiên như thế mà còn hỏi. Nhờ biết điều đó, A hiểu ngay là B thích táo.', { title: 'Is the Pope Catholic?', src: '<a href="https://en.wikipedia.org/wiki/Is_the_Pope_Catholic">Wikipedia</a>' }),
      w('flow', {
        title: 'P hay I?', sub: 'Hai câu hỏi, đủ để làm Exercise 38 và 39. Thứ tự hỏi do trang web soạn.',
        nodes: {
          a: { q: 'Che câu của người kia đi, chỉ để lại câu nói này. Điều trong ngoặc có **còn suy ra được** không?', en: 'Cover the other speaker’s line. Can you still draw the inference?', a: [['Không, phải biết câu trước', 'r:i', '*Has the kitchen been painted?* – *Tom’s away.*'], ['Còn', 'b']] },
          b: { q: 'Có một **từ hay cấu trúc** gợi ra nó không: *my, the*, từ để hỏi, *managed, discovered*…?', en: 'Is there a word or a structure that triggers it?', a: [['Có', 'r:p', '***My** girlfriend lives in Boston.*'], ['Không', 'r:i']] },
        },
        ends: {
          p: ['P: tiền giả định', '*Presupposition*', 'gắn với từ ngữ và cấu trúc, không cần tới câu trước', '*My girlfriend lives in Boston* >> *I have a girlfriend*'],
          i: ['I: hàm ngôn', '*Implicature*', 'phải nhờ tới tình huống và các phương châm', '*He’s bought a ring* +> *John is engaged*'],
        },
      }),
      ex({
        id: 'e38', no: 38, pg: '143–144', key: 'trang 215', type: 'choice', cols: 2, opts: PI,
        en: 'In each of the following decide whether the inference in brackets is a presupposition (P) or an implicature (I) derived from the underlined utterance.', vi: 'Điều suy ra đặt trong ngoặc là tiền giả định (P) hay hàm ngôn (I) của câu được đánh dấu?',
        note: 'Câu được gạch chân trong sách là câu của người thứ hai, ở đây có viền đậm.',
        items: [
          J([['A', '‘My girlfriend lives in New York.’', '‘Bạn gái tôi sống ở New York.’'], ['B', '‘My girlfriend lives in Boston.’', '‘Bạn gái tôi sống ở Boston.’', 1]], 'I have a girlfriend.', 'Tôi có bạn gái.', 0, '*My girlfriend* là cụm danh từ sở hữu: nói ra tức là coi như đã có bạn gái. Đây là tiền giả định tồn tại, chỉ nhìn câu của B là thấy.'),
          J([['A', '‘What?’', '‘Gì cơ?’'], ['B', '‘Why are you laughing at me?’', '‘Sao bạn cười tôi?’', 1]], 'You are laughing at me.', 'Bạn đang cười tôi.', 0, 'Câu hỏi *why* chỉ hỏi lý do, còn chuyện đang cười thì coi là có thật: tiền giả định cấu trúc.'),
          J([['A', '‘Why is she eating those?’', '‘Sao con bé lại ăn mấy thứ đó?’'], ['B', '‘Her father didn’t give her any supper.’', '‘Bố nó không cho nó ăn tối.’', 1]], 'She didn’t have any supper.', 'Con bé chưa được ăn tối.', 1, 'Bố không cho ăn thì người khác vẫn có thể cho. Phải có câu hỏi của A, ta mới suy ra là con bé nhịn đói.'),
          J([['A', '‘Is John engaged?’', '‘John đính hôn rồi à?’'], ['B', '‘He’s bought a ring.’', '‘Anh ấy mua nhẫn rồi.’', 1]], 'John is engaged.', 'John đã đính hôn.', 1, 'Mua nhẫn thì chưa chắc đã đính hôn. Nhờ câu hỏi của A mới suy ra được.'),
          J([['A', '‘You look pleased.’', '‘Trông bạn vui thế.’'], ['B', '‘I managed to pass the exam.’', '‘Tôi xoay xở đậu được kỳ thi rồi.’', 1]], 'I tried to pass the exam.', 'Tôi đã cố thi đậu.', 0, '*Managed*: tiền giả định từ vựng, có cố thì mới nói là làm được.'),
          J([['A', '‘Did you finish that report?’', '‘Bạn viết xong báo cáo chưa?’'], ['B', '‘I started it.’', '‘Tôi bắt đầu rồi.’', 1]], 'I didn’t finish it.', 'Tôi chưa viết xong.', 1, 'Được hỏi *xong chưa* mà đáp *bắt đầu rồi*: nói ít hơn điều được hỏi (lượng).'),
          J([['Paul', '‘I didn’t take it.’', '‘Tôi không lấy nó.’'], ['Virginia', '‘Why do you always lie?’', '‘Sao lúc nào anh cũng nói dối thế?’', 1]], 'You always lie.', 'Lúc nào anh cũng nói dối.', 0, 'Câu hỏi *why*: tiền giả định cấu trúc. So với [Exercise 36, câu 14](#sem-u4-6-e36): *Paul took it* thì lại là hàm ngôn.'),
        ],
      }),
      ex({
        id: 'e39', no: 39, pg: '144–145', key: 'trang 215', type: 'choice', cols: 2, opts: PI,
        en: 'In each of the following decide whether the inference in brackets is a presupposition (P) or an implicature (I).', vi: 'Điều suy ra đặt trong ngoặc là tiền giả định (P) hay hàm ngôn (I)?',
        items: [
          J([['A', '‘What’s with Jean?’', '‘Jean sao thế?’'], ['B', '‘She discovered that her central heating is broken.’', '‘Cô ấy phát hiện hệ thống sưởi bị hỏng.’']], 'Her central heating is broken.', 'Hệ thống sưởi của cô ấy bị hỏng.', 0, '*Discover* ‘phát hiện’ chỉ đi với điều có thật, như *realize*: tiền giả định hàm thực.'),
          J([['A', '‘How do you like your bath?’', '‘Bạn thích nước tắm thế nào?’'], ['B', '‘Warm.’', '‘Ấm.’']], 'I don’t like it hot.', 'Tôi không thích nước nóng.', 1, 'Thích nóng thì đã nói *hot*. Từ *warm* gợi ra ‘không tới mức nóng’ (lượng).'),
          J([['A', '‘What do you think of this necklace and bracelet?’', '‘Bạn thấy sợi dây chuyền với chiếc vòng tay này thế nào?’'], ['B', '‘The bracelet is beautiful.’', '‘Chiếc vòng tay đẹp.’']], 'The necklace is not beautiful.', 'Sợi dây chuyền không đẹp.', 1, 'Hỏi hai món mà chỉ khen một. Món không nhắc tới là món không đẹp.'),
          J([['A', '‘Has the kitchen been painted?’', '‘Bếp sơn chưa?’'], ['B', '‘Tom’s away.’', '‘Tom đi vắng.’']], 'No.', 'Chưa.', 1, 'Như thể lạc đề (quan yếu): Tom là người lo việc sơn, Tom đi vắng thì bếp chưa sơn.'),
          J([['A', '‘How come Mary’s all dressed up?’', '‘Sao Mary ăn diện thế?’'], ['B', '‘We’re going to the D-E-N-T-I-S-T.’', '‘Bọn mình đi khám N-H-A S-Ĩ.’']], 'Mary hates the dentist.', 'Mary ghét đi nha sĩ.', 1, 'Đánh vần để Mary khỏi hiểu (phương thức), giống ví dụ *I-C-E C-R-E-A-M-S*.'),
          J([['A', '‘It works now.’', '‘Giờ nó chạy được rồi.’'], ['B', '‘When did Eric fix it?’', '‘Eric sửa nó lúc nào thế?’']], 'Eric fixed it.', 'Eric đã sửa nó.', 0, 'Câu hỏi *when* chỉ hỏi thời điểm, còn việc Eric sửa thì coi là có thật: tiền giả định cấu trúc.'),
        ],
      }),
      fix('Ở câu 5 của Exercise 39, câu hỏi của A thiếu dấu nháy đóng.', '144'),

      h('4.3', 'Conventional implicature', 'Hàm ngôn ước định', '145'),
      p('Conventional implicatures do **not** have to occur in conversation and do **not** depend on special contexts. Rather like lexical presuppositions, they are associated with **specific words**, and arise whenever those words are used (Yule, 1996: 45). Among these words are *but, even, yet* and *and*.',
        'Hàm ngôn **ước định** (*conventional implicature*) **không** cần có cuộc trò chuyện, cũng **không** cần ngữ cảnh đặc biệt. Khá giống tiền giả định từ vựng, nó gắn với **một số từ nhất định**: hễ dùng những từ ấy là có (Yule, 1996: 45). Trong số đó có *but* ‘nhưng’, *even* ‘ngay cả’, *yet* ‘vẫn chưa’ và *and* ‘và’.'),
      prs([
        ['‘Linda suggested black, **but** I chose white.’', '‘Linda gợi ý màu đen, **nhưng** tôi chọn màu trắng.’', '+>', 'What the speaker did is **in contrast to** what was suggested.', 'Việc người nói làm **trái với** điều được gợi ý.', '', 1],
        ['‘**Even** John came to the party.’', '‘**Ngay cả** John cũng tới dự tiệc.’', '+>', 'John came, **contrary to** the speaker’s expectation.', '**Trái với** điều người nói chờ đợi, John đã tới.', '', 2],
        ['‘Jenny isn’t here **yet**.’', '‘Jenny **vẫn chưa** tới.’', '+>', 'The speaker **expects** that Jenny should be there by then.', 'Người nói **chờ đợi** Jenny đã phải có mặt lúc đó.', '', 3],
        ['‘She put on her clothes **and** left the house.’', '‘Cô ấy mặc đồ **và** ra khỏi nhà.’', '+>', 'There are two actions occurring **in sequence**, one after another.', 'Có hai việc xảy ra **nối tiếp**, việc trước rồi tới việc sau.', '', 4],
      ], { hide: 1, cap: 'Bốn từ, bốn hàm ngôn', pg: '145' }),
      fix('Câu (4) sách in *there are two **action***; đúng là *two **actions***.', '145'),
      more('Khác với hàm ngôn hội thoại, hàm ngôn ước định khó mà rút lại. Nói *Even John came to the party, but I was expecting him* thì nghe chỏi ngay. Theo từ điển triết học Stanford, **xoá được** và **củng cố được** là hai tính chất chỉ hàm ngôn hội thoại mới có.', { title: 'Rút lại được không?', src: '<a href="https://plato.stanford.edu/archives/fall2006/entries/implicature/">Stanford Encyclopedia of Philosophy: Implicature</a>' }),

      h('', 'Four ways of saying more than the words', 'Bốn kiểu nói nhiều hơn câu chữ'),
      tb({ cap: 'Bảng do trang web soạn, gom lại từ mục 3.4, 4.1, 4.2 và 4.3', head: ['Loại', 'Dựa vào đâu', 'Cần ngữ cảnh?', 'Ví dụ'], rows: [
        ['**Kéo theo** ⇒<br>*entailment*', 'nghĩa của câu', 'không', '*Alfred saw a bear* ⇒ *Alfred saw an animal*<br>Alfred thấy một con gấu ⇒ Alfred thấy một con vật'],
        ['**Tiền giả định** >><br>*presupposition*', 'từ ngữ và cấu trúc ngữ pháp', 'rất ít hoặc không', '*What happened to my calculator?* >> *I have a calculator*<br>Máy tính của tôi bị sao thế? >> Tôi có một cái máy tính'],
        ['**Hàm ngôn hội thoại** +><br>*conversational implicature*', 'nguyên tắc hợp tác và bốn phương châm', '**có**', '*Someone used it this morning* +> *It wasn’t me*<br>Sáng nay có ai đó dùng rồi +> Không phải tôi'],
        ['**Hàm ngôn ước định** +><br>*conventional implicature*', 'một số từ: *but* nhưng, *even* ngay cả, *yet* vẫn chưa, *and* và…', 'không', '*Even John came* +> *We didn’t expect him*<br>Đến John cũng tới +> Không ngờ anh ấy tới'],
      ] }),
      ex({
        id: 'q14', title: 'Tự kiểm tra: loại nào trong bốn?', own: extra, type: 'choice', cols: 2, opts: ['*Entailment*<small>kéo theo</small>', '*Presupposition*<small>tiền giả định</small>', '*Conversational implicature*<small>hàm ngôn hội thoại</small>', '*Conventional implicature*<small>hàm ngôn ước định</small>'],
        en: 'What kind of extra meaning is the sentence in brackets?', vi: 'Câu trong ngoặc là loại nghĩa thêm nào?',
        items: [
          { q: Q('‘My bike was stolen.’', '‘Xe đạp của tôi bị lấy cắp.’') + Q('(I had a bike.)', 'Tôi có một chiếc xe đạp.'), a: 1, w: '*My bike*: cụm sở hữu. Nói ‘Xe đạp của tôi **không** bị lấy cắp’ thì tôi vẫn có xe.' },
          { q: Q('‘The cat killed a mouse.’', '‘Con mèo giết một con chuột.’') + Q('(A mouse died.)', 'Một con chuột chết.'), a: 0, w: 'Câu trước đúng thì câu sau ắt đúng. Đổi sang phủ định thì điều này mất.' },
          { q: D(['A', '‘Are you hungry?’', '‘Bạn đói chưa?’'], ['B', '‘I’ve just had lunch.’', '‘Tôi vừa ăn trưa xong.’', 1]) + Q('(I’m not hungry.)', 'Tôi không đói.'), a: 2, w: 'Phải có câu hỏi của A mới suy ra được. Và rút lại được: ‘…nhưng tôi vẫn đói.’' },
          { q: Q('‘**Even** Tú failed the test.’', '‘Ngay cả Tú cũng thi trượt.’') + Q('(We expected Tú to pass.)', 'Ai cũng nghĩ Tú sẽ đậu.'), a: 3, w: '*Even* gợi ra điều trái với chờ đợi. Không cần cuộc trò chuyện nào cả.' },
          { q: D(['A', '‘Did you read the whole book?’', '‘Bạn đọc hết cuốn sách chưa?’'], ['B', '‘I read the first chapter.’', '‘Tôi đọc chương một rồi.’', 1]) + Q('(I didn’t read the whole book.)', 'Tôi chưa đọc hết.'), a: 2, w: 'B chỉ nhắc tới chương một, ít hơn điều được hỏi: phương châm về **lượng**. Đọc hết thì B đã nói là đọc hết.' },
          { q: Q('‘The room is small **but** comfortable.’', '‘Căn phòng nhỏ **nhưng** dễ chịu.’') + Q('(Small rooms are usually not comfortable.)', 'Phòng nhỏ thường không dễ chịu.'), a: 3, w: '*But* ‘nhưng’ tự nó gợi ra thế tương phản: đã nhỏ thì thường khó mà dễ chịu. Thay bằng *and* ‘và’ thì ý này mất.' },
        ],
      }),
      sum(
        ['Presupposition: before speaking, tied to words. Implicature: after the conversation, tied to the situation.', 'Tiền giả định: có trước khi nói, gắn với câu chữ. Hàm ngôn: có sau cuộc trò chuyện, gắn với tình huống.'],
        ['Conventional implicature needs no conversation, only a word such as *but* or *even*.', 'Hàm ngôn ước định không cần cuộc trò chuyện, chỉ cần một từ như *but* hay *even*.'],
      ),
    ],
  });
})();
