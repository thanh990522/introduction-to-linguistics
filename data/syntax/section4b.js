/* Section 4, đề thi mẫu 3 và 4 (sách trang 187–196) */
(function () {
  const LX = window.LX, { p, lead, h, tb, tip, more, fix, sum, w, ex } = LX.B;
  const { T, essay, outl, dlg } = LX.exam;
  const page = (o) => LX.page('syntax', { unit: 'u4', ...o });
  const ownW = 'dàn ý và bài mẫu của trang web';

  /* hai mặt của nghĩa: từ–từ và từ–vật */
  const senseFig = '<div class="odg"><figure><figcaption>Sense: từ nối với từ, ngay trong ngôn ngữ</figcaption><svg viewBox="0 0 320 170" role="img" aria-label="Từ bear nối với cách nói tương đương a large furry animal qua đỉnh sense">'
    + '<path class="rt" d="M62 118 L150 44 L238 118 Z"/><text class="b" x="150" y="30">sense</text><text x="52" y="146">bear</text><text class="i" x="236" y="146">a large furry animal</text></svg></figure>'
    + '<figure><figcaption>Reference: từ nối với vật ngoài đời</figcaption><svg viewBox="0 0 320 170" role="img" aria-label="Từ bear nối với một con gấu bông ngoài đời qua đỉnh reference">'
    + '<path class="rt" d="M62 118 L150 44 L224 106"/><path class="rt dash" d="M72 128 H214"/><text class="b" x="150" y="30">reference</text><text x="44" y="146">bear</text>'
    + '<g class="bearp"><circle cx="232" cy="92" r="9"/><circle cx="268" cy="92" r="9"/><circle cx="250" cy="107" r="19"/><ellipse cx="250" cy="142" rx="22" ry="18"/><circle class="k" cx="243" cy="103" r="2.3"/><circle class="k" cx="257" cy="103" r="2.3"/><circle class="k" cx="250" cy="112" r="3"/></g></svg></figure></div>';
  const taxo = LX.R.map({ root: { k: 'b', en: 'language', vi: 'ngôn ngữ', x: 'superordinate · thượng danh', kids: [{ en: 'English', vi: 'tiếng Anh', x: 'hyponym · hạ danh' }, { en: 'Chinese', vi: 'tiếng Trung Quốc', x: 'hyponym · hạ danh' }, { en: '…', vi: '' }] } });

  /* =============== Đề 3 =============== */
  page({
    id: 'u4-3', nav: 'Đề 3 (năm 2003)', short: 'Section 4, đề 3', en: 'Sample test 3 (2003)', vi: 'Đề thi mẫu số 3, năm 2003', pg: '187–192',
    blocks: [
      lead('This paper is marked idea by idea, down to a fifth of a point. Every idea you name earns something, so never leave a blank.', 'Đề này chấm theo từng ý, có ý chỉ 0,2 điểm. Nêu được ý nào là có điểm ý ấy, nên đừng bao giờ bỏ trống.'),
      tb({ noth: true, cls: 'k1', head: ['Đề 3', 'Chi tiết'], rows: [
        ['Kỳ thi', 'Tuyển sinh sau đại học năm 2003, môn cơ sở Linguistics, Trường ĐH Khoa học Xã hội và Nhân văn, ĐHQG TP.HCM'],
        ['Thời gian', '180 phút'],
        ['Cấu trúc', 'I. Semantics, 4 phần, 10 điểm<br>II. Syntax, 5 phần, 10 điểm<br>III. Academic writing, 10 điểm'],
        ['Đáp án', 'Sách in đáp án đầy đủ, kèm điểm từng ý. Riêng phần Writing chỉ nêu năm ý bắt buộc.'],
      ] }),
      w('clock', { id: 't3', title: 'Đồng hồ làm bài', sub: 'Ba phần bằng điểm nhau nên chia đều 60 phút mỗi phần. Đề này làm Semantics trước.', parts: [['Semantics', 60], ['Syntax', 60], ['Writing', 60]] }),

      h('I', 'Semantics', 'Ngữ nghĩa', '187–190'),
      ex({ id: 'm1', title: 'Phần 1. Hai mặt của nghĩa từ', short: 'Semantics, phần 1', pg: 187, key: 'trang 189', type: 'open', qen: true, items: [
        { n: '1.1', q: 'Why is it said that sense and reference are two aspects of the meaning of a word?', a: 'Vì nghĩa của từ hiện ra trong đầu ta lúc thì như **sense**, lúc thì như **reference**.', w: T(['', 'Sense · nghĩa', 'Reference · sở chỉ'], [
          ['Quan hệ', '**trong** ngôn ngữ (*intra-linguistic*): giữa từ ấy và từ khác tương đương về nghĩa', '**ngoài** ngôn ngữ (*extra-linguistic*): giữa từ ấy và vật ngoài đời mà nó chỉ, gọi là *referent* ‘vật sở chỉ’'],
          ['Trả lời câu hỏi', '“Từ này **nghĩa là** gì?”', '“Từ này **chỉ** cái nào?”'],
        ]) + senseFig + '(Hai câu 1.1 và 1.2 cộng lại 3 điểm.)' },
        { n: '1.2', q: 'Which of the two first comes to the mind of a child who is exposed to his/her native language at an early stage (from the age of 8 months to the age of 15 months)?', a: '**Reference**, sở chỉ', w: 'Người lớn chỉ có một cách trò chuyện với trẻ tuổi này: vừa nói từ vừa **chỉ vào vật**, chẳng hạn chỉ con gấu bông và nói *bear*. Trẻ chưa có từ nào khác để cắt nghĩa từ mới, nên nối thẳng từ với vật. Ôn lại ở [mục 2.5, tab Ngữ nghĩa](#sem-u2-3-h1).' },
      ] }),
      ex({ id: 'm2', title: 'Phần 2. Nghĩa liên tưởng', short: 'Semantics, phần 2', pg: 187, key: 'trang 189', type: 'open', qen: true, items: [
        { q: 'What is the connotation of a word? Identify three possible (positive or negative) connotations of the word *titanic*.', a: 'Nghĩa liên tưởng là **những liên tưởng cộng thêm** vào nghĩa sở thị. ' + LX.feat('+romance / romantic', '+ship', '+sacrifice / sacrificial'), w: 'Nghĩa sở thị (*denotation*) của *titanic* chỉ là [+huge] ‘khổng lồ’. Ba liên tưởng trên là lãng mạn, con tàu, sự hy sinh. Chúng đến từ con tàu Titanic đắm năm 1912 và những câu chuyện kể về nó. Đáp án ghi “etc.”, nên ý khác cũng được, chẳng hạn [+disaster] ‘thảm hoạ’. Ôn lại ở [mục 2.6, tab Ngữ nghĩa](#sem-u2-4-h1). (1,5 điểm, mỗi ý 0,3)' },
      ] }),
      ex({ id: 'm3', title: 'Phần 3. Một câu, bốn câu hỏi', short: 'Semantics, phần 3', pg: 187, key: 'trang 190', type: 'open', qen: true, en: 'Read the following sentence carefully and answer the questions.', vi: 'Đọc kỹ câu sau rồi trả lời.', note: '*English is spoken in more parts of the world than any other language and by more people than any other tongue except Chinese.*<br>Tiếng Anh được nói ở nhiều nơi trên thế giới hơn mọi ngôn ngữ khác, và có nhiều người nói hơn mọi thứ tiếng khác, trừ tiếng Trung Quốc.<br>(Câu in trong đề bị lỗi, đã sửa ở đây. Xem phần đính chính cuối trang. 3,5 điểm)', items: [
        { q: 'Is there any instance of synonymy in the above sentence?', a: 'Có: *language* = *tongue*', w: 'Cả hai đều là ‘ngôn ngữ, thứ tiếng’. Người viết đổi từ để khỏi lặp.' },
        { q: 'What is the sense relation between the terms *English*, *language* and *Chinese*?', a: '**Hyponymy**, quan hệ bao nghĩa', w: '*Language* là từ **bao trùm** (superordinate, còn gọi là hypernym). *English* và *Chinese* là những từ **được bao** (hyponym). Cách phân loại từ trên xuống như thế gọi là *taxonomy* ‘phép phân loại’. Ôn lại ở [mục 2.9, tab Ngữ nghĩa](#sem-u2-9-h1).' + taxo },
        { q: 'Like many other words in English, *tongue* is a polysemous word, which can lead to lexical ambiguity when it is used in a certain utterance. Is the word *tongue* in the above sentence an instance of ambiguity?', a: '**Không**', w: 'Ngữ cảnh *English is spoken … by more people than any other tongue* chỉ cho hiểu *tongue* là ‘thứ tiếng’, không ai hiểu thành ‘cái lưỡi’. Từ đa nghĩa chỉ gây mơ hồ khi ngữ cảnh để ngỏ từ hai nghĩa trở lên. Ôn lại ở [mục 2.14.2, tab Ngữ nghĩa](#sem-u2-14-h2).' },
        { q: 'What is the figure of speech expressed through the use of *tongue* in the above sentence?', a: '**Metonymy**, phép hoán dụ', w: 'Cái lưỡi gắn liền với lời nói, nên *tongue* được gọi thay cho *language*, nhất là ngôn ngữ nói. Người bản ngữ dùng quen tới mức không còn để ý đó là hoán dụ. Ôn lại ở [mục 2.8.3, tab Ngữ nghĩa](#sem-u2-6-h1).<br>Tiếng Việt cũng có chuyện tương tự: ~tiếng~ là ‘âm thanh’, rồi thành ‘ngôn ngữ’ trong ~tiếng Anh, tiếng Việt~.' },
      ] }),
      ex({ id: 'm4', title: 'Phần 4. Cùng một câu, ba hành động', short: 'Semantics, phần 4', pg: '187–188', key: 'trang 190', type: 'choice', qen: true, en: 'Identify the speech act performed in the underlined utterance.', vi: 'Xác định hành động ngôn từ của phát ngôn gạch chân.', note: '*There’s a big hole in front of our classroom!* Có cái hố to trước lớp mình! (2 điểm)<br>Sáu loại hành động ngôn từ: [mục 4.4.3, tab Ngữ nghĩa](#sem-u4-8-h3).', opts: ['a directive · cầu khiến', 'a representative · biểu hiện', 'an expressive · biểu cảm'], items: [
        { q: 'A: Hey, buddy! <u>There’s a big hole in front of our classroom!</u><br>B: Thanks.', a: 0, w: 'A: Này, bạn ơi! … B: Cảm ơn.<br>A đang **cảnh báo** (*warning*) để B khỏi ngã. A muốn B làm một việc: tránh ra.' },
        { q: 'A: You know what I found on the first day of my new school year? <u>There’s a big hole in front of our classroom.</u><br>B: Really?', a: 1, w: 'A: Cậu biết hôm đầu năm học tớ thấy gì không? … B: Thật à?<br>A đang **kể một sự việc** (*stating / reporting a fact*).' },
        { q: 'A: Oh, my God! <u>There’s a big hole in front of our classroom!</u><br>B: It’s not unusual around here.', a: 2, w: 'A: Ôi trời ơi! … B: Quanh đây chuyện đó thường mà.<br>A đang **kêu lên** vì sửng sốt (*exclaiming*).' },
      ] }),
      tip('Muốn biết A làm gì, hãy nghe **B đáp gì**. B cảm ơn: A vừa cảnh báo. B hỏi *Really?*: A vừa báo tin. B nhún vai: A vừa kêu lên. Khi tự đặt tình huống, bạn cũng nên viết cả câu đáp của B.', 'Nghe câu đáp'),

      h('II', 'Syntax', 'Cú pháp', '188, 191–192'),
      ex({ id: 's1', title: 'Phần 1. Phân tích thành tố trực tiếp', short: 'Syntax, phần 1', pg: 188, key: 'trang 191', type: 'open', qen: true, en: 'Make a complete IC analysis of the following sentence, using an upside-down-T diagram.', vi: 'Phân tích trọn vẹn thành tố trực tiếp của câu sau bằng sơ đồ chữ T ngược.', note: 'Mẫu của đề: *She smiles happily.* Cô ấy mỉm cười vui vẻ. <div class="scroll">' + LX.cutHTML('[She | [smiles < happily]]') + '</div>', items: [
        { q: 'Research into the health effects of air pollution is ongoing.', a: 'Chín nhát cắt cho mười từ.', w: 'Nghiên cứu về tác hại của ô nhiễm không khí đối với sức khoẻ đang được tiến hành. (2 điểm) Cắt lần lượt từ trên xuống:<ol class="outl"><li>Chủ ngữ | vị ngữ: *Research into … pollution* | *is ongoing*</li><li>*is* | *ongoing*</li><li>Trung tâm | phần bổ nghĩa: *Research* | *into the health effects of air pollution*</li><li>Giới từ | bổ ngữ của nó: *into* | *the health effects of air pollution*. Kết cấu ngoại tâm nên **không** có mũi tên.</li><li>*the health effects* | *of air pollution*</li><li>*the* | *health effects*, rồi *health* | *effects*</li><li>*of* | *air pollution*, rồi *air* | *pollution*</li></ol>**Lưu ý của đáp án:** ngữ pháp chức năng coi cụm giới từ là kết cấu **nội tâm** với giới từ làm trung tâm. Theo cách ấy, *of air pollution* có thêm một mũi tên chỉ về *of*:<div class="scroll">' + LX.cutHTML('[of < [air > pollution]]') + '</div>Sơ đồ cả câu:', cut: '[[Research < [into | [[the > [health > effects]] < [of | [air > pollution]]]]] | [is < ongoing]]' },
      ] }),
      ex({ id: 's2', title: 'Phần 2. Cụm danh từ làm được những việc gì?', short: 'Syntax, phần 2', pg: 188, key: 'trang 191', type: 'open', qen: true, items: [
        { q: 'What are the syntactic functions typical of a noun phrase? Illustrate your answer with examples.', a: '**Chủ ngữ**, **tân ngữ** (trực tiếp, gián tiếp), **tân ngữ của giới từ**, **bổ ngữ** (của chủ ngữ, của tân ngữ).', w: 'Mỗi chức năng một ví dụ. Đáp án gọi NP sau giới từ là *object of the preposition*; Section 2 gọi là bổ ngữ của giới từ (prepC). Ôn lại ở [mục 2.2.2](#syntax-u1-3). (3 điểm)', fs: [
          ['S', 'S My dog | V:intrans is sleeping.', 'Con chó của tôi đang ngủ.'],
          ['iO, dO', 'S I | V:ditrans gave | iO the little boy | dO a toy.', 'Tôi cho cậu bé một món đồ chơi.'],
          ['prepC', 'S He | V:intens ’s | sC fond | P of | prepC Chinese tea.', 'Ông ấy thích trà Trung Quốc.'],
          ['sC', 'S She | V:intens is | sC a counsellor.', 'Cô ấy là chuyên viên tư vấn.'],
          ['oC', 'S I | V:complex consider | dO him | oC my archenemy.', 'Tôi coi hắn là kẻ thù số một của mình.'],
        ] },
      ] }),
      ex({ id: 's3', title: 'Phần 3. *Very beautiful* và *of great beauty*', short: 'Syntax, phần 3', pg: 188, key: 'trang 191', type: 'open', qen: true, items: [
        { q: 'Compare and contrast the following underlined phrases:<br>1. She is <u>very beautiful</u>.<br>2. She is <u>of great beauty</u>.', a: 'Giống về **vị trí** và **nghĩa**. Khác về **hình thức** và **văn phong**.', w: 'Cả hai câu: Cô ấy rất đẹp.' + T(['', '*very beautiful*', '*of great beauty*'], [
          ['Giống: vị trí', 'adjectival', 'adjectival'],
          ['Giống: nghĩa', '‘rất đẹp’', 'gần như cùng nghĩa'],
          ['Khác: hình thức', 'cụm tính từ (AP)', 'cụm giới từ (PP)'],
          ['Khác: văn phong', 'dùng ở đâu cũng được', '**trang trọng** hơn nhiều'],
        ]) + '(1 điểm, mỗi ý 0,2)' },
      ] }),
      ex({ id: 's4', title: 'Phần 4. Động từ nào không chịu bị động?', short: 'Syntax, phần 4', pg: 188, key: 'trang 192', type: 'open', qen: true, items: [
        { q: 'What are the types of verbs that do not allow passive transformation?', a: 'Hai nhóm: **mọi nội động từ**, kể cả động từ nối; và **một số ngoại động từ**, nhất là động từ chỉ trạng thái.', w: T(['Nhóm', 'Ví dụ', 'Vì sao'], [
          ['Nội động từ', '*He **worked** very hard.* Anh ấy làm việc rất chăm.', 'Không có tân ngữ nào để đưa lên làm chủ ngữ.'],
          ['Động từ nối', '*He **was** a marketeer.* Ông ấy từng làm nghề tiếp thị.', 'Phần đứng sau là bổ ngữ của chủ ngữ, không phải tân ngữ.'],
          ['Ngoại động từ chỉ trạng thái', '*He **has** two sisters.* Anh ấy có hai chị em gái.<br>{*}*Two sisters are had by him.*', '*Have* nói về **quan hệ**, không ai làm gì ai cả.'],
        ]) + 'Danh sách đầy đủ hơn (*resemble, lack, cost, weigh* …) ở [mục 11.4](#syntax-u2-7). (2 điểm)' },
      ] }),
      ex({ id: 's5', title: 'Phần 5. Ba loại mệnh đề danh ngữ', short: 'Syntax, phần 5', pg: 188, key: 'trang 192', type: 'open', qen: true, items: [
        { q: 'How many types of noun clauses are there? Give an example for each type.', a: 'Ba loại, gọi tên theo từ mở đầu: **that**, **whether / if**, **wh–**.', w: 'Ba loại ứng với ba kiểu câu gốc: câu kể, câu hỏi có–không, câu hỏi có từ để hỏi. Ôn lại ở [mục 17.3.1.1](#syntax-u2-12). (2 điểm)', fs: [
          ['that', 'S He | V:monotrans said | dO that he would come.', 'Anh ấy nói là sẽ đến.'],
          ['whether / if', 'S She | V:monotrans wanted to know | dO whether he could come.', 'Cô ấy muốn biết anh ấy có đến được không.'],
          ['wh–', 'S She | V:ditrans asked | iO me | dO who would come.', 'Cô ấy hỏi tôi ai sẽ đến.'],
        ] },
      ] }),

      h('III', 'Academic writing', 'Viết học thuật', '188, 192'),
      tb({ cap: 'Năm ý đáp án đòi hỏi trong bài', pg: 192, noth: true, cls: 'k1', head: ['Ý', 'English', 'Tiếng Việt'], rows: [
        ['1', '*Use the language appropriately in a given context.*', 'Dùng ngôn ngữ hợp với ngữ cảnh.'],
        ['2', '*Know linguistic forms, meanings and functions.*', 'Biết hình thức, ý nghĩa và chức năng của ngôn ngữ.'],
        ['3', '*Many forms can perform one function; one form can serve many functions.*', 'Nhiều hình thức làm được một chức năng, và một hình thức phục vụ nhiều chức năng.'],
        ['4', '*Choose the most appropriate form for the social context and the roles of the interlocutors.*', 'Chọn hình thức hợp nhất với bối cảnh và vai của người đối thoại.'],
        ['5', '*Manage the process of negotiating meaning with the interlocutors.*', 'Biết cùng người đối thoại làm rõ ý của nhau.'],
      ] }),
      ex({ id: 'w', title: 'Đề viết', short: 'Writing', pg: 188, own: ownW, type: 'open', qen: true, items: [
        { q: '“The goal of teachers who use the Communicative Approach is to have students become communicatively competent. While this has been the stated goal of many of the other methods, in the Communicative Approach the notion of what it takes to be communicatively competent is much expanded.” State the reason why you are for/against the above idea.', a: 'Tán thành: “năng lực giao tiếp” nay gồm thêm **chức năng**, **sự lựa chọn** và **việc làm rõ ý**, chứ không chỉ câu đúng.', w: 'Đề không giới hạn số từ và không ghi nguồn câu trích. Trong bài mẫu, số (1)–(5) đánh dấu năm ý đáp án đòi hỏi; khi làm bài thật thì bỏ các số này.' + essay([
          ['Nearly every teaching method promises that learners will be able to communicate. According to this statement, the Communicative Approach differs because it demands much more before it calls a learner competent. I am for this idea. Good communication needs not only correct sentences but also the ability to use them appropriately in a given context (1).', 'Hầu như phương pháp dạy nào cũng hứa người học sẽ giao tiếp được. Theo nhận định này, đường hướng giao tiếp khác ở chỗ nó đòi hỏi nhiều hơn hẳn rồi mới gọi một người học là có năng lực. Tôi tán thành. Muốn giao tiếp tốt, ngoài câu đúng còn phải biết dùng câu cho hợp ngữ cảnh (1).'],
          ['First, the approach widens the content of teaching. Learners need knowledge of forms, but also of meanings and functions (2), that is, of what people do with language: inviting, refusing, apologising. Form and function do not match one to one (3). A request can be made in many ways: ‘Open the window’, ‘Could you open the window?’ or ‘It’s hot in here, isn’t it?’ Conversely, the single form ‘Can you swim?’ may be a question about ability or the beginning of an invitation. A learner who knows only the grammar of these sentences does not yet know what they are for.', 'Thứ nhất, đường hướng này mở rộng nội dung dạy. Người học cần biết hình thức, nhưng cũng cần biết ý nghĩa và chức năng (2), tức là người ta làm gì bằng ngôn ngữ: mời, từ chối, xin lỗi. Hình thức và chức năng không khớp một đối một (3). Một lời đề nghị có nhiều cách nói: ‘Open the window’, ‘Could you open the window?’ hay ‘It’s hot in here, isn’t it?’ Ngược lại, chỉ một câu ‘Can you swim?’ có thể là câu hỏi về khả năng, cũng có thể mở đầu một lời rủ. Người chỉ biết ngữ pháp của các câu ấy thì chưa biết chúng dùng để làm gì.'],
          ['Second, competence includes choice. Among the available forms, a speaker must select the one that suits the situation and the roles of the people involved (4). ‘Open the window’ is natural between brothers, but it sounds rude when a student says it to a professor. Every word in it is correct; only the choice is wrong.', 'Thứ hai, năng lực gồm cả sự lựa chọn. Trong các hình thức có sẵn, người nói phải chọn cái hợp với tình huống và vai của những người trong cuộc (4). ‘Open the window’ nghe tự nhiên giữa anh em, nhưng thành khiếm nhã khi sinh viên nói với giáo sư. Từ nào cũng đúng, chỉ có lựa chọn là sai.'],
          ['Third, real conversation is not recited but negotiated (5). Speakers check, repeat, explain and repair: ‘Do you mean tomorrow?’, ‘Sorry, I didn’t catch that.’ Learners must manage this process with a partner, and drills alone cannot teach them how.', 'Thứ ba, hội thoại thật không phải đọc thuộc lòng mà là cùng nhau làm rõ ý (5). Người nói kiểm tra lại, lặp lại, giải thích, sửa lại: ‘Do you mean tomorrow?’, ‘Sorry, I didn’t catch that.’ Người học phải biết điều khiển quá trình ấy cùng người đối thoại, và chỉ luyện mẫu câu thì không học được.'],
          ['Some teachers object that so broad a goal leaves grammar behind. I do not think so. Linguistic forms remain part of the expanded notion; they are simply no longer the whole of it. A builder needs bricks, but a pile of bricks is not a house. For these reasons I support the statement.', 'Có giáo viên lo rằng mục tiêu rộng như thế sẽ bỏ rơi ngữ pháp. Tôi không nghĩ vậy. Hình thức ngôn ngữ vẫn nằm trong khái niệm mở rộng, chỉ là không còn chiếm trọn khái niệm ấy. Thợ xây cần gạch, nhưng một đống gạch chưa phải là ngôi nhà. Vì những lẽ đó, tôi ủng hộ nhận định trên.'],
        ]) },
      ] }),
      tb({ cap: 'Sai câu nào, ôn lại ở đâu', noth: true, head: ['Câu hỏi', 'Ôn lại'], rows: [
        ['Syntax 1: phân tích IC', '[Mục 21–25](#syntax-u3-2)'], ['Syntax 2: chức năng của NP', '[Mục 2.2.2](#syntax-u1-3)'], ['Syntax 3: AP và PP làm adjectival', '[Mục 6–7](#syntax-u2-2)'], ['Syntax 4: động từ và bị động', '[Mục 11.1–11.2](#syntax-u2-6), [11.3–11.4](#syntax-u2-7)'], ['Syntax 5: mệnh đề danh ngữ', '[Mục 17.3.1.1](#syntax-u2-12)'],
      ] }),
      fix('Trang 187: *that first **come*** → ***comes***; câu ở phần 3 in là *than **in** any other language by more people*, đúng ra là *than any other language **and** by more people*; *on **he** first day* → *on **the** first day*. Trang 188: *she **smile** happily* → ***smiles***; *is **going*** → *is **ongoing***; *teachers who **uses*** → ***use***. Trang 189: ***communicative** with a child* → ***communicate***; *referents of **word*** → *of **a** word*. Trang 190: *The synonymy found here **are*** → ***is***; *these **word*** → ***words***; *anther* → *another*; *that that* → *that*; ***illustration** act* → ***illocutionary** act*. Trang 191: *is **regarding** as* → *is **regarded** as*; *in direct object* → *indirect object*; *The syntactic **function** … are* → ***functions***. Trang 192: *two **sister*** → ***sisters***; *many different **form*** → ***forms***; *competence **involved*** → ***involves***.', '187–192'),
      sum(
        ['Sense links a word to words. Reference links a word to things.', '*Sense* nối từ với từ. *Reference* nối từ với vật.'],
        ['No object, no passive. A verb of state has an object but still refuses.', 'Không có tân ngữ thì không có bị động. Động từ trạng thái có tân ngữ mà vẫn không chịu.'],
        ['The same sentence can warn, report or exclaim. The situation decides.', 'Cùng một câu có thể cảnh báo, báo tin hay kêu lên. Tình huống quyết định.'],
      ),
    ],
  });

  /* =============== Đề 4 =============== */
  page({
    id: 'u4-4', nav: 'Đề 4 (không ghi năm)', short: 'Section 4, đề 4', en: 'Sample test 4', vi: 'Đề thi mẫu số 4', pg: '193–196',
    blocks: [
      lead('The shortest paper of the four: ten points in all. Every answer must stand on something, be it a tree, a test or a situation.', 'Đề ngắn nhất trong bốn đề: cả thảy mười điểm. Câu trả lời nào cũng phải có chỗ dựa: một cái cây, một phép thử hoặc một tình huống.'),
      tb({ noth: true, cls: 'k1', head: ['Đề 4', 'Chi tiết'], rows: [
        ['Kỳ thi', 'Môn thi cơ sở Linguistics, chuyên ngành Phương pháp giảng dạy tiếng Anh, Trường ĐH KHXH&NV, ĐHQG TP.HCM. Sách không ghi năm.'],
        ['Thời gian', '180 phút'],
        ['Cấu trúc', 'I. Syntax, 3 câu, 3 điểm<br>II. Semantics, 3 câu, 3 điểm<br>III. Writing, 250–300 từ, 4 điểm'],
        ['Đáp án', 'Sách in đủ, trừ câu Semantics 3 (tuỳ tình huống bạn đặt). Phần Writing chỉ có thang điểm.'],
      ] }),
      w('clock', { id: 't4', title: 'Đồng hồ làm bài', sub: 'Chia giờ theo điểm: 3, 3 và 4.', parts: [['Syntax', 54], ['Semantics', 54], ['Writing', 72]] }),

      h('I', 'Syntax', 'Cú pháp', '193–196'),
      ex({ id: 's1', title: 'Câu 1. Đặt luật hay ghi lại?', short: 'Syntax, câu 1', pg: 193, key: 'trang 194', type: 'open', qen: true, items: [
        { q: 'What is the difference between descriptivism and prescriptivism?', a: 'Quy phạm **đặt ra** luật. Miêu tả **ghi lại** thực tế.', w: T(['', 'Prescriptivism · quy phạm', 'Descriptivism · miêu tả'], [
          ['Mục đích', 'đặt quy tắc dùng “đúng”, thường bất kể người bản ngữ thật sự nói thế nào', 'miêu tả ngôn ngữ đúng như người bản ngữ đang dùng'],
          ['Tính chất', 'chủ quan, suy đoán', 'khách quan, thực nghiệm, dựa trên dữ liệu'],
          ['Ví dụ làm bằng chứng', 'thường là câu bịa ra cho vừa quy tắc', 'dữ liệu có thật, nói ra viết ra tự nhiên'],
        ]) + 'Ví dụ thêm: trước cụm *to **boldly** go*, nhà quy phạm bảo “không được chen gì giữa *to* và động từ”; nhà miêu tả ghi nhận người bản ngữ vẫn chen. (1 điểm)' },
      ] }),
      ex({ id: 's2', title: 'Câu 2. Ai cầm dao?', short: 'Syntax, câu 2', pg: 193, key: 'trang 194–195', type: 'open', qen: true, en: 'Paraphrase the sentence in two different ways and draw tree diagrams to show the ambiguity involved.', vi: 'Diễn đạt lại câu theo hai cách và vẽ sơ đồ cây cho thấy chỗ mơ hồ.', items: [
        { q: 'He killed the robber with a knife.', a: '*He used a knife to kill the robber.* / *He killed the robber who was carrying a knife.*', w: '**Phép thử:** đưa *with a knife* lên đầu câu thì chỉ còn nghĩa (a): ***With a knife**, he killed the robber.* Đổi sang bị động thì nghĩa (b) giữ cả cụm: ***The robber with a knife** was killed.*<br>Hai cây dưới đây giữ nguyên ký hiệu của đáp án. Ở Section 2–3, sách vẽ (b) hơi khác: PP móc vào cả cụm *the robber*. Ý chính vẫn là một: PP thuộc **động từ** hay thuộc **danh từ**. Ôn lại ở [mục 36](#syntax-u3-10). (1 điểm)', st: [
          { n: 'a', en: 'He used a knife to kill the robber.', vi: 'Anh ấy **dùng dao** giết tên cướp. PP nằm dưới VP.', t: '(S (NP (Pro He)) (VP (V killed) (NP (Art the) (N robber)) (PP (Prep with) (NP (Art a) (N knife)))))' },
          { n: 'b', en: 'He killed the robber who was carrying a knife.', vi: 'Anh ấy giết **tên cướp có dao**. PP nằm trong NP.', t: '(S (NP (Pro He)) (VP (V killed) (NP (Art the) (NP (N robber) (PP (Prep with) (NP (Art a) (N knife)))))))' },
        ] },
      ] }),
      ex({ id: 's3', title: 'Câu 3. Nhìn giống nhau, ruột khác nhau', short: 'Syntax, câu 3', pg: 193, key: 'trang 195–196', type: 'open', qen: true, en: 'Explain the difference between the underlined structures, which are apparently similar.', vi: 'Giải thích sự khác nhau giữa các cấu trúc gạch chân, nhìn qua thì giống nhau.', items: [
        { n: '3a', q: 'I never accept the idea <u>that public housing can’t be beautiful</u>.<br>I can’t understand the idea <u>that he has been toying with</u>.', a: 'Câu 1: mệnh đề **danh ngữ**, làm **đồng vị** (= *the idea*). Câu 2: mệnh đề **tính ngữ**, bổ nghĩa sau cho *the idea*.', w: 'Tôi không bao giờ chấp nhận cái ý cho rằng nhà ở xã hội không thể đẹp.<br>Tôi không hiểu nổi cái ý mà anh ta cứ vờn qua vờn lại.' + T(['Phép thử', 'Câu 1', 'Câu 2'], [
          ['Nối bằng *is*', '✓ *The idea **is** that public housing can’t be beautiful.*', '✗ {*}*The idea **is** that he has been toying with.*'],
          ['Đổi *that* thành *which*', '✗ {*}*the idea **which** public housing can’t be beautiful*', '✓ *the idea **which** he has been toying with*'],
          ['Trong mệnh đề có chỗ trống?', 'không, đủ thành phần', 'có, sau *with*: *toying with φ*'],
        ]) + 'Section 2 gọi phần thứ nhất là **bổ ngữ của danh từ** (nC), xem [mục 9–10](#syntax-u2-5).', fs: [
          ['1', 'H the idea | nC that public housing can’t be beautiful', 'Mệnh đề **chính là** nội dung của ý ấy.'],
          ['2', 'H the idea | M that he has been toying with', 'Mệnh đề cho biết **ý nào**.'],
        ] },
        { n: '3b', q: 'He <u>turned off the motorway at Lancaster</u>.<br>He <u>turned off the light in the living room</u>.', a: 'Câu 1: **nội động từ** *turned* + cụm giới từ *off the motorway*. Câu 2: **động từ cụm** *turned off* + tân ngữ trực tiếp.', w: 'Anh ấy rẽ khỏi đường cao tốc ở Lancaster.<br>Anh ấy tắt đèn phòng khách.' + T(['Phép thử', '*turned off the motorway*', '*turned off the light*'], [
          ['Dời *off* ra sau', '✗ {*}*turned the motorway **off***', '✓ *turned the light **off***'],
          ['Thay bằng *it*', '*turned **off it***', '*turned **it off***'],
          ['Hỏi', '***Where** did he turn off?*', '***What** did he turn off?*'],
        ]) + 'Ôn lại ở [mục 34](#syntax-u3-8). (Cả câu 3: 1 điểm)', fs: [
          ['1', 'S He | V:intrans turned | opA:of_Direction off the motorway | opA:of_Location at Lancaster.', ''],
          ['2', 'S He | V:monotrans turned off | dO the light in the living room.', ''],
        ] },
      ] }),

      h('II', 'Semantics', 'Ngữ nghĩa', '193, 196'),
      ex({ id: 'm1', title: 'Câu 1. Từ thay và tiền giả định', short: 'Semantics, câu 1', pg: 193, key: 'trang 196', type: 'open', qen: true, items: [
        { n: '1a', q: 'What are proforms? Give two examples to illustrate.', a: 'Những hình thức dùng để **thay** cho các thành phần khác nhau trong câu.', w: dlg(['A: *I hope you can come.*', 'A: Tôi mong bạn đến được.'], ['B: *I hope **so**.*', 'B: Tôi cũng mong thế.']) + '*So* thay cho *that I can come*.' + dlg(['A: *I like green tea.*', 'A: Tôi thích trà xanh.'], ['B: *We **do** too.*', 'B: Chúng tôi cũng thích.']) + '*Do* thay cho *like green tea*. Phép thử thay thế ở [mục 37](#syntax-u3-11) dùng chính những từ này. (½ điểm)' },
        { n: '1b.1', q: 'Identify the presupposition: *Where did you buy the motorbike?*', a: '*You bought the motorbike.*', w: 'Bạn mua xe máy ở đâu? Câu hỏi có từ *wh–* coi phần còn lại là chuyện đã rồi, nên đây là tiền giả định **cấu trúc** ([Tô Minh Thanh 2007: 118](#sem-u4-3-h2)). (¼ điểm)' },
        { n: '1b.2', q: 'Identify the presupposition: *You are late for the meeting again.*', a: '*You were late before.*', w: 'Bạn lại họp muộn nữa rồi. Chữ *again* ‘lại’ gánh cả tiền giả định, nên đây là tiền giả định **từ vựng** ([2007: 116](#sem-u4-3-h1)). (¼ điểm)' },
      ] }),
      ex({ id: 'm2', title: 'Câu 2. Hình thái tu từ', short: 'Semantics, câu 2', pg: 193, key: 'trang 196', type: 'open', qen: true, en: 'Interpret the meaning of the following sentences and identify the kinds of figurative language used.', vi: 'Giải nghĩa các câu sau và gọi tên hình thái tu từ. (½ điểm)', items: [
        { n: 'a', q: 'Don’t substitute the good for the best.', a: '**Metonymy**, phép hoán dụ', w: 'Đừng lấy cái tốt thế chỗ cái tốt nhất. *The good* gọi tên **tính chất** để chỉ **việc** có tính chất ấy: *good work*.<br>Đáp án in câu khác với đề: *… for **the bad***, và giải *the good, the bad* là *good work, bad work*. Câu nào thì phép tu từ vẫn là hoán dụ. Ôn lại ở [mục 2.8.3, tab Ngữ nghĩa](#sem-u2-6-h1).' },
        { n: 'b', q: 'The man is a demon of energy.', a: '**Metaphor**, phép ẩn dụ', w: 'Người đàn ông ấy tràn trề năng lượng, hoạt động không biết mệt. Người đàn ông được ngầm ví với *demon* ‘con quỷ’, không có *like* hay *as*. Ôn lại ở [mục 2.8.1, tab Ngữ nghĩa](#sem-u2-5-h2).' },
      ] }),
      ex({ id: 'm3', title: 'Câu 3. Hành động ngôn từ', short: 'Semantics, câu 3', pg: 193, own: 'sách để mở, tuỳ tình huống; dưới đây là gợi ý', type: 'open', qen: true, en: 'Provide situations, interpret the meaning and then classify the following utterances into different kinds of speech acts.', vi: 'Nêu tình huống, giải nghĩa và xếp loại hành động ngôn từ của các phát ngôn sau. (1,5 điểm)', note: 'Đáp án ghi: *no situation: no marking*, không có tình huống thì không chấm. Luyện thêm cùng dạng với [bài tập 40–41, tab Ngữ nghĩa](#sem-u4-9).', items: [
        { n: 'a', q: 'We are going to be in the rainy season!', a: '**A directive**, hành động cầu khiến gián tiếp', w: dlg(['Wife [looking up at the ceiling]: *There’s still a hole in the roof. **We are going to be in the rainy season!***', 'Vợ [nhìn lên trần]: Mái nhà vẫn còn lỗ thủng. Sắp vào mùa mưa rồi đấy!'], ['Husband: *All right, I’ll fix it this weekend.*', 'Chồng: Được rồi, cuối tuần này anh sửa.']) + 'Người vợ gián tiếp giục chồng sửa mái, và anh chồng hiểu ngay.' },
        { n: 'b', q: 'What time is it according to your watch?', a: '**A rogative**, hỏi để xin thông tin', w: dlg(['Hoa: *My watch has stopped. **What time is it according to your watch?***', 'Hoa: Đồng hồ tớ chết rồi. Đồng hồ cậu mấy giờ?'], ['Minh: *Ten past nine.*', 'Minh: Chín giờ mười.']) + 'Hoa trực tiếp xin một thông tin mình chưa biết. Nếu cô giáo hỏi câu ấy với học sinh vào lớp muộn thì cô đang gián tiếp **trách**: *expressive*.' },
        { n: 'c', q: 'We always call him “Jack of all trades.”', a: '**A representative**, hành động biểu hiện', w: dlg(['A: *Who repaired the fan?*', 'A: Ai sửa cái quạt thế?'], ['B: *Nam did. He can cook, sew and fix cars, too. **We always call him “Jack of all trades.”***', 'B: Nam đấy. Cậu ấy còn biết nấu ăn, may vá, sửa xe. Bọn tớ vẫn gọi cậu ấy là “ông trăm nghề”.']) + 'B kể một sự việc để A biết về Nam. *Jack of all trades* là người việc gì cũng biết làm.' },
      ] }),

      h('III', 'Writing', 'Viết', '194, 196'),
      p('Write an essay of about 250–300 words on either topic.', 'Viết một bài luận khoảng 250–300 từ, chọn một trong hai đề.'),
      tb({ cap: 'Thang điểm (4 điểm)', pg: 196, noth: true, head: ['Tiêu chí', 'Điểm'], rows: [['*Content* · nội dung', '1'], ['*Organisation* · bố cục', '1'], ['*Grammar* · ngữ pháp', '1'], ['*Language use* · cách dùng ngôn ngữ', '1']] }),
      ex({ id: 'w', title: 'Hai đề viết', short: 'Writing', pg: 194, own: ownW, type: 'open', qen: true, items: [
        { q: 'English has played an important part in providing employment opportunities for many people in Vietnam.', a: 'Đồng ý: tiếng Anh tạo ra việc, mở rộng việc, và giúp người ta tự làm ra việc.', w: essay([
          ['Look at any page of job advertisements in Vietnam and one line keeps returning: ‘good command of English’. The language has become more than a school subject. For many people it is the door to a job, and sometimes the job itself.', 'Mở bất kỳ trang tuyển dụng nào ở Việt Nam, bạn sẽ gặp đi gặp lại một dòng: ‘good command of English’. Tiếng Anh không còn chỉ là một môn học. Với nhiều người, nó là cánh cửa dẫn tới việc làm, và đôi khi chính là việc làm.'],
          ['The clearest examples are occupations that could not exist without English. Teachers, translators, interpreters and tour guides earn their living directly from it. As more families want their children to learn the language, schools and language centres need more teachers, and many students pay for their own studies by giving private lessons.', 'Rõ nhất là những nghề không có tiếng Anh thì không tồn tại. Giáo viên, biên dịch, phiên dịch, hướng dẫn viên du lịch sống trực tiếp nhờ nó. Càng nhiều gia đình muốn con học tiếng Anh thì trường học và trung tâm càng cần giáo viên, và nhiều sinh viên tự trang trải việc học bằng cách dạy kèm.'],
          ['English also helps people whose main skill is something else. An engineer in a foreign company reads manuals and writes reports in English; a hotel receptionist welcomes guests from many countries; a programmer may work every day with a team on the other side of the world. English is not their profession, but without it they might not have been chosen.', 'Tiếng Anh cũng giúp những người có nghề chính khác. Kỹ sư ở công ty nước ngoài đọc tài liệu và viết báo cáo bằng tiếng Anh; lễ tân khách sạn đón khách từ nhiều nước; lập trình viên có thể làm việc hằng ngày với một nhóm ở bên kia địa cầu. Tiếng Anh không phải nghề của họ, nhưng thiếu nó có lẽ họ đã không được chọn.'],
          ['In addition, the language lets people create their own work. A woman who sells handmade bags can describe them online to customers abroad, and a farmer can turn a quiet house into a homestay for foreign guests. For such people, a few hundred useful words may be worth more than a certificate on the wall.', 'Ngoài ra, tiếng Anh giúp người ta tự tạo việc làm. Người bán túi thủ công có thể giới thiệu hàng trên mạng cho khách nước ngoài, còn một nông dân có thể biến ngôi nhà yên tĩnh của mình thành homestay đón khách nước ngoài. Với những người ấy, vài trăm từ dùng được có khi quý hơn một tấm bằng treo tường.'],
          ['Of course, English is not a magic key. It cannot replace professional knowledge, honesty or hard work. Still, when two candidates are equally skilled, the one who can use English usually has the wider choice. For many Vietnamese people, therefore, learning it is an investment in their working lives.', 'Dĩ nhiên, tiếng Anh không phải chìa khoá thần. Nó không thay được kiến thức chuyên môn, sự trung thực hay siêng năng. Nhưng khi hai ứng viên giỏi nghề như nhau, người dùng được tiếng Anh thường có nhiều lựa chọn hơn. Vì thế, với nhiều người Việt Nam, học tiếng Anh là đầu tư cho cả đời làm việc.'],
        ]) },
        { q: 'Advantages and disadvantages in teaching English to adult learners in the current situation in Vietnam.', a: 'Người lớn **biết mình cần gì** nhưng **thiếu thời gian và ngại sai**.', w: '**Dàn ý gợi ý**' + outl([
          ['Opening: an evening class, thirty adults who have just finished a day’s work. Thesis: they are rewarding learners, but they need a different kind of teaching.', 'Mở bài: một lớp buổi tối, ba mươi người lớn vừa xong một ngày làm việc. Luận điểm: dạy họ rất đáng công, nhưng phải dạy theo cách khác.'],
          ['Advantage 1: clear goals. They learn for promotion, a certificate, travel or study abroad, so they do not need to be pushed.', 'Thuận lợi 1: mục tiêu rõ. Họ học để thăng tiến, lấy chứng chỉ, đi lại hay du học, nên không cần thúc.'],
          ['Advantage 2: experience of life. They bring opinions, stories and knowledge of their jobs, which make discussion easy to start.', 'Thuận lợi 2: vốn sống. Họ mang tới lớp ý kiến, chuyện kể, hiểu biết nghề nghiệp, nên rất dễ mở một cuộc thảo luận.'],
          ['Advantage 3: they can study rules consciously and compare English with Vietnamese.', 'Thuận lợi 3: họ hiểu quy tắc một cách có ý thức và so sánh được tiếng Anh với tiếng Việt.'],
          ['Disadvantage 1: little time and energy. Work and family come first, so attendance is irregular and homework is often left undone.', 'Khó khăn 1: ít thời gian và sức lực. Việc làm và gia đình đứng trước, nên đi học thất thường và bài tập hay bỏ dở.'],
          ['Disadvantage 2: fear of losing face. Many would rather stay silent than make a mistake in front of younger classmates.', 'Khó khăn 2: sợ mất mặt. Nhiều người thà im lặng còn hơn nói sai trước bạn học trẻ tuổi hơn.'],
          ['Disadvantage 3: mixed levels in one class, and pronunciation habits that are hard to change.', 'Khó khăn 3: trình độ chênh lệch trong một lớp, và thói quen phát âm khó sửa.'],
          ['What a teacher can do: short practical tasks, pair work before speaking to the whole class, materials taken from the learners’ own jobs.', 'Giáo viên có thể làm gì: bài tập ngắn và thiết thực, nói theo cặp trước khi nói trước lớp, lấy tài liệu từ chính công việc của học viên.'],
          ['Conclusion: with adults, half of teaching is respect for their time.', 'Kết bài: dạy người lớn, một nửa là biết quý thời gian của họ.'],
        ]) },
      ] }),
      tb({ cap: 'Sai câu nào, ôn lại ở đâu', noth: true, head: ['Câu hỏi', 'Ôn lại'], rows: [
        ['Syntax 2: PP thuộc động từ hay danh từ', '[Mục 33.1–2](#syntax-u3-6), [mục 36](#syntax-u3-10)'], ['Syntax 3a: bổ ngữ hay bổ nghĩa của danh từ', '[Mục 9–10](#syntax-u2-5)'], ['Syntax 3b: động từ cụm', '[Mục 34](#syntax-u3-8)'], ['Semantics 1a: từ thay', '[Mục 37](#syntax-u3-11)'],
      ] }),
      more('Đọc cả bốn đề một lượt, bạn sẽ thấy các câu hỏi lặp lại. **Mơ hồ cấu trúc**: đề 1, 2, 4 (đề 2 và 4 đòi vẽ cây). **Hai kiểu ngữ pháp**: đề 1, 4. **Hành động ngôn từ**: cả bốn đề. **Tiền giả định**: đề 1, 2, 4. **Hình thái tu từ**: cả bốn đề. Ít thời gian thì ôn năm mục này trước.', { title: 'Bốn đề hỏi gì nhiều nhất?' }),
      fix('Trang 193: *“Jack of all **the** trades”* → *“Jack of all **trades**”*, dạng quen dùng của thành ngữ. Trang 194: *descriptism* → *descriptivism*; *either **topics*** → *either **topic***; *employment **opportunity** for many people* → ***opportunities***; ***adults** learners* → ***adult** learners*. Trang 195: *is **a** adjective/relative clause* → ***an** adjective/relative clause*. Trang 196: *different elements in **sentence*** → *in **a** sentence*; câu Semantics 2a ở đề (tr. 193) là *for **the best***, ở đáp án lại là *for **the bad***.', '193–196'),
      sum(
        ['Attach the PP to the verb and you get the tool. Attach it to the noun and you get the owner.', 'Gắn PP vào động từ thì ra công cụ. Gắn vào danh từ thì ra người mang nó.'],
        ['The idea *is* that … → noun clause. The idea *which* … → adjective clause.', 'Nối được bằng *is* → mệnh đề danh ngữ. Đổi được sang *which* → mệnh đề tính ngữ.'],
        ['Phrasal verb: the particle can move. Preposition: it cannot.', 'Động từ cụm: tiểu từ dời được. Giới từ: không dời được.'],
      ),
    ],
  });
})();
