/* Section 2: Word meaning (4). Bài tập 8: năm mươi câu tu từ (tr. 48–57, đáp án tr. 182–191) */
(function () {
  const { p, lead, tip, more, fix, w, ex, voc } = LX.B;
  const page = (o) => LX.page('sem', { unit: 'u2', crumb: 'Section 2. Nghĩa của từ', ...o });
  const F = LX.fe, Q = LX.qs;
  const N = {
    SI: ['Simile', 'tỷ dụ'], ME: ['Metaphor', 'ẩn dụ'], ID: ['Idiom, dead metaphor', 'thành ngữ, ẩn dụ chết'], PE: ['Personification', 'nhân cách hoá'],
    MT: ['Metonymy', 'hoán dụ'], SY: ['Synecdoche', 'cải dung'], HY: ['Hyperbole', 'khoa trương'], LI: ['Litotes', 'nói giảm'], IR: ['Irony', 'nói mỉa'], EU: ['Euphemism', 'nói khéo'],
  };
  const all = Object.keys(N);
  /* n: số câu · good: mã đáp án, cách nhau bằng dấu cách · other: các lựa chọn còn lại */
  const g = (n, en, vi, good, other, why, sol) => {
    const ok = good.split(' '), o = all.filter((k) => ok.includes(k) || other.split(' ').includes(k));
    return { n, q: Q(en, vi), o: o.map((k) => `*${N[k][0]}*<small>${N[k][1]}</small>`), a: ok.map((k) => o.indexOf(k)), w: why, sol: sol || ok.map((k) => `*${N[k][0]}* (${N[k][1]})`).join(' / ') };
  };
  const set = (id, from, to, items, note) => ex({
    id, no: 8, title: `Exercise 8, câu ${from}–${to}`, pg: '48–57', key: 'trang 182–191', type: 'choice',
    en: 'Interpret the meaning of the sentence and say what kind of figure of speech is used.', vi: 'Diễn giải nghĩa của câu và cho biết câu dùng hình thái tu từ nào.', note, items,
  });

  page({
    id: 'u2-8', nav: 'Bài tập 8: năm mươi câu tu từ', short: 'Bài tập 8', en: 'Exercise 8: fifty figures of speech', vi: 'Bài tập 8: năm mươi câu tu từ', pg: '48–57',
    blocks: [
      lead('Fifty sentences, ten kinds of figure. For each one, first say in plain words what it means, then name the figure.', 'Năm mươi câu, mười loại hình thái tu từ. Với mỗi câu, hãy diễn lại bằng lời thường trước, rồi mới gọi tên.'),
      w('flow', {
        title: 'Không biết gọi tên? Trả lời từng câu hỏi một',
        sub: 'Lấy câu của bạn, đi theo các câu hỏi. Thứ tự hỏi này do trang web soạn, dựa trên định nghĩa của sách.',
        nodes: {
          a: { q: 'Từ ấy có bắt chước một âm thanh không?', en: 'Does the word imitate a sound?', a: [['Có', 'r:on', '*hiss, moo, boom*'], ['Không', 'b']] },
          b: { q: 'Có *like* hoặc *as … as* để ví von không?', en: 'Is there *like* or *as … as*, used figuratively?', a: [['Có', 'r:si', '*as sharp as a tack*'], ['Không', 'c']] },
          c: { q: 'Từ ấy gọi tên **một thứ khác**, hay vẫn nói đúng chuyện ấy nhưng quá lên, nhẹ đi, ngược lại?', en: 'Does the word name a different thing, or does it say the same thing too strongly, too weakly, or the wrong way round?', a: [['Gọi tên một thứ khác', 'd', 'Gina là *a rock*'], ['Vẫn chuyện ấy, chỉ đổi độ mạnh hoặc hướng', 'g', '*a thousand times*']] },
          d: { q: 'Hai thứ ấy **giống nhau**, hay **gắn liền với nhau**?', en: 'Are the two things alike, or are they connected?', a: [['Giống nhau', 'e', 'Gina vững vàng như đá'], ['Gắn liền với nhau', 'f', 'Nhà Trắng và Tổng thống']] },
          e: { q: 'Có phải vật vô tri hoặc khái niệm được gán cho nét của con người không?', en: 'Is a lifeless thing or an idea given a human characteristic?', a: [['Phải', 'r:pe', '*the wind howled angrily*'], ['Không phải', 'h']] },
          h: { q: 'Mọi người dùng cụm từ này quen tới mức không còn để ý tới hình ảnh nữa?', en: 'Is it so common that nobody notices the picture any more?', a: [['Đúng', 'r:id', '*hardheaded*'], ['Chưa đến mức ấy', 'r:me', '*a rock when trouble comes*']] },
          f: { q: 'Có phải **một phần** thay cho **toàn thể** (hoặc ngược lại) không?', en: 'Does a part stand for the whole, or the whole for a part?', a: [['Phải', 'r:sy', 'mái nhà thay cho ngôi nhà'], ['Không phải', 'r:mt', 'dấu hiệu, công cụ, vật chứa…']] },
          g: { q: 'So với sự thật, lời nói đi theo hướng nào?', en: 'Compared with the truth, which way does the statement go?', a: [['Quá lên', 'r:hy'], ['Nhẹ đi', 'i'], ['Ngược hẳn lại', 'r:ir']] },
          i: { q: 'Nói nhẹ đi để làm gì?', en: 'Why is it put mildly?', a: [['Để tránh một điều khó nghe hoặc kiêng kỵ', 'r:eu', 'chết, tù tội, bệnh tật'], ['Để kiềm chế, hoặc để nhấn mạnh một cách kín đáo', 'r:li', '*not bad*']] },
        },
        ends: {
          on: ['Onomatopoeia', 'imitates a natural sound', 'từ tượng thanh', '*The enemy guns were booming.*'],
          si: ['Simile', 'an open comparison', 'tỷ dụ', '*My dormitory room is like a cave.*'],
          pe: ['Personification', 'a thing treated as a person', 'nhân cách hoá', '*The river ate the bank away.*'],
          id: ['Idiom, dead metaphor', 'a metaphor nobody notices any more', 'thành ngữ, ẩn dụ chết', '*He’s so hardheaded.*'],
          me: ['Metaphor', 'a hidden comparison', 'ẩn dụ', '*Life is a dream.*'],
          sy: ['Synecdoche', 'part for whole, or whole for part', 'cải dung', '*We now live under the same roof.*'],
          mt: ['Metonymy', 'one thing named after something connected with it', 'hoán dụ', '*When the White House called, the ambassador went at once.*'],
          hy: ['Hyperbole', 'an overstatement', 'khoa trương', '*I could drink a barrel of water.*'],
          ir: ['Irony', 'the opposite of what is meant', 'nói mỉa', '*Your kindness really moved me.*'],
          eu: ['Euphemism', 'a pleasant word for an unpleasant thing', 'nói khéo', '*He breathed his last.*'],
          li: ['Litotes', 'an understatement', 'nói giảm', '*Joe cried a little.*'],
        },
      }),
      tip('Có câu chứa hai, ba hình thái tu từ cùng lúc. Có câu hiểu theo hai cách đều được. Khi ấy lời giải sẽ nói rõ. Vì *synecdoche* là một loại *metonymy* đặc biệt, hễ có quan hệ **bộ phận – toàn thể** thì chọn *synecdoche*.', 'Đọc trước khi làm'),

      set('e8a', 1, 10, [
        g(1, 'When he gets going, Jack is **a streak of lightning**.', 'Một khi đã vào guồng, Jack là một tia chớp.', 'ME', 'SI PE HY', 'Jack được so sánh ngầm với tia chớp; không có *like* hay *as*. Nghĩa: *Jack is very fast* ‘Jack rất nhanh’.'),
        g(2, 'I found the fifty-two pounds of books you left for me to carry. **Your kindness really moved me.**', 'Tôi đã thấy đống sách nặng gần hai mươi tư ki-lô bạn để lại cho tôi vác. Lòng tốt của bạn làm tôi cảm động quá.', 'IR', 'HY EU LI', 'Bắt người khác vác từng ấy sách thì đâu phải lòng tốt. Người nói cố tình nói ngược. Nghĩa: *You were not kind to me at all* ‘Bạn chẳng tốt với tôi chút nào’.'),
        g(3, 'The man is **a demon for work**.', 'Người đàn ông ấy là một con quỷ trong công việc.', 'ME', 'SI SY IR', 'Ông ấy được so sánh ngầm với con quỷ có sức lực phi thường. Đây là lời khen. Nghĩa: *The man is an energetic person who works very hard* ‘Ông ấy tràn đầy năng lượng và làm việc rất hăng’.'),
        g(4, 'When you take that course, plan to **study thirty hours a day**.', 'Học khoá ấy thì hãy tính trước là phải học ba mươi tiếng một ngày.', 'HY', 'ME LI IR', 'Một ngày chỉ có hai mươi bốn tiếng, nên đây là nói quá. Nghĩa: *Study for a long time every day* ‘Mỗi ngày phải học rất lâu’.'),
        g(5, 'The wind **howled angrily** around the house all night.', 'Gió gào thét giận dữ quanh nhà suốt đêm.', 'PE', 'SI HY MT', 'Gió là ' + F('−animate', '−human') + ', còn *howled angrily* chỉ dành cho ' + F('+animate', '+human') + '. Nghĩa: *The wind blew strongly* ‘Gió thổi rất mạnh’.'),
        g(6, 'When **the White House** called, the ambassador went at once.', 'Nhà Trắng gọi là ông đại sứ đi ngay.', 'MT', 'ME PE SY', 'Toà nhà không biết gọi điện. *The White House* là dấu hiệu ' + F('+sign') + ' thay cho con người ' + F('+person') + ': *the US President* ‘Tổng thống Mỹ’. Đó là hoán dụ kiểu (a).'),
        g(7, 'My dormitory room **is like a cave**.', 'Phòng ký túc xá của tôi giống như một cái hang.', 'SI', 'ME HY PE', 'Có từ *like*, nên sự so sánh **lộ rõ**. Nghĩa: *My dormitory room is small and uncomfortable* ‘Phòng tôi chật chội và bất tiện’.'),
        g(8, 'Come to the dormitory and see what **a cave** I live in.', 'Đến ký túc xá mà xem tôi ở trong cái hang thế nào.', 'ME', 'SI MT HY', 'Cùng hình ảnh với câu 7 nhưng không còn *like*, nên sự so sánh **giấu đi**. Nghĩa của *a cave*: *a small and uncomfortable room* ‘căn phòng chật chội, bất tiện’.'),
        g(9, 'Dick was **fairly pleased** when he won the brand-new car in the contest.', 'Dick khá hài lòng khi trúng chiếc xe mới toanh trong cuộc thi.', 'LI', 'HY EU ME', 'Trúng cả một chiếc xe mới thì phải mừng rơn. Nói *fairly pleased* là cố tình nói nhẹ đi. Sách gọi đây là *ironical understatement*. Nghĩa: *very pleased* ‘rất sung sướng’.'),
        g(10, 'If you are not happy with the service, go and talk to **the City Hall**.', 'Nếu không hài lòng với dịch vụ, bạn cứ đến nói chuyện với Toà thị chính.', 'MT', 'PE SY ME', 'Nói chuyện với toà nhà thì vô ích. *The City Hall* ' + F('+sign') + ' thay cho *the city’s Mayor* ' + F('+person') + ' ‘ông thị trưởng’, giống câu 6.'),
      ]),

      set('e8b', 11, 20, [
        g(11, 'Man does not live by **bread** alone.', 'Con người không chỉ sống bằng bánh mì.', 'SY', 'ME MT HY', 'Bánh mì là một phần ' + F('+part') + ' trong mọi thứ cần để sống ' + F('+whole') + '. Nghĩa của *bread*: *necessaries, things needed for living* ‘những nhu cầu thiết yếu’.'),
        g(12, 'We now live **under the same roof**.', 'Giờ chúng tôi sống dưới cùng một mái nhà.', 'SY', 'ME EU MT', 'Mái nhà là một phần ' + F('+part') + ' của ngôi nhà ' + F('+whole') + '. Nghĩa: *We live in the same house* ‘Chúng tôi sống chung một nhà’. Tiếng Việt cũng nói đúng như vậy.'),
        g(13, 'Albert was **as sharp as a tack** this morning. He answered every question as soon as it was asked.', 'Sáng nay Albert sắc như đầu đinh. Câu nào vừa hỏi là cậu ấy trả lời ngay.', 'SI', 'ME HY PE', 'Có *as … as*. Nghĩa: *Albert was quick-minded* ‘Albert rất nhanh trí’.'),
        g(14, 'The river **ate the bank away**.', 'Con sông ăn dần vào bờ.', 'PE', 'SI MT EU', 'Sông là ' + F('−animate') + ', còn *ate away* là hành động của ' + F('+animate') + '. Nghĩa: *The river eroded the bank, gradually destroyed it* ‘Sông làm bờ xói lở dần’.'),
        g(15, 'Keep overeating like that and pretty soon you’ll **weigh a thousand pounds**.', 'Cứ ăn quá độ như thế thì chẳng mấy chốc bạn sẽ nặng cả nghìn cân Anh.', 'HY', 'ME LI SI', 'Một nghìn *pounds* là hơn 450 ki-lô, rõ ràng là nói quá. Nghĩa: *You will be too heavy, get too fat* ‘Bạn sẽ béo quá mức’.'),
        g(16, 'After she heard the good news, she **grinned like a mule eating briars**.', 'Nghe tin vui, cô ấy cười toe toét như con la đang nhai cành gai.', 'SI', 'ME PE HY', 'Có *like*. Con la nhai cành gai thì phải vén môi lên, để lộ cả hàm răng. Nghĩa: *She smiled broadly* ‘Cô ấy cười rất tươi’.'),
        g(17, 'The captain was in charge of one hundred **horses**.', 'Viên đại uý chỉ huy một trăm con ngựa.', 'MT', 'SY ME LI', 'Ngựa là phương tiện ' + F('+instrument') + ' thay cho người dùng nó ' + F('+agent') + ': *soldiers fighting on horseback* ‘kỵ binh’. Đó là hoán dụ kiểu (b), giống *a thousand rifles*.'),
        g(18, 'Joe **cried a little** when he lost the thousand dollars.', 'Joe khóc một chút khi mất một nghìn đô-la.', 'LI', 'HY EU MT', 'Mất từng ấy tiền thì đâu chỉ khóc một chút. Sách gọi là *ironical understatement*. Nghĩa: *Joe cried a lot* ‘Joe khóc rất nhiều’.'),
        g(19, 'You can depend on Gina; she is **a rock** when trouble comes.', 'Bạn có thể trông cậy vào Gina; khi hoạn nạn, cô ấy là một tảng đá.', 'ME', 'SI SY PE', 'Gina được so sánh ngầm với tảng đá. Nghĩa: *She is strong-minded, she has strong nerves* ‘Cô ấy vững vàng, bản lĩnh’.'),
        g(20, 'Life is **a dream**.', 'Đời là một giấc mơ.', 'ME', 'PE HY EU', 'Cuộc đời được so sánh ngầm với giấc mơ. Sách nêu hai cách hiểu: *Life is short, life passes quickly* ‘Đời ngắn ngủi, trôi qua rất nhanh’, hoặc *Life is as beautiful as a dream* ‘Đời đẹp như mơ’.'),
      ]),

      set('e8c', 21, 30, [
        g(21, 'He’s so **hardheaded** that he won’t listen to anyone.', 'Ông ấy cứng đầu tới mức chẳng nghe ai.', 'ID', 'SY HY PE', 'Từ này quen tới mức chẳng ai còn hình dung ra cái đầu cứng nữa. Nghĩa: *obstinate, stubborn* ‘ngoan cố, bướng bỉnh’.'),
        g(22, '**Research says** that these methods are best.', 'Nghiên cứu nói rằng những phương pháp này là tốt nhất.', 'PE MT', 'ME LI', 'Sách nêu hai cách phân tích, cách nào cũng được:<br>• **Nhân cách hoá**: *research* là ' + F('−animate', '−human') + ' mà lại biết *says*, việc của ' + F('+human') + '.<br>• **Hoán dụ**: *research*, thứ bị điều khiển, thay cho *researchers*, người điều khiển nó.<br>Nghĩa: *Researchers say that these methods are best* ‘Các nhà nghiên cứu nói rằng…’.'),
        g(23, 'Right at this minute, I could drink **a barrel of water** without stopping.', 'Ngay lúc này tôi có thể uống một hơi hết cả thùng phuy nước.', 'HY', 'ME SY IR', 'Không ai uống nổi cả thùng phuy. Nghĩa: *a lot of water* ‘rất nhiều nước’. Tôi khát lắm.'),
        g(24, 'It is amazing what **a great mind** he is.', 'Thật kinh ngạc, ông ấy là một bộ óc vĩ đại.', 'SY', 'ME HY MT', 'Bộ óc là một phần ' + F('+part') + ' thay cho cả con người ' + F('+whole') + ': *an erudite scholar* ‘một học giả uyên bác’. Ý cả câu: *I am amazed by his intellectual power* ‘Tôi kinh ngạc trước trí tuệ của ông ấy’.'),
        g(25, 'Alice came in gently, **like a May breeze**.', 'Alice nhẹ nhàng bước vào, như làn gió tháng Năm.', 'SI', 'ME PE LI', 'Có *like*. Nghĩa: Alice *young, fresh, sweet and warm* ‘trẻ trung, tươi mát, dịu dàng, ấm áp’ như làn gió báo hiệu mùa hè bắt đầu.'),
        g(26, 'Susie is **a picture of loveliness** in her new dress.', 'Trong chiếc váy mới, Susie là cả một bức tranh kiều diễm.', 'ME', 'SI MT PE', 'Susie được so sánh ngầm với bức tranh đẹp. Nghĩa: *Susie is very lovely* ‘Susie rất xinh’.'),
        g(27, '**A thousand thanks** are for your kindness.', 'Một nghìn lời cảm ơn cho lòng tốt của bạn.', 'HY', 'EU SY LI', 'Không ai đếm đủ một nghìn lời. Nghĩa: *Thank you very much for your kindness* ‘Cảm ơn bạn rất nhiều’. Tiếng Việt cũng nói ~ngàn lần cảm ơn~.'),
        g(28, 'I walked past **the big sad mouth** which didn’t know what to say then.', 'Tôi đi ngang cái miệng to buồn bã, lúc ấy chẳng biết nói gì.', 'SY', 'PE HY ME', 'Cái miệng là một phần ' + F('+part') + ' thay cho cả con người ' + F('+whole') + '. Nghĩa: *I passed by the talkative person who was then too upset to give an immediate response* ‘Tôi đi ngang qua cái người vốn hay nói ấy, lúc đó đang quá buồn nên không đáp lại ngay được’.'),
        g(29, 'We are **tired to death** of such movies.', 'Chúng tôi chán đến chết những bộ phim như thế.', 'HY', 'EU IR LI', 'Chán phim thì không chết được. Nghĩa: *extremely bored with* ‘cực kỳ chán’.'),
        g(30, 'Give every man **thine ears**, bid a few **thy voice**.', 'Hãy cho mọi người đôi tai của ngươi, nhưng chỉ cho ít người tiếng nói của ngươi.', 'MT', 'ME PE HY', 'Câu có **hai** hoán dụ kiểu (d), bộ phận cơ thể thay cho hoạt động của nó: *Listen to everyone* ‘Hãy lắng nghe mọi người’, *but talk to only a few people* ‘nhưng chỉ nói với ít người’. *Thine* và *thy* đều nghĩa là *your*: *thine* đứng trước nguyên âm, *thy* đứng trước phụ âm.', '*Metonymy* (hoán dụ), hai lần'),
      ]),
      fix('Câu 30 lấy từ *Hamlet*, hồi I cảnh 3, lời Polonius dặn con trai. Nguyên văn: *Give every man **thy ear, but** few thy voice*. Sách in *thine ears, bid a few*. Xem [bản của Folger Shakespeare Library](https://www.folger.edu/explore/shakespeares-works/hamlet/read/1/3).', '53, 186'),

      set('e8d', 31, 40, [
        g(31, 'There was **a storm** in Parliament last night.', 'Đêm qua có một cơn bão ở Quốc hội.', 'ME', 'MT HY EU', 'Cuộc tranh cãi được so sánh ngầm với cơn bão. Nghĩa: *a heated argument, a bitter disagreement or a terrible conflict* ‘cuộc tranh cãi nảy lửa, bất đồng gay gắt hoặc xung đột dữ dội’.'),
        g(32, 'I’m afraid he has **misrepresented the facts**.', 'Tôi e rằng ông ấy đã trình bày sai sự thật.', 'EU', 'HY ME MT', 'Đây là cách nói lịch sự cho *He has lied, he has told lies* ‘Ông ấy đã nói dối’. Từ *misrepresent* có tiền tố *mis-* ‘sai’ và *re-* ‘lại’.'),
        g(33, 'He worked and worked until he **breathed his last**.', 'Ông ấy làm việc mãi cho tới khi trút hơi thở cuối cùng.', 'EU', 'IR HY ID', 'Người nói tránh từ *died* ‘chết’. Tiếng Việt cũng có ~trút hơi thở cuối cùng~, ~nhắm mắt xuôi tay~.'),
        g(34, 'We’ll just have to **go our separate ways**.', 'Chúng ta đành phải đường ai nấy đi.', 'ME', 'SI PE HY', 'Không có con đường nào cả. Câu nói dựa trên một ẩn dụ lớn hơn: *Life is a journey* ‘Cuộc đời là một chuyến đi’. Nghĩa: chúng ta phải chia tay nhau.'),
        g(35, 'They were vital, unforgettable matches that gave us **a new window on the game**.', 'Đó là những trận đấu đầy sức sống, khó quên, mở cho chúng tôi một cửa sổ mới nhìn vào môn thể thao này.', 'ME', 'MT PE LI', 'Trận đấu được so sánh ngầm với ô cửa sổ giúp ta nhìn thấy điều trước kia chưa thấy. Nghĩa: *a new understanding of the game* ‘một hiểu biết mới về môn chơi’.'),
        g(36, 'I’ve told you **a thousand times** not to touch that again.', 'Đã bảo cả nghìn lần là không được đụng vào cái đó nữa.', 'HY', 'LI SY IR', 'Người nói bực mình chứ không đếm. Nghĩa: *more than one time* ‘hơn một lần, nhiều lần’.'),
        g(37, 'He is **as mute as a fish**.', 'Anh ta câm như cá.', 'SI', 'ME PE EU', 'Có *as … as*. Nghĩa: *He rarely speaks, he is quiet* ‘Anh ta ít nói, lầm lì’. Tiếng Việt chọn con khác: ~câm như hến~.'),
        g(38, 'We stopped to **drink in** the beautiful scenery.', 'Chúng tôi dừng lại uống lấy cảnh đẹp.', 'ME', 'PE SY SI', 'Cảnh **đẹp** được so sánh ngầm với thức uống **ngon**. Nghĩa: *enjoy, admire* ‘thưởng thức, ngắm nhìn’.'),
        g(39, '**His words** can be trusted.', 'Có thể tin lời anh ấy.', 'MT', 'ME PE HY', 'Lời nói gắn liền với người nói ra nó, nên *his words* thay cho chính người ấy. Nghĩa: *You can trust him* ‘Bạn có thể tin anh ấy’.'),
        g(40, 'The police team has **cemented** close ties with the hospital staff.', 'Đội cảnh sát đã gắn xi măng mối quan hệ khăng khít với nhân viên bệnh viện.', 'ME', 'PE MT HY', 'Nghĩa đen: dán chặt lại như bằng xi măng. Nghĩa bóng: *firmly established, strengthened* ‘xây dựng vững chắc, củng cố’. Ý cả câu: đội cảnh sát và nhân viên bệnh viện đã gắn bó chặt chẽ với nhau.'),
      ]),
      more('George Lakoff và Mark Johnson, trong *Metaphors We Live By* (1980), cho rằng nhiều ẩn dụ lẻ tẻ thật ra bắt nguồn từ vài ẩn dụ lớn nằm sẵn trong cách ta suy nghĩ. *Argument is war* ‘Tranh luận là chiến tranh’ là một. Câu 43 dưới đây, *He attacked every weak point in my argument*, chính là một ví dụ của hai ông. Lời giải câu 34 của sách, *Life is a journey*, cũng theo hướng ấy.', { title: 'Ẩn dụ lớn, ẩn dụ nhỏ', src: 'Lakoff và Johnson (1980), chương 1; [Wikipedia, *Metaphors We Live By*](https://en.wikipedia.org/wiki/Metaphors_We_Live_By)' }),

      set('e8e', 41, 50, [
        g(41, 'The boss gave her **a hot look**.', 'Sếp ném cho cô ấy một cái nhìn nóng rực.', 'ME', 'PE HY LI', 'Cơn giận được so sánh ngầm với hơi nóng. Nghĩa: *an angry look*; *The boss looked at her angrily* ‘Sếp nhìn cô ấy giận dữ’.'),
        g(42, 'He could not **bridle** his anger.', 'Anh ta không ghìm cương được cơn giận.', 'ME', 'PE MT EU', 'Nghĩa đen của *bridle*: thắng bộ cương vào đầu ngựa, gồm hàm thiếc, dây đai và dây cương. Nghĩa bóng: *control, restrain* ‘kiềm chế’. Ý cả câu: *He failed to control his anger* ‘Anh ta không kiềm được cơn giận’.'),
        g(43, 'He **attacked** every weak point in my argument.', 'Anh ta tấn công mọi điểm yếu trong lập luận của tôi.', 'ME', 'PE HY MT', '*Attacked* nghĩa đen là tấn công ai bằng bạo lực; ở đây nghĩa là *criticized severely* ‘phê phán gay gắt’. Cả câu còn dựa trên một ẩn dụ lớn hơn: *Argument is war* ‘Tranh luận là chiến tranh’.'),
        g('44a', 'In 1940, after **the fall of France**, England had no defense left but her ancient valor.', 'Năm 1940, sau khi nước Pháp ngã xuống, nước Anh chẳng còn gì che chở ngoài lòng dũng cảm ngàn xưa của nàng.', 'ME', 'SI HY LI', 'Thất bại được so sánh ngầm với cú ngã. Nghĩa: *the failure of France* ‘sự thất thủ của nước Pháp’.'),
        g('44b', 'In 1940, after the fall of France, **England** had no defense left but **her ancient valor**.', 'Cùng câu trên, nay xét phần in đậm.', 'PE', 'HY EU SI', 'Nước Anh được nói tới như một người phụ nữ (*her*) chỉ còn lòng dũng cảm để tự vệ. Ý cả câu: *After the failure of France in 1940, England could not defend herself against her enemies* ‘Sau khi Pháp thất thủ năm 1940, nước Anh không đủ sức tự vệ trước quân thù’.'),
        g('45a', 'The fire **snaps and crackles like a whip**; its sharp acrid smoke stings the eyes. It is the fire that drives a thorn of memory in my heart.', 'Ngọn lửa nổ lách tách, đen đét như tiếng roi quất; làn khói hăng nồng châm vào mắt. Chính ngọn lửa ấy đóng một cái gai ký ức vào tim tôi.', 'SI', 'ME MT EU', 'Có *like*: tiếng lửa cháy được so sánh rõ ràng với tiếng roi.'),
        g('45b', 'The fire snaps and crackles like a whip; its sharp acrid **smoke stings the eyes**. It is **the fire that drives** a thorn of memory in my heart.', 'Cùng câu trên, nay xét phần in đậm.', 'PE', 'SI SY LI', 'Khói và lửa, mỗi thứ được gán một hành động của con người: châm vào mắt, đóng gai vào tim. Vậy là **hai** lần nhân cách hoá.'),
        g('45c', 'The fire snaps and crackles like a whip; its sharp acrid smoke stings the eyes. It is the fire that drives **a thorn of memory** in my heart.', 'Cùng câu trên, nay xét phần in đậm.', 'ME', 'PE SI EU', 'Ký ức đau buồn được so sánh ngầm với cái gai. Nghĩa: *some unpleasant thing, event or situation that one can hardly forget* ‘điều không vui, khó mà quên được’. Ý cả đoạn: ngọn lửa, với làn khói hăng và tiếng nổ lách tách, gợi tôi nhớ tới một chuyện buồn khó quên.'),
        g(46, 'The organization is **keeping the brake on** pay rises.', 'Tổ chức ấy đang đạp phanh việc tăng lương.', 'ME', 'PE MT EU', 'Kìm lương được so sánh ngầm với phanh xe. Nghĩa: *The organization is controlling pay rises* ‘Tổ chức ấy đang kiểm soát việc tăng lương’. Đáp án của sách diễn rộng hơn: kiểm soát mức tăng của mọi khoản tiền chi cho hoạt động hiện thời. Câu này đã phân tích ở [mục 2.8.3.2](#sem-u2-6).'),
        g(47, 'Her father is **a captain of industry**.', 'Bố cô ấy là một thuyền trưởng của ngành công nghiệp.', 'ID', 'SY HY SI', 'Cụm cố định, dùng quen tới mức không ai còn nghĩ tới con tàu. Nghĩa: *one who manages a large industrial company* ‘người điều hành một công ty công nghiệp lớn’.'),
        g(48, 'I am **the captain** of **my soul**.', 'Tôi là thuyền trưởng của linh hồn mình.', 'MT ME', 'SI PE', 'Theo sách, câu có **hai hoán dụ**: *the captain* ' + F('+specific') + ' thay cho *the leader* ' + F('+generic') + ' ‘người lãnh đạo’, và *my soul* (trừu tượng hơn) thay cho *my life* (ít trừu tượng hơn) ‘đời tôi’. Nghĩa: *I can decide my own life, I can control myself* ‘Tôi tự quyết định đời mình’.<br>Nhiều tài liệu coi đây là **ẩn dụ**, vì người tự làm chủ đời mình *giống như* thuyền trưởng cầm lái. Chọn *metaphor* vì vậy cũng được tính đúng.', '*Metonymy* (hoán dụ), hai lần'),
        g(49, '**To fall out of a tree** in one’s early childhood is not a particularly reassuring experience.', 'Ngã từ trên cây xuống thuở còn thơ không phải là một trải nghiệm yên lòng cho lắm.', 'ME LI', 'SI EU', 'Theo sách, *to fall out of a tree* là ẩn dụ: *to be exposed to real life* ‘bị ném ra giữa đời thực’. Ý cả câu: thật khủng khiếp khi còn nhỏ xíu đã phải va chạm với đời mà không có cha mẹ che chở.<br>Phần sau, *not a particularly reassuring experience*, còn là **nói giảm**: sách diễn lại nó bằng *terrible*. Chọn *litotes* vì vậy cũng được tính đúng.', '*Metaphor* (ẩn dụ)'),
        g(50, 'No man is **an island**: entire of itself; every man is a piece of **the continent**.', 'Không ai là một hòn đảo, tự mình trọn vẹn; mỗi người là một mảnh của đất liền.', 'MT ME', 'HY PE', 'Theo sách, câu có **hai hoán dụ**: hòn đảo ' + F('+concrete') + ' thay cho sự cô lập ' + F('+abstract') + ', đất liền ' + F('+concrete') + ' thay cho cộng đồng ' + F('+abstract') + '. Nghĩa: *No one can isolate himself from the community he has been living in* ‘Không ai tách mình khỏi cộng đồng mình đang sống được’.<br>Nhiều tài liệu coi đây là **ẩn dụ**, nên chọn *metaphor* cũng được tính đúng.', '*Metonymy* (hoán dụ), hai lần'),
      ]),
      voc('Từ khó trong câu 45 (chú thích 6–13 của sách)', [
        'snap|snæp|v|to make sudden sharp sounds|nổ đen đét, tiếng gọn và sắc',
        'crackle|ˈkrækl|v|to make small cracking sounds, as when dry sticks burn|nổ lách tách',
        'whip|wɪp|n|a length of cord or a strip of leather fastened to a handle, used for urging on an animal|cái roi',
        'sharp|ʃɑːp|adj|(of sounds) shrill, piercing|(âm thanh) chói, the thé|*a sharp cry of distress* tiếng kêu cứu thất thanh · *the sharp raucous cawing of a crow* tiếng quạ kêu the thé, khàn đục',
        'acrid|ˈækrɪd|adj|having a strong bitter smell or taste|hăng, nồng gắt|*acrid fumes from burning rubber* khói khét lẹt từ cao su cháy',
        'sting|stɪŋ|v|to prick or wound; to make someone feel sharp pain|châm, chích, làm đau nhói|*A bee stung me on the cheek.* Tôi bị ong chích vào má.',
        'drive|draɪv|v|to force something to go into a certain position|đóng, ấn vào|*drive a nail into wood* đóng đinh vào gỗ',
        'thorn|θɔːn|n|a sharp pointed growth on the stem of a plant|cái gai|*The thorns on the roses scratched her hands.* Gai hoa hồng cào xước tay cô ấy.',
      ]),
      voc('Ba nghĩa của *captain*, dùng ở câu 17, 47 và 48 (chú thích 14 của sách)', [
        'captain|ˈkæptɪn|n|**1.** the person in charge of a ship or a civil aircraft<br>**2.** (a) an officer in the British Army, between lieutenant and major; (b) an officer in the British Navy, between commander and admiral<br>**3.** the person given authority over a group or a team|**1.** thuyền trưởng, cơ trưởng<br>**2.** trong quân đội Anh: (a) đại uý lục quân; (b) đại tá hải quân<br>**3.** đội trưởng, thủ lĩnh|*He was captain of the football team for five years.* Anh ấy làm đội trưởng đội bóng đá suốt năm năm.',
      ]),
      more('*I am the master of my fate, I am the captain of my soul* là hai câu kết bài thơ *Invictus* của William Ernest Henley, viết năm 1875, in năm 1888.', { title: 'Câu 48 từ đâu ra?', src: '[Wikipedia, *Invictus*](https://en.wikipedia.org/wiki/Invictus)' }),
      p('How did you do? If metonymy and metaphor still feel alike, go back to [Section 2.8.3.2](#sem-u2-6) and ask one question: are the two things *alike*, or are they merely *connected*?',
        'Bạn làm thế nào? Nếu hoán dụ và ẩn dụ vẫn còn lẫn lộn, hãy quay lại [mục 2.8.3.2](#sem-u2-6) và hỏi đúng một câu: hai thứ ấy **giống nhau**, hay chỉ **gắn liền với nhau**?'),
    ],
  });
})();
