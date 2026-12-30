/* Section 4: Utterance meaning (3). Mục 4.4 Speech acts (tr. 146–165), bài tập 40–42 */
(function () {
  const { p, lead, h, h3, cards, tip, more, fix, tb, q, w, sum, ex, ul, dia } = LX.B;
  const page = (o) => LX.page('sem', { unit: 'u4', crumb: 'Section 4. Nghĩa của phát ngôn', ...o });
  const Q = LX.qs, D = LX.dia, extra = 'câu hỏi thêm, ngoài sách';
  const dir = 'trực tiếp', ind = 'gián tiếp';
  /* một đoạn hội thoại + việc người nói đang làm bằng lời */
  const act = (pg, lines, kind, how, en, vi, note) => dia(lines, { pg, meantL: `${kind}, ${how}`, meant: [en, vi], note });

  /* =============== 4.4 (a) =============== */
  page({
    id: 'u4-8', nav: '4.4 (a) Hành động ngôn từ', short: '4.4.1–4.4.4', en: 'Speech acts', vi: 'Hành động ngôn từ: nói tức là làm', pg: '146–152',
    blocks: [
      lead('We do things with words. We promise, warn, thank, name and dismiss.', 'Ta làm đủ thứ việc bằng lời. Ta hứa, cảnh báo, cảm ơn, đặt tên, cách chức.'),
      q('An important part of the meaning of utterances is what speakers do by uttering them.', 'Hurford & Heasley, 1984', 'Một phần quan trọng trong nghĩa của phát ngôn là việc người nói làm khi nói ra nó.'),
      h('4.4.1', 'Definition', 'Định nghĩa', '146'),
      p('A **speech act** is an utterance seen as “a functional unit in communication” (Richards et al., 1987: 265). People often think that actions and words are entirely distinct. In fact many actions can be performed **with words** (Hurford & Heasley, 1984: 235).',
        '**Hành động ngôn từ** (*speech act*) là phát ngôn được nhìn như **một đơn vị chức năng trong giao tiếp** (Richards et al., 1987: 265). Người ta hay nghĩ lời nói và việc làm là hai chuyện khác nhau. Thật ra có rất nhiều việc làm được **bằng lời** (Hurford & Heasley, 1984: 235).'),

      h('4.4.2', 'Two kinds of meaning', 'Hai loại nghĩa', '146–147'),
      ul(
        ['(a) **Locutionary meaning**, also called *propositional meaning*: the basic **literal** meaning, conveyed by the particular words and structures.', '(a) **Nghĩa mệnh đề** (*locutionary meaning*, còn gọi là *propositional meaning*): nghĩa cơ bản, **đúng theo câu chữ**, do từ ngữ và cấu trúc của câu tạo ra.'],
        ['(b) **Illocutionary meaning**, also called *illocutionary force*: the **effect** the utterance might have on the hearer.', '(b) **Lực tại ngôn** (*illocutionary meaning*, còn gọi là *illocutionary force*): **tác động** mà phát ngôn có thể có đối với người nghe.'],
      ),
      dia([['Sam', '(1) ‘I am thirsty.’', '‘Anh khát nước quá.’', 1], ['Annie', '‘I’ll bring you a glass of water.’', '‘Để em lấy cho anh cốc nước.’']],
        { pg: '146', saidL: 'Nghĩa mệnh đề', said: ['I am suffering from my thirst.', 'Tôi đang bị cơn khát hành hạ.'], meantL: 'Lực tại ngôn', meant: ['Sam indirectly **requests** Annie to give him something to drink.', 'Sam gián tiếp **nhờ** Annie lấy cho mình thứ gì uống.'], note: '= ‘Give me something to drink, please.’' }),
      dia([['Jane', '(2) ‘Can you shut the window?’', '‘Anh đóng cửa sổ được không?’', 1], ['Jane’s husband', '‘Certainly.’', '‘Được chứ.’']],
        { pg: '147', saidL: 'Nghĩa mệnh đề', said: ['I wonder whether you are able to shut the window.', 'Tôi không biết anh có khả năng đóng cửa sổ không.'], meantL: 'Lực tại ngôn', meant: ['Jane indirectly **requests** her husband to shut the window.', 'Jane gián tiếp **nhờ** chồng đóng cửa sổ.'], note: '= ‘Shut the window, please.’' }),

      h('4.4.3', 'Classification', 'Phân loại', '147–151'),
      p('Searle distinguishes **five** main types of speech acts. Leech (1983) proposed one extra category, the rogative. That makes **six**.', 'Searle chia hành động ngôn từ thành **năm** loại chính. Leech (1983) đề xuất thêm một loại nữa. Vậy tất cả là **sáu** loại.'),

      h3('4.4.3.1', 'The representative', 'Hành động biểu hiện: “Sự việc là như vầy.”', '147–148'),
      p('It **describes a state of affairs** in the world: asserting, stating, claiming, affirming, making hypotheses, describing, predicting, reporting. A representative can generally be **true or false**.',
        'Loại này **mô tả một sự tình** trong thế giới: khẳng định, phát biểu, cho là, xác nhận, nêu giả thuyết, miêu tả, tiên đoán, tường thuật. Nói chung có thể xét nó là **đúng hay sai**.'),
      act('147', [['Tom', '(3) ‘Where are you from?’', '‘Bạn là người nước nào?’'], ['David', '‘I’m from Canada.’', '‘Tôi là người Canada.’', 1]], 'Biểu hiện', dir, 'David gives a piece of information about where he was born and grew up.', 'David cho biết mình sinh ra và lớn lên ở đâu.', 'Câu đáp nêu một sự tình do câu hỏi trước đó yêu cầu thì thường được xếp vào loại biểu hiện. (Chú thích 57)'),
      act('148', [['Teacher', '(4) ‘There are only two seasons in the south: the dry season and the rainy season.’', '‘Miền Nam chỉ có hai mùa: mùa khô và mùa mưa.’', 1], ['Student 1', '‘Then, each season is exactly six months long?’', '‘Vậy mỗi mùa dài đúng sáu tháng ạ?’'], ['Student 2', '‘Is there any transitional period between them?’', '‘Giữa hai mùa có thời gian chuyển tiếp không ạ?’']], 'Biểu hiện', dir, 'The teacher informs the students of what the weather is like in the south.', 'Giáo viên cho học trò biết thời tiết miền Nam ra sao.', 'Câu này **đúng** khi nói về miền Nam Việt Nam, và có thể **sai** khi nói về miền Nam Trung Quốc. (Chú thích 58)'),

      h3('4.4.3.2', 'The commissive', 'Hành động cam kết: “Tôi sẽ làm.”', '148'),
      p('It **commits the speaker** to a course of action: promising, vowing, threatening, offering.', 'Loại này **ràng buộc chính người nói** vào một việc sẽ làm: hứa, thề, đe doạ, đề nghị giúp.'),
      act('148', [['Jenny', '(5) ‘If you don’t stop fighting, **I’ll call the police**.’', '‘Nếu hai người không thôi đánh nhau, **tôi gọi cảnh sát**.’', 1], ['Bill', '‘Call them at once to turn your brother in.’', '‘Gọi ngay đi để nộp thằng em cô cho họ.’']], 'Cam kết', dir, 'Jenny **threatens** to call the police if Bill and her brother don’t stop fighting.', 'Jenny **doạ** sẽ gọi cảnh sát nếu Bill và em cô không thôi đánh nhau.'),
      act('148', [['Alice', '(6) ‘When will I receive my reimbursement?’', '‘Khi nào tôi được hoàn tiền?’'], ['Victor', '‘Authors always pay their debts.’', '‘Đã là tác giả thì bao giờ cũng trả nợ.’', 1]], 'Cam kết', ind, 'Victor **promises** to pay Alice back later.', 'Victor **hứa** sẽ trả lại tiền cho Alice sau.', '= ‘I’ll pay you back later.’'),

      h3('4.4.3.3', 'The declarative', 'Hành động tuyên bố: “Từ giờ phút này là thế.”', '148–149'),
      p('It **changes the world** by bringing about or altering the state of affairs it names: dismissing, sentencing, naming, announcing marriage. It is a special type. It only counts if the speaker has the **appropriate authority**.',
        'Loại này **làm thế giới đổi thay**: nó tạo ra hoặc thay đổi chính sự tình mà nó gọi tên, như cách chức, tuyên án, đặt tên, tuyên bố kết hôn. Đây là loại rất riêng. Nó chỉ có giá trị khi người nói **có đủ thẩm quyền**.'),
      act('149', [['Vicar', '(7) ‘I now pronounce you man and wife.’', '[trong lễ cưới ở nhà thờ] ‘Giờ đây tôi tuyên bố hai con là vợ chồng.’', 1]], 'Tuyên bố', dir, 'The vicar announces the legal and permanent union of a man and a woman, and so changes their marital status.', 'Mục sư công bố hai người chính thức nên vợ nên chồng, và ngay lúc ấy tình trạng hôn nhân của họ thay đổi.'),
      dia([['Minister of Education', '(8) ‘I resign.’', '‘Tôi xin từ chức.’', 1], ['Prime Minister', '‘You’ll be free from tomorrow.’', '‘Từ mai ông được rảnh.’', 1]],
        { pg: '149', saidL: '*I resign*: tuyên bố, trực tiếp', said: ['The Minister gives up his/her current position.', 'Bộ trưởng từ bỏ chức vụ hiện tại.'], meantL: '*You’ll be free…*: tuyên bố, gián tiếp', meant: ['The Prime Minister dismisses the Minister.', 'Thủ tướng cách chức Bộ trưởng.'], note: 'Câu sau = ‘I dismiss you from your current position.’' }),

      h3('4.4.3.4', 'The directive', 'Hành động cầu khiến: “Bạn làm đi.”', '149–150'),
      p('It intends to **get the listener to carry out an action**: commanding, requesting, begging, warning, challenging, inviting, suggesting, giving advice.', 'Loại này nhằm **khiến người nghe làm một việc**: ra lệnh, yêu cầu, van xin, cảnh báo, thách, mời, gợi ý, khuyên.'),
      act('149', [['Ed', '(9) ‘The garage is a mess.’', '‘Nhà xe bừa bộn quá.’'], ['Faye', '‘Clean it up.’', '‘Dọn đi.’', 1]], 'Cầu khiến', dir, 'Faye **orders** Ed to make the garage tidy.', 'Faye **bảo** Ed dọn nhà xe cho gọn.'),
      act('150', [['George', '(10) ‘How about a dinner out?’', '‘Tối nay đi ăn tiệm nhé?’'], ['Beth', '‘My essay is due tomorrow morning.’', '‘Sáng mai em phải nộp bài luận rồi.’', 1]], 'Cầu khiến', ind, 'Beth **asks** George to leave her alone, writing her essay.', 'Beth **xin** George để yên cho cô viết bài.', '= ‘Leave me alone to write my essay.’'),

      h3('4.4.3.5', 'The expressive', 'Hành động biểu cảm: “Tôi thấy thế này.”', '150'),
      p('It indicates the speaker’s **psychological state, feelings or attitudes**: greeting, apologizing, complaining, thanking.', 'Loại này cho thấy **trạng thái tâm lý, tình cảm, thái độ** của người nói: chào, xin lỗi, than phiền, cảm ơn.'),
      act('150', [['Desk clerk', '(11) ‘**I beg your pardon.** I’ll be right back.’', '‘**Xin lỗi anh.** Tôi quay lại ngay.’', 1], ['Client', '‘No problem.’', '‘Không sao.’']], 'Biểu cảm', dir, 'The desk clerk **apologizes** for being away for a while.', 'Nhân viên quầy **xin lỗi** vì phải đi một lát.'),
      act('150', [['Jack’s friend', '(12) ‘This beer is disgusting.’', '‘Bia này dở kinh khủng.’', 1], ['Jack', '‘Why don’t you learn to take the bad with the good?’', '‘Sao cậu không tập chấp nhận cả cái dở lẫn cái hay?’']], 'Biểu cảm', dir, 'Jack’s friend shows that he/she extremely dislikes the beer.', 'Bạn của Jack tỏ ra rất ghét loại bia đó.'),

      h3('4.4.3.6', 'The rogative', 'Hành động hỏi thông tin: “Cho tôi biết với.”', '150–151'),
      p('It is a **special kind of directive** which deals with **requests for information** and typically takes the form of a question. This is the category that Leech (1983) added.', 'Đây là **một loại cầu khiến đặc biệt**, dùng để **xin thông tin**, và thường có dạng câu hỏi. Loại này do Leech (1983) bổ sung.'),
      act('150–151', [['Tom', '(13) ‘Where are you from?’', '‘Bạn là người nước nào?’', 1], ['David', '‘I’m from Canada.’', '‘Tôi là người Canada.’']], 'Hỏi thông tin', dir, 'Tom asks David for some information on his nationality or origin.', 'Tom hỏi David về quốc tịch hay quê quán.'),
      more('Trong bài phân loại gốc, Searle gọi loại “tuyên bố” là ***declarations***. Sách dùng từ *declarative*, dễ lẫn với *declarative sentence* ‘câu trần thuật’. Hai thứ này khác nhau: *I’m from Canada* có **dạng** câu trần thuật, nhưng là hành động **biểu hiện**.', { title: 'Declarative hay declaration?', src: '<a href="https://resolve.cambridge.org/core/books/expression-and-meaning/taxonomy-of-illocutionary-acts/2CDFAF1E30D40F337B1380C70D6C73CA">Searle, “A taxonomy of illocutionary acts”</a>' }),

      h('', 'All six at a glance', 'Nhìn lại cả sáu loại', '151'),
      tb({ cap: 'Dạng câu thường gặp của từng loại (Peccei, 1999: 54)', pg: '151', head: ['Loại', 'Như muốn nói', 'Dạng câu thường gặp', 'Ví dụ'], rows: [
        ['**Tuyên bố**<br>*declaratives*', '“Từ giờ phút này là thế.”', 'câu trần thuật, chủ ngữ là **người nói**, có **động từ hành ngôn** ở **hiện tại đơn**', '*We find the defendant guilty.* Chúng tôi tuyên bị cáo có tội.<br>*I resign.* Tôi xin từ chức.'],
        ['**Biểu hiện**<br>*representatives*', '“Sự việc là như vầy.”', 'câu trần thuật', '*Tom’s eating grapes.* Tom đang ăn nho.<br>*Bill was an accountant.* Bill từng là kế toán.'],
        ['**Biểu cảm**<br>*expressives*', '“Tôi thấy thế này.”', 'câu trần thuật có **từ chỉ cảm xúc**', '*I’m sorry to hear that.* Tôi rất tiếc khi nghe vậy.<br>*This beer is disgusting.* Bia này dở kinh khủng.'],
        ['**Cầu khiến**<br>*directives*', '“Bạn làm đi.”', 'câu **mệnh lệnh**', '*Sit down!* Ngồi xuống!<br>*Fasten your seat belts.* Xin thắt dây an toàn.'],
        ['**Hỏi thông tin**<br>*rogatives*', '“Cho tôi biết với.”', 'câu **nghi vấn**', '*Where did he go?* Anh ấy đi đâu rồi?<br>*Is she leaving?* Cô ấy sắp đi à?'],
        ['**Cam kết**<br>*commissives*', '“Tôi sẽ làm.”', 'câu trần thuật, chủ ngữ là **người nói**, chỉ **tương lai**', '*I’ll call you tonight.* Tối nay tôi gọi cho bạn.<br>*We’re going to turn you in.* Chúng tôi sẽ giao anh cho cảnh sát.'],
      ] }),
      w('flow', {
        title: 'Người nói đang làm gì?', sub: 'Đặt phát ngôn vào tình huống của nó rồi trả lời. Dùng cho Exercise 40 và 41. Thứ tự hỏi do trang web soạn.',
        nodes: {
          a: { q: 'Nói xong, có gì **đổi ngay** nhờ thẩm quyền của người nói không (chức vụ, hôn nhân, tên gọi, bản án)?', en: 'Does saying it change the state of affairs at once?', a: [['Có', 'r:de', '*I now pronounce you man and wife.*'], ['Không', 'b']] },
          b: { q: 'Người nói có **tự buộc mình** làm một việc sắp tới không?', en: 'Does the speaker commit himself or herself to a future action?', a: [['Có', 'r:co', '*I’ll pay you back in two days.*'], ['Không', 'c']] },
          c: { q: 'Người nói có muốn người nghe **cho biết** một điều không?', en: 'Does the speaker want information?', a: [['Có', 'r:ro', '*Where are you from?*'], ['Không', 'd']] },
          d: { q: 'Người nói có muốn người nghe **làm** (hoặc thôi làm) một việc không?', en: 'Does the speaker want the hearer to do something?', a: [['Có', 'r:di', '*Mind your head!*'], ['Không', 'e']] },
          e: { q: 'Chủ yếu là **bộc lộ cảm xúc, thái độ**, hay **cho biết một sự việc** có thể đúng hoặc sai?', en: 'Mainly a feeling, or mainly a fact?', a: [['Cảm xúc, thái độ', 'r:ex', '*Goodness!*'], ['Sự việc', 'r:re', '*I’ve stopped smoking.*']] },
        },
        ends: {
          de: ['Tuyên bố', '*Declarative*', '“Từ giờ phút này là thế.”', '*I resign.*'],
          co: ['Cam kết', '*Commissive*', '“Tôi sẽ làm.”', '*I’ll call the police.*'],
          ro: ['Hỏi thông tin', '*Rogative*', '“Cho tôi biết với.”', '*Where are you from?*'],
          di: ['Cầu khiến', '*Directive*', '“Bạn làm đi.”', '*Clean it up.*'],
          ex: ['Biểu cảm', '*Expressive*', '“Tôi thấy thế này.”', '*This beer is disgusting.*'],
          re: ['Biểu hiện', '*Representative*', '“Sự việc là như vầy.”', '*I’m from Canada.*'],
        },
      }),

      h('4.4.4', 'Direct and indirect speech acts', 'Hành động ngôn từ trực tiếp và gián tiếp', '151–152'),
      p('In a **direct** speech act there is a direct relationship between the **structure** of the utterance and the **work** it is doing. An **indirect** speech act is performed **through another speech act** (Peccei, 1999: 56).',
        'Ở hành động ngôn từ **trực tiếp**, **cấu trúc** của câu ăn khớp với **việc** nó làm. Hành động **gián tiếp** thì được thực hiện **thông qua một hành động ngôn từ khác** (Peccei, 1999: 56).'),
      tb({ pg: '152', head: ['Việc cần làm', '(a) Trực tiếp: nói đúng điều muốn nói', '(b) Gián tiếp: nói một điều, muốn một điều khác'], rows: [
        ['1. **Mời vào**<br>*request*', '*‘**Come** in, please.’*<br>‘Mời vào.’', '*‘**Won’t you** come in?’*<br>‘Bạn không vào nhà sao?’<br>Dạng là câu hỏi *yes/no*, thật ra là lời mời rất ân cần.'],
        ['2. **Phản đối việc dung túng cho cướp bóc**<br>*assertion*', '*‘**It is quite wrong** to condone robbery.’*<br>‘Dung túng cho cướp bóc là hoàn toàn sai.’', '*‘**Is it right** to condone robbery?’*<br>‘Dung túng cho cướp bóc mà đúng sao?’<br>Dạng là câu hỏi *yes/no*, thật ra là lời khẳng định.'],
        ['3. **Khuyên đi khám bệnh**<br>*piece of advice*', '*‘**You should** go to the doctor.’*<br>‘Bạn nên đi khám.’', '*‘**Why don’t you** go to the doctor?’*<br>‘Sao bạn không đi khám?’<br>Dạng là câu hỏi *why*, nhưng không hỏi lý do; đây là lời khuyên.'],
      ] }),
      p('Indirect speech acts are often felt to be **more polite**, especially for requests and refusals. Every language learner has to recognize them, and then use them in context.', 'Hành động gián tiếp thường được cảm nhận là **lịch sự hơn**, nhất là khi yêu cầu và từ chối. Người học ngoại ngữ nào cũng cần nhận ra chúng, rồi biết dùng cho đúng ngữ cảnh.', '152'),
      tip('Hãy so **dạng câu** với **việc nó làm**. Câu hỏi dùng để hỏi, câu mệnh lệnh dùng để sai bảo: **trực tiếp**. Câu hỏi dùng để nhờ, để khuyên, để khẳng định: **gián tiếp**.', 'Cách nhận ra'),
      fix('Trang 146 ghi nguồn câu trích đầu tiên là *Hurford and Heasley, 1984: **334***, nhưng bản in năm 1983 của cuốn ấy chỉ có 291 trang ([thư mục CiNii](https://ci.nii.ac.jp/ncid/BA03835941)). Câu trích kế tiếp ở trang 235, nên số đúng có lẽ là 234. Trang 147 in tên *Searl*; đúng là ***Searle***. Các trang 146, 163 ghi *Richards et al, **1985***, còn mục tài liệu cuối sách ghi **1987**.', '146–147'),
      sum(
        ['Every utterance has a literal meaning and a force.', 'Phát ngôn nào cũng có nghĩa theo câu chữ và một lực tại ngôn.'],
        ['Representative, commissive, declarative, directive, expressive, plus rogative.', 'Biểu hiện, cam kết, tuyên bố, cầu khiến, biểu cảm, thêm hỏi thông tin.'],
        ['When form and work do not match, the speech act is indirect.', 'Dạng câu và việc nó làm không khớp nhau: gián tiếp.'],
      ),
    ],
  });

  /* =============== 4.4 (b) bài tập =============== */
  const S6 = ['*Representative*<small>biểu hiện</small>', '*Commissive*<small>cam kết</small>', '*Declarative*<small>tuyên bố</small>', '*Directive*<small>cầu khiến</small>', '*Expressive*<small>biểu cảm</small>', '*Rogative*<small>hỏi thông tin</small>'];
  /* S(câu trong ‘…’, …): mỗi dòng [ai, en, vi, 1 nếu là câu cần xét, tình huống]; */
  const S = (lines, a, why, n) => ({ ...(n ? { n } : {}), q: D(...lines.map((l) => [l[0], `‘${l[1]}’`, `${l[4] ? `[${l[4]}] ` : ''}‘${l[2]}’`, l[3]])), a, w: why });
  page({
    id: 'u4-9', nav: '4.4 (b) Bài tập 40–41', short: 'Bài tập 40–41', en: 'Exercises on speech acts', vi: 'Bài tập về hành động ngôn từ', pg: '152–162',
    blocks: [
      p('You cannot name a speech act until you know who is speaking to whom, and when. That is why the book asks you to invent a situation first.', 'Chưa biết ai nói với ai, lúc nào, thì chưa thể gọi tên một hành động ngôn từ. Vì vậy sách yêu cầu bạn đặt ra một tình huống trước đã.'),
      ex({
        id: 'e40', no: 40, pg: '152–158', key: 'trang 216–221', type: 'choice', cols: 2, opts: S6,
        en: 'Give a situation in which each of the following utterances occurs, interpret its meaning and then classify it according to different types of speech acts.', vi: 'Nêu một tình huống trong đó phát ngôn được nói ra, giải thích nghĩa, rồi xếp nó vào một loại hành động ngôn từ.',
        note: 'Sách chỉ cho câu có viền đậm; những câu còn lại là tình huống mẫu trong đáp án. **Cách làm:** che phần hội thoại, tự nghĩ ra một tình huống khác, gọi tên hành động trong tình huống của bạn. Sau đó mới bấm chọn cho tình huống của sách. Đổi tình huống thì đáp án có thể đổi.',
        items: [
          S([['A', 'Let’s go to our place for a beer.', 'Về nhà bọn mình uống bia đi.', 1], ['B', 'All right.', 'Được thôi.']], 3, '**Trực tiếp.** A thân mật **mời** B về nhà uống bia. *Let’s …* rủ người nghe cùng làm một việc, nên là cầu khiến.'),
          S([['A', 'Why did you divorce her?', 'Sao anh ly hôn cô ấy?'], ['B', 'I don’t know how to answer this question.', 'Tôi không biết trả lời câu này thế nào.', 1]], 4, '**Gián tiếp.** Bằng cách nhận là không biết trả lời ra sao, B tỏ ý khó xử và **giấu** lý do thật của việc ly hôn.'),
          S([['A', 'Mind your head!', 'Coi chừng cái đầu!', 1], ['B', 'Thanks for your timely warning.', 'Cảm ơn đã nhắc kịp lúc.']], 3, '**Trực tiếp.** A **cảnh báo** B có nguy hiểm, để B cúi đầu tránh ngay. Muốn người nghe làm một việc thì là cầu khiến.'),
          S([['A', 'How nice to see you!', 'Gặp bạn vui quá!', 1], ['B', 'Yes, it’s been quite a while.', 'Ừ, lâu quá rồi nhỉ.']], 4, '**Trực tiếp.** A **chào** B thân thiện, có phần ngạc nhiên. Câu cảm thán bộc lộ niềm vui của người nói.'),
          S([['A', 'To make a long story short, Ed’s girlfriend falls in love with Ed’s younger brother.', 'Nói cho gọn, bạn gái của Ed lại yêu em trai của Ed.'], ['B', 'Who will believe this story?', 'Ai mà tin được chuyện này?', 1]], 4, '**Gián tiếp.** Câu hỏi *who* này không cần ai trả lời; B tỏ ý **nghi ngờ** câu chuyện khó tin.'),
          S([['Student', 'I’ve just asked my neighbor for a correction pen.', 'Em vừa hỏi mượn bạn ngồi cạnh cây bút xoá thôi ạ.', 0, 'đang làm bài thi'], ['Teacher', 'Is it right to cheat in any exam?', 'Gian lận trong thi cử mà đúng à?', 1]], 0, '**Gián tiếp.** Ý là: *It is quite wrong to cheat in any exam.* Giáo viên **khẳng định** gian lận là sai.'),
          S([['A', 'Would you like a cup of coffee?', 'Bạn dùng một tách cà phê nhé?', 1], ['B', 'Yes, please.', 'Vâng, cảm ơn.']], [3, 1], '**Gián tiếp.** Đáp án của sách là **cầu khiến**: A là chủ nhà, **mời** khách uống cà phê. Ghi chú thêm: ở [Exercise 42](#sem-u4-10-e42), chính sách lại gọi câu này là *offering* ‘đề nghị, mời’, mà *offering* thuộc loại **cam kết**. Trang này chấp nhận cả hai.'),
          S([['A', 'I was so sorry to hear about your loss.', 'Tôi rất buồn khi hay tin bạn mất người thân.', 1], ['B', 'Thank you for your great sympathy.', 'Cảm ơn bạn đã chia sẻ.']], 4, '**Trực tiếp.** A **chia buồn** với B. *So sorry* nói thẳng ra cảm xúc của người nói, nên là biểu cảm.'),
          S([['Wife', 'Dinner is almost ready. Can you set the table, dear?', 'Cơm sắp xong rồi. Anh dọn bàn giúp em nhé?'], ['Husband', 'I’m dead tired now!', 'Anh mệt chết đi được!', 1]], 4, '**Gián tiếp.** Bằng cách than mệt, người chồng **từ chối** dọn bàn. Nếu muốn từ chối thẳng, anh đã nói *No, I can’t.*'),
          S([['A', 'I’m awfully sorry I wasn’t at the meeting this morning.', 'Tôi vô cùng xin lỗi vì sáng nay đã không dự họp.', 1], ['B', 'You don’t need to apologize.', 'Bạn không cần xin lỗi đâu.']], 4, '**Trực tiếp.** A **xin lỗi** B. *I’m awfully sorry* nói thẳng ra sự hối tiếc của người nói.'),
          S([['Professor', 'If you don’t try your best, you’ll fail in the exam.', 'Không cố hết sức thì các em sẽ trượt.', 1], ['Student 1', 'Oh, my goodness!', 'Ôi trời ơi!'], ['Student 2', 'There is no doubt about that.', 'Chắc chắn là vậy rồi.'], ['Student 3', 'I’m sure to take the make-up exam.', 'Kiểu này mình phải thi lại chắc luôn.']], [1, 3], '**Gián tiếp.** Đáp án của sách là **cam kết**: giáo sư cam kết sẽ đánh trượt những ai không cố gắng. Ghi chú thêm: ở [mục 4.5.3](#sem-u4-11-h3), sách gọi chính câu này là một lời **cảnh báo** ngầm, mà cảnh báo thuộc loại **cầu khiến**. Trang này chấp nhận cả hai.'),
          S([['A', 'Can I talk to you for a while?', 'Tôi nói chuyện với bạn một lát được không?'], ['B', 'Certainly. **Why don’t you take a seat?**', 'Được chứ. **Sao bạn không ngồi xuống?**', 1]], 3, '**Gián tiếp.** Ý là: *Sit down, please.* B **mời** A ngồi. Dạng là câu hỏi *why*, nhưng B không hề chờ A nêu lý do.'),
          S([['Tom', 'I told Jane that she was a talented liar.', 'Tôi bảo Jane là cô ấy có tài nói dối.'], ['Jack', 'How dare you speak to her like that?', 'Sao anh dám nói với cô ấy như thế?', 1]], 4, 'Jack **bực** vì Tom thô lỗ. Dạng là câu hỏi, nhưng không hỏi gì cả.'),
          S([['Manager', 'You look lovely today in your new dress.', 'Hôm nay chị mặc chiếc váy mới trông xinh quá.', 1], ['Secretary', 'Thank you for your nice compliment.', 'Cảm ơn anh đã khen.']], 4, '**Trực tiếp.** Người quản lý **khen** thư ký. Lời khen cho biết người nói thấy đẹp, tức là bộc lộ cảm nhận của mình.'),
          S([['Gordon’s friend', 'My car breaks down again.', 'Xe tôi lại hỏng rồi.'], ['Gordon', 'I’d sell it if I were you.', 'Nếu là cậu thì tôi bán quách nó đi.', 1]], 3, '**Gián tiếp.** Ý là: *You should sell it.* Gordon **khuyên** bạn bán chiếc xe hay hỏng.'),
          S([['Desk clerk', 'I beg your pardon. **I’ll be right back.**', 'Xin lỗi anh. **Tôi quay lại ngay.**', 1], ['Client', 'No problem.', 'Không sao.']], 1, '**Trực tiếp.** Nhân viên quầy **hứa** vài phút nữa quay lại. (Câu *I beg your pardon* đứng trước là biểu cảm.)'),
          S([['Mrs. Brown', 'I beg you to reconsider your decision.', 'Em xin anh nghĩ lại quyết định của mình.', 1], ['Mr. Brown', 'I have nothing to reconsider.', 'Chẳng có gì phải nghĩ lại cả.']], 3, 'Ý là: *Please think it over.* Bà Brown **tha thiết xin** chồng nghĩ lại.'),
          S([['Paul', 'Why don’t you marry her?', 'Sao cậu không cưới cô ấy?'], ['Morris', 'Do you think I’m an idiot?', 'Cậu nghĩ tôi là thằng ngốc à?', 1]], 4, '**Gián tiếp.** Câu hỏi *yes/no* này chỉ có thể trả lời là *no*. Morris **gạt phắt** gợi ý của Paul.'),
          S([['Student', 'May I hand in my final paper the day after tomorrow?', 'Em nộp bài cuối khoá vào ngày kia được không ạ?', 1], ['Professor', 'I’m afraid that I cannot give you any more time.', 'Tôi e là không thể cho em thêm thời gian.']], 3, '**Trực tiếp.** Sinh viên **xin phép** nộp bài sau hai ngày nữa. Xin phép là muốn người nghe đồng ý, nên là cầu khiến.'),
          S([['Teacher', 'Who is the head of Group 2?', 'Ai là trưởng nhóm 2?'], ['Doris', 'We select Alfred as the head of our group.', 'Chúng em chọn Alfred làm trưởng nhóm.', 1]], 2, '**Trực tiếp.** Thay mặt cả nhóm vừa bầu xong, Doris **công bố** lựa chọn của nhóm. Nói xong là Alfred thành trưởng nhóm: lời nói làm thay đổi thực tế.'),
          S([['Carol', 'I’ll pay you back in two days.', 'Hai ngày nữa tôi trả lại bạn.', 1], ['Laura', 'Can I trust your words?', 'Tin lời bạn được không đây?']], 1, '**Trực tiếp.** Carol **hứa** trả tiền. *I’ll …* buộc chính người nói phải làm một việc sau này, nên là cam kết.'),
          S([['A drunken relative', 'Just bring me another bottle of red wine.', 'Mang cho tôi chai vang đỏ nữa đây.'], ['The host', 'If you keep on misbehaving, **we are going to turn you in**.', 'Anh còn quậy nữa thì **chúng tôi giao anh cho cảnh sát**.', 1]], 1, 'Chủ tiệc thay mặt cả hai vợ chồng **doạ** gọi cảnh sát bắt người bà con say rượu.'),
          S([['A', 'I can’t live without your love.', 'Anh không sống nổi nếu thiếu tình yêu của em.'], ['B', 'I would appreciate it if you went away.', 'Anh đi chỗ khác thì tôi biết ơn lắm.', 1]], 3, '**Gián tiếp.** Ý là: *Go away.* B **đuổi** A đi. Câu chữ rất lịch sự, nhưng mục đích vẫn là bắt người nghe làm một việc.'),
          S([['Shop assistant', 'Can I help you?', 'Tôi giúp gì được cho anh chị ạ?', 1], ['Customer', 'Yes, I’m looking for some cheap shoes.', 'Vâng, tôi tìm mua đôi giày rẻ rẻ.']], [5, 1], 'Sách nêu **hai** đáp án cho câu này. **Trực tiếp**, người bán **hỏi** khách để lấy thông tin (*rogative*). **Gián tiếp**, người bán **đề nghị giúp** (*commissive*).'),
          S([['A', 'Have a cigarette!', 'Hút điếu thuốc đi!'], ['B', 'No, thanks. **I’ve stopped smoking.**', 'Thôi, cảm ơn. **Tôi bỏ thuốc rồi.**', 1]], 0, '**Trực tiếp.** B **giải thích** vì sao mình từ chối. Câu nêu một sự việc, có thể đúng hoặc sai, nên là biểu hiện.'),
          S([['John’s mother', 'John had thirteen friends to tea on his birthday yesterday.', 'Hôm qua sinh nhật, John mời mười ba đứa bạn tới dùng trà.', 0, 'nói qua điện thoại'], ['John’s grandmother', '**Goodness!** I didn’t think a three-year-old like him had as many as thirteen friends.', '**Trời đất!** Mẹ không ngờ thằng bé ba tuổi mà có tới mười ba đứa bạn.', 1]], 4, '**Trực tiếp.** Bà **thốt lên** vì ngạc nhiên. *Goodness!* không báo tin gì, chỉ bật ra cảm xúc.'),
          S([['A', 'I can’t keep awake.', 'Tôi buồn ngủ quá, không chịu nổi.'], ['B', 'Drink a cup of coffee.', 'Uống một tách cà phê đi.', 1]], 3, '**Trực tiếp.** B **khuyên** A uống cà phê. Câu mệnh lệnh *Drink …* làm đúng việc của nó: bảo người nghe làm gì.'),
          S([['A', 'I’ve got a sore throat.', 'Tôi bị đau họng.'], ['B', 'That doesn’t sound very serious.', 'Nghe có vẻ không nặng lắm đâu.', 1]], 4, '**Trực tiếp.** B **tỏ ra không thông cảm** với cái họng đau của A. Điều đáng chú ý không phải là thông tin mà là thái độ của B.'),
          S([['A', 'I’ve got to go now.', 'Tôi phải đi bây giờ rồi.', 1], ['B', 'OK. See you later.', 'Ừ. Gặp lại sau nhé.'], ['A', 'See you.', 'Hẹn gặp lại.']], 4, '**Gián tiếp.** A **báo trước** là sắp kết thúc cuộc trò chuyện (*pre-closing*).'),
          S([['Mother', 'Someone said you got fired.', 'Nghe người ta nói con bị đuổi việc.', 1], ['Daughter', 'Yes, but I’ve already applied for another job.', 'Vâng, nhưng con nộp đơn chỗ khác rồi.']], 5, '**Gián tiếp.** Ý là: *Did you get fired?* Dạng là câu trần thuật, nhưng người mẹ **hỏi** để biết thực hư.'),
        ],
      }),
      ex({
        id: 'e41', no: 41, pg: '158–162', key: 'trang 221–224', type: 'choice', cols: 2, opts: S6,
        en: 'For each of the following utterances, provide two situations so that one utterance performs two different acts. Interpret the utterances and identify the acts performed in the light of the situations you provide.', vi: 'Với mỗi phát ngôn, hãy nêu hai tình huống sao cho cùng một phát ngôn thực hiện hai hành động khác nhau. Giải thích phát ngôn và gọi tên hành động trong từng tình huống.',
        note: 'Có mười phát ngôn, mỗi phát ngôn hai tình huống: 1a và 1b là cùng một câu nói. Trước khi xem tình huống của sách, hãy tự nghĩ ra hai tình huống của bạn.',
        items: [
          S([['Doctor', 'Do you feel better today?', 'Hôm nay bà thấy khoẻ hơn chưa?', 1], ['Patient', 'Yes, I do.', 'Khoẻ hơn rồi.']], 5, '**Trực tiếp.** Bác sĩ **hỏi** bệnh nhân để lấy thông tin: chưa biết nên mới hỏi, và cần câu trả lời để khám tiếp.', '1a'),
          S([['Mother', 'I’m glad that you’re here with me again.', 'Có con ở đây với mẹ, mẹ mừng lắm.', 0, 'nằm viện đã lâu'], ['Son', 'Do you feel better today?', 'Hôm nay mẹ thấy khoẻ hơn chưa?', 1, 'rất ân cần']], 4, '**Gián tiếp.** Người con **bày tỏ lo lắng** cho sức khoẻ của mẹ. Cùng một câu hỏi như 1a, nhưng ở đây điều chính là tình cảm, không phải thông tin.', '1b'),
          S([['A', 'Take this paper to the lady over there and ask for her signature.', 'Mang tờ giấy này tới chỗ bà đằng kia xin chữ ký.'], ['B', '**I beg your pardon.** I didn’t hear what you said.', '**Xin lỗi, gì ạ?** Tôi không nghe rõ.', 1]], 3, '**Gián tiếp.** Ý là: *Repeat, please.* B **nhờ** A nhắc lại. Câu chữ là lời xin lỗi, nhưng B có làm gì sai đâu; B chỉ chưa nghe rõ.', '2a'),
          S([['A', 'You’ve taken my seat.', 'Bạn ngồi nhầm chỗ của tôi rồi.'], ['B', 'Oh, **I beg your pardon**.', 'Ồ, **xin lỗi bạn**.', 1]], 4, '**Trực tiếp.** Ý là: *I’m terribly sorry.* B **xin lỗi** vì ngồi nhầm chỗ.', '2b'),
          S([['Wife', 'It’s going to rain.', 'Trời sắp mưa đấy.', 1], ['Husband', 'I’ll bring the new raincoat with me.', 'Anh sẽ mang theo áo mưa mới.']], 3, '**Gián tiếp.** Ý là: *Remember to bring the new raincoat with you.* Vợ **nhắc** chồng mang áo mưa.', '3a'),
          S([['Wife', 'The weatherman says that **it’s going to rain**.', 'Người dự báo thời tiết nói **trời sắp mưa**.', 1], ['Husband', 'I heard that on the radio this morning, too.', 'Sáng nay anh cũng nghe đài nói vậy.']], 0, '**Trực tiếp.** Vợ **thuật lại** lời dự báo thời tiết. Câu trần thuật dùng đúng để báo một tin, không nhắc chồng làm gì.', '3b'),
          S([['Mary', 'What’s the weather like in Boston?', 'Thời tiết ở Boston thế nào?'], ['Steve', 'It’s snowing.', 'Trời đang có tuyết.', 1]], 0, '**Trực tiếp.** Steve **cho biết** thông tin mà Mary hỏi. Mary hỏi thời tiết, Steve tả thời tiết, không có ý nào khác.', '4a'),
          S([['Hazel', 'Could you go and post this letter?', 'Bạn đi gửi giúp tôi lá thư này được không?'], ['Glen', 'It’s snowing.', 'Trời đang có tuyết.', 1]], 4, '**Gián tiếp.** Nêu chuyện tuyết rơi, Glen **từ chối** đi gửi thư. Hazel không hỏi thời tiết, nên câu này phải có ý khác: trời thế này thì tôi không đi.', '4b'),
          S([['A', 'Did you go to the theater last night?', 'Tối qua bạn có đi xem hát không?'], ['B', 'I didn’t.', 'Không.'], ['A', 'Tell me the truth. Did you go to the theater last night?', 'Nói thật đi. Tối qua bạn có đi xem hát không?'], ['B', 'I said I didn’t.', 'Đã bảo là không mà.', 1]], 4, 'B **bực** vì bị hỏi đi hỏi lại một câu. B đã đáp rồi, nên *I said …* không thêm tin gì mới, chỉ tỏ thái độ.', '5a'),
          S([['Jane', 'Mum asked me if I knew your new address.', 'Mẹ hỏi em có biết địa chỉ mới của chị không.'], ['Jane’s sister', 'And what did you say?', 'Rồi em nói sao?'], ['Jane', 'I said I didn’t.', 'Em nói là em không biết.', 1]], 0, '**Trực tiếp.** Jane **cho biết** thông tin mà chị hỏi. Cùng mấy chữ như 5a, nhưng ở đây là câu trả lời thật cho một câu hỏi thật.', '5b'),
          S([['A', 'Is there any bend near here?', 'Gần đây có khúc cua nào không?'], ['B', 'There’s a bend ahead.', 'Phía trước có một khúc cua.', 1]], 0, '**Trực tiếp.** B **báo** cho A biết điều A vừa hỏi. Câu trần thuật dùng đúng để nêu một sự việc.', '6a'),
          S([['A', 'Be careful. **There’s a bend ahead.**', 'Cẩn thận. **Phía trước có khúc cua.**', 1], ['B', 'Thanks for your timely warning.', 'Cảm ơn đã nhắc kịp lúc.']], 3, '**Gián tiếp.** Ý là: *Drive carefully and slow down a bit.* A **bảo** B lái cẩn thận, chậm lại.', '6b'),
          S([['Son', 'What does the sign say, Mum?', 'Tấm biển ghi gì vậy mẹ?'], ['Mother', 'Keep off the grass.', 'Không giẫm lên cỏ.', 1]], 0, '**Trực tiếp.** Mẹ **đọc** cho con biết trên biển ghi gì. Lúc này mẹ chỉ thuật lại, chứ không cấm con điều gì.', '7a'),
          S([['A', 'How smooth the lawn is!', 'Bãi cỏ êm quá!'], ['B', 'Keep off the grass.', 'Đừng giẫm lên cỏ.', 1]], 3, '**Trực tiếp.** B **cấm** A đi trên cỏ. Câu mệnh lệnh dùng đúng để ra lệnh.', '7b'),
          S([['Joe', 'It’s my book.', 'Sách của em mà.'], ['Jenny', 'Your book is over there. This one’s mine.', 'Sách của anh đằng kia. Cuốn này của em.'], ['Jack', 'Your book is there and over there is Joe’s. This one’s mine.', 'Sách của em ở đó, còn đằng kia là của Joe. Cuốn này của anh.'], ['Mother', 'I’m very upset that so many of you are talking.', 'Mẹ rất bực vì đứa nào cũng nói.', 1]], 4, '**Trực tiếp.** Người mẹ có ba đứa con nhỏ **tỏ ra rất bực** vì chúng nói quá nhiều.', '8a'),
          S([['Teacher', 'I’m very upset that so many of you are talking.', 'Cô rất bực vì nhiều em nói chuyện quá.', 1], ['Class monitor', 'Be quiet, please.', 'Các bạn trật tự nào.']], 3, '**Gián tiếp.** Giáo viên **ra lệnh** cho cả lớp trật tự. Lời của lớp trưởng chỉ là diễn lại ý của cô.', '8b'),
          S([['A', 'Beware of dogs.', 'Coi chừng chó.', 1, 'ngoài phố, A thấy mấy con chó tiến lại gần B'], ['B', 'Thanks for your timely warning.', 'Cảm ơn đã nhắc kịp lúc.']], 3, '**Trực tiếp.** A **cảnh báo** B, để B tránh mấy con chó đang tới gần. Muốn người nghe làm một việc thì là cầu khiến.', '9a'),
          S([['Daughter', 'What does the sign mean, Mum?', 'Tấm biển kia nghĩa là gì vậy mẹ?'], ['Mother', 'Beware of dogs.', 'Coi chừng chó.', 1]], 0, '**Trực tiếp.** Mẹ **cho biết** điều con hỏi. Cùng mấy chữ như 9a, nhưng ở đây mẹ chỉ giải thích tấm biển, không cảnh báo ai.', '9b'),
          S([['Shop assistant', 'What else do you want?', 'Chị cần gì nữa không ạ?', 1, 'Mary đã chọn một chiếc áo thời trang và một chiếc váy vừa vặn'], ['Mary', 'That’s all. Thanks.', 'Thế thôi. Cảm ơn.']], 5, '**Trực tiếp.** Người bán **hỏi** Mary để biết cô còn mua gì nữa không, và chờ cô trả lời.', '10a'),
          S([['Mother', 'What else do you want?', 'Con còn muốn gì nữa đây?', 1, 'đang bận trăm việc nhà mà cậu con bảy tuổi cứ đòi hết thứ này đến thứ khác']], 4, '**Gián tiếp.** Người mẹ **tỏ ra bực mình**. Dạng là câu hỏi, nhưng bà đâu có chờ con kể thêm món nào.', '10b'),
        ],
      }),
      fix('Câu 9 của Exercise 41 sách in *Be aware of dogs* (nghĩa là ‘hãy biết về chó’). Lời cảnh báo và chữ trên biển thường là *Beware of dogs* hoặc *Beware of the dog* ‘coi chừng chó’. Ngoài ra, câu 19 của Exercise 40 và lời cậu con trai ở câu 7 của Exercise 41 thiếu dấu hỏi; *coffe* phải là *coffee*.', '156, 161, 217, 223'),
    ],
  });

  /* =============== 4.4 (c) =============== */
  /* bảng ba lớp cho Exercise 42 */
  const lip = (...r) => `<dl class="lip">${['Locution|tạo ngôn', 'Illocution|tại ngôn', 'Perlocution|xuyên ngôn'].map((t, i) => `<dt><span class="en" lang="en">${t.split('|')[0]}</span><small>${t.split('|')[1]}</small></dt><dd><span class="en" lang="en">${r[i][0]}</span><span class="vi">${r[i][1]}</span></dd>`).join('')}</dl>`;
  page({
    id: 'u4-10', nav: '4.4 (c) Tạo ngôn, tại ngôn, xuyên ngôn', short: '4.4.5–4.4.6', en: 'Locution, illocution, perlocution', vi: 'Hành động tạo ngôn, tại ngôn, xuyên ngôn', pg: '162–165',
    blocks: [
      lead('One utterance, three things done.', 'Một câu nói ra, ba việc được làm.'),
      h('4.4.5', 'Locution, illocution and perlocution', 'Phân biệt tạo ngôn, tại ngôn và xuyên ngôn', '162–163'),
      p('Somebody shouts *Shoot the snake!* Three things happen, one after another. The distinction comes from Austin (1962).', 'Có người hét lên *Shoot the snake!* ‘Bắn con rắn đi!’ Ba việc lần lượt xảy ra. Sự phân biệt này là của Austin (1962).'),
      cards([
        { ic: 'message-circle', en: '1. Locutionary act', vi: 'Hành động tạo ngôn', body: ['**Saying** something meaningful that can be understood. The hearers understand the words *shoot, the, snake*, and know which snake is meant.', '**Nói ra** một điều có nghĩa, người khác hiểu được. Người nghe hiểu các từ *shoot, the, snake*, và biết đó là con rắn nào.'] },
        { ic: 'megaphone', en: '2. Illocutionary act', vi: 'Hành động tại ngôn', body: ['**Using** the sentence to perform a function. *Shoot the snake* may be intended as an **order** or a **piece of advice**.', '**Dùng** câu ấy để làm một việc. *Shoot the snake* có thể là **mệnh lệnh**, cũng có thể là **lời khuyên**.'] },
        { ic: 'zap', en: '3. Perlocutionary act', vi: 'Hành động xuyên ngôn', body: ['The **results or effects** produced by saying it: here, somebody **shoots the snake**.', '**Kết quả, tác động** mà lời nói gây ra: ở đây là có người **bắn con rắn**.'] },
      ], { min: 260 }),
      tb({ cap: 'Nói gọn lại', pg: '163', head: ['', 'Là gì', 'Câu hỏi để nhớ'], rows: [
        ['**Tạo ngôn**<br>*locution*', 'tạo ra một phát ngôn, tức là “một biểu thức ngôn ngữ có nghĩa” (Yule, 1996: 48)', 'Người ấy **nói gì**?'],
        ['**Tại ngôn**<br>*illocution*', 'dùng phát ngôn ấy “để thực hiện một chức năng” (Richards et al., 1987: 168)', 'Người ấy **làm gì** khi nói thế?'],
        ['**Xuyên ngôn**<br>*perlocution*', '“gây ra một tác động nào đó đối với người nghe hoặc người khác” (Hurford & Heasley, 1984: 243)', 'Rồi **chuyện gì xảy ra**?'],
      ] }),
      p('This **three-part** distinction is used less often than the **two-part** one that you met in [section 4.4.2](#sem-u4-8-h2): the propositional content of a sentence on the one hand, and its illocutionary force on the other (Richards et al., 1987: 168–169).',
        'Cách chia **ba phần** này ít được dùng hơn cách chia **hai phần** bạn đã gặp ở [mục 4.4.2](#sem-u4-8-h2): một bên là nội dung mệnh đề của câu, một bên là lực tại ngôn (Richards et al., 1987: 168–169).', '163'),
      ex({
        id: 'e42', no: 42, pg: '163–164', key: 'trang 224–225', type: 'open',
        en: 'Using the locution, illocution, perlocution analysis, analyse the underlined utterance in each of the following dialogues.', vi: 'Dùng phép phân tích tạo ngôn, tại ngôn, xuyên ngôn để phân tích phát ngôn được đánh dấu trong mỗi đoạn hội thoại.',
        note: 'Phát ngôn được gạch chân trong sách ở đây có viền đậm. Với tạo ngôn, nêu lại câu nói, diễn đạt lại bằng câu khác, và cho biết các đại từ chỉ ai.',
        items: [
          { q: D(['Mrs Smith’s neighbour', '‘I was so sorry to hear about your loss.’', '‘Tôi rất buồn khi hay tin bà mất người thân.’', 1], ['Mrs Smith', '‘Thank you. It was a great shock, but I must get used to it.’', '‘Cảm ơn bà. Đó là cú sốc lớn, nhưng tôi phải quen dần thôi.’']), a: 'an act of condoling', w: 'Hành động tại ngôn ở đây là **chia buồn**.' + lip(
            ['The neighbour uttered the words ‘I was so sorry to hear about your loss’, which can be paraphrased as ‘You have my great sympathy’, with *I* referring to the neighbour.', 'Người hàng xóm nói ra câu ấy; có thể diễn đạt lại là ‘Tôi rất chia sẻ với bà’. *I* chỉ người hàng xóm.'],
            ['The neighbour performed the act of condoling.', 'Người hàng xóm chia buồn.'],
            ['Mrs Smith, who has recently lost her husband and expects such words, gives a prepared reply: ‘Thank you. It was a great shock, but I must get used to it.’', 'Bà Smith vừa mất chồng và đã chờ sẵn những lời như thế, nên đáp lại bằng câu chuẩn bị trước.']) },
          { q: D(['A', '‘Would you like a cup of coffee?’', '‘Bạn dùng một tách cà phê nhé?’', 1], ['B', '‘Yes, please.’', '‘Vâng, cảm ơn.’']), a: 'an act of offering', w: 'Hành động tại ngôn ở đây là **mời, đề nghị**.' + lip(
            ['A uttered the words ‘Would you like a cup of coffee’, which can be paraphrased as ‘Have a cup of coffee, please’, with *you* referring to B.', 'A nói ra câu ấy; có thể diễn đạt lại là ‘Mời bạn dùng cà phê’. *You* chỉ B.'],
            ['A performed the act of offering.', 'A mời.'],
            ['The utterance may cause B, the hearer, to think that A is more generous than he/she thought.', 'Câu nói có thể làm B nghĩ rằng A rộng rãi hơn mình tưởng.']) },
          { q: D(['Son', '‘Can I go out for a while, Mum?’', '‘Con ra ngoài một lát được không mẹ?’'], ['Mother', '‘You can play outside for half an hour.’', '‘Con được ra ngoài chơi nửa tiếng.’', 1]), a: 'an act of giving permission', w: 'Hành động tại ngôn ở đây là **cho phép**.' + lip(
            ['The mother uttered the words ‘You can play outside for half an hour’, which can be paraphrased as ‘You have my permission to go out for a while’, with *you* referring to the son.', 'Người mẹ nói ra câu ấy; có thể diễn đạt lại là ‘Mẹ cho phép con ra ngoài một lát’. *You* chỉ cậu con trai.'],
            ['The mother performed the act of giving permission.', 'Người mẹ cho phép.'],
            ['The utterance may cause the son to race out of the room, picking up his football on the way.', 'Câu nói có thể khiến cậu bé chạy vụt ra khỏi phòng, tiện tay vớ luôn quả bóng.']) },
        ],
      }),
      tip('Tạo ngôn và tại ngôn nằm trong tay **người nói**. Xuyên ngôn thì còn tuỳ **người nghe**: mời cà phê thì được, nhưng làm cho người ta thấy mình rộng rãi thì chưa chắc.', 'Dễ nhớ'),

      h('4.4.6', 'Felicity conditions', 'Điều kiện hữu hiệu', '165'),
      p('**Felicity conditions** are the conditions which must be fulfilled for a speech act to be **satisfactorily performed** (Richards et al., 1987: 104). A promise, for example, needs all five of these.',
        '**Điều kiện hữu hiệu** (*felicity conditions*) là những điều kiện phải có đủ thì một hành động ngôn từ mới được **thực hiện trọn vẹn** (Richards et al., 1987: 104). Chẳng hạn, một **lời hứa** cần đủ năm điều kiện sau.'),
      tb({ cap: 'Năm điều kiện của một lời hứa', pg: '165', cls: 'stk', head: ['Điều kiện', 'Nói cho dễ hiểu'], rows: [
        ['(a) *A sentence is used which states a **future act of the speaker**.*', 'Nói về một **việc chính mình sẽ làm**.'],
        ['(b) *The speaker has the **ability** to do the act.*', 'Mình **làm được** việc ấy.'],
        ['(c) *The hearer **prefers** the speaker to do the act rather than not to do it.*', 'Người nghe **muốn** mình làm việc ấy.'],
        ['(d) *The speaker would **not otherwise usually** do the act.*', 'Nếu không hứa thì bình thường mình **sẽ không làm**.'],
        ['(e) *The speaker **intends** to do the act.*', 'Mình **thật lòng định** làm.'],
      ] }),
      ex({
        id: 'q15', title: 'Tự kiểm tra: lời hứa này hỏng ở đâu?', own: extra, type: 'choice', opts: ['(a) việc mình sẽ làm', '(b) làm được', '(c) người nghe muốn', '(d) bình thường không làm', '(e) thật lòng'],
        en: 'Which felicity condition is broken?', vi: 'Điều kiện nào không được thoả mãn?',
        items: [
          { q: Q('‘I promise that I locked the door last night.’', '‘Tôi hứa là tối qua tôi đã khoá cửa.’'), a: 0, w: 'Chuyện đã qua, không phải việc sẽ làm. Câu này là lời **cam đoan**, không phải lời hứa.' },
          { q: Q('‘I promise you that it will not rain on your wedding day.’', '‘Tôi hứa với bạn ngày cưới trời sẽ không mưa.’'), a: [1, 0], w: 'Không ai điều khiển được thời tiết (b). Cũng có thể nói đây không phải là việc do **người nói** làm (a).' },
          { q: Q('‘I promise I’ll make you pay for this!’', '‘Tôi hứa là tôi sẽ bắt anh trả giá!’'), a: 2, w: 'Người nghe đâu có muốn điều ấy xảy ra. Có đủ chữ *I promise*, nhưng lời “hứa” này thật ra là lời **đe doạ**.' },
          { q: Q('‘I promise to breathe all day today.’', '‘Tôi hứa hôm nay sẽ thở cả ngày.’'), a: 3, w: 'Không hứa thì ai cũng vẫn thở. Lời hứa chỉ có nghĩa khi bình thường mình sẽ không làm việc ấy.' },
          { q: Q('‘I promise to come back.’ (He has already bought a one-way ticket.)', '‘Anh hứa sẽ quay lại.’ (Anh ta đã mua vé một chiều.)'), a: 4, w: 'Hứa mà không định làm: một lời hứa **dối**. Người nghe vẫn có thể bị lừa.' },
        ],
      }),
      fix('Trang 163 in *[**Jule**, 1996: 48]*; đúng là ***Yule***.', '163'),
      sum(
        ['Locution: what is said. Illocution: what is done in saying it. Perlocution: what happens as a result.', 'Tạo ngôn: nói gì. Tại ngôn: làm gì khi nói. Xuyên ngôn: chuyện gì xảy ra sau đó.'],
        ['A speech act succeeds only if its felicity conditions are met.', 'Hành động ngôn từ chỉ thành khi đủ điều kiện hữu hiệu.'],
      ),
    ],
  });
})();
