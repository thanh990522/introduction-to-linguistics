/* Section 2: Word meaning (2). Mục 2.5–2.7 (tr. 26–35), bài tập 6–7 */
(function () {
  const { p, lead, h, h3, cards, tip, more, fix, ul, tb, q, w, sum, eq, ex, ref, html, map, nm } = LX.B;
  const page = (o) => LX.page('sem', { unit: 'u2', crumb: 'Section 2. Nghĩa của từ', ...o });
  const F = LX.fe, ic = LX.ic, Q = LX.qs;
  const bx = (en, vi) => `<div class="rsb"><span class="en" lang="en">${en}</span><span class="vi">${vi}</span></div>`;

  /* =============== 2.5 =============== */
  page({
    id: 'u2-3', nav: '2.5 Vật sở chỉ, sở chỉ và nghĩa', short: '2.5', en: 'Referent, reference and sense', vi: 'Vật sở chỉ, sở chỉ và nghĩa', pg: '26–30',
    blocks: [
      lead('A word can point outwards, to the world, or inwards, to other words.', 'Một từ có thể trỏ ra ngoài, tới sự vật ngoài đời, hoặc trỏ vào trong, tới các từ khác.'),
      h('2.5.1', 'Three terms to keep apart', 'Ba thuật ngữ dễ lẫn', '26–28'),
      cards([
        { ic: 'house', en: 'Referent', vi: 'Vật sở chỉ', body: ['An **object or entity** in the real world, or in the world of your imagination, that is talked about: your school, your teacher, anything you can see in the classroom right now, the ideal working conditions you have dreamed of.', 'Một **vật hoặc một thực thể** được nói tới, có thật hoặc do ta tưởng tượng ra: trường bạn, thầy cô bạn, bất cứ thứ gì trong lớp lúc này, điều kiện làm việc lý tưởng mà bạn hằng mơ ước.'] },
        { ic: 'arrow-left-right', en: 'Reference', vi: 'Sở chỉ', body: ['The **relationship** between an expression and the thing (*book*), the action (*read*), the event (*graduate from university*) or the quality (*sincerity*) it refers to.', '**Mối quan hệ** giữa một từ ngữ với vật (*book* sách), hành động (*read* đọc), sự kiện (*graduate from university* tốt nghiệp đại học) hay phẩm chất (*sincerity* chân thành) mà nó nói tới.'] },
        { ic: 'network', en: 'Sense', vi: 'Nghĩa', body: ['The **internal relationship** between an expression and others in the vocabulary of a language.', '**Quan hệ nội tại** giữa một từ ngữ với những từ ngữ khác trong vốn từ của một ngôn ngữ.'] },
      ], { min: 250 }),
      html(`<div class="rsf"><div><h4>Trong ngôn ngữ</h4><div class="rsx">${bx('teacher', 'người dạy')}<span class="rsa">${ic('arrow-left-right')}SENSE<br>nghĩa</span>${bx('student', 'người học')}</div><div class="rsx">${bx('Peter’s house', 'nhà của Peter')}</div></div>
        <div class="rsm"><span class="rsa">${ic('arrow-right')}REFERENCE<br>sở chỉ</span></div>
        <div><h4>Ngoài đời thực</h4><div class="rsw">${ic('house')}<span><b>vật sở chỉ</b> (<em lang="en">referent</em>)<br>ngôi nhà có thật mà Peter đang ở</span></div></div></div>`),
      p('Some words have no obvious referent. **Function words** such as *the*, *could*, *in*, *since* and *and* do not stand for anything you could point to: prepositions, articles, conjunctions and auxiliaries only “signal grammatical relations” (Finegan 1994: 175).',
        'Có những từ không có vật sở chỉ rõ ràng. **Từ chức năng** như *the*, *could*, *in*, *since*, *and* không đại diện cho thứ gì ta chỉ tay vào được: giới từ, mạo từ, liên từ và trợ động từ chỉ “báo hiệu các quan hệ ngữ pháp” (Finegan 1994: 175).', '26'),
      h3('', 'What sense looks like', 'Thấy “nghĩa” ở đâu?', '27'),
      ul(
        ['*Teacher* and *student* are related by sense: the first is the one who gives a lesson, the second is the one who has the lesson given by the first.', '*Teacher* và *student* có quan hệ về nghĩa: người trước là người dạy, người sau là người được người trước dạy.'],
        ['*A dog is chasing a cat* has sense. *A dog is human* has none.', '*A dog is chasing a cat* ‘Một con chó đang đuổi một con mèo’ là câu có nghĩa. *A dog is human* ‘Con chó là con người’ thì không có nghĩa.'],
        ['*The King of Vietnam is bald* has sense, built from its words and its structure. But it has **no reference**: there is no King of Vietnam nowadays.', '*The King of Vietnam is bald* ‘Vua Việt Nam bị hói’ là câu có nghĩa, do các từ và cấu trúc câu tạo nên. Nhưng nó **không có sở chỉ**: ngày nay Việt Nam không có vua.'],
      ),
      q('The SENSE of an expression is its indispensable hard core of meaning.', 'Hurford và Heasley (1984: 91)', 'NGHĨA của một biểu thức là phần cốt lõi không thể thiếu trong ý nghĩa của nó.'),
      p('From here on the book uses *sense* and *meaning* interchangeably.', 'Từ đây về sau, sách dùng *sense* và *meaning* thay cho nhau.', '27'),
      tb({ cap: 'So ba thuật ngữ cạnh nhau', pg: '28', head: ['', '*Referent* vật sở chỉ', '*Reference* sở chỉ', '*Sense* nghĩa'], cls: 'lay', rows: [
        ['Nằm ở đâu?', 'ở thế giới bên ngoài', 'giữa ngôn ngữ và thế giới bên ngoài', 'ngay trong ngôn ngữ'],
        ['Có thật không?', 'có thật hoặc tưởng tượng', 'trừu tượng', 'trừu tượng'],
        ['*bachelor*', 'một người đàn ông chưa từng lấy vợ', 'quan hệ giữa từ *bachelor* với một người đàn ông chưa vợ cụ thể', '*unmarried man* ‘người đàn ông chưa vợ’'],
        ['~Bạch Tuyết~', 'nàng công chúa xinh đẹp trong truyện cổ tích tôi từng đọc', 'quan hệ giữa tên ~Bạch Tuyết~ với chính nàng công chúa ấy', '“tuyết trắng”'],
      ] }),
      tip('**Referent** là **vật** (*referent*: cái bị nói tới). **Reference** là **mũi tên** từ lời tới vật. **Sense** là **điều ghi trong từ điển**. Trỏ ra cửa sổ: referent. Mở từ điển: sense.', 'Vật, mũi tên, từ điển'),
      more('Cặp khái niệm *sense* và *reference* bắt nguồn từ bài viết năm 1892 của nhà lôgic học Đức Gottlob Frege, *Über Sinn und Bedeutung*. Ví dụ “sao Mai” và “sao Hôm” ở mục dưới cũng gắn liền với tên ông. Còn câu về vị vua hói đầu là biến thể của câu Bertrand Russell đưa ra năm 1905: *The present King of France is bald*.', { title: 'Hai khái niệm này từ đâu ra?', src: 'Frege (1892), *Über Sinn und Bedeutung*; Russell (1905), *On Denoting*' }),

      h('2.5.2', 'Variable, constant and co-reference', 'Sở chỉ không cố định, cố định và đồng sở chỉ', '28–29'),
      p('The arrow from words to things can behave in three ways.', 'Mũi tên từ lời tới vật có thể đi theo ba kiểu.'),
      ref([
        { en: 'Variable reference', vi: 'Sở chỉ không cố định: một lời, nhiều vật', l: [['the present prime minister', 'thủ tướng đương nhiệm (của Anh)']], r: [['Mr Churchill', 'nếu nói năm 1944'], ['Mrs Thatcher', 'nếu nói năm 1982']], note: 'Tương tự: *your left ear* ‘tai trái của bạn’ có bao nhiêu người có tai trái thì có bấy nhiêu vật sở chỉ tiềm năng.' },
        { en: 'Constant reference', vi: 'Sở chỉ cố định: một lời, một vật', l: [['Halley’s comet', 'sao chổi Halley']], r: [['the comet that returns about every 76 years', 'sao chổi cứ khoảng 76 năm lại xuất hiện']], note: 'Tương tự: *the sun* mặt trời, *the moon* mặt trăng, *the People’s Republic of China*, *Angola*, *the United Nations* Liên Hợp Quốc, *FIFA*, *UNESCO*.' },
        { en: 'Co-reference', vi: 'Đồng sở chỉ: nhiều lời, một vật', l: [['the morning star', 'sao Mai'], ['the evening star', 'sao Hôm']], r: [['Venus', 'sao Kim']], note: 'Tương tự: nói về nước Anh năm 1982 thì *the Prime Minister* và *the leader of the Conservative Party* ‘lãnh đạo Đảng Bảo thủ’ đều là bà Thatcher. Nếu John đang đứng một mình ở góc phòng thì *John* và *the person in the corner* là một người.' },
      ], { cap: 'Đếm số đầu mũi tên', pg: '28–29' }),
      p('The morning star and the evening star show why the distinction matters: the two phrases have the **same referent** but **different senses**. For centuries people used both without knowing that they were talking about one planet.',
        'Sao Mai và sao Hôm cho thấy vì sao phải phân biệt: hai cụm từ **cùng một vật sở chỉ** nhưng **khác nghĩa**. Người xưa từng dùng cả hai tên mà không biết mình đang nói về cùng một hành tinh.'),
      more('Sao chổi Halley được ghi nhận lần đầu năm 240 trước Công nguyên. Edmond Halley là người xác định rằng nó quay lại đều đặn. Lần tới nó sẽ trở lại vào năm 2061.', { title: 'Sao chổi Halley', src: 'chú thích 12 của sách, tr. 29' }),
      ex({
        id: 'e6', no: 6, pg: '29–30', key: 'trang 182', type: 'choice',
        en: 'What is identified by the word *mean* or *meaning* in the following examples: reference or sense?', vi: 'Trong các ví dụ sau, *mean* hoặc *meaning* nói về sở chỉ (*reference*) hay nghĩa (*sense*)?',
        opts: ['R: *reference*<small>sở chỉ</small>', 'S: *sense*<small>nghĩa</small>'],
        note: 'Cách thử: nếu trả lời bằng cách **chỉ vào một người, một vật** thì đó là *reference*. Nếu trả lời bằng cách **giải thích hoặc mở từ điển** thì đó là *sense*.',
        items: [
          { q: Q('When Albert talks about “his former friend”, he **means** me.', 'Khi Albert nhắc tới “người bạn cũ”, ý anh ta là tôi.'), a: 0, w: 'Cụm *his former friend* trỏ tới một người cụ thể: tôi. Đây là quan hệ giữa lời và người ngoài đời.' },
          { q: Q('Daddy, what does *logic* **mean**?', 'Bố ơi, “lô-gích” nghĩa là gì ạ?'), a: 1, w: 'Đứa bé hỏi nghĩa của một từ. Người bố phải dùng từ khác để giải thích, không thể chỉ tay vào một vật.' },
          { q: Q('*Purchase* has the same **meaning** as *buy*.', '*Purchase* cùng nghĩa với *buy*.'), a: 1, w: 'Câu này nói về quan hệ giữa hai từ trong tiếng Anh, tức là quan hệ nội tại của ngôn ngữ.' },
          { q: Q('Look up the **meaning** of *democracy* in your dictionary.', 'Hãy tra nghĩa của từ *democracy* trong từ điển.'), a: 1, w: 'Cái tìm được trong từ điển là **nghĩa** của từ, giải thích bằng những từ khác. Từ điển không đưa ra một nền dân chủ có thật nào để ta chỉ tay vào.' },
          { q: Q('If you look out of the window now, you’ll see who I **mean**.', 'Nhìn ra cửa sổ đi, bạn sẽ thấy tôi muốn nói tới ai.'), a: 0, w: 'Phải nhìn ra ngoài mới biết: đó là một người thật, một vật sở chỉ.' },
        ],
      }),
      ex({
        id: 'x1', title: 'Tự kiểm tra: ba kiểu mũi tên', own: 'câu hỏi thêm, ngoài sách', type: 'choice', cols: 2,
        en: 'Which kind of reference does the expression show?', vi: 'Biểu thức in đậm có kiểu sở chỉ nào?',
        opts: ['*Variable reference*<small>sở chỉ không cố định</small>', '*Constant reference*<small>sở chỉ cố định</small>', '*Co-reference*<small>đồng sở chỉ</small>'],
        items: [
          { q: Q('***my phone***', 'điện thoại của tôi'), a: 0, w: 'Ai nói thì là điện thoại của người ấy: tôi nói thì là máy của tôi, bạn nói thì là máy của bạn. Một lời, nhiều vật.' },
          { q: Q('***the Eiffel Tower***', 'tháp Eiffel'), a: 1, w: 'Tên riêng của một công trình duy nhất ở Paris. Ai nói, nói lúc nào thì cũng trỏ tới đúng tháp ấy. Một lời, một vật.' },
          { q: Q('***Hà Nội*** và ***the capital of Vietnam***', 'Hà Nội và thủ đô của Việt Nam'), a: 2, w: 'Hai cách nói khác nhau, nghĩa cũng khác nhau, nhưng cùng trỏ tới một thành phố. Nhiều lời, một vật.' },
          { q: Q('***tomorrow***', 'ngày mai'), a: 0, w: 'Hôm nay nói thì là ngày này, tuần sau nói lại là ngày khác. Loại từ này sẽ gặp lại ở phần trực chỉ (*deixis*).' },
        ],
      }),
      sum(
        ['**Referent**: the thing itself. **Reference**: the relationship between words and things. **Sense**: the relationship among words.', '**Vật sở chỉ** là chính sự vật. **Sở chỉ** là quan hệ giữa lời và vật. **Nghĩa** là quan hệ giữa các từ với nhau.'],
        ['A sentence can have sense without having reference.', 'Một câu có thể có nghĩa mà không có sở chỉ.'],
        ['One expression, many referents: variable. One and one: constant. Many expressions, one referent: co-reference.', 'Một lời nhiều vật: không cố định. Một lời một vật: cố định. Nhiều lời một vật: đồng sở chỉ.'],
      ),
    ],
  });

  /* =============== 2.6–2.7 =============== */
  page({
    id: 'u2-4', nav: '2.6–2.7 Nghĩa sở thị, nghĩa liên tưởng; nhiều nghĩa', short: '2.6–2.7', en: 'Denotation, connotation and multiple senses', vi: 'Nghĩa sở thị, nghĩa liên tưởng và nhiều nghĩa của một từ', pg: '30–35',
    blocks: [
      h('2.6', 'Denotation and connotation', 'Nghĩa sở thị và nghĩa liên tưởng', '30–33'),
      cards([
        { ic: 'book-open', en: 'Denotation', vi: 'Nghĩa sở thị', body: ['The **core, central or referential meaning** of a word, the one found in a dictionary. For a content word it can be described by a set of semantic features. Also called *denotative meaning*.', '**Nghĩa cốt lõi, trung tâm** của từ, tức nghĩa ghi trong từ điển. Với thực từ, có thể miêu tả nó bằng một tập hợp nét nghĩa. Còn gọi là *denotative meaning*.'] },
        { ic: 'heart', en: 'Connotation', vi: 'Nghĩa liên tưởng', body: ['The **additional meaning** a word has beyond its denotation. It shows people’s emotions and attitudes towards what the word refers to. Also called *connotative meaning*.', '**Phần nghĩa thêm vào** ngoài nghĩa sở thị. Nó cho thấy tình cảm và thái độ của người ta đối với điều được nói tới. Còn gọi là *connotative meaning*.'] },
      ], { min: 260 }),
      p('**Content words** (mainly nouns, verbs, adjectives and adverbs: *democracy*, *mother*, *stir-fry*, *happy*, *totally*) have meaning because they refer to objects, events and abstract concepts. **Function words** (*a/an*, *including*, *nevertheless*, *but*, *should*) also carry meaning, but in a different way: they signal grammatical relations (Finegan 1994: 161, 175).',
        '**Thực từ** (chủ yếu là danh từ, động từ, tính từ, trạng từ: *democracy* dân chủ, *mother* mẹ, *stir-fry* xào, *happy* vui, *totally* hoàn toàn) có nghĩa vì chúng nói về sự vật, sự kiện và khái niệm. **Từ chức năng** (*a/an*, *including*, *nevertheless*, *but*, *should*) cũng có nghĩa, nhưng theo cách khác: chúng báo hiệu quan hệ ngữ pháp (Finegan 1994: 161, 175).', '30'),
      tb({ cap: 'Cùng một nghĩa sở thị, hai cảm xúc', pg: '31', head: ['Từ', 'Nghĩa sở thị', 'Khi nghĩ tốt', 'Khi nghĩ xấu'], rows: [
        ['*child* đứa trẻ', F('+human', '−mature', '±male'), F('+affectionate', '+innocent') + '<br>tình cảm, ngây thơ', F('+noisy', '+irritating') + '<br>ồn ào, gây bực mình'],
        ['*woman* phụ nữ', F('+human', '+mature', '+female'), F('+devoted', '+patient') + '<br>tận tuỵ, kiên nhẫn', F('+wicked', '+talkative') + '<br>nham hiểm, lắm lời'],
      ] }),
      p('The denotation is easy to look up. The connotation depends on who is speaking and who is listening. The book lists four factors:', 'Nghĩa sở thị thì tra từ điển là ra. Nghĩa liên tưởng thì tuỳ người nói và người nghe. Sách nêu bốn yếu tố:', '31'),
      cards([
        { ic: 'globe', en: '1. Culture', vi: 'Nền văn hoá', body: ['the culture in which the word is used', 'từ ấy được dùng trong nền văn hoá nào'] },
        { ic: 'graduation-cap', en: '2. Background', vi: 'Gia đình và học vấn', body: ['the language user’s family and educational background', 'người dùng xuất thân thế nào, học hành ra sao'] },
        { ic: 'landmark', en: '3. Class', vi: 'Giai tầng', body: ['the language user’s social and political class', 'người dùng thuộc tầng lớp xã hội, chính trị nào'] },
        { ic: 'users', en: '4. Community', vi: 'Cộng đồng', body: ['the language user’s speech community and ethnic group', 'người dùng thuộc cộng đồng ngôn ngữ, sắc tộc nào'] },
      ], { min: 200 }),

      h('2.6.2', 'Telling the two apart', 'Phân biệt hai loại nghĩa', '31–32'),
      tb({ cap: 'Đối chiếu theo sách', pg: '32', head: ['', '*Denotation* nghĩa sở thị', '*Connotation* nghĩa liên tưởng'], cls: 'lay', rows: [
        ['Là gì?', 'điều một đơn vị từ vựng nói tới', 'cảm xúc hoặc thái độ đối với điều ấy'],
        ['Vị trí', 'cốt lõi, trung tâm', 'ngoại vi'],
        ['Tính chất', 'quy chiếu tới sự vật', 'thuộc về xã hội và tình cảm'],
        ['*bachelor*', '*unmarried man*<br>người đàn ông chưa vợ', 'quá tuổi mà vẫn độc thân; **tự mình** chọn sống độc thân; hưởng tự do, bạn bè, cuộc sống; sẵn sàng cho đám cưới sắp tới'],
        ['*spinster*', '*unmarried woman*<br>người phụ nữ chưa chồng', 'quá tuổi mà vẫn độc thân; **không phải tự mình** chọn sống độc thân; rơi vào cảnh không hay; biểu tượng của một thất bại nào đó trong đời'],
        ['*December*', '*the twelfth month of the year, next after November*<br>tháng thứ mười hai, liền sau tháng mười một', 'trời xấu (thường mưa hoặc tuyết), chiều tối sớm, bầu trời xám, đường trơn; mùa nghỉ lễ, Giáng sinh, kỳ nghỉ đông; cô đơn, xa người yêu'],
      ] }),
      p('*Bachelor* and *spinster* are the best pair to remember. In the dictionary they differ by one feature, [±male]. In people’s minds they are worlds apart: he *chose* to be single, she *was left*. The difference lies in attitudes, not in the words’ core meaning.',
        '*Bachelor* và *spinster* là cặp đáng nhớ nhất. Trong từ điển, chúng chỉ khác nhau một nét [±male]. Trong đầu người nghe, chúng khác nhau một trời một vực: anh ấy thì *chọn* độc thân, còn cô ấy thì *bị bỏ lại*. Sự khác nhau nằm ở thái độ xã hội, không nằm ở nghĩa cốt lõi.'),
      more('Nghĩa liên tưởng gắn với văn hoá. *December* gợi cho người Anh trời xám và Giáng sinh. Còn ~tháng chạp~ (tháng mười hai âm lịch) gợi cho người Việt không khí sắm Tết. Dịch một từ sang thứ tiếng khác, phần nghĩa sở thị thường sang được, phần liên tưởng thì hay rơi lại.', { title: 'Tháng mười hai và tháng chạp' }),
      h3('', 'Positive, neutral, negative', 'Khen, trung tính, chê', '32–33'),
      p('The word *fox* almost always has a negative connotation in English when it describes a person: someone cunning or deceitful. Many other words come in sets of three.',
        'Trong tiếng Anh, từ *fox* ‘con cáo’ dùng cho người thì hầu như lúc nào cũng có ý chê: kẻ xảo quyệt, lừa lọc. Nhiều từ khác đi thành bộ ba.'),
      tb({ cap: 'Bốn bộ ba', pg: '33', head: ['Khen (+)', 'Trung tính (∅)', 'Chê (−)'], cls: 'symt', noth: true, rows: [
        ['*mother/mom* mẹ', '*woman* phụ nữ', '*witch* mụ phù thuỷ'],
        ['*father/dad* bố', '*man* đàn ông', '*the old man* lão già'],
        ['*slender* mảnh mai', '*thin* gầy', '*skinny* gầy nhom'],
        ['*plump* đầy đặn', '*overweight* thừa cân', '*fat* béo'],
      ] }),
      p('This is why **synonyms** are not always interchangeable: they may share a basic meaning and still differ in emotional meaning. *Stingy* and *frugal* both mean ‘careful with money’, but calling someone *stingy* is an insult, whereas *frugal* is close to praise. People want to be *slender* but not *skinny*, and *aggressive* but not *pushy*.',
        'Vì vậy các từ **đồng nghĩa** không phải lúc nào cũng thay cho nhau được: nghĩa cơ bản giống nhau mà sắc thái tình cảm khác nhau. *Stingy* và *frugal* đều là ‘dè sẻn tiền bạc’, nhưng gọi ai là *stingy* ‘keo kiệt’ là xúc phạm, còn *frugal* ‘tiết kiệm’ gần như là khen. Ai cũng muốn *slender* chứ không muốn *skinny*, muốn *aggressive* chứ không muốn *pushy*.', '33'),
      tb({ cap: '*Aggressive* và *pushy*', pg: '33', head: ['Từ', 'Nghĩa', 'Ví dụ'], rows: [
        ['*aggressive*<br>(thường là khen)', '= *forceful*, *(self-)assertive*: mạnh mẽ, tự tin bày tỏ quan điểm, đòi hỏi của mình', '*A good salesman must be aggressive if he wants to succeed.*<br>Người bán hàng giỏi phải xông xáo nếu muốn thành công.'],
        ['*pushy*, *pushing*<br>(thân mật, chê)', 'lúc nào cũng cố gây chú ý và giành phần lợi cho mình', '*He made himself unpopular by being so pushy.*<br>Anh ta làm mọi người ghét vì cứ chen lấn, đòi hỏi.'],
      ] }),
      fix('Chú thích 17: *if he wants to **be succeeded*** nên đọc là *if he wants to **succeed***. *Be succeeded* nghĩa là ‘được người khác kế nhiệm’.', '33'),
      ex({
        id: 'e7', no: 7, pg: '33', key: 'trang 182', type: 'open',
        en: 'Identify all the possible connotations associated with the word *Christmas*.', vi: 'Hãy nêu mọi nghĩa liên tưởng có thể có của từ *Christmas*.',
        items: [
          { q: '*Christmas* gợi cho bạn những gì?', a: 'cây thông Noel, gia đình sum họp, quà tặng, thánh ca', w: 'Sách trích Asher và Simpson (1994: 2155): từ này có thể gợi lên *Christmas trees, family gatherings, presents and carols* ‘cây thông Noel, gia đình sum họp, quà tặng và thánh ca’. Các liên tưởng ấy có thể riêng cho một nền văn hoá, một nhóm người, hoặc chỉ riêng một cá nhân.<br>Vì vậy câu trả lời của bạn được phép khác. Ví dụ: người theo đạo nghĩ tới Chúa giáng sinh và thánh lễ; người ở TP. Hồ Chí Minh nghĩ tới đường phố giăng đèn và kẹt xe; người đi làm xa nghĩ tới nỗi nhớ nhà.<br>Sách in *Christ trees*, đúng ra là *Christmas trees*.' },
        ],
      }),

      h('2.7', 'Multiple senses of lexical items', 'Nhiều nghĩa của một đơn vị từ vựng', '34–35'),
      p('Most common words have more than one meaning. Two distinctions help us sort them: **primary** or **secondary**, and **literal** or **figurative**. The book uses one word for both: *wing*.',
        'Hầu hết các từ thông dụng đều có hơn một nghĩa. Có hai cách phân loại: **nguyên cấp** hay **thứ cấp**, và **đen** hay **bóng**. Sách dùng một từ duy nhất cho cả hai cách: *wing*.'),
      cards([
        { ic: 'star', en: 'Primary meaning', vi: 'Nghĩa nguyên cấp', body: ['The first meaning that the word suggests to most people when it is said **in isolation**. For *wing*: ‘either of the pair of feathered limbs that a bird uses to fly’.', 'Nghĩa đầu tiên mà phần đông mọi người nghĩ tới khi nghe từ ấy **đứng một mình**. Với *wing*: một trong hai cánh có lông vũ mà chim dùng để bay.'] },
        { ic: 'layers', en: 'Secondary meanings', vi: 'Nghĩa thứ cấp', body: ['All the other meanings. They are peripheral, not central, and they are **context-bound**: in *He usually plays on the wing*, the verb *plays* tells us that *wing* is the side of a football pitch.', 'Tất cả các nghĩa còn lại. Chúng ở ngoại vi, không ở trung tâm, và **phụ thuộc ngữ cảnh**: trong *He usually plays on the wing* ‘Anh ấy thường đá cánh’, động từ *plays* cho ta biết *wing* là hai bên sân bóng.'] },
        { ic: 'square', en: 'Literal meaning', vi: 'Nghĩa đen', body: ['“The basic or usual meaning of a word” (Crowther 1992: 527).', 'Nghĩa cơ bản hoặc thông thường của từ.'] },
        { ic: 'sparkles', en: 'Figurative meaning', vi: 'Nghĩa bóng', body: ['A meaning different from the usual one, which creates **vivid mental images** in readers or listeners.', 'Nghĩa khác với nghĩa thông thường, tạo ra **hình ảnh sống động** trong đầu người đọc, người nghe.'] },
      ], { min: 250 }),
      map('Các nghĩa của *wing* trong sách', { en: 'wing', vi: 'cánh', kids: [
        { k: 'b', en: 'Literal', vi: 'Nghĩa đen', kids: [
          { en: 'a bird’s wing', vi: 'cánh chim (nghĩa nguyên cấp)' },
          { en: 'the two wings of an airplane', vi: 'cánh máy bay, giữ máy bay trên không' },
          { en: 'the east/west wing of a house', vi: 'chái nhà, phần nhô ra khỏi khối nhà chính' },
          { en: 'the left wing of his car', vi: 'vè xe, phần thân xe che trên bánh' },
          { en: 'the radical wing of the Labour Party', vi: 'phái cấp tiến trong Công đảng' },
          { en: 'He usually plays on the wing.', vi: 'cánh trái, cánh phải của sân bóng' },
        ] },
        { k: 'i', en: 'Figurative', vi: 'Nghĩa bóng', kids: [
          { en: 'spread his wings', vi: 'mở rộng hoạt động và sở thích', x: 'extend his activities and interests' },
          { en: 'has clipped her wings', vi: 'ngăn cô ấy thực hiện hoài bão', x: 'has prevented her from achieving her ambition' },
          { en: 'took the new arrivals under her wing', vi: 'che chở, chăm lo cho người mới đến', x: 'looked after the new arrivals' },
          { en: 'is waiting in the wings', vi: 'sẵn sàng thay thế', x: 'is ready to replace him' },
        ] },
      ] }),
      tb({ cap: 'Bốn thành ngữ có *wing*, đặt trong câu', pg: '35', head: ['Câu', 'Nghĩa của cả câu'], cls: 'stk', noth: true, rows: [
        ['*We hope college life will help him to **spread his wings** a bit.*', 'Chúng tôi hy vọng đời sống đại học sẽ giúp nó mở mang hoạt động và sở thích.'],
        ['*Having a new baby to look after **has clipped her wings** a bit.*', 'Bận chăm con nhỏ nên cô ấy phần nào phải gác lại hoài bão.'],
        ['*She immediately **took** the new arrivals **under her wing**.*', 'Bà ấy lập tức nhận chăm lo cho những người mới đến.'],
        ['*He retires as chairman next year; his successor is **waiting in the wings**.*', 'Sang năm ông ấy thôi chức chủ tịch; người kế nhiệm đã sẵn sàng.'],
      ] }),
      p('*Wing* has several meanings that are **closely related but slightly different**. Such a word is called **polysemous**; [Section 2.13](#sem-u2-13) returns to this idea.',
        '*Wing* có nhiều nghĩa **liên quan chặt với nhau nhưng hơi khác nhau**. Từ như thế gọi là từ **đa nghĩa** (*polysemous*); [mục 2.13](#sem-u2-13) sẽ trở lại chuyện này.', '35'),
      more('Thành ngữ *wait in the wings* bắt nguồn từ nhà hát: *the wings* là hai bên cánh gà, nơi diễn viên đứng chờ đến lượt ra sân khấu. Vậy đây là nghĩa bóng xây trên một nghĩa đen khác của *wing*, không phải cánh chim.', { title: 'Cánh gà sân khấu' }),
      ex({
        id: 'x1', title: 'Tự kiểm tra: đen hay bóng?', own: 'câu hỏi thêm, ngoài sách', type: 'choice', cols: 2,
        en: 'Is the word in bold used literally or figuratively?', vi: 'Từ in đậm được dùng theo nghĩa đen hay nghĩa bóng?',
        opts: ['*Literal*<small>nghĩa đen</small>', '*Figurative*<small>nghĩa bóng</small>'],
        items: [
          { q: Q('She broke her **arm** in the match.', 'Cô ấy bị gãy tay trong trận đấu.'), a: 0, w: 'Cánh tay thật, một bộ phận cơ thể, có xương nên mới gãy được.' },
          { q: Q('You can’t escape the long **arm** of the law.', 'Bạn không thoát khỏi tầm tay của pháp luật đâu.'), a: 1, w: 'Pháp luật không có tay. Hình ảnh cánh tay dài diễn tả sức vươn tới khắp nơi.' },
          { q: Q('The soup is too **hot** to eat.', 'Xúp nóng quá, chưa ăn được.'), a: 0, w: 'Nói về nhiệt độ thật, đo được bằng nhiệt kế. Đó là nghĩa đầu tiên ta nghĩ tới khi nghe từ *hot*.' },
          { q: Q('He has a **hot** temper.', 'Anh ta nóng tính.'), a: 1, w: 'Tính khí không đo được bằng nhiệt kế. Tiếng Việt cũng dùng đúng hình ảnh ấy: ~nóng tính~.' },
        ],
      }),
      sum(
        ['Denotation is what the word means; connotation is what it makes us feel.', 'Nghĩa sở thị là điều từ ấy nói tới; nghĩa liên tưởng là cảm xúc nó gợi lên.'],
        ['The primary meaning comes to mind first, in isolation; secondary meanings need a context.', 'Nghĩa nguyên cấp hiện ra đầu tiên khi từ đứng một mình; nghĩa thứ cấp cần ngữ cảnh.'],
        ['Literal meaning is the usual one; figurative meaning paints a picture.', 'Nghĩa đen là nghĩa thông thường; nghĩa bóng vẽ ra một hình ảnh.'],
      ),
    ],
  });
})();
