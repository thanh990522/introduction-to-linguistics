/* Section 4, đề thi mẫu 1 và 2 (sách trang 178–186) */
(function () {
  const LX = window.LX, { p, lead, h, tb, tip, more, fix, sum, w, ex } = LX.B;
  const F = LX.feat;
  /* bảng, bài viết mẫu, dàn ý, tình huống: dùng bên trong lời giải */
  const T = (head, rows) => LX.R.tb({ head, rows, noth: true, cls: 'k1' });
  const essay = (ps) => `<div class="essay"><h4>Bài viết mẫu của trang web (${ps.map((x) => x[0]).join(' ').split(/\s+/).length} từ)</h4>${ps.map((x) => LX.bi(x[0], x[1])).join('')}</div>`;
  const outl = (ps) => `<ol class="outl">${ps.map((x) => `<li>${LX.bi(x[0], x[1])}</li>`).join('')}</ol>`;
  const dlg = (...ls) => `<div class="dlg">${ls.map((x) => LX.bi(x[0], x[1])).join('')}</div>`;
  LX.exam = { T, essay, outl, dlg };
  const page = (o) => LX.page('syntax', { unit: 'u4', ...o });
  const ownSem = 'sách không in đáp án; gợi ý dựa trên giáo trình Ngữ nghĩa học';
  const ownW = 'dàn ý và bài mẫu của trang web';

  /* =============== Đề 1 =============== */
  page({
    id: 'u4-1', nav: 'Đề 1 (năm 2000)', short: 'Section 4, đề 1', en: 'Sample test 1 (2000)', vi: 'Đề thi mẫu số 1, năm 2000', pg: '178–180',
    blocks: [
      lead('Section 4 holds four real entrance examinations. Write your answers on paper first. Open the key only when the clock stops.', 'Section 4 là bốn đề thi tuyển sinh cao học thật. Hãy làm ra giấy trước. Hết giờ mới mở đáp án.'),
      tb({ noth: true, cls: 'k1', head: ['Đề 1', 'Chi tiết'], rows: [
        ['Kỳ thi', 'Tuyển sinh sau đại học năm 2000, chuyên ngành Phương pháp giảng dạy tiếng Anh, Trường ĐH Khoa học Xã hội và Nhân văn'],
        ['Thời gian', '180 phút, không dùng tài liệu'],
        ['Cấu trúc', 'I. Syntax, 3 câu<br>II. Semantics, 3 câu<br>III. Writing, 300–350 từ, chọn một trong hai đề'],
        ['Đáp án', 'Sách in đáp án phần Syntax và tiêu chí chấm Writing. Phần Semantics không có đáp án; lời giải ở đây dựa trên ~Giáo trình Ngữ nghĩa học tiếng Anh~ (2007) của cùng tác giả và ghi rõ số trang.'],
      ] }),
      w('clock', { id: 't1', title: 'Đồng hồ làm bài', sub: 'Đề thật cho 180 phút. Sách không ghi đủ điểm từng phần nên ở đây chia đều. Đồng hồ vẫn chạy khi bạn sang trang khác.', parts: [['Syntax', 60], ['Semantics', 60], ['Writing', 60]] }),

      h('I', 'Syntax', 'Cú pháp', '178, 180'),
      ex({ id: 's1', title: 'Câu 1. Hai loại ngữ pháp, hai tầng cấu trúc', short: 'Syntax, câu 1', pg: 178, key: 'trang 180', type: 'open', qen: true, items: [
        { n: 'a', q: 'What is a “descriptive grammar”? How is it different from a “prescriptive grammar”?', a: '*A descriptive grammar describes how a language is actually spoken or written. A prescriptive grammar lays down rules about how people ought to speak and write.*', w: 'Ngữ pháp **miêu tả** ghi lại cách người ta thật sự nói và viết. Ngữ pháp **quy phạm** đặt ra quy tắc người ta **nên** nói và viết thế nào.<br>Ví dụ: thấy hầu hết người bản ngữ nói *It’s me*, ngữ pháp miêu tả ghi nhận *It’s me*; ngữ pháp quy phạm thì bảo phải là *It is I*. Một bên là **máy quay phim**, bên kia là **cảnh sát giao thông**. Bảng so sánh đầy đủ hơn ở [đề 4, câu 1](#syntax-u4-4). (½ điểm)' },
        { n: 'b', q: 'Explain “deep structure” and “surface structure”. Give an example from English in which two deep structures are realized by only one surface structure.', a: '*The deep structure is the propositional core of a sentence. The surface structure is the way it appears in an actual sentence. Example: They feed her dog biscuits.*', w: 'Cấu trúc sâu là **lõi mệnh đề**, tức cái ý của câu. Cấu trúc bề mặt là hình thức câu hiện ra. *They feed her dog biscuits* chỉ có một bề mặt nhưng hai cấu trúc sâu, như hai cây dưới đây. Câu mơ hồ cấu trúc nào khác cũng được chấm đúng. Ôn lại ở [mục 39](#syntax-u3-12). (1 điểm)', st: [
          { en: 'They feed biscuits to her dog.', vi: 'Họ cho **chó của cô ấy** ăn bánh quy.', t: '(S (NP1 (PRO They)) (VP (Vgrp:ditrans^ feed) (NP2:iO^ her dog) (NP3:dO^ biscuits)))' },
          { en: 'They feed dog biscuits to her.', vi: 'Họ cho **cô ấy** ăn bánh dành cho chó.', t: '(S (NP1 (PRO They)) (VP (Vgrp:ditrans^ feed) (NP2:iO (PRO her)) (NP3:dO (ComN dog biscuits))))' },
        ] },
      ] }),
      ex({ id: 's2', title: 'Câu 2. Hình thức, vị trí, chức năng', short: 'Syntax, câu 2', pg: 178, key: 'trang 180', type: 'choice', qen: true, en: 'Determine the form, the position and the syntactic function of the underlined word in each sentence.', vi: 'Xác định hình thức, vị trí và chức năng của từ gạch chân.', note: 'Mẫu của đề: *Max was struck by <u>lightning</u>.* Max bị sét đánh. → **N · nominal · PrepObj**. (Cả câu: 1 điểm)', opts: ['N · nominal · PrepObj', 'V · adjectival · Mod', 'V · adjectival · SubjComp', 'V · verbal · V', 'N · adjectival · Mod'], items: [
        { n: 'i', q: 'She gave him an <u>encouraging</u> smile.', a: 1, w: 'Cô ấy mỉm cười khích lệ anh ấy. Hình thức: động từ *encourage* + *–ing*. Vị trí: giữa mạo từ và danh từ, ghế của tính từ. Chức năng: bổ nghĩa cho *smile*.' },
        { n: 'ii', q: 'I am too <u>frightened</u> to move.', a: 2, w: 'Tôi sợ đến không nhúc nhích nổi. Hình thức: động từ *frighten* + *–ed*. Vị trí: sau động từ nối *am*. Chức năng: bổ ngữ của chủ ngữ.' },
        { n: 'iii', q: 'They <u>visited</u> him in the summer.', a: 3, w: 'Họ đến thăm anh ấy hồi mùa hè. Đáp án sách ghi chức năng là *Predicator* ‘vị từ’, tức ký hiệu V trong đề.' },
        { n: 'iv', q: 'Self-confidence is the <u>key</u> factor in getting yourself a good job.', a: 4, w: 'Tự tin là yếu tố then chốt để kiếm được việc làm tốt. *Key* ‘chìa khoá’ là danh từ, nhưng ngồi ghế của tính từ, trước *factor*.' },
        { n: 'v', q: 'She works in a <u>language</u> center.', a: 4, w: 'Cô ấy làm ở một trung tâm ngoại ngữ. *Language* là danh từ bổ nghĩa cho *center*.' },
      ] }),
      more('Đáp án xếp *encouraging* và *frightened* là **động từ**, tức là xét gốc từ. Nhưng phép thử *very* ở chính [Section 1, bài tập 3–4](#syntax-u1-exa) cho kết quả khác: *a **very** encouraging smile* ✓, ***too** frightened* ✓, nên đuôi là {ing3} và {D3}, và hình thức là **tính từ**. Đi thi, hãy nêu tiêu chí bạn dùng rồi mới kết luận.', { title: 'Động từ hay tính từ?' }),
      ex({ id: 's3', title: 'Câu 3. Có phải thành tố không?', short: 'Syntax, câu 3', pg: '178–179', key: 'trang 180', type: 'choice', qen: true, en: 'Is the underlined part a constituent? Use substitution, coordination or movement. If it is not, say what the constituent is.', vi: 'Phần gạch chân có phải thành tố không? Dùng phép thay thế, nối đẳng lập hoặc dời chỗ. Nếu không phải, hãy chỉ ra thành tố đúng.', note: 'Mẫu của đề: *She sharpened <u>the pencil with a knife</u>.* Cô ấy gọt bút chì bằng dao. → Không phải. Ở đó có **hai** thành tố: *the pencil* và *with a knife*.', opts: ['là thành tố', 'không phải'], items: [
        { n: 'i', q: 'The boy turned <u>down the radio</u>.', a: 1, w: 'Cậu bé vặn nhỏ radio. Không dời cả cụm được: {*}*Down the radio the boy turned.* Câu bị động chỉ dời ***the radio***: *The radio was turned down.* *Turn down* là động từ cụm, nên *down* đi với *turned*. Thành tố là ***the radio***.' },
        { n: 'ii', q: 'They ran quickly <u>down the road</u>.', a: 0, w: 'Họ chạy nhanh dọc theo con đường. Dời được cả cụm: ***Down the road** they ran quickly.* So với câu (i): cùng chữ *down*, mà ở đây nó là giới từ, nắm tay *the road*.' },
        { n: 'iii', q: 'Everyone charged <u>with a crime</u> deserves a fair trial.', type: 'open', a: 'Sách: không phải. Trang web: **phải**.', w: 'Ai bị buộc tội cũng đáng được xét xử công bằng.<br>**Đáp án in trong sách:** không phải, vì không thay cả cụm bằng một từ được (chỉ nói *charged with **it***); thành tố là *a crime*.<br>**Vì sao đáp án ấy chưa vững:** *with a crime* là cụm giới từ, và nó qua được cả hai phép thử còn lại. Dời chỗ: ***With what crime** was he charged?* Nối đẳng lập: *charged **with a crime** or **with a lesser offence***. Chính [mục 11.5 của sách](#syntax-u2-8) (tr. 54) cũng xếp phần đứng sau *charge* là một PP trọn vẹn, làm tân ngữ giới từ. Hỏng một phép thử chưa đủ để kết luận, xem [mục 37](#syntax-u3-11).' },
        { n: 'iv', q: 'The roaring crowd drowned <u>out the candidate</u>.', a: 1, w: 'Đám đông gào thét át cả tiếng ứng cử viên. *The candidate was drowned **out**.* Dời *the candidate* đi thì *out* ở lại với động từ, vì *drown out* ‘át tiếng’ là động từ cụm. Thành tố là ***the candidate***.' },
        { n: 'v', q: 'I <u>climbed out</u> of bed and jumped into the shower.', a: 1, w: 'Tôi trèo ra khỏi giường rồi nhảy vào tắm. ***Out of bed** I climbed, and into the shower I jumped.* *Out* dời đi cùng *of bed*, bỏ *climbed* ở lại. Thành tố là ***out of bed***.' },
      ] }),

      h('II', 'Semantics', 'Ngữ nghĩa', '179'),
      ex({ id: 'm1', title: 'Câu 1a. Nét nghĩa', short: 'Semantics, câu 1a', pg: 179, own: ownSem, type: 'open', qen: true, en: 'What are primitive elements? Identify the semantic properties of the following words.', vi: 'Nét nghĩa gốc là gì? Xác định các nét nghĩa của những từ sau.', items: [
        { q: 'What are primitive elements?', a: '**Nét nghĩa gốc** (*primitive semantic features*): những đơn vị nghĩa nhỏ nhất của một từ.', w: 'Định nghĩa của Richards và cộng sự: *“the smallest units of meaning in a word”* (dẫn trong Tô Minh Thanh 2007: 12). Dấu + là có, − là không, ± là cả hai. Ví dụ *boy* và *man* chỉ khác nhau một nét: [±adult].' },
        { q: '*democracy*', a: F('+abstract notion', '+system of government', '+power held by the people'), w: 'nền dân chủ' },
        { q: '*maid*', a: F('+human', '+mature', '+female', '+servant'), w: 'người giúp việc nữ (đáp án của tác giả, 2007: 180)' },
        { q: '*ruler*', a: `(1) ${F('+human', '+governing a country')} (2) ${F('+thing', '+straight', '+for measuring or drawing lines')}`, w: 'Hai nghĩa: (1) người cai trị, (2) cây thước. Từ có nhiều nghĩa thì tách ra từng nghĩa, như tác giả làm với *palm* và *fly*.' },
        { q: '*plod*', a: F('+motion', '+walk', '+slowly and laboriously'), w: 'lê bước nặng nhọc (đáp án của tác giả, 2007: 179)' },
        { q: '*water-lily*', a: F('+plant', '+flowering plant', '+growing in water', '+floating leaves'), w: 'cây hoa súng' },
        { q: '*gull*', a: F('+animate', '+bird', '+living near the sea', '+long wings'), w: 'chim mòng biển' },
        { q: '*ewe*', a: F('+animate', '+sheep', '+fully grown', '+female', '+producing wool and meat'), w: 'cừu cái (đáp án của tác giả, 2007: 179)' },
        { q: '*soul*', a: F('+abstract notion', '+spiritual part of a person'), w: 'linh hồn. Trong *a village of more than one hundred **souls***, từ này lại chỉ người: phép cải dung (2007: 43).' },
      ] }),
      ex({ id: 'm1b', title: 'Câu 1b. Tiền giả định', short: 'Semantics, câu 1b', pg: 179, own: ownSem, type: 'open', qen: true, en: 'Give the presuppositions of the following sentences.', vi: 'Nêu tiền giả định của các câu sau.', items: [
        { q: 'I lost my grammar book on the way home yesterday.', a: '*I had a grammar book.*', w: 'Hôm qua trên đường về nhà tôi đánh mất quyển sách ngữ pháp. Có mất thì trước đó phải có. Cụm danh từ sở hữu *my …* luôn kéo theo *I had a …*: tiền giả định **tồn tại**. Mẫu y hệt của tác giả: *I lost my watch* ⇒ *I had a watch* (2007: 112).' },
        { q: 'It took us two days to come back from Hanoi by train.', a: '*We once went to Hanoi.*', w: 'Chúng tôi mất hai ngày đi tàu từ Hà Nội về. Muốn từ đó về thì trước đó phải ra đó (đáp án của tác giả, 2007: 209).' },
      ] }),
      tip('Muốn kiểm tra một tiền giả định, hãy **phủ định câu gốc**. *I **didn’t** lose my grammar book* vẫn cho biết tôi có sách. Điều gì còn nguyên sau khi phủ định thì đó là tiền giả định.', 'Phép thử phủ định'),
      ex({ id: 'm2', title: 'Câu 2. Đồng nghĩa, đa nghĩa và hình thái tu từ', short: 'Semantics, câu 2', pg: 179, own: ownSem, type: 'open', qen: true, items: [
        { n: 'a', q: 'Identify the difference between SYNONYMY and POLYSEMY. Give examples to illustrate.', a: '**Đồng nghĩa**: nhiều từ, một nghĩa. **Đa nghĩa**: một từ, nhiều nghĩa.', w: T(['', 'Synonymy · đồng nghĩa', 'Polysemy · đa nghĩa'], [
          ['Là quan hệ giữa', 'hai hay nhiều **từ**', 'hai hay nhiều **nghĩa** của một từ'],
          ['Hình thức', 'khác nhau cả chữ lẫn âm', 'chỉ một'],
          ['Nghĩa', 'giống hoặc gần giống nhau', 'hơi khác nhau nhưng có họ hàng'],
          ['Ví dụ', '*hide = conceal* giấu<br>*kind = type = sort = variety* loại', '*chip*: mảnh vỡ · lát khoai chiên · con chip máy tính, cùng có nét [+small piece]'],
        ]) + 'Theo Tô Minh Thanh 2007: 63, 78–79.' },
        { n: 'b1', q: 'Interpret the meaning and identify the kind of figurative language: *The conversation back-fired suddenly.*', a: '**Metaphor**, ẩn dụ', w: 'Cuộc nói chuyện bỗng phản tác dụng. *Backfire* vốn nói về động cơ nổ ngược. Cuộc nói chuyện được **ngầm** ví với cỗ máy, không có *like* hay *as*, nên là ẩn dụ chứ không phải tỷ dụ.' },
        { n: 'b2', q: 'Interpret the meaning and identify the kind of figurative language: *He tries to sing his praises to the skies.*', a: '**Hyperbole / overstatement**, phép nói khoa trương (ngoa dụ)', w: 'Anh ta cố ca ngợi ông ấy lên tận mây xanh, tức là khen hết lời. Không lời khen nào lên tới trời thật.' },
      ] }),
      ex({ id: 'm3', title: 'Câu 3. Hành động ngôn từ', short: 'Semantics, câu 3', pg: 179, own: ownSem, type: 'open', qen: true, en: 'Give situations, interpret the meaning and classify the following sentences into different kinds of speech acts.', vi: 'Nêu tình huống, giải nghĩa và xếp loại hành động ngôn từ của các câu sau.', note: 'Đáp án tuỳ tình huống bạn đặt ra. Mỗi câu nên đủ ba phần: **tình huống, ý người nói, tên loại**. Sáu loại (Tô Minh Thanh 2007: 147–150): *representative* biểu hiện, *commissive* cam kết, *declarative* tuyên bố, *directive* cầu khiến, *expressive* biểu cảm, *rogative* hỏi để xin thông tin.', items: [
        { q: 'The meeting is over!', a: '**A declarative**, hành động tuyên bố', w: dlg(['Chairperson [standing up]: *Thank you all for coming. **The meeting is over!***', 'Chủ toạ [đứng dậy]: Cảm ơn mọi người đã đến. Cuộc họp kết thúc!']) + 'Câu nói làm cuộc họp chính thức kết thúc. Chỉ người có thẩm quyền mới làm được việc này. Nếu một đồng nghiệp nói câu ấy với người đến muộn thì chỉ là báo tin: *representative*.' },
        { q: 'Hurry up, we are going to have a final exam.', a: '**A directive**, hành động cầu khiến', w: dlg(['Lan: *Wait, I can’t find my pen.*', 'Lan: Đợi đã, tớ không tìm thấy bút.'], ['Mai: ***Hurry up, we are going to have a final exam.***', 'Mai: Nhanh lên, sắp thi cuối kỳ rồi.']) + 'Mai trực tiếp giục Lan. Vế sau nêu lý do.' },
        { q: 'I call her “My Little Cat” and she seems happy.', a: '**A representative**, hành động biểu hiện', w: dlg(['A: *Do you have a special name for your daughter?*', 'A: Chị có tên gọi riêng nào cho con gái không?'], ['B: ***I call her “My Little Cat” and she seems happy.***', 'B: Tôi gọi cháu là “Mèo con” và cháu có vẻ thích.']) + 'B kể một sự việc có thật hoặc không thật, để trả lời A. Đừng nhầm với *declarative*: B không đặt tên cho con ngay lúc nói.' },
        { q: 'How are you?', a: '**An expressive**, hành động biểu cảm', w: dlg(['Nam [meeting an old friend]: *Hi, Lan! **How are you?***', 'Nam [gặp bạn cũ]: Chào Lan! Khoẻ không?'], ['Lan: *Fine, thanks. And you?*', 'Lan: Khoẻ, cảm ơn. Còn cậu?']) + 'Nam đang **chào**, không thật sự hỏi bệnh. Nhưng nếu bác sĩ hỏi bệnh nhân câu này thì là *rogative*: xin thông tin.' },
      ] }),

      h('III', 'Writing', 'Viết', '179–180'),
      p('Write a short essay of about 300–350 words on either topic.', 'Viết một bài luận ngắn khoảng 300–350 từ, chọn một trong hai đề.'),
      tb({ cap: 'Tiêu chí chấm (3 điểm)', pg: 180, noth: true, head: ['Tiêu chí', 'Nghĩa là'], rows: [['*Form (spelling, punctuation, grammar)*', 'hình thức: chính tả, dấu câu, ngữ pháp'], ['*Usage of English*', 'cách dùng tiếng Anh'], ['*Ideas, organization of ideas*', 'ý và cách sắp xếp ý'], ['*Persuasiveness and effectiveness*', 'sức thuyết phục và hiệu quả']] }),
      ex({ id: 'w', title: 'Hai đề viết', short: 'Writing', pg: 179, own: ownW, type: 'open', qen: true, items: [
        { q: 'Should all errors made by foreign language learners be corrected at any cost?', a: 'Không. Nên **chọn lỗi mà sửa**: xét mục đích hoạt động, loại lỗi và tâm lý người học.', w: essay([
          ['Every teacher has met a student who stops talking after being corrected three times in one sentence. Errors worry teachers, parents and examiners, and many people feel that letting one pass is a failure of duty. In my view, however, correcting every error at any cost does more harm than good. Errors should be treated selectively, according to the aim of the activity, the type of error and the feelings of the learner.', 'Giáo viên nào cũng từng gặp một học viên im bặt sau khi bị sửa ba lần trong một câu. Lỗi làm giáo viên, phụ huynh và giám khảo lo, và nhiều người thấy bỏ qua một lỗi là chưa tròn trách nhiệm. Nhưng theo tôi, sửa mọi lỗi bằng mọi giá thì hại nhiều hơn lợi. Nên chọn lỗi mà sửa, tuỳ mục đích của hoạt động, loại lỗi và cảm xúc của người học.'],
          ['First, errors are a natural part of learning. A learner who says ‘He goed home’ has not been careless; he has discovered the past tense rule and applied it too widely. Such errors show that learning is taking place, and many of them fade away as the learner meets more of the language. Interrupting each one treats progress as if it were a fault.', 'Trước hết, lỗi là một phần tự nhiên của việc học. Người nói ‘He goed home’ không hề cẩu thả: anh ta đã phát hiện ra quy tắc thì quá khứ và áp dụng quá tay. Lỗi như thế cho thấy việc học đang diễn ra, và nhiều lỗi tự mất khi người học tiếp xúc thêm với ngôn ngữ. Ngắt lời từng lỗi là coi tiến bộ như khuyết điểm.'],
          ['Second, constant correction damages confidence. When the aim is communication, learners need to finish their thoughts. If the teacher breaks in at every slip, students speak less, choose only safe words, or keep silent. A quieter class makes fewer mistakes, but it also learns less.', 'Thứ hai, sửa liên tục làm mất tự tin. Khi mục đích là giao tiếp, người học cần được nói trọn ý. Nếu giáo viên chen vào mỗi lần vấp, học viên sẽ nói ít đi, chỉ chọn từ an toàn, hoặc im lặng. Lớp im hơn thì ít lỗi hơn, nhưng cũng học được ít hơn.'],
          ['This does not mean that errors should be ignored. Some block understanding: ‘I am boring in this class’ says something quite different from ‘I am bored’. Others are repeated by the whole group, or concern the very point being taught. Without feedback these may become permanent habits. The question is therefore not whether to correct, but which errors, when and how. During a grammar drill, correction can be immediate. During a discussion, the teacher can take notes and deal with common problems afterwards. Often a raised eyebrow or a short pause is enough for students to repair the sentence themselves.', 'Như thế không có nghĩa là bỏ mặc lỗi. Có lỗi làm người nghe hiểu sai: ‘I am boring in this class’ khác hẳn ‘I am bored’. Có lỗi cả lớp cùng mắc, hoặc rơi đúng vào điểm đang dạy. Không được phản hồi, chúng có thể thành thói quen khó bỏ. Vậy câu hỏi không phải là có sửa hay không, mà là sửa lỗi nào, lúc nào, bằng cách nào. Khi luyện mẫu câu thì sửa ngay. Khi thảo luận thì giáo viên ghi lại rồi xử lý những lỗi chung sau đó. Nhiều khi chỉ một cái nhướng mày hay một quãng dừng ngắn là đủ để học viên tự sửa.'],
          ['In short, correction is a medicine: useful in the right dose, harmful without limit. A good teacher corrects what matters, at the moment when it helps, and in a way that leaves the learner willing to try again.', 'Tóm lại, sửa lỗi giống như thuốc: đúng liều thì có ích, quá liều thì hại. Giáo viên giỏi sửa điều đáng sửa, vào lúc có ích, theo cách khiến người học vẫn muốn thử lại.'],
        ]) },
        { q: 'Games can help to learn a foreign language.', a: 'Đồng ý, **với điều kiện** trò chơi phục vụ một mục tiêu ngôn ngữ rõ ràng.', w: '**Dàn ý gợi ý**' + outl([
          ['Opening: most learners remember a game long after they have forgotten a lesson. Thesis: games help, provided that each has a clear language aim.', 'Mở bài: người học nhớ một trò chơi rất lâu sau khi đã quên một bài học. Luận điểm: trò chơi có ích, miễn là mỗi trò có mục tiêu ngôn ngữ rõ ràng.'],
          ['Games lower anxiety and raise motivation: players think about winning, not about making mistakes.', 'Trò chơi giảm căng thẳng, tăng hứng thú: người chơi nghĩ đến chuyện thắng, không nghĩ đến chuyện sai.'],
          ['They give repeated practice without boredom. In Twenty Questions, a player may ask fifteen yes–no questions in five minutes.', 'Trò chơi cho luyện đi luyện lại mà không chán. Trong trò đoán hai mươi câu hỏi, một người có thể đặt mười lăm câu hỏi yes–no trong năm phút.'],
          ['They create a real reason to communicate, because the partner has information that you need.', 'Trò chơi tạo lý do thật để giao tiếp, vì bạn chơi nắm thông tin mà mình cần.'],
          ['Limits: noise, time, stronger students taking over. Remedies: short rules, small groups, a follow-up task.', 'Mặt hạn chế: ồn, tốn giờ, người giỏi lấn át. Cách khắc phục: luật ngắn, nhóm nhỏ, có việc làm tiếp sau trò chơi.'],
          ['Conclusion: a game is not a break from the lesson; well chosen, it is the lesson.', 'Kết bài: trò chơi không phải giờ nghỉ giữa bài học; chọn khéo thì nó chính là bài học.'],
        ]) },
      ] }),
      tb({ cap: 'Sai câu nào, ôn lại ở đâu', noth: true, head: ['Câu hỏi', 'Ôn lại'], rows: [
        ['Syntax 1b: cấu trúc sâu', '[Mục 39](#syntax-u3-12)'], ['Syntax 2: hình thức, vị trí, chức năng', '[Mục 2.2.1](#syntax-u1-2), [2.2.2](#syntax-u1-3), [bài tập B](#syntax-u1-exb)'], ['Syntax 3: thành tố', '[Mục 21–25](#syntax-u3-2), [mục 37](#syntax-u3-11)'], ['Câu (i), (iv): động từ cụm', '[Mục 34](#syntax-u3-8)'],
      ] }),
      fix('Trang 178, câu 2: ví dụ mẫu ghi *lightning* là *Form: V*; *lightning* ‘tia chớp’ là danh từ, tức **N**. Câu 3: ***identity** what the constituent is by **underlying** it* → ***identify** … by **underlining** it*. Trang 179: *two **day*** → *two **days***. Trang 180: *A prescriptive grammar **to lay** down rules* → ***lays** down rules*; *SubjCom* → *SubjComp*; câu cuối đánh số (vi), đúng là (v). Đáp án câu 3(iii): xem lời bàn ở trên.', '178–180'),
      sum(
        ['Name the test, apply it, then conclude. Marks are given for the reason.', 'Nêu phép thử, áp dụng, rồi mới kết luận. Điểm nằm ở lý lẽ.'],
        ['One failed test proves little. Try a second one.', 'Hỏng một phép thử chưa chứng minh được gì. Hãy thử thêm phép nữa.'],
      ),
    ],
  });

  /* =============== Đề 2 =============== */
  page({
    id: 'u4-2', nav: 'Đề 2 (không ghi năm)', short: 'Section 4, đề 2', en: 'Sample test 2', vi: 'Đề thi mẫu số 2', pg: '181–186',
    blocks: [
      lead('This paper comes with a full marking scheme, so you can mark yourself almost like an examiner.', 'Đề này có thang điểm đầy đủ, nên bạn tự chấm được gần như giám khảo.'),
      tb({ noth: true, cls: 'k1', head: ['Đề 2', 'Chi tiết'], rows: [
        ['Kỳ thi', 'Tuyển sinh cao học ngành Phương pháp giảng dạy tiếng Anh (TESOL), Trường ĐH Khoa học Xã hội và Nhân văn, ĐHQG TP.HCM. Sách không ghi năm.'],
        ['Thời gian', '180 phút'],
        ['Cấu trúc', 'I. Syntax, 4 câu, 30 điểm<br>II. Semantics, 5 câu, 30 điểm<br>III. Writing, 300–350 từ, 40 điểm'],
        ['Đáp án', 'Sách in đủ, trừ hai chỗ: câu Syntax 4 đòi vẽ cây mà đáp án không vẽ, và câu Semantics 5 tuỳ tình huống bạn đặt. Hai chỗ ấy trang web làm thêm.'],
      ] }),
      w('clock', { id: 't2', title: 'Đồng hồ làm bài', sub: 'Chia giờ theo điểm: phần nào nhiều điểm hơn thì được nhiều phút hơn.', parts: [['Syntax', 54], ['Semantics', 54], ['Writing', 72]] }),

      h('I', 'Syntax', 'Cú pháp', '181, 183–184'),
      ex({ id: 's1', title: 'Câu 1. Mệnh đề lồng làm những việc gì?', short: 'Syntax, câu 1', pg: 181, key: 'trang 183', type: 'open', qen: true, items: [
        { q: 'Do you or don’t you agree with the following statement by Kaplan (1989: 267): “Embedded sentences typically function as subjects and direct objects and as sentence-adverbial phrases.” Give examples to support your answer.', a: 'Đồng ý. Mỗi chức năng cần ít nhất một ví dụ.', w: 'Kaplan nói: câu lồng thường làm **chủ ngữ**, **tân ngữ trực tiếp** và **trạng ngữ của câu**. (6 điểm, mỗi chức năng 2 điểm.) Để ý chữ *typically* ‘thường’: đáp án còn cho cả ví dụ làm tân ngữ gián tiếp và bổ ngữ của tân ngữ. Ôn lại ở [mục 17.3](#syntax-u2-12).', fs: [
          ['S', 'S That Mary swallowed a goldfish | V grossed | dO everyone | Prt out.', 'Việc Mary nuốt một con cá vàng làm ai cũng phát ghê.'],
          ['S', 'ant It | V grossed | dO everyone | Prt out | S that Mary swallowed a goldfish.', 'Vẫn câu ấy, *it* giữ chỗ, chủ ngữ thật lùi ra sau.'],
          ['S', 'S Where we are going | V has not been decided.', 'Chúng ta sẽ đi đâu thì chưa quyết định.'],
          ['iO', 'S Jack | V:ditrans made | iO whoever came here | dO the same offer.', 'Ai đến đây Jack cũng đưa ra cùng một lời đề nghị.'],
          ['dO', 'S They | V:monotrans found | dO what they wanted.', 'Họ tìm được thứ họ muốn.'],
          ['oC', 'S We | V:complex will name | dO the baby | oC whatever his grandmother wishes.', 'Chúng tôi sẽ đặt tên cho bé theo ý bà của bé.'],
          ['opA', 'S Julia | V:intrans laughed | opA:of_Time when Max snored.', 'Julia bật cười khi Max ngáy.'],
          ['opA', 'opA:of_Time When Max snored, | S Julia | V:intrans laughed.', 'Mệnh đề trạng ngữ dời lên đầu câu được.'],
        ] },
      ] }),
      ex({ id: 's2', title: 'Câu 2. Phần đứng sau tính từ', short: 'Syntax, câu 2', pg: 181, key: 'trang 183', type: 'open', qen: true, items: [
        { q: 'What do you know about the post-modification in English adjective phrases? Give three appropriate examples to illustrate your presentation.', a: 'Bốn ý: **có tính từ không nhận gì**, **có tính từ bắt buộc phải có**, **có ba dạng**, **mỗi tính từ nhận số dạng khác nhau**.', w: T(['Ý', 'Nội dung', 'Ví dụ'], [
          ['1 · 2 điểm', 'Nhiều tính từ **không** cho gì đứng sau.', '*big, blue, sudden, tall, astute* …'],
          ['2 · 2 điểm', 'Với phần lớn tính từ, phần đứng sau là **tuỳ ý**; với vài tính từ thì **bắt buộc**.', '{*}*He was aware.*<br>*He was aware **of a creaking noise**.* Anh ấy nhận ra có tiếng cọt kẹt.'],
          ['3 · 3 điểm', 'Có **ba dạng**: cụm giới từ, cụm nguyên mẫu, mệnh đề *that*.', '*He is very anxious **about Jim’s health**.* Ông ấy rất lo cho sức khoẻ của Jim.<br>*… **to please everybody**.* … rất muốn làm vui lòng mọi người.<br>*… **that no one should accuse him of laziness**.* … rất lo để không ai chê mình lười.'],
          ['4 · 3 điểm', 'Không phải tính từ nào cũng nhận đủ ba dạng.', '*This book is very interesting **to read**.* Sách này đọc rất hay: chỉ nguyên mẫu.<br>*This toy is safe **for children**. This tree is not safe **to climb up**.* Đồ chơi này an toàn cho trẻ em. Cây này trèo lên không an toàn: hai dạng.'],
        ]) + 'Ba câu với *anxious* là đủ ba ví dụ đề yêu cầu. Ôn lại ở [mục 26–29](#syntax-u3-3). (10 điểm)' },
      ] }),
      ex({ id: 's3', title: 'Câu 3. Giống mà khác', short: 'Syntax, câu 3', pg: 181, key: 'trang 184', type: 'open', qen: true, en: 'How do the sentences in each pair differ from each other?', vi: 'Hai câu trong mỗi cặp khác nhau thế nào?', note: 'Sách vẽ mũi tên từ từng phần về động từ trung tâm, và ghi rõ: vẽ sơ đồ cây cũng được chấm như nhau. (8 điểm, mỗi câu 2 điểm)', items: [
        { n: '3a', q: 'I will see you the day before you go.', a: '*See* có **một** tân ngữ. *The day before you go* là **một cụm danh từ** làm trạng ngữ chỉ thời gian.', w: 'Tôi sẽ gặp bạn vào hôm trước ngày bạn đi.', fs: 'S I | V:monotrans will see | dO you | opA:of_Time the day before you go.' },
        { n: '3b', q: 'I will give you the information before you go.', a: '*Give* có **hai** tân ngữ. *Before you go* là **mệnh đề phụ thuộc** làm trạng ngữ chỉ thời gian.', w: 'Tôi sẽ đưa bạn thông tin trước khi bạn đi.<br>**Phép thử:** *Before you go, I will give you the information* ✓, nhưng {*}*Before you go, I will see you the day*. Ở (3a), *before you go* là một phần của NP, bổ nghĩa cho *the day*, nên không dời riêng được.', fs: 'S I | V:ditrans will give | iO you | dO the information | opA:of_Time before you go.' },
        { n: '3c', q: 'Several women moved to help her.', a: '*Move* là **nội động từ**. *To help her* là **trạng ngữ chỉ mục đích**.', w: 'Mấy người phụ nữ bước tới để giúp cô ấy.', fs: 'S Several women | V:intrans moved | opA:of_Purpose to help her.' },
        { n: '3d', q: 'Several women offered to help her.', a: '*Offer* là **ngoại động từ đơn**. *To help her* là **tân ngữ trực tiếp**.', w: 'Mấy người phụ nữ ngỏ ý giúp cô ấy.<br>**Phép thử:** thêm *in order*: *moved **in order to** help her* ✓, {*}*offered **in order to** help her*. Đặt câu hỏi: ***Why** did they move?* nhưng ***What** did they offer?*', fs: 'S Several women | V:monotrans offered | dO to help her.' },
      ] }),
      ex({ id: 's4', title: 'Câu 4. Một chuỗi từ, hai cái cây', short: 'Syntax, câu 4', pg: 181, key: 'trang 184 (phần cây do trang web vẽ)', type: 'open', qen: true, en: 'Explain the structural ambiguity of the phrase and the sentence given below, using tree diagrams.', vi: 'Dùng sơ đồ cây giải thích sự mơ hồ cấu trúc của cụm từ và câu sau.', note: 'Đáp án ghi: bài giải thích mà không có sơ đồ cây thì **không được chấp nhận**. (6 điểm, mỗi câu 3 điểm)', items: [
        { n: '4a', q: 'the motor boat of the man that would not start', a: 'Cái gì *would not start*: **chiếc xuồng** hay **người đàn ông**?', w: 'Mệnh đề *that would not start* móc vào cả cụm *the motor boat of the man*, hoặc chỉ móc vào *the man*. Thay *that* bằng *which* hay *who* là hết mơ hồ.', st: [
          { en: 'the man’s motor boat *which* would not start', vi: 'chiếc xuồng máy của người đàn ông, **xuồng** không nổ máy', t: '(NP1 (NP2 (NP3 (DET (ART the)) (N\' (headComN (ModN motor) (headN boat)))) (AP (PP^ of the man))) (SubACl^ that would not start))' },
          { en: 'the man *who* would not start', vi: 'chiếc xuồng máy của **người đàn ông không chịu khởi hành**', t: '(NP1 (NP2 (DET (ART the)) (N\' (headComN (ModN motor) (headN boat)))) (AP (PP (P of) (NP3 (NP4^ the man) (SubACl^ that would not start)))))' },
        ] },
        { n: '4b', q: 'Fred said that he would pay me on Thursday.', a: '*On Thursday* là ngày **nói** hay ngày **trả tiền**?', w: 'Dời *on Thursday* lên trước là rõ: *Fred **said on Thursday** that he would pay me.*', st: [
          { en: 'Fred *said on Thursday* that he would pay me.', vi: '**Hôm thứ Năm** Fred nói là sẽ trả tiền tôi.', t: '(S (NP1 (N Fred)) (VP1 (VP2 (Vgrp:monotrans^ said) (EmNCl:dO^ that he would pay me)) (AdvP:opA_of_Time (PP^ on Thursday))))' },
          { en: 'Fred said that it is *on Thursday* that he *would pay* me.', vi: 'Fred nói là sẽ trả tiền tôi **vào thứ Năm**.', t: '(S (NP1 (N Fred)) (VP1 (Vgrp:monotrans^ said) (EmNCl:dO (Comp that) (NP2 (PRO he)) (VP2 (VP3^ would pay me) (AdvP:opA_of_Time (PP^ on Thursday))))))' },
        ] },
      ] }),

      h('II', 'Semantics', 'Ngữ nghĩa', '181–182, 185–186'),
      ex({ id: 'm1', title: 'Câu 1. Nét nghĩa của *sibling, brother*, anh, huynh …', short: 'Semantics, câu 1', pg: 181, key: 'trang 185', type: 'open', qen: true, en: 'What are semantic features? Give the semantic features of each word: English *sibling, brother, sister*; Vietnamese ~anh, em, chị~; Chinese ~huynh, đệ, muội, tỷ~.', vi: 'Nét nghĩa là gì? Nêu nét nghĩa của từng từ trong ba thứ tiếng.', items: [
        { q: 'What are semantic features?', a: '*the smallest units of meaning in a word*', w: 'Nét nghĩa là những đơn vị nghĩa nhỏ nhất của từ. Nghĩa của một từ là **tổ hợp** các nét nghĩa của nó.' },
        { q: '*sibling*', a: F('+born by the same parents'), w: 'Một nét: cùng cha mẹ.' },
        { q: '*brother, sister*', a: F('+born by the same parents', '±male'), w: 'Hai nét. *Brother* [+male], *sister* [−male].' },
        { q: '<b class="vq" lang="vi">anh, chị</b>', a: F('+born by the same parents', '±male', '+older'), w: 'Ba nét. ~Anh~ [+male], ~chị~ [−male], cả hai đều [+older].' },
        { q: '<b class="vq" lang="vi">em</b>', a: F('+born by the same parents', '+younger'), w: 'Chỉ **hai** nét: người Việt phân biệt trai gái ở người lớn hơn mình, còn người nhỏ hơn thì gọi chung là ~em~.' },
        { q: '<b class="vq" lang="vi">huynh, đệ, muội, tỷ</b>', a: F('+born by the same parents', '±male', '±older'), w: 'Ba nét, và phân biệt đủ cả bốn người.' },
      ] }),
      w('kin', { title: 'Một người, ba thứ tiếng gọi', sub: 'Chọn một người để xem mỗi thứ tiếng dùng từ nào. Bảng xếp như trong đề; bốn từ tiếng Hán ghi theo âm Hán Việt.' }),
      ex({ id: 'm2', title: 'Câu 2. Hai kiểu đồng nghĩa', short: 'Semantics, câu 2', pg: 182, key: 'trang 185', type: 'open', qen: true, items: [
        { q: 'Distinguish true synonymy from partial synonymy. Give two examples to illustrate each.', a: '**Toàn phần**: thay cho nhau ở mọi nghĩa. **Bộ phận**: chỉ trùng nhau ở **một** nghĩa của từ đa nghĩa.', w: T(['', 'True synonymy · toàn phần', 'Partial synonymy · bộ phận'], [
          ['Định nghĩa', 'hai hay nhiều từ khác chữ, khác âm nhưng cùng nghĩa', 'một từ **đa nghĩa** chia sẻ một nghĩa của nó với từ khác'],
          ['Ví dụ 1', '*hide = conceal*: giấu, không cho ai thấy hoặc biết', '*You have my **deep / profound** sympathy.* Tôi xin chia buồn sâu sắc. Nhưng *a deep river* ✓, {*}*a profound river*.'],
          ['Ví dụ 2', '*kind = type = sort = variety*: loại', '*The river is very **broad / wide** at this point.* Khúc này sông rất rộng. Nhưng *a broad accent* ‘giọng nặng’ ✓, {*}*a wide accent*.'],
        ]) + 'Hai câu “nhưng” là phần thêm. Từ đồng nghĩa toàn phần thật ra rất hiếm (Tô Minh Thanh 2007: 63–64). (6 điểm)' },
      ] }),
      ex({ id: 'm3', title: 'Câu 3. Tiền giả định', short: 'Semantics, câu 3', pg: 182, key: 'trang 185', type: 'open', qen: true, en: 'Identify the presupposition(s) in the following sentences.', vi: 'Xác định tiền giả định của các câu sau. (6 điểm)', items: [
        { n: '3a', q: 'I’ve been dreaming of having a house of my own.', a: '*I haven’t had / owned / possessed any house (yet).*', w: 'Tôi vẫn mơ có một ngôi nhà của riêng mình. Đang mơ có thì tức là chưa có.' },
        { n: '3b', q: 'If they hadn’t waited until the last minute, they would have passed the exam.', a: '*They waited until the last minute (and thus they failed the exam).*', w: 'Giá họ không đợi tới phút chót thì họ đã đậu. *If* + quá khứ hoàn thành nói điều **trái** với sự thật, nên sự thật là điều ngược lại: tiền giả định **phản hàm thực** (2007: 120).' },
      ] }),
      ex({ id: 'm4', title: 'Câu 4. Hình thái tu từ', short: 'Semantics, câu 4', pg: 182, key: 'trang 186', type: 'open', qen: true, en: 'Interpret the following sentences and identify the figure(s) of speech employed.', vi: 'Giải nghĩa và gọi tên hình thái tu từ. (6 điểm)', items: [
        { n: '4a', q: 'Her beloved father was laid to rest in this cemetery.', a: '**Euphemism**, phép nói khéo', w: 'Người cha yêu quý của cô ấy an nghỉ ở nghĩa trang này. *Was laid to rest* nói tránh cho *was buried* ‘được chôn cất’.' },
        { n: '4b', q: 'Don’t live in such a sea of doubt.', a: '**Hyperbole** (khoa trương) và **metaphor** (ẩn dụ)', w: 'Đừng sống giữa cả một biển nghi ngờ như thế, tức là đừng đa nghi quá. Khoa trương: nghi ngờ mà nhiều đến cả biển. Ẩn dụ: *doubt* được ngầm ví với *a sea*, vì cả hai đều mênh mông không đo được. Nêu đủ **hai** phép mới trọn điểm.' },
      ] }),
      ex({ id: 'm5', title: 'Câu 5. Một câu nói, hai hành động', short: 'Semantics, câu 5', pg: 182, own: 'sách để mở, tuỳ tình huống; dưới đây là gợi ý', type: 'open', qen: true, en: 'For each utterance, provide two situations so that it performs two different speech acts. Interpret the utterances and identify the speech acts.', vi: 'Với mỗi phát ngôn, đặt hai tình huống để nó thực hiện hai hành động ngôn từ khác nhau. Giải nghĩa và gọi tên. (6 điểm)', note: 'Đáp án ghi: **không có tình huống thì không có điểm**.', items: [
        { n: '5a', q: 'Why don’t you live with your parents?', a: 'Tình huống 1: **directive** (khuyên). Tình huống 2: **rogative** (hỏi lý do).', w: '**Tình huống 1**' + dlg(['A: *My rent has gone up again. I can hardly pay it.*', 'A: Tiền thuê nhà lại tăng. Tớ gần như không trả nổi.'], ['B: ***Why don’t you live with your parents?***', 'B: Sao cậu không về ở với bố mẹ?']) + 'B gián tiếp khuyên A về ở với bố mẹ. Đây là *directive*.<br>**Tình huống 2**' + dlg(['Interviewer [filling in a form]: *Your parents live in the same street. **Why don’t you live with your parents?***', 'Người phỏng vấn [đang điền phiếu]: Bố mẹ em ở cùng phố. Vì sao em không ở với bố mẹ?'], ['Student: *Their flat is too small.*', 'Sinh viên: Căn hộ của bố mẹ em nhỏ quá ạ.']) + 'Người hỏi trực tiếp xin thông tin. Đây là *rogative*.' },
        { n: '5b', q: 'You’re home early.', a: 'Tình huống 1: **rogative** gián tiếp. Tình huống 2: **expressive** (vui mừng).', w: '**Tình huống 1**' + dlg(['Mother [looking at the clock]: ***You’re home early.***', 'Mẹ [nhìn đồng hồ]: Hôm nay con về sớm.'], ['Son: *Our teacher was ill, so the last class was cancelled.*', 'Con trai: Cô giáo ốm nên tiết cuối nghỉ ạ.']) + 'Mẹ biết con về sớm rồi. Bà gián tiếp hỏi lý do, và cậu con hiểu đúng như thế. Đây là *rogative*.<br>**Tình huống 2**' + dlg(['Wife [running to the door with a smile]: ***You’re home early!***', 'Vợ [cười, chạy ra cửa]: Anh về sớm thế!'], ['Husband: *I wanted to have dinner with you.*', 'Chồng: Anh muốn về ăn tối với em.']) + 'Người vợ gián tiếp bày tỏ niềm vui. Đây là *expressive*.' },
      ] }),

      h('III', 'Writing', 'Viết', '182, 186'),
      p('Write a short essay of about 300–350 words on either topic.', 'Viết một bài luận ngắn khoảng 300–350 từ, chọn một trong hai đề.'),
      tb({ cap: 'Thang điểm (40 điểm)', pg: 186, noth: true, head: ['Tiêu chí', 'Điểm'], rows: [['Nội dung, ý tưởng', '10'], ['Bố cục, dàn ý', '10'], ['Liên kết **trong** và **giữa** các đoạn văn', '10'], ['Ngữ pháp, vốn từ', '10']] }),
      ex({ id: 'w', title: 'Hai đề viết', short: 'Writing', pg: 182, own: ownW, type: 'open', qen: true, items: [
        { q: 'How can you help your students to enlarge their vocabulary?', a: 'Lo ba việc: từ được **gặp** thế nào, được **nhớ** thế nào, được **dùng** thế nào.', w: essay([
          ['‘I understand the grammar, but I don’t have the words.’ Most teachers of English have heard this complaint. Vocabulary cannot be poured into students’ heads in one lesson, yet a teacher can do a great deal to help it grow. I would work on three things: how words are met, how they are organised and how they are used.', '‘Em hiểu ngữ pháp, nhưng em thiếu từ.’ Phần lớn giáo viên tiếng Anh từng nghe lời than này. Không thể rót từ vựng vào đầu học viên trong một buổi, nhưng giáo viên làm được rất nhiều để vốn từ lớn lên. Tôi sẽ lo ba việc: từ được gặp thế nào, được sắp xếp thế nào và được dùng thế nào.'],
          ['First, students should meet words in context rather than in long lists. A word such as ‘heavy’ means little until it appears beside its neighbours: heavy rain, heavy traffic, a heavy smoker. I would therefore teach phrases, not single words, and choose short texts that students find interesting. When an unknown word appears, I would ask them to guess before opening the dictionary, because a guess, even a wrong one, makes the answer easier to remember.', 'Trước hết, học viên nên gặp từ trong ngữ cảnh chứ không phải trong danh sách dài. Một từ như ‘heavy’ chẳng nói lên bao nhiêu cho đến khi đứng cạnh hàng xóm của nó: heavy rain, heavy traffic, a heavy smoker. Vì thế tôi sẽ dạy cụm từ, không dạy từ lẻ, và chọn bài đọc ngắn mà học viên thấy thú vị. Gặp từ lạ, tôi bảo các em đoán trước khi mở từ điển, vì đã đoán, dù sai, thì sẽ dễ nhớ đáp án hơn.'],
          ['Second, I would give students tools for learning on their own. Word formation is one of the best. A student who knows ‘care’ and a few affixes soon recognises careful, careless, carefully and carelessness. Grouping words by topic, drawing word maps and keeping a notebook with an example sentence for each item also turn a heap of words into a system.', 'Thứ hai, tôi sẽ trao cho học viên công cụ tự học. Cấu tạo từ là một trong những công cụ tốt nhất. Biết ‘care’ và vài phụ tố, học viên sẽ sớm nhận ra careful, careless, carefully và carelessness. Gom từ theo chủ đề, vẽ sơ đồ từ, giữ một cuốn sổ có câu ví dụ cho từng mục cũng biến một đống từ thành một hệ thống.'],
          ['Third, words must come back again and again, and they must be used. New words that are never met again are soon forgotten. I would begin each lesson with a two-minute review, play simple guessing games, and set tasks in which the new words are really needed, such as describing a picture or telling a story. Outside class, reading for pleasure is the richest source of all, so I would help each student to find books at the right level.', 'Thứ ba, từ phải quay lại nhiều lần, và phải được dùng. Từ mới mà không gặp lại thì quên rất nhanh. Tôi sẽ mở đầu mỗi buổi bằng hai phút ôn, chơi vài trò đoán từ đơn giản, và giao những việc thật sự cần đến từ mới, như tả tranh hay kể chuyện. Ngoài lớp, đọc sách để giải trí là nguồn giàu nhất, nên tôi sẽ giúp từng em tìm sách vừa sức.'],
          ['In brief, a teacher cannot learn words for the students, but he or she can arrange good meetings between them and the words they need: meaningful, organised and, above all, repeated.', 'Tóm lại, giáo viên không học từ thay cho học viên được, nhưng có thể thu xếp những cuộc gặp gỡ tốt giữa các em và những từ các em cần: có nghĩa, có tổ chức, và trên hết là được lặp lại.'],
        ]) },
        { q: 'Is it true that one who is good at English grammar can write well in English?', a: 'Chưa chắc. Ngữ pháp là điều kiện **cần**, chưa phải điều kiện **đủ**.', w: '**Dàn ý gợi ý**' + outl([
          ['Opening: many students score well on grammar tests and still hand in weak essays. Thesis: grammar is necessary for good writing, but it is not enough.', 'Mở bài: nhiều sinh viên điểm ngữ pháp cao mà bài luận vẫn yếu. Luận điểm: ngữ pháp cần cho bài viết hay, nhưng chưa đủ.'],
          ['What grammar gives: clear, correct sentences. Without it, readers stumble and stop trusting the writer.', 'Ngữ pháp cho ta câu đúng, câu rõ. Thiếu nó, người đọc vấp và mất tin tưởng.'],
          ['What grammar cannot give (1): ideas. A correct sentence may say nothing.', 'Điều ngữ pháp không cho được (1): ý. Một câu đúng ngữ pháp có thể chẳng nói gì.'],
          ['(2) Organisation. ‘My dog is brown. Paris is in France. I like tea.’ Three correct sentences do not make a paragraph.', '(2) Tổ chức. ‘My dog is brown. Paris is in France. I like tea.’ Ba câu đúng chưa thành một đoạn văn.'],
          ['(3) Vocabulary, collocation and a sense of the reader: the tone of a letter to a friend is not that of a report.', '(3) Vốn từ, kết hợp từ và ý thức về người đọc: giọng thư gửi bạn khác giọng báo cáo.'],
          ['Consequence for teaching: read good models, plan, write several drafts, and get comments on content as well as on errors.', 'Hệ quả cho việc dạy: đọc bài mẫu hay, lập dàn ý, viết nhiều bản nháp, và nhận góp ý về nội dung chứ không chỉ về lỗi.'],
          ['Conclusion: grammar is the skeleton of a text. A skeleton holds the body up, but nobody would call it a living person.', 'Kết bài: ngữ pháp là bộ xương của văn bản. Bộ xương nâng đỡ cơ thể, nhưng không ai gọi nó là người sống.'],
        ]) },
      ] }),
      tb({ cap: 'Sai câu nào, ôn lại ở đâu', noth: true, head: ['Câu hỏi', 'Ôn lại'], rows: [
        ['Syntax 1: mệnh đề lồng', '[Mục 17.1–17.3.1.1](#syntax-u2-12), [17.3.1.2](#syntax-u2-13), [17.3.1.3–6](#syntax-u2-14)'], ['Syntax 2: phần đứng sau tính từ', '[Mục 26–29](#syntax-u3-3)'], ['Syntax 3: loại động từ và trạng ngữ', '[Mục 11.3–11.4](#syntax-u2-7), [11.5–11.6](#syntax-u2-8), [mục 30](#syntax-u3-4)'], ['Syntax 4: mơ hồ cấu trúc', '[Mục 33](#syntax-u3-6), [mục 36](#syntax-u3-10)'],
      ] }),
      fix('Trang 183: *a **gold fish*** (con cá bằng vàng) → *a **goldfish*** (cá vàng); ***excuse** him of laziness* → ***accuse** him of laziness*. Trang 184: *explaination* → *explanation*; *acommpanying* → *accompanying*. Trang 185: ***Semantics** features* → ***Semantic** features*; *onwed* → *owned*. Trang 186: *there will certainly no mark counted* → *there will certainly **be** no mark counted*.', '183–186'),
      sum(
        ['Pairs that look alike differ in the job of the last phrase. Ask what the verb needs.', 'Hai câu trông giống nhau thường khác ở việc của cụm cuối. Hãy hỏi động từ cần gì.'],
        ['Speech acts: no situation, no marks.', 'Hành động ngôn từ: không có tình huống thì không có điểm.'],
      ),
    ],
  });
})();
