/* Section 2: Word meaning (5). Mục 2.9 Hyponymy và 2.10 Synonymy (tr. 57–67), bài tập 9–12 */
(function () {
  const { p, lead, h, h3, cards, tip, more, fix, ul, tb, q, w, sum, eq, ex, hy, voc, html, nst } = LX.B;
  const page = (o) => LX.page('sem', { unit: 'u2', crumb: 'Section 2. Nghĩa của từ', ...o });
  const Q = LX.qs, E = '…|còn nữa';
  const ENTITY = ['physical entity|thực thể vật chất', 'plant|thực vật',
    ['animal|động vật', 'fish|cá',
      ['bird|chim', 'sparrow|chim sẻ', 'hawk|diều hâu', 'crow|quạ', ['fowl|gia cầm', 'chicken|gà', 'turkey|gà tây', 'quail|chim cút', E], E],
      'insect|côn trùng', 'bug|bọ', 'reptile|bò sát',
      ['mammal|thú', 'human|con người', ['animal (beast)|con vật', 'dog|chó', 'cat|mèo', 'cow|bò', E]], E],
    'rock|đá'];

  /* =============== 2.9 =============== */
  page({
    id: 'u2-9', nav: '2.9 Quan hệ bao nghĩa', short: '2.9', en: 'Hyponymy', vi: 'Quan hệ bao nghĩa', pg: '57–62',
    blocks: [
      lead('Every rose is a flower. Not every flower is a rose.', 'Hoa hồng nào cũng là hoa. Nhưng hoa thì chưa chắc là hoa hồng.'),
      h('2.9.1', 'Definition', 'Định nghĩa', '57'),
      p('Hyponymy {/haɪˈpɒnəmi/} is a relation in which the referent of one word is **totally included** in the referent of another. It links each “lower” word, a **hyponym**, with the “higher” word above it, the **superordinate**.',
        'Quan hệ bao nghĩa (*hyponymy*, đọc là {/haɪˈpɒnəmi/}) là quan hệ trong đó vật sở chỉ của từ này **nằm trọn** trong vật sở chỉ của từ kia. Nó nối mỗi từ “ở dưới” (**hạ danh**) với từ “ở trên” (**thượng danh**).'),
      hy(['cook|nấu', 'grill|nướng vỉ', 'toast|nướng bánh mì', 'boil|luộc', ['fry|rán', 'stir-fry|xào', 'sauté|áp chảo', 'deep-fry|chiên ngập dầu'], 'roast|quay', 'bake|nướng lò', 'smoke|hun khói', E], { cap: 'Các cách nấu', pg: '57' }),
      voc('Ba cách *fry* khác nhau ở chỗ nào? (chú thích 24)', [
        'stir-fry|ˈstɜːfraɪ|v|to fry vegetables, meat, etc. for a short time in very hot oil while stirring them|xào nhanh trong dầu rất nóng, vừa rán vừa đảo',
        'sauté|ˈsəʊteɪ|v|to fry food quickly in a little fat|áp chảo nhanh với ít mỡ',
        'deep-fry|ˌdiːpˈfraɪ|v|to fry food quickly in hot fat that completely covers it|chiên nhanh, mỡ nóng ngập kín thức ăn',
      ]),
      h('2.9.2', 'Hyponym or superordinate?', 'Hạ danh hay thượng danh?', '57–59'),
      cards([
        { ic: 'arrow-up', en: 'Superordinate', vi: 'Thượng danh', body: ['A word whose referent **covers all the referents** of its hyponyms. Also called *hyper(o)nym* or *generic lexical item*. The prefix *hyper-* means ‘over’.', 'Từ có vật sở chỉ **bao trùm** vật sở chỉ của mọi hạ danh. Còn gọi là *hyper(o)nym* hoặc từ chỉ loại chung. Tiền tố *hyper-* nghĩa là ‘ở trên’.'], ex: '*plant* thực vật' },
        { ic: 'arrow-down', en: 'Hyponym', vi: 'Hạ danh', body: ['A word “whose referent is totally included in the referent of another word” (Finegan 1994: 165). Also called *subordinate* or *specific lexical item*. The prefix *hypo-* means ‘below’.', 'Từ có vật sở chỉ **nằm trọn** trong vật sở chỉ của một từ khác (Finegan 1994: 165). Còn gọi là *subordinate* hoặc từ chỉ loại riêng. Tiền tố *hypo-* nghĩa là ‘ở dưới’.'], ex: '*tree* cây thân gỗ' },
      ], { min: 280 }),
      hy(['plant|thực vật', 'tree|cây thân gỗ', 'bush (shrub)|cây bụi', 'flowering plant|cây có hoa', 'moss|rêu', 'grass|cỏ', E], { cap: 'Một tầng', pg: '58' }),
      hy(['colour|màu', ['blue|xanh dương', 'turquoise|xanh ngọc lam', 'aquamarine|xanh biển nhạt', 'royal blue|xanh hoàng gia'], 'red|đỏ', 'yellow|vàng', 'green|xanh lá', 'black|đen', E], { cap: 'Hai tầng', pg: '58' }),
      p('Hyponyms often exist at **more than one level**. *Blue* plays both roles at once: it is the superordinate of *turquoise* (greenish blue), *aquamarine* (bluish green) and *royal blue* (deep bright blue), and at the same time a hyponym of *colour*. A word exactly one step down is an **immediate hyponym** (Palmer 1981: 87): *turquoise* is an immediate hyponym of *blue*, and *blue* an immediate hyponym of *colour*. Step by step we get a **hierarchy**.',
        'Hạ danh thường có **nhiều tầng**. *Blue* đóng hai vai cùng lúc: nó là thượng danh của *turquoise* (xanh ngả lục), *aquamarine* (lục ngả xanh) và *royal blue* (xanh đậm, tươi), đồng thời là hạ danh của *colour*. Từ nằm ngay dưới một bậc gọi là **hạ danh trực tiếp** (*immediate hyponym*, Palmer 1981: 87): *turquoise* là hạ danh trực tiếp của *blue*, còn *blue* là hạ danh trực tiếp của *colour*. Cứ thế, các từ xếp thành một **hệ thống thứ bậc**.', '58–59'),
      w('hypo', { title: 'Bấm vào một từ để xem nó đứng ở đâu', sub: 'Sơ đồ *physical entity* của sách (tr. 59). Viền vàng là các hạ danh, viền xanh là các thượng danh của từ bạn chọn.', root: ENTITY }),
      p('Notice that *animal* appears **twice**. English speakers use it for two different referents: animals as distinct from plants and rocks, and animals (usually mammals other than humans, *beasts*) as distinct from humans.',
        'Để ý từ *animal* có mặt **hai lần**. Người nói tiếng Anh dùng nó cho hai loại vật sở chỉ: động vật, phân biệt với thực vật và đá; và con vật (thường là thú, trừ con người, tức *beast*), phân biệt với con người.', '59'),

      h('2.9.3', 'Hyponymy and inclusion', 'Bao nghĩa và sự bao gồm', '59'),
      p('Palmer (1981: 85) explains hyponymy through the notion of **inclusion**: *tulip* and *rose* are included in *flower*, *lion* and *elephant* in *mammal* (or perhaps *animal*), *scarlet* in *red*.',
        'Palmer (1981: 85) giải thích quan hệ bao nghĩa bằng khái niệm **bao gồm** (*inclusion*): *tulip* và *rose* nằm trong *flower*, *lion* và *elephant* nằm trong *mammal* (hoặc có thể là *animal*), *scarlet* nằm trong *red*.'),
      nst([
        ['flower', 'hoa', ['tulip', 'uất kim hương'], ['rose', 'hoa hồng']],
        ['mammal', 'thú', ['lion', 'sư tử'], ['elephant', 'voi']],
        ['red', 'đỏ', ['scarlet', 'đỏ tươi']],
      ]),
      q('Inclusion is thus a matter of class membership.', 'Palmer (1981: 85)', 'Vậy bao gồm là chuyện phần tử thuộc về lớp.'),
      tip('Đặt vào khuôn **“An X is a kind of Y”** ‘X là một loại Y’. Nói xuôi được mà nói ngược không được thì X là hạ danh, Y là thượng danh: *A tulip is a kind of flower*, nhưng {*}*A flower is a kind of tulip*. Với động từ, dùng khuôn *To X is to Y in a certain way*: *To fry is to cook in a certain way*.', 'Câu thử ba giây'),
      tip('Càng xuống dưới, từ càng **nhiều nét nghĩa** mà càng **ít sự vật**. *Stallion* có đủ nét của *horse*, thêm nét [+male]; nhưng số ngựa đực thì ít hơn số ngựa.', 'Hai chiều ngược nhau'),

      ex({
        id: 'e9', no: 9, pg: '60', key: 'trang 191', type: 'pick',
        en: 'Each of the following sentences presents a pair of words. Which of them is a superordinate and which, a hyponym?', vi: 'Mỗi câu sau có một cặp từ. Từ nào là thượng danh, từ nào là hạ danh? Hãy bấm vào **thượng danh**.',
        items: [
          { q: Q('She reads **books** all day – mostly **novels**.', 'Cô ấy đọc sách cả ngày, chủ yếu là tiểu thuyết.'), pc: ['books', 'novels'], a: 0, w: 'Thượng danh: *books*. Hạ danh: *novels*. Tiểu thuyết là một loại sách; chữ *mostly* cho thấy cô ấy còn đọc loại sách khác.' },
          { q: Q('A **crocodile** is a **reptile**.', 'Cá sấu là loài bò sát.'), pc: ['crocodile', 'reptile'], a: 1, w: 'Thượng danh: *reptile*. Hạ danh: *crocodile*. Khuôn *An X is a Y* luôn đưa hạ danh lên trước. Tên tiếng Việt có chữ ~cá~, nhưng cá sấu không phải là cá.' },
          { q: Q('There’s no **flower** more beautiful than a **tulip**.', 'Không loài hoa nào đẹp hơn hoa uất kim hương.'), pc: ['flower', 'tulip'], a: 0, w: 'Thượng danh: *flower*. Hạ danh: *tulip*. Uất kim hương là một loại hoa.' },
          { q: Q('He likes all **vegetables** except **carrots**.', 'Anh ấy thích mọi thứ rau củ, trừ cà rốt.'), pc: ['vegetables', 'carrots'], a: 0, w: 'Thượng danh: *vegetables*. Hạ danh: *carrots*. Muốn “trừ” cà rốt ra thì cà rốt phải nằm trong rau củ.' },
        ],
      }),
      ex({
        id: 'e10', no: 10, pg: '60–62', key: 'trang 191–194', type: 'open',
        en: 'Draw a chart to show the relationship between a superordinate and a hyponym.', vi: 'Vẽ sơ đồ cho thấy quan hệ giữa thượng danh và hạ danh.',
        note: 'Vẽ ra giấy trước, rồi mở sơ đồ của sách để so. Sơ đồ của bạn có thể thêm hoặc bớt nhánh; điều quan trọng là **đường đi từ thượng danh xuống hạ danh** không sót tầng nào.',
        items: [
          { q: '*luggage* ‘hành lý’ và *suitcase* ‘va li’', a: '*luggage → suitcase*', w: 'Một bậc: va li là một loại hành lý. *Suitcase* là hạ danh trực tiếp của *luggage*.', hy: ['luggage|hành lý', 'suitcase|va li', 'briefcase|cặp tài liệu', 'handbag (purse)|túi xách tay', 'trunk|hòm, rương', 'rucksack (backpack)|ba lô', E] },
          { q: '*green vegetable* ‘rau xanh’ và *bean* ‘đậu’', a: '*green vegetable → bean*', w: 'Một bậc: đậu là một loại rau xanh, ngang hàng với bắp cải, xà lách, bông cải xanh. Chúng là những hạ danh cùng cấp, có chung thượng danh *green vegetable*.', hy: ['green vegetable|rau xanh', 'cabbage|bắp cải', 'lettuce|xà lách', 'Brussels sprout|cải Brussels', 'bean|đậu', 'broccoli|bông cải xanh', E] },
          { q: '*animal* ‘động vật’ và *foal* ‘ngựa con’', a: '*animal → mammal → animal (beast) → horse → foal*', w: 'Bốn bậc. *Foal* là hạ danh trực tiếp của *horse*, và là hạ danh (không trực tiếp) của mọi từ phía trên. Từ *animal* xuất hiện hai lần với hai nghĩa, như ở mục 2.9.2.', hy: ['animal|động vật', 'fish|cá', 'bird|chim', 'insect|côn trùng', 'bug|bọ', ['mammal|thú', 'human|con người', ['animal (beast)|con vật', 'dog|chó', ['horse|ngựa', 'stallion|ngựa đực', 'mare|ngựa cái', 'foal|ngựa con'], 'sheep|cừu', E]], 'reptile|bò sát', E] },
          { q: '*animal* ‘động vật’ và *child* ‘đứa trẻ’', a: '*animal → mammal → human → child*', w: 'Ba bậc. Ở câu này phải rẽ sang nhánh *human* chứ không phải *animal (beast)*.', hy: ['animal|động vật', 'fish|cá', 'bird|chim', 'insect|côn trùng', 'bug|bọ', ['mammal|thú', ['human|con người', 'man|đàn ông', 'woman|phụ nữ', 'child|trẻ em'], 'animal (beast)|con vật'], 'reptile|bò sát', E] },
          { q: '*fowl* ‘gia cầm’ và *rooster* ‘gà trống’', a: '*fowl → chicken → rooster*', w: 'Hai bậc. Gà trống là *rooster* trong tiếng Anh Mỹ, *cock* trong tiếng Anh Anh.', hy: ['fowl|gia cầm', 'turkey|gà tây', ['chicken|gà', 'rooster (cock)|gà trống', 'hen|gà mái', 'chick|gà con'], 'goose|ngỗng', 'duck|vịt', E] },
          { q: '*plant* ‘thực vật’ và *coconut* ‘dừa’', a: '*plant → tree → palm → coconut*', w: 'Ba bậc. Dừa, cau và cây cho bột sago đều thuộc họ cọ (*palm*). Sách in *betle nut*; dạng thường gặp là *betel nut*.', hy: ['plant|thực vật', 'flowering plant|cây có hoa', 'bush, shrub|cây bụi', ['tree|cây thân gỗ', 'pine|thông', ['palm|cọ', 'coconut|dừa', 'betel nut|cau', 'sago|cọ lấy bột sago', E], 'gum|bạch đàn', E], 'moss|rêu', 'grass|cỏ', E] },
          { q: '*plant* ‘thực vật’ và *rose* ‘hoa hồng’', a: '*plant → flowering plant → rose*', w: 'Hai bậc: hoa hồng là một loại cây có hoa, cây có hoa là một loại thực vật.', hy: ['plant|thực vật', 'tree|cây thân gỗ', 'bush, shrub|cây bụi', ['flowering plant|cây có hoa', 'lily|hoa loa kèn', 'daisy|cúc dại', 'violet|hoa violet', 'tulip|uất kim hương', 'rose|hoa hồng', E], 'moss|rêu', 'grass|cỏ', E] },
          { q: '*vocal organ* ‘cơ quan phát âm’ và *tongue tip* ‘đầu lưỡi’', a: '*vocal organ → tongue → tongue tip*', w: 'Hai bậc, theo sơ đồ của sách. Xem thêm ghi chú “Loại của hay phần của?” ngay dưới bài này.', hy: ['vocal organ|cơ quan phát âm', 'lip|môi', ['tongue|lưỡi', 'tongue tip|đầu lưỡi', 'tongue blade|phiến lưỡi', 'tongue front|mặt lưỡi trước', 'tongue back|mặt lưỡi sau', 'tongue root|gốc lưỡi'], 'nose|mũi', 'larynx|thanh quản', 'lower jaw|hàm dưới', E] },
          { q: '*head* ‘đầu’ và *eyelash* ‘lông mi’', a: '*head → face → eye → eyelash*', w: 'Ba bậc, theo sơ đồ của sách. Ở đây, đi xuống một bậc là đi vào một **bộ phận** nhỏ hơn.', hy: ['head|đầu', ['face|mặt', 'mouth|miệng', 'nose|mũi', ['eye|mắt', 'eyeball|nhãn cầu', 'eyehole|hốc mắt', 'eyelash|lông mi', 'eyelid|mí mắt', 'pupil|con ngươi', E], 'cheek|má', 'forehead|trán', 'chin|cằm', E], 'hair|tóc', 'skull|hộp sọ', 'brain|não', E] },
          { q: '*furniture* ‘đồ đạc’ và *dressing table* ‘bàn trang điểm’', a: '*furniture → storage → dressing table*', w: 'Hai bậc. Sách xếp bàn trang điểm vào nhóm đồ **để chứa** (*storage*) vì nó có ngăn kéo. Bạn xếp vào nhóm *table* cũng có lý, miễn là giải thích được.', hy: ['furniture|đồ đạc', 'seat|đồ để ngồi', 'table|bàn', 'bed|giường', ['storage|đồ để chứa', 'wardrobe|tủ quần áo', 'dressing table|bàn trang điểm', 'chest of drawers|tủ ngăn kéo', 'writing desk|bàn viết', 'Welsh dresser|tủ bày bát đĩa', E]] },
          { q: '*vehicle* ‘xe cộ’ và *convertible* ‘xe mui trần’', a: '*vehicle → car → convertible*', w: 'Hai bậc. *Truck* (Mỹ) và *lorry* (Anh) cùng chỉ xe tải, nên trong một sơ đồ chặt chẽ chỉ cần một trong hai.', hy: ['vehicle|xe cộ', 'bus|xe buýt', 'truck|xe tải (Mỹ)', ['car|ô tô con', 'hardtop|xe mui cứng', 'convertible|xe mui trần', 'sports car|xe thể thao', E], 'lorry|xe tải (Anh)', 'bicycle|xe đạp', 'train|tàu hoả', E] },
          { q: '*vocalize* ‘phát ra tiếng’ và *croon* ‘hát khe khẽ’', a: '*vocalize → sing → croon*', w: 'Hai bậc. Đây là động từ, nên đọc sơ đồ theo khuôn: *to croon is to sing in a certain way* ‘hát khe khẽ là hát theo một cách nào đó’.', hy: ['vocalize|phát ra tiếng', 'speak|nói', 'read aloud|đọc to', ['sing|hát', 'croon|hát khe khẽ, êm dịu', 'yodel|hát kiểu yodel', 'hum|ngân nga', E], 'articulate|phát âm rõ', E] },
        ],
      }),
      voc('Động từ trong câu 12 (chú thích 15–16, tr. 194)', [
        'vocalize|ˈvəʊkəlaɪz|v|to say or sing sounds or words; to utter|phát ra âm thanh hoặc lời',
        'croon|kruːn|v|to sing or say something softly and gently|hát hoặc nói khe khẽ, êm dịu|*croon a sentimental tune* hát khe khẽ một điệu nhạc tình cảm · *croon soothingly to a child* ru đứa bé nhè nhẹ',
        'yodel|ˈjəʊdl|v|to sing with frequent changes from the normal voice to high falsetto notes, in the traditional Swiss manner|hát kiểu Thuỵ Sĩ, đổi liên tục giữa giọng thường và giọng gió cao',
        'hum|hʌm|v|to sing a tune with closed lips|ngân nga, miệng khép|*I don’t know the words of the song but I can hum it to you.* Tôi không thuộc lời bài hát, nhưng ngân nga cho bạn nghe thì được.',
      ]),
      more('Câu 8 và câu 9 khác với các câu còn lại. Lông mi không phải là **một loại** mắt; nó là **một phần** của mắt. Quan hệ bộ phận – toàn thể này có tên riêng là *meronymy*. Cách thử: *An eyelash is a **part of** the eye* thì đúng, còn {*}*An eyelash is a **kind of** eye* thì sai. Làm bài theo sách, bạn vẫn vẽ như trên; nhưng nên biết rằng nhiều tài liệu tách hai quan hệ này ra.', { title: 'Loại của hay phần của?', src: '[Wikipedia, *Meronymy and holonymy*](https://en.wikipedia.org/wiki/Meronymy_and_holonymy)' }),
      sum(
        ['Hyponymy is “kind of”: the lower word (hyponym) is totally included in the higher one (superordinate).', 'Bao nghĩa là quan hệ “một loại của”: từ ở dưới (hạ danh) nằm trọn trong từ ở trên (thượng danh).'],
        ['One word can be a hyponym and a superordinate at the same time.', 'Một từ có thể vừa là hạ danh vừa là thượng danh.'],
        ['One step down makes an immediate hyponym.', 'Xuống đúng một bậc là hạ danh trực tiếp.'],
      ),
    ],
  });

  /* =============== 2.10 =============== */
  const yes = '<b class="yy">✓</b>', no = '<b class="nn">✗</b>';
  page({
    id: 'u2-10', nav: '2.10 Đồng nghĩa', short: '2.10', en: 'Synonymy', vi: 'Quan hệ đồng nghĩa', pg: '63–67',
    blocks: [
      lead('English has at least four words for a film. No two of them feel quite the same.', 'Tiếng Anh có ít nhất bốn từ chỉ phim. Chẳng hai từ nào cho cảm giác giống hệt nhau.'),
      h('2.10.1', 'Definition', 'Định nghĩa', '63'),
      p('Synonymy {/sɪˈnɒnəmi/} is a relation in which words have **different forms**, both written and spoken, but **the same or nearly the same meaning**.',
        'Đồng nghĩa (*synonymy*, đọc là {/sɪˈnɒnəmi/}) là quan hệ giữa những từ **khác nhau về hình thức**, cả chữ viết lẫn âm thanh, nhưng **nghĩa giống nhau hoặc gần giống nhau**.'),
      tb({ head: ['Các từ đồng nghĩa', 'Nghĩa chung'], pg: '63', cap: 'Hai ví dụ', cls: 'stk', rows: [
        ['*hide, conceal*', '*keep somebody or something from being seen or known about*<br>giấu, không cho ai thấy hoặc biết'],
        ['*kind, type, sort, variety*', '*a group having similar characteristics*<br>loại: một nhóm có đặc điểm giống nhau'],
      ] }),

      h('2.10.2', 'True synonymy and partial synonymy', 'Đồng nghĩa toàn phần và đồng nghĩa bộ phận', '63–65'),
      h3('2.10.2.1', 'True synonymy is rare', 'Đồng nghĩa toàn phần rất hiếm', '63–64'),
      p('There are few **true synonyms** in any language. *Movie*, *film*, *flick* and *motion picture* refer to the same things in the real world, so they share a **denotation**. What differs is their **connotation**.',
        'Trong ngôn ngữ nào cũng ít có **từ đồng nghĩa toàn phần** (*true synonyms*). *Movie*, *film*, *flick* và *motion picture* cùng chỉ một loại sự vật ngoài đời, tức là chung **nghĩa sở thị**. Chúng khác nhau ở **nghĩa liên tưởng**.'),
      cards([
        { ic: 'landmark', en: 'movie', vi: 'nghe ra tiếng Anh Mỹ', body: ['strikes you as American', 'gợi cảm giác Mỹ'] },
        { ic: 'crown', en: 'film', vi: 'nghe ra tiếng Anh Anh', body: ['strikes you as British, or as suitable for classics and art movies', 'gợi cảm giác Anh, hoặc hợp với phim kinh điển, phim nghệ thuật'] },
        { ic: 'smile', en: 'flick', vi: 'rất thân mật', body: ['used chiefly in very informal contexts; now dated', 'chủ yếu dùng khi nói chuyện suồng sã; nay đã hơi cũ'] },
        { ic: 'history', en: 'motion picture', vi: 'cổ kính', body: ['quaintly outdated, a term from the 1930s or 1940s', 'lỗi thời một cách ngồ ngộ, như từ của thập niên 1930, 1940'] },
      ], { min: 210 }),
      p('*Fast*, *quick* and *rapid* look like perfect synonyms as long as we talk about running. Try them elsewhere and they part company.', '*Fast*, *quick* và *rapid* trông như đồng nghĩa hoàn toàn, miễn là đang nói chuyện chạy. Đem sang chỗ khác thì mỗi từ đi một đường.', '64'),
      w('fit', {
        title: 'Ướm thử từng từ vào câu', sub: 'Ví dụ của sách (tr. 64–65). Đoán trước, rồi bấm.',
        sets: [
          { w: ['fast', 'quick', 'rapid'], r: [
            { s: 'He’s a ___ runner.', vi: 'Anh ấy chạy nhanh.', ok: [1, 1, 1], say: ['Nói về tốc độ chạy, ba từ thay nhau được.', 'Nói về tốc độ chạy, ba từ thay nhau được.', 'Nói về tốc độ chạy, ba từ thay nhau được.'] },
            { s: 'He’s a ___ talker.', vi: 'Nói về một người ăn nói…', ok: [1, 1, null], say: ['*A fast talker* là người khéo mồm, nói giỏi để thoát khỏi rắc rối.', '*A quick talker* là người nói với tốc độ nhanh. Khác hẳn *a fast talker*.', 'Sách chỉ so *fast* với *quick* ở câu này.'] },
            { s: 'Some people lead their lives in the ___ lane.', vi: 'Có người sống gấp gáp, sôi động.', ok: [1, 0, 0], say: ['*In the fast lane* là cụm cố định, hình ảnh làn đường dành cho xe chạy nhanh.', 'Không ai nói *in the quick lane*.', 'Không ai nói *in the rapid lane*.'] },
            { s: 'He has a ___ mind.', vi: 'Cậu ấy nhanh trí.', ok: [0, 1, 0], say: ['Trí óc thì *quick*, không *fast*.', '*A quick mind*: đầu óc nhanh nhạy.', 'Trí óc thì *quick*, không *rapid*.'] },
            { s: 'He gave her a ___ glance.', vi: 'Anh ấy liếc nhanh cô ấy một cái.', ok: [0, 1, 0], say: ['Cái liếc thì *quick*, không *fast*.', '*A quick glance*: cái liếc nhanh.', 'Cái liếc thì *quick*, không *rapid*.'] },
            { s: 'Tom has made ___ strides in his math this term.', vi: 'Học kỳ này Tom tiến bộ vượt bậc về môn toán.', ok: [0, 0, 1], say: ['Với *strides* ‘bước tiến’, từ quen dùng là *rapid*.', 'Với *strides* ‘bước tiến’, từ quen dùng là *rapid*.', '*Rapid* là từ quen dùng khi nói về bước chân, nhất là bước tiến theo nghĩa bóng.'] },
          ] },
          { w: ['deep', 'profound'], r: [
            { s: 'You have my ___ sympathy.', vi: 'Tôi xin chia buồn sâu sắc với bạn.', ok: [1, 1], say: ['Hai từ thay nhau được khi nói về tình cảm.', 'Hai từ thay nhau được khi nói về tình cảm.'] },
            { s: 'The river is very ___ at this point.', vi: 'Chỗ này sông rất sâu.', ok: [1, 0], say: ['Độ sâu đo được bằng mét: chỉ dùng *deep*.', '*Profound* không dùng cho độ sâu của sông.'] },
          ] },
        ],
      }),
      p('Words that look synonymous at first glance usually turn out to name slightly different concepts or to belong to different situations. Finegan (1994: 168) sees a general tendency behind this: speakers make the most of what they have, so when two terms share a referent, one of them is usually modified to carry a different referential, social or emotional meaning. Think of *mother*, *Mum*, *Mom*, *Mummy* and *Mommy*. Still, the notion of synonymy is useful for describing similarities.',
        'Những từ thoạt nhìn tưởng đồng nghĩa thường hoá ra chỉ những khái niệm hơi khác nhau, hoặc dùng trong những tình huống khác nhau. Finegan (1994: 168) thấy ở đây một xu hướng chung: người nói tận dụng tối đa cái mình có, nên khi hai từ cùng chỉ một thứ, một trong hai thường đổi đi chút ít để mang nghĩa sở chỉ, nghĩa xã hội hoặc sắc thái tình cảm khác. Hãy nghĩ tới *mother*, *Mum*, *Mom*, *Mummy*, *Mommy*. Dù vậy, khái niệm đồng nghĩa vẫn có ích khi cần mô tả chỗ giống nhau.', '64'),
      more('Tiếng Việt cũng vậy: ~chết~, ~mất~, ~qua đời~, ~hy sinh~, ~băng hà~ cùng một nghĩa sở thị. Nhưng ~hy sinh~ dành cho người chết vì nghĩa lớn, còn ~băng hà~ chỉ dành cho vua.', { title: 'Thử với tiếng Việt' }),

      h3('2.10.2.2', 'Partial synonymy', 'Đồng nghĩa bộ phận', '65'),
      p('Partial synonymy is a relation in which a word with several meanings shares **one of its meanings** with another word. One meaning of *deep* is synonymous with *profound*; its other meanings are not.',
        'Đồng nghĩa bộ phận (*partial synonymy*) là quan hệ trong đó một từ nhiều nghĩa có **một nghĩa** trùng với từ khác. Một nghĩa của *deep* đồng nghĩa với *profound*; các nghĩa còn lại thì không.'),
      tb({ cap: 'Đổi được ở (1), không đổi được ở (2)', pg: '65', head: ['', 'với *deep*', 'với *profound*'], cls: 'symt', rows: [
        ['(1)', yes + ' *You have my **deep** sympathy.*<br>Tôi xin chia buồn sâu sắc với bạn.', yes + ' *You have my **profound** sympathy.*'],
        ['(2)', yes + ' *The river is very **deep** at this point.*<br>Chỗ này sông rất sâu.', no + ' {*}*The river is very **profound** at this point.*'],
      ] }),
      p('Partial synonymy leads to **collocations**: words that habitually go together. All six nouns below mean roughly ‘a number of things or people together’, yet each has its own favourite partner.',
        'Đồng nghĩa bộ phận dẫn tới **kết hợp từ** (*collocations*): những từ quen đi với nhau. Sáu danh từ dưới đây đều có nghĩa đại khái là ‘một số người hoặc vật gộp lại’, nhưng từ nào có bạn của từ ấy.'),
      tb({ cap: 'Đi cặp với ai?', pg: '65', head: ['Tiếng Anh', 'Tiếng Việt'], noth: true, rows: [
        ['***a bunch of** keys*', '**chùm** chìa khoá'], ['***a herd of** sheep*', '**bầy** cừu'], ['***a school of** ants* (xem đính chính)', '**đàn** kiến'],
        ['***a flock of** birds*', '**đàn** chim'], ['***a group of** teachers*', '**nhóm** giáo viên'], ['***a gang of** thieves*', '**bọn** trộm'],
      ] }),
      fix('***a school of** ants*: *school* dùng cho cá (*a school of fish*). Với kiến, người ta nói *a colony of ants* hoặc *an army of ants*. Còn bầy cừu thường là *a flock of sheep*; *herd* hay dùng cho bò, voi. ([Grammar Monster](https://www.grammar-monster.com/collective_nouns/collective-noun-for-ants.html))', '65'),

      ex({
        id: 'e11', no: 11, pg: '65–66', key: 'trang 194–195', type: 'choice', cols: 2,
        en: 'The following pairs of words are partial synonyms, i.e. they do not share all their senses. For each pair, (a) gives a sentence in which the two can be used interchangeably; (b) gives another sentence in which only one of them can be used.', vi: 'Các cặp từ sau đồng nghĩa bộ phận, tức là không trùng nhau ở mọi nghĩa. Với mỗi cặp, hãy đặt (a) một câu dùng từ nào cũng được, (b) một câu chỉ dùng được một từ.',
        note: 'Hãy tự đặt câu trước. Sau đó làm phần dưới đây: các câu đều lấy từ đáp án của sách, bạn cho biết chỗ trống nhận **từ nào**.',
        items: [
          { n: '1a', q: Q('There are ___ arguments for and against capital punishment.', 'Có những lý lẽ mạnh mẽ ủng hộ và phản đối án tử hình.'), o: ['strong', 'powerful', 'cả hai'], a: 2, w: 'Lý lẽ có sức thuyết phục thì *strong* hay *powerful* đều được. Đây là nghĩa mà hai từ có chung.' },
          { n: '1b', q: Q('He loves ___ coffee.', 'Anh ấy thích cà phê đậm.'), o: ['strong', 'powerful', 'cả hai'], a: 0, w: 'Nói về độ đậm của cà phê thì chỉ dùng *strong*. {*}*Powerful coffee* nghe sai tai, dù hai từ cùng có ý ‘mạnh’. Đây là chuyện từ nào quen đi với từ nào (*collocation*).' },
          { n: '2a', q: Q('This cheese is ___ enough for us to eat.', 'Phô mai này đã đủ độ chín để ăn.'), o: ['ripe', 'mature', 'cả hai'], a: 2, w: 'Phô mai ủ đủ thời gian, ăn ngon rồi thì *ripe* hay *mature* đều được. Đây là chỗ hai từ gặp nhau.' },
          { n: '2b', q: Q('We cannot eat this fruit because it isn’t ___ yet.', 'Chưa ăn được quả này vì nó chưa chín.'), o: ['ripe', 'mature', 'cả hai'], a: 0, w: 'Trái cây chín, ăn được rồi thì là *ripe*. *Mature* thường nói về người đã trưởng thành, hoặc phô mai, rượu ủ đủ thời gian.' },
          { n: '3a', q: Q('The Thames is a ___ river.', 'Sông Thames là một con sông rộng.'), o: ['broad', 'wide', 'cả hai'], a: 2, w: 'Bề ngang đo được, như con sông, con đường, thì *broad* hay *wide* đều được.' },
          { n: '3b', q: Q('My boss is not ___-minded.', 'Sếp tôi không phải người cởi mở.'), o: ['broad', 'wide', 'cả hai'], a: 0, w: '*Broad-minded* ‘phóng khoáng, cởi mở’ là từ ghép cố định; không có *wide-minded*.' },
          { n: '4a', q: Q('We can plant the trees on this good ___.', 'Ta có thể trồng cây trên mảnh đất tốt này.'), o: ['soil', 'earth', 'cả hai'], a: 2, w: 'Nói về lớp đất để trồng trọt thì *soil* hay *earth* đều được. Đây là nghĩa chung của hai từ.' },
          { n: '4b', q: Q('The rocket fell back to ___.', 'Quả tên lửa rơi trở lại mặt đất.'), o: ['soil', 'earth', 'cả hai'], a: 1, w: '*Earth* còn có nghĩa ‘mặt đất, trái đất’: *fall to earth* ‘rơi xuống đất’. *Soil* chỉ là lớp đất để trồng trọt nên không thay vào được.' },
          { n: '5a', q: Q('This house is at the ___ of the forest.', 'Ngôi nhà này nằm bên bìa rừng.'), o: ['edge', 'side', 'cả hai'], a: 2, w: 'Ở đây cả hai từ cùng chỉ phần ngoài cùng của khu rừng, nên thay nhau được mà ý câu không đổi.' },
          { n: '5b', q: Q('I will be on your ___.', 'Tôi sẽ đứng về phía bạn.'), o: ['edge', 'side', 'cả hai'], a: 1, w: '*Be on somebody’s side* ‘về phe ai, ủng hộ ai’ là cụm cố định, chỉ dùng *side*. *Edge* ‘mép, rìa’ không có nghĩa ‘phe’.' },
          { n: '6a', q: Q('Photography is not ___ in this area.', 'Khu vực này không được chụp ảnh.'), o: ['permitted', 'allowed', 'cả hai'], a: 2, w: 'Nói về quy định cho phép thì *permitted* hay *allowed* đều được; *permitted* trang trọng hơn.' },
          { n: '6b', q: Q('If the weather ___, we’ll go boating.', 'Nếu thời tiết cho phép, chúng tôi sẽ đi chèo thuyền.'), o: ['permits', 'allows', 'cả hai'], a: 0, w: 'Đáp án của sách là *permits*. Cụm cố định cùng ý là *weather permitting*. Đôi khi bạn cũng gặp *if the weather allows*, nhưng *permit* mới là lựa chọn quen thuộc.' },
        ],
      }),
      ex({
        id: 'e12', no: 12, pg: '66–67', key: 'trang 195–196', type: 'choice',
        en: 'Identify various meanings of each of the two given polysemous words and then point out which meaning exemplifies partial synonymy.', vi: 'Xác định các nghĩa của hai từ đa nghĩa sau, rồi chỉ ra nghĩa nào minh hoạ cho đồng nghĩa bộ phận.',
        items: [
          ...[
            ['1 (i)', 'This is a **deep** well.', 'Đây là một cái giếng sâu.', 0, 'Độ sâu thật, đo được bằng mét, từ miệng giếng xuống đáy. Đây là nghĩa đầu tiên ta nghĩ tới khi nghe *deep*.'],
            ['1 (ii)', 'He only gave a **deep** sigh.', 'Anh ấy chỉ thở dài một hơi thật sâu.', 1, 'Nói về hơi thở: hít vào hoặc thở ra nhiều không khí. *Take a deep breath* ‘hít một hơi thật sâu’ cũng dùng nghĩa này.'],
            ['1 (iii)', 'You have my **deep** sympathy.', 'Tôi xin chia buồn sâu sắc với bạn.', 2, 'Nói về tình cảm chân thành, không đo bằng mét được. Ở câu này, *deep* có nghĩa như *profound*.'],
            ['1 (iv)', 'With his hands **deep** in his pockets, he went away.', 'Tay đút sâu trong túi, anh ấy bỏ đi.', 3, 'Ở đây *deep* là trạng từ, cho biết tay ở đâu: tận dưới đáy túi. Ba câu trên *deep* đều là tính từ.'],
          ].map(([n, en, vi, a, why]) => ({ n, q: Q(en, vi), o: ['extending a long way from top to bottom<small>từ trên xuống dưới rất dài</small>', 'taking in or giving out a lot of air<small>hít vào hoặc thở ra nhiều hơi</small>', 'profound<small>sâu sắc</small>', 'far down in something<small>ở sâu bên trong</small>'], a, w: why })),
          { n: '1', q: 'The ___ meaning of *deep* is synonymous with *profound*.<br>Nghĩa thứ mấy của *deep* đồng nghĩa với *profound*?', o: ['first', 'second', 'third', 'fourth'], a: 2, w: 'Nghĩa thứ **ba**: *deep sympathy = profound sympathy*. Ba nghĩa còn lại không thay bằng *profound* được, nên *deep* và *profound* chỉ đồng nghĩa **bộ phận**.' },
          ...[
            ['2 (i)', 'The river is very **broad** at this point.', 'Chỗ này sông rất rộng.', 0, 'Bề ngang thật, đo được bằng mét, từ bờ này sang bờ kia.'],
            ['2 (ii)', 'He just gave a **broad** smile.', 'Anh ấy chỉ cười một nụ cười thật tươi.', 1, 'Nụ cười nở rộng, ai nhìn cũng thấy rõ là đang vui, không lẫn vào đâu được.'],
            ['2 (iii)', 'Luckily, my boss is a man of **broad** views.', 'May thay, sếp tôi là người có tư tưởng phóng khoáng.', 2, 'Nói về quan điểm: chấp nhận được những ý kiến khác mình. Cùng nghĩa này có *broad-minded* ‘phóng khoáng, cởi mở’.'],
            ['2 (iv)', 'He speaks English with a **broad** Yorkshire accent.', 'Anh ấy nói tiếng Anh đặc giọng Yorkshire.', 3, 'Nói về giọng địa phương đặc sệt, nghe là biết ngay người vùng nào. Yorkshire là một vùng ở miền bắc nước Anh.'],
          ].map(([n, en, vi, a, why]) => ({ n, q: Q(en, vi), o: ['wide, large from one side to the other<small>rộng, bề ngang lớn</small>', 'clear, obvious, unmistakable<small>rõ ràng, không lẫn vào đâu được</small>', 'liberal, tolerant<small>phóng khoáng, khoan dung</small>', 'having many sounds typical of a particular region<small>đậm chất giọng của một vùng</small>'], a, w: why })),
          { n: '2', q: 'The ___ meaning of *broad* is synonymous with *wide*.<br>Nghĩa thứ mấy của *broad* đồng nghĩa với *wide*?', o: ['first', 'second', 'third', 'fourth'], a: 0, w: 'Nghĩa thứ **nhất**: *a broad river = a wide river*. Ba nghĩa còn lại không thay bằng *wide* được.' },
        ],
      }),
      sum(
        ['Synonyms differ in form but share a meaning, or most of it.', 'Từ đồng nghĩa khác hình thức nhưng chung nghĩa, hoặc gần như chung nghĩa.'],
        ['True synonyms are rare: connotation, style and habit pull words apart.', 'Đồng nghĩa toàn phần rất hiếm: nghĩa liên tưởng, phong cách và thói quen kết hợp tách các từ ra.'],
        ['Partial synonyms can replace each other in one meaning, not in all.', 'Từ đồng nghĩa bộ phận thay nhau được ở một nghĩa, không phải ở mọi nghĩa.'],
      ),
    ],
  });
})();
