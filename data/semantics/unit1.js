/* Section 1: Introduction (tr. 9–11) */
(function () {
  const { p, lead, h, cards, tip, more, ul, tb, q, dia, w, sum, eq, ex, html, map } = LX.B;
  const page = (o) => LX.page('sem', { unit: 'u1', crumb: 'Section 1. Dẫn nhập', ...o });

  page({
    id: 'u1-1', nav: '1.1–1.2 Ngữ nghĩa học là gì?', short: '1.1–1.2', en: 'What is semantics?', vi: 'Ngữ nghĩa học là gì?', pg: '9–11',
    blocks: [
      lead('Semantics is a branch of linguistics which deals with meaning.', 'Ngữ nghĩa học là một ngành của ngôn ngữ học, chuyên nghiên cứu về ý nghĩa.'),

      h('1.1', 'Where semantics stands', 'Vị trí của ngữ nghĩa học', '9'),
      p('To see what that definition covers, start from the whole of linguistics. The book divides it into **three main branches**: syntax, semantics and pragmatics.',
        'Muốn hiểu định nghĩa ấy bao gồm những gì, hãy bắt đầu từ toàn bộ ngôn ngữ học. Sách chia ngành này thành **ba nhánh chính**: cú pháp học, ngữ nghĩa học và ngữ dụng học.'),
      map('Ba nhánh chính của ngôn ngữ học, theo sách', { en: 'Linguistics', vi: 'Ngôn ngữ học', kids: [
        { k: 'p', en: 'Syntax', vi: 'Cú pháp học (hiểu rộng): nghiên cứu ngữ pháp', x: 'phonology, morphology, syntax, textual grammar' },
        { k: 'b', en: 'Semantics', vi: 'Ngữ nghĩa học: nghĩa trong ngôn ngữ', x: 'what language means' },
        { k: 'd', en: 'Pragmatics', vi: 'Ngữ dụng học: nghĩa trong ngữ cảnh', x: 'what people mean by the language they use' },
      ] }),
      more('Sách dùng chữ *syntax* theo nghĩa rộng, gần như “toàn bộ ngữ pháp”, nên xếp cả âm vị học và hình thái học vào đó. Nhiều giáo trình nhập môn khác xem ngữ âm học, âm vị học, hình thái học, cú pháp học, ngữ nghĩa học và ngữ dụng học là những ngành ngang hàng nhau. Hai cách chia không trái nhau: chúng chỉ gom nhóm khác nhau. Khi đi thi, hãy nói rõ bạn theo cách chia nào.', { title: 'Vì sao âm vị học lại nằm trong “syntax”?' }),
      p('Semantics and pragmatics both deal with meaning, which is why this course, although it is a semantics course, also covers part of pragmatics. The two are closely related, but they ask different questions.',
        'Ngữ nghĩa học và ngữ dụng học cùng nghiên cứu nghĩa. Vì vậy giáo trình này, dù mang tên ngữ nghĩa học, vẫn bàn tới một phần của ngữ dụng học. Hai ngành gần nhau nhưng đặt hai câu hỏi khác nhau.'),
      cards([
        { ic: 'book-open', en: 'Semantic meaning', vi: 'Nghĩa ngữ nghĩa', body: ['It is **context-free**: it stays the same whoever speaks and wherever. Ask: *What do these words mean?*', '**Không phụ thuộc ngữ cảnh**: ai nói, nói ở đâu, nghĩa vẫn vậy. Câu hỏi: những từ này nghĩa là gì?'] },
        { ic: 'message-circle', en: 'Pragmatic meaning', vi: 'Nghĩa ngữ dụng', body: ['It is **context-dependent**: it changes with the situation. Ask: *What does this person mean by saying them?*', '**Phụ thuộc ngữ cảnh**: tình huống đổi thì nghĩa đổi. Câu hỏi: người này nói vậy là muốn nói gì?'] },
      ], { min: 260 }),

      h('', 'Two everyday conversations', 'Hai cuộc trò chuyện thường ngày', '9–10'),
      dia([['A', 'Would you like a piece of cake?', 'Bạn ăn một miếng bánh nhé?'], ['B', 'I’m on a diet.', 'Tớ đang ăn kiêng.', 1]], {
        cap: '(1) Mời bánh', pg: '9–10',
        saidL: 'Nghĩa ngữ nghĩa', said: ['I want to lose weight by eating the food which is not rich in fat, sugar, etc.', 'Tôi muốn giảm cân bằng cách ăn những món không nhiều chất béo, đường, v.v.'],
        meantL: 'Nghĩa ngữ dụng', meant: ['I don’t want any piece of cake. / I’m afraid that I have to refuse your invitation.', 'Tôi không ăn bánh đâu. / Tôi e là phải từ chối lời mời của bạn.'],
      }),
      dia([['Tom', 'Do you like the wine I picked out?', 'Em có thích chai vang anh chọn không?'], ['Gina', 'It’s Italian, isn’t it?', 'Vang Ý phải không anh?', 1]], {
        cap: '(2) Hỏi về rượu', pg: '10',
        saidL: 'Nghĩa ngữ nghĩa', said: ['Is it right that the wine is made in Italy?', 'Có đúng là rượu này sản xuất ở Ý không?'],
        meantL: 'Nghĩa ngữ dụng', meant: ['I don’t like the wine you picked out.', 'Em không thích chai vang anh chọn.'],
        note: 'Tom hỏi “có thích không”, Gina lại hỏi về nơi sản xuất. Chính việc lảng sang chuyện khác cho Tom hiểu câu trả lời là “không”.',
      }),
      w('ctx', {
        title: 'Giữ nguyên câu nói, đổi tình huống',
        sub: 'Ô viền liền đứng yên. Ô viền đứt thay đổi mỗi lần bạn chọn một tình huống khác.',
        items: [
          { s: 'I’m on a diet.', vi: 'Tớ đang ăn kiêng.', sem: ['I want to lose weight by eating the food which is not rich in fat, sugar, etc.', 'Tôi muốn giảm cân bằng cách ăn những món không nhiều chất béo, đường, v.v.'], c: [
            { n: 'Được mời bánh', q: ['A', 'Would you like a piece of cake?', 'Bạn ăn một miếng bánh nhé?'], p: ['I don’t want any piece of cake.', 'Tôi không ăn bánh đâu.'] },
            { n: 'Bị hỏi vì sao gọi xa-lát', q: ['A', 'Why did you only order a salad?', 'Sao bạn chỉ gọi mỗi xa-lát?'], p: ['That is the reason I ordered a salad.', 'Đó là lý do tôi chỉ gọi xa-lát.'], x: 1 },
            { n: 'Được khen gầy đi', q: ['A', 'You look slimmer these days!', 'Dạo này trông bạn thon hẳn ra!'], p: ['You are right; it is working.', 'Bạn nói đúng đấy, ăn kiêng có kết quả rồi.'], x: 1 },
          ] },
          { s: 'It’s Italian, isn’t it?', vi: 'Vang Ý phải không anh?', by: 'Gina', sem: ['Is it right that the wine is made in Italy?', 'Có đúng là rượu này sản xuất ở Ý không?'], c: [
            { n: 'Tom hỏi có thích không', q: ['Tom', 'Do you like the wine I picked out?', 'Em có thích chai vang anh chọn không?'], p: ['I don’t like the wine you picked out.', 'Em không thích chai vang anh chọn.'] },
            { n: 'Tom đố đoán xuất xứ', q: ['Tom', 'Guess where this wine comes from.', 'Đố em biết vang này của nước nào.'], p: ['My guess is Italy.', 'Em đoán là của Ý.'], x: 1 },
          ] },
        ],
      }),
      tip('**Ngữ nghĩa** = nghĩa **trong từ điển**, mang đi đâu cũng vậy. **Ngữ dụng** = nghĩa **trong tình huống**, phải biết ai đang nói với ai, để làm gì.', 'Phân biệt trong mười giây'),

      h('1.2', 'What semantics may include', 'Ngữ nghĩa học bao gồm những gì', '10–11'),
      q('Semantics is a technical term used to refer to the study of meaning, and since meaning is part of language, semantics is part of linguistics. Unfortunately, ‘meaning’ covers a variety of aspects of language, there is no general agreement about the nature of meaning, what aspects of it may properly be included in semantics, or the way in which it should be described.', 'Palmer (1981: 1)',
        'Ngữ nghĩa học là thuật ngữ chỉ việc nghiên cứu ý nghĩa; và vì ý nghĩa là một phần của ngôn ngữ nên ngữ nghĩa học là một phần của ngôn ngữ học. Tiếc rằng ‘ý nghĩa’ bao trùm nhiều bình diện khác nhau, và người ta chưa thống nhất về bản chất của nó, về việc bình diện nào nên thuộc ngữ nghĩa học, cũng như về cách miêu tả nó.'),
      p('Because there is no general agreement, the book limits itself to **three aspects** that most authors accept: **word meaning** (more precisely *lexical meaning*), **sentence meaning** and **utterance meaning**. The word *remarried* shows all three.',
        'Vì chưa có sự thống nhất, sách chỉ chọn **ba bình diện** mà phần đông tác giả đều thừa nhận: **nghĩa của từ** (nói cho chính xác là *lexical meaning*, nghĩa từ vựng), **nghĩa của câu** và **nghĩa của phát ngôn**. Từ *remarried* cho thấy cả ba.'),
      tb({ cap: 'Phân tích *remarried* ở ba tầng', pg: '11', head: ['Tầng', 'Ví dụ', 'Cái gì có nghĩa ở tầng này?'], rows: [
        [LX.B.nm('Word level', 'Tầng từ'), '*remarried*<br>‘tái hôn’', `Cả bốn nét nghĩa cùng có mặt: ${LX.fe('+human', '±male', '+used to be married', '+married again')}`],
        [LX.B.nm('Sentence level', 'Tầng câu'), '*She is not remarried.*<br>‘Cô ấy không tái hôn.’', `Chỉ nét thứ tư mang thông tin, tức là phần được khẳng định hay phủ định: ${LX.fe('+married again')}`],
        [LX.B.nm('Utterance level', 'Tầng phát ngôn'), '‘How is the pastor?’ – ‘He is remarried.’<br>‘Mục sư dạo này sao rồi?’ – ‘Ông ấy tái hôn rồi.’', 'Chính từ *remarried* khiến câu trả lời **tiền giả định** (*presuppose*) rằng luật đạo cho mục sư lấy vợ, và **hàm ý** (*implicate*) rằng ông này đã từng kết hôn.'],
      ] }),
      p('The difference between a **sentence** and an **utterance** will matter from Section 3 on, so the book marks it in print. You will meet these conventions on every page.',
        'Từ Section 3 trở đi, phân biệt **câu** với **phát ngôn** là chuyện quan trọng, nên sách đánh dấu ngay bằng cách in. Trang nào bạn cũng sẽ gặp các quy ước này.'),
      tb({ cap: 'Quy ước in ấn', pg: '10–11', head: ['Cách in', 'Đại diện cho'], rows: [
        ['‘She is not remarried’', '**một phát ngôn** (*an utterance*): điều ai đó thật sự nói ra'],
        ['*She is not remarried*', '**một câu** (*a sentence*): một đơn vị trừu tượng của ngôn ngữ'],
        ['*married*', '**một từ** (*a word*), hiểu như một phần của câu'],
      ] }),
      p('Both the nature of the subject and the variety of views on it keep this book to what its author calls no more than an introductory survey.',
        'Vì bản chất của đề tài và vì có nhiều quan điểm khác nhau, tác giả nói rõ cuốn sách nhỏ này chỉ là một lược khảo nhập môn.', '11'),

      ex({
        id: 'x1', title: 'Tự kiểm tra: nghĩa ngữ nghĩa hay nghĩa ngữ dụng?', own: 'câu hỏi thêm, ngoài sách', type: 'choice', cols: 2,
        en: 'Each interpretation belongs to the utterance in bold. Is it the semantic or the pragmatic meaning?', vi: 'Mỗi cách hiểu dưới đây là của phát ngôn in đậm. Đó là nghĩa ngữ nghĩa hay nghĩa ngữ dụng?',
        opts: ['*Semantic meaning*<small>nghĩa ngữ nghĩa</small>', '*Pragmatic meaning*<small>nghĩa ngữ dụng</small>'],
        items: [
          { q: LX.dia(['Mẹ', '**It’s nine o’clock.**', 'Chín giờ rồi đấy.', 1]) + '→ ‘Con đi ngủ đi.’', a: 1, w: 'Không có từ nào trong câu nói tới chuyện ngủ. Phải biết người nói là mẹ, người nghe là đứa trẻ đang xem phim, ta mới hiểu ra lời nhắc.' },
          { q: LX.dia(['Mẹ', '**It’s nine o’clock.**', 'Chín giờ rồi đấy.', 1]) + '→ ‘Bây giờ là 9:00.’', a: 0, w: 'Đây là nghĩa của chính câu chữ, ai nói câu này cũng có nghĩa ấy.' },
          { q: LX.dia(['A', 'Can you come to my party on Saturday?', 'Thứ bảy bạn đến dự tiệc của mình được không?'], ['B', '**I have an exam on Sunday.**', 'Chủ nhật mình có bài thi.', 1]) + '→ ‘Mình không đến được.’', a: 1, w: 'Câu của B nói về bài thi. Lời từ chối là điều A tự suy ra từ tình huống: chuẩn bị thi thì không đi chơi tối hôm trước.' },
          { q: LX.dia(['A', 'Can you come to my party on Saturday?', 'Thứ bảy bạn đến dự tiệc của mình được không?'], ['B', '**I have an exam on Sunday.**', 'Chủ nhật mình có bài thi.', 1]) + '→ ‘Ngày chủ nhật tôi phải làm một bài thi.’', a: 0, w: 'Đây là điều câu chữ nói lên, tách khỏi lời mời của A thì vẫn đúng như vậy.' },
        ],
      }),
      sum(
        ['**Semantics** studies meaning in language; **pragmatics** studies meaning in context.', '**Ngữ nghĩa học** nghiên cứu nghĩa trong ngôn ngữ; **ngữ dụng học** nghiên cứu nghĩa trong ngữ cảnh.'],
        ['Semantic meaning is context-free; pragmatic meaning is context-dependent.', 'Nghĩa ngữ nghĩa không phụ thuộc ngữ cảnh; nghĩa ngữ dụng thì phụ thuộc.'],
        ['The book covers word meaning, sentence meaning and utterance meaning.', 'Sách bàn về ba bình diện: nghĩa của từ, nghĩa của câu và nghĩa của phát ngôn.'],
      ),
    ],
  });
})();
