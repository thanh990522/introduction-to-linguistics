/* Section 2: Word meaning (3). Mục 2.8 Figures of speech (tr. 36–48). Bài tập 8 nằm ở unit2d.js. */
(function () {
  const { p, lead, h, h3, cards, tip, more, fix, ul, tb, q, w, sum, ex, sw, scl, map, voc } = LX.B;
  const page = (o) => LX.page('sem', { unit: 'u2', crumb: 'Section 2. Nghĩa của từ', ...o });
  const F = LX.fe, Q = LX.qs;

  /* =============== 2.8.1–2.8.2 =============== */
  page({
    id: 'u2-5', nav: '2.8 (a) Tỷ dụ, ẩn dụ, nhân cách hoá', short: '2.8 (a)', en: 'Simile, metaphor and personification', vi: 'Tỷ dụ, ẩn dụ và nhân cách hoá', pg: '36–39',
    blocks: [
      lead('Say that someone is a lion, and nobody looks for the tail.', 'Bảo ai đó là một con sư tử thì chẳng ai đi tìm cái đuôi.'),
      h('2.8', 'Figures of speech', 'Hình thái tu từ', '36'),
      p('Everyone understands *He was a lion in the fight* without thinking of paws and fur. The words say one thing and mean another, on purpose. Expressions of this kind are called **figures of speech**.',
        'Nghe câu *He was a lion in the fight* ‘Trong trận đánh, ông ấy là một con sư tử’, chẳng ai nghĩ tới móng vuốt hay bộ lông. Lời nói một đằng, ý một nẻo, và người nói cố tình như vậy. Đó là **hình thái tu từ**.'),
      q('A word or phrase which is used for special effect, and which does not have its usual or literal meaning.', 'Richards và cộng sự (1987: 105)', 'Một từ hoặc cụm từ được dùng để tạo hiệu quả đặc biệt và không mang nghĩa thông thường hay nghĩa đen của nó.'),
      map('Mười hình thái tu từ trong sách, xếp theo cách chúng hoạt động (cách xếp nhóm này là của trang web)', { en: 'Figures of speech', vi: 'Hình thái tu từ', kids: [
        { k: 'b', en: 'By likeness', vi: 'Dựa vào nét giống nhau', kids: [
          { en: 'simile', vi: 'tỷ dụ', x: 'as brave as a lion' }, { en: 'metaphor', vi: 'ẩn dụ', x: 'a heart of stone' }, { en: 'personification', vi: 'nhân cách hoá', x: 'the thirsty ground' }] },
        { k: 'p', en: 'By connection', vi: 'Dựa vào sự gắn liền', kids: [
          { en: 'metonymy', vi: 'hoán dụ', x: 'the crown' }, { en: 'synecdoche', vi: 'cải dung', x: 'fifty sails' }] },
        { k: 'i', en: 'By adjusting the force', vi: 'Nói quá, nói nhẹ, nói ngược', kids: [
          { en: 'hyperbole', vi: 'khoa trương', x: 'millions of people' }, { en: 'litotes', vi: 'nói giảm', x: 'It’s not bad.' }, { en: 'irony', vi: 'nói mỉa', x: 'What a lovely day!' }, { en: 'euphemism', vi: 'nói khéo', x: 'pass away' }] },
        { k: 'd', en: 'By sound', vi: 'Dựa vào âm thanh', kids: [{ en: 'onomatopoeia', vi: 'từ tượng thanh', x: 'cuckoo' }] },
      ] }),

      h('2.8.1', 'Simile and metaphor', 'Tỷ dụ và ẩn dụ', '36–38'),
      cards([
        { ic: 'scale', en: 'Simile', vi: 'Tỷ dụ', body: ['“The use of comparison of one thing with another” (Crowther 1992: 848).', 'Đem vật này so sánh với vật kia.'], ex: '*as brave as a lion* can đảm như sư tử<br>*a face like a mask* gương mặt như chiếc mặt nạ' },
        { ic: 'sparkles', en: 'Metaphor', vi: 'Ẩn dụ', body: ['“The use of a word or phrase to indicate something different from (though related in some way to) the literal meaning” (Crowther 1992: 564).', 'Dùng một từ hoặc cụm từ để chỉ điều khác với nghĩa đen của nó, tuy vẫn có liên quan theo cách nào đó.'], ex: '*I’ll make him eat his words.* Tôi sẽ bắt anh ta rút lại lời đã nói.<br>*She has a heart of stone.* Cô ấy có trái tim bằng đá.' },
      ], { min: 270 }),
      p('Not every comparison is a simile. *He is much taller than his elder brother* simply compares two heights; there is nothing figurative about it. Only comparisons used **as figures of speech** count.',
        'Không phải câu so sánh nào cũng là tỷ dụ. *He is much taller than his elder brother* ‘Cậu ấy cao hơn anh trai nhiều’ chỉ so hai chiều cao có thật, chẳng có gì bóng bẩy. Chỉ những so sánh được dùng **làm hình thái tu từ** mới được tính.', '36'),
      h3('2.8.1.2', 'Open comparison, hidden comparison', 'So sánh lộ ra và so sánh giấu đi', '36–37'),
      tb({ head: ['', '*Simile* tỷ dụ', '*Metaphor* ẩn dụ'], cls: 'lay', rows: [
        ['Cách so sánh', 'lộ rõ, trực tiếp (*explicit, direct*)', 'ngầm, gián tiếp (*implicit, indirect*)'],
        ['Từ báo hiệu', 'có *like* hoặc *as*', 'không có từ chức năng nào'],
        ['Khuôn câu', 'A **giống như** B', 'A **là** B, hoặc A làm việc của B'],
        ['Cùng một ý', '*He fought like a lion.*<br>Ông ấy chiến đấu như một con sư tử.', '*He was a lion in the fight.*<br>Trong trận đánh, ông ấy là một con sư tử.'],
      ] }),
      sw([
        ['My hands are **as cold as ice**.', 'Tay tôi lạnh như nước đá.', 'as cold as ice|lạnh như nước đá', 'very cold|rất lạnh'],
        ['Tom eats **like a horse**.', 'Tom ăn khoẻ như ngựa.', 'like a horse|như một con ngựa', 'as much as a horse does|nhiều bằng một con ngựa ăn', 'Hai thứ được đem ra so là **sức ăn** của Tom và **sức ăn** của con ngựa. Nhờ từ *like*, sự so sánh lộ hẳn ra ngoài.'],
      ], { cap: 'Tỷ dụ: nói ra và muốn nói', pg: '36' }),
      sw([
        ['She has **a heart of stone**.', 'Cô ấy có trái tim bằng đá.', 'a heart of stone|trái tim bằng đá', 'a pitiless and unfeeling nature|bản tính nhẫn tâm, vô cảm'],
        ['I’ll make him **eat his words**.', 'Tôi sẽ bắt anh ta nuốt lại lời đã nói.', 'eat his words|ăn lời của mình', 'admit that what he’s said is wrong|thừa nhận điều mình nói là sai'],
        ['He was **a lion** in the fight.', 'Trong trận đánh, ông ấy là một con sư tử.', 'a lion|một con sư tử', 'He fought bravely and successfully.|Ông ấy chiến đấu dũng cảm và thắng lợi.', 'Giống như con sư tử trong cuộc giành mồi.'],
        ['His words **stabbed at** her heart.', 'Lời anh ta đâm vào tim cô ấy.', 'stabbed|đâm', 'caused great pain or much unhappiness|gây đau đớn, khổ tâm vô cùng', 'Lời nói không đâm thật. **Tác động** của nó được so sánh ngầm với nhát dao: sắc tới mức làm người nghe đau đớn.'],
      ], { cap: 'Ẩn dụ: nói ra và muốn nói', pg: '37' }),
      fix('*I’ll make him **eat his word*** (tr. 37) nên đọc là ***eat his words***. Chính sách in đúng dạng này ở tr. 36.', '37'),
      tip('Tìm chữ ***like*** hoặc ***as***. Có thì là **simile**, không có thì là **metaphor**. *Simile* cùng gốc với *similar* ‘tương tự’, nên nó luôn **nói thẳng** là hai thứ giống nhau.', 'Mẹo phân biệt trong ba giây'),

      h3('2.8.1.3', 'Dead metaphors, live metaphors', 'Ẩn dụ chết và ẩn dụ sống', '37–38'),
      cards([
        { ic: 'leaf', en: 'Dead metaphor', vi: 'Ẩn dụ chết', body: ['Used so often that it has **lost its metaphorical character**. Speakers no longer notice the comparison; they go straight to the meaning. Also called *unconscious* or *fossilized metaphor*.', 'Dùng nhiều đến mức **không còn tính ẩn dụ nữa**. Người nói không để ý tới sự so sánh mà nghĩ thẳng tới nghĩa. Còn gọi là ẩn dụ vô thức, ẩn dụ hoá thạch.'], ex: '*the leg of the table* chân bàn · *the face of the table* mặt bàn · *the back of the chair* lưng ghế · *the mouth of the river* cửa sông · *the head of the state* người đứng đầu nhà nước · *the childhood of the earth* thuở ấu thơ của trái đất' },
        { ic: 'flower', en: 'Live metaphor', vi: 'Ẩn dụ sống', body: ['Understood only when the hidden comparison is **thought about and appreciated**. Speakers create it on purpose to make their language more vivid, more figurative or more concise. Also called *conscious metaphor*.', 'Chỉ hiểu được khi người nghe **suy nghĩ và cảm nhận** sự so sánh ngầm. Người nói cố ý sáng tạo ra nó để lời nói sinh động, giàu hình ảnh hoặc cô đọng hơn. Còn gọi là ẩn dụ có ý thức.'], ex: '*Tom is a pig.* Tom là một con lợn. Hiểu thế nào còn tuỳ tình huống.' },
      ], { min: 290 }),
      p('Dead metaphors are in fact **idioms** or fixed expressions. An idiom works as a single unit, and its meaning cannot be worked out from its separate parts. You have to take it whole, in context.',
        'Ẩn dụ chết thật ra là **thành ngữ** hoặc cụm từ cố định. Thành ngữ hoạt động như một khối, và không thể suy ra nghĩa của nó từ từng bộ phận. Phải hiểu cả cụm, trong ngữ cảnh.', '37–38'),
      sw([
        ['He looks as though he hasn’t had **a square meal** for months.', 'Trông anh ta như thể mấy tháng nay chưa được bữa nào ra bữa.', 'a square meal|bữa ăn vuông', 'a large and satisfying meal|bữa ăn đầy đủ, no nê'],
        ['He **washed his hands of** the matter.', 'Ông ấy phủi tay với việc ấy.', 'washed his hands of|rửa tay khỏi', 'refused to have anything more to do with|không chịu dính dáng gì thêm tới'],
        ['His excuses **cut no ice** with me.', 'Mấy lời bào chữa của anh ta chẳng ăn thua gì với tôi.', 'cut no ice|không cắt được băng', 'had little or no effect|hầu như không có tác dụng'],
        ['The project has been **going great guns**.', 'Dự án đang tiến triển rất mạnh.', 'going great guns|chạy như đại bác', 'proceeding vigorously and successfully|tiến triển mạnh mẽ và thành công'],
      ], { cap: 'Bốn thành ngữ trong sách', pg: '38' }),
      fix('*He **washed his hand out of** the matter* nên đọc là *He **washed his hands of** the matter*. Thành ngữ này luôn dùng *hands* số nhiều và giới từ *of*.', '38'),
      w('ctx', {
        title: '*Tom is a pig*: một ẩn dụ sống, năm cách hiểu', sub: 'Năm cách hiểu là của sách (tr. 38). Năm câu hỏi dẫn vào do trang này đặt thêm để bạn thấy tình huống quyết định nghĩa bóng.',
        semL: 'Nghĩa đen', prL: 'Nghĩa bóng',
        items: [{ s: 'Tom is a pig.', vi: 'Tom là một con lợn.', by: 'B', sem: ['Tom belongs to the species *pig*.', 'Tom thuộc loài lợn. (Hiểu theo nghĩa đen thì câu này sai.)'], c: [
          { n: 'Vóc dáng', q: ['A', 'What does Tom look like?', 'Tom trông thế nào?'], p: ['Tom is short and fat.', 'Tom lùn và béo.'] },
          { n: 'Việc nhà', q: ['A', 'Does Tom ever help with the housework?', 'Tom có bao giờ giúp việc nhà không?'], p: ['Tom is slow and lazy.', 'Tom chậm chạp và lười biếng.'] },
          { n: 'Bữa ăn', q: ['A', 'Who has eaten all the cakes?', 'Ai ăn hết chỗ bánh rồi?'], p: ['Tom is greedy.', 'Tom tham ăn.'] },
          { n: 'Học hành', q: ['A', 'Why can’t Tom follow the lesson?', 'Sao Tom không theo kịp bài?'], p: ['Tom is not intelligent.', 'Tom không thông minh.'] },
          { n: 'Tương lai', q: ['A', 'What will become of Tom?', 'Rồi Tom sẽ ra sao đây?'], p: ['Tom is neither intelligent nor ambitious.', 'Tom không thông minh mà cũng chẳng có chí.'] },
        ] }],
      }),
      sw([
        ['You are **a mist** that appears for a little time and then vanishes.', 'Bạn là một màn sương hiện ra chốc lát rồi tan biến.', 'a mist|một màn sương', 'You come and leave quickly.|Bạn đến rồi đi rất nhanh.', 'Người nghe được so sánh ngầm với màn sương **không tồn tại lâu**.'],
      ], { cap: 'Một ẩn dụ sống khác', pg: '38' }),
      more('Câu về màn sương trùng với bản dịch Kinh Thánh *Revised Standard Version*, Thư Giacôbê 4:14. Trong ngữ cảnh ấy, nó nói rằng đời người ngắn ngủi: không ai biết ngày mai ra sao.', { title: 'Câu này từ đâu ra?', src: '[Bible Study Tools, James 4:14 (RSV)](https://www.biblestudytools.com/rsv/james/4-14.html)' }),

      h('2.8.2', 'Personification', 'Nhân cách hoá', '39'),
      p('Personification is a special kind of metaphor. A **human characteristic** is given to a lifeless object or an abstract notion, which is then spoken of as if it were alive.',
        'Nhân cách hoá là một loại ẩn dụ đặc biệt. Người nói gán một **đặc điểm của con người** cho vật vô tri hoặc cho một khái niệm trừu tượng, rồi nói về nó như thể nó đang sống.'),
      tb({ cap: 'Mười ví dụ trong sách', pg: '39', head: ['Cụm từ', 'Nghĩa', 'Nét của con người được đem gán'], rows: [
        ['*pitiless cold*', 'cái rét tàn nhẫn', '*pitiless* không biết thương xót'],
        ['*cruel heat*', 'cái nóng độc ác', '*cruel* độc ác'],
        ['*a treacherous calm*', 'vẻ yên ả lừa lọc', '*treacherous* phản trắc'],
        ['*a sullen sky*', 'bầu trời ủ rũ', '*sullen* sưng sỉa, hờn dỗi'],
        ['*a frowning rock*', 'tảng đá cau mày', '*frowning* cau mày'],
        ['*the thirsty ground*', 'mặt đất khát nước', '*thirsty* khát'],
        ['*the laughing harvest*', 'mùa gặt cười vui', '*laughing* cười'],
        ['*the childhood of the world*', 'thuở ấu thơ của thế giới', '*childhood* tuổi thơ'],
        ['*the anger of the tempest*', 'cơn thịnh nộ của bão tố', '*anger* giận dữ'],
        ['*the deceitfulness of riches*', 'sự lừa dối của tiền tài', '*deceitfulness* dối trá'],
      ] }),
      tip('Nhìn vào nét nghĩa là thấy ngay: một danh từ ' + F('−human') + ' đi với một từ vốn chỉ dành cho ' + F('+human') + '. Hai nét chọi nhau, người nghe buộc phải hiểu theo nghĩa bóng.', 'Cách nhận ra nhân cách hoá'),
      more('Bài thơ *Mưa* của Trần Đăng Khoa có những câu mà nhiều người Việt thuộc từ nhỏ: ~Ông trời / Mặc áo giáp đen / Ra trận~. Mây đen được khoác áo giáp, bầu trời thành một vị tướng. Đó chính là *personification*.', { title: 'Nhân cách hoá trong thơ Việt', src: '[VietJack, bài *Mưa*, Ngữ văn 6](https://vietjack.com/soan-van-lop-6/tac-gia-tac-pham-mua.jsp)' }),
      ex({
        id: 'x1', title: 'Tự kiểm tra: so sánh kiểu gì?', own: 'câu hỏi thêm, ngoài sách', type: 'choice', cols: 2,
        en: 'Plain comparison, simile, metaphor or personification?', vi: 'So sánh thường, tỷ dụ, ẩn dụ hay nhân cách hoá?',
        opts: ['*Comparison*<small>so sánh thường</small>', '*Simile*<small>tỷ dụ</small>', '*Metaphor*<small>ẩn dụ</small>', '*Personification*<small>nhân cách hoá</small>'],
        items: [
          { q: Q('This lake is deeper than that one.', 'Hồ này sâu hơn hồ kia.'), a: 0, w: 'So hai độ sâu có thật. Không có nghĩa bóng, nên không phải tỷ dụ.' },
          { q: Q('The children were like a flock of sparrows.', 'Bọn trẻ như một bầy chim sẻ.'), a: 1, w: 'Có *like*, và điều được so là sự ríu rít, nhanh nhảu chứ không phải lông cánh.' },
          { q: Q('The classroom was a zoo.', 'Lớp học là một cái sở thú.'), a: 2, w: 'Không có *like* hay *as*. Lớp học được so sánh ngầm với sở thú: ồn ào, lộn xộn.' },
          { q: Q('Opportunity knocked at his door.', 'Cơ hội gõ cửa nhà anh ấy.'), a: 3, w: 'Cơ hội là một khái niệm trừu tượng, vậy mà lại biết gõ cửa như người.' },
        ],
      }),
      sum(
        ['A simile compares openly, with *like* or *as*. A metaphor hides the comparison.', 'Tỷ dụ so sánh lộ rõ, có *like* hoặc *as*. Ẩn dụ giấu sự so sánh đi.'],
        ['Dead metaphors have become ordinary idioms; live ones still make us think.', 'Ẩn dụ chết đã thành thành ngữ bình thường; ẩn dụ sống vẫn buộc ta phải nghĩ.'],
        ['Personification treats things and ideas as if they were people.', 'Nhân cách hoá coi sự vật và khái niệm như con người.'],
      ),
    ],
  });

  /* =============== 2.8.3–2.8.4 =============== */
  page({
    id: 'u2-6', nav: '2.8 (b) Hoán dụ, cải dung', short: '2.8 (b)', en: 'Metonymy and synecdoche', vi: 'Hoán dụ và cải dung', pg: '39–44',
    blocks: [
      lead('*The kettle is boiling.* Everyone looks at the water, not at the metal.', '*The kettle is boiling* ‘Ấm sôi rồi’. Ai cũng hiểu là nước sôi, chẳng ai nghĩ cái vỏ ấm đang sôi.'),
      h('2.8.3', 'Metonymy', 'Hoán dụ', '39–42'),
      p('Metonymy replaces the name of one thing with the name of something **related to it or associated with it**. The book traces the word to Greek: *meta-* ‘substitution’ and *onyma* ‘name’.',
        'Hoán dụ là gọi một sự vật bằng tên của thứ khác **có liên quan hoặc gắn liền với nó**. Theo sách, từ này gốc Hy Lạp: *meta-* là ‘thay thế’, *onyma* là ‘tên gọi’.', '39'),
      p('The book lists seven kinds of substitution, from (a) to (g). In each row below, the solid box holds what is said and the dashed box what is meant.',
        'Sách nêu bảy kiểu thay thế, từ (a) đến (g). Ở mỗi dòng dưới đây, khung viền liền là điều được nói ra, khung viền đứt là điều muốn nói.'),
      h3('(a)', 'A sign for what it stands for', 'Dấu hiệu thay cho người hoặc vật mà nó tượng trưng', '39'),
      sw([
        ['He succeeded to **the crown**.', 'Ông ấy lên nối ngôi.', 'the crown|vương miện', 'the royal office|ngôi vua'],
        ['She is a fighter against **red tape**.', 'Bà ấy đấu tranh chống nạn giấy tờ.', 'red tape|dải băng đỏ', 'bureaucracy, office routine|thói quan liêu, thủ tục rườm rà'],
        ['The new proposal might affect **the cloth** in some way.', 'Đề nghị mới có thể ảnh hưởng phần nào tới giới tu sĩ.', 'the cloth|tấm vải, áo dòng', 'the clergy|giới tăng lữ'],
        ['**Backstairs** did influence.', 'Chuyện hậu trường quả có tác động.', 'backstairs|cầu thang sau', 'intrigues, secret plans, secret arrangements|mưu mô, kế hoạch mờ ám, dàn xếp bí mật'],
        ['Can you protect your children from **the cradle** to **the grave**?', 'Bạn có che chở cho con được từ lúc nằm nôi tới khi xuống mồ không?', 'from the cradle to the grave|từ cái nôi tới nấm mồ', 'from childhood to death|từ thuở ấu thơ tới lúc chết'],
      ]),
      h3('(b)', 'An instrument for the person who uses it', 'Công cụ thay cho người dùng nó', '40'),
      sw([
        ['**The pen** has more influence than **the sword**.', 'Ngòi bút có ảnh hưởng hơn thanh gươm.', 'the pen; the sword|cây bút; thanh gươm', 'the writer; the soldier|người cầm bút; người lính'],
        ['He is **the best pen** of the day.', 'Ông ấy là cây bút số một thời nay.', 'the best pen|cây bút giỏi nhất', 'the best writer|nhà văn giỏi nhất'],
        ['Who brought **fire and sword** into our country?', 'Kẻ nào đã mang lửa và gươm tới đất nước ta?', 'fire and sword|lửa và gươm', 'a destructive war|một cuộc chiến huỷ diệt'],
        ['We need a force of a thousand **rifles**.', 'Chúng ta cần một lực lượng gồm một nghìn tay súng.', 'rifles|súng trường', 'soldiers|binh lính'],
        ['**Sceptre and crown** must tumble down, and in the dust be equal made with the poor crooked **scythe and spade**.', 'Vương trượng và vương miện rồi cũng đổ nhào, nằm trong cát bụi ngang hàng với lưỡi hái cong và cái mai nghèo khó. (James Shirley)', 'sceptre and crown; scythe and spade|vương trượng, vương miện; lưỡi hái, cái mai', 'kings; peasants|vua chúa; nông dân', 'Ý cả câu: vua chúa rồi cũng phải chết, như người nông dân.'],
      ]),
      more('Mấy câu thơ này nằm trong bài ca kết vở *The Contention of Ajax and Ulysses* (in năm 1659) của James Shirley, nhà viết kịch người Anh.', { title: 'Vua và lưỡi hái', src: '[Wikipedia, *The Contention of Ajax and Ulysses*](https://en.wikipedia.org/wiki/The_Contention_of_Ajax_and_Ulysses)' }),
      h3('(c)', 'A container for what is in it', 'Vật chứa thay cho thứ được chứa', '40'),
      sw([
        ['**The kettle** is boiling.', 'Ấm đang sôi.', 'the kettle|cái ấm', 'the water in the kettle|nước trong ấm'],
        ['He drank **the cup**.', 'Anh ấy uống cạn chén.', 'the cup|cái chén', 'the coffee, the tea, the chocolate, etc. in the cup|cà phê, trà, sô-cô-la… trong chén'],
        ['He is too fond of **the bottle**.', 'Ông ấy mê cái chai quá.', 'the bottle|cái chai', 'the liquor in the bottle|rượu trong chai'],
        ['The conquerors smote **the city**.', 'Quân chinh phục giáng đòn xuống thành phố.', 'the city|thành phố', 'the inhabitants of the city|dân trong thành'],
        ['Why don’t you recognize the power of **the purse**?', 'Sao bạn không thừa nhận sức mạnh của hầu bao?', 'the purse|cái ví', 'the money kept in the purse|tiền trong ví'],
      ]),
      h3('(d)', 'The concrete for the abstract', 'Cái cụ thể thay cho cái trừu tượng', '40–41'),
      p('Something concrete, such as **an organ of the human body**, stands for something abstract: love, hatred, sincerity, a mental ability, a natural talent.',
        'Một thứ cụ thể, chẳng hạn **một bộ phận cơ thể**, đại diện cho điều trừu tượng: tình yêu, lòng căm thù, sự chân thành, năng lực trí óc, tài năng thiên bẩm.'),
      sw([
        ['She has **an ear** for music.', 'Cô ấy có tai nhạc.', 'an ear|cái tai', 'a remarkable talent for learning, imitating, appreciating music|tài năng nổi bật trong việc học, bắt chước, thưởng thức âm nhạc'],
        ['She has **a good head** for business.', 'Cô ấy có đầu óc kinh doanh.', 'a good head|cái đầu tốt', 'She is gifted in, clever at dealing with business.|có năng khiếu, giỏi việc kinh doanh'],
      ]),
      fix('Sách in *a good head **of** business*. Cách nói thông dụng là *a good head **for** business*, giống *an ear **for** music*.', '41'),
      h3('(e)', 'The abstract for the concrete', 'Cái trừu tượng thay cho cái cụ thể', '41'),
      sw([
        ['**His Majesty** died a year ago.', 'Đức vua băng hà cách đây một năm.', 'His Majesty|sự uy nghi của Người', 'the king|nhà vua'],
        ['**His Holiness** has just come back to Rome.', 'Đức Thánh Cha vừa trở về Rome.', 'His Holiness|sự thánh thiện của Người', 'the Pope|Giáo hoàng'],
        ['**The authorities** put an end to the riot.', 'Nhà chức trách đã dẹp yên cuộc bạo loạn.', 'the authorities|quyền lực', 'the people who have the power to give orders or take action|những người có quyền ra lệnh hoặc hành động'],
      ]),
      h3('(f)', 'The material for the thing made of it', 'Chất liệu thay cho vật làm bằng nó', '41'),
      sw([
        ['**The marble** speaks.', 'Cẩm thạch cất tiếng nói.', 'the marble|đá cẩm thạch', 'the marble statue|bức tượng cẩm thạch', 'Trong một cảnh truyện cổ tích, hoàng tử đi dạo trong vườn. Lúc ngang qua bức tượng cẩm thạch, chàng nghe tiếng gọi ngọt ngào: *My dear prince!* ‘Hoàng tử yêu quý của em!’'],
        ['All our **glass** is kept in the cupboard.', 'Đồ thuỷ tinh nhà tôi đều cất trong tủ.', 'glass|thuỷ tinh', 'vessels and articles made of glass|chén bát, đồ dùng bằng thuỷ tinh'],
        ['He was buried under **this stone**.', 'Ông ấy yên nghỉ dưới phiến đá này.', 'this stone|phiến đá này', 'this tombstone|tấm bia mộ này'],
      ]),
      h3('(g)', 'The maker or the place for the product', 'Tác giả, nhà sản xuất hoặc nơi sản xuất thay cho tác phẩm, sản phẩm', '41'),
      sw([
        ['I have never read **Keats**.', 'Tôi chưa từng đọc Keats.', 'Keats|nhà thơ Keats', 'Keats’s poems|thơ của Keats'],
        ['Have you ever read **Homer**?', 'Bạn đọc Homer bao giờ chưa?', 'Homer|Homer', 'the works of Homer|tác phẩm của Homer'],
        ['I love old **china**.', 'Tôi mê đồ sứ cổ.', 'china|(nước) Trung Hoa', 'crockery made in China|đồ sứ làm ở Trung Hoa'],
      ]),
      fix('Sách in *Keat*, *Keat’s*; tên nhà thơ Anh là *John **Keats***. Chú thích 21 in *fairly tale*, đúng ra là *fairy tale* ‘truyện cổ tích’.', '41'),
      tip('Bạn đã học bốn kiểu hoán dụ ở môn Ngữ văn: **bộ phận – toàn thể**, **vật chứa – vật bị chứa**, **dấu hiệu – sự vật**, **cụ thể – trừu tượng**. Ba kiểu sau chính là (c), (a) và (d). Kiểu đầu tiên tiếng Anh tách riêng, gọi là *synecdoche*, học ngay ở mục 2.8.4.', 'Nối với điều đã biết'),
      more('~Áo chàm đưa buổi phân ly~ (Tố Hữu): áo chàm là **dấu hiệu** của đồng bào Việt Bắc, nên thuộc kiểu (a). ~Bàn tay ta làm nên tất cả~ (Hoàng Trung Thông): bàn tay là **một phần** của người lao động, nên là *synecdoche*.', { title: 'Hoán dụ trong thơ Việt', src: '[Loigiaihay, bài *Hoán dụ*, Ngữ văn 6](https://loigiaihay.com/hoan-du-e3952.html)' }),

      h3('2.8.3.2', 'Metaphor or metonymy?', 'Ẩn dụ hay hoán dụ?', '42'),
      p('A metaphor needs **similarity**: the name of A can be used for B only because A and B are alike in some way. Metonymy does not depend on similarity at all.',
        'Ẩn dụ cần có **sự giống nhau**: tên của A dùng cho B được là vì A và B giống nhau ở điểm nào đó. Hoán dụ thì hoàn toàn không dựa vào sự giống nhau.'),
      sw([
        ['The organization is **keeping the brake on** pay rises.', 'Tổ chức ấy đang đạp phanh việc tăng lương.', 'keep the brake on|đạp phanh cho xe chậm lại hoặc dừng', 'control pay rises, cause them to slow down|kiểm soát việc tăng lương, làm nó chậm lại', '**Ẩn dụ.** Kìm lương *giống như* phanh xe. Ý cả câu: tổ chức ấy đang kiểm soát mức tăng của các khoản tiền trả cho những hoạt động hiện thời.'],
        ['No man is **an island**, entire of itself; every man is a piece of **the continent**.', 'Không ai là một hòn đảo, tự mình trọn vẹn; mỗi người là một mảnh của đất liền.', 'an island; the continent|hòn đảo; đất liền', 'isolation; community|sự cô lập; cộng đồng', '**Hai hoán dụ**, theo sách. Hòn đảo và đất liền là ' + F('+concrete') + ', còn sự cô lập và cộng đồng là ' + F('+abstract') + ': cái cụ thể thay cho cái trừu tượng, kiểu (d). Ý cả câu: không ai tách mình khỏi cộng đồng mà mình đang sống được.'],
      ], { cap: 'Hai câu so với nhau', pg: '42' }),
      more('Câu về hòn đảo là của John Donne, *Meditation XVII* (1624): “No man is an island, entire of itself; every man is a piece of the continent, a part of the main”. Nhiều tài liệu coi đây là **ẩn dụ**, vì con người được ví với một mảnh đất. Sách nhìn từ phía khác: hòn đảo **đại diện** cho sự cô lập. Khi làm bài, hãy nêu rõ bạn dựa vào sự giống nhau hay sự đại diện.', { title: 'Hai cách nhìn một câu văn', src: '[Wikisource, *Devotions*, Meditation 17](https://en.wikisource.org/wiki/Devotions/Meditation_17)' }),

      h('2.8.4', 'Synecdoche', 'Cải dung', '43–44'),
      p('Synecdoche {/sɪˈnekdəki/} is a special kind of metonymy in which “a part or aspect of a person, object, etc. is meant to refer to the whole person, object, etc.” (Crowther 1992: 925).',
        'Cải dung (*synecdoche*, đọc là {/sɪˈnekdəki/}) là một loại hoán dụ đặc biệt: lấy **một phần hoặc một khía cạnh** của người, vật để chỉ **cả** người, vật ấy (Crowther 1992: 925).', '43'),
      sw([
        ['They organized a fleet of fifty **sails**.', 'Họ tổ chức một đoàn năm mươi cánh buồm.', 'sails|cánh buồm', 'ships|con tàu'],
        ['He is a man of seventy **winters**.', 'Ông ấy đã qua bảy mươi mùa đông.', 'winters|mùa đông', 'years of age|năm tuổi'],
        ['He managed to earn his **bread**.', 'Anh ấy xoay xở kiếm được miếng bánh mì.', 'bread|bánh mì', 'necessaries|những thứ cần để sống'],
        ['This is a village of only more than one hundred **souls**.', 'Đây là ngôi làng chỉ có hơn một trăm linh hồn.', 'souls|linh hồn', 'people|người dân'],
        ['**Gray hairs** should be respected.', 'Mái đầu bạc đáng được kính trọng.', 'gray hairs|tóc bạc', 'old or elderly people|người già, người cao tuổi'],
      ], { cap: 'Bộ phận thay cho toàn thể', pg: '43' }),
      p('It also works the other way round: a **whole** or a **genus** (a wider class) stands for a part or a species.', 'Chiều ngược lại cũng có: **toàn thể** hoặc **loại lớn** thay cho bộ phận hoặc loại nhỏ.'),
      sw([
        ['', '', 'vessel|vật để chứa; tàu thuyền nói chung', 'ship|con tàu'],
        ['', '', 'the smiling year|năm tươi cười', 'the smiling season of the year, especially the spring|mùa tươi cười trong năm, nhất là mùa xuân'],
        ['', '', 'the Christian world|thế giới Kitô giáo', 'the Christian Church as a whole|toàn thể Giáo hội Kitô'],
      ], { cap: 'Toàn thể thay cho bộ phận', pg: '43' }),
      h3('2.8.4.2', 'Metonymy or synecdoche?', 'Hoán dụ hay cải dung?', '43–44'),
      p('The same body part can go either way. Follow the features: does it stand for a **whole person**, or for something **abstract**?', 'Cùng một bộ phận cơ thể mà có thể thuộc loại này hay loại kia. Hãy lần theo nét nghĩa: nó đại diện cho **cả con người**, hay cho một điều **trừu tượng**?'),
      tb({ cap: 'Bốn câu, bốn cặp nét nghĩa', pg: '43–44', head: ['Câu', 'Điều nói ra', 'Điều muốn nói', 'Kết luận'], noth: true, rows: [
        ['*The princess captures **the hearts** of the nation.*<br>Công chúa chiếm trọn trái tim cả nước.', 'trái tim<br>' + F('+organ of the human body', '+concrete'), 'tình yêu<br>' + F('+emotional experience', '+abstract'), '**hoán dụ**<br>Người dân cả nước đều yêu mến công chúa.'],
        ['*He has **a kind heart**.*<br>Anh ấy có một trái tim nhân hậu.', 'trái tim<br>' + F('+organ of the human body', '+concrete', '+part'), 'con người<br>' + F('+human', '+concrete', '+whole'), '**cải dung**<br>Anh ấy là người tốt bụng, biết lo cho người xung quanh.'],
        ['*Spare **the rod** and spoil the child.*<br>Tha roi vọt là làm hư đứa trẻ.', 'cây roi<br>' + F('+thing', '+concrete'), 'sự trừng phạt<br>' + F('+human activity', '+intention', '+abstract'), '**hoán dụ**<br>Trẻ làm sai mà không phạt thì sẽ hư.'],
        ['***All hands** on deck did help.*<br>Mọi bàn tay trên boong đều giúp sức.', 'bàn tay<br>' + F('+organ of the human body', '+concrete', '+part'), 'con người<br>' + F('+human', '+concrete', '+whole'), '**cải dung**<br>Tất cả mọi người trên boong tàu đều cố sức làm cho xong một việc.'],
      ] }),
      tip('**Tay = người làm** thì là cải dung (một phần chỉ cả người). **Tim = tình yêu**, **roi = hình phạt** thì là hoán dụ (vật cụ thể chỉ điều trừu tượng). Vì cải dung là một loại hoán dụ, khi làm bài hãy chọn **tên hẹp hơn** nếu có quan hệ bộ phận – toàn thể.', 'Trái tim và bàn tay'),
      ex({
        id: 'x1', title: 'Tự kiểm tra: giống nhau, gắn liền hay một phần?', own: 'câu hỏi thêm, ngoài sách', type: 'choice', cols: 2,
        en: 'Metaphor, metonymy or synecdoche?', vi: 'Từ in đậm là ẩn dụ, hoán dụ hay cải dung?',
        opts: ['*Metaphor*<small>ẩn dụ</small>', '*Metonymy*<small>hoán dụ</small>', '*Synecdoche*<small>cải dung</small>'],
        items: [
          { q: Q('We need some new **faces** in the team.', 'Đội cần vài gương mặt mới.'), a: 2, w: 'Gương mặt là một phần của con người, ở đây chỉ cả người: thành viên mới.' },
          { q: Q('**Downing Street** has not replied yet.', 'Phố Downing vẫn chưa trả lời.'), a: 1, w: 'Nơi làm việc của Thủ tướng Anh thay cho chính Thủ tướng và văn phòng của ông hoặc bà ấy. Nơi chốn gắn liền với người, không phải một phần của người.' },
          { q: Q('Time is **a thief**.', 'Thời gian là một tên trộm.'), a: 0, w: 'Thời gian lấy đi tuổi trẻ, sức khoẻ, giống như kẻ trộm lấy đồ. Có sự giống nhau nên là ẩn dụ.' },
          { q: Q('**The whole village** came to the wedding.', 'Cả làng tới dự đám cưới.'), a: 1, w: 'Nơi chứa thay cho người ở trong đó, kiểu (c), giống *smote the city* trong sách.' },
        ],
      }),
      sum(
        ['Metonymy borrows the name of something closely connected: sign, instrument, container, organ, material, maker.', 'Hoán dụ mượn tên của thứ gắn liền: dấu hiệu, công cụ, vật chứa, bộ phận cơ thể, chất liệu, người làm ra.'],
        ['Synecdoche is metonymy between part and whole.', 'Cải dung là hoán dụ giữa bộ phận và toàn thể.'],
        ['Metaphor rests on similarity; metonymy does not.', 'Ẩn dụ dựa vào sự giống nhau; hoán dụ thì không.'],
      ),
    ],
  });

  /* =============== 2.8.5–2.8.9 =============== */
  page({
    id: 'u2-7', nav: '2.8 (c) Khoa trương, nói giảm, nói mỉa, nói khéo, từ tượng thanh', short: '2.8 (c)', en: 'Hyperbole, litotes, irony, euphemism and onomatopoeia', vi: 'Khoa trương, nói giảm, nói mỉa, nói khéo và từ tượng thanh', pg: '44–48',
    blocks: [
      lead('One exam, three ways to complain about it. Only the volume changes.', 'Một bài thi, ba cách than. Chỉ có âm lượng thay đổi.'),
      scl({ cap: 'Vặn nhỏ, để nguyên, vặn to (câu ở giữa và câu bên trái lấy từ sách)', l: ['softer than the truth', 'nhẹ hơn sự thật'], r: ['louder than the truth', 'mạnh hơn sự thật'], items: [
        ['It wasn’t easy.', 'Không dễ đâu. (*litotes*)'], ['It was very difficult.', 'Khó lắm. (nói thẳng)', 'mid'], ['It took a million years to finish.', 'Mất cả triệu năm mới làm xong. (*hyperbole*)']] }),
      h('2.8.5', 'Hyperbole', 'Khoa trương, ngoa dụ', '44–45'),
      p('Hyperbole {/haɪˈpɜːbəli/}, also called **overstatement**, is an “exaggerated statement that is made for special effect and is not meant to be taken literally” (Crowther 1992: 446).',
        'Khoa trương (*hyperbole*, đọc là {/haɪˈpɜːbəli/}), còn gọi là *overstatement*, là lời nói phóng đại nhằm tạo hiệu quả đặc biệt, không nhằm để hiểu theo nghĩa đen (Crowther 1992: 446).'),
      sw([
        ['I’ve invited **millions of** people to my party.', 'Tôi mời cả triệu người tới dự tiệc.', 'millions of|hàng triệu', 'a lot of|rất nhiều'],
        ['She sheds **floods of tears** whenever she is upset.', 'Cứ buồn là cô ấy khóc như lũ.', 'sheds floods of tears|trút ra cả trận lũ nước mắt', 'cries a lot|khóc nhiều'],
        ['Don’t **live in such a sea of doubt**!', 'Đừng sống trong cả một biển ngờ vực như thế!', 'live in a sea of doubt|sống trong biển ngờ vực', 'be too suspicious|quá đa nghi'],
        ['**Never in a million years** will he admit defeat.', 'Một triệu năm nữa anh ta cũng không chịu nhận thua.', 'never in a million years|không, dù một triệu năm', 'never|không bao giờ'],
        ['I haven’t seen you **for ages**.', 'Lâu lắm rồi mới gặp bạn.', 'for ages|hàng bao thời đại', 'for a few weeks, a couple of months, a while|vài tuần, vài tháng, một thời gian'],
      ], { cap: 'Năm câu nói quá', pg: '45' }),
      h('2.8.6', 'Litotes', 'Nói giảm, khiêm dụ', '45'),
      p('Litotes {/laɪˈtəʊtiːz/}, also called **meiosis** {/maɪˈəʊsɪs/}, is the deliberate use of gentler, milder or weaker statements to express something in a controlled way.',
        'Nói giảm (*litotes*, đọc là {/laɪˈtəʊtiːz/}), còn gọi là *meiosis* {/maɪˈəʊsɪs/}, là cố ý dùng lời nhẹ nhàng, dịu hơn, yếu hơn để diễn đạt một cách có kiềm chế.'),
      sw([
        ['I **don’t think I would agree** with you.', 'Tôi không nghĩ là tôi sẽ đồng ý với bạn.', 'don’t think I would agree|không nghĩ là sẽ đồng ý', 'I disagree with you.|Tôi không đồng ý với bạn.'],
        ['I am afraid that **no passenger** is allowed to smoke in here.', 'Tôi e rằng không hành khách nào được phép hút thuốc ở đây.', 'no passenger|không hành khách nào', 'You are not allowed to smoke in here.|Anh không được hút thuốc ở đây.'],
      ], { cap: 'Nói nhẹ cho dễ nghe', pg: '45' }),
      p('Very often litotes is an “ironical understatement, especially using a negative to emphasize the contrary” (Crowther 1992: 527): we deny the opposite in order to stress the point.',
        'Rất thường khi, nói giảm là **nói giảm để mỉa mai hoặc nhấn mạnh** (*ironical understatement*), nhất là dùng dạng phủ định để làm nổi bật điều ngược lại (Crowther 1992: 527).'),
      sw([
        ['It’s **not bad**.', 'Không tệ.', 'not bad|không tệ', 'It is fine.|Tốt đấy chứ.'],
        ['It **wasn’t easy**.', 'Chẳng dễ chút nào.', 'wasn’t easy|không dễ', 'It was very difficult.|Rất khó.'],
        ['Always remember that she is **no fool**.', 'Hãy luôn nhớ rằng bà ấy không ngốc đâu.', 'no fool|không phải kẻ ngốc', 'She is worldly-wise, in fact.|Thật ra bà ấy rất từng trải.'],
        ['Jim was **rather upset** when he again failed in the final exam.', 'Jim hơi buồn khi lại trượt kỳ thi cuối khoá.', 'rather upset|hơi buồn', 'very upset|rất buồn'],
      ], { cap: 'Nói nhẹ để nhấn mạnh', pg: '45' }),
      h('2.8.7', 'Irony', 'Nói mỉa', '46'),
      p('Irony is the “expression of one’s meaning by saying the direct opposite of one’s thoughts in order to be emphatic, amusing, sarcastic, etc.” (Crowther 1992: 479).',
        'Nói mỉa là nói **ngược hẳn** điều mình nghĩ, để nhấn mạnh, gây cười, châm biếm… (Crowther 1992: 479).'),
      sw([
        ['What a **lovely** day it was! Everything I had went wrong.', 'Đúng là một ngày tuyệt vời! Việc gì của tôi cũng hỏng.', 'a lovely day|một ngày tuyệt vời', 'an awful day|một ngày tồi tệ'],
        ['He is so **intelligent** that no examiner has agreed to pass him so far.', 'Cậu ấy thông minh tới mức tới giờ chưa giám khảo nào chịu cho đỗ.', 'so intelligent|thông minh đến thế', 'not intelligent at all|chẳng thông minh chút nào'],
        ['He is **lucky** to have such an ugly and awkward wife.', 'Anh ta thật may mắn mới có được cô vợ vừa xấu vừa vụng như thế.', 'lucky|may mắn', 'unlucky|không may'],
        ['She is extremely **unlucky** to be born in such a prosperous family in a developed European country.', 'Cô ấy cực kỳ bất hạnh vì sinh ra trong một gia đình giàu có đến thế, ở một nước châu Âu phát triển.', 'extremely unlucky|cực kỳ bất hạnh', 'very lucky|rất may mắn'],
        ['Your plan is **really tricky**. The other team will figure it out in about one play.', 'Kế hoạch của cậu hiểm thật đấy. Đội kia chỉ cần chừng một pha bóng là đoán ra.', 'really tricky|rất hiểm hóc', 'far too simple|quá đơn giản'],
      ], { cap: 'Năm câu nói mỉa (sách chỉ in câu, cột “muốn nói” do trang này viết)', pg: '46' }),
      tip('**Nói giảm** đi cùng hướng với sự thật nhưng nhẹ hơn: *not easy* vẫn là khó. **Nói mỉa** quay ngược hướng: *lovely day* thật ra là ngày tồi tệ. Manh mối của lời mỉa nằm ở câu đi kèm: *Everything I had went wrong*.', 'Nhẹ hơn hay ngược lại?'),

      h('2.8.8', 'Euphemism', 'Nói khéo, uyển ngữ', '46–48'),
      p('Euphemism {/ˈjuːfəmɪzəm/} is “the use of pleasant, mild or indirect words or phrases in place of more accurate or direct ones” (Crowther 1992: 305).',
        'Nói khéo (*euphemism*, đọc là {/ˈjuːfəmɪzəm/}) là dùng lời dễ nghe, nhẹ nhàng hoặc gián tiếp thay cho lời chính xác hơn hoặc thẳng hơn (Crowther 1992: 305).', '46'),
      sw([
        ['', '', 'funeral directors|giám đốc tang lễ', 'morticians, undertakers|người làm nghề mai táng'],
        ['', '', 'a sanitation engineer|kỹ sư vệ sinh', 'a garbage man|người thu gom rác'],
        ['He **passed away**.', 'Ông ấy đã ra đi.', 'pass away|ra đi, qua đời', 'die|chết'],
        ['He was **his Majesty’s guest** for two years.', 'Ông ấy làm khách của Đức vua hai năm.', 'his Majesty’s guest|khách của Đức vua', 'in jail|ở tù'],
      ], { cap: 'Nói khéo, nghĩ thẳng', pg: '46, 48' }),
      h3('2.8.8.2', 'Taboo words and euphemisms', 'Từ kiêng kỵ và uyển ngữ', '46–47'),
      p('A **taboo word**, a “dirty” word, refers to an act or behaviour that a society, a culture or a speech community avoids mentioning. A **euphemism** replaces it, or lets us get round a frightening or unpleasant subject. The two have the **same denotation** but different connotations: the taboo word is negative, its euphemism positive.',
        '**Từ kiêng kỵ** (*taboo word*) là từ chỉ hành vi mà một xã hội, một nền văn hoá hay một cộng đồng ngôn ngữ tránh nhắc tới. **Uyển ngữ** thay thế nó, hoặc giúp ta tránh một đề tài đáng sợ, khó chịu. Hai từ **cùng nghĩa sở thị** nhưng khác nghĩa liên tưởng: từ kiêng kỵ thì xấu, uyển ngữ thì tốt.'),
      tb({ cap: 'Mười bảy cặp trong sách', pg: '47', head: ['Uyển ngữ', 'Từ kiêng kỵ hoặc nói thẳng', 'Cùng chỉ'], cls: 'symt', noth: true, rows: [
        ['*social disease* bệnh xã hội', '*syphilis* giang mai', 'một bệnh lây qua đường tình dục'],
        ['*criminal assault* hành hung', '*rape* hiếp dâm', 'tội xâm hại tình dục'],
        ['*handicapped* khuyết tật', '*crippled* què quặt', 'người khuyết tật vận động'],
        ['*mentally ill* mắc bệnh tâm thần', '*insane* điên', 'người có bệnh tâm thần'],
        ['*underprivileged* chịu thiệt thòi', '*poor* nghèo', 'người nghèo'],
        ['*developing, less developed (country)* đang phát triển, kém phát triển', '*poor (country)* nghèo', 'nước nghèo'],
        ['*(more) developed (country)* (đã) phát triển', '*rich (country)* giàu', 'nước giàu'],
        ['*senior citizens* người cao tuổi', '*the aged* người già', 'người nhiều tuổi'],
        ['*laid to rest* đưa về nơi an nghỉ', '*buried* chôn', 'việc mai táng'],
        ['*perspiration* mồ hôi (trang trọng)', '*sweat* mồ hôi', 'mồ hôi'],
        ['*intoxicated* quá chén', '*drunk* say rượu', 'tình trạng say'],
        ['*abdomen* vùng bụng', '*belly* cái bụng', 'bụng'],
        ['*odour* mùi', '*stink, smell* mùi thối, mùi hôi', 'mùi khó ngửi'],
        ['*expectorate* khạc đờm (từ y khoa)', '*spit* nhổ', 'việc khạc nhổ'],
        ['*retarded, unusual* chậm phát triển, khác thường', '*mentally defective* thiểu năng', 'người khuyết tật trí tuệ'],
        ['*hard of hearing* nghễnh ngãng', '*deaf* điếc', 'người nghe kém hoặc không nghe được'],
        ['*love child* đứa con của tình yêu', '*bastard* con hoang', 'con ngoài giá thú'],
      ] }),
      more('Uyển ngữ không trẻ mãi. Dùng lâu, nó nhiễm luôn sắc thái xấu của từ nó thay thế, rồi người ta lại phải tìm từ mới. Steven Pinker (1994) gọi đó là *euphemism treadmill* ‘cối xay uyển ngữ’. Hai từ trong bảng đã đi hết vòng ấy: ngày nay *handicapped* và nhất là *retarded* bị coi là xúc phạm. Hãy dùng *disabled people*, *people with intellectual disabilities*. Riêng *deaf* thì không cần tránh: Hiệp hội Người điếc Quốc gia Hoa Kỳ (NAD) khuyên dùng chính hai từ *deaf* và *hard of hearing*.', { title: 'Khi uyển ngữ già đi', src: '[Pacific Standard, về từ ngữ chỉ khuyết tật trí tuệ](https://psmag.com/social-justice/theres-a-name-for-how-our-language-evolves-when-it-acquires-negative-connotations/); [Wiktionary, *euphemism treadmill*](https://en.wiktionary.org/wiki/euphemism_treadmill); [NAD](https://nad.org/?p=4373)' }),

      h('2.8.9', 'Onomatopoeia', 'Từ tượng thanh', '48'),
      p('Onomatopoeia {/ˌɒnəˌmætəˈpiːə/} is the imitation of natural sounds by words or groups of words. The book separates true onomatopoeic words from **semi-onomatopoeia**.',
        'Từ tượng thanh (*onomatopoeia*, đọc là {/ˌɒnəˌmætəˈpiːə/}) là từ hoặc nhóm từ bắt chước âm thanh tự nhiên. Sách phân biệt từ tượng thanh thật sự với **từ bán tượng thanh** (*semi-onomatopoeia*).'),
      voc('Từ tượng thanh: *hiss, cuckoo, thud, moo, baa, hush, pop*', [
        'hiss|hɪs|v, n|to make a sound like a long s|kêu xì xì, tiếng rít',
        'cuckoo|ˈkʊkuː|n|a bird named after its call|chim cúc cu',
        'thud|θʌd|n|the dull sound of something heavy falling|tiếng uỵch, tiếng thịch',
        'moo|muː|v, n|to make the sound of a cow|(bò) kêu ụm bò',
        'baa|bɑː|v, n|to make the sound of a sheep|(cừu) kêu be be',
        'hush|hʌʃ|v, n|to become quiet, to make someone quiet|suỵt, im lặng',
        'pop|pɒp|v, n|a short sharp explosive sound|tiếng bốp, tiếng nổ nhỏ',
      ], true),
      voc('Từ bán tượng thanh: *growl, splash, crackle*', [
        'growl|ɡraʊl|v, n|to make a low threatening sound|gầm gừ',
        'splash|splæʃ|v, n|the sound of something hitting water|tiếng nước bắn tung toé',
        'crackle|ˈkrækl|v, n|to make small cracking sounds, like dry sticks burning|kêu lách tách, tanh tách',
      ], true),
      ul(
        ['She is always **squeaking** and **squawking**.', 'Cô ấy lúc nào cũng the thé, quang quác.'],
        ['We could hear the enemy guns **booming** (away) in the distance.', 'Chúng tôi nghe súng địch nổ ầm ầm đằng xa.'],
        ['He felt **a tap** on his shoulder.', 'Anh ấy thấy có ai vỗ nhẹ lên vai mình.'],
        ['Rain was **dripping** down from the trees. Its steady **drip** kept me awake all night long.', 'Mưa nhỏ tí tách từ trên cây. Tiếng tí tách đều đều làm tôi thức trắng đêm.'],
      ),
      more('Con gà trống ở đâu cũng gáy như nhau, vậy mà mỗi thứ tiếng nghe một kiểu:<br>gà trống: *cock-a-doodle-doo*, ~ò ó o~ · chó: *woof*, ~gâu gâu~ · lợn: *oink*, ~ủn ỉn~ · vịt: *quack*, ~cạp cạp~<br>Từ tượng thanh cũng phải dùng những âm có sẵn của từng ngôn ngữ, nên chúng chỉ **gần giống** âm thanh thật.', { title: 'Tiếng gà bằng hai thứ tiếng' }),
      more('Đề cương ôn thi in trong cuốn Cú pháp học ([mục 4 trang Đề cương](#syntax-plan-h4)) còn hỏi ba phép lặp âm mà cả hai cuốn đều không giảng:<br>**1.** *Alliteration* ‘điệp phụ âm đầu’: lặp **phụ âm đầu** của những âm tiết được nhấn. *Peter Piper picked a peck of pickled peppers* lặp {/p/}. Từ láy tiếng Việt cũng hay lặp kiểu này: ~lấp lánh, lung linh~.<br>**2.** *Assonance* ‘điệp nguyên âm’: lặp **nguyên âm**, còn phụ âm thì khác nhau. *Late* và *make* cùng có {/eɪ/}.<br>**3.** *Consonance* ‘điệp phụ âm’: lặp **phụ âm**, hay gặp ở cuối từ, còn nguyên âm thì khác nhau. *Thick sock* lặp {/k/}.<br>Cả ba đều tính theo **âm**, không theo chữ: *city* và *cat* cùng viết chữ *c* nhưng không lặp âm nào ở đầu. Để khỏi lẫn hai tên sau, nhớ rằng *consonance* trông giống *consonant* ‘phụ âm’.', { title: 'Ba phép lặp âm có trong đề cương ôn thi', src: '[Poetry Foundation, *Alliteration*](https://www.poetryfoundation.org/education/glossary/alliteration), [YourDictionary, *Assonance*](https://www.yourdictionary.com/assonance), [Vocabulary.com, *Consonance*](https://www.vocabulary.com/dictionary/consonance)' }),
      sum(
        ['Hyperbole says more than the truth, litotes says less, irony says the opposite.', 'Khoa trương nói hơn sự thật, nói giảm nói kém sự thật, nói mỉa nói ngược sự thật.'],
        ['Euphemism keeps the denotation and replaces a negative connotation with a pleasant one.', 'Uyển ngữ giữ nghĩa sở thị, chỉ thay nghĩa liên tưởng xấu bằng nghĩa liên tưởng dễ chịu.'],
        ['Onomatopoeia imitates sounds.', 'Từ tượng thanh bắt chước âm thanh.'],
      ),
      p('Ready? [Exercise 8](#sem-u2-8) mixes all the figures in fifty sentences.', 'Sẵn sàng chưa? [Bài tập 8](#sem-u2-8) trộn mọi hình thái tu từ trong năm mươi câu.'),
    ],
  });
})();
