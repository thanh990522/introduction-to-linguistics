/* Section 4: Utterance meaning (4). Mục 4.5 Performatives, 4.6 Politeness, 4.7 Deixis (tr. 165–176), bài tập 43–45 */
(function () {
  const { p, lead, h, h3, cards, tip, more, fix, tb, q, w, sum, ex, ul, dia, scl, sw, html } = LX.B;
  const page = (o) => LX.page('sem', { unit: 'u4', crumb: 'Section 4. Nghĩa của phát ngôn', ...o });
  const Q = LX.qs, F = LX.fe, extra = 'câu hỏi thêm, ngoài sách';

  /* =============== 4.5 =============== */
  /* Exercise 43, 44: câu có vị từ viết hoa như trong sách */
  const PC = ['P: *performative*<small>hành ngôn</small>', 'C: *constative*<small>nhận định</small>'];
  const P = (en, vi, a, why) => ({ q: Q(`‘${en}’`, `‘${vi}’`), a, w: why });
  const H = (en, vi, a, why) => ({ q: Q(`‘${en.replace('( )', '(&nbsp;&nbsp;&nbsp;&nbsp;)')}’`, `‘${vi}’`), a: a ? 0 : 1, w: (a ? '' : '{*}') + `*${en.replace('( )', '**hereby**').replace(/([A-Z]{2,})/g, (m) => m.toLowerCase())}* ${a ? '' : 'nghe không được. '}` + why });
  const B45 = (n, en, vi, a, why) => ({ n, q: Q(en, vi), a, w: why });
  page({
    id: 'u4-11', nav: '4.5 Câu hành ngôn, câu nhận định', short: '4.5', en: 'Performatives and constatives', vi: 'Câu hành ngôn và câu nhận định', pg: '165–171',
    blocks: [
      lead('Some sentences only report an act. Others are the act.', 'Có câu chỉ kể lại một việc. Có câu nói xong là việc đã xong.'),
      h('4.5.1', 'Definition', 'Định nghĩa', '165–166'),
      cards([
        { ic: 'zap', en: 'Performative', vi: 'Câu hành ngôn', body: ['It **performs** an act and, at the same time, **describes** that act (Hurford & Heasley, 1984: 235).', '**Vừa làm** một việc, **vừa gọi tên** chính việc ấy (Hurford & Heasley, 1984: 235).'], ex: '‘I **promise** to repay you tomorrow.’ ‘Tôi hứa ngày mai trả tiền bạn.’ Câu này vừa nói về một lời hứa, vừa **là** một lời hứa.' },
        { ic: 'scale', en: 'Constative', vi: 'Câu nhận định', body: ['It asserts something that is either **true** or **false**.', 'Nêu ra một điều có thể **đúng** hoặc **sai**.'], ex: '‘John **promised** to repay me tomorrow.’ ‘John đã hứa ngày mai trả tiền tôi.’ Câu này nói về một lời hứa, nhưng tự nó **không phải** lời hứa.' },
      ], { min: 300 }),
      p('A direct performative contains a **performative verb**: a verb which, in a simple positive present tense sentence with a first person singular subject, can make the utterance performative (Hurford & Heasley, 1984: 237).',
        'Câu hành ngôn trực tiếp có một **vị từ hành ngôn** (*performative verb*). Đặt vị từ ấy vào câu khẳng định, thì hiện tại đơn, chủ ngữ *I*, là phát ngôn có thể thành câu hành ngôn (Hurford & Heasley, 1984: 237). (Chú thích 59)', '166'),
      w('forms', {
        title: 'Đổi một chút là hết phép', sub: 'Chọn một câu, rồi đổi chủ ngữ, đổi thì, đổi động từ. Lúc nào thì nói xong là việc đã xong?', res: ['không, câu này chỉ kể hoặc tả', 'đúng, nói xong là làm xong', 'tuỳ'],
        items: [
          { n: 'I promise to repay you tomorrow', inf: [['A promise is being made, right now, by saying this.', 'Ngay lúc này, nói câu này là hứa.', '']], f: [
            ['*I*, hiện tại đơn', '‘I **promise** to repay you tomorrow.’', '‘Tôi hứa ngày mai trả tiền bạn.’', [1], 'Câu của sách: đủ cả ba điều kiện, chủ ngữ *I*, hiện tại đơn, khẳng định.'],
            ['Thêm *hereby*', '‘I **hereby** promise to repay you tomorrow.’', '‘Bằng lời này, tôi hứa ngày mai trả tiền bạn.’', [1], '*Hereby* nghĩa là ‘bằng chính lời này’. Ghép vào thấy ổn: đúng là câu hành ngôn.'],
            ['Quá khứ', '‘I promis**ed** to repay you tomorrow.’', '‘Tôi đã hứa ngày mai trả tiền bạn.’', [0], 'Kể lại một lời hứa đã có từ trước.'],
            ['Ngôi thứ ba', '‘**John** promised to repay me tomorrow.’', '‘John đã hứa ngày mai trả tiền tôi.’', [0], 'Câu của sách: người hứa là John, không phải người đang nói.'],
            ['Phủ định', '‘I **don’t** promise to repay you tomorrow.’', '‘Tôi không hứa ngày mai trả tiền bạn.’', [0], 'Nói xong, chẳng có lời hứa nào cả.'],
            ['Đổi động từ', '‘I **hope** to repay you tomorrow.’', '‘Tôi mong ngày mai trả được tiền bạn.’', [0], '*Hope* không phải là vị từ hành ngôn: mong là chuyện trong lòng, nói ra hay không cũng vậy.'],
          ] },
          { n: 'I name this ship Hibernia', inf: [['The ship gets its name, right now, by saying this.', 'Ngay lúc này, nói câu này là đặt tên.', '']], f: [
            ['*I*, hiện tại đơn', '‘I **name** this ship *Hibernia*.’', '‘Tôi đặt tên cho con tàu này là Hibernia.’', [1], 'Câu 1 của Exercise 43. Người nói phải là người được giao việc đặt tên.'],
            ['Ngôi thứ ba', '‘**She** names this ship *Hibernia*.’', '‘Cô ấy đặt tên cho con tàu này là Hibernia.’', [0], 'Người đứng xem kể lại.'],
            ['Quá khứ', '‘I nam**ed** this ship *Hibernia*.’', '‘Tôi đã đặt tên cho con tàu này là Hibernia.’', [0], 'Việc đặt tên đã xong từ trước.'],
          ] },
        ],
      }),
      ex({
        id: 'e43', no: 43, pg: '166', key: 'trang 225', type: 'choice', cols: 2, opts: PC,
        en: 'Are the following utterances performative (P) or constative (C)?', vi: 'Các phát ngôn sau là câu hành ngôn (P) hay câu nhận định (C)?',
        note: 'Hỏi thử: **chỉ cần nói ra** là việc ấy đã được làm chưa?',
        items: [
          P('I NAME this ship *Hibernia*.', 'Tôi đặt tên cho con tàu này là Hibernia.', 0, 'Nói xong là con tàu có tên. Lời nói tạo ra sự việc, chứ không tả một việc đã có sẵn.'),
          P('I BELIEVE in the dictatorship of the Proletariat.', 'Tôi tin vào chuyên chính vô sản.', 1, 'Tin là chuyện trong đầu. Câu này cho biết người nói tin điều gì, chứ không phải nói ra thì mới tin.'),
          P('I ADMIT I was hasty.', 'Tôi thừa nhận là mình đã vội vàng.', 0, 'Nói câu này chính là thừa nhận. Thử chèn *hereby*: *I **hereby** admit I was hasty.* vẫn ổn.'),
          P('I THINK I was wrong.', 'Tôi nghĩ là mình đã sai.', 1, 'Nghĩ là chuyện trong đầu, giống *believe* ở câu 2. So với *admit* ở câu 3: thừa nhận thì phải nói ra.'),
          P('I hereby INFORM you that you are sacked.', 'Nay tôi thông báo anh bị sa thải.', 0, 'Nói câu này chính là thông báo: nghe xong, người kia biết mình bị sa thải. Trong câu đã có sẵn *hereby*.'),
          P('I GIVE you supper every night.', 'Tối nào tôi cũng cho bạn ăn tối.', 1, 'Kể về một việc làm hằng ngày: *every night* ‘tối nào cũng’. Muốn cho ăn thì phải dọn cơm ra, nói suông không ai no.'),
          P('I WARN you not to come any closer.', 'Tôi cảnh cáo anh không được tới gần hơn nữa.', 0, 'Nói câu này chính là cảnh cáo: nghe xong là người kia đã bị cảnh cáo, dù có tới gần nữa hay không.'),
          P('I TRY to get this box open with a screwdriver.', 'Tôi tìm cách mở cái hộp này bằng tua vít.', 1, 'Mở hộp thì phải dùng tay và tua vít, nói không thì chưa phải là thử.'),
          P('I PRONOUNCE you man and wife.', 'Tôi tuyên bố hai người là vợ chồng.', 0, 'Nói xong, hai người thành vợ chồng, nếu người nói có thẩm quyền.'),
          P('I SENTENCE you to be hanged by the neck.', 'Tôi tuyên án anh bị treo cổ.', 0, 'Quan toà nói câu này chính là tuyên án: từ lúc ấy bị cáo mang án. Người khác nói thì không có hiệu lực.'),
        ],
      }),
      tip('Từ *hereby* nghĩa là ‘bằng chính lời này’. Chèn được *hereby* vào trước động từ mà câu vẫn ổn thì đó là **câu hành ngôn**. Sách coi đây là phép thử đáng tin nhất.', 'Phép thử hereby', '166'),
      ex({
        id: 'e44', no: 44, pg: '166–167', key: 'trang 226', type: 'choice', cols: 2, opts: ['Yes<small>chèn được</small>', 'No<small>không chèn được</small>'],
        en: 'Can *hereby* be acceptably inserted in the following utterances?', vi: 'Có thể chèn *hereby* vào chỗ trống trong các phát ngôn sau không?',
        items: [
          H('I ( ) GIVE notice that I will lock these doors in 60 seconds.', 'Tôi thông báo 60 giây nữa tôi sẽ khoá các cửa này.', 1, 'Nói ra chính là thông báo.'),
          H('I ( ) PROMISED him that I would be at the station at 3:00pm.', 'Tôi đã hứa với anh ấy 3 giờ chiều sẽ có mặt ở ga.', 0, 'Thì **quá khứ**: kể lại một lời hứa cũ.'),
          H('It ( ) GIVES me great pleasure to open this building.', 'Tôi rất vinh hạnh được khánh thành toà nhà này.', 0, 'Chủ ngữ là *it*, và *give pleasure* ‘đem lại niềm vui’ chỉ tả cảm xúc. Trong câu không có vị từ hành ngôn nào.'),
          H('I ( ) WARN you not to talk to my sister again.', 'Tôi cảnh cáo anh không được nói chuyện với em gái tôi nữa.', 1, 'Nói ra chính là cảnh cáo.'),
          H('I ( ) WARN you that you will fail.', 'Tôi báo trước là anh sẽ trượt.', 1, 'Nói ra chính là cảnh báo.'),
          H('They ( ) WARN her that she will fail.', 'Họ cảnh báo cô ấy là cô ấy sẽ trượt.', 0, 'Chủ ngữ **ngôi thứ ba**: kể lại việc người khác cảnh báo.'),
          H('I ( ) COMMAND you to teach first-year Semantics.', 'Tôi lệnh cho anh dạy môn Ngữ nghĩa năm thứ nhất.', 1, 'Nói ra chính là ra lệnh.'),
          { ...H('Tokyo ( ) IS the capital of Japan.', 'Tokyo là thủ đô của Nhật Bản.', 0, 'Câu này nêu một sự thật. Thủ đô không phải nhờ câu nói này mà có.') },
          H('I ( ) ASK you to mind your head.', 'Tôi xin bạn coi chừng cái đầu.', 1, 'Nói ra chính là yêu cầu.'),
          H('I ( ) BELIEVE in God the Father Almighty, Creator of Heaven and Earth.', 'Tôi tin kính Đức Chúa Trời là Cha toàn năng, Đấng tạo nên trời đất.', 0, 'Tin là chuyện trong lòng, giống câu 2 của Exercise 43.'),
        ],
      }),
      fix('Câu 8 của Exercise 44 sách in *Tokyo is the **captain** of Japan* ‘thuyền trưởng của Nhật Bản’; đúng ra là ***capital*** ‘thủ đô’.', '167'),

      h('4.5.2', 'Characteristics', 'Đặc điểm', '167–169'),
      p('Performative utterances contain a performative verb. **Many** of them have a first person singular subject and are in the present tense (Hurford & Heasley, 1984: 238). But some do **not** have *I* as the subject. In each pair below, (a) and (b) do the same thing.',
        'Câu hành ngôn có vị từ hành ngôn. **Phần nhiều** có chủ ngữ *I* và ở thì hiện tại (Hurford & Heasley, 1984: 238). Nhưng cũng có câu **không** dùng *I* làm chủ ngữ. Trong mỗi cặp dưới đây, (a) và (b) làm cùng một việc.'),
      tb({ cap: 'Ba cách tránh chữ I', pg: '167–169', head: ['Cách làm', '(b) Có người nói đứng ra', '(a) Không dùng *I*'], rows: [
        ['**4.5.2.1. Đổi sang bị động**, cho lịch sự hơn: chủ ngữ là người nghe', '1. ‘I hereby **forbid** you to leave this room.’<br>‘Nay tôi cấm anh rời khỏi phòng này.’', '1. ‘You **are** hereby **forbidden** to leave this room.’<br>‘Anh bị cấm rời khỏi phòng này.’'],
        ['chủ ngữ là việc bị cấm', '2. ‘I hereby **forbid** you to spit.’<br>‘Nay tôi cấm anh khạc nhổ.’', '2. ‘Spitting **is** hereby **forbidden**.’<br>‘Cấm khạc nhổ.’'],
        ['chủ ngữ là hành khách', '3. ‘I **request** all passengers on flight number forty-seven to proceed to gate ten.’<br>‘Tôi mời mọi hành khách của chuyến bay số 47 tới cổng số 10.’', '3. ‘All passengers on flight number forty-seven **are requested** to proceed to gate ten.’<br>‘Mời quý khách của chuyến bay số 47 tới cổng số 10.’'],
        ['chủ ngữ là thính giả', '4. ‘I (hereby) **remind** listeners that BBC wireless licenses expire on April 9th.’<br>‘Tôi xin nhắc thính giả: giấy phép dùng máy thu thanh của đài BBC hết hạn ngày 9 tháng Tư.’', '4. ‘Listeners **are** (hereby) **reminded** that BBC wireless licenses expire on April 9th.’<br>‘Quý thính giả được nhắc: giấy phép dùng máy thu thanh của đài BBC hết hạn ngày 9 tháng Tư.’'],
        ['**4.5.2.2. Thay *I* bằng *we***', '5. ‘My wife and I hereby **thank** you for the compliments you have paid us.’<br>‘Vợ chồng tôi xin cảm ơn những lời khen quý vị đã dành cho chúng tôi.’', '5. ‘**We** hereby **thank** you for the compliments you have paid us.’<br>‘Chúng tôi xin cảm ơn những lời khen quý vị đã dành cho chúng tôi.’'],
        ['**4.5.2.3. Thay *I* bằng *the management*** ‘ban quản lý’', '6. ‘I hereby **warn** customers that mistakes in change cannot be rectified once the customer has left the counter.’<br>‘Tôi xin lưu ý quý khách: tiền thối nhầm sẽ không được giải quyết khi quý khách đã rời quầy.’', '6. ‘**The management** hereby **warn** customers that mistakes in change cannot be rectified once the customer has left the counter.’<br>‘Ban quản lý xin lưu ý quý khách: tiền thối nhầm sẽ không được giải quyết khi quý khách đã rời quầy.’'],
      ] }),
      more('Chính Austin, người khởi xướng thuật ngữ này, cũng đã nêu những ngoại lệ kiểu ấy, như *Passengers are warned…* ‘Hành khách được cảnh báo…’ và *Notice is hereby given…* ‘Nay thông báo…’. Vì vậy không thể chỉ dựa vào ngôi hay thì để nhận ra câu hành ngôn.', { title: 'Ngoại lệ có từ đầu', src: '<a href="https://www.ebsco.com/research-starters/literature-and-writing/how-do-things-words-john-langshaw-austin">EBSCO, How to Do Things with Words</a>' }),

      h('4.5.3', 'Explicit and implicit performatives', 'Câu hành ngôn hiển ngôn và hàm ẩn', '169'),
      p('An **explicit** performative contains a performative verb. An **implicit** performative does **not**. The act is the same. Only the label is missing.', 'Câu hành ngôn **hiển ngôn** (*explicit*) có vị từ hành ngôn. Câu hành ngôn **hàm ẩn** (*implicit*) thì **không có**. Việc làm vẫn thế, chỉ thiếu cái nhãn gọi tên.'),
      tb({ pg: '169', head: ['Việc làm', 'Hiển ngôn: gọi tên việc mình làm', 'Hàm ẩn: làm mà không gọi tên'], rows: [
        ['**Cảnh báo**<br>*warning*', '‘I hereby **WARN** you that you will fail.’<br>‘Tôi cảnh báo là em sẽ trượt.’', '‘If you do not try your best, you’ll fail in the exam.’<br>‘Không cố hết sức thì em sẽ trượt.’'],
        ['**Hứa**<br>*promise*', '‘I **PROMISE** to give you a helpful hand when you are in need.’<br>‘Tôi hứa sẽ giúp bạn khi bạn cần.’', '‘If you need me at any time, just call.’<br>‘Cần tôi lúc nào thì cứ gọi.’'],
      ] }),
      tip('Hiển ngôn: nghe thấy tên việc trong câu (*warn, promise, thank, order*). Hàm ẩn: phải tự đặt tên cho việc ấy. Cả hai đều **làm việc bằng lời**.', 'Dễ nhớ'),
      ex({
        id: 'e45', no: 45, pg: '169–171', key: 'trang 226', type: 'text', cols: 2,
        en: 'Fill in each of the blanks with an appropriate word.', vi: 'Điền một từ thích hợp vào mỗi chỗ trống.',
        note: 'Bài này ôn lại **cả cuốn sách**. Câu 1 sách làm mẫu: ***Semantics** is a branch of linguistics which deals with meaning.* ‘Ngữ nghĩa học là ngành của ngôn ngữ học nghiên cứu về nghĩa.’ Mỗi lời giải có đường dẫn về bài học.',
        items: [
          B45(2, '___ is a relation in which various words have the same written form but have different meanings and sound forms.', 'Quan hệ giữa các từ viết giống nhau nhưng khác nghĩa và khác âm.', 'homography', 'Đồng tự: *lead* {/liːd/} ‘dẫn dắt’ và *lead* {/led/} ‘chì’. Xem [2.12](#sem-u2-12).'),
          B45(3, 'A ___ is a sentence that is necessarily false, as a result of the senses of the words in it.', 'Câu lúc nào cũng sai, do chính nghĩa của các từ trong câu.', 'contradiction', 'Câu nghịch lý, ví dụ *That girl is her own mother’s mother.* Xem [3.2](#sem-u3-2).'),
          B45(4, '___ is a relation in which the referent of a word is totally included in the referent of another word.', 'Quan hệ trong đó vật sở chỉ của từ này nằm trọn trong vật sở chỉ của từ kia.', 'hyponymy|inclusion', 'Quan hệ bao nghĩa: *rose* nằm trong *flower*. Xem [2.9](#sem-u2-9).'),
          B45(5, 'A ___ is an ideal string of words put together by the grammatical rules of a language.', 'Chuỗi từ lý tưởng do các quy tắc ngữ pháp của một ngôn ngữ ghép lại.', 'sentence', 'Câu. Dấu hiệu là *ideal string of words*: một chuỗi từ trừu tượng, chưa cần ai nói ra. Khác với mệnh đề (câu 7) và phát ngôn (câu 9). Xem [3.1](#sem-u3-1).'),
          B45(6, '___ is a relation in which two words have different (written and sound) forms and are opposite in meaning.', 'Quan hệ giữa hai từ khác nhau về chữ và âm, và ngược nhau về nghĩa.', 'antonymy', 'Trái nghĩa: *hot* ‘nóng’ và *cold* ‘lạnh’. Dấu hiệu là *opposite in meaning* ‘ngược nhau về nghĩa’. Xem [2.11](#sem-u2-11).'),
          B45(7, 'A ___ is that part of the meaning of the utterance of a declarative sentence which describes some state of affairs.', 'Phần nghĩa miêu tả một sự tình, có trong phát ngôn của một câu trần thuật.', 'proposition', 'Mệnh đề. Dấu hiệu là *part of the meaning*: mệnh đề là một phần **nghĩa**, không phải một chuỗi từ như câu. Xem [3.1](#sem-u3-1).'),
          B45(8, '___ is a relation in which various words have the same sound form but have different meanings and written forms.', 'Quan hệ giữa các từ đọc giống nhau nhưng khác nghĩa và khác chữ.', 'homophony', 'Đồng âm dị tự: *flour* ‘bột mì’ và *flower* ‘bông hoa’, cùng đọc là {/ˈflaʊə(r)/}. Xem [2.12](#sem-u2-12).'),
          B45(9, 'An ___ is the use by a particular speaker, on a particular occasion, for a particular purpose, of a piece of language, such as a sequence of sentences, or a single phrase, or even a single word.', 'Việc một người nói cụ thể, trong một dịp cụ thể, vì một mục đích cụ thể, dùng một mẩu ngôn ngữ: một chuỗi câu, một cụm từ, có khi chỉ một từ.', 'utterance', 'Phát ngôn. Dấu hiệu là ba chữ *particular*: có người nói cụ thể, dịp cụ thể, mục đích cụ thể. Xem [3.1](#sem-u3-1).'),
          B45(10, 'The ___ of a word or an expression is the relationship between that word or expression and the thing, the action, the event, the state of affairs, etc. it refers to.', 'Quan hệ giữa một từ ngữ và sự vật, hành động, sự kiện, sự tình… mà nó chỉ tới.', 'reference', 'Sở chỉ. Đừng nhầm với *referent* ‘vật sở chỉ’, tức là chính sự vật ấy. Xem [2.5](#sem-u2-3).'),
          B45(11, '___ is a violation of semantic rules to create nonsense.', 'Sự vi phạm các quy tắc ngữ nghĩa, tạo ra lời vô nghĩa.', 'anomaly', 'Tính bất thường: đúng ngữ pháp mà vô nghĩa, như *That bachelor is pregnant.* ‘Anh chàng độc thân đó đang mang thai.’ Xem [2.15](#sem-u2-15).'),
          B45(12, 'Semantic ___ are the smallest units of meaning in a word.', 'Những đơn vị nghĩa nhỏ nhất trong một từ.', 'features|feature', 'Nét nghĩa: *woman* = ' + F('+human', '+adult', '−male') + '. Động từ là *are*, nên cần danh từ số nhiều. Xem [2.1](#sem-u2-1).'),
          B45(13, '___ is a relation in which various words have the same (sound and written) form but have different meanings.', 'Quan hệ giữa các từ giống nhau cả âm lẫn chữ nhưng khác nghĩa.', 'homonymy', 'Đồng âm đồng tự: *bank* ‘ngân hàng’ và *bank* ‘bờ sông’. Xem [2.12](#sem-u2-12).'),
          B45(14, 'Any ambiguity resulting from the ambiguity of a word is ___ ambiguity.', 'Lưỡng nghĩa do một từ lưỡng nghĩa gây ra.', 'lexical', 'Lưỡng nghĩa **từ vựng**: vì *bank* có hai nghĩa nên *They were waiting at the bank* cũng hiểu được hai cách. Xem [2.14](#sem-u2-14).'),
          B45(15, '___ synonymy is a relation in which a polysemous word shares one of its meanings with another word.', 'Quan hệ trong đó một từ đa nghĩa có chung một nghĩa với từ khác.', 'partial', 'Đồng nghĩa **bộ phận**: *deep* chỉ trùng với *profound* ở một nghĩa, như trong *deep sympathy* ‘chia buồn sâu sắc’. Xem [2.10](#sem-u2-10).'),
          B45(16, 'A sentence is considered as ___ ambiguous when its structure permits more than one interpretation.', 'Câu lưỡng nghĩa về mặt này khi cấu trúc của nó cho phép hiểu hơn một cách.', 'structurally|syntactically|grammatically', 'Lưỡng nghĩa về **cấu trúc**. Chỗ trống đứng trước tính từ *ambiguous* nên cần trạng từ đuôi *-ly*. Xem [2.14](#sem-u2-14).'),
          B45(17, '___ is a relation in which a single word has two or more slightly different but closely related meanings.', 'Quan hệ trong đó một từ có hai nghĩa trở lên, hơi khác nhau nhưng liên quan chặt chẽ.', 'polysemy', 'Đa nghĩa. Khác với đồng âm đồng tự (câu 13): ở đây chỉ có **một** từ. Xem [2.13](#sem-u2-13).'),
          B45(18, 'An ___ sentence is one that is necessarily true, as a result of the senses of the words in it.', 'Câu lúc nào cũng đúng, do chính nghĩa của các từ trong câu.', 'analytic|analytical', 'Câu phân tích, trái với *contradiction* ở câu 3. Mạo từ *an* cho biết từ cần tìm bắt đầu bằng nguyên âm. Xem [3.2](#sem-u3-2).'),
          B45(19, 'Semantic meaning is context-free whereas ___ meaning is context-dependent.', 'Nghĩa ngữ nghĩa không cần ngữ cảnh, còn nghĩa này thì tuỳ ngữ cảnh.', 'pragmatic', 'Nghĩa **ngữ dụng**: cùng một câu mà đổi người nói, đổi tình huống thì đổi ý. *Whereas* ‘còn’ báo trước một từ đối lập với *semantic*. Xem [1.1–1.2](#sem-u1-1).'),
          B45(20, '___ is a relation in which various words have different (written and sound) forms but have the same or nearly the same meaning.', 'Quan hệ giữa các từ khác nhau về chữ và âm nhưng cùng nghĩa hoặc gần cùng nghĩa.', 'synonymy', 'Đồng nghĩa: khác chữ, khác âm mà cùng hoặc gần cùng nghĩa, như *buy* và *purchase* ‘mua’. Xem [2.10](#sem-u2-10).'),
          B45(21, 'A ___ performs some act and simultaneously describes that act.', 'Loại phát ngôn vừa làm một việc, vừa gọi tên việc ấy.', 'performative', 'Câu hành ngôn: nói *I promise …* là vừa hứa, vừa gọi tên việc hứa. Học ngay ở bài này: [4.5.1](#sem-u4-11-h1).'),
        ],
      }),
      sum(
        ['A performative does what it says. A constative is true or false.', 'Câu hành ngôn: nói là làm. Câu nhận định: đúng hoặc sai.'],
        ['Test it with *hereby*.', 'Thử bằng cách chèn *hereby*.'],
        ['Explicit: the performative verb is there. Implicit: it is not.', 'Hiển ngôn: có vị từ hành ngôn. Hàm ẩn: không có.'],
      ),
    ],
  });

  /* =============== 4.6 =============== */
  page({
    id: 'u4-12', nav: '4.6 Lịch sự, hợp tác, gián tiếp', short: '4.6', en: 'Politeness, co-operation and indirectness', vi: 'Tính lịch sự, sự hợp tác và cách nói gián tiếp', pg: '171–173',
    blocks: [
      lead('We want to be clear. We also want to be kind. Sometimes we cannot be both.', 'Ta muốn nói cho rõ. Ta cũng muốn nói cho dễ nghe. Có lúc không thể được cả hai.'),
      h('4.6.1', 'The principle of politeness', 'Nguyên tắc lịch sự', '171'),
      p('Leech (1983) proposes **two maxims** for the principle of politeness.', 'Về nguyên tắc lịch sự, Leech (1983) đưa ra **hai phương châm**.'),
      cards([
        { ic: 'heart', en: 'The approbation maxim', vi: 'Phương châm tán đồng', body: ['Minimize **dispraise** of the other. Maximize **praise** of the other.', 'Bớt **chê** người ta. Thêm **khen** người ta.'] },
        { ic: 'handshake', en: 'The tact maxim', vi: 'Phương châm xử trí', body: ['Minimize the **cost** to the other. Maximize the **benefit** to the other.', 'Bớt **phiền** cho người ta. Thêm **lợi** cho người ta.'] },
      ], { min: 280 }),
      p('That is why some utterances sound more polite than others. The **higher the cost** of the direct act, the more likely the speaker is to use an **indirect form**.', 'Vì vậy có câu nghe lịch sự hơn câu khác. Việc nhờ càng **phiền** người nghe thì người nói càng hay chọn **cách nói gián tiếp**.'),
      scl({ cap: 'Cùng một việc: dọn bàn', pg: '171', l: ['the least polite', 'kém lịch sự nhất'], r: ['the most polite', 'lịch sự nhất'], items: [['(1) ‘Set the table.’', '‘Dọn bàn đi.’'], ['(2) ‘**Can you** set the table?’', '‘Bạn dọn bàn được không?’'], ['(3) ‘**Could I possibly ask you to** set the table?’', '‘Không biết tôi có thể phiền bạn dọn bàn giúp được không?’']] }),
      more('Trong *Principles of Pragmatics* (1983), Leech nêu tất cả **sáu** phương châm lịch sự. Ngoài hai phương châm trên còn có: rộng rãi (*generosity*), khiêm tốn (*modesty*), đồng ý (*agreement*) và cảm thông (*sympathy*). Sách này chỉ dùng hai.', { title: 'Đủ bộ sáu phương châm', src: '<a href="https://en.wikipedia.org/wiki/Politeness_maxims">Wikipedia, Politeness maxims</a>' }),

      h('4.6.2', 'Politeness and co-operation', 'Lịch sự và hợp tác', '172'),
      p('Politeness and co-operation are **often in conflict**. Speakers have to notice the conflict and apply both principles flexibly in face-to-face conversation.', 'Lịch sự và hợp tác **thường mâu thuẫn** nhau. Người nói cần nhận ra điều đó và vận dụng linh hoạt cả hai nguyên tắc khi trò chuyện.'),
      dia([['Tom', '(1) ‘Do you like the wine I picked out?’', '‘Em thích chai vang anh chọn không?’'], ['Gina', '‘Not really.’', '‘Không thích lắm.’', 1]],
        { pg: '172', meantL: 'Trực tiếp, và là lời chê', meant: ['Gina strictly observes the maxim of **Relevance**. She answers the question, but she is not very polite.', 'Gina theo đúng phương châm về **tính quan yếu**: hỏi gì đáp nấy. Đổi lại, cô không được lịch sự cho lắm.'], note: F('+direct', '+negative') }),
      dia([['Tom', '(2) ‘Do you like the wine I picked out?’', '‘Em thích chai vang anh chọn không?’'], ['Gina', '‘It’s Italian, isn’t it?’', '‘Vang Ý phải không anh?’', 1]],
        { pg: '172', meantL: 'Gián tiếp, vẫn là lời chê', meant: ['Gina does **not** like it much. Tom asked about the **taste**, and she talks about the **country of origin**.', 'Gina **không** thích lắm. Tom hỏi về **vị**, cô lại nói sang **nơi sản xuất**.'], note: F('−direct', '+negative') + ' Câu đáp cố ý lạc đề, nên Tom tự hiểu. Như thế lịch sự hơn là nói thẳng.' }),
      p('*+direct* means that the answer says it openly, *−direct* that it only hints. *+negative* means that the answer is unfavourable.', '*+direct* là nói thẳng, *−direct* là nói vòng. *+negative* là câu đáp mang ý chê.'),

      h('4.6.3', 'Politeness and indirectness', 'Lịch sự và cách nói gián tiếp', '172–173'),
      p('Politeness and indirectness are closely related. An **indirect** negative response is **more polite** than a direct one.', 'Lịch sự và cách nói gián tiếp gắn chặt với nhau. Cùng là chê, chê **gián tiếp** thì **lịch sự hơn** chê thẳng.'),
      h3('(1)', 'Jenny: ‘Well, I’ve done this. I’ve dyed my hair blonde.’', '‘Đó, mình làm rồi. Mình nhuộm tóc vàng rồi.’', '172–173'),
      tb({ noth: true, head: ['Ed đáp', 'Nét', 'Hiểu ra sao'], rows: [
        ['(a) ‘You look **awful**.’<br>‘Trông cậu kinh quá.’', F('+direct', '+negative'), 'Chê thẳng.'],
        ['(b) ‘You look **amazing**.’<br>‘Trông cậu lạ lùng ghê.’', F('−direct', '±negative'), '*Amazing* **lưỡng nghĩa**: đẹp đến kinh ngạc, hay xấu đến kinh ngạc? Nhờ vậy Ed vừa **nói thật**, vừa **lịch sự hơn đôi chút**.'],
      ] }),
      h3('(2)', 'Jean: ‘What did the students say about my teaching?’', '‘Sinh viên nói gì về giờ dạy của mình?’', '173'),
      tb({ noth: true, head: ['Kate đáp', 'Nét', 'Hiểu ra sao'], rows: [
        ['(a) ‘Pretty **bad**.’<br>‘Tệ lắm.’', F('+direct', '+negative'), 'Nói thẳng ra.'],
        ['(b) ‘Let’s hope none of them are lawyers.’<br>‘Mong là không có ai trong số đó làm luật sư.’', F('−direct', '+negative'), 'Nói đùa: chê nhiều tới mức có thể đem ra kiện. Người nghe tự hiểu là kết quả **không tốt**.'],
        ['(c) ‘Some students are very positive.’<br>‘Có một số em khen lắm.’', F('−direct', '+negative'), 'Chỉ *some* ‘một số’ khen, vậy phần còn lại thì sao? Đây là hàm ngôn dựa vào phương châm về lượng.'],
      ] }),
      p('Both (b) and (c) **imply** that the evaluations were not good, instead of stating it. So they are more polite than *Pretty bad*.', 'Cả (b) và (c) đều **ngụ ý** là kết quả đánh giá không tốt, chứ không nói thẳng ra. Vì thế chúng lịch sự hơn *Pretty bad*.', '173'),
      tb({ cap: 'Hai nguyên tắc kéo về hai phía (bảng do trang web soạn)', head: ['Muốn', 'Thì nên', 'Giá phải trả'], rows: [
        ['**Hợp tác**<br>*co-operation*', 'nói đúng, đủ, đúng chuyện, rõ ràng', 'có thể làm người nghe phật lòng'],
        ['**Lịch sự**<br>*politeness*', 'bớt chê, bớt phiền; nói vòng', 'có thể kém rõ, người nghe phải suy ra'],
      ] }),
      fix('Trang 172 in *the co-**operation** principle*; các mục trước gọi là *the co-**operative** principle* ‘nguyên tắc hợp tác’.', '172'),
      ex({
        id: 'q16', title: 'Tự kiểm tra: chọn câu hợp tình', own: extra, type: 'choice', opts: ['*Approbation maxim*<small>phương châm tán đồng</small>', '*Tact maxim*<small>phương châm xử trí</small>'],
        en: 'Which politeness maxim is the speaker following?', vi: 'Người nói đang theo phương châm lịch sự nào?',
        items: [
          { q: Q('‘What a lovely garden you have!’', '‘Vườn nhà bác đẹp quá!’'), a: 0, w: 'Người nói thêm lời **khen** cho người nghe. Đó là nửa đầu của phương châm tán đồng: khen nhiều, chê ít.' },
          { q: Q('‘Let me carry that for you.’', '‘Để em xách giúp chị.’'), a: 1, w: 'Người nói nhận phần nặng, người nghe được **lợi**: đúng tinh thần của phương châm xử trí.' },
          { q: Q('‘Just take a minute to look at this, please.’', '‘Phiền bạn xem giúp tôi một phút thôi.’'), a: 1, w: 'Nhờ thì vẫn là nhờ, nhưng *just … a minute* ‘chỉ một phút’ làm cho việc ấy nghe **bớt phiền**.' },
          { q: Q('‘Your essay has some good ideas.’', '‘Bài của em có vài ý hay.’') + 'Người nói vừa đọc xong một bài còn rất nhiều lỗi.', a: 0, w: 'Tránh **chê** thẳng: chỉ nhắc tới chỗ hay. Từ *some* đủ để người nghe hiểu là còn nhiều chỗ chưa hay.' },
        ],
      }),
      ex({
        id: 'q17', title: 'Tự kiểm tra: câu nào lịch sự nhất?', own: extra, type: 'choice',
        en: 'Which utterance is the most polite?', vi: 'Trong mỗi nhóm, câu nào lịch sự nhất?',
        items: [
          { q: 'Mượn vở của một bạn mới quen.', o: ['*Lend me your notes.*<small>Cho mượn vở đi.</small>', '*Can you lend me your notes?*<small>Bạn cho mình mượn vở được không?</small>', '*Could I possibly borrow your notes?*<small>Không biết mình có thể mượn vở của bạn được không?</small>'], a: 2, w: 'Càng gián tiếp thì càng dễ từ chối, nên càng nhẹ nhàng. Câu một là mệnh lệnh; câu hai là câu hỏi; câu ba thêm *could* và *possibly*.' },
          { q: 'Bạn nấu một món rất mặn và hỏi: ‘Có ngon không?’', o: ['*It’s too salty.*<small>Mặn quá.</small>', '*I could drink a lot of water with this.*<small>Ăn món này chắc uống được nhiều nước lắm.</small>'], a: 1, w: 'Câu một ' + F('+direct', '+negative') + ', câu hai ' + F('−direct', '+negative') + '. Cùng ý chê, nhưng câu hai để người nghe tự suy ra.' },
        ],
      }),
      sum(
        ['Approbation: praise more, blame less. Tact: help more, cost less.', 'Tán đồng: thêm khen, bớt chê. Xử trí: thêm lợi, bớt phiền.'],
        ['Politeness and co-operation often pull against each other.', 'Lịch sự và hợp tác thường kéo ngược nhau.'],
        ['The more indirect, the more polite.', 'Càng gián tiếp, càng lịch sự.'],
      ),
    ],
  });

  /* =============== 4.7 =============== */
  const ic = LX.ic, two = (en, vi) => `<span class="en" lang="en">${LX.md(en)}</span><span class="vi">${LX.md(vi)}</span>`;
  /* người nói ở giữa, từ ngữ gần và xa */
  const near = (cap, rows) => html(`<figure class="tbw dxf"><figcaption><span>${cap}</span></figcaption><div class="dxg" style="--n:${rows.length + 1}"><div class="dxo">${ic('user')}<b>Người nói</b><span>ở đây, lúc này</span></div>
    <p class="dxh n">${two('proximal', 'gần người nói')}</p><p class="dxh f">${two('distal', 'xa người nói')}</p>
    ${rows.map((r) => `<div class="dxr"><h4>${ic(r[0])}${r[1]}</h4><p class="n">${two(r[2], r[3])}</p><p class="f">${two(r[4], r[5])}</p></div>`).join('')}</div></figure>`);
  page({
    id: 'u4-13', nav: '4.7 Trực chỉ', short: '4.7', en: 'Deixis', vi: 'Trực chỉ: trỏ bằng lời', pg: '173–176',
    blocks: [
      lead('Some words only point. To understand them, you have to know who is speaking, where and when.', 'Có những từ chỉ làm một việc là trỏ. Muốn hiểu chúng, phải biết ai đang nói, ở đâu, lúc nào.'),
      h('4.7.1', 'Definition', 'Định nghĩa', '173'),
      q('It means ‘pointing’ via language.', 'Yule, 1996: 9', 'Nghĩa là “trỏ” bằng ngôn ngữ.'),
      p('**Deixis** is a technical term from Greek. Any linguistic form used for this ‘pointing’ is a **deictic expression**, also called an **indexical**. You notice a strange object and ask *What’s that?* The word *that* points at something in the immediate context.',
        '**Trực chỉ** (*deixis*) là một thuật ngữ gốc Hy Lạp. Hình thức ngôn ngữ nào dùng để “trỏ” như thế đều gọi là **từ trực chỉ** (*deictic expression*, còn gọi là *indexical*). Thấy một vật lạ, bạn hỏi *What’s that?* ‘Kia là cái gì vậy?’ Từ *that* trỏ vào một thứ ngay trước mắt.'),
      more('Trên cánh cửa có tờ giấy: *I’ll be back here in an hour.* ‘Một tiếng nữa tôi quay lại đây.’ Nếu không biết **ai** viết, dán **ở đâu**, viết **lúc nào**, thì *I*, *here* và *in an hour* chẳng trỏ được vào đâu cả.', { title: 'Tờ giấy trên cửa' }),

      h('4.7.2', 'Classification', 'Ba loại trực chỉ', '173–175'),
      cards([
        { ic: 'users', en: '(i) Personal deixis', vi: 'Trực chỉ người: ai?', body: ['It can mark **person, gender, number** and **social relations** (Finegan, 1994: 178). Its usual markers are pronouns.', 'Có thể cho biết **ngôi, giống, số** và **quan hệ xã hội** (Finegan, 1994: 178). Thường gặp nhất là các đại từ.'], ex: '(1) ‘In this family, **we** rarely smoke or drink.’ ‘Nhà này chúng tôi ít khi hút thuốc hay uống rượu.’<br>(2) ‘Did **you** get the carton of milk I asked **you** to?’ ‘Em mua hộp sữa anh nhờ chưa?’' },
        { ic: 'map-pin', en: '(ii) Spatial deixis', vi: 'Trực chỉ không gian: ở đâu?', body: ['It marks the **position in space** of the referent (Finegan, 1994: 179). Common markers: *this, that*, and adverbs of place such as *here, there*.', 'Cho biết **vị trí trong không gian** của vật được nói tới (Finegan, 1994: 179). Thường gặp: *this, that* và các trạng từ chỉ nơi chốn như *here, there*.'], ex: '(3) ‘I’m **over here**.’ ‘Tôi ở đằng này.’<br>(4) ‘Would you like **this** one or **that** one?’ ‘Bạn thích cái này hay cái kia?’' },
        { ic: 'clock', en: '(iii) Temporal deixis', vi: 'Trực chỉ thời gian: lúc nào?', body: ['It marks the **position in time** of actions and events (Finegan, 1994: 180): words such as *before, last time, now, then, tomorrow*, or **tense** on the verb.', 'Cho biết **vị trí trong thời gian** của hành động, sự kiện (Finegan, 1994: 180): các từ như *before, last time, now, then, tomorrow*, hoặc **thì** của động từ.'], ex: '(5) ‘I walk**ed** to school every day.’ ‘Hồi đó ngày nào tôi cũng đi bộ tới trường.’<br>(6) ‘**Tomorrow** is a holiday.’ ‘Mai là ngày lễ.’' },
      ], { min: 260 }),
      tb({ cap: 'Đại từ tiếng Anh cho biết gì?', pg: '174', cls: 'symt', head: ['', 'Số ít', 'Số nhiều'], rows: [
        ['**Ngôi thứ nhất**', '*I*', '*we*'],
        ['**Ngôi thứ hai**', '*you*', '*you*'],
        ['**Ngôi thứ ba**', '*he* (giống đực), *she* (giống cái), *it*', '*they*'],
      ] }),
      p('English marks **gender** only in the third person singular: *he* and *she*. And unlike French, for example, the English *you* does **not** clearly show the social status of the hearer.', 'Tiếng Anh chỉ phân biệt **giống** ở ngôi thứ ba số ít: *he* và *she*. Và khác với tiếng Pháp chẳng hạn, từ *you* của tiếng Anh **không** cho thấy rõ địa vị xã hội của người nghe.', '174'),
      more('Tiếng Pháp có *tu* và *vous*. Tiếng Việt còn đi xa hơn: thường dùng **từ chỉ quan hệ họ hàng** để xưng và gọi, nên người nói phải biết mình là ai so với người nghe. Dưới đây là một chị tên Lan, trong một ngày.'
        + `<div class="tbw lan"><table><thead><tr><th>Chị Lan nói với</th><th>tự xưng là</th><th>tiếng Anh</th></tr></thead><tbody>${[['mẹ mình', 'con'], ['chồng', 'em'], ['em trai', 'chị'], ['con gái', 'mẹ'], ['học trò', 'cô'], ['người lạ', 'tôi']].map((r) => `<tr><td>${r[0]}</td><td><b>${r[1]}</b></td><td lang="en"><em>I</em></td></tr>`).join('')}</tbody></table></div>`,
        { title: 'Một chữ I, sáu cách xưng', src: '<a href="https://en.wikipedia.org/wiki/Vietnamese_pronouns">Wikipedia, Vietnamese pronouns</a>' }),

      h('', 'Near the speaker, away from the speaker', 'Gần người nói, xa người nói', '173–176'),
      p('Deictic words are measured **from the speaker**. Some are *proximal*, near the speaker. Others are *distal*, away from the speaker. This one picture explains most of the difficult cases in section 4.7.3.', 'Từ trực chỉ lấy **người nói** làm mốc. Có từ *proximal*, gần người nói. Có từ *distal*, xa người nói. Chỉ một hình này là đủ để hiểu gần hết những chỗ rắc rối ở mục 4.7.3.'),
      near('Lấy người nói làm mốc (hình do trang web soạn, gom ví dụ của sách)', [
        ['users', 'Người', 'I, we, you', 'người trong cuộc trò chuyện', 'he, she, they, somebody', 'người ngoài cuộc'],
        ['map-pin', 'Nơi chốn', 'this, here', 'này, ở đây', 'that, there', 'kia, ở đó'],
        ['clock', 'Thời gian', 'now, tonight', 'bây giờ, tối nay', 'then, that night', 'lúc đó, tối hôm đó'],
        ['milestone', 'Thì', 'walk', 'hiện tại', 'walked, could', 'quá khứ, hoặc điều khó có thật'],
        ['message-circle', 'Lời nói', '‘I’ll call you tonight.’', 'lời nói trực tiếp', 'He promised to call me that night.', 'lời nói gián tiếp'],
      ]),

      h('4.7.3', 'Complexity in the use of deictic expressions', 'Sáu chỗ rắc rối', '175–176'),
      h3('4.7.3.1', 'Who is *we*?', '*We* là chúng tôi hay chúng ta?', '175'),
      p('In English, *we* is potentially ambiguous. The **exclusive** *we* means the speaker plus others, **not** the hearer. The **inclusive** *we* takes in the hearer too (Yule, 1996: 11).', 'Từ *we* trong tiếng Anh có thể hiểu hai cách. *We* **loại trừ** (*exclusive*): người nói và những người khác, **không** có người nghe. *We* **bao gộp** (*inclusive*): có cả người nghe (Yule, 1996: 11).'),
      w('ctx', {
        title: 'Tiếng Việt buộc phải chọn', sub: 'Câu tiếng Anh y nguyên. Sang tiếng Việt thì phải chọn **chúng tôi** hay **chúng ta**. Tình huống do trang web đặt ra.', semL: 'Câu chữ', prL: 'We là những ai?',
        items: [
          { s: 'We clean up after ourselves around here.', vi: '(7) Ở đây, *we* tự dọn lấy những gì mình bày ra.', by: 'Người ở trọ', sem: ['A group that includes the speaker cleans up.', 'Một nhóm có người nói tự dọn dẹp.'], c: [
            { n: 'Nói với khách tới chơi', q: ['Khách', 'Your kitchen is so tidy!', 'Bếp nhà các bạn gọn quá!'], p: ['**Exclusive**: the speaker and the other residents, not the visitor.', '**Chúng tôi** tự dọn lấy. Khách không phải dọn.'] },
            { n: 'Nói với người mới dọn tới ở', q: ['Người mới', 'Who does the washing-up?', 'Ai rửa chén vậy?'], p: ['**Inclusive**: the speaker, the others, and the hearer too.', '**Chúng ta** tự dọn lấy. Bạn cũng phải dọn đấy!'] }] },
          { s: 'We are late.', vi: '*We* trễ rồi.', by: 'Nam', sem: ['A group that includes the speaker is late.', 'Một nhóm có người nói bị trễ.'], c: [
            { n: 'Nói với bạn đi cùng', q: ['Bạn đi cùng', 'Let’s have another coffee.', 'Uống thêm ly cà phê nữa đi.'], p: ['**Inclusive**: Nam and the friend.', '**Chúng ta** trễ rồi.'], x: 1 },
            { n: 'Nói với chủ nhà đang chờ', q: ['Chủ nhà', 'Come in, come in!', 'Vào đi, vào đi!'], p: ['**Exclusive**: Nam and the people with him, not the host.', '**Chúng tôi** tới trễ.'], x: 1 }] },
        ],
      }),
      h3('4.7.3.2', 'Third person: keeping a distance', 'Ngôi thứ ba: giữ khoảng cách', '175'),
      p('Third person forms carry a sense of **distance** (Yule, 1996: 11). They make a possible accusation **less direct**, as in 8(a). They can also turn a personal matter into an **impersonal** one, based on a general rule, as in 8(b).', 'Ngôi thứ ba tạo cảm giác **xa cách** (Yule, 1996: 11). Nhờ vậy lời trách móc nghe **bớt thẳng**, như ở 8(a). Nó cũng biến chuyện riêng thành chuyện chung, **không nhắm vào ai**, như theo một quy định, ở 8(b).'),
      tb({ pg: '175', head: ['Câu nói', 'Nghe ra sao'], cls: 'stk', noth: true, rows: [
        ['‘**You** didn’t clean up.’<br>‘Bạn không dọn dẹp.’', 'Chỉ thẳng mặt người nghe.'],
        ['8(a) ‘**Somebody** didn’t clean up after himself.’<br>‘Có người bày ra mà không dọn.’', 'Vẫn là trách, nhưng không nói rõ là ai.'],
        ['8(b) ‘**Each person** has to clean up after him or herself.’<br>‘Ai bày ra thì người ấy phải dọn.’', 'Nghe như một nội quy chung.'],
      ] }),
      h3('4.7.3.3', '‘I am not here now’', '‘Bây giờ tôi không có ở đây’', '175'),
      p('If *here* is the place where the speaker is speaking and *now* is the time of speaking, sentence (9) **should be nonsense**. Yet people say it into a **telephone answering machine**. They project *now* to the moment when somebody calls, not to the moment of recording.', 'Nếu *here* là chỗ người nói đang nói và *now* là lúc đang nói, thì câu (9) **đáng lẽ vô nghĩa**. Vậy mà người ta vẫn ghi âm câu ấy vào **máy trả lời điện thoại**. Từ *now* được dời tới lúc có người gọi đến, chứ không phải lúc ghi âm.'),
      dia([['Lời ghi sẵn trong máy', '(9) ‘I am not **here now**.’', '‘Bây giờ tôi không có ở đây.’', 1]], { pg: '175', saidL: '*Now* lúc ghi âm', said: ['Nonsense: the speaker is here, speaking.', 'Vô nghĩa: người nói đang ở đây mà nói.'], meantL: '*Now* lúc có người gọi đến', meant: ['Perfectly sensible: nobody is at home.', 'Hoàn toàn có lý: lúc ấy không có ai ở nhà.'] }),
      more('Các nhà triết học ngôn ngữ gọi đây là *answering machine paradox* ‘nghịch lý máy trả lời điện thoại’ và đến nay vẫn còn bàn cãi về cách giải thích.', { title: 'Một nghịch lý có tên hẳn hoi', src: '<a href="https://resolve.cambridge.org/core/journals/canadian-journal-of-philosophy/article/abs/answering-machine-paradox/8CA9D40D0CDDD7A208CCAF99A7C69E0C">Canadian Journal of Philosophy</a>' }),
      h3('4.7.3.4', '*Then*: past or future', '*Then*: trỏ về trước hay về sau', '176'),
      p('*Then* can point to the **past**, as in 10(a), or to the **future**, as in 10(b). Both are away from the speaker’s present time.', '*Then* có thể trỏ về **quá khứ**, như ở 10(a), hoặc tới **tương lai**, như ở 10(b). Cả hai đều ở xa thời điểm đang nói.'),
      tb({ pg: '176', head: ['Ví dụ', '*Then* là lúc nào?'], cls: 'stk', noth: true, rows: [
        ['10(a) ‘April 29th, 1999? I was in Hanoi **then**.’<br>‘Ngày 29 tháng Tư năm 1999 à? Lúc đó tôi ở Hà Nội.’', '← **quá khứ**: ngày 29-4-1999'],
        ['10(b) ‘Dinner at 8:30 on Friday? Okay, I’ll see you **then**.’<br>‘Ăn tối lúc 8 giờ 30 thứ Sáu nhé? Được, hẹn gặp bạn lúc đó.’', '**tương lai** →: 8 giờ 30 tối thứ Sáu'],
      ] }),
      h3('4.7.3.5', 'Tense: near and far', 'Thì: gần và xa', '176'),
      p('The present tense is the **proximal** form, the past tense is the **distal** form (Yule, 1996: 15). Two kinds of things are treated as distant from the speaker’s present situation: what happened **in the past**, as in 11(a), and, less obviously, what is **extremely unlikely**, as in 11(b).', 'Thì hiện tại là dạng **gần**, thì quá khứ là dạng **xa** (Yule, 1996: 15). Có hai thứ được coi là xa với tình cảnh hiện tại của người nói: việc **đã qua**, như ở 11(a), và ít thấy hơn, việc **rất khó xảy ra**, như ở 11(b).'),
      tb({ pg: '176', head: ['Ví dụ', 'Xa theo kiểu nào?'], cls: 'stk', noth: true, rows: [
        ['11(a) ‘At ten, I **could** ride a bicycle.’<br>‘Hồi mười tuổi, tôi đã biết đi xe đạp.’', 'Xa về **thời gian**: chuyện đã qua.'],
        ['11(b) ‘I **could** buy the house, if I **had** enough money.’<br>‘Nếu có đủ tiền thì tôi mua được căn nhà ấy.’', 'Xa với **thực tế**: hiện giờ tôi không có đủ tiền. Đây chính là [tiền giả định phản hàm thực](#sem-u4-3) đã học.'],
      ] }),
      h3('4.7.3.6', 'Direct and indirect speech', 'Lời nói trực tiếp và gián tiếp', '176'),
      p('Direct speech keeps the **near speaker** meaning. Indirect speech takes on the **away from speaker** meaning (Yule, 1996: 16). So *tonight* moves away and becomes *that night*.', 'Lời nói trực tiếp giữ nghĩa **gần người nói**. Lời nói gián tiếp mang nghĩa **xa người nói** (Yule, 1996: 16). Vì thế *tonight* bị kéo ra xa, thành *that night*.'),
      sw([['12(a) ‘I’ll call you **tonight**.’', '‘Tối nay anh gọi cho em.’', 'tonight|tối nay, gần', 'that night|tối hôm đó, xa', '12(b) *He promised to call me **that night**.* ‘Anh ấy hứa tối hôm đó sẽ gọi cho tôi.’']], { pg: '176' }),
      more('Các từ khác cũng bị kéo ra xa như thế khi thuật lại: *this* → *that*, *here* → *there*, *now* → *then*, *tomorrow* → *the next day*, *will* → *would*. Đó là lý do phía sau những bảng quy tắc “đổi sang câu tường thuật” mà bạn từng học thuộc.', { title: 'Vì sao câu tường thuật phải đổi từ?' }),
      fix('Trang 174: *a number of overlapping **distinction*** phải là *distinction**s***. Trang 175: *projection that now will apply* có lẽ là *project**ing** that*; *when he/she actually records the **word*** có lẽ là *word**s***. Trang 176 viết *then* áp dụng cho “both past in 10(a) and **present** in 10(b)”; xét theo ví dụ 10(b), phải là ***future*** ‘tương lai’.', '174–176'),

      ex({
        id: 'q18', title: 'Tự kiểm tra: từ in đậm trỏ vào đâu?', own: extra, type: 'choice', cols: 2, opts: ['*Personal*<small>chỉ người</small>', '*Spatial*<small>chỉ không gian</small>', '*Temporal*<small>chỉ thời gian</small>'],
        en: 'What kind of deixis is it?', vi: 'Đây là loại trực chỉ nào?',
        items: [
          { q: Q('‘Put the box over **there**.’', '‘Đặt cái hộp ở đằng kia.’'), a: 1, w: '*There* trỏ tới một chỗ ở xa người nói. Chỗ nào thì phải nhìn theo tay người nói mới biết.' },
          { q: Q('‘The meeting was **yesterday**.’', '‘Họp hôm qua rồi.’'), a: 2, w: '*Yesterday* là ngày nào thì tuỳ hôm nay là ngày nào. Mai nói lại câu này là đã trỏ sang ngày khác.' },
          { q: Q('‘**She** left an umbrella.’', '‘Cô ấy để quên một cây dù.’'), a: 0, w: '*She* trỏ tới một người nữ, không phải người nói cũng không phải người nghe: ngôi thứ ba, số ít, giống cái.' },
          { q: Q('‘Is **this** yours?’', '‘Cái này của bạn phải không?’'), a: 1, w: '*This* trỏ tới một vật ở gần người nói. Vật ở xa thì dùng *that*.' },
          { q: Q('‘We live**d** near the market.’', '‘Hồi đó nhà tôi ở gần chợ.’'), a: 2, w: 'Đuôi *-ed* đặt việc này vào quá khứ. Thì cũng là một cách trỏ.' },
          { q: Q('‘Can **you** hear me?’', '‘Bạn nghe tôi nói không?’'), a: 0, w: '*You* trỏ tới người đang nghe. Người khác nghe thì *you* lại là người ấy.' },
        ],
      }),
      ex({
        id: 'q19', title: 'Tự kiểm tra: chúng tôi hay chúng ta?', own: extra, type: 'choice', cols: 2, opts: ['Chúng tôi<small>exclusive</small>', 'Chúng ta<small>inclusive</small>'],
        en: 'Is the hearer included?', vi: 'Có tính cả người nghe không?',
        items: [
          { q: Q('‘**We** have a room for you on the third floor.’', '‘… có một phòng cho anh ở tầng ba.’') + 'Lễ tân nói với khách.', a: 0, w: 'Khách sạn có phòng, khách thì không. *We* loại trừ người nghe.' },
          { q: Q('‘Shall **we** dance?’', '‘… nhảy nhé?’'), a: 1, w: 'Rủ người nghe cùng nhảy, nên *we* gồm cả người nghe. *Shall we …?* là khuôn rủ rê quen thuộc.' },
          { q: Q('‘**We** are moving to Hue. We’ll miss you!’', '‘… sắp chuyển ra Huế. Nhớ bạn lắm!’'), a: 0, w: 'Người nghe ở lại, nên mới có chuyện nhớ nhau. *We* chỉ gồm những người dọn đi.' },
          { q: Q('‘**We** both know the answer, don’t we?’', '‘… cả hai đều biết đáp án mà, đúng không?’'), a: 1, w: '*Both* ‘cả hai’ ở đây là người nói và người nghe. Câu hỏi đuôi *don’t we?* cũng kéo người nghe vào.' },
        ],
      }),
      sum(
        ['Deixis is pointing with words: person, place, time.', 'Trực chỉ là trỏ bằng lời: người, nơi chốn, thời gian.'],
        ['The speaker is the centre. Words are near (*here, now*) or far (*there, then*).', 'Người nói là mốc. Từ nào cũng gần (*here, now*) hoặc xa (*there, then*).'],
        ['*We* may or may not include the hearer.', '*We* có thể gồm hoặc không gồm người nghe.'],
      ),
    ],
  });
})();
