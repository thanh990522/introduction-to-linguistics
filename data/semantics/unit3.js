/* Section 3: Sentence meaning. Mục 3.1–3.4 (tr. 91–108), bài tập 27–33 */
(function () {
  const { p, lead, h, h3, cards, tip, more, fix, tb, q, w, sum, ex, ul, prs, ref, sw, hy, dia, chain } = LX.B;
  const page = (o) => LX.page('sem', { unit: 'u3', crumb: 'Section 3. Nghĩa của câu', ...o });
  const Q = LX.qs, extra = 'câu hỏi thêm, ngoài sách';
  const yy = '<b class="yy">✓</b>', nn = '<b class="nn">✗</b>';
  /* đề bài gồm hai câu (a) và (b) */
  /* AB(câu, câu…): mỗi câu là 'tiếng Anh' hoặc ['tiếng Anh', 'tiếng Việt']; thêm { vi } ở cuối khi cả nhóm có chung một nghĩa */
  const AB = (...a) => {
    const one = a[a.length - 1].vi ? a.pop().vi : '';
    return `<div class="abq">${a.map((x, i) => { const [en, vi] = [].concat(x); return `<p><b>(${'abcd'[i]})</b><span class="en" lang="en">${en}</span>${vi ? `<span class="vi">${vi}</span>` : ''}</p>`; }).join('')}${one ? `<p class="ab1"><b>=</b><span class="vi">${one}</span></p>` : ''}</div>`;
  };

  /* =============== 3.1 =============== */
  page({
    id: 'u3-1', nav: '3.1 Mệnh đề, câu, phát ngôn', short: '3.1', en: 'Proposition, utterance and sentence', vi: 'Mệnh đề, phát ngôn và câu', pg: '91–96',
    blocks: [
      lead('One idea, many sentences, countless utterances.', 'Một ý, nhiều câu, vô số lần nói ra.'),
      p('Section 2 looked at words. Now we move up to the **sentence**.', 'Section 2 đã xét từng từ. Giờ ta lên một bậc: **câu**.'),
      q('Sentence meaning is what a sentence means, regardless of the context and situation in which it may be used.', 'Hurford & Heasley, 1984: 269', 'Nghĩa của câu là điều câu ấy biểu đạt, bất kể nó được dùng trong ngữ cảnh và tình huống nào.'),

      h('3.1.1', 'What is a proposition?', 'Mệnh đề là gì?', '91–93'),
      p('A **proposition** is the part of the meaning of a declarative sentence that **describes some state of affairs**: who did what, what is where, what is like what. The state of affairs usually involves persons or things that the sentence refers to. When you utter a declarative sentence, you normally **assert** a proposition.',
        '**Mệnh đề** (*proposition*) là phần nghĩa của câu trần thuật dùng để **mô tả một sự tình**: ai làm gì, cái gì ở đâu, cái gì ra sao. Sự tình ấy thường có người hoặc vật được nhắc tới trong câu. Khi nói ra một câu trần thuật, thường là ta đang **khẳng định** một mệnh đề.'),
      p('Two sentences can look different and still describe the same state of affairs.', 'Hai câu có thể trông khác nhau mà vẫn mô tả cùng một sự tình.'),
      prs([
        ['Harry **took out** the garbage.', 'Harry đem rác đi đổ.', '=', 'Harry **took** the garbage **out**.', 'Harry đem rác đi đổ.', '**Cùng** mệnh đề. Chỉ chỗ đứng của *out* thay đổi.', 1],
        ['**Isobel** loves Tony.', 'Isobel yêu Tony.', '≠', '**Tony** loves Isobel.', 'Tony yêu Isobel.', '**Khác** mệnh đề. Hai người đổi vai cho nhau: ai yêu, ai được yêu.', 2],
        ['John **gave** Mary a book.', 'John tặng Mary một cuốn sách.', '=', 'Mary **was given** a book by John.', 'Mary được John tặng một cuốn sách.', '**Cùng** mệnh đề. Câu chủ động và câu bị động kể về cùng một việc.', 3],
        ['George **danced** with Ethel.', 'George khiêu vũ với Ethel.', '≠', 'George **didn’t dance** with Ethel.', 'George không khiêu vũ với Ethel.', '**Khác** mệnh đề. Một bên có việc ấy, một bên không.', 4],
      ], { no: 1, cap: 'Cùng mệnh đề hay khác mệnh đề?', pg: '91–92' }),

      ex({
        id: 'e27', no: 27, pg: '92', key: 'trang 206', type: 'choice', opts: ['Yes<small>có</small>', 'No<small>không</small>'],
        en: 'Do the two following sentences have the same proposition?', vi: 'Hai câu sau có cùng một mệnh đề không?',
        items: [{
          q: AB('Mr Dindlay **killed** Janet.', 'Mr Dindlay **caused** Janet **to die**.').replace(/\*\*/g, '§').replace(/§([^§]+)§/g, '<b>$1</b>'), a: 1,
          w: 'Không. Theo sách, *killed somebody* hàm ý **cố ý**, còn *caused somebody to die* hàm ý **vô tình**. Nét nghĩa [±intention] ‘có chủ đích’ phân biệt hai mệnh đề này. Ghi chú thêm (ngoài sách): các nhà ngôn ngữ học còn nêu một khác biệt nữa. *Kill* là **một** sự việc; *cause … to die* là **hai** sự việc, gây ra rồi chết, có thể cách nhau một thời gian ([bài giảng của H. Harley về Fodor](https://dingo.sbs.arizona.edu/~hharley/courses/596D/Feb5HHHandout.htm)).',
          clash: [['killed', '+intentionally', 'cố ý'], ['caused … to die', '+accidentally', 'vô tình']],
        }],
      }),
      ex({
        id: 'e28', no: 28, pg: '92–93', key: 'trang 206', type: 'open',
        en: 'Explain why the two members of each of the following pairs of sentences do not share the same proposition.', vi: 'Giải thích vì sao hai câu trong mỗi cặp sau không có cùng một mệnh đề.',
        note: 'Nói cách khác, chúng **không** phải là hai cách diễn đạt cùng một nghĩa (*paraphrases*). Bản dịch nằm trong lời giải, vì dịch ra là lộ chỗ khác nhau.',
        items: [
          { q: AB('John is the parent of James.', 'James is the parent of John.'), a: 'They indicate different states of affairs.', w: 'Hai sự tình khác nhau. Câu (a) nói về John: anh là cha của James. Câu (b) nói về James: anh là cha của John. Hai người đổi vai, y như *Isobel* và *Tony*.' },
          { q: AB('The hunter bit the lion.', 'The lion bit the hunter.'), a: 'They indicate different states of affairs.', w: 'Người thợ săn cắn con sư tử, khác hẳn với con sư tử cắn người thợ săn. Câu (a) nói về người thợ săn, câu (b) nói về con sư tử.' },
          { q: AB('The fly was on the wall.', 'The wall was under the fly.'), a: 'The semantic feature [±touching] distinguishes them.', w: '*On* cho biết con ruồi **chạm** vào bức tường. *Under* chỉ cho biết bức tường nằm ngay phía dưới con ruồi, và **không chạm** nhau. Hãy so với *over* ở bài 33, câu 8.', clash: [['on', '+touching', 'có chạm'], ['under', '−touching', 'không chạm']] },
          { q: AB('Jack was injured by a stone.', 'Jack was injured with a stone.'), a: 'The semantic feature [±intention] distinguishes them.', w: '*By a stone*: một hòn đá rơi trúng, Jack bị thương do **tai nạn**. *With a stone*: có người **cố ý** dùng hòn đá làm phương tiện để hại Jack.', clash: [['by a stone', '−intention', 'tai nạn'], ['with a stone', '+intention', 'cố ý']] },
        ],
      }),

      h('3.1.2', 'Proposition and sentence', 'Mệnh đề khác câu ở đâu?', '93'),
      p('A sentence always belongs to some language. A proposition does **not** belong to any particular language. Sentences in different languages can correspond to the same proposition, if they are perfect translations of each other.',
        'Câu nào cũng thuộc về một thứ tiếng. Mệnh đề thì **không** thuộc về riêng thứ tiếng nào. Câu ở các ngôn ngữ khác nhau có thể ứng với cùng một mệnh đề, nếu chúng dịch sát nghĩa của nhau.'),
      ref([{
        en: 'Four languages, one proposition', vi: 'Bốn thứ tiếng, một mệnh đề',
        l: [['I’m cold.', 'tiếng Anh'], ['<span lang="fr">J’ai froid.</span>', 'tiếng Pháp, từng chữ: ‘tôi có lạnh’'], ['<span lang="de">Mir ist kalt.</span>', 'tiếng Đức, từng chữ: ‘với tôi thì lạnh’'], ['', '**Tôi lạnh.** (tiếng Việt)']],
        r: [['the same proposition', 'cùng một mệnh đề: người nói cảm thấy lạnh']],
        note: 'Bốn câu này ứng với cùng một mệnh đề trong chừng mực chúng là bản dịch hoàn hảo của nhau. Lời dịch từng chữ là của trang web, để bạn thấy bốn câu có cấu tạo rất khác nhau.',
      }], { pg: '93' }),
      fix('Sách in *I’am cold*. Viết đúng là *I’m cold* hoặc *I am cold*: dấu nháy đơn thay cho chữ *a* bị lược.', '93'),

      h('3.1.3', 'Utterance and sentence', 'Phát ngôn khác câu ở đâu?', '94–95'),
      cards([
        { ic: 'message-circle', en: 'Utterance', vi: 'Phát ngôn', body: ['The **use** of a piece of language by a particular speaker, on a particular occasion, for a particular purpose. It can be a sequence of sentences, a phrase, or even a single word.', 'Việc một người **dùng** một mẩu lời, vào một dịp cụ thể, cho một mục đích cụ thể. Mẩu lời ấy có thể là một chuỗi câu, một cụm từ, hay chỉ một từ.'], ex: 'Hurford & Heasley, 1984: 15' },
        { ic: 'ruler', en: 'Sentence', vi: 'Câu', body: ['Neither a physical event nor a physical object. It is **abstract**: the ideal string of words, put together by the rules of grammar, behind the various times it is spoken or written.', 'Không phải một sự kiện hay một vật có thể sờ thấy. Câu là thứ **trừu tượng**: chuỗi từ lý tưởng, ghép theo quy tắc ngữ pháp, đứng sau những lần nó được nói hay viết ra.'], ex: 'Hurford & Heasley, 1984: 16' },
      ], { min: 300 }),
      p('In real talk we rarely speak in full, well-formed sentences. Look at Jane and Steve over coffee. Every utterance is a single word, yet you understand it by means of the whole sentence **behind** it.',
        'Trò chuyện thật thì ít ai nói toàn câu trọn vẹn. Hãy xem Jane và Steve mời nhau cà phê. Phát ngôn nào cũng chỉ có một từ, vậy mà ta vẫn hiểu, nhờ câu đầy đủ đứng **đằng sau** nó.'),
      sw([
        ['', '', '**Jane:** ‘Coffee?’|‘Cà phê nhé?’', 'Would you like some **coffee**?|Cậu có muốn uống chút cà phê không?'],
        ['', '', '**Steve:** ‘Sure!’|‘Nhất trí!’', 'I’m **sure** to love it.|Chắc chắn là mình thích rồi.'],
        ['', '', '**Jane:** ‘White?’|‘Có sữa chứ?’', 'Would you like (black coffee or) **white** coffee?|Cậu uống (cà phê đen hay) cà phê sữa?'],
        ['', '', '**Steve:** ‘Black.’|‘Đen.’', 'I’d like **black** coffee, please.|Cho mình cà phê đen nhé.'],
      ], { cap: 'Bên trái là phát ngôn một từ, bên phải là câu trọn vẹn', pg: '94' }),
      ul(
        ['Levinson: a sentence is an abstract theoretical entity defined within a theory of grammar; an utterance is the **issuance** of a sentence.', 'Levinson: câu là một thực thể lý thuyết trừu tượng, được xác định bên trong một lý thuyết ngữ pháp; phát ngôn là việc **phát ra** một câu.'],
        ['Most non-sentences are best analysed as **abbreviated or incomplete** versions of whole sentences.', 'Phần lớn những lời không phải là câu trọn vẹn đều phân tích được như bản **rút gọn hay chưa đầy đủ** của một câu.'],
        ['Lyons: the word *utterance* has two senses. It is the **process** of uttering, nowadays called a [speech act](#sem-u4-8), or the **product** of that process, called an *inscription*.', 'Lyons: từ *utterance* có hai nghĩa. Nó là **quá trình** nói ra, ngày nay gọi là [hành động ngôn từ](#sem-u4-8), hoặc là **sản phẩm** của quá trình ấy, gọi là *inscription*. Từ sau ít người dùng, và hợp với chữ viết hơn là lời nói.'],
      ),

      h('3.1.4', 'All three together', 'Đặt cả ba cạnh nhau', '95–96'),
      p('Hurford and Heasley picture the three notions as a **family tree**. A single proposition can be expressed by several sentences, and each of these sentences can be uttered an indefinite number of times.',
        'Hurford và Heasley hình dung ba khái niệm này như một **cây phả hệ**. Một mệnh đề có thể diễn đạt bằng nhiều câu, và mỗi câu ấy lại có thể nói ra vô số lần.'),
      hy(['PROPOSITION|mệnh đề: Monday Club hạ bệ bà Thatcher',
        ['SENTENCE 1: The Monday Club deposed Mrs Thatcher.|câu chủ động', 'UTTERANCE: Ann, 8 a.m.|Ann nói lúc 8 giờ', 'UTTERANCE: Ben, 9 a.m.|Ben nhắc lại lúc 9 giờ'],
        ['SENTENCE 2: Mrs Thatcher was deposed by the Monday Club.|câu bị động', 'UTTERANCE: Carol, noon|Carol nói lúc trưa', 'UTTERANCE: Dan, 1 p.m.|Dan nói lúc 1 giờ'],
        ['SENTENCE 3: It was the Monday Club that deposed Mrs Thatcher.|câu chẻ', 'UTTERANCE: Eve, 5 p.m.|Eve nói lúc 5 giờ', 'UTTERANCE: Ann, 6 p.m.|Ann lại nói lúc 6 giờ'],
      ], { cap: 'Cây phả hệ: mệnh đề, câu, phát ngôn', pg: '95' }),
      more('Sách nêu hai câu đầu; câu thứ ba và tên những người nói là của trang web, để lấp đủ sơ đồ. *Monday Club* là một nhóm gây áp lực gần với Đảng Bảo thủ Anh. Câu này chỉ là ví dụ về ngữ pháp, không phải chuyện có thật: bà Thatcher rời ghế thủ tướng sau cuộc bầu lãnh đạo đảng năm 1990.', { title: 'Về ví dụ này', src: '<a href="https://en.wikipedia.org/wiki/Monday_Club">Wikipedia: Monday Club</a>, <a href="https://en.wikipedia.org/wiki/1990_Conservative_Party_leadership_election">1990 Conservative Party leadership election</a>' }),
      fix('Sách đánh số hai mục liền nhau cùng là 3.1.3. Mục thứ hai (*Distinction between a proposition, a sentence and an utterance*) phải là **3.1.4**.', '95'),
      ex({
        id: 'q31', title: 'Tự kiểm tra: đếm thử', own: extra, type: 'choice',
        en: 'How many utterances, sentences and propositions?', vi: 'Có mấy phát ngôn, mấy câu, mấy mệnh đề?',
        items: [
          { q: 'Ann nói: ‘Harry took out the garbage.’ Bob nói: ‘Harry took out the garbage.’ Carol nói: ‘Harry took the garbage out.’', o: ['3 phát ngôn, 3 câu, 3 mệnh đề', '3 phát ngôn, 2 câu, 1 mệnh đề', '2 phát ngôn, 2 câu, 1 mệnh đề'], a: 1, w: 'Ba lần nói là ba phát ngôn. Ann và Bob dùng cùng một câu, Carol dùng câu khác: hai câu. Cả ba kể cùng một việc: một mệnh đề.' },
          { q: 'Ann nói: ‘Isobel loves Tony.’ Bob nói: ‘Tony loves Isobel.’', o: ['2 phát ngôn, 1 câu, 1 mệnh đề', '2 phát ngôn, 2 câu, 1 mệnh đề', '2 phát ngôn, 2 câu, 2 mệnh đề'], a: 2, w: 'Hai câu gồm đúng những từ như nhau, nhưng kể hai chuyện khác nhau.' },
          { q: 'Ann nói: ‘I’m cold.’ Bob cũng nói: ‘I’m cold.’', o: ['2 phát ngôn, 1 câu, 1 mệnh đề', '2 phát ngôn, 1 câu, 2 mệnh đề', '1 phát ngôn, 1 câu, 1 mệnh đề'], a: 1, w: 'Câu này khó. Cùng một câu, nhưng *I* chỉ hai người khác nhau: ‘Ann lạnh’ và ‘Bob lạnh’ là hai sự tình. Những từ đổi vật quy chiếu theo người nói như *I* là đề tài của [mục 4.7](#sem-u4-13).' },
        ],
      }),
      ex({
        id: 'e29', no: 29, pg: '96', key: 'trang 207', type: 'choice', opts: ['+ − −<small>chỉ phát ngôn</small>', '+ + −<small>phát ngôn và câu</small>', '+ + +<small>cả ba</small>'],
        en: 'Fill in the chart with + or − as appropriate. The three signs stand for utterances, sentences and propositions, in that order.', vi: 'Điền dấu + hoặc − vào bảng. Ba dấu lần lượt ứng với phát ngôn, câu và mệnh đề.',
        note: 'Bảng của Hurford và Heasley (1984: 23). Mỗi hàng là một đặc tính. Hỏi xem đặc tính ấy có nghĩa khi nói về phát ngôn, về câu, về mệnh đề hay không: có thì ghi +, không thì ghi −.',
        items: [
          { q: Q('Can be loud or quiet', 'Có thể to hay nhỏ'), a: 0, w: 'To hay nhỏ là chuyện âm thanh. Chỉ phát ngôn mới là một sự kiện nghe được.' },
          { q: Q('Can be grammatical or not', 'Có thể đúng hay sai ngữ pháp'), a: 1, w: 'Ngữ pháp là chuyện ghép từ. Câu có từ, và phát ngôn là một câu được nói ra. Mệnh đề không gồm từ của thứ tiếng nào, nên không có chuyện đúng hay sai ngữ pháp.' },
          { q: Q('Can be true or false', 'Có thể đúng hay sai sự thật'), a: 2, w: 'Mệnh đề mô tả một sự tình, nên khớp hay không khớp với thực tế. Câu diễn đạt mệnh đề ấy và phát ngôn nói câu ấy ra, nên cũng được coi là đúng hay sai.' },
          { q: Q('In a particular regional accent', 'Mang giọng của một vùng cụ thể'), a: 0, w: 'Giọng vùng miền chỉ hiện ra khi có người cất tiếng. Câu và mệnh đề là những thứ trừu tượng, không ai nghe được, nên không có giọng.' },
          { q: Q('In a particular language', 'Bằng một ngôn ngữ cụ thể'), a: 1, w: 'Câu và phát ngôn luôn bằng một thứ tiếng nào đó. Mệnh đề thì không: xem lại *I’m cold* và ~Tôi lạnh~.' },
        ],
      }),
      fix('Lời dặn của bài 29 in *“a proposition being a particular regional accent”*; thiếu giới từ *in*: *being **in** a particular regional accent*. Bản in lại ở trang 207 đã đúng.', '96'),
      tb({ cap: 'Bảng đã điền đủ: càng xuống cột bên phải, càng trừu tượng', pg: '207', cls: 'symt', head: ['', 'Phát ngôn<br>*utterance*', 'Câu<br>*sentence*', 'Mệnh đề<br>*proposition*'], rows: [
        ['To hay nhỏ', yy, nn, nn], ['Giọng một vùng', yy, nn, nn], ['Đúng ngữ pháp hay không', yy, yy, nn], ['Bằng một thứ tiếng', yy, yy, nn], ['Đúng hay sai sự thật', yy, yy, yy],
      ] }),
      sum(
        ['Proposition: the state of affairs described. It belongs to no language.', 'Mệnh đề: sự tình được mô tả. Nó không thuộc về thứ tiếng nào.'],
        ['Sentence: an abstract string of words, built by the rules of a language.', 'Câu: chuỗi từ trừu tượng, ghép theo quy tắc của một ngôn ngữ.'],
        ['Utterance: someone, at some moment, for some purpose, says it.', 'Phát ngôn: có ai đó, vào lúc nào đó, vì mục đích nào đó, nói câu ấy ra.'],
      ),
    ],
  });

  /* =============== 3.2 =============== */
  page({
    id: 'u3-2', nav: '3.2 Ba loại câu theo chân trị', short: '3.2', en: 'Sentence types by truth value', vi: 'Phân loại câu theo giá trị chân lý', pg: '96–98',
    blocks: [
      lead('Do you need to look at the world, or is the dictionary enough?', 'Phải nhìn ra ngoài đời, hay chỉ cần mở từ điển là đủ?'),
      p('The **truth value** of a sentence is simply *true* or *false*. You can understand a sentence perfectly well without knowing its truth value. What you do know is its **truth conditions**: how the world would have to be for the sentence to be true.',
        '**Giá trị chân lý** (*truth value*) của một câu chỉ là *đúng* hay *sai*. Ta có thể hiểu trọn một câu mà không biết nó đúng hay sai. Cái ta biết là **điều kiện chân lý** (*truth conditions*): thế giới phải ra sao thì câu ấy mới đúng.'),
      q('Knowing the truth conditions is not the same as knowing the actual facts. Rather, the truth conditions, the meaning, permit you to examine the world and learn the actual facts.', 'Fromkin & Rodman, 1993: 146', 'Biết điều kiện chân lý không giống với biết sự thật. Đúng hơn, chính điều kiện chân lý, tức là nghĩa của câu, cho phép ta xem xét thế giới và tìm ra sự thật.'),
      cards([
        { ic: 'circle-check', en: '3.2.1 Analytic', vi: 'Câu phân tích: **luôn đúng**', body: ['Necessarily **true**, because of the senses of the words in it.', 'Tất yếu **đúng**, do nghĩa của các từ trong câu.'], ex: '*All elephants are animals.*<br>Voi nào cũng là động vật.<br>*Sam’s wife is married.*<br>Vợ của Sam đã có chồng.' },
        { ic: 'circle-x', en: '3.2.2 Contradictory', vi: 'Câu nghịch lý: **luôn sai**', body: ['Necessarily **false**, because of the senses of the words in it. In a way the opposite of an analytic sentence.', 'Tất yếu **sai**, do nghĩa của các từ trong câu. Có thể coi là đối lập với câu phân tích.'], ex: '*This animal is a vegetable.*<br>Con vật này là một loại rau.<br>*Sam is older than himself.*<br>Sam già hơn chính mình.' },
        { ic: 'circle-help', en: '3.2.3 Synthetic', vi: 'Câu tổng hợp: **đúng hoặc sai**', body: ['Not analytic. It may be either true or false, depending on **the way the world is**.', 'Không phải câu phân tích. Có thể đúng, có thể sai, tuỳ **thực tế ngoài đời**.'], ex: '*John is from Ireland.*<br>John là người Ireland.<br>*Sam’s wife is German.*<br>Vợ của Sam là người Đức.' },
      ], { min: 270 }),
      ul(
        ['*Sam’s wife is married*: the truth follows from the senses of *wife* and *married*. Nobody needs to meet Sam.', '*Sam’s wife is married*: câu này đúng nhờ nghĩa của *wife* và *married*. Chẳng cần gặp Sam.'],
        ['*Sam is older than himself*: Sam can be older or younger than somebody else, but not than himself.', '*Sam is older than himself*: Sam có thể già hơn hay trẻ hơn người khác, chứ không thể già hơn chính mình.'],
        ['*John is from Ireland*: nothing in the senses of *John*, *Ireland* or *from* makes the sentence necessarily true or false. You have to ask John.', '*John is from Ireland*: nghĩa của *John*, *Ireland* hay *from* chẳng có gì buộc câu này phải đúng hay phải sai. Phải đi hỏi John.'],
      ),
      tip('So sánh hai câu chỉ khác nhau chút xíu. *Sam is older than himself* là câu nghịch lý. *Sam **looks** older than he is* ‘Sam trông già hơn tuổi’ lại là câu tổng hợp, hoàn toàn bình thường. (Chú thích 39)', 'Coi chừng câu gần giống', 'tr. 97'),
      p('A note on names: Peccei and Hurford and Heasley also call a contradictory sentence **a contradiction**. Goddard uses *contradiction* for a slightly different notion: the case where a sentence must be false because of the meanings involved.',
        'Về tên gọi: Peccei cũng như Hurford và Heasley còn gọi câu nghịch lý là ***a contradiction***. Goddard dùng *contradiction* cho một khái niệm hơi khác: trường hợp một câu buộc phải sai vì những ý nghĩa có trong nó. (Chú thích 38)', '97'),
      w('flow', {
        title: 'Câu này thuộc loại nào?', sub: 'Chọn một câu bất kỳ rồi trả lời hai câu hỏi.',
        nodes: {
          a: { q: 'Chỉ cần **hiểu nghĩa các từ**, không cần kiểm tra ngoài đời, đã biết câu đúng hay sai chưa?', en: 'Is knowing the meaning of the words enough?', a: [['Chưa, phải kiểm tra', 'r:s', '*My watch is slow.*'], ['Rồi', 'b']] },
          b: { q: 'Vậy câu ấy luôn đúng hay luôn sai?', en: 'Then is it always true or always false?', a: [['Luôn đúng', 'r:a', '*Cats are not vegetables.*'], ['Luôn sai', 'r:c', '*That girl is her own mother’s mother.*']] },
        },
        ends: {
          s: ['S', '*Synthetic*', 'câu tổng hợp', 'đúng hay sai tuỳ thực tế'],
          a: ['A', '*Analytic*', 'câu phân tích', 'luôn đúng nhờ nghĩa của từ'],
          c: ['C', '*Contradictory*', 'câu nghịch lý', 'luôn sai vì nghĩa của từ'],
        },
      }),
      ex({
        id: 'e30', no: 30, pg: '98', key: 'trang 207', type: 'choice', cols: 2, opts: ['A: *analytic*<small>câu phân tích</small>', 'S: *synthetic*<small>câu tổng hợp</small>', 'C: *contradiction*<small>câu nghịch lý</small>'],
        en: 'Circle the following sentences A for analytic, S for synthetic or C for contradiction, as appropriate.', vi: 'Khoanh A nếu là câu phân tích, S nếu là câu tổng hợp, C nếu là câu nghịch lý.',
        items: [
          { q: Q('John’s nine-year-old brother is a boy.', 'Đứa em trai chín tuổi của John là một bé trai.'), a: 0, w: '*Brother* [+male], chín tuổi [+young]. Nam mà còn nhỏ thì chính là *boy*.' },
          { q: Q('John’s brother is nine years old.', 'Em trai của John chín tuổi.'), a: 1, w: 'Nghĩa của *brother* không nói gì về tuổi. Em trai John có thể chín tuổi, cũng có thể ba mươi. Phải hỏi mới biết.' },
          { q: Q('Cats are not vegetables.', 'Mèo không phải là rau.'), a: 0, w: '*Cat* [+animal], *vegetable* [+plant]. Hai nét loại trừ nhau, nên câu phủ định luôn đúng.' },
          { q: Q('No cats like to bathe.', 'Chẳng con mèo nào thích tắm.'), a: 1, w: 'Nghe rất đúng, nhưng đó là hiểu biết về **loài mèo**, không phải về **nghĩa của từ** *cat*. Chỉ cần một con mèo thích nước là câu sai.' },
          { q: Q('Cats never live more than 20 years.', 'Mèo không bao giờ sống quá 20 năm.'), a: 1, w: 'Tuổi thọ là chuyện quan sát ngoài đời. Có con mèo 21 tuổi thì ta bảo câu này sai, chứ không bảo con ấy không phải mèo.' },
          { q: Q('My watch is slow.', 'Đồng hồ của tôi chạy chậm.'), a: 1, w: 'Chạy chậm hay không, phải so với giờ đúng mới biết. Nghĩa của *watch* không cho biết chiếc đồng hồ nào chạy ra sao.' },
          { q: Q('My watch is a device for telling the time.', 'Đồng hồ của tôi là dụng cụ để xem giờ.'), a: 0, w: 'Đây gần như là định nghĩa của từ *watch* trong từ điển. Hiểu từ ấy là biết ngay câu đúng, khỏi cần nhìn chiếc đồng hồ nào.' },
          { q: Q('That girl is her own mother’s mother.', 'Cô bé đó là mẹ của chính mẹ mình.'), a: 2, w: 'Mẹ của mẹ là bà ngoại, mà không ai là bà ngoại của chính mình. Chỉ cần hiểu từ *mother* là biết câu này sai, khỏi cần biết cô bé là ai.' },
          { q: Q('That boy is his own father’s son.', 'Cậu bé đó là con trai của cha mình.'), a: 0, w: '*Boy* [+male], mà ai cũng là con của cha mình. Ghép hai điều ấy lại thì cậu bé nào cũng là con trai của cha mình, khỏi cần biết cậu là ai.' },
          { q: Q('Alice is Ken’s sister.', 'Alice là chị của Ken.'), a: 1, w: 'Tên riêng không cho biết quan hệ họ hàng. Phải tìm hiểu xem Alice và Ken có phải chị em không thì mới biết câu này đúng hay sai.' },
          { q: Q('Some typewriters are dusty.', 'Có những cái máy chữ bám bụi.'), a: 1, w: 'Nghĩa của *typewriter* không nói gì về bụi bặm. Có cái máy nào bám bụi hay không, phải nhìn mới biết.' },
          { q: Q('If it breaks, it breaks.', 'Vỡ thì vỡ.'), a: 0, w: 'Câu có dạng ‘nếu P thì P’, đúng bất kể P là gì. Ở đây chính **khuôn câu** làm cho câu luôn đúng.' },
          { q: Q('John killed Bill, who remained alive for many years after.', 'John giết chết Bill, và Bill còn sống nhiều năm sau đó.'), a: 2, w: '*Kill* có nghĩa là làm cho chết. Chết rồi thì không còn sống. Bạn đã gặp câu này ở [mục 2.15](#sem-u2-15).' },
          { q: Q('Bachelors cannot form lasting relationships.', 'Đàn ông độc thân không thể gắn bó lâu dài với ai.'), a: 1, w: 'Đây là một nhận định, có thể sai. *Bachelor* chỉ có nghĩa ‘nam, trưởng thành, chưa kết hôn’.' },
          { q: Q('Bachelors are lonely.', 'Đàn ông độc thân thì cô đơn.'), a: 1, w: 'Cô đơn không nằm trong nghĩa của *bachelor*. Đó là nét liên tưởng của một số người ([mục 2.6](#sem-u2-4)).' },
        ],
      }),
      sum(
        ['Analytic: true by meaning.', 'Câu phân tích: đúng nhờ nghĩa của từ.'],
        ['Contradictory: false by meaning.', 'Câu nghịch lý: sai vì nghĩa của từ.'],
        ['Synthetic: go and look.', 'Câu tổng hợp: phải đi mà xem.'],
      ),
    ],
  });

  /* =============== 3.3 =============== */
  const WAY = ['*Synonyms*<small>từ đồng nghĩa</small>', '*Relational antonyms*<small>từ trái nghĩa nghịch đảo</small>', '*Sentence structure*<small>cấu trúc câu</small>', '*Both*<small>cả từ lẫn cấu trúc</small>'];
  page({
    id: 'u3-3', nav: '3.3 Phỏng nghĩa', short: '3.3', en: 'Paraphrase', vi: 'Phỏng nghĩa: nói cách khác, nghĩa vẫn thế', pg: '99–103',
    blocks: [
      lead('Say it again, in other words.', 'Nói lại đi, bằng lời khác.'),
      h('3.3.1', 'Definition', 'Định nghĩa', '99'),
      p('**Paraphrase** {/ˈpærəfreɪz/} means expressing the **same meaning** in a different way. The book collects four definitions. They agree on “same meaning” and differ in what is being compared.',
        '**Phỏng nghĩa** (*paraphrase*, đọc là {/ˈpærəfreɪz/}) là diễn đạt **cùng một nghĩa** bằng cách khác. Sách dẫn bốn định nghĩa. Cả bốn đều nói “cùng nghĩa”, chỉ khác ở chỗ đem cái gì ra so.'),
      tb({ pg: '99', head: ['Tác giả', 'Cái gì với cái gì?', 'Nói thêm gì?'], rows: [
        ['Goddard (1998: 18)', 'Một **từ** với một **tổ hợp từ** cùng nghĩa', '*loud* gần như là *can be heard from far away* ‘từ xa cũng nghe được’. Muốn giải thích từ này, ta buộc phải dùng từ khác, nên mọi việc giảng nghĩa đều dựa vào phỏng nghĩa.'],
        ['Peccei (1999: 3)', 'Một **câu** với một **câu** khác', 'Hỏi câu này nghĩa là gì, người ta thường đáp bằng một câu khác có nghĩa gần như y hệt.'],
        ['Hurford & Heasley (1984: 104)', 'Hai **câu** diễn đạt cùng một **mệnh đề**', 'Định nghĩa chặt nhất, dựa trên [mục 3.1](#sem-u3-1).'],
        ['Fromkin & Rodman (1993: 132)', 'Hai **câu** cùng nghĩa', 'Cho phép khác nhau chút ít về **chỗ nhấn mạnh**.'],
      ] }),
      prs([
        ['The girl **kissed** the boy.', 'Cô bé hôn cậu bé.', '=', 'The boy **was kissed** by the girl.', 'Cậu bé được cô bé hôn.', 'Câu trước nhấn vào **việc cô bé làm**, câu sau nhấn vào **chuyện xảy ra với cậu bé**. Nhưng ai hôn, ai được hôn thì vẫn thế, nên hai câu phỏng nghĩa cho nhau.'],
      ], { cap: 'Khác chỗ nhấn, cùng nghĩa', pg: '99–100' }),

      h('3.3.2', 'Three ways to paraphrase a sentence', 'Ba cách phỏng nghĩa một câu', '100'),
      p('To paraphrase, we use what we know about the meanings of individual words **and** about the grammar of English. So there are two things you can change: the **words** and the **structure**. Flip the two switches.',
        'Muốn phỏng nghĩa, ta dùng cả hiểu biết về nghĩa của từng từ **lẫn** hiểu biết về ngữ pháp tiếng Anh. Vậy có hai thứ đổi được: **từ ngữ** và **cấu trúc**. Hãy gạt thử hai công tắc.'),
      w('look', {
        title: 'Máy nói cách khác', sub: 'Câu gốc: *Cats drink cream.* ‘Mèo uống kem sữa.’', lab: ['Từ ngữ', 'Cấu trúc câu'], val: ['giữ nguyên', 'thay đổi'], start: '++',
        cases: {
          '++': { en: 'Cats drink cream.', vi: 'Mèo uống kem sữa.', note: 'Chưa đổi gì. Hãy gạt một công tắc.' },
          '−+': { en: 'Domestic felines consume the liquid fat of milk.', vi: 'Loài mèo nhà tiêu thụ chất béo lỏng của sữa.', note: '**Cách 1: đổi từ.** *cats* → *domestic felines*, *drink* → *consume*, *cream* → *the liquid fat of milk*. Trật tự câu vẫn thế.' },
          '+−': { en: 'Cream is drunk by cats.', vi: 'Kem sữa được mèo uống.', note: '**Cách 2: đổi cấu trúc.** Từ ngữ giữ nguyên, câu chủ động chuyển thành bị động.' },
          '−−': { en: 'The liquid fat of milk is drunk by domestic felines.', vi: 'Chất béo lỏng của sữa được loài mèo nhà uống.', note: '**Cách 3: đổi cả hai.** Vừa thay từ, vừa chuyển sang bị động.' },
        },
      }),
      p('Way 1 has two versions. You can replace a word by a **synonym**, as above, or by its **relational antonym**, also called its *converse*. With a converse the two people simply swap places.',
        'Cách 1 có hai kiểu. Thay từ bằng **từ đồng nghĩa** như trên, hoặc bằng **từ trái nghĩa nghịch đảo** của nó (*relational antonym*, còn gọi là *converse*). Với kiểu thứ hai, hai người chỉ việc đổi chỗ cho nhau.'),
      prs([
        ['I **lent** that book **to** Jim.', 'Tôi cho Jim mượn cuốn sách đó.', '⇔', 'Jim **borrowed** that book **from** me.', 'Jim mượn tôi cuốn sách đó.', '*Lend* ‘cho mượn’ và *borrow* ‘mượn’ là hai đầu của cùng một việc. Nhớ đổi luôn giới từ: *to* → *from*. Xem lại [mục 2.11](#sem-u2-11).'],
      ], { cap: 'Dùng từ trái nghĩa nghịch đảo', pg: '100' }),
      ex({
        id: 'e31', no: 31, pg: '100–103', key: 'trang 207', type: 'choice', opts: WAY,
        en: 'The following pairs are paraphrases of each other. Identify the way employed to paraphrase them.', vi: 'Các cặp câu sau phỏng nghĩa cho nhau. Hãy chỉ ra cách phỏng nghĩa đã dùng.',
        note: 'So từng chữ của hai câu. **Từ ngữ** có đổi không? **Trật tự và kiểu câu** có đổi không? Dòng có dấu = là nghĩa chung của cả cặp.',
        items: [
          { q: AB('The house was <b>concealed</b> by the tree.', 'The house was <b>hidden</b> by the tree.', { vi: 'Ngôi nhà bị cái cây che khuất.' }), a: 0, w: 'Chỉ thay một từ: *concealed* và *hidden* đồng nghĩa, cùng là ‘bị che khuất’. Khuôn câu bị động giữ y nguyên.' },
          { q: AB(['The needle is <b>too short</b>.', 'Cây kim quá ngắn.'], ['The needle is <b>not long enough</b>.', 'Cây kim không đủ dài.']), a: 0, w: 'Quá ngắn tức là không đủ dài: *short* được thay bằng phủ định của từ trái nghĩa *long*. Sách xếp vào cách dùng từ ngữ đồng nghĩa.' },
          { q: AB(['<b>Some</b> countries have <b>no</b> coastline.', 'Một số nước không có bờ biển.'], ['<b>Not all</b> countries have <b>a</b> coastline.', 'Không phải nước nào cũng có bờ biển.']), a: 0, w: 'Đổi cặp từ chỉ lượng: *some … no* ‘một số … không’ thành *not all … a* ‘không phải tất cả … đều có’. Trật tự câu giữ nguyên, và ‘một số không có’ chính là ‘không phải tất cả đều có’.' },
          { q: AB(['Watching television is <b>not a waste of time</b>.', 'Xem ti vi không phải là phí thời gian.'], ['Watching television is <b>a good way to spend one’s time</b>.', 'Xem ti vi là một cách hay để dùng thời gian.']), a: 0, w: '*Not a waste of time* được thay bằng *a good way to spend one’s time*. Nói cho thật chặt thì câu (b) mạnh hơn câu (a): không phí chưa chắc đã là tốt. Đây là lối [nói giảm](#sem-u2-7).' },
          { q: AB('My <b>friend loathes string beans</b>.', 'My <b>pal hates pole beans</b>.', { vi: 'Bạn tôi ghét cay ghét đắng món đậu que.' }), a: 0, w: 'Ba cặp từ đồng nghĩa: *friend* – *pal*, *loathe* – *hate*, *string beans* – *pole beans*. Ghi chú thêm: *pole beans* đúng ra là loại đậu que **leo giàn**, đối lập với *bush beans* mọc thành bụi, nên hẹp nghĩa hơn *string beans* ([Almanac](https://www.almanac.com/plant/beans)).' },
          { q: AB('I’ll <b>look for</b> that book <b>right now</b>.', 'I’ll <b>seek for</b> that book <b>at once</b>/<b>immediately</b>.', { vi: 'Tôi sẽ đi tìm cuốn sách đó ngay.' }), a: 0, w: 'Đổi hai chỗ, chỗ nào cũng là từ đồng nghĩa: *look for* – *seek*, *right now* – *at once*/*immediately*. Ghi chú thêm: *seek* thường đi thẳng với tân ngữ, không cần *for*, và trang trọng hơn *look for*: *I’ll seek that book*.' },
          { q: AB('Steve <b>hugged</b> Jane.', 'Steve <b>gave</b> Jane <b>a hug</b>.', { vi: 'Steve ôm Jane.' }), a: 0, w: 'Động từ *hug* ‘ôm’ được thay bằng cụm *give … a hug* cùng nghĩa. Vẫn là Steve ôm, vẫn là Jane được ôm.' },
          { q: AB(['John is the <b>parent</b> of James.', 'John là cha của James.'], ['James is the <b>child</b> of John.', 'James là con của John.']), a: 1, w: '*Parent* và *child* nhìn cùng một quan hệ từ hai phía. Đổi từ này thành từ kia thì hai cái tên cũng phải đổi chỗ cho nhau.' },
          { q: AB(['My father <b>owns</b> this car.', 'Cha tôi sở hữu chiếc xe này.'], ['This car <b>belongs to</b> my father.', 'Chiếc xe này thuộc về cha tôi.']), a: 1, w: '*Own* ‘sở hữu’ và *belong to* ‘thuộc về’ ngược chiều nhau: người có vật, vật thuộc về người.' },
          { q: AB(['John <b>sold</b> the book <b>to</b> David.', 'John bán cuốn sách cho David.'], ['David <b>bought</b> the book <b>from</b> John.', 'David mua cuốn sách của John.']), a: 1, w: 'Đổi *sell* thành *buy* thì phải đổi luôn *to* thành *from*: người bán và người mua đổi chỗ cho nhau.' },
          { q: AB(['Steve <b>hugged</b> Jane.', 'Steve ôm Jane.'], ['Jane <b>was hugged</b> by Steve.', 'Jane được Steve ôm.']), a: 2, w: 'Chủ động chuyển thành bị động: *Jane* từ tân ngữ lên làm chủ ngữ, *Steve* lùi về sau *by*. Động từ vẫn là *hug*, nên chỉ có cấu trúc đổi.' },
          { q: AB('We <b>had hardly begun</b> our work when it rained.', '<b>Hardly had we begun</b> our work when it rained.', { vi: 'Chúng tôi vừa mới bắt đầu làm thì trời mưa.' }), a: 2, w: '*Hardly* được đưa lên đầu câu, kéo theo **đảo ngữ**: *had* đứng trước *we*.' },
          { q: AB('<b>Sitting</b> in one place for so long is very uncomfortable.', '<b>It</b> is very uncomfortable <b>to sit</b> in one place for so long.', { vi: 'Ngồi một chỗ lâu như thế rất khó chịu.' }), a: 2, w: 'Chủ ngữ dài được dời ra cuối, *it* đứng thế chỗ. Xem [Cú pháp học, mục 17](#syntax-u2-12).' },
          { q: AB(['I saw Ted at the party.', 'Tôi gặp Ted ở bữa tiệc.'], ['<b>It was Ted that</b> I saw at the party.', 'Người tôi gặp ở bữa tiệc là Ted.']), a: 2, w: 'Câu (b) là **câu chẻ** (*cleft sentence*): khuôn *It was … that …* tách *Ted* ra để nhấn mạnh. Những từ còn lại giữ nguyên.' },
          { q: AB('The nearest service station is 50 miles <b>away</b>.', '<b>It</b> is 50 miles <b>to</b> the nearest service station.', { vi: 'Trạm xăng gần nhất cách đây 50 dặm.' }), a: 2, w: 'Câu (b) dùng *it* chỉ khoảng cách làm chủ ngữ, còn *the nearest service station* lùi về sau *to*. Từ ngữ hầu như giữ nguyên, chỉ khuôn câu đổi.' },
          { q: AB('<b>Jenny and Kevin</b> are twins.', '<b>Kevin and Jenny</b> are twins.', { vi: 'Jenny và Kevin là anh em sinh đôi.' }), a: 2, w: 'Chỉ đổi thứ tự hai tên nối bằng *and*. Không từ nào bị thay, nên đây là thay đổi về cấu trúc.' },
          { q: AB('They had a wonderful holiday <b>even though the weather was bad</b>.', '<b>Despite/In spite of the bad weather</b>, they had a wonderful holiday.', 'They had a wonderful holiday, <b>despite the bad weather</b>.', 'They had a wonderful holiday <b>in spite of the bad weather</b>.', { vi: 'Họ có một kỳ nghỉ tuyệt vời dù thời tiết xấu.' }), a: 2, w: 'Mệnh đề *even though the weather was bad* rút lại thành cụm giới từ *despite the bad weather*. Các câu (b), (c), (d) còn khác nhau ở chỗ đặt cụm này đầu câu hay cuối câu.' },
          { q: AB(['<b>Bachelors prefer red-haired girls</b>.', 'Đàn ông độc thân thích các cô gái tóc đỏ hơn.'], ['<b>Girls with red hair are preferred by unmarried men</b>.', 'Các cô gái có mái tóc đỏ được đàn ông chưa vợ thích hơn.']), a: 3, w: '**Từ**: *bachelors* → *unmarried men*, *red-haired girls* → *girls with red hair*. **Cấu trúc**: chủ động → bị động.' },
          { q: AB(['Sam <b>sliced</b> the salami <b>with a knife</b>.', 'Sam thái xúc xích Ý bằng dao.'], ['Sam <b>used a knife to slice</b> the salami.', 'Sam dùng dao để thái xúc xích Ý.']), a: 3, w: '*With* được thay bằng động từ *use*, và *slice* chuyển thành động từ nguyên mẫu có *to* chỉ mục đích.' },
          { q: AB(['<b>Considering your condition</b>, we won’t press charges.', 'Xét tình trạng của anh, chúng tôi sẽ không kiện.'], ['<b>Under the circumstances</b>, we won’t press charges.', 'Trong hoàn cảnh này, chúng tôi sẽ không kiện.']), a: 3, w: 'Cụm phân từ được thay bằng cụm giới từ có từ ngữ khác hẳn. Câu (b) nói chung chung hơn: ‘trong hoàn cảnh này’.' },
          { q: AB(['The laser <b>has a wide variety of applications</b>.', 'Tia laser có rất nhiều ứng dụng khác nhau.'], ['As we have seen, <b>the uses of the laser are numerous</b>.', 'Như ta đã thấy, công dụng của tia laser rất nhiều.']), a: 3, w: '*a wide variety of applications* → *uses … numerous*, và tân ngữ của câu (a) thành chủ ngữ của câu (b).' },
          { q: AB(['In order to make a good impression at a job interview, <b>you should prepare well</b> for the interview.', 'Muốn gây ấn tượng tốt khi phỏng vấn xin việc, bạn nên chuẩn bị kỹ cho buổi phỏng vấn.'], ['As you can see, <b>it is necessary to be well prepared</b> for the job interview.', 'Như bạn thấy, cần chuẩn bị kỹ cho buổi phỏng vấn xin việc.']), a: 3, w: '*you should prepare well* → *it is necessary to be well prepared*. Câu (b) bỏ bớt ý ‘gây ấn tượng tốt’.' },
          { q: AB(['Synonyms, words that have the same basic meaning, <b>do not always have the same emotional meaning</b>.', 'Từ đồng nghĩa là những từ có cùng nghĩa cơ bản, nhưng không phải lúc nào cũng cùng sắc thái tình cảm.'], ['Many so-called synonyms <b>are not really synonyms at all</b>.', 'Nhiều từ gọi là đồng nghĩa thật ra chẳng đồng nghĩa chút nào.']), a: 3, w: 'Câu (a) giải thích từ đồng nghĩa là gì rồi mới nhận xét; câu (b) bỏ phần giải thích và nhận xét gắt hơn: nhiều từ gọi là đồng nghĩa thật ra không đồng nghĩa.' },
          { q: AB(['The composition proficiency requirements as now stated <b>should not apply</b>.', 'Không nên áp dụng yêu cầu về trình độ viết như đang quy định.'], ['I would propose that the standard used to judge international student papers <b>be relaxed or done away with</b>.', 'Tôi đề nghị nới lỏng hoặc bỏ hẳn chuẩn dùng để chấm bài viết của sinh viên quốc tế.']), a: 3, w: 'Câu (a) chỉ nói là không nên áp dụng. Câu (b) đổi cả từ ngữ lẫn khuôn câu (*I would propose that …*) và nói rõ hơn: nới lỏng hoặc bỏ chuẩn chấm bài của sinh viên quốc tế.' },
          { q: AB(['Although Grants Pass, Oregon, is a fairly small town, <b>it offers much to amuse summer visitors</b>.', 'Grants Pass, bang Oregon, tuy là một thị trấn khá nhỏ nhưng có nhiều trò vui cho khách du lịch mùa hè.'], ['If you want to give your family <b>a nice, wholesome vacation</b>, try visiting Grants Pass, Oregon.', 'Nếu muốn cả nhà có một kỳ nghỉ vui và lành mạnh, hãy thử ghé Grants Pass, bang Oregon.']), a: 3, w: 'Câu (a) là lời nhận xét, câu (b) là lời mời. Hai câu gần như chỉ còn chung tên thị trấn; điều chung là ý: Grants Pass đáng ghé chơi.' },
        ],
      }),
      fix('Câu 21(b) sách in *the **use** of the laser **is** numerous*. *Numerous* ‘nhiều’ cần danh từ số nhiều: *the **uses** of the laser **are** numerous*.', '103'),
      more('Các cặp 20–25 là *paraphrase* theo nghĩa rộng của môn Viết: nói lại **ý chính** bằng lời khác. Chúng không diễn đạt đúng cùng một mệnh đề. Chẳng hạn ở cặp 25, chỉ câu (a) cho biết Grants Pass là một thị trấn nhỏ. Nếu theo định nghĩa chặt của Hurford và Heasley (cùng mệnh đề) thì chúng chưa phải là phỏng nghĩa của nhau. Các cặp 8–19 thì đạt cả định nghĩa chặt.', { title: 'Phỏng nghĩa chặt và phỏng nghĩa rộng' }),
      sum(
        ['Paraphrases express the same meaning in different words or structures.', 'Hai câu phỏng nghĩa cho nhau khi cùng nghĩa mà khác từ ngữ hoặc khác cấu trúc.'],
        ['Change words (synonyms or converses), change structure, or change both.', 'Đổi từ (đồng nghĩa hoặc nghịch đảo), đổi cấu trúc, hoặc đổi cả hai.'],
        ['A change of emphasis does not break a paraphrase.', 'Đổi chỗ nhấn mạnh không làm mất quan hệ phỏng nghĩa.'],
      ),
    ],
  });

  /* =============== 3.4 =============== */
  page({
    id: 'u3-4', nav: '3.4 Kéo theo', short: '3.4', en: 'Entailment', vi: 'Quan hệ kéo theo', pg: '104–108',
    blocks: [
      lead('If this is true, that must be true as well.', 'Câu này mà đúng thì câu kia ắt phải đúng.'),
      h('3.4.1', 'Definition', 'Định nghĩa', '104–105'),
      p('**Entailment** {/ɪnˈteɪlmənt/} is a relationship between two sentences in which the truth of one **guarantees** the truth of the other, because of the meanings of the words involved. *John was killed* entails *John died*: the second could not be true any time before the first was.',
        '**Kéo theo** (*entailment*, đọc là {/ɪnˈteɪlmənt/}) là quan hệ giữa hai câu: câu này đúng thì **chắc chắn** câu kia cũng đúng, do nghĩa của các từ trong câu. *John was killed* ‘John bị giết’ kéo theo *John died* ‘John chết’: không thể có lúc nào câu sau đã đúng mà câu trước còn chưa đúng.'),
      ul(
        ['An entailment **logically follows** from what is asserted (Yule).', 'Điều được kéo theo là điều **suy ra một cách lôgic** từ lời khẳng định (Yule).'],
        ['We draw it **solely** from our knowledge of the semantic relationships in a language, and so we communicate much more than we actually say (Peccei).', 'Ta suy ra nó **chỉ nhờ** hiểu các quan hệ ngữ nghĩa trong ngôn ngữ; nhờ vậy ta truyền đạt được nhiều hơn những gì thật sự nói ra (Peccei).'],
        ['Strictly speaking, entailment holds between the **propositions** behind the sentences. For brevity we say “between sentences”.', 'Nói cho đúng thì quan hệ kéo theo là giữa các **mệnh đề** nằm dưới câu. Ta nói “giữa các câu” cho gọn. (Chú thích 40)'],
      ),
      w('dom', {
        title: 'Giả sử đúng, giả sử sai', sub: 'Bấm vào một nút. Cho một câu là đúng hoặc sai rồi xem câu kia bị ràng buộc ra sao. Bảng này do trang web soạn từ định nghĩa của sách.',
        sets: [
          { n: '*a bear* ⇒ *an animal*', a: ['Alfred saw a bear.', 'Alfred thấy một con gấu.'], b: ['Alfred saw an animal.', 'Alfred thấy một con vật.'], say: ['Thấy gấu thì chắc chắn là thấy một con vật. Đây chính là quan hệ kéo theo.', 'Không thấy gấu, nhưng có thể anh ta thấy sói. Câu (b) có thể đúng, có thể sai.', 'Thấy một con vật thì chưa chắc là gấu. Kéo theo một chiều **không đi ngược lại được**.', 'Không thấy con vật nào hết thì chắc chắn không thấy gấu.'] },
          { n: '*killed* ⇒ *died*', a: ['John was killed.', 'John bị giết.'], b: ['John died.', 'John chết.'], say: ['Bị giết thì ắt là chết.', 'Không bị giết, nhưng John vẫn có thể đã chết vì bệnh.', 'Chết thì chưa chắc là do bị giết.', 'John chưa chết thì không thể là đã bị giết.'] },
          { n: '*borrowed* ⇔ *lent*', two: 1, a: ['Paul borrowed a car from Sue.', 'Paul mượn xe của Sue.'], b: ['Sue lent a car to Paul.', 'Sue cho Paul mượn xe.'], say: ['Paul có mượn thì Sue có cho mượn.', 'Paul không mượn thì Sue cũng không cho mượn.', 'Sue có cho mượn thì Paul có mượn. Lần này đi ngược lại **vẫn được**: kéo theo hai chiều.', 'Sue không cho mượn thì Paul cũng không mượn.'] },
        ],
      }),
      dia([['Shirley', '‘It’s so sad. George **regrets** getting Mary pregnant.’', '‘Buồn quá. George ân hận vì đã làm Mary có thai.’'], ['Jean', '‘But he **didn’t get her pregnant**. We know that now.’', '‘Nhưng anh ấy có làm cô ấy có thai đâu. Giờ ai cũng biết rồi mà.’', 1]],
        { cap: 'Kéo theo mạnh hơn tiền giả định', pg: '104', saidL: 'Shirley ngầm coi là đúng (tiền giả định)', said: ['George got Mary pregnant.', 'George đã làm Mary có thai.'], meantL: 'Lời của Jean kéo theo', meant: ['George didn’t get Mary pregnant.', 'George không làm Mary có thai.'], note: 'Hai điều này trái ngược nhau, và điều được kéo theo thắng. Theo Yule, *entailment* là hệ quả tất yếu của điều được nói ra, nên mạnh hơn *presupposition*, vốn chỉ là một giả định có từ trước. Tiền giả định là đề tài của [mục 4.1](#sem-u4-1).' }),

      h('3.4.2', 'Two characteristics', 'Hai đặc điểm', '105'),
      h3('', 'Entailment applies cumulatively', 'Quan hệ kéo theo cộng dồn'),
      p('If X entails Y, and Y entails Z, then X entails Z.', 'Nếu X kéo theo Y, và Y kéo theo Z, thì X kéo theo Z.'),
      chain([
        ['X', 'Some **boys ran** down the street.', 'Mấy cậu con trai chạy dọc phố.'],
        ['Y', 'Some **kids ran** down the street.', 'Mấy đứa trẻ chạy dọc phố.'],
        ['Z', 'Some **kids went** down the street.', 'Mấy đứa trẻ đi dọc phố.'],
      ], { cap: 'Mỗi bước thay một từ bằng thượng danh của nó', pg: '105', end: 'Vậy **X kéo theo Z**. *Boys* là hạ danh của *kids*; *ran* là hạ danh của *went*.' }),
      h3('', 'Hyponymy involves entailment', 'Quan hệ bao nghĩa dẫn tới quan hệ kéo theo'),
      prs([
        ['This is a **tulip**.', 'Đây là hoa tulip.', '⇒', 'This is a **flower**.', 'Đây là hoa.'],
        ['This is **scarlet**.', 'Cái này màu đỏ tươi.', '⇒', 'This is **red**.', 'Cái này màu đỏ.'],
      ], { cap: 'Từ hạ danh lên thượng danh', pg: '105' }),
      p('The relation between *tulip* and *flower*, or *scarlet* and *red*, shows the **hierarchical classification** that you met in [hyponymy](#sem-u2-9). Going up the chart is always safe; going down is not.',
        'Quan hệ giữa *tulip* và *flower*, *scarlet* và *red* cho thấy lối **phân loại theo thứ bậc** mà bạn đã gặp ở [quan hệ bao nghĩa](#sem-u2-9). Đi ngược lên sơ đồ thì luôn an toàn; đi xuống thì không.'),

      h('3.4.3', 'Two types of entailment', 'Hai loại kéo theo', '105–106'),
      cards([
        { ic: 'arrow-right', en: '⇒ One-way entailment', vi: 'Kéo theo một chiều', body: ['**Asymmetric.** It comes from **hyponymic** relations between words. From (a) you can reach (b), but not the other way round.', '**Không đối xứng.** Nó bắt nguồn từ quan hệ **bao nghĩa** giữa các từ. Từ (a) suy ra (b), nhưng không suy ngược lại được.'] },
        { ic: 'arrow-left-right', en: '⇔ Two-way entailment', vi: 'Kéo theo hai chiều', body: ['**Mutual**, or symmetric. The truth of either sentence guarantees the truth of the other. Peccei calls it *mutual entailment*.', '**Qua lại**, tức là đối xứng. Câu nào đúng cũng bảo đảm câu kia đúng. Peccei gọi là *mutual entailment*. (Chú thích 42)'] },
      ], { min: 300 }),
      prs([
        ['Alfred saw **a bear**.', 'Alfred thấy một con gấu.', '⇒', 'Alfred saw **an animal**.', 'Alfred thấy một con vật.', 'Thấy một con vật thì có thể là gấu, **nhưng không nhất thiết**. Có thể là một con sói to xấu tính (*a big bad wolf*).'],
        ['Max **ate** the pizza.', 'Max ăn cái pizza.', '⇒', 'Max **did something to** the pizza.', 'Max làm gì đó với cái pizza.', 'Nghĩa ‘làm gì đó với’ nằm sẵn trong *eat*. Nhưng làm gì đó với cái pizza thì chưa chắc là ăn: có thể Max nướng nó, hoặc mua nó.'],
        ['Paul **borrowed** a car **from** Sue.', 'Paul mượn xe của Sue.', '⇔', 'Sue **lent** a car **to** Paul.', 'Sue cho Paul mượn xe.', 'Cặp từ trái nghĩa nghịch đảo.'],
        ['The police **chased** the burglar.', 'Cảnh sát đuổi theo tên trộm.', '⇔', 'The burglar **was chased** by the police.', 'Tên trộm bị cảnh sát đuổi theo.', 'Chủ động và bị động.'],
      ], { pg: '105–106' }),
      tb({ cap: 'Nhìn quan hệ từ vựng, đoán chiều kéo theo', pg: '106', head: ['Trong hai câu có…', 'Chiều kéo theo', 'Ví dụ'], rows: [
        ['quan hệ **bao nghĩa** (*hyponymy*)', '⇒ một chiều', '*bear* ⇒ *animal*, *tulip* ⇒ *flower*'],
        ['quan hệ **phỏng nghĩa** (*paraphrase*)', '⇔ hai chiều', '*The police chased the burglar* ⇔ *The burglar was chased by the police*'],
        ['từ **trái nghĩa nghịch đảo** (*relational antonyms*)', '⇔ hai chiều', '*sell* – *buy*, *lend* – *borrow*, *own* – *belong to*'],
      ] }),
      ex({
        id: 'e32', no: 32, pg: '107', key: 'trang 207', type: 'choice', cols: 2, opts: ['⇒<small>một chiều</small>', '⇔<small>hai chiều</small>'],
        en: 'Use ⇒ to show one-way entailment and ⇔ to show two-way entailment in each of the following pairs of sentences.', vi: 'Dùng ⇒ cho kéo theo một chiều và ⇔ cho kéo theo hai chiều.',
        note: 'Cách thử: từ (a) suy ra (b) được rồi, giờ đi ngược lại xem. Nếu (b) đúng, (a) **có bắt buộc** đúng không?',
        items: [
          { q: AB(['John is a <b>bachelor</b>.', 'John là đàn ông độc thân.'], ['John is a <b>man</b>.', 'John là đàn ông.']), a: 0, w: 'Độc thân (nam) thì là đàn ông. Đàn ông thì chưa chắc độc thân.' },
          { q: AB(['I’m wearing black <b>boots</b>.', 'Tôi đang đi bốt đen.'], ['I’m wearing black <b>footwear</b>.', 'Tôi đang đi giày dép màu đen.']), a: 0, w: 'Bốt là một loại giày dép. Nhưng giày dép màu đen thì có thể là dép, là giày thấp cổ.' },
          { q: AB(['Mary owns <b>three</b> houses.', 'Mary có ba căn nhà.'], ['Mary owns <b>a</b> house.', 'Mary có một căn nhà.']), a: 0, w: 'Có ba căn nhà thì đương nhiên có một căn. Ngược lại, có một căn thì chưa chắc có tới ba.' },
          { q: AB(['Alvin is Mary’s <b>husband</b>.', 'Alvin là chồng của Mary.'], ['Mary is <b>married</b>.', 'Mary đã có chồng.']), a: 0, w: 'Alvin là chồng của Mary thì Mary đã có chồng. Ngược lại, Mary có chồng, nhưng chồng cô chưa chắc là Alvin.' },
          { q: AB(['The wolf <b>killed</b> the bear.', 'Con sói giết con gấu.'], ['The bear <b>is dead</b>.', 'Con gấu đã chết.']), a: 0, w: 'Bị giết thì chết. Ngược lại, con gấu chết có thể vì bệnh hoặc do kẻ khác giết, không nhất thiết do con sói.' },
          { q: AB(['My father <b>owns</b> this car.', 'Cha tôi sở hữu chiếc xe này.'], ['This car <b>belongs to</b> my father.', 'Chiếc xe này thuộc về cha tôi.']), a: 1, w: '*Own* và *belong to* là cặp nghịch đảo: cùng một quan hệ, một câu kể từ phía người, một câu kể từ phía vật.' },
          { q: AB(['I gave Erin the summons.', 'Tôi đưa Erin tờ trát toà.'], ['I gave the summons to Erin.', 'Tôi đưa tờ trát toà cho Erin.']), a: 1, w: 'Chỉ đổi thứ tự hai tân ngữ. Ai đưa, đưa cái gì, đưa cho ai đều không đổi, nên hai câu cùng một mệnh đề: câu này đúng thì câu kia cũng đúng.' },
          { q: AB(['John is the <b>parent</b> of James.', 'John là cha của James.'], ['James is the <b>child</b> of John.', 'James là con của John.']), a: 1, w: '*Parent* và *child* là cặp nghịch đảo: có cha thì có con, và ngược lại.' },
          { q: AB(['<b>Jenny and Kevin</b> are twins.', 'Jenny và Kevin là anh em sinh đôi.'], ['<b>Kevin and Jenny</b> are twins.', 'Kevin và Jenny là anh em sinh đôi.']), a: 1, w: 'Sinh đôi là quan hệ qua lại: Jenny sinh đôi với Kevin thì Kevin cũng sinh đôi với Jenny. Đổi thứ tự hai cái tên không làm nghĩa đổi.' },
          { q: AB(['The bear <b>killed</b> the wolf.', 'Con gấu giết con sói.'], ['The wolf <b>was killed</b> by the bear.', 'Con sói bị con gấu giết.']), a: 1, w: 'Chủ động và bị động của cùng một câu: vẫn con gấu giết, vẫn con sói chết. Câu nào đúng thì câu kia cũng đúng.' },
          { q: AB(['<b>Eliza</b> plays <b>the flute</b>.', 'Eliza thổi sáo.'], ['<b>Someone</b>/<b>Eliza</b> plays <b>a musical instrument</b>.', 'Có người chơi nhạc cụ. / Eliza chơi nhạc cụ.']), a: 0, w: 'Sáo là một nhạc cụ, Eliza là một người. Chơi một nhạc cụ thì có thể là đàn, là trống.' },
          { q: AB(['<b>Alan</b> planted <b>roses</b>.', 'Alan trồng hoa hồng.'], ['<b>Someone</b>/<b>Alan</b> planted <b>flowers</b>.', 'Có người trồng hoa. / Alan trồng hoa.']), a: 0, w: '*Rose* là hạ danh của *flower*: trồng hồng thì là trồng hoa. Ngược lại, trồng hoa thì có thể là trồng cúc, trồng lan.' },
          { q: AB(['<b>All</b> dogs have fleas.', 'Con chó nào cũng có bọ chét.'], ['<b>My</b> dog has fleas. / <b>Some</b> dogs have fleas.', 'Con chó của tôi có bọ chét. / Một số con chó có bọ chét.']), a: 0, w: 'Con chó nào cũng có bọ chét thì chó của tôi cũng có. Ngược lại, chó của tôi có thì chưa nói được gì về mọi con chó.' },
          { q: AB(['My uncle <b>teaches at the community college</b>.', 'Bác tôi dạy ở trường cao đẳng cộng đồng.'], ['My uncle is <b>a teacher</b>.', 'Bác tôi là giáo viên.']), a: 0, w: 'Dạy ở trường thì là giáo viên. Là giáo viên thì có thể dạy ở chỗ khác.' },
          { q: AB(['My pet cobra <b>likes the taste of</b> chocolate.', 'Con rắn hổ mang cưng của tôi thích vị sô-cô-la.'], ['My pet cobra <b>finds</b> chocolate <b>tasty</b>.', 'Con rắn hổ mang cưng của tôi thấy sô-cô-la ngon.']), a: [0, 1], w: 'Đáp án của sách là ⇒. Nhưng ⇔ cũng rất có lý, nên trang này chấp nhận cả hai. Thích vị sô-cô-la tức là thấy sô-cô-la ngon, và ngược lại cũng vậy. Khó hình dung ra tình huống mà chỉ một trong hai câu đúng.' },
          { q: AB(['The Joneses <b>sold</b> their house <b>to</b> the Cruses.', 'Nhà Jones bán căn nhà của họ cho nhà Cruse.'], ['The Cruses <b>bought</b> the house <b>from</b> the Joneses.', 'Nhà Cruse mua căn nhà ấy của nhà Jones.']), a: 1, w: '*Sell* và *buy* là cặp nghịch đảo: một vụ mua bán, câu (a) kể từ phía người bán, câu (b) kể từ phía người mua. Có bên này thì có bên kia.' },
          { q: AB(['<b>Some</b> countries have <b>no</b> coastline.', 'Một số nước không có bờ biển.'], ['<b>Not all</b> countries have <b>a</b> coastline.', 'Không phải nước nào cũng có bờ biển.']), a: 1, w: '‘Một số không có’ chính là ‘không phải tất cả đều có’: hai cách nói cho cùng một sự thật (bài 31, câu 3).' },
          { q: AB(['I saw Ted at the party.', 'Tôi gặp Ted ở bữa tiệc.'], ['It was Ted that I saw at the party.', 'Người tôi gặp ở bữa tiệc là Ted.']), a: 1, w: 'Câu thường và câu chẻ kể cùng một việc: tôi gặp Ted ở bữa tiệc. Câu (b) chỉ nhấn thêm vào *Ted*, mà đổi chỗ nhấn thì không làm câu đang đúng thành sai.' },
          { q: AB(['It is 50 miles to the nearest service station.', 'Từ đây đến trạm xăng gần nhất là 50 dặm.'], ['The nearest service station is 50 miles away.', 'Trạm xăng gần nhất cách đây 50 dặm.']), a: 1, w: 'Cùng một khoảng cách 50 dặm, nói bằng hai khuôn câu. Câu này đúng thì câu kia không thể sai.' },
          { q: AB(['<b>Bachelors prefer</b> red-haired girls.', 'Đàn ông độc thân thích các cô gái tóc đỏ hơn.'], ['Girls with red hair <b>are preferred by unmarried men</b>.', 'Các cô gái có mái tóc đỏ được đàn ông chưa vợ thích hơn.']), a: 1, w: 'Hai câu này phỏng nghĩa cho nhau (bài 31, câu 18), nên kéo theo hai chiều.' },
        ],
      }),
      fix('Câu 16 sách in *The **Jones** sold their house …*. Tên một gia đình phải ở số nhiều: *the **Joneses***.', '107'),
      ex({
        id: 'e33', no: 33, pg: '108', key: 'trang 207', type: 'choice', opts: ['*Paraphrase*<small>phỏng nghĩa</small>', '*Contradiction*<small>mâu thuẫn</small>', '*Entailment* ⇒<small>kéo theo một chiều</small>'],
        en: 'What sense relation holds between the two sentences in each of the following pairs?', vi: 'Hai câu trong mỗi cặp sau có quan hệ gì về nghĩa?',
        note: 'Hỏi lần lượt. (a) và (b) cùng đúng được không? Không: **mâu thuẫn**. Suy được cả hai chiều: **phỏng nghĩa**. Chỉ suy được từ (a) sang (b): **kéo theo một chiều**.',
        items: [
          { q: AB(['<b>Tom</b> is married to <b>Mary</b>.', 'Tom đã kết hôn với Mary.'], ['<b>Mary</b> is married to <b>Tom</b>.', 'Mary đã kết hôn với Tom.']), a: 0, w: 'Kết hôn là quan hệ qua lại: Tom là chồng của Mary thì Mary là vợ của Tom. Hai câu cùng diễn đạt một mệnh đề nên suy được cả hai chiều.' },
          { q: AB(['<b>John</b> is the father of <b>Neil</b>.', 'John là cha của Neil.'], ['<b>Neil</b> is the father of <b>John</b>.', 'Neil là cha của John.']), a: 1, w: 'John đã là cha của Neil thì Neil không thể là cha của John. Quan hệ cha con chỉ đi một chiều, nên hai câu không thể cùng đúng.' },
          { q: AB(['Dick is <b>a bachelor</b>.', 'Dick là đàn ông độc thân.'], ['Dick is <b>a man</b>.', 'Dick là đàn ông.']), a: 2, w: '*Bachelor* là hạ danh của *man*: độc thân (nam) thì chắc chắn là đàn ông, còn là đàn ông thì có thể đã có vợ.' },
          { q: AB(['<b>Gina</b> plays <b>tennis</b>.', 'Gina chơi quần vợt.'], ['<b>Someone</b>/<b>Gina</b> plays <b>sports</b>.', 'Có người chơi thể thao. / Gina chơi thể thao.']), a: 2, w: 'Quần vợt là một môn thể thao, Gina là một người. Chơi thể thao thì chưa chắc là chơi quần vợt.' },
          { q: AB(['Kevin <b>boiled</b> an egg.', 'Kevin luộc một quả trứng.'], ['Kevin <b>cooked</b> an egg.', 'Kevin nấu chín một quả trứng.']), a: 2, w: 'Luộc là một cách nấu. Nấu thì có thể là chiên. Xem lại [mục 2.9](#sem-u2-9).' },
          { q: AB(['Jim is fatter than Ed and Ed is fatter than Bob.', 'Jim béo hơn Ed và Ed béo hơn Bob.'], ['Jim is fatter than Bob.', 'Jim béo hơn Bob.']), a: 2, w: 'Hơn thì cộng dồn được: Jim hơn Ed, Ed hơn Bob, vậy Jim hơn Bob. Chỉ biết Jim béo hơn Bob thì chưa biết gì về Ed.' },
          { q: AB(['<b>Some</b> of the students came to my party.', 'Một số sinh viên đã tới dự tiệc của tôi.'], ['<b>Not all</b> of the students came to my party.', 'Không phải sinh viên nào cũng tới dự tiệc của tôi.']), a: 0, w: 'Đáp án của sách là phỏng nghĩa. Ghi chú thêm: nói cho thật chặt thì câu (a) **không** kéo theo câu (b). Ta vẫn có thể nói: *Some of the students came; in fact, all of them did* ‘Có mấy em tới; thật ra là tới hết’. Ý ‘không phải tất cả’ ở đây là một [hàm ngôn](#sem-u4-5), không phải điều được kéo theo ([Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/archives/spr2019/entries/implicature)).' },
          { q: AB(['The fly was <b>over</b> the wall.', 'Con ruồi ở phía trên bức tường.'], ['The wall was <b>under</b> the fly.', 'Bức tường ở phía dưới con ruồi.']), a: 0, w: '*Over* và *under* là cặp nghịch đảo, và cả hai đều không chạm. So với *on* ở bài 28, câu 3.' },
          { q: AB(['Jane is <b>a spinster</b>.', 'Jane là phụ nữ chưa chồng.'], ['Jane is <b>married</b>.', 'Jane đã kết hôn.']), a: 1, w: '*Spinster* là phụ nữ chưa chồng. Đã chưa chồng thì không thể cùng lúc là người đã kết hôn.' },
          { q: AB(['The beetle is <b>alive</b>.', 'Con bọ cánh cứng còn sống.'], ['The beetle is <b>dead</b>.', 'Con bọ cánh cứng đã chết.']), a: 1, w: '*Alive* và *dead* là cặp trái nghĩa lưỡng phân: đúng cái này thì sai cái kia.' },
        ],
      }),
      sum(
        ['(a) entails (b): whenever (a) is true, (b) must be true.', '(a) kéo theo (b): hễ (a) đúng thì (b) phải đúng.'],
        ['⇒ one-way comes from hyponymy; ⇔ two-way from paraphrase and converses.', '⇒ một chiều do quan hệ bao nghĩa; ⇔ hai chiều do phỏng nghĩa và từ nghịch đảo.'],
        ['Entailments add up: X ⇒ Y and Y ⇒ Z give X ⇒ Z.', 'Kéo theo cộng dồn được: X ⇒ Y và Y ⇒ Z cho ta X ⇒ Z.'],
      ),
    ],
  });
})();
