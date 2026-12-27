/* Unit 3. Thành tố trực tiếp trong hình thái học (sách trang 65–67) */
(function () {
  const { p, lead, h, h3, q, ul, tl, tb, cards, eq, tip, more, fix, sum, icx, tree, w, ex } = LX.B;
  const page = (o) => LX.page('morph', { unit: 'u3', ...o });

  const UNGENTLEMANLY = ['ungentlemanly', 'tính từ', ['un-', 'p', 'không'], ['gentlemanly', 'tính từ', ['gentleman', 'danh từ ghép', ['gentle', 'b', 'lịch thiệp'], ['man', 'b', 'người đàn ông']], ['-ly', 'd', 'có phẩm chất']]];

  /* =============== 1. Định nghĩa =============== */
  page({
    id: 'u3-1', nav: '1. Thành tố trực tiếp là gì', short: 'Unit 3, mục 1', en: 'What are immediate constituents?', vi: 'Thành tố trực tiếp là gì?', pg: '65',
    blocks: [
      lead('A long word is not a flat row of morphemes. It is built in **layers**, two parts at a time.', 'Một từ dài không phải là dãy hình vị nằm ngang hàng. Nó được lắp **từng lớp**, mỗi lớp gồm đúng hai phần.'),
      h('1.1', 'Definition', 'Định nghĩa', 65),
      q('‘Immediate constituents are any of the two meaningful parts forming a larger linguistic unit.’', 'Arnold (1986: 83)', 'Thành tố trực tiếp là một trong hai phần có nghĩa tạo nên một đơn vị ngôn ngữ lớn hơn.'),
      p('The name is shortened to **IC**. We cut a word into two ICs, then cut each part into two again, and stop when nothing but single morphemes is left. Those last pieces are the **ultimate constituents** of the word.',
        'Tên gọi này viết tắt là **IC**. Ta cắt từ thành hai IC, rồi lại cắt đôi từng phần, và dừng khi chỉ còn các hình vị riêng lẻ. Những mảnh cuối cùng ấy là **thành tố cuối cùng** (*ultimate constituents*) của từ.'),
      cards([
        { ic: 'scissors', en: 'Immediate constituents', vi: 'Thành tố trực tiếp', body: 'Hai phần có được sau **một** nhát cắt. Còn có thể cắt tiếp.', tiles: 'un-:p gentlemanly:b', ex: 'hai IC của *ungentlemanly*' },
        { ic: 'puzzle', en: 'Ultimate constituents', vi: 'Thành tố cuối cùng', body: 'Các hình vị còn lại sau **mọi** nhát cắt. Không cắt được nữa.', tiles: 'un-:p gentle:b man:b -ly:d', ex: 'bốn thành tố cuối cùng của *ungentlemanly*' },
      ], { min: 300 }),

      h('1.2', 'Bloomfield cuts *ungentlemanly*', 'Bloomfield cắt từ *ungentlemanly*', 65),
      p('The model analysis comes from Bloomfield (1935: 210). Each cut is justified by **other words built on the same pattern**. Press the button and follow the three cuts.',
        'Ví dụ mẫu này là của Bloomfield (1935: 210). Mỗi nhát cắt đều có căn cứ: **những từ khác được tạo theo cùng một mẫu**. Hãy bấm nút và theo dõi ba nhát cắt.'),
      w('peel', { title: 'Bóc từng lớp của <span lang="en">ungentlemanly</span>', sub: 'Bấm “Cắt tiếp” để xuống một lớp, “Lắp lại” để quay lên.', t: UNGENTLEMANLY, steps: [
        ['Từ còn nguyên: *ungentlemanly* ‘thiếu lịch lãm’.'],
        ['*un–* + *gentlemanly*. Mẫu quen thuộc: tiền tố phủ định *un–* + tính từ.', '*uncertain, unconscious, uneasy, unfortunate, unmistakable, unnatural, unearthly, unsightly, untimely, unwomanly*'],
        ['*gentleman* + *–ly*. Mẫu: danh từ chỉ người + *–ly* = ‘có phẩm chất của người đó’.', '*womanly, masterly, scholarly, soldierly, manly*'],
        ['*gentle* + *man*. Mẫu: tính từ + danh từ = danh từ ghép. Tới đây chỉ còn hình vị, dừng lại.', '*nobleman, highbrow, middlebrow, lowbrow, lazysusan, flatfoot*'],
      ] }),
      tb({ cap: 'Ba nhát cắt và những từ cùng mẫu', pg: 65, head: ['Nhát', 'Mẫu cấu tạo', 'Từ cùng mẫu trong sách'], rows: [
        ['1', '[[un-:p gentlemanly:b]]<br>*un–* + tính từ', '*uncertain* không chắc chắn · *unconscious* bất tỉnh · *uneasy* bồn chồn · *unfortunate* bất hạnh · *unmistakable* không thể nhầm lẫn · *unnatural* không tự nhiên · *unearthly* kỳ quái, không thuộc cõi trần · *unsightly* khó coi · *untimely* không đúng lúc · *unwomanly* không ra dáng phụ nữ'],
        ['2', '[[gentleman:b -ly:d]]<br>danh từ + *–ly*', '*womanly* đầy nữ tính · *masterly* bậc thầy · *scholarly* uyên bác · *soldierly* ra dáng quân nhân · *manly* nam tính'],
        ['3', '[[gentle:b man:b]]<br>tính từ + danh từ', '*nobleman* nhà quý tộc · *highbrow* trí thức, người chuộng văn hoá cao · *middlebrow* người có gu văn hoá vừa phải · *lowbrow* người ít quan tâm tới văn hoá · *lazysusan* (thường viết *lazy Susan*) mâm xoay trên bàn ăn · *flatfoot* bàn chân bẹt; (tiếng lóng cũ) cảnh sát'],
      ] }),
      p('Note that this *–ly* makes adjectives from nouns. It is not the {ly1} that makes adverbs from adjectives (*slowly*).', 'Lưu ý: *–ly* ở đây tạo **tính từ** từ danh từ. Nó khác với {ly1} tạo **trạng từ** từ tính từ (*slowly*).'),
      tip('Hình dung búp bê Nga *matryoshka*: mở lớp ngoài thì gặp lớp trong, mỗi lần chỉ mở **một** lớp. *Un–* là lớp vỏ ngoài cùng, *gentle* và *man* nằm trong cùng.', 'Búp bê nhiều lớp'),
      more('Tiếng Việt cũng có tầng lớp như vậy. Với ~nhà khoa học~, ai cũng cắt thành ~nhà~ | ~khoa học~, không ai cắt ~nhà khoa~ | ~học~. Với ~xe đạp điện~ thì cắt ~xe đạp~ | ~điện~. Bạn đã dùng phép phân tích IC mà không biết.', { title: 'Người Việt vẫn cắt như thế' }),
      ex({ id: 'q1', title: 'Kiểm tra nhanh', own: 'câu hỏi thêm, ngoài sách', type: 'choice', cols: 2, en: 'Choose the correct answer.', vi: 'Chọn câu trả lời đúng.',
        items: [
          { q: 'Mỗi nhát cắt IC chia một đơn vị thành mấy phần?', o: ['hai', 'ba', 'bao nhiêu cũng được'], a: 0, w: 'Luôn là hai phần có nghĩa. Vì thế số nhát cắt bằng số hình vị trừ một: *ungentlemanly* có 4 hình vị nên cần 3 nhát.' },
          { q: 'Hai IC của *ungentlemanly* là gì?', o: ['*un–* và *gentlemanly*', '*ungentleman* và *–ly*', '*un–, gentle, man, –ly*'], a: 0, w: 'Không có từ *ungentleman*. Còn bốn mảnh *un–, gentle, man, –ly* là các thành tố **cuối cùng**.' },
          { q: 'Từ nào có cùng mẫu với lớp *gentleman* + *–ly*?', o: ['*slowly*', '*fatherly*', '*early*'], a: 1, w: '*father* là danh từ chỉ người, *fatherly* là tính từ ‘như người cha’. *Slowly* là tính từ + {ly1}, còn *early* chỉ có một hình vị.' },
          { q: 'Khi nào thì ngừng cắt?', o: ['khi mỗi mảnh là một âm tiết', 'khi mỗi mảnh là một hình vị'], a: 1, w: 'Phân tích IC dừng ở hình vị, đơn vị nhỏ nhất có nghĩa. Âm tiết không liên quan ở đây.' },
        ] }),
    ],
  });

  /* =============== 2. Ba khuyến nghị =============== */
  const one = (a, b) => ['', '', [a, 'b'], [b, 'b']]; // chỉ hiện nhát cắt đầu tiên
  page({
    id: 'u3-2', nav: '2. Ba quy tắc cắt', short: 'Unit 3, mục 2', en: 'Some recommendations on IC division', vi: 'Ba khuyến nghị khi cắt', pg: '66',
    blocks: [
      lead('Where should the first cut go? Three recommendations settle most words.', 'Nhát cắt đầu tiên đặt ở đâu? Ba khuyến nghị sau giải quyết được phần lớn các từ.'),
      h('①', 'Cut the inflectional suffix first', 'Cắt đuôi biến tố trước tiên', 66),
      p('If a word ends in an inflectional suffix, the first cut goes between that suffix and the rest of the word.', 'Nếu từ kết thúc bằng một hậu tố biến tố, nhát cắt đầu tiên nằm giữa hậu tố đó và phần còn lại.'),
      icx(
        { t: one('pre– + conceiv(e)', '–ed'), tag: 'Đúng', ok: true, vi: '*preconceived* ‘định sẵn trong đầu’: *–ed* là đuôi biến tố, cắt trước.' },
        { t: one('mal– + formation', '–s'), tag: 'Đúng', ok: true, vi: '*malformations* ‘các dị tật’: *–s* số nhiều, cắt trước.' },
      ),
      p('Why? Because inflection comes **last** when a word is built, so it is the outermost layer when the word is taken apart.', 'Vì sao? Vì khi tạo từ, biến tố được thêm vào **sau cùng**, nên khi tháo ra nó là lớp ngoài cùng.'),

      h('②', 'One IC should be a free form, if possible', 'Nên có một vế đứng được một mình', 66),
      p('A **free form** can be uttered alone with meaning: *egg, doing, enlarge, supportable*. Compare the first cuts below.', '**Dạng tự do** (*free form*) là dạng nói riêng ra vẫn có nghĩa: *egg, doing, enlarge, supportable*. Hãy so các nhát cắt đầu tiên dưới đây.'),
      icx(
        { t: one('en–', 'large + –ment'), tag: 'Sai', ok: false, vi: 'Không có từ *largement*.' },
        { t: one('en– + large', '–ment'), tag: 'Đúng', ok: true, vi: '*enlarge* ‘phóng to’ đứng được một mình → *enlargement* ‘sự phóng to’.' },
        { t: one('in– + depend', '–ent'), tag: 'Sai', ok: false, vi: 'Không có từ *independ*.' },
        { t: one('in–', 'depend + –ent'), tag: 'Đúng', ok: true, vi: '*dependent* ‘phụ thuộc’ đứng được một mình → *independent* ‘độc lập’.' },
        { t: one('un– + law', '–ful'), tag: 'Sai', ok: false, vi: 'Không có từ *unlaw*.' },
        { t: one('un–', 'law + –ful'), tag: 'Đúng', ok: true, vi: '*lawful* ‘hợp pháp’ đứng được một mình → *unlawful* ‘bất hợp pháp’.' },
      ),

      h('③', 'The meanings must match', 'Nghĩa các vế phải khớp với nghĩa cả từ', 66),
      p('Real words may turn up inside a word by accident. If their meanings have nothing to do with the whole, the cut is wrong.', 'Bên trong một từ có thể tình cờ lộ ra những từ có thật. Nếu nghĩa của chúng chẳng liên quan gì đến cả từ thì nhát cắt ấy sai.'),
      icx(
        { t: one('rest', 'rain'), tag: 'Sai', ok: false, vi: '*restrain* ‘kìm lại’ không liên quan đến *rest* ‘nghỉ’ hay *rain* ‘mưa’.' },
        { t: one('re–', 'strain'), tag: 'Đúng', ok: true, vi: '*re–* ‘lại, về sau’ + *strain* ‘căng, kéo căng’ → giữ lại.' },
        { t: one('star', 'chy'), tag: 'Sai', ok: false, vi: '*starchy* ‘nhiều tinh bột’ không liên quan đến *star* ‘ngôi sao’, còn *chy* vô nghĩa.' },
        { t: one('starch', '–y'), tag: 'Đúng', ok: true, vi: '*starch* ‘tinh bột’ + *–y* ‘có nhiều’.' },
      ),
      tip('Ba câu hỏi, theo thứ tự: **Đuôi** biến tố có không? **Đứng** một mình được không? **Đúng** nghĩa không? Ba chữ **Đ**: đuôi, đứng, đúng.', 'Ba chữ Đ'),
      tb({ cap: 'Dùng ba quy tắc như một danh sách kiểm tra', cls: 'lay', head: ['Tự hỏi', 'Nếu có', 'Nếu không'], rows: [
        ['Từ có kết thúc bằng một trong tám hậu tố biến tố không?', 'Cắt đuôi đó ra trước.', 'Sang câu hỏi sau.'],
        ['Có cách cắt nào cho ít nhất một vế là từ dùng độc lập không?', 'Chọn cách đó. Nếu có nhiều cách, xét mẫu cấu tạo và nghĩa.', 'Từ có gốc phụ thuộc: dựa vào nghĩa và các từ cùng gốc (*pre–* | *–clude*).'],
        ['Nghĩa của hai vế có góp vào nghĩa cả từ không?', 'Nhát cắt đúng. Tiếp tục với từng vế.', 'Đổi chỗ cắt, hoặc từ chỉ có một hình vị.'],
      ] }),
      more('Sách dùng chữ *recommendations* ‘khuyến nghị’, không phải luật tuyệt đối. Ngay trong Exercise 1, *unverbalized* được cắt *un–* | *verbalized* dù từ có đuôi *–ed*, vì không có động từ *unverbalize*. Khi các quy tắc mâu thuẫn, hãy chọn cách mà mọi bước trung gian đều là từ có thật.', { title: 'Khi quy tắc va nhau' }),
      ex({ id: 'q1', title: 'Đặt nhát cắt đầu tiên', own: 'câu hỏi thêm, ngoài sách', type: 'choice', cols: 2, en: 'Choose the correct **first** cut for each word.', vi: 'Chọn nhát cắt **đầu tiên** đúng cho mỗi từ.',
        items: [
          { q: '*shoemakers* ‘thợ đóng giày’', o: ['*shoe* | *makers*', '*shoemaker* | *–s*'], a: 1, w: 'Quy tắc ①: đuôi số nhiều {S1} là biến tố, cắt trước. Hơn nữa *shoemakers* là ‘nhiều *shoemaker*’, không phải một loại *makers* bằng giày.' },
          { q: '*rewrites* ‘viết lại’ (ngôi ba số ít)', o: ['*rewrite* | *–s*', '*re–* | *writes*'], a: 0, w: 'Quy tắc ①: {S3} là biến tố, cắt trước; sau đó mới tới *re–* | *write*.' },
          { q: '*unfriendly* ‘không thân thiện’', o: ['*unfriend* | *–ly*', '*un–* | *friendly*'], a: 1, w: 'Quy tắc ③: *unfriend* có thật (‘huỷ kết bạn’ trên mạng xã hội) nhưng nghĩa không khớp. *Friendly* ‘thân thiện’ mới là vế đúng.' },
          { q: '*irregular* ‘bất quy tắc’', o: ['*ir–* | *regular*', '*irregul* | *–ar*'], a: 0, w: 'Quy tắc ②: *regular* đứng được một mình, *irregul* thì không.' },
          { q: '*carpet* ‘tấm thảm’', o: ['*car* | *pet*', 'không cắt được'], a: 1, w: 'Quy tắc ③: ‘xe hơi’ và ‘thú cưng’ chẳng liên quan đến tấm thảm. *Carpet* là một hình vị.' },
          { q: '*enrichment* ‘sự làm giàu thêm’', o: ['*en–* | *richment*', '*enrich* | *–ment*'], a: 1, w: 'Quy tắc ②: có động từ *enrich*, không có danh từ *richment*. Cùng kiểu với *enlargement*.' },
        ] }),
    ],
  });

  /* =============== 3. Sơ đồ =============== */
  page({
    id: 'u3-3', nav: '3. Vẽ sơ đồ', short: 'Unit 3, mục 3', en: 'Diagrams', vi: 'Vẽ sơ đồ', pg: '66–67',
    blocks: [
      lead('Analysing a word shows word formation **in reverse**.', 'Phân tích một từ là xem quá trình tạo từ **chạy ngược**.'),
      h('3.1', 'From the whole word down to its morphemes', 'Từ cả từ xuống tới hình vị', 66),
      p('First divide the word into two parts. Keep dividing each part into two until you reach morphemes, which cannot be divided any more.', 'Trước hết chia từ làm hai phần. Cứ tiếp tục chia đôi mỗi phần cho tới khi gặp các hình vị, là những mảnh không chia được nữa.'),
      tree({ t: UNGENTLEMANLY, cap: 'Đọc từ trên xuống: phân tích. Đọc từ dưới lên: quá trình tạo từ.' }),
      tb({ cap: 'Ba lớp cấu tạo của *ungentlemanly*', pg: 67, head: ['Lớp', 'Hai thành tố trực tiếp', 'Kết quả'], rows: [
        ['Lớp thứ nhất (*first layer*)', '[[un-:p]] và *gentlemanly*', '*ungentlemanly*, tính từ'],
        ['Lớp thứ hai (*second layer*)', '*gentleman* và [[-ly:d]]', '*gentlemanly*, tính từ'],
        ['Lớp thứ ba (*third layer*)', '[[gentle:b]] và [[man:b]]', '*gentleman*, danh từ ghép'],
      ] }),

      h('3.2', 'Two notations, one analysis', 'Hai cách ghi, một phân tích', '65–67'),
      p('The book writes the same analysis in two ways: **IC cuts** in Exercise 1 and **tree diagrams** in Exercise 2.', 'Sách ghi cùng một phân tích theo hai cách: **vạch cắt IC** ở Exercise 1 và **sơ đồ cây** ở Exercise 2.'),
      cards([
        { ic: 'scissors', en: 'IC cuts', vi: 'Vạch cắt', body: 'Vạch đứng là nhát cắt. Mỗi gạch dưới ôm trọn một đơn vị. Vạch càng dài, gạch càng thấp thì lớp càng ở ngoài. Ghi nhanh, gọn trên một dòng.' },
        { ic: 'git-fork', en: 'Tree diagram', vi: 'Sơ đồ cây', body: 'Mỗi nút tách thành đúng hai nhánh. Nút trên cùng là cả từ, các lá dưới cùng là hình vị. Tốn chỗ hơn nhưng nhìn thấy ngay thứ tự lắp ráp.' },
      ], { min: 300 }),
      icx({ t: UNGENTLEMANLY, tag: 'Vạch cắt', vi: 'Gạch dưới thấp nhất ôm cả từ: nhát ngoài cùng là *un–* | *gentlemanly*.' }),

      h('3.3', 'How to draw a tree in four steps', 'Bốn bước vẽ sơ đồ cây'),
      p('Try it with *reinterpreting*:', 'Thử với *reinterpreting* ‘đang diễn giải lại’:'),
      ul(
        ['', '**Viết từ ở trên cùng.** Ghi từ loại bên cạnh nếu cần.'],
        ['', '**Hạ hai nhánh cho nhát cắt đầu tiên.** *–ing* là biến tố, theo quy tắc ① cắt trước: *reinterpret* | *–ing*.'],
        ['', '**Lặp lại với phần còn cắt được.** *re–* | *interpret*.'],
        ['', '**Kiểm tra.** Mỗi nút trong phải là một từ hoặc gốc từ có thật, mỗi lá là một hình vị. Số nhánh tách bằng số hình vị trừ một: 3 hình vị, 2 lần tách.'],
      ),
      tree({ t: ['reinterpreting', 'động từ, dạng –ing', ['reinterpret', 'động từ', ['re-', 'p', 'lại'], ['interpret', 'b', 'diễn giải']], ['-ing', 'i', 'hiện tại phân từ']], cap: 'Từ số 21 trong Exercise 1.' }),
      sum(
        ['Each cut gives exactly two ICs; the last pieces are morphemes.', 'Mỗi nhát cắt cho đúng hai IC; các mảnh cuối cùng là hình vị.'],
        ['Inflectional suffix first; one free form if possible; meanings must match.', 'Đuôi biến tố trước; nên có một vế tự do; nghĩa phải khớp.'],
        ['Top-down is analysis, bottom-up is word formation.', 'Đọc từ trên xuống là phân tích, đọc từ dưới lên là tạo từ.'],
      ),
    ],
  });
})();
