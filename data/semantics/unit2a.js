/* Section 2: Word meaning (1). Mục 2.1–2.4 (tr. 12–26), bài tập 1–5 */
(function () {
  const { p, lead, h, h3, cards, tip, more, fix, ul, tb, q, w, sum, eq, ex, hys, scl, voc } = LX.B;
  const page = (o) => LX.page('sem', { unit: 'u2', crumb: 'Section 2. Nghĩa của từ', ...o });
  const F = LX.fe;
  /* các nhóm từ (a), (b), (c) trong đề, kèm nghĩa tiếng Việt */
  const abc = (...r) => `<div class="abg">${r.map((x, i) => `<div><b>(${'abc'[i]})</b><span>${LX.md(x[0])}<small>${x[1]}</small></span></div>`).join('')}</div>`;
  const ft = (...r) => `<div class="abf">${r.map((x) => `<div><b>${x[0]}</b>${F(...x.slice(1))}</div>`).join('')}</div>`;

  /* =============== 2.1 Nét nghĩa =============== */
  page({
    id: 'u2-1', nav: '2.1 Nét nghĩa', short: '2.1', en: 'Semantic features', vi: 'Nét nghĩa', pg: '12–20',
    blocks: [
      q('what counts as the equivalent in the language concerned', 'Hurford và Heasley (1984: 3), định nghĩa <i>word meaning</i>', '(nghĩa của từ là) cái được coi là tương đương với từ ấy trong ngôn ngữ đang xét'),
      p('Section 2 is about **word meaning**: what a word means. The first step is to stop treating a meaning as one solid lump and to take it apart.',
        'Section 2 bàn về **nghĩa của từ**: từ ấy nghĩa là gì. Bước đầu tiên là thôi coi nghĩa của từ như một khối đặc, mà tháo nó ra thành từng mảnh.', '12'),

      h('2.1.1', 'Definition', 'Định nghĩa', '12'),
      q('the smallest units of meaning in a word', 'Richards và cộng sự (1987: 254), định nghĩa <i>semantic features</i>', 'những đơn vị nghĩa nhỏ nhất trong một từ'),
      p('Semantic features are also called **semantic components** or **semantic properties**. We identify the meaning of a word by the bundle of features it carries.',
        'Nét nghĩa còn được gọi là **thành tố nghĩa** (*semantic components*) hoặc **thuộc tính nghĩa** (*semantic properties*). Ta nhận ra nghĩa của một từ nhờ bó nét nghĩa mà nó mang.'),
      tb({ cap: 'Tháo rời hai từ', pg: '12', head: ['Từ', 'Bó nét nghĩa'], rows: [
        ['*father*<br>cha', F('+human', '+male', '+mature', '+parental', '+paternal')],
        ['*hen*<br>gà mái', F('+animate', '+bird', '+fowl', '+fully grown', '+female')],
      ] }),
      voc('Đọc hiểu tên các nét nghĩa hay gặp', [
        'animate|ˈænɪmət|adj|living, able to move and feel|có sự sống, động vật nói chung',
        'mature|məˈtʃʊə|adj|fully grown (of people)|trưởng thành (nói về người)',
        'fully grown|ˌfʊli ˈɡrəʊn|adj|having reached full size (of animals)|đã lớn hẳn (nói về con vật)',
        'parental|pəˈrentl|adj|of a father or a mother|thuộc về cha hoặc mẹ',
        'paternal|pəˈtɜːnl|adj|of a father|thuộc về cha',
        'maternal|məˈtɜːnl|adj|of a mother|thuộc về mẹ',
        'fowl|faʊl|n|a farm bird such as a hen, duck or goose|gia cầm: gà, vịt, ngỗng…',
      ]),

      h('2.1.2', 'Four characteristics', 'Bốn đặc điểm của nét nghĩa', '12–15'),
      h3('1', 'Some features need not be mentioned', 'Có những nét không cần ghi ra', '12–13'),
      p('If a word is [+human], it is automatically [+animate]: every human being is a living being. Such a generalisation can be written as a **redundancy rule**.',
        'Từ nào đã [+human] thì đương nhiên [+animate]: con người nào chẳng là sinh vật. Một nhận xét khái quát như vậy được viết thành **phép thừa** (*redundancy rule*).'),
      eq('A word that is [+human] is [+animate].', 'Từ nào có nét [+người] thì có nét [+động vật].'),
      p('That is why [+animate] is left out when we describe *father*, *girl* or *professor*: it can be inferred from [+human]. Other redundancy rules infer **negative** features, so features often come in **binary oppositions**, written with a plus and a minus.',
        'Vì vậy khi miêu tả *father*, *girl* hay *professor*, ta không cần ghi [+animate]: nó suy ra được từ [+human]. Có những phép thừa suy ra nét **phủ định**, nên nét nghĩa thường đi thành **thế đối lập có–không** (*binary oppositions*), ghi bằng dấu cộng và dấu trừ.'),
      tb({ cap: 'Từ một nét có, suy ra một nét không', pg: '13', head: ['Nếu *father* là', 'thì nó cũng là', 'Nghĩa'], noth: true, rows: [
        [F('+human'), F('−inhuman'), 'đã là người thì không phải là không-phải-người'],
        [F('+male'), F('−female'), 'đã là nam thì không phải là nữ'],
        [F('+mature'), F('−immature'), 'đã trưởng thành thì không còn non nớt'],
        [F('+paternal'), F('−maternal'), 'đã thuộc về cha thì không thuộc về mẹ'],
      ] }),
      p('When describing a word, begin with its **primitive** features ([+animate], [+human], [+male]…) and only then add the more particular ones ([+parental], [+paternal]…).',
        'Khi miêu tả một từ, hãy bắt đầu từ các **nét nghĩa gốc** (*primitive features*) như [+animate], [+human], [+male]…, rồi mới thêm các nét riêng hơn như [+parental], [+paternal]…'),
      h3('2', 'Different words may share a feature', 'Nhiều từ có thể chung một nét', '13'),
      tb({ head: ['Nét chung', 'Các từ có nét ấy'], noth: true, rows: [
        [F('+professional'), '*doctor* bác sĩ, *engineer* kỹ sư, *teacher* giáo viên, *physicist* nhà vật lý, *chemist* nhà hoá học, *tailor* thợ may, *hairdresser* thợ làm tóc'],
        [F('+kinship'), '*mother* mẹ, *father* cha, *son* con trai, *daughter* con gái, *brother* anh, em trai, *sister* chị, em gái, *grandparent* ông, bà, *aunt* cô, dì, bác gái, *uncle* chú, cậu, bác trai'],
      ] }),
      h3('3', 'One feature can cross parts of speech', 'Một nét có thể nằm ở nhiều từ loại', '14'),
      tb({ head: ['Nét', 'Danh từ', 'Động từ', 'Tính từ'], noth: true, rows: [
        [F('+female'), '*mother* mẹ', '*breast-feed* cho con bú', '*pregnant* có thai'],
        [F('+educational'), '*school* trường học, *teacher* giáo viên, *textbook* sách giáo khoa', '*teach* dạy, *educate* giáo dục, *instruct* hướng dẫn', '–'],
      ] }),
      h3('4', 'Features decide which words can combine', 'Nét nghĩa quyết định từ nào đi được với từ nào', '14–15'),
      q('the semantic properties of words determine what other words they can be combined with', 'Fromkin và Rodman (1993: 148–149)', 'chính các thuộc tính nghĩa của từ quyết định từ ấy kết hợp được với những từ nào khác'),
      p('The three sentences below are grammatically correct. Yet something is wrong with each of them, and semantic features show exactly where. Such sentences are called **semantically anomalous**.',
        'Ba câu dưới đây đều đúng ngữ pháp. Vậy mà câu nào cũng có chỗ không ổn, và nét nghĩa chỉ ra chính xác chỗ ấy. Những câu như thế gọi là **bất thường về nghĩa** (*semantically anomalous*).'),
      tb({ cap: 'Nét nghĩa va nhau ở đâu?', pg: '14–15', head: ['Câu', 'Một bên', 'Bên kia', 'Vì sao vô lý'], cls: 'lay', rows: [
        ['(1) *My brother is an only child.*<br>Anh tôi là con một.', '*brother*<br>' + F('+having at least one sibling'), '*an only child*<br>' + F('+having no other sibling'), 'Đã có tôi thì anh tôi không thể là con một.'],
        ['(2) *The bachelor is pregnant.*<br>Người đàn ông độc thân ấy đang có thai.', '*bachelor*<br>' + F('+male'), '*pregnant*<br>' + F('+female'), 'Hai nét giới tính trái ngược nhau.'],
        ['(3) *Colorless green ideas sleep furiously.*<br>Những ý tưởng màu lục không màu ngủ một cách giận dữ.', '*colorless* ' + F('−colour') + '<br>*ideas* ' + F('+abstract') + '<br>*sleep*: ngủ ngon, ngủ chập chờn, ngủ say', '*green* ' + F('+green in colour') + '<br>*sleep* cần chủ ngữ ' + F('+concrete', '+animate') + '<br>*furiously*: giận dữ', 'Ba chỗ va nhau trong một câu.'],
      ] }),
      p('Sentence (3) is Noam Chomsky’s famous example. It obeys every syntactic rule of English: *colorless green ideas* is the subject, *sleep furiously* the predicate. But nothing can be colourless and green at once, an abstract notion cannot sleep, and *sleep* normally goes with adverbs like *well*, *badly* and *soundly*, not with *furiously*.',
        'Câu (3) là ví dụ nổi tiếng của Noam Chomsky. Nó tuân theo mọi quy tắc cú pháp tiếng Anh: *colorless green ideas* là chủ ngữ, *sleep furiously* là vị ngữ. Nhưng không gì vừa không màu vừa màu lục, một khái niệm trừu tượng không biết ngủ, và *sleep* thường đi với các trạng từ như *well*, *badly*, *soundly*, chứ không đi với *furiously*.'),
      more('**Kết hợp từ** (*collocation*) là cách kết hợp quen thuộc giữa các từ, ví dụ *by accident* ‘tình cờ’, *strong tea* ‘trà đặc’. Kết hợp với trạng từ (*adverbial collocation*) là những trạng từ hay đi với một động từ, ví dụ *sleep soundly* ‘ngủ say’. Phần này lấy từ chú thích 3 của sách, tr. 15.', { title: 'Collocation là gì?', src: 'chú thích của sách, trang này trình bày lại' }),
      fix('Dòng 3: *the adjective green the semantic feature of which [+green in colour]* thiếu động từ, nên đọc là *of which **is** [+green in colour]*.', '15'),
      p('So knowing the features of a word lets us build larger units that make sense: phrases, clauses and sentences. It also tells us how two words are related: whether they are antonyms, synonyms or homonyms, or not related in meaning at all (Fromkin and Rodman 1993: 134).',
        'Vậy biết các nét nghĩa của từ thì ta ghép được những đơn vị lớn hơn mà vẫn có nghĩa: cụm từ, mệnh đề, câu. Ta cũng biết hai từ quan hệ với nhau ra sao: trái nghĩa, đồng nghĩa, đồng âm, hay chẳng dính dáng gì về nghĩa (Fromkin và Rodman 1993: 134).', '15'),
      w('sift', {
        title: 'Máy lọc nét nghĩa',
        sub: 'Bấm một nét nghĩa: lần một là có (+), lần hai là không (−), lần ba là bỏ qua. Những từ không khớp sẽ mờ đi.',
        feats: [['human', 'là người'], ['male', 'nam, giống đực'], ['mature', 'đã trưởng thành', 'mature'], ['horse', 'loài ngựa'], ['fowl', 'loài gà']],
        rows: [
          ['man', 'đàn ông', '+++00'], ['woman', 'phụ nữ', '+−+00'], ['boy', 'con trai', '++−00'], ['girl', 'con gái', '+−−00'], ['child', 'đứa trẻ', '+±−00'],
          ['stallion', 'ngựa đực', '0+++0'], ['mare', 'ngựa cái', '0−++0'], ['foal', 'ngựa con', '0±−+0'],
          ['rooster', 'gà trống', '0++0+'], ['hen', 'gà mái', '0−+0+'], ['chick', 'gà con', '0±−0+'],
        ],
        pre: [['Tìm *hen*', '·−+·+'], ['Còn nhỏ', '··−··']],
        none: 'Hoặc các nét ấy loại trừ nhau, hoặc bảng này chưa có từ như vậy.',
      }),
      tip('Muốn tìm nét nghĩa của một từ, hãy đặt nó cạnh từ **gần nó nhất** rồi hỏi: *khác nhau ở đâu?* *Hen* cạnh *rooster* → giới tính. *Hen* cạnh *chick* → độ lớn. *Hen* cạnh *duck* → loài. Mỗi câu trả lời là một nét nghĩa.', 'Tìm nét nghĩa bằng cách so sánh'),

      ex({
        id: 'e1', no: 1, pg: '15–18', key: 'trang 177–178', type: 'open',
        en: 'For each group, state what semantic features are shared by the (a) words and the (b) words, and what features distinguish the two classes.', vi: 'Với mỗi nhóm, hãy cho biết các từ (a) và (b) có chung nét nghĩa nào, và nét nào phân biệt hai lớp từ ấy. Câu 1 là câu mẫu của sách.',
        note: 'Cách làm: trước hết tìm **tên gọi chung nhỏ nhất** trùm được cả hai nhóm, rồi hỏi nhóm này có gì mà nhóm kia không có.',
        items: [
          { q: abc(['*lobster, shrimp, crab, oyster, mussel*', 'tôm hùm, tôm, cua, hàu, trai'], ['*trout, sole, herring, salmon, mackerel*', 'cá hồi chấm, cá bơn, cá trích, cá hồi, cá thu']), a: 'đều ăn được và sống dưới nước', w: ft(['(a) và (b)', '+edible water animal'], ['(a)', '+shellfish'], ['(b)', '+fish']) + 'Nhóm (a) có vỏ cứng (giáp xác và nhuyễn thể), nhóm (b) là cá.' },
          { q: abc(['*widow, mother, sister, aunt, seamstress*', 'goá phụ, mẹ, chị em gái, cô dì, thợ may nữ'], ['*widower, father, brother, uncle, tailor*', 'người goá vợ, cha, anh em trai, chú bác, thợ may nam']), a: 'đều chỉ người; khác nhau ở giới tính', w: ft(['(a) và (b)', '+human'], ['(a)', '+female'], ['(b)', '+male']) + 'Từng cặp đối nhau: *widow/widower*, *seamstress/tailor*… Không phải ai cũng là họ hàng (*seamstress*, *tailor*), nên nét chung chỉ là [+human], không phải [+kinship].' },
          { q: abc(['*bachelor, son, paperboy, pope, chief*', 'đàn ông độc thân, con trai, cậu bé giao báo, giáo hoàng, tù trưởng'], ['*bull, rooster, drake, ram, stallion*', 'bò đực, gà trống, vịt trống, cừu đực, ngựa đực']), a: 'đều là sinh vật giống đực; khác nhau ở chỗ người hay vật', w: ft(['(a) và (b)', '+animate', '+male'], ['(a)', '+human'], ['(b)', '+animal']) + '[+animal] ở đây hiểu là con vật, không kể người.' },
          { q: abc(['*table, pencil, cup, house, ship, car*', 'bàn, bút chì, tách, nhà, tàu thuỷ, xe hơi'], ['*milk, tea, wine, beer, water, soft drink*', 'sữa, trà, rượu vang, bia, nước, nước ngọt']), a: 'đều là vật vô tri, sờ thấy được; khác nhau ở thể rắn hay lỏng', w: ft(['(a) và (b)', '+inanimate', '+concrete'], ['(a)', '+solid'], ['(b)', '+liquid']) + 'Ngữ pháp cũng phản ánh sự khác nhau này: nhóm (a) đếm được (*two cups*), nhóm (b) thường không đếm được (*some milk*).' },
          { q: abc(['*book, temple, mountain, road, tractor*', 'sách, ngôi đền, núi, con đường, máy kéo'], ['*idea, love, charity, sincerity, bravery, fear*', 'ý tưởng, tình yêu, lòng bác ái, sự chân thành, lòng dũng cảm, nỗi sợ']), a: 'đều không phải sinh vật; khác nhau ở cụ thể hay trừu tượng', w: ft(['(a) và (b)', '+inanimate'], ['(a)', '+concrete thing'], ['(b)', '+abstract notion']) + 'Nhóm (a) nhìn và chạm được. Nhóm (b) chỉ nghĩ tới hoặc cảm thấy được.' },
          { q: abc(['*rose, lily, tulip, daisy, sunflower, violet*', 'hoa hồng, hoa loa kèn, tu-líp, hoa cúc, hướng dương, hoa tím'], ['*ash, oak, sycamore, willow, beech*', 'tần bì, sồi, sycamore, liễu, dẻ gai'], ['*pine, cedar, **yew**, spruce, cypress*', 'thông, tuyết tùng, thuỷ tùng, vân sam, bách']), a: 'đều là thực vật: cây hoa, cây rụng lá, cây thường xanh', w: ft(['(a), (b), (c)', '+plant'], ['(a)', '+flowering plant'], ['(b)', '+deciduous tree'], ['(c)', '+evergreen tree']) + '*Deciduous* là rụng lá theo mùa, *evergreen* là xanh quanh năm. Sách in *jew* ở nhóm (c), phải là *yew* ‘thuỷ tùng’.' },
          { q: abc(['*book, letter, encyclopaedia, novel, notebook, dictionary*', 'sách, thư, bách khoa toàn thư, tiểu thuyết, vở, từ điển'], ['*typewriter, pencil, ballpoint, crayon, quill, charcoal, chalk*', 'máy chữ, bút chì, bút bi, bút sáp, bút lông ngỗng, than vẽ, phấn']), a: 'đều là đồ vật: thứ để đọc, viết; và dụng cụ để viết, vẽ', w: ft(['(a) và (b)', '+non-living thing'], ['(a)', '+thing to read or write'], ['(b)', '+thing used to write or draw with']) + 'Nhóm (a) là cái được viết ra, nhóm (b) là cái dùng để viết.' },
          { q: abc(['*walk, run, skip, jump, hop, swim*', 'đi bộ, chạy, nhảy chân sáo, nhảy, nhảy lò cò, bơi'], ['*fly, skate, ski, ride, cycle, canoe, hang-glide*', 'bay, trượt băng, trượt tuyết, cưỡi, đạp xe, chèo xuồng, bay lượn bằng tàu lượn']), a: 'đều là cách di chuyển; khác nhau ở chỗ có cần phương tiện hay không', w: ft(['(a) và (b)', '+motion'], ['(a)', '+movement made without the help of any means'], ['(b)', '+movement made with the help of a certain kind of means']) + 'Sách ghi nét chung là [+motion] hoặc [+way of movement]. *Fly* thuộc nhóm (b) vì đang nói về người: muốn bay phải có máy bay.' },
          { q: abc(['*ask, tell, say, talk, converse*', 'hỏi, kể, nói, trò chuyện, đàm đạo'], ['*shout, whisper, mutter, drawl, holler*', 'hét, thì thầm, lẩm bẩm, nói kéo dài giọng, gọi to']), a: 'đều là cách nói; nhóm (a) nói chung chung, nhóm (b) tả rõ giọng nói', w: ft(['(a) và (b)', '+way of talking'], ['(a)', '+generic'], ['(b)', '+specific']) + '*Say* không cho biết nói to hay nhỏ. *Whisper* thì có.' },
          { q: abc(['*alive, asleep, awake, dead, half-dead, pregnant*', 'còn sống, đang ngủ, còn thức, đã chết, sống dở chết dở, có thai'], ['*depressed, bored, excited, upset, amazed, surprised*', 'chán nản, buồn chán, hào hứng, bực bội, kinh ngạc, ngạc nhiên']), a: 'đều là trạng thái của sinh vật: thể chất và tình cảm', w: ft(['(a) và (b)', '+state closely associated with living things'], ['(a)', '+physical state'], ['(b)', '+emotional state']) + 'Nhóm (a) nói về cơ thể, nhóm (b) nói về tâm trạng.' },
        ],
      }),

      ex({
        id: 'e2', no: 2, pg: '18–19', key: 'trang 178–180', type: 'open', cols: 2,
        en: 'Identify the semantic features in each of the following words.', vi: 'Hãy xác định các nét nghĩa của từng từ sau.',
        note: 'Danh sách nét nghĩa không có một đáp án duy nhất. Hãy so xem bạn có **đủ những nét tách từ ấy khỏi từ gần nhất** hay chưa, chứ đừng so từng chữ.',
        items: [
          { q: '*child* đứa trẻ', a: F('+human', '−mature', '±male', '+innocent'), w: 'Nét [+innocent] ‘ngây thơ’ là nét **tuỳ chọn** (*optional*): đứa trẻ tinh ranh vẫn là đứa trẻ.' },
          { q: '*aunt* cô, dì, bác gái', a: F('+human', '±mature', '+female', '+father’s/mother’s sister (-in-law)'), w: '[±mature] vì cô hoặc dì có thể còn nhỏ tuổi. *(-in-law)* cho biết từ này gồm cả thím và mợ, tức vợ của chú, của cậu.' },
          { q: '*hen* gà mái', a: F('+animate', '+bird', '+fowl', '+fully grown', '+female'), w: 'Khác *rooster* ở giới tính, khác *chick* ở độ lớn.' },
          { q: '*oak* (-*tree*) cây sồi', a: F('+plant', '+deciduous tree', '+tough hard wood'), w: 'Nét gỗ cứng và dai giúp tách *oak* khỏi nhiều cây rụng lá khác.' },
          { q: '*flower* bông hoa', a: F('+part of a plant', '+colored', '+usually good-smelling', '+bloom/blossom', '+fruit or seed is developed'), w: 'Hoa là một bộ phận của cây, có màu, thường thơm, và từ đó hình thành quả hoặc hạt.' },
          { q: '*palm* (hai nghĩa)', a: 'hai từ khác nhau, hai bó nét nghĩa', w: ft(['6a. lòng bàn tay', '+part of a hand', '+inner surface', '+between the wrist and the fingers'], ['6b. cây cọ, dừa', '+plant', '+tree', '−branches', '+a mass of large wide leaves at the top', '+in warm or tropical climates']) + 'Từ có hai nghĩa thì phải làm hai bản phân tích riêng.' },
          { q: '*bachelor* người đàn ông độc thân', a: F('+human', '+mature', '+male', '+stay single'), w: 'Nét [+stay single] là nét **bắt buộc** (*required*): bỏ nó đi thì chỉ còn lại *man*.' },
          { q: '*actress* nữ diễn viên', a: F('+human', '+female', '+professionally artistic', '+perform a role'), w: 'Chỉ khác *actor* ở giới tính.' },
          { q: '*plod* lê bước nặng nề', a: F('+motion', '+walk', '+slowly and laboriously'), w: 'Từ *walk* cộng thêm **cách thức**: chậm và nhọc nhằn.' },
          { q: '*ewe* cừu cái', a: F('+animate', '+sheep', '+fully grown', '+female', '+producing wool and meat'), w: 'Cặp với *ram* ‘cừu đực’; con non là *lamb*. *Ewe* đọc là {/juː/}, giống hệt *you*.' },
          { q: '*fly* (hai nghĩa)', a: 'một động từ và một danh từ', w: ft(['11a. bay (động từ)', '+motion', '+through air or space', '+fast', '+wings or a means of transport'], ['11b. con ruồi (danh từ)', '+animate', '+insect', '+two wings', '+in and around houses']) + 'Con ruồi chỉ có hai cánh, trong khi nhiều côn trùng biết bay có bốn.' },
          { q: '*stallion* ngựa đực giống', a: F('+animate', '+horse', '+fully grown', '+male', '+for breeding'), w: 'Nét [+for breeding] ‘để gây giống’ cho biết con ngựa này chưa bị thiến; ngựa thiến là *gelding*.' },
          { q: '*police-officer* cảnh sát', a: F('+human', '±male', '+member of the police force', '+disciplined'), w: '[±male]: từ này dùng cho cả nam lẫn nữ, khác với *policeman* và *policewoman*.' },
          { q: '*beauty* vẻ đẹp', a: F('+attractive feature', '+combination of shape, color, behavior, etc.', '+giving pleasure to senses'), w: 'Danh từ trừu tượng: không tả được bằng hình dạng, chỉ tả được bằng tác động lên người nhìn.' },
          { q: '*imagine* tưởng tượng', a: F('+mental state', '+form a concept or an image', '+thoughtfulness'), w: 'Đây là hoạt động trong đầu, không phải hoạt động của tay chân.' },
          { q: '*doe* hươu cái, nai cái, thỏ cái', a: F('+animate', '+deer, reindeer, rabbit or hare', '+fully grown', '+female'), w: 'Một từ dùng cho con cái của nhiều loài. Con đực tương ứng là *buck*.' },
          { q: '*drive* lái xe', a: F('+motion', '+operate/direct', '+related to a vehicle'), w: 'Khác *ride*: *drive* là điều khiển, *ride* có thể chỉ là ngồi trên xe.' },
          { q: '*home* nhà, tổ ấm', a: F('+thing', '+place for human habitation', '+closely related to a family or its life'), w: 'Nét cuối tách *home* khỏi *house*: *house* là ngôi nhà, *home* là nơi có gia đình.' },
          { q: '*elm* cây du', a: F('+plant', '+deciduous tree', '+large rough-edged leaves', '+tough hard wood'), w: 'So với *oak*, *elm* có thêm nét về lá: to, mép lá có răng cưa.' },
          { q: '*chalk* phấn', a: F('+thing', '+limestone', '+soft', '+white or colored', '+for writing or drawing'), w: 'Chất liệu, tính chất, màu sắc, công dụng: bốn câu hỏi quen thuộc khi miêu tả một đồ vật.' },
          { q: '*rose* hoa hồng', a: F('+plant', '+bush/shrub', '+sweet-smelling flowers', '+different colors, usually pinkish or red', '+thorns', '+symbol for love'), w: 'Nét cuối ‘biểu tượng tình yêu’ thuộc về **nghĩa liên tưởng** hơn là nghĩa cốt lõi; xem [mục 2.6](#sem-u2-4).' },
          { q: '*chick* gà con, chim non', a: F('+animate', '+bird', '+fowl', '−fully grown', '±male'), w: 'Đặt cạnh *hen* và *rooster*, ta có trọn bộ ba: mái, trống, con.' },
          { q: '*pap* thức ăn mềm, bột quấy', a: F('+thing', '+food', '+soft or semi-liquid', '+for babies or invalids'), w: '*Invalid* {/ˈɪnvəlɪd/} ở đây là danh từ, nghĩa là người ốm yếu.' },
          { q: '*tiptoe* đi nhón chân', a: F('+motion', '+walk', '+on toes', '+silently'), w: 'Lại là *walk* cộng thêm cách thức: bằng đầu ngón chân, và khẽ.' },
          { q: '*pine* (-*tree*) cây thông', a: F('+plant', '+evergreen tree', '+needle-shaped leaves', '+pale soft wood'), w: 'Đối lập với *oak* ở hai nét: thường xanh và gỗ mềm.' },
          { q: '*owe* nợ', a: F('+state', '+be in debt', '+obligation/duty', '+pay/repay'), w: 'Động từ chỉ trạng thái: không nói {*}*I am owing you money* theo lối thông thường.' },
          { q: '*computer* máy tính', a: F('+thing', '+electric/electronic device', '+storing/processing data', '+making calculations', '+controlling machinery'), w: 'Các nét sau đều nói về công dụng, vì hình dáng máy tính thay đổi liên tục.' },
          { q: '*honesty* lòng trung thực', a: F('+abstract notion', '+virtue', '+trustfulness', '+hard to evaluate'), w: 'Sách ghi [+trustfulness] ‘hay tin người’; nét sát nghĩa hơn là *trustworthiness* ‘đáng tin cậy’.' },
          { q: '*maid* người giúp việc nữ', a: F('+human', '+mature', '+female', '+servant'), w: 'Trong văn chương cổ, *maid* còn nghĩa là thiếu nữ; khi ấy nét [+servant] biến mất.' },
          { q: '*spinster* phụ nữ không lấy chồng', a: F('+human', '+mature', '+female', '+stay single'), w: 'Trên giấy tờ, *spinster* chỉ khác *bachelor* ở giới tính. Nhưng từ này nay nghe chê bai, còn *bachelor* thì không: hai từ khác nhau ở nghĩa liên tưởng.' },
        ],
      }),

      w('kin', { ms: 1, title: 'Bảng của bài tập 3: cùng bốn người, bốn cách chia', sub: 'Chọn một người để xem mỗi thứ tiếng gọi người ấy bằng từ nào.' }),
      ex({
        id: 'e3', no: 3, pg: '19–20', key: 'trang 180–181', type: 'open',
        en: 'How can you distinguish the words in the table from one another, considering their semantic features?', vi: 'Dựa vào nét nghĩa, bạn phân biệt các từ trong bảng trên đây như thế nào? (Bảng ghi từ chỉ anh, chị, em ruột trong tiếng Mã Lai, tiếng Anh, tiếng Việt và tiếng Hán.)',
        items: [
          { q: 'Tiếng Mã Lai: *sadara*', a: 'một nét nghĩa nổi bật', w: F('+born by the same parents') + '<br>Chỉ cần cùng cha mẹ. Trai hay gái, lớn hay nhỏ đều gọi chung một từ. Chính tả Mã Lai ngày nay là ~saudara~ ([Wiktionary](https://en.wiktionary.org/wiki/saudara)).' },
          { q: 'Tiếng Anh: *brother*, *sister*', a: 'hai nét', w: F('+born by the same parents', '±male') + '<br>Tiếng Anh buộc phải nói rõ trai hay gái, nhưng không cần nói lớn hay nhỏ.' },
          { q: 'Tiếng Việt: ~anh~, ~chị~, ~em~', a: '~anh~, ~chị~: ba nét; ~em~: hai nét', w: ft(['anh, chị', '+born by the same parents', '±male', '+older'], ['em', '+born by the same parents', '+younger']) + 'Người Việt bắt buộc phân biệt giới tính với người lớn tuổi hơn mình, còn với người nhỏ hơn thì không cần: ~em~ dùng cho cả hai.' },
          { q: 'Tiếng Hán: ~huynh~, ~đệ~, ~tỷ~, ~muội~', a: 'cả bốn từ đều cần ba nét', w: F('+born by the same parents', '±male', '±older') + '<br>Đây là hệ thống tỉ mỉ nhất trong bảng: phải biết cả giới tính lẫn thứ bậc mới chọn đúng từ.' },
        ],
      }),
      sum(
        ['Semantic features are the smallest units of meaning in a word.', 'Nét nghĩa là đơn vị nghĩa nhỏ nhất trong một từ.'],
        ['A redundancy rule lets us leave out a feature that can be inferred.', 'Phép thừa cho phép bỏ bớt nét nào có thể suy ra được.'],
        ['Words with clashing features do not combine sensibly.', 'Từ có nét nghĩa va nhau thì ghép lại nghe vô lý.'],
      ),
    ],
  });

  /* =============== 2.2–2.4 =============== */
  page({
    id: 'u2-2', nav: '2.2–2.4 Phân tích nghĩa tố, trường từ vựng, ô trống', short: '2.2–2.4', en: 'Componential analysis, semantic fields and lexical gaps', vi: 'Phân tích nghĩa tố, trường từ vựng và ô trống từ vựng', pg: '20–26',
    blocks: [
      lead('Section 2.1 took words apart. This part puts them back together, in groups.', 'Mục 2.1 tháo rời từng từ. Phần này xếp chúng lại với nhau thành nhóm.'),
      h('2.2', 'Componential analysis', 'Phân tích nghĩa tố', '20–21'),
      q('an approach to the study of meaning which analyses a word into a set of *meaning components* or *semantic features*', 'Richards và cộng sự (1987: 53)', 'một cách nghiên cứu nghĩa, trong đó một từ được phân tích thành một tập hợp *thành tố nghĩa* hay *nét nghĩa*'),
      tb({ cap: '*Boy* và *man* chỉ khác nhau một nét gốc', pg: '20', head: ['Từ', 'người', 'nam', 'người lớn'], cls: 'symt', rows: [
        ['*boy* con trai', F('+human'), F('+male'), F('−adult')],
        ['*man* đàn ông', F('+human'), F('+male'), F('+adult')],
      ] }),
      p('Componential analysis works best on **a group of related words** that differ from one another by only one or two features. Comparing *man* with *boy* is useful. Comparing *man* with *teapot* tells us nothing.',
        'Phân tích nghĩa tố có ích nhất khi áp dụng cho **một nhóm từ có liên quan**, chỉ khác nhau một hai nét. So *man* với *boy* thì hữu ích. So *man* với *teapot* ‘ấm trà’ thì chẳng cho biết điều gì.', '21'),

      h('2.3', 'Semantic fields', 'Trường từ vựng', '21–24'),
      q('the organization of related words and expressions into a system which shows their relationship to one another', 'Richards và cộng sự (1987: 53)', 'việc sắp xếp các từ ngữ có liên quan thành một hệ thống cho thấy quan hệ giữa chúng với nhau'),
      q('a set of words with identifiable semantic affinities', 'Finegan (1994: 164)', 'một tập hợp từ có quan hệ gần gũi về nghĩa mà ta nhận ra được'),
      p('A semantic field is also called a **lexical field** or a **lexical set**. Three examples:', 'Trường từ vựng còn có tên tiếng Anh là *lexical field* hoặc *lexical set*. Ba ví dụ:'),
      cards([
        { ic: 'users', en: 'Kinship terms', vi: 'Từ chỉ quan hệ họ hàng', body: ['*father, mother, brother, sister, uncle, aunt*…', 'cha, mẹ, anh em trai, chị em gái, chú bác, cô dì…'] },
        { ic: 'drama', en: 'Human emotional states', vi: 'Tính từ chỉ tâm trạng', body: ['*angry, sad, happy, exuberant, depressed, afraid*…', 'giận, buồn, vui, hồ hởi, chán nản, sợ hãi…'] },
        { ic: 'coffee', en: 'Drinking vessels', vi: 'Đồ đựng để uống', body: ['*cup, mug, tumbler, wine glass, beer glass*…', 'tách, ca có quai, cốc vại, ly vang, cốc bia…'] },
      ], { min: 230 }),

      h('2.3.2', 'Seven ways of building a field', 'Bảy cách tập hợp từ thành trường', '21–24'),
      tb({ cap: 'Các từ có thể gom lại theo tiêu chí nào?', head: ['Cách', 'Ví dụ trong sách'], cls: 'stk', rows: [
        ['**(a)** Theo chủ đề<br>*related by topics*', '<b>Trái cây:</b> *apples* táo, *oranges* cam, *grapes* nho, *bananas* chuối, *pears* lê, *plums* mận<br><b>Đồ đạc:</b> *seats* ghế, *tables* bàn, *beds* giường, *storage* tủ kệ<br><b>Màu sắc:</b> *blue* xanh dương, *red* đỏ, *yellow* vàng, *green* xanh lục, *black* đen, *white* trắng'],
        ['**(b)** Gần nghĩa<br>*similar in meaning*', '<b>Cách nấu:</b> *stew* hầm, *boil* luộc, *fry* rán, *steam* hấp, *roast* quay, *grill* nướng, *smoke* hun khói<br><b>Cách nhìn</b> và <b>cách chất lỏng thoát ra:</b> xem hai bảng dưới'],
        ['**(c)** Cùng tả một đặc điểm<br>*people below normal weight*', '*thin, bony, skinny, scrawny, underweight, emaciated, slender, slim*: xem bảng dưới'],
        ['**(d)** Thành cặp trái nghĩa<br>*pairs of antonyms*', '*long/short* dài, ngắn; *light/heavy* nhẹ, nặng; *alive/dead* sống, chết; *love/hate* yêu, ghét; *approve/disapprove* tán thành, phản đối; *begin/end* bắt đầu, kết thúc; *inside/outside* trong, ngoài; *upstairs/downstairs* trên lầu, dưới nhà'],
        ['**(e)** Thành nhóm đồng nghĩa<br>*pairs or trios of synonyms*', '*smart/bright/intelligent* thông minh; *conserve/preserve/safeguard* giữ gìn; *fix/repair/mend* sửa chữa; *kind/sort/type/variety* loại; *happy/glad* vui'],
        ['**(f)** Theo hoạt động, quy trình<br>*an activity or a process*', '<b>Làm việc nhà:</b> *clean the rooms* dọn phòng, *do the washing* giặt giũ, *iron the clothes* ủi đồ, *get the food* đi chợ, *prepare a meal* nấu ăn, *wash up* rửa chén<br><b>Nghiên cứu:</b> *make hypotheses* đặt giả thuyết, *collect data* thu thập số liệu, *analyze data* phân tích, *get results* có kết quả, *come to conclusions* rút ra kết luận'],
        ['**(g)** Theo giới tính, tuổi, hoặc cả hai<br>*sex, age, age and sex*', '<b>Nam:</b> *waiter, tiger, actor, host, landlord, sir* · <b>Nữ:</b> *waitress, tigress, actress, hostess, landlady, madam*<br><b>Tuổi:</b> *grown-ups, adults, elderly people, middle-aged people, teenagers, children, infants, babies*'],
      ] }),
      tb({ cap: 'Tuổi và giới tính cùng lúc: ngựa và chó', pg: '24', head: ['Nét nghĩa', '*horse* ngựa', '*dog* chó'], rows: [
        [F('+male', '+fully grown'), '*stallion* ngựa đực', '*dog* chó đực'],
        [F('+female', '+fully grown'), '*mare* ngựa cái', '*bitch* chó cái'],
        [F('±male', '−fully grown'), '*foal* ngựa con', '*puppy* chó con'],
      ] }),
      p('Notice *dog*: it names the whole species and also the male. One word does two jobs.', 'Để ý từ *dog*: nó vừa gọi chung cả loài, vừa gọi riêng con đực. Một từ làm hai việc.'),
      h3('', 'Ways of looking', 'Năm cách nhìn', '22'),
      tb({ head: ['Từ', 'Nhìn thế nào', 'Ví dụ'], rows: [
        ['*gaze*', 'nhìn **lâu và chăm chú**, thường vì ngạc nhiên hoặc ngưỡng mộ', '*She gazed at me in disbelief when I told her the news.*<br>Cô ấy sững sờ nhìn tôi khi nghe tôi báo tin.'],
        ['*glance*', 'liếc **nhanh** một cái', '*She glanced shyly at him and then lowered her eyes.*<br>Cô e thẹn liếc nhìn anh rồi cúi mặt.'],
        ['*peer*', 'nhìn **sát và kỹ**, như thể không thấy rõ', '*peer out of the window, peer over one’s spectacles*<br>dán mắt nhìn ra cửa sổ, nhìn qua gọng kính'],
        ['*squint*', '**nheo mắt**, liếc xéo, hoặc nhìn qua khe hẹp', '*squint in the light of sunshine, squint through the letter box*<br>nheo mắt vì nắng, ghé mắt nhìn qua khe hộp thư'],
        ['*stare*', 'nhìn **chằm chằm**, mắt mở to (kinh ngạc, tò mò, sợ hãi)', '*They all stared in/with amazement. It’s rude to stare.*<br>Cả bọn tròn mắt kinh ngạc. Nhìn chằm chằm là bất lịch sự.'],
      ] }),
      h3('', 'Ways a liquid escapes', 'Năm cách chất lỏng thoát ra', '22–23'),
      tb({ head: ['Từ', 'Thoát ra thế nào', 'Chất lỏng làm chủ ngữ', 'Vật chứa làm chủ ngữ'], rows: [
        ['*drip*', 'nhỏ từng **giọt**', '*Water is dripping from the pipe.*<br>Nước đang nhỏ giọt từ ống ra.', '*The pipe is dripping.*<br>Cái ống đang nhỏ giọt.'],
        ['*leak*', '**rò** ra hoặc vào qua chỗ hở, ngoài ý muốn', '*Wine is leaking from the barrel.*<br>Rượu đang rò ra khỏi thùng.', '*The barrel is leaking.*<br>Cái thùng đang rò.'],
        ['*ooze*', '**rỉ** ra chậm vì đặc', '*Blood is oozing from the wound.*<br>Máu đang rỉ ra từ vết thương.', '*The wound is oozing.*<br>Vết thương đang rỉ máu.'],
        ['*run*', '**chảy** liên tục', '*Water is running from the tap.*<br>Nước đang chảy từ vòi.', '*The tap is running.*<br>Vòi nước đang chảy.'],
        ['*seep*', '**thấm** từ từ qua khe nhỏ hoặc qua một chất', '*Oil is seeping from the engine.*<br>Dầu đang thấm ra từ động cơ.', '– (không dùng được)'],
      ] }),
      p('The last column holds the point of the comparison: four of the verbs can take the container as subject, *seep* cannot (Crowther 1992: 272).', 'Cột cuối là điểm mấu chốt của phép so sánh: bốn động từ đầu cho vật chứa làm chủ ngữ, riêng *seep* thì không (Crowther 1992: 272).'),
      h3('', 'Thin in eight ways', 'Tám cách nói “gầy”', '23'),
      scl({ l: ['approving', 'khen'], r: ['worrying', 'đáng lo'], items: [['slender', 'mảnh mai, đẹp'], ['slim', 'thon, nhất là nhờ ăn kiêng hoặc tập luyện'], ['underweight', 'thiếu cân, trung tính nhất', 'mid'], ['thin', 'gầy, từ chung nhất'], ['bony', 'trơ xương, hay nói về tay, mặt'], ['skinny', 'gầy nhom, yếu'], ['scrawny', 'gầy giơ xương, yếu'], ['emaciated', 'gầy rộc vì đói lâu ngày']] }),
      p('All eight share the feature [+below normal weight]. What separates them is the speaker’s attitude: you may wish to be as *slim* as a friend, but nobody wishes to be *scrawny* (Crowther 1992: 947).', 'Cả tám từ có chung nét [+dưới cân nặng bình thường]. Cái tách chúng ra là thái độ của người nói: ai cũng có thể ước được *slim* như bạn mình, nhưng chẳng ai ước được *scrawny* (Crowther 1992: 947).'),
      fix('Ba chỗ in sai: *turn sideways* → *turn**ed** sideways* (tr. 22); *a liquid escape* → *escape**s***, *most neural* → *most neu**t**ral* (tr. 23). Cặp *approve/disapprove* in lặp hai lần.', '22–23'),

      h('2.4', 'Lexical gaps', 'Ô trống từ vựng', '25'),
      q('The absence of a word in a particular place in *a lexical field* of a language', 'Richards và cộng sự (1987: 164)', 'Sự vắng mặt của một từ ở một vị trí nhất định trong *trường từ vựng* của một ngôn ngữ'),
      p('English has *horse* to cover *stallion*, *mare* and *foal*, and *goat* to cover *billy-goat*, *nanny-goat* and *kid*. But there is no **singular** noun that covers *bull*, *cow* and *calf* in the same way. The empty seat at the top of the third chart is a lexical gap.',
        'Tiếng Anh có *horse* để gọi chung *stallion*, *mare*, *foal*, và có *goat* để gọi chung *billy-goat*, *nanny-goat*, *kid*. Nhưng không có danh từ **số ít** nào gọi chung *bull*, *cow*, *calf* theo cách ấy. Chỗ ngồi bỏ trống ở đỉnh sơ đồ thứ ba chính là một ô trống từ vựng.'),
      hys([
        ['horse|ngựa', 'stallion|ngựa đực', 'mare|ngựa cái', 'foal|ngựa con'],
        ['goat|dê', 'billy-goat|dê đực', 'nanny-goat|dê cái', 'kid|dê con'],
        ['?|con bò', 'bull|bò đực', 'cow|bò cái', 'calf|bê'],
      ], { cap: 'Hai trường đủ từ, một trường thiếu từ ở đỉnh', pg: '25' }),
      more('Tiếng Anh có *cattle* ‘gia súc loại bò’ nhưng từ này chỉ dùng ở số nhiều: *the cattle are…*, không nói {*}*a cattle*. Trong lời nói hằng ngày, nhiều người gọi con bò nào cũng là *a cow*, kể cả khi chưa biết đực hay cái. Tiếng Việt không có ô trống ở đây: ta nói ~con bò~. Ngược lại, tiếng Việt không có một từ gọi chung ~anh, chị, em ruột~ ngắn gọn như *sibling*.', { title: 'Ô trống ở ngôn ngữ này chưa chắc trống ở ngôn ngữ kia' }),
      tip('Trường từ vựng giống một dãy ghế rạp hát. Từ nào cũng có ghế của nó. **Ô trống từ vựng** là chiếc ghế không có ai ngồi: ý thì có, mà từ thì không.', 'Hình ảnh dễ nhớ'),

      ex({
        id: 'e4', no: 4, pg: '24–25', key: 'trang 181–182', type: 'choice', cols: 3,
        en: 'Organise the given words into three semantic fields.', vi: 'Hãy xếp các từ đã cho vào ba trường từ vựng.',
        opts: ['*Articles of clothing*<small>đồ mặc</small>', '*Ways of walking*<small>cách đi</small>', '*Pairs of antonyms*<small>cặp trái nghĩa</small>'],
        note: 'Hai danh sách từ trong sách hơi lệch nhau: đề có *new*, *old*; đáp án có *short*, *long*. Trang này đưa cả bốn.',
        items: [
          { q: '*shirts* áo sơ mi', a: 0, w: 'Đồ mặc ở thân trên.' }, { q: '*end* kết thúc', a: 2, w: 'Cặp với *beginning*.' }, { q: '*forward(s)* tiến', a: 2, w: 'Cặp với *backward(s)*.' }, { q: '*new* mới', a: 2, w: 'Cặp với *old*.' },
          { q: '*hats* mũ', a: 0, w: 'Đồ đội trên đầu; vẫn tính là một món trang phục.' }, { q: '*lend* cho mượn', a: 2, w: 'Cặp với *borrow* ‘mượn’. Cùng một sự việc nhìn từ hai phía.' }, { q: '*coats* áo khoác', a: 0, w: 'Đồ khoác ngoài.' }, { q: '*shorts* quần soóc', a: 0, w: 'Đừng nhầm với tính từ *short* ‘ngắn’: có *-s* là quần.' },
          { q: '*beginning* bắt đầu', a: 2, w: 'Cặp với *end*.' }, { q: '*trousers* quần dài', a: 0, w: 'Đồ mặc ở thân dưới. Luôn ở số nhiều: *a pair of trousers*.' }, { q: '*amble*', a: 1, w: 'Đi thong thả, nhàn nhã. *He came ambling down the road.* ‘Ông ấy thong dong đi xuống đường.’' }, { q: '*out* ra', a: 2, w: 'Cặp với *in*.' },
          { q: '*limp*', a: 1, w: 'Đi khập khiễng vì đau chân. *That dog must be hurt — he’s limping.* ‘Con chó ấy chắc bị đau, nó đi cà nhắc kìa.’' }, { q: '*tiptoe*', a: 1, w: 'Đi nhón chân, khẽ và cẩn thận. *She tiptoed to the bed where the child lay asleep.* ‘Cô nhón chân tới bên giường đứa bé đang ngủ.’' }, { q: '*plod*', a: 1, w: 'Bước nặng nề nhưng đều đều. *Labourers plodded home through the muddy fields.* ‘Người làm đồng lê bước về nhà qua ruộng lầy.’' }, { q: '*socks* vớ, tất', a: 0, w: 'Đồ mang ở chân.' },
          { q: '*trudge*', a: 1, w: 'Lê bước mệt nhọc, tốn sức hơn *plod*. *He trudged along for more than 2 miles.* ‘Anh lê bước hơn hai dặm.’' }, { q: '*borrow* mượn', a: 2, w: 'Cặp với *lend*.' }, { q: '*stomp*', a: 1, w: 'Giậm chân bước đi, ồn ào, hay vì giận. *She stomped about noisily.* ‘Cô ấy đi lại giậm chân thình thịch.’' }, { q: '*in* vào', a: 2, w: 'Cặp với *out*.' },
          { q: '*stump*', a: 1, w: 'Bước cứng đờ hoặc ầm ầm. *He stumped out in fury.* ‘Anh ta giận dữ nện bước ra ngoài.’' }, { q: '*old* cũ, già', a: 2, w: 'Cặp với *new*, hoặc với *young*.' }, { q: '*backward(s)* lùi', a: 2, w: 'Cặp với *forward(s)*.' }, { q: '*tramp*', a: 1, w: 'Đi bộ đường dài, bước nặng, có khi không đích đến. *They tramped the streets, looking for somewhere to stay the night.* ‘Họ cuốc bộ khắp phố tìm chỗ ngủ qua đêm.’' },
          { q: '*long* dài', a: 2, w: 'Cặp với *short*.' }, { q: '*short* ngắn', a: 2, w: 'Cặp với *long*.' },
        ],
      }),
      tb({ cap: 'Năm từ “bước nặng nề” khác nhau ở đâu?', pg: '181', head: ['Từ', 'Gợi thêm điều gì', 'Ví dụ'], rows: [
        ['*stomp*, *stump*', 'cố ý gây tiếng động để tỏ ra tức giận', '*She slammed the door and stomped/stumped upstairs.*<br>Cô ấy đóng sầm cửa rồi giậm chân đi lên lầu.'],
        ['*stump*', 'chân cứng đờ', '*stumping up the garden path*<br>cứng nhắc bước trên lối đi trong vườn'],
        ['*stomp*', 'vụng về, ồn ào khi đi hoặc khi nhảy', '*He looked funny stomping around the dance floor.*<br>Trông anh ta thật buồn cười khi giậm chân khắp sàn nhảy.'],
        ['*plod*', 'nhịp chậm, đều, tới một đích', '*They had to plod wearily on up the hill.*<br>Họ phải mệt mỏi lê từng bước lên đồi.'],
        ['*trudge*', 'như *plod* nhưng gắng sức hơn', '*We trudged home through deep snow.*<br>Chúng tôi lội tuyết dày về nhà.'],
        ['*tramp*', 'đi rất xa, có khi không đích đến', '*They tramped the streets.*<br>Họ cuốc bộ khắp các phố.'],
      ] }),
      ex({
        id: 'e5', no: 5, pg: '25–26', key: 'trang 182', type: 'text', cols: 2,
        en: 'Fill in each blank to prove that there is no lexical gap in these fields.', vi: 'Hãy điền vào chỗ trống để chứng tỏ hai trường này không có ô trống từ vựng.',
        items: [
          { q: LX.hyHTML(['sheep|cừu', 'ram|cừu đực', 'ewe|cừu cái', '?|cừu con']), a: 'lamb', ph: 'cừu con', w: '*Lamb* {/læm/}, chữ *b* câm. Giống *horse* và *goat*, trường này đủ cả bốn chỗ.', hy: ['sheep|cừu', 'ram|cừu đực', 'ewe|cừu cái', 'lamb|cừu con'] },
          { q: LX.hyHTML(['giraffe|hươu cao cổ', 'male giraffe|con đực', '?|con cái', 'baby giraffe|con non']), a: 'female giraffe', ph: 'con cái', w: 'Tiếng Anh không có một từ riêng cho hươu cao cổ cái, nhưng ghép *female* + *giraffe* là đủ. Vì có thể diễn đạt bằng cụm từ nên sách coi trường này không có ô trống.', hy: ['giraffe|hươu cao cổ', 'male giraffe|con đực', 'female giraffe|con cái', 'baby giraffe|con non'] },
        ],
      }),
      sum(
        ['Componential analysis describes a word as a set of semantic features.', 'Phân tích nghĩa tố miêu tả một từ như một tập hợp nét nghĩa.'],
        ['A semantic field is a set of words with related meanings; it can be built in at least seven ways.', 'Trường từ vựng là tập hợp các từ liên quan về nghĩa; có ít nhất bảy cách tập hợp.'],
        ['A lexical gap is an empty seat in a field: the idea exists, the word does not.', 'Ô trống từ vựng là chỗ ngồi bỏ không trong trường: có ý mà không có từ.'],
      ),
    ],
  });
})();
