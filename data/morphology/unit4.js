/* Unit 4. Từ (sách trang 89–94): định nghĩa, đặc điểm, phân loại theo cấu tạo */
(function () {
  const { p, lead, h, h3, q, ul, tl, tb, cards, eq, tip, more, fix, sum, icx, w, ex, voc, map, html, nm } = LX.B;
  const page = (o) => LX.page('morph', { unit: 'u4', ...o });
  const { sw, say } = LX;
  const cut1 = (a, b) => ['', '', [a, 'b'], [b, 'b']]; // chỉ hiện nhát cắt đầu tiên

  /* =============== 1. Định nghĩa =============== */
  page({
    id: 'u4-1', nav: '1. Từ là gì?', short: 'Unit 4, mục 1', en: 'What is a word?', vi: 'Từ là gì?', pg: '89',
    blocks: [
      lead('Everyone knows what a word is, until someone asks for a definition.', 'Ai cũng biết từ là gì, cho tới khi có người hỏi định nghĩa.'),
      h('1.1', 'Two definitions to start from', 'Hai định nghĩa để bắt đầu', 89),
      q('‘The word may be described as the basic unit of language. Uniting meaning and form, it is composed of one or more morphemes, each consisting of one or more spoken sounds or their written representatives.’', 'Arnold (1986: 27)', 'Có thể xem từ là đơn vị cơ bản của ngôn ngữ. Từ thống nhất nghĩa với hình thức, gồm một hay nhiều hình vị, mỗi hình vị gồm một hay nhiều âm được nói ra, hoặc chữ viết đại diện cho các âm ấy.'),
      q('‘the smallest linguistic unit which can occur on its own in speech or writing.’', 'Richards, Platt & Weber (1987: 311)', 'Đơn vị ngôn ngữ nhỏ nhất có thể xuất hiện một mình trong lời nói hoặc chữ viết.'),
      cards([
        { ic: 'puzzle', en: 'Arnold looks inside', vi: 'Arnold nhìn vào bên trong', body: ['Meaning + form. Sounds build morphemes, morphemes build the word.', 'Nghĩa + hình thức. Âm tạo nên hình vị, hình vị tạo nên từ.'] },
        { ic: 'move-horizontal', en: 'Richards et al. look at behaviour', vi: 'Richards và cộng sự nhìn vào cách dùng', body: ['Can the unit stand on its own? If it is the smallest one that can, it is a word.', 'Đơn vị ấy có đứng một mình được không? Nếu là đơn vị nhỏ nhất làm được thế thì đó là từ.'] },
      ], { min: 300 }),

      h('1.2', 'Why the second test is hard to apply', 'Vì sao phép thử thứ hai khó áp dụng', 89),
      ul(
        ['Does a function word like *the* ever ‘occur on its own’?', 'Một hư từ như *the* có bao giờ ‘xuất hiện một mình’ không?'],
        ['Is a contraction like *can’t* (= *cannot*) one word or two?', 'Dạng rút gọn như *can’t* (= *cannot*) là một từ hay hai từ?'],
      ),
      p('Even so, native speakers of a language tend to agree on what its words are. They use these signals:', 'Dù vậy, người bản ngữ thường thống nhất với nhau về việc cái gì là một từ. Họ dựa vào các tín hiệu sau:'),
      tb({ cls: 'lay', head: ['', 'Ranh giới từ được nhận ra nhờ', 'Ví dụ'], rows: [
        [nm('In writing', 'trong chữ viết'), '**khoảng trắng** giữa các từ', '*The·child·was·sleeping*'],
        [nm('In speech', 'trong lời nói'), 'có thể có một **chỗ ngắt rất nhẹ**', '*The child / was sleeping*'],
      ] }),
      more('Tiếng Việt cho thấy vì sao không thể tin hẳn vào khoảng trắng. Chữ viết tiếng Việt tách theo **âm tiết**, không tách theo từ: ~đất nước~, ~xe đạp~, ~câu lạc bộ~ là những từ, nhưng được viết thành hai, ba khối rời. Muốn biết đâu là từ trong tiếng Việt, ta phải dùng các phép thử ở mục 2.', { title: 'Khoảng trắng trong tiếng Việt' }),

      h('1.3', 'One simple word, four faces', 'Một từ đơn giản, bốn bộ mặt', 89),
      q('‘The definition of a word is one of the most difficult in linguistics because the simplest word has many aspects.’', 'Arnold (1986: 28)', 'Định nghĩa từ là một trong những định nghĩa khó nhất của ngôn ngữ học, vì ngay cả từ đơn giản nhất cũng có nhiều mặt.'),
      p('Take *sleep*. The same word can be described in four ways.', 'Hãy lấy từ *sleep*. Cùng một từ có thể được miêu tả theo bốn cách.'),
      cards([
        { ic: 'audio-lines', en: '① Sound form', vi: 'Hình thức âm thanh', body: ['A certain arrangement of phonemes.', 'Một cách sắp xếp âm vị nhất định.'], ex: `{/sliːp/} ${say('sleep')}` },
        { ic: 'puzzle', en: '② Morphological structure', vi: 'Cấu trúc hình thái', body: ['A certain arrangement of morphemes. Here there is just one free morpheme (a free base).', 'Một cách sắp xếp hình vị nhất định. Ở đây chỉ có một hình vị tự do (căn tố tự do).'], tiles: 'sleep:b' },
        { ic: 'layers', en: '③ Word forms', vi: 'Các dạng từ', body: ['In actual speech the plain form has four inflected forms.', 'Khi dùng thật, dạng nguyên có bốn dạng biến tố.'], ex: '*sleeps · sleeping · slept* (quá khứ đơn) · *slept* (quá khứ phân từ)' },
        { ic: 'shuffle', en: '④ Functions and meanings', vi: 'Chức năng cú pháp và nghĩa', body: ['One form can do several jobs in a sentence. See *sleeping* below.', 'Một dạng có thể giữ nhiều vai trong câu. Xem *sleeping* ở bảng dưới.'] },
      ], { min: 250 }),
      tb({ cap: 'Một dạng *sleeping*, ba chức năng', pg: 89, cls: 'lay', head: ['Chức năng', 'Câu', 'Phân tích'], rows: [
        ['*verbal* · động từ tính', '*The child was **sleeping** soundly.*<br>Đứa bé đang ngủ say.', 'Là một phần của động từ có ngôi *was sleeping*.'],
        ['*adverbial* · trạng ngữ', '*He stood **sleeping**.*<br>Anh ta đứng ngủ.', 'Trạng ngữ chỉ cách thức, bổ nghĩa cho *stood*.'],
        ['*adjectival* · định ngữ', '*a **sleeping** child*<br>một đứa bé đang ngủ', 'Đứng trước danh từ, bổ nghĩa cho *child*.'],
      ] }),
      tip('Muốn miêu tả trọn vẹn một từ, hãy đi đủ bốn chặng: **Âm – Ghép – Dạng – Dùng**. Từ kêu thế nào, ghép từ mấy hình vị, có những dạng nào, dùng làm gì trong câu.', 'Bốn chặng để tả một từ'),
      ex({ id: 'q1', title: 'Kiểm tra nhanh', own: 'câu hỏi thêm, ngoài sách', type: 'choice', cols: 2, en: 'Choose the correct answer.', vi: 'Chọn câu trả lời đúng.',
        items: [
          { q: 'Định nghĩa nào coi khả năng **đứng một mình** là tiêu chí của từ?', o: ['Arnold (1986: 27)', 'Richards, Platt & Weber (1987: 311)'], a: 1, w: 'Arnold nói về cấu tạo: từ gồm hình vị, hình vị gồm âm. Richards và cộng sự nói về khả năng xuất hiện độc lập.' },
          { q: 'Từ *the* gây khó cho định nghĩa nào?', o: ['‘đơn vị nhỏ nhất xuất hiện một mình được’', '‘gồm một hay nhiều hình vị’'], a: 0, w: '*The* gồm đúng một hình vị nên hợp với định nghĩa thứ hai, nhưng hầu như không bao giờ được nói một mình.' },
          { q: '*She came **running**.* Dạng *running* giữ chức năng gì?', o: ['động từ tính', 'trạng ngữ', 'định ngữ'], a: 1, w: 'Giống *He stood sleeping*: *running* cho biết cô ấy đến **bằng cách nào**.' },
          { q: '*a **running** tap* ‘vòi nước đang chảy’. Dạng *running* giữ chức năng gì?', o: ['động từ tính', 'trạng ngữ', 'định ngữ'], a: 2, w: 'Giống *a sleeping child*: đứng trước danh từ *tap* và bổ nghĩa cho nó.' },
        ] }),
    ],
  });

  /* =============== 2. Đặc điểm =============== */
  page({
    id: 'u4-2', nav: '2. Ba đặc điểm của từ', short: 'Unit 4, mục 2', en: 'Characteristics of words', vi: 'Đặc điểm của từ', pg: '89–90',
    blocks: [
      lead('A word holds together from the inside and moves about on the outside.', 'Từ gắn chặt ở bên trong và di chuyển được ở bên ngoài.'),
      h('2.1', 'Indivisibility', 'Tính không chia cắt được', '89–90'),
      p('Sapir (1921: 35) points out that a word ‘cannot be cut into without a disturbance of meaning’: cut it, and at least one of the pieces is left as ‘a helpless waif’. The test is simple: **try to insert another word**.',
        'Sapir (1921: 35) nhận xét rằng không thể cắt vào một từ mà không làm xáo trộn nghĩa: cắt ra thì ít nhất một mảnh sẽ bơ vơ như đứa trẻ lạc. Phép thử rất đơn giản: **thử chèn một từ khác vào giữa**.'),
      tb({ cls: 'lay', head: ['', 'Chèn vào giữa', 'Kết luận'], rows: [
        ['*a lion*<br>một con sư tử', '*a **living** lion* một con sư tử sống<br>*a **dead** lion* một con sư tử chết', 'Chèn được: đây là **cụm từ** (*word group*).'],
        ['*alive*<br>còn sống', '{*}*a–very–live*', 'Không chèn được gì: đây là **một từ**.'],
      ] }),

      h('2.2', 'Internal stability', 'Tính ổn định bên trong', 90),
      p('Also called **internal cohesion** or **uninterruptability**. The term comes with its partner in one sentence by Lyons:', 'Còn gọi là *internal cohesion* (tính cố kết bên trong) hay *uninterruptability* (tính không bị ngắt). Lyons nêu nó cùng với đặc điểm thứ ba trong một câu:'),
      q('‘one of the characteristics of the word is that it tends to be internally stable (in terms of the order of the component morphemes), but positionally mobile (permutable with other words in the same sentence).’', 'Lyons (1969: 203)', 'Một trong các đặc điểm của từ là có xu hướng ổn định bên trong (xét về trật tự các hình vị cấu thành) nhưng linh hoạt về vị trí (có thể đổi chỗ với các từ khác trong cùng câu).'),
      p('Lyons cuts *The boys walked slowly up the hill* into ten morphemes, then shuffles them. Several orders give acceptable English, but some morphemes always travel together.', 'Lyons cắt câu *The boys walked slowly up the hill* ‘Các cậu bé chậm rãi đi lên đồi’ thành mười hình vị rồi thử đảo. Có vài trật tự vẫn là tiếng Anh chấp nhận được, nhưng một số hình vị lúc nào cũng đi cùng nhau.'),
      html(`<ul class="perm">
        ${[['the:b', 'boy:b -s:i', 'walk:b -ed:i', 'slow:b -ly:d', 'up:b', 'the:b', 'hill:b'], ['slow:b -ly:d', 'the:b', 'boy:b -s:i', 'walk:b -ed:i', 'up:b', 'the:b', 'hill:b'], ['up:b', 'the:b', 'hill:b', 'slow:b -ly:d', 'walk:b -ed:i', 'the:b', 'boy:b -s:i']].map((r) => `<li>${r.map((x) => LX.tiles(x)).join('')}</li>`).join('')}
      </ul>`),
      p('*Boys*, *walked* and *slowly* behave as **blocks**: their morphemes stay together, in the same order, whatever happens around them. Nobody says {*}*s–the–boy*, {*}*ly–slow* or {*}*ed–walk*, because the suffixes *–s, –ly, –ed* must follow the base.',
        '*Boys*, *walked* và *slowly* là những **khối**: các hình vị bên trong luôn đi cùng nhau, theo một trật tự, dù xung quanh đổi thế nào. Không ai nói {*}*s–the–boy*, {*}*ly–slow* hay {*}*ed–walk*, vì các hậu tố *–s, –ly, –ed* phải đứng sau căn tố.'),

      h('2.3', 'Positional mobility', 'Tính linh hoạt về vị trí', 90),
      p('Whole words, unlike phonemes and morphemes, have some freedom to move in a sentence without losing their meaning. Try it with *slowly*.', 'Khác với âm vị và hình vị, cả một từ có thể di chuyển phần nào trong câu mà không mất nghĩa. Hãy thử với *slowly*.'),
      w('mob', {
        title: 'Từ đi được, mảnh thì không', sub: '', move: 'slowly', words: ['he', 'walked', 'down', 'the', 'street'], ok: [0, 1, 2, 5], start: 2,
        why: { 0: 'Đứng đầu câu, có dấu phẩy: *Slowly, he walked down the street.*', 1: 'Giữa chủ ngữ và động từ: *He slowly walked down the street.*', 2: 'Ngay sau động từ: *He walked slowly down the street.*', 3: '*Down* và *the street* làm thành một cụm giới từ, không chen vào giữa.', 4: '*The* phải đi với danh từ *street*; trạng từ không chen vào đây được.', 5: 'Cuối câu: *He walked down the street slowly.*' },
        inside: [['slow–ly', 'ly–slow'], ['walk–ed', 'ed–walk'], ['boy–s', 's–boy']],
      }),
      eq('A word is a minimal linguistic unit which is freely movable with a meaning.', 'Từ là đơn vị ngôn ngữ nhỏ nhất có nghĩa và có thể di chuyển tự do.'),
      tip('Hãy nghĩ tới **toa tàu**. Có thể đổi thứ tự các toa, nhưng không ai tháo ghế của toa này đem lắp sang toa kia giữa đường. Toa là **từ**, ghế trong toa là **hình vị**.', 'Toa tàu và ghế ngồi'),
      more('Tính linh hoạt có giới hạn, nên sách viết là *some freedom*. Trạng từ như *slowly* đi được nhiều chỗ; mạo từ như *the* thì phải đứng trước danh từ. Trật tự chủ ngữ và tân ngữ cũng không đổi tuỳ ý: *The dog bit the man* khác hẳn *The man bit the dog*.', { title: 'Di chuyển được tới đâu?' }),
      tb({ cap: 'Ba đặc điểm, ba phép thử', cls: 'lay', head: ['Đặc điểm', 'Phép thử', 'Từ thì…', 'Cụm từ thì…'], rows: [
        [nm('Indivisibility', 'không chia cắt được'), 'Chèn một từ vào giữa', 'không chèn được', 'chèn được: *a **dead** lion*'],
        [nm('Internal stability', 'ổn định bên trong'), 'Đảo thứ tự các mảnh', 'không đảo được: {*}*ly–slow*', 'một số trường hợp đảo được'],
        [nm('Positional mobility', 'linh hoạt về vị trí'), 'Dời cả khối sang chỗ khác', 'dời được: ***slowly** he walked…*', 'dời được nếu là một thành phần câu: ***up the hill** walked the boys*'],
      ] }),
      ex({ id: 'q1', title: 'Kiểm tra nhanh', own: 'câu hỏi thêm, ngoài sách', type: 'choice', cols: 2, en: 'Choose the correct answer.', vi: 'Chọn câu trả lời đúng.',
        items: [
          { q: '*again* ‘lại’ hay *a gain* ‘một khoản lãi’: cái nào là một từ?', o: ['*again*', '*a gain*', 'cả hai'], a: 0, w: 'Chèn thử: *a **big** gain* được, nên *a gain* là cụm từ. *Again* thì không chèn được gì.' },
          { q: 'Không ai nói {*}*ness–kind*. Đặc điểm nào giải thích điều này?', o: ['ổn định bên trong', 'linh hoạt về vị trí'], a: 0, w: 'Trật tự các hình vị trong một từ là cố định: hậu tố *–ness* đứng sau *kind*.' },
          { q: '*Yesterday I met her. / I met her yesterday.* Đặc điểm nào?', o: ['không chia cắt được', 'linh hoạt về vị trí'], a: 1, w: 'Cả từ *yesterday* dời từ đầu câu xuống cuối câu mà nghĩa không đổi.' },
          { q: '*The girls laughed loudly* có mấy hình vị?', o: ['4', '6', '7'], a: 2, w: '*the + girl + –s + laugh + –ed + loud + –ly* = 7 hình vị, xếp thành 4 từ.' },
          { q: '~xanh lá cây~ và ~cái cây xanh~: khối nào chèn được từ khác vào giữa?', o: ['~xanh lá cây~', '~cái cây xanh~'], a: 1, w: '~Cái cây **rất** xanh~ nói được, nên đó là cụm từ. ~Xanh lá cây~ chỉ một màu, chèn vào giữa là hỏng nghĩa.' },
        ] }),
      sum(
        ['A word is **indivisible**: nothing can be inserted into it.', 'Từ **không chia cắt được**: không chèn được gì vào giữa.'],
        ['It is **internally stable**: its morphemes keep a fixed order.', 'Từ **ổn định bên trong**: các hình vị giữ một trật tự cố định.'],
        ['It is **positionally mobile**: it can change places with other words.', 'Từ **linh hoạt về vị trí**: có thể đổi chỗ với các từ khác.'],
      ),
    ],
  });

  /* =============== 3. Phân loại theo cấu tạo =============== */
  page({
    id: 'u4-3', nav: '3. Phân loại theo cấu tạo', short: 'Unit 4, mục 3.1', en: 'Words classified by structure', vi: 'Phân loại từ theo cấu tạo', pg: '91–94',
    blocks: [
      lead('Open the word and look at the pieces: which are free, which are bound, and how many free bases are there?', 'Mở từ ra và nhìn các mảnh: mảnh nào tự do, mảnh nào phụ thuộc, và có mấy căn tố tự do?'),
      map('Ba lớp từ và các tiểu loại', { en: 'Words', vi: 'Từ', kids: [
        { k: 'b', en: 'Simple words', vi: 'từ đơn: một căn tố tự do', x: 'stay, flea, spirit' },
        { k: 'd', en: 'Complex words', vi: 'từ phức: có IC là hình vị phụ thuộc', kids: [
          { k: 'd', en: 'Complex–FB', vi: 'một vế tự do, một vế phụ thuộc', x: 'lion | –ess' },
          { k: 'bb', en: 'Complex–BB', vi: 'cả hai vế đều phụ thuộc', x: 'tele– | –vise' },
        ] },
        { k: 'b', en: 'Compound words', vi: 'từ ghép: từ hai căn tố tự do trở lên', x: 'north | east', kids: [
          { en: 'Derivational', vi: 'có hậu tố gắn vào cả khối', x: 'kind-hearted' },
          { en: 'Repetitive', vi: 'hai vế lặp lại nhau', kids: [
            { en: 'Reduplicative', vi: 'lặp y nguyên', x: 'hush-hush' },
            { en: 'Ablaut', vi: 'đổi nguyên âm', x: 'zigzag' },
            { en: 'Rhyme', vi: 'giữ vần, đổi phụ âm đầu', x: 'humdrum' },
          ] },
        ] },
      ] }),

      h('3.1.1', 'Simple words', 'Từ đơn', 91),
      p('A simple word consists of a **single free base** (= one free morpheme). Length does not matter.', 'Từ đơn gồm **đúng một căn tố tự do** (= một hình vị tự do). Dài hay ngắn không quan trọng.'),
      tb({ head: ['Từ', 'Phiên âm', 'Số âm tiết', 'Số hình vị', 'Nghĩa'], rows: [
        ['*stay* ' + say('stay'), '{/steɪ/}', '1', '1', 'ở lại'],
        ['*flea* ' + say('flea'), '{/fliː/}', '1', '1', 'con bọ chét'],
        ['*long* ' + say('long'), '{/lɒŋ/}', '1', '1', 'dài'],
        ['*spirit* ' + say('spirit'), '{/ˈspɪrɪt/}', '2', '1', 'tinh thần'],
        ['*eucalyptus* ' + say('eucalyptus'), '{/ˌjuːkəˈlɪptəs/}', '4', '1', 'cây bạch đàn'],
        ['*Connecticut* ' + say('Connecticut'), '{/kəˈnetɪkət/}', '4', '1', 'bang Connecticut (Mỹ)'],
      ] }),

      h('3.1.2', 'Complex words', 'Từ phức', 91),
      p('A complex word has **at least one bound morpheme as an immediate constituent**. Make the first IC cut, then look at the two halves.', 'Từ phức có **ít nhất một IC là hình vị phụ thuộc**. Hãy đặt nhát cắt IC đầu tiên rồi nhìn hai nửa.'),
      h3('①', 'Complex words–FB (free base)', 'Từ phức FB: một vế là hình vị tự do'),
      tl([
        { t: 'lion:b=sư_tử -ess:d=giống_cái', say: 'lioness', en: '*lioness*', vi: 'sư tử cái' },
        { t: 'rain:b=mưa -y:d=có,_mang_đặc_điểm', say: 'rainy', en: '*rainy*', vi: 'có mưa' },
        { t: 'deep:b=sâu -en:d=làm_cho', say: 'deepen', en: '*deepen*', vi: 'làm sâu thêm' },
        { t: 'un-:p=không certain:b=chắc_chắn', say: 'uncertain', en: '*uncertain*', vi: 'không chắc chắn' },
        { t: 're-:p=lại birth:b=sự_sinh_ra', say: 'rebirth', en: '*rebirth*', vi: 'sự tái sinh' },
        { t: 'dis-:p=làm_ngược_lại appear:b=xuất_hiện', say: 'disappear', en: '*disappear*', vi: 'biến mất' },
      ], 'three'),
      h3('②', 'Complex words–BB (bound base)', 'Từ phức BB: cả hai vế đều phụ thuộc'),
      tl([
        { t: 'tele-:p=xa -vise:bb=nhìn', say: 'televise', en: '*televise*', vi: 'phát trên truyền hình' },
        { t: 'matri-:bb=mẹ -cide:bb=giết', say: 'matricide', en: '*matricide*', vi: 'tội giết mẹ' },
        { t: 'pre-:p=trước -clude:bb=đóng_lại', say: 'preclude', en: '*preclude*', vi: 'ngăn trước, loại trừ' },
        { t: 'ex-:p=ra_khỏi -tract:bb=lấy', say: 'extract', en: '*extract*', vi: 'rút ra, chiết xuất' },
        { t: 'termin-:bb=kết_thúc -ate:d=làm_cho_có_tính_chất', say: 'terminate', en: '*terminate*', vi: 'chấm dứt' },
        { t: 'rupt-:bb=vỡ -ure:d=hành_động,_quá_trình', say: 'rupture', en: '*rupture*', vi: 'sự đứt vỡ' },
        { t: 'somnifer-:bb=ngủ -ous:d=có_đặc_tính', say: 'somniferous', en: '*somniferous*', vi: 'gây buồn ngủ' },
      ], 'three'),
      tip('Hãy che từng vế và đọc vế còn lại. Vế nào **đứng một mình thành từ** thì là vế tự do: *lion*, *rain*, *deep*. Che *–ess* còn *lion*: loại **FB**. Che *tele–* còn *vise* với nghĩa ‘nhìn’, tiếng Anh không có từ nào như thế: loại **BB**.', 'Phép thử che tay'),

      h('3.1.3', 'Compound words', 'Từ ghép', '91–94'),
      p('Compound words, or **compounds**, have **at least two free bases**, with or without bound morphemes.', 'Từ ghép (*compounds*) có **ít nhất hai căn tố tự do**, có thể kèm hoặc không kèm hình vị phụ thuộc.'),
      tl([
        { t: 'high:b=cao born:b=sinh_ra', say: 'high-born', en: '*high-born*', vi: 'dòng dõi quyền quý' },
        { t: 'north:b=bắc east:b=đông', say: 'northeast', en: '*northeast*', vi: 'đông bắc' },
        { t: 'desk:b=bàn lamp:b=đèn -s:i=số_nhiều', say: 'desk lamps', en: '*desk-lamps*', vi: 'những chiếc đèn bàn' },
        { t: 'ill:b=tệ treat:b=đối_xử -ed:i=quá_khứ', say: 'ill-treated', en: '*ill-treated*', vi: 'đã ngược đãi' },
      ], 'two'),

      h('', 'Three features of compounds', 'Ba đặc điểm của từ ghép', '91–92'),
      h3('①', 'Phonological: the stress pattern', 'Ngữ âm: cách nhấn trọng âm'),
      p('Both parts of a compound are stressed. In many compound nouns the **first part is stronger** (primary–secondary). In the matching phrase, adjective + noun, the **noun is stronger**. Large dot = primary stress.', 'Cả hai vế của từ ghép đều có trọng âm. Ở nhiều danh từ ghép, **vế đầu mạnh hơn** (chính – phụ). Còn ở cụm từ tương ứng, tính từ + danh từ, thì **danh từ mạnh hơn**. Chấm lớn là trọng âm chính.'),
      tb({ noth: true, head: ['Từ ghép', 'Nghĩa', 'Cụm từ', 'Nghĩa'], rows: [
        [sw('blue|bell') + ' ' + say('bluebell'), 'hoa chuông xanh', sw('blue|bell', true) + ' ' + say('a blue bell'), 'cái chuông màu xanh'],
        [sw('red|coat') + ' ' + say('redcoat'), 'lính Anh thời xưa', sw('red|coat', true) + ' ' + say('a red coat'), 'chiếc áo khoác đỏ'],
        [sw('green|house') + ' ' + say('greenhouse'), 'nhà kính trồng cây', sw('green|house', true) + ' ' + say('a green house'), 'ngôi nhà màu xanh lá'],
      ] }),
      more('Trọng âm là dấu hiệu tốt nhưng không tuyệt đối, vì thế sách viết là *some compounds*. Có từ ghép vẫn nhấn vế sau, chẳng hạn *apple pie* {/ˌæpl ˈpaɪ/}. Khi nghi ngờ, hãy dùng thêm hai phép thử dưới đây. Giọng đọc của trình duyệt có thể không thể hiện hết khác biệt về trọng âm.', { title: 'Trọng âm không phải lúc nào cũng ở vế đầu' }),

      h3('②', 'Syntactic: order and indivisibility', 'Cú pháp: trật tự và tính không chia cắt', 92),
      p('**Order.** The parts of a compound may come in a different order from the matching phrase.', '**Trật tự.** Các vế trong từ ghép có thể đứng theo thứ tự khác với cụm từ tương ứng.'),
      tb({ head: ['Động từ + tiểu từ', 'Từ ghép'], rows: [
        ['*fall down* ‘sụp đổ’', '*downfall* ‘sự suy sụp, mất địa vị hoặc quyền lực’'],
        ['*break out* ‘bùng phát’', '*outbreak* ‘sự bùng phát’'],
      ] }),
      more('Cùng kiểu đảo: *come in* → *income* thu nhập, *put in* → *input* đầu vào, *put out* → *output* đầu ra, *look out* → *outlook* triển vọng, *pour down* → *downpour* trận mưa như trút. Nhưng nhiều từ giữ nguyên trật tự: *breakthrough* bước đột phá, *takeover* sự thâu tóm, *workout* buổi tập.', { title: 'Thêm vài cặp để nhớ' }),
      p('**Indivisibility.** A compound is a solid block; nothing can go inside. A phrase can be opened.', '**Không chia cắt được.** Từ ghép là một khối đặc, không chèn được gì vào giữa. Cụm từ thì mở ra được.'),
      tb({ cls: 'lay', head: ['', '(1) *She is a **sweetheart**.*', '(2) *She has a **sweet heart**.*'], rows: [
        [nm('Type', 'loại'), 'danh từ ghép: ‘người yêu; người dễ mến’', 'cấu trúc ngữ pháp: ‘trái tim nhân hậu’'],
        [nm('Adding *–er*', 'thêm *–er*'), '{*}*a sweeterheart*', '*a **sweeter** heart than her sister*<br>tấm lòng nhân hậu hơn chị cô ấy'],
        [nm('Adding an adjective', 'thêm tính từ'), '{*}*a sweet-kind-heart*', '*a sweet, **kind** heart*<br>một tấm lòng dịu dàng, tử tế'],
        [nm('Adding *very*', 'thêm *very*'), '{*}*a very sweetheart*', '*a **very** sweet heart*<br>một tấm lòng rất nhân hậu'],
      ] }),

      h3('③', 'Semantic: a specialised meaning', 'Ngữ nghĩa: nghĩa chuyên biệt', 92),
      p('Knowing each part does not guarantee that you know the whole. Compounds have **idiomatic status**: an *egghead* is an intellectual, and has little to do with eggs or heads.', 'Biết nghĩa từng vế chưa chắc đã biết nghĩa cả từ. Từ ghép có **tính thành ngữ**: *egghead* là ‘người trí thức’ (thường có ý giễu), chẳng liên quan mấy đến *egg* ‘trứng’ hay *head* ‘đầu’.'),
      tip('Ba chữ **N**: **Nhấn** (vế đầu có mạnh hơn không?), **Nhét** (nhét được từ khác vào giữa không?), **Nghĩa** (có nghĩa riêng, khác với cộng hai vế không?). Nhấn vế đầu, không nhét được, nghĩa riêng: từ ghép.', 'Ba chữ N để nhận ra từ ghép'),

      h('', 'Type 1: derivational compounds', 'Kiểu 1: từ ghép phái sinh', '92–93'),
      p('A derivational suffix is attached to ‘the combination as a whole, not to one of its elements’ (Arnold 1986: 128): *kind-hearted, old-timer, schoolboyishness, teen-ager*.', 'Hậu tố phái sinh gắn vào **cả tổ hợp**, không gắn vào riêng một vế (Arnold 1986: 128): *kind-hearted* nhân hậu, *old-timer* người kỳ cựu, *schoolboyishness* vẻ học trò, *teen-ager* thiếu niên.'),
      icx(
        { t: cut1('kind + heart', '–ed'), tag: 'Đúng', ok: true, vi: '(*kind heart*) + *–ed* ‘có một tấm lòng tử tế’.' },
        { t: cut1('kind', 'heart + –ed'), tag: 'Sai', ok: false, vi: 'Tiếng Anh không dùng *hearted* một mình.' },
      ),
      tb({ cap: 'Bốn mẫu tạo từ ghép phái sinh', pg: '92–93', cls: 'pat', head: ['Mẫu', 'Nghĩa của mẫu', 'Ví dụ trong sách'], rows: [
        [nm('① noun + noun + [[-er:d]]', 'danh từ + danh từ'), 'người (hoặc điều) gắn với hai vế đó', '*footballer* cầu thủ bóng đá · *honeymooner* người đang hưởng tuần trăng mật · *mill-owner* chủ xưởng · *backbencher* nghị sĩ ngồi hàng ghế sau · *eye-opener* điều làm người ta sáng mắt ra · *first-nighter* người chuyên đi xem đêm diễn đầu tiên · *left-hander* người thuận tay trái; cú đấm tay trái'],
        [nm('② adjective + noun + [[-ed:d]]', 'tính từ + danh từ'), 'có (bộ phận, phẩm chất) như thế', '*absent-minded* đãng trí · *light-hearted* vui vẻ, vô tư · *bare-legged* để chân trần · *black-haired* tóc đen · *blue-eyed* mắt xanh · *ill-mannered* thô lỗ · *many-sided* nhiều mặt · *short-sighted* cận thị; thiển cận · *far-sighted* nhìn xa trông rộng; viễn thị'],
        [nm('③ noun + noun + [[-ed:d]]', 'danh từ + danh từ'), 'có hình dạng, thiên hướng như danh từ đầu', '*bow-legged* chân vòng kiềng · *war-minded* hiếu chiến · *heart-shaped* hình trái tim · *moon-shaped* hình mặt trăng'],
        [nm('④ number + noun + [[-ed:d]]', 'số từ + danh từ'), 'có bao nhiêu cái đó', '*five-coloured* năm màu · *three-fingered* có ba ngón tay · *one-eyed* một mắt · *two-headed* hai đầu'],
      ] }),
      more('Nhãn của mẫu ① hơi rộng so với ví dụ. Trong *mill-owner* và *eye-opener*, vế thứ hai là **động từ** *own*, *open*; *first-nighter* bắt đầu bằng số thứ tự và *left-hander* bắt đầu bằng tính từ. Điểm chung chắc chắn là *–er* gắn vào cả khối.', { title: 'Nhìn kỹ mẫu ①' }),

      h('', 'Type 2: repetitive compounds', 'Kiểu 2: từ ghép lặp', '93–94'),
      p('The two parts echo each other. There are three subtypes.', 'Hai vế vọng lại nhau. Có ba tiểu loại.'),
      cards([
        { ic: 'repeat', en: '① Reduplicative', vi: 'Lặp nguyên', body: ['The second part repeats the first exactly, ‘with intensifying effect’ (Arnold 1986: 130). Many imitate natural sounds.', 'Vế sau lặp y nguyên vế trước, ‘với tác dụng nhấn mạnh’ (Arnold 1986: 130). Nhiều từ mô phỏng âm thanh tự nhiên.'], ex: '*tap-tap, hush-hush*' },
        { ic: 'shuffle', en: '② Ablaut', vi: 'Đổi nguyên âm', body: ['‘Twin forms’ built on one basic morpheme, usually the second; the other part repeats it with a different vowel.', '‘Dạng sinh đôi’ dựa trên một hình vị cơ sở, thường là vế sau; vế kia lặp lại nhưng đổi nguyên âm.'], ex: '{/ɪ → æ/} *chit-chat* · {/ɪ → ɒ/} *tip-top*' },
        { ic: 'audio-lines', en: '③ Rhyme', vi: 'Cùng vần', body: ['‘Twin forms’ of two elements, most often pseudo-morphemes, joined because they rhyme.', '‘Dạng sinh đôi’ gồm hai yếu tố, phần lớn là giả hình vị, ghép với nhau vì cùng vần.'], ex: '*hurly-burly, lovey-dovey*' },
      ], { min: 270 }),
      p('A **pseudo-morpheme** looks like a morpheme but has no meaning of its own, such as *hum–* or *–drum* in *humdrum*.', '**Giả hình vị** (*pseudo-morpheme*) trông giống hình vị nhưng tự nó không có nghĩa, chẳng hạn hai nửa của *humdrum*.'),
      voc('① Từ ghép lặp nguyên', [
        'drip-drip|ˈdrɪp drɪp|n|the sound of water falling in drops|tiếng nước nhỏ giọt: tí tách|*the drip-drip of rain from the roof* tiếng mưa tí tách từ mái nhà',
        'tap-tap|ˈtæp tæp|n|the sound of light, quick knocks|tiếng gõ nhẹ và nhanh: cộc cộc|*a tap-tap at the door* tiếng gõ cửa cộc cộc',
        'hush-hush|ˌhʌʃ ˈhʌʃ|adj|very secret|tuyệt mật, hết sức kín|*a hush-hush project* một dự án tuyệt mật',
        'fifty-fifty|ˌfɪfti ˈfɪfti|adj, adv|shared equally between two|chia đôi, năm ăn năm thua|*split the bill fifty-fifty* chia đôi hoá đơn',
        'pooh-pooh|ˌpuː ˈpuː|v|to show that you think an idea is worthless|gạt đi, coi thường (từ tiếng tỏ ý khinh)|*pooh-pooh a suggestion* gạt phăng một gợi ý',
        'blah-blah|ˌblɑː ˈblɑː|n|empty or boring talk|lời nói nhảm, dông dài: bla bla|*half a minute of blah-blah* nửa phút dông dài',
        'murmur|ˈmɜːmə|n, v|a low, continuous, unclear sound (borrowed from French)|tiếng rì rầm, thì thầm (mượn từ tiếng Pháp)|*a murmur of voices* tiếng nói chuyện rì rầm',
        'quack-quack|ˈkwæk kwæk|n|a child’s word for a duck, from its cry|con vịt (cách gọi của trẻ con)|*look at the quack-quack!* nhìn con vịt kìa!',
        'Pops-pops|ˈpɒps pɒps|n|a child’s word for father|bố, ba (cách gọi của trẻ con)|',
        'pretty-pretty|ˈprɪti prɪti|adj|pretty in an artificial way|đẹp kiểu màu mè, điệu đà|*pretty-pretty curtains* những tấm rèm màu mè',
        'goody-goody|ˈɡʊdi ɡʊdi|n, adj|behaving well only to please others|(người) tỏ ra ngoan hiền để lấy lòng|*a real goody-goody* một kẻ chuyên ra vẻ ngoan',
        'never-never|ˌnevə ˈnevə|n|a way of buying in which you pay in instalments and may never finish paying|kiểu mua trả góp; rút gọn của *the never-never system*|*buy a fridge on the never-never* mua tủ lạnh trả góp',
      ], true),
      p('In context (after the book’s two examples): someone may get *half a minute of blah-blah* instead of a straight answer; a neighbour who bought a telly, a fridge and new furniture *all on the never-never* is in trouble if he loses his job.', 'Trong ngữ cảnh (theo hai ví dụ của sách): thay vì câu trả lời thẳng, người ta nhận được *half a minute of blah-blah* ‘nửa phút dông dài’; người hàng xóm sắm ti-vi, tủ lạnh, bộ đồ gỗ mới, *all on the never-never* ‘toàn mua trả góp’, sẽ khốn đốn nếu mất việc.'),
      voc('② Từ ghép ablaut', [
        'chit-chat|ˈtʃɪt tʃæt|n [U]|friendly talk about unimportant things|chuyện phiếm|*office chit-chat* chuyện phiếm nơi công sở',
        'tittle-tattle|ˈtɪtl tætl|n [U], v|gossip; to gossip about small matters|chuyện ngồi lê đôi mách; ngồi lê đôi mách|*village tittle-tattle* chuyện đôi mách trong làng',
        'shilly-shally|ˈʃɪli ʃæli|v [I]|to be unable to decide|do dự, lưỡng lự|*stop shilly-shallying!* đừng lưỡng lự nữa!',
        'dilly-dally|ˈdɪli dæli|v [I]|to waste time, to be slow|la cà, lề mề|*don’t dilly-dally on the way* đừng la cà dọc đường',
        'knick-knack|ˈnɪk næk|n, usu. pl|a small decoration of little value|đồ trang trí lặt vặt|*a shelf full of knick-knacks* một kệ đầy đồ trang trí lặt vặt',
        'zigzag|ˈzɪɡzæɡ|adj, n, v|turning sharply left and right in turn|ngoằn ngoèo, chữ chi|*a zigzag path* một con đường ngoằn ngoèo',
        'riff-raff|ˈrɪf ræf|n [U]|people considered low or badly behaved (an insult)|bọn đầu đường xó chợ (từ miệt thị)|*keep out the riff-raff* không cho bọn vô lại vào',
        'tip-top|ˌtɪp ˈtɒp|adj (infml)|excellent|tuyệt hảo, hạng nhất|*in tip-top condition* trong tình trạng tuyệt hảo',
        'ping-pong|ˈpɪŋ pɒŋ|n [U]|table tennis|bóng bàn|*a game of ping-pong* một ván bóng bàn',
        'sing-song|ˈsɪŋ sɒŋ|adj|rising and falling like a song (of a voice)|(giọng) lên bổng xuống trầm|*a sing-song voice* giọng nói lên bổng xuống trầm',
        'see-saw|ˈsiː sɔː|n, v|a movement up and down or to and fro; to move like that|(sự) lên xuống, bập bênh|*prices see-sawed all year* giá cả lên xuống suốt năm',
      ]),
      voc('③ Từ ghép cùng vần', [
        'boogie-woogie|ˌbuːɡi ˈwuːɡi|n [U]|a fast style of blues played on the piano|điệu boogie-woogie, một thể loại nhạc blues|*play some boogie-woogie* chơi vài điệu boogie-woogie',
        'harum-scarum|ˌheərəm ˈskeərəm|adj|wild and careless|bừa bãi, liều lĩnh|*a harum-scarum youth* một thanh niên liều lĩnh',
        'helter-skelter|ˌheltə ˈskeltə|adv, adj|in a hurry and in disorder|tán loạn, hỗn loạn|*run helter-skelter down the stairs* chạy tán loạn xuống cầu thang',
        'hoity-toity|ˌhɔɪti ˈtɔɪti|adj|behaving as if better than others|kiêu kỳ, ta đây|*a hoity-toity manner* thái độ kiêu kỳ',
        'humdrum|ˈhʌmdrʌm|adj|dull, always the same|tẻ nhạt, đơn điệu|*a humdrum job* một công việc tẻ nhạt',
        'hurry-scurry|ˌhʌri ˈskʌri|n, v, adv|(in) a great hurry|(sự) hối hả, tất bật|*the hurry-scurry of the morning* cảnh tất bật buổi sáng',
        'hurdy-gurdy|ˈhɜːdi ɡɜːdi|n|a small organ played by turning a handle|đàn quay tay|*an old man with a hurdy-gurdy* ông lão với cây đàn quay tay',
        'lovey-dovey|ˌlʌvi ˈdʌvi|adj, n|showing love in a very sweet way; darling|âu yếm sướt mướt; cưng|*a lovey-dovey couple* một cặp đôi sướt mướt',
        'mumbo-jumbo|ˌmʌmbəʊ ˈdʒʌmbəʊ|n [U]|language or ceremony that seems complicated but means nothing|lời lẽ, nghi thức rối rắm vô nghĩa|*legal mumbo-jumbo* mớ từ ngữ luật rối rắm',
        'namby-pamby|ˌnæmbi ˈpæmbi|adj|weak and too sentimental|uỷ mị, yếu đuối|*namby-pamby verses* những vần thơ uỷ mị',
        'titbit|ˈtɪtbɪt|n|a small, specially nice piece of food (or news)|miếng ngon; mẩu tin thú vị|*save the best titbits* để dành miếng ngon nhất',
        'willy-nilly|ˌwɪli ˈnɪli|adv|whether one wants to or not|dù muốn hay không|*be forced willy-nilly to agree* dù muốn hay không cũng buộc phải đồng ý',
        'pell-mell|ˌpel ˈmel|adv|in a disorderly rush|lộn xộn, ào ào|*the children ran pell-mell out of school* bọn trẻ ào ào chạy ra khỏi trường',
        'hurly-burly|ˈhɜːli bɜːli|n [U]|noisy, busy activity of many people|cảnh huyên náo, nhộn nhịp|*the hurly-burly of city life* cảnh huyên náo của đời sống thành thị',
      ]),
      more('Người Việt có sẵn trực giác cho nhóm này: đó là **từ láy**. ~Xanh xanh, lâu lâu~ (lặp nguyên) giống kiểu ①; ~gập ghềnh, đung đưa, lắc lư~ (giữ phụ âm đầu, đổi vần) gần với kiểu ②; ~lủng củng, bối rối, lòng thòng~ (giữ vần, đổi phụ âm đầu) giống kiểu ③. Khác ở chỗ tiếng Việt dùng cách này rất rộng rãi, còn tiếng Anh chỉ có một số từ, phần nhiều mang sắc thái thân mật hoặc đùa cợt.', { title: 'Từ láy tiếng Việt' }),
      fix('*See-saw* được xếp vào nhóm {/ɪ → ɒ/}, nhưng hai nguyên âm của nó là {/iː/} và {/ɔː/}: {/ˈsiː sɔː/}. *Humdrum* được chú là ‘bored’ (cảm thấy chán); nghĩa đúng là ‘boring, dull’ (tẻ nhạt, đơn điệu).', 94),
      ex({ id: 'q1', title: 'Xếp loại nhanh', own: 'câu hỏi thêm, ngoài sách', type: 'choice', cols: 2, en: 'These words are not in the book’s exercises. Which type does each one belong to?', vi: 'Các từ này không có trong bài tập của sách. Mỗi từ thuộc loại nào?',
        opts: ['từ đơn', 'phức FB', 'phức BB', 'từ ghép'],
        items: [
          { q: '*elephant* ‘con voi’', a: 0, w: 'Ba âm tiết {/ˈelɪfənt/} nhưng chỉ một hình vị: không mảnh nào có nghĩa riêng.' },
          { q: '*farmer* ‘nông dân’', a: 1, w: '*farm* ‘làm ruộng’ | *–er* ‘người làm việc gì’: một vế tự do, một vế phụ thuộc.' },
          { q: '*include* ‘bao gồm’', a: 2, w: '*in–* ‘vào trong’ | *–clude* ‘đóng’: không vế nào đứng một mình được. Gặp lại *–clude* ở *exclude* ‘loại trừ’.' },
          { q: '*raincoat* ‘áo mưa’', a: 3, w: '*rain* ‘mưa’ | *coat* ‘áo khoác’: hai căn tố tự do ghép lại thành một từ.' },
          { q: '*audible* ‘nghe được’', a: 2, w: '*aud–* ‘nghe’ | *–ible* ‘có thể được’: cả hai đều phụ thuộc.' },
          { q: '*three-legged* ‘có ba chân’', a: 3, w: 'Từ ghép phái sinh, mẫu ④: (*three* + *leg*) + *–ed*.' },
          { q: '*unkind* ‘không tử tế’', a: 1, w: '*un–* ‘không’ | *kind* ‘tử tế’: một vế phụ thuộc, một vế tự do.' },
          { q: '*flip-flop* ‘dép tông’', a: 3, w: 'Từ ghép lặp: vế sau nhắc lại vế trước, chỉ đổi nguyên âm {/ɪ → ɒ/} (kiểu ablaut).' },
        ] }),
      sum(
        ['**Simple**: one free base. **Complex**: at least one bound morpheme as an IC (FB or BB). **Compound**: two or more free bases.', '**Từ đơn**: một căn tố tự do. **Từ phức**: có ít nhất một IC phụ thuộc (FB hoặc BB). **Từ ghép**: hai căn tố tự do trở lên.'],
        ['Compounds are recognised by stress, by word order and indivisibility, and by a specialised meaning.', 'Nhận ra từ ghép nhờ trọng âm, trật tự và tính không chia cắt, và nghĩa chuyên biệt.'],
        ['Derivational compounds: suffix on the whole. Repetitive compounds: reduplicative, ablaut, rhyme.', 'Từ ghép phái sinh: hậu tố gắn vào cả khối. Từ ghép lặp: lặp nguyên, đổi nguyên âm, cùng vần.'],
      ),
    ],
  });
})();
