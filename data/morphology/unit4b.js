/* Unit 4, mục 3.2. Chín cách tạo từ (sách trang 94–109) */
(function () {
  const { p, lead, h, h3, q, ul, tb, cards, tip, more, fix, sum, w, ex, voc, nm } = LX.B;
  const page = (o) => LX.page('morph', { unit: 'u4', ...o });
  const { cw, say } = LX;
  /* từ + nút nghe, không cho xuống dòng ở giữa */
  const W = (word, vi) => `<span class="nw">*${word}*${vi ? ' ' + vi : ''} ${say(word)}</span>`;
  /* Chín cách tạo từ. four(đáp án, ba lựa chọn dễ nhầm) dùng cho các bài đoán quy trình của Unit 4. */
  const NINE = ['*coinage* đặt từ mới', '*borrowing* vay mượn', '*blending* pha trộn', '*clipping* cắt ngắn', '*acronymy* viết tắt chữ đầu', '*conversion* chuyển loại', '*affixation* thêm phụ tố', '*back-formation* phái sinh ngược', '*compounding* ghép từ'];
  const four = LX.store.four = (a, ...others) => { const k = [a, ...others].sort((x, y) => x - y); return { o: k.map((i) => NINE[i]), a: k.indexOf(a) }; };

  /* =============== 4. Đặt từ, vay mượn, pha trộn, cắt ngắn, viết tắt =============== */
  page({
    id: 'u4-4', nav: '4. Chín cách tạo từ (A)', short: 'Unit 4, mục 3.2.1–3.2.5', en: 'Word-formation processes: coinage to acronymy', vi: 'Các cách tạo từ (A): từ đặt từ mới đến viết tắt chữ đầu', pg: '94–97',
    blocks: [
      lead('New words appear every year. English makes them in nine ways.', 'Năm nào cũng có từ mới. Tiếng Anh tạo ra chúng bằng chín cách.'),
      tb({ cap: 'Toàn cảnh chín cách tạo từ', pg: '94–109', head: ['Quy trình', 'Làm gì', 'Ví dụ', 'Mục'], rows: [
        ['① *Coinage* · đặt từ mới', 'tạo ra một từ hoàn toàn mới', '*nylon*', '[3.2.1](#morph-u4-4-h1)'],
        ['② *Borrowing* · vay mượn', 'lấy từ của ngôn ngữ khác', '*garage* ← tiếng Pháp', '[3.2.2](#morph-u4-4-h2)'],
        ['③ *Blending* · pha trộn', 'nhập hai từ làm một, thường mỗi từ bị cắt bớt', cw('sm(oke)') + ' + ' + cw('(f)og') + ' → *smog*', '[3.2.3](#morph-u4-4-h3)'],
        ['④ *Clipping* · cắt ngắn', 'cắt bớt một từ, giữ nguyên nghĩa', cw('exam(ination)'), '[3.2.4](#morph-u4-4-h4)'],
        ['⑤ *Acronymy* · viết tắt chữ đầu', 'lấy các chữ (hoặc phần) đầu của một cụm từ', '*NATO*', '[3.2.5](#morph-u4-4-h5)'],
        ['⑥ *Conversion* · chuyển loại', 'đổi từ loại, không thêm gì', '*walk* (v) → *a walk* (n)', '[3.2.6](#morph-u4-5)'],
        ['⑦ *Affixation* · thêm phụ tố', 'gắn tiền tố hoặc hậu tố', '*re–* + *cycle* → *recycle*', '[3.2.7](#morph-u4-6-h1)'],
        ['⑧ *Back-formation* · phái sinh ngược', 'bỏ phần trông giống hậu tố', '*editor* → *edit*', '[3.2.8](#morph-u4-6-h4)'],
        ['⑨ *Compounding* · ghép từ', 'ghép hai từ trở lên', '*home* + *sick* → *homesick*', '[3.2.9](#morph-u4-6-h5)'],
      ] }),
      tip('Nhớ công thức **2A – 3B – 4C**. <br>**A**: *Acronymy, Affixation*. <br>**B**: *Back-formation, Blending, Borrowing*. <br>**C**: *Clipping, Coinage, Compounding, Conversion*. Hai cộng ba cộng bốn là chín.', 'Mẹo nhớ đủ chín cách'),

      h('3.2.1', 'Coinage', 'Đặt từ mới', '94–95'),
      p('Coinage is the creation of **totally new words**. The book lists three ways.', 'Đặt từ mới (*coinage*) là tạo ra những **từ hoàn toàn mới**. Sách nêu ba con đường.'),
      cards([
        { ic: 'wand-sparkles', en: '① Invent a name for a new product', vi: 'Đặt tên cho sản phẩm mới', body: '', ex: '*nylon* ni-lông · *aspirin* thuốc giảm đau aspirin' },
        { ic: 'flag', en: '② Let a brand name become the generic name', vi: 'Lấy nhãn hiệu làm tên chung', body: 'Tên một nhãn hiệu được dùng để gọi mọi sản phẩm cùng loại.', ex: '*Vaseline* sáp dưỡng ẩm · *Frigidaire* tủ lạnh' },
        { ic: 'drama', en: '③ Turn a proper name into a common noun', vi: 'Biến tên riêng thành danh từ chung', body: 'Tên người, tên nhân vật, tên địa danh. Xem bảng dưới.', ex: '*sandwich, robot, denim*' },
      ], { min: 280 }),
      tb({ cap: 'Từ sinh ra từ tên riêng', pg: '94–95', head: ['Từ', 'Nghĩa', 'Tên riêng đứng sau'], rows: [
        ['*sandwich*', 'bánh mì kẹp', 'Bá tước Sandwich đời thứ tư: kẹp thức ăn giữa hai lát bánh mì để vừa ăn vừa đánh bạc'],
        ['*robot*', 'người máy', 'Những người máy trong vở kịch *R.U.R.* của nhà văn Séc Karel Čapek'],
        ['*gargantuan*', 'khổng lồ', '*Gargantua*, nhân vật có sức ăn khủng khiếp do Rabelais sáng tạo'],
        ['*jumbo*', 'cỡ lớn', 'Con voi *Jumbo* do P. T. Barnum đưa sang Mỹ'],
        ['*lazy Susan*', 'mâm xoay trên bàn ăn', '*Susan*, tên một người hầu không rõ là ai'],
        ['*denim*', 'vải bò', 'Tiếng Pháp *de Nîmes* ‘từ thành phố Nîmes’'],
      ] }),
      p('Interestingly, coinage is one of the **least common** processes in English.', 'Điều thú vị: đặt từ mới lại là một trong những cách **ít gặp nhất** trong tiếng Anh.'),
      fix('Vở kịch *R.U.R.* là viết tắt của *Rossum’s Universal **Robots*** (số nhiều); sách in *Robot*.', 95),
      more('Vài chi tiết các nguồn tra cứu bổ sung:<ul class="in"><li>*Robot* gốc tiếng Séc *robota* ‘lao dịch’; Karel Čapek nói người nghĩ ra từ này là anh trai ông, Josef.</li><li>*Jumbo* đã có trong tiếng lóng từ năm 1823 với nghĩa ‘kẻ to xác vụng về’; con voi nổi tiếng làm nghĩa ‘cỡ lớn’ phổ biến.</li><li>*Aspirin* không phải tuỳ tiện đặt ra: *a(cetyl)* + *spir* (từ tên chi cây *Spiraea*) + *–in*, đăng ký nhãn hiệu năm 1899.</li><li>Nguồn gốc của *lazy Susan* đến nay chưa ai chứng minh được.</li></ul>', { title: 'Chuyện sau những cái tên', src: '[Wikipedia: R.U.R.](https://en.wikipedia.org/wiki/R.U.R.), [Wordsmith: jumbo](https://wordsmith.org/words/jumbo.html), [Cơ quan Sáng chế và Nhãn hiệu Đức: aspirin](https://www.dpma.de/en/explore/milestones/brands-with-history/aspirin), [World Wide Words: lazy Susan](https://www.worldwidewords.org/qa-laz1.htm)' }),
      more('Tiếng Việt cũng có con đường ②. Nhiều người miền Nam gọi mọi xe gắn máy là ~xe Honda~, dù xe mang nhãn hiệu khác.', { title: 'Nhãn hiệu thành tên chung ở Việt Nam' }),

      h('3.2.2', 'Borrowing', 'Vay mượn', 95),
      p('Words are taken over from another language. This is one of the **most common** processes.', 'Từ được lấy từ một ngôn ngữ khác. Đây là một trong những cách **phổ biến nhất**.'),
      tb({ head: ['Mượn từ', 'Từ tiếng Anh'], rows: [
        [nm('French', 'tiếng Pháp'), '*champagne* rượu sâm-panh · *garage* ga-ra · *beige* màu be · *rouge* phấn hồng · *couchette* giường nằm trên tàu'],
        [nm('German', 'tiếng Đức'), '*rucksack* ba lô · *kindergarten* trường mẫu giáo'],
        [nm('Italian', 'tiếng Ý'), '*cantata* bản can-tát · *opera* nhạc kịch · *concerto* bản công-xéc-tô'],
        [nm('American Indian languages', 'tiếng của người bản địa châu Mỹ (theo sách)'), '*shampoo* dầu gội · *cot* giường nhỏ (xem đính chính)'],
      ] }),
      fix('*Shampoo* và *cot* không đến từ tiếng của người bản địa châu Mỹ mà từ **tiếng Hindi** ở Ấn Độ: *chāmpo* (dạng cầu khiến của động từ ‘xoa bóp’) và *khāṭ* ‘cái giường’. Có lẽ đã lẫn *Indian* ‘Ấn Độ’ với *American Indian* ‘người bản địa châu Mỹ’. Từ thật sự mượn của họ là *raccoon* gấu mèo, *skunk* chồn hôi, *toboggan* xe trượt tuyết. Nguồn: [Dictionary.com: shampoo](https://www.dictionary.com/browse/shampoo), [Merriam-Webster: cot](https://www.merriam-webster.com/dictionary/cot), [Merriam-Webster: Native American words](https://www.merriam-webster.com/wordplay/native-american-words).', 95),
      more('Tiếng Anh cũng mượn từ tiếng Việt: *pho* ~phở~ vào từ điển Shorter Oxford năm 2007, *banh mi* ~bánh mì~ vào từ điển Oxford năm 2011. Ngược lại, tiếng Việt mượn của tiếng Pháp rất nhiều: ~xà phòng~ (*savon*), ~cà phê~ (*café*), ~nhà ga~ (*gare*), ~ga-ra~ (*garage*).', { title: 'Đường vay mượn hai chiều', src: '[Báo Quân đội nhân dân, 2007](https://en.qdnd.vn/culture-sports/culture/vietnamese-pho-enters-oxford-dictionary-386446), [cùng báo, 2011](https://en.qdnd.vn/culture-sports/culture/vietnam-s-banh-mi-added-into-oxford-english-dictionary-420523)' }),

      h('3.2.3', 'Blending', 'Pha trộn', 95),
      p('Two words are **fused into one**, usually the first part of one word with the last part of another. The results are called *blends, blendings, fusions* or *portmanteau words*.', 'Hai từ được **nhập làm một**, thường là phần đầu của từ này với phần cuối của từ kia. Sản phẩm gọi là *blends, blendings, fusions* hoặc *portmanteau words* (từ pha trộn).'),
      tb({ cap: 'Phần bị gạch là phần bỏ đi', pg: 95, head: ['Từ mới', 'Ghép từ', 'Nghĩa'], rows: [
        ['*smog*', cw('sm(oke)') + ' khói + ' + cw('(f)og') + ' sương mù', 'khói lẫn sương, một dạng ô nhiễm không khí'],
        ['*chunnel*', cw('ch(annel)') + ' eo biển + ' + cw('(t)unnel') + ' đường hầm', 'đường hầm xuyên eo biển Manche'],
        ['*smaze*', cw('sm(oke)') + ' khói + ' + cw('(h)aze') + ' mù khô', 'khói lẫn mù khô'],
        ['*motel*', cw('mo(tor)') + ' ô tô (hoặc *motorist’s* của người lái ô tô) + ' + cw('(ho)tel') + ' khách sạn', 'khách sạn cho người đi ô tô'],
        ['*slimnastics*', cw('slim') + ' thon thả + ' + cw('(gym)nastics') + ' thể dục', 'thể dục giảm cân'],
        ['*breathalyzer*', cw('breath') + ' hơi thở + ' + cw('(an)alyzer') + ' máy phân tích', 'máy đo nồng độ cồn qua hơi thở'],
        ['*bloodalyzer*', cw('blood') + ' máu + ' + cw('(an)alyzer') + ' máy phân tích', 'máy phân tích máu'],
        ['*brunch*', cw('br(eakfast)') + ' bữa sáng + ' + cw('(l)unch') + ' bữa trưa', 'bữa sáng muộn gộp với bữa trưa'],
        ['*Frenglish*', cw('Fren(ch)') + ' + ' + cw('(En)glish'), 'tiếng Pháp pha tiếng Anh'],
        ['*slanguage*', cw('slang') + ' tiếng lóng + ' + cw('(lang)uage') + ' ngôn ngữ', 'ngôn ngữ đầy tiếng lóng'],
        ['*transceiver*', cw('trans(mitter)') + ' máy phát + ' + cw('(re)ceiver') + ' máy thu', 'máy thu phát'],
        ['*bit*', cw('b(inary)') + ' nhị phân + ' + cw('(dig)it') + ' chữ số', 'bit, chữ số nhị phân'],
        ['*positron*', cw('posi(tive)') + ' dương + ' + cw('(elec)tron'), 'electron mang điện dương'],
        ['*spam*', cw('sp(iced)') + ' tẩm gia vị + ' + cw('(h)am') + ' giăm bông', 'thịt hộp Spam; ngày nay còn là thư rác'],
      ] }),
      p('Lewis Carroll, who wrote *Alice in Wonderland* and *Through the Looking-Glass*, made a speciality of inventing blends.', 'Lewis Carroll, tác giả *Alice in Wonderland* và *Through the Looking-Glass*, đặc biệt thích tự chế từ pha trộn.'),
      tb({ cap: 'Từ pha trộn của Lewis Carroll', pg: 95, head: ['Từ mới', 'Ghép từ', 'Nghĩa'], rows: [
        ['*chortle*', cw('ch(uck)le') + ' cười khúc khích + ' + cw('(sn)ort') + ' khịt mũi', 'cười khoái trá thành tiếng'],
        ['*galumph*', cw('gal(lop)') + ' phi nước đại + ' + cw('(tri)umph') + ' chiến thắng', 'chạy bịch bịch đầy đắc chí'],
        ['*slithy*', cw('sl(im)y') + ' nhớp nháp + ' + cw('(l)ith(e)') + ' mềm mại', 'nhớp mà uyển chuyển'],
        ['*mimsy*', cw('mi(serable)') + ' khốn khổ + ' + cw('(fli)msy') + ' mỏng manh', 'vừa khổ sở vừa mong manh'],
      ] }),
      q('‘Blends, although not very numerous altogether, seem to be on the rise, especially in terminology and also in trade advertisements.’', 'Arnold (1986: 142)', 'Từ pha trộn tuy nhìn chung không nhiều nhưng có vẻ đang tăng, nhất là trong thuật ngữ và quảng cáo thương mại.'),
      more('*Portmanteau* vốn là loại va li lớn có hai ngăn. Trong *Through the Looking-Glass*, nhân vật Humpty Dumpty ví *slithy* như chiếc va li ấy: hai nghĩa gói gọn trong một từ. Từ đó mới có tên *portmanteau word*. Về *spam*, cách giải thích *spiced ham* phổ biến nhất, nhưng chính hãng Hormel chưa từng xác nhận.', { title: 'Vì sao gọi là “từ va li”?', src: '[Merriam-Webster: portmanteau](https://www.merriam-webster.com/grammar/portmanteau-vs-blend), [Wikipedia: Spam](https://en.wikipedia.org/wiki/Spam_%28food%29)' }),

      h('3.2.4', 'Clipping', 'Cắt ngắn', 96),
      p('The beginning, the end, or both ends of a word are cut off. The part that is left (the **clipped word**) stands for the whole (the **full form**). Word class and basic meaning stay the same. Clipped words belong mostly to **casual speech**, not to writing or formal speech.', 'Phần đầu, phần cuối, hoặc cả hai đầu của từ bị cắt đi. Phần còn lại (**từ rút gọn**) thay cho cả từ (**dạng đầy đủ**). Từ loại và nghĩa cơ bản giữ nguyên. Từ rút gọn chủ yếu dùng trong **lời nói thân mật**, ít dùng khi viết hoặc nói trang trọng.'),
      tb({ cap: 'Cắt ở đâu?', pg: 96, cls: 'pat', head: ['Vị trí cắt', 'Quy tắc', 'Ví dụ trong sách'], rows: [
        [nm('① The end is cut', 'cắt đuôi'), 'giữ phần đầu của từ', [
          ['exam(ination)', 'kỳ thi'], ['ad(vertisement)', 'quảng cáo'], ['advert(isement)', 'quảng cáo'], ['fan(atic)', 'người hâm mộ'], ['lab(oratory)', 'phòng thí nghiệm'], ['dorm(itory)', 'ký túc xá'], ['prof(essor)', 'giáo sư'], ['gym(nasium)', 'phòng tập'], ['demo(nstration)', 'cuộc biểu tình; bản thử'], ['vac(uum cleaner)', 'máy hút bụi'],
        ].map((x) => cw(x[0]) + ' ' + x[1]).join(' · ') + '<br>Đổi cả chính tả: ' + [['bike', 'bicycle', 'xe đạp'], ['mike', 'microphone', 'mi-crô'], ['telly', 'television set', 'ti-vi'], ['trank', 'tranquilizer', 'thuốc an thần'], ['nark', 'narcotics agent', 'cảnh sát chống ma tuý'], ['tec / dick', 'detective', 'thám tử']].map((x) => `*${x[0]}* ← *${x[1]}* ${x[2]}`).join(' · ')],
        [nm('② The beginning is cut', 'cắt đầu'), 'giữ phần cuối của từ', [['(omni)bus', 'xe buýt'], ['(air)plane', 'máy bay'], ['(tele)phone', 'điện thoại']].map((x) => cw(x[0]) + ' ' + x[1]).join(' · ')],
        [nm('③ Both ends are cut', 'cắt hai đầu'), 'giữ phần giữa', cw('(in)flu(enza)') + ' bệnh cúm · ' + cw('(re)frig(erator)') + ' → *fridge* tủ lạnh (thêm *d* và *e* cho đúng cách đọc)'],
      ] }),
      more('Theo đúng vị trí cắt, *tec* giữ lại phần giữa của ' + cw('(de)tec(tive)') + ', tức là kiểu ③, dù sách xếp nó vào kiểu ①. Còn *nark*: nghĩa ‘cảnh sát chống ma tuý’ thường viết là *narc*. Chữ *nark* là một từ lóng Anh cũ hơn, nghĩa ‘kẻ chỉ điểm’, có thể gốc tiếng Romani; hai từ về sau nhập vào nhau.', { title: 'Nhìn kỹ hai ví dụ', src: '[Wordorigins: narc / nark](https://wordorigins.org/big-list-entries/narc-nark), [Merriam-Webster: narc](https://www.merriam-webster.com/dictionary/Narc)' }),

      h('3.2.5', 'Acronymy', 'Viết tắt chữ đầu', '96–97'),
      p('A word is formed from the **initials or beginning segments of a succession of words**. It may be written in capital or small letters. Some are read letter by letter; others are read like an ordinary word. Proper nouns usually keep capital letters.', 'Từ được tạo ra từ **các chữ cái đầu hoặc phần đầu của một chuỗi từ**. Có thể viết hoa hoặc viết thường. Có từ đọc rời từng chữ cái, có từ đọc liền như một từ bình thường. Tên riêng thường giữ chữ hoa.'),
      tb({ cap: 'Đọc liền như một từ', pg: '96–97', head: ['Từ', 'Phiên âm', 'Đầy đủ', 'Nghĩa'], rows: [
        [W('NATO'), '{/ˈneɪtəʊ/}', '*North Atlantic Treaty Organization*', 'Tổ chức Hiệp ước Bắc Đại Tây Dương'],
        [W('UNESCO'), '{/juːˈneskəʊ/}', '*United Nations Educational, Scientific and Cultural Organization*', 'Tổ chức Giáo dục, Khoa học và Văn hoá Liên Hợp Quốc'],
        [W('NASA'), '{/ˈnæsə/}', '*National Aeronautics and Space Administration*', 'Cơ quan Hàng không và Vũ trụ Mỹ'],
        ['*UNO*', '{/ˈjuːnəʊ/}', '*United Nations Organization*', 'Tổ chức Liên Hợp Quốc'],
        [W('laser'), '{/ˈleɪzə/}', '*light amplification by stimulated emission of radiation*', 'khuếch đại ánh sáng bằng phát xạ kích thích'],
        [W('scuba'), '{/ˈskuːbə/}', '*self-contained underwater breathing apparatus*', 'bộ thiết bị thở dưới nước tự mang theo khí'],
        [W('radar'), '{/ˈreɪdɑː/}', '*radio detecting and ranging*', 'dò tìm và định vị bằng sóng vô tuyến'],
        [W('snafu'), '{/snæˈfuː/}', '*situation normal: all fouled up*', '(lóng quân đội) rối tung cả lên. Sách in dạng gốc có một từ tục; *fouled up* là cách nói tránh'],
      ] }),
      tb({ cap: 'Đọc rời từng chữ cái', pg: 96, head: ['Từ', 'Phiên âm', 'Đầy đủ', 'Nghĩa'], rows: [
        ['*WHO*', '{/ˌdʌbljuː eɪtʃ ˈəʊ/}', '*World Health Organization*', 'Tổ chức Y tế Thế giới'],
        ['*G.I.*', '{/ˌdʒiː ˈaɪ/}', '*Government Issue*', 'lính Mỹ (theo sách: ‘đồ do chính phủ cấp’)'],
        ['*M.P.*', '{/ˌem ˈpiː/}', '*Member of Parliament*; *military police*', 'nghị sĩ; quân cảnh'],
        ['*P.M.*', '{/ˌpiː ˈem/}', '*Prime Minister*', 'thủ tướng'],
        ['*S.O.S.*', '{/ˌes əʊ ˈes/}', '*Save Our Souls*', 'tín hiệu cấp cứu (theo sách: ‘hãy cứu linh hồn chúng tôi’)'],
        ['*TV, T.V.*', '{/ˌtiː ˈviː/}', '*television*', 'truyền hình, ti-vi'],
      ] }),
      fix('Hai lời giải thích in trong sách là **nghĩa được gán về sau**. *SOS* được chọn làm tín hiệu Morse vì dễ gửi và dễ nhận (· · · – – – · · ·), không viết tắt của *Save Our Souls*. *G.I.* ban đầu là viết tắt của *galvanized iron* ‘sắt mạ kẽm’ trên danh mục đồ quân dụng Mỹ, rồi mới bị hiểu thành *government issue*. Nguồn: [Snopes: SOS](https://www.snopes.com/history/titanic/sos.asp), [Merriam-Webster: G.I.](https://www.merriam-webster.com/dictionary/G.I.)', 96),
      more('Nhiều người ngày nay phân biệt hai loại: *acronym* chỉ dùng cho từ đọc liền (*NATO, laser*), còn từ đọc rời từng chữ (*WHO, P.M.*) gọi là *initialism*. Sách gọi chung cả hai là *acronym*, và Merriam-Webster cũng ghi nhận cách dùng rộng này. *Radar* còn được giải là *radio detection and ranging*.', { title: '*Acronym* hay *initialism*?', src: '[Merriam-Webster: What’s an acronym?](https://www.merriam-webster.com/grammar/whats-an-acronym)' }),
      ex({ id: 'q1', title: 'Đoán quy trình', own: 'câu hỏi thêm, ngoài sách', type: 'choice', cols: 2, en: 'How was each word formed? All the examples come from the lesson above.', vi: 'Mỗi từ được tạo ra bằng cách nào? Các ví dụ đều nằm trong bài vừa học.',
        items: [
          { q: '*brunch*', ...four(2, 1, 3, 4), w: '*br(eakfast)* + *(l)unch*: hai từ bị cắt rồi nhập làm một.' },
          { q: '*flu*', ...four(3, 1, 2, 4), w: 'Chỉ có một từ gốc, *influenza*, bị cắt hai đầu.' },
          { q: '*kindergarten*', ...four(1, 0, 2, 4), w: 'Mượn nguyên từ tiếng Đức, nghĩa đen là ‘vườn trẻ’.' },
          { q: '*scuba*', ...four(4, 0, 2, 3), w: 'Các chữ đầu của *self-contained underwater breathing apparatus*.' },
          { q: '*sandwich*', ...four(0, 1, 2, 3), w: 'Từ tên riêng của Bá tước Sandwich. Sách xếp tên riêng biến thành danh từ chung vào *coinage*.' },
          { q: '*lab*', ...four(3, 0, 2, 4), w: '*laboratory* ‘phòng thí nghiệm’ bị cắt đuôi, chỉ giữ lại *lab*. Nghĩa và từ loại không đổi.' },
          { q: '*motel*', ...four(2, 0, 1, 3), w: 'Đầu của *motor* ‘ô tô’ nối với đuôi của *hotel* ‘khách sạn’. Hai từ gốc, từ nào cũng mất một phần.' },
          { q: '*Vaseline* (gọi chung cho mọi loại sáp)', ...four(0, 1, 3, 4), w: 'Đây là tên một nhãn hiệu. Khi được dùng để gọi mọi loại sáp tương tự, nó đã thành danh từ chung.' },
        ] }),
      sum(
        ['**Coinage** invents; **borrowing** imports.', '**Đặt từ mới** là sáng chế; **vay mượn** là nhập khẩu.'],
        ['**Blending** cuts two words and joins them; **clipping** cuts one word.', '**Pha trộn** cắt hai từ rồi nối lại; **cắt ngắn** chỉ cắt một từ.'],
        ['**Acronymy** keeps the initials of a whole phrase, read as a word or letter by letter.', '**Viết tắt chữ đầu** giữ chữ đầu của cả cụm, đọc liền hoặc đọc rời.'],
      ),
    ],
  });

  /* =============== 5. Chuyển loại =============== */
  page({
    id: 'u4-5', nav: '5. Chuyển loại', short: 'Unit 4, mục 3.2.6', en: 'Conversion', vi: 'Chuyển loại', pg: '97–102',
    blocks: [
      lead('The word looks the same but does a different job.', 'Từ trông vẫn y như cũ nhưng làm một công việc khác.'),
      p('Conversion has two subtypes. In **complete conversion** a word moves to another class **without any affix and without any change of form**. In **approximate conversion** there is a slight change of pronunciation or spelling. Most cases go from noun to verb or from verb to noun. The examples below are based on Quirk et al. (1973: 441–444).',
        'Chuyển loại có hai tiểu loại. **Chuyển loại hoàn toàn** là đưa một từ sang từ loại khác mà **không thêm phụ tố, không đổi hình thức**. **Chuyển loại gần đúng** thì có thay đổi nhẹ về phát âm hoặc chính tả. Đa số trường hợp là danh từ thành động từ hoặc động từ thành danh từ. Các ví dụ dưới đây dựa theo Quirk và cộng sự (1973: 441–444).'),
      tip('Muốn biết từ đang thuộc loại nào, hãy nhìn **chỗ đứng** của nó trong câu: *I need **a** walk* (sau *a*: danh từ), *We **walk** home* (sau chủ ngữ: động từ). Hình thức không giúp được, vị trí mới giúp.', 'Nhìn chỗ đứng, đừng nhìn mặt chữ'),
      more('Tiếng Việt chuyển loại kiểu này hằng ngày: ~cái cày~ → ~cày ruộng~, ~cái cưa~ → ~cưa gỗ~, ~muối~ → ~muối cà~, ~cái quạt~ → ~quạt cho mát~. ~Cày, cưa, quạt~ theo mẫu ‘dùng N làm công cụ’; ~muối cà~ theo mẫu ‘thêm N vào’.', { title: 'Bạn vẫn làm thế trong tiếng Việt' }),

      h('①', 'Complete conversion: major categories', 'Chuyển loại hoàn toàn: các nhóm chính', '97–98'),
      h3('', 'Lexical verb → noun', 'Động từ từ vựng → danh từ'),
      tb({ cls: 'pat', head: ['Quan hệ nghĩa', 'Nghĩa là', 'Ví dụ'], rows: [
        [nm('State', 'trạng thái'), 'từ động từ trạng thái', '*doubt* sự nghi ngờ · *love* tình yêu'],
        [nm('Event / activity', 'sự kiện, hoạt động'), 'từ động từ hành động', '*laugh* tiếng cười · *walk* cuộc đi bộ'],
        [nm('Object of V', 'đối tượng của V'), 'cái được V', '*answer* câu trả lời · *catch* mẻ cá bắt được · *buy* món hàng mua được'],
        [nm('Subject of V', 'chủ thể của V'), 'người hoặc vật V', '*bore* người gây chán · *cheat* kẻ gian lận'],
        [nm('Instrument of V', 'công cụ'), 'cái dùng để V', '*cover* cái nắp, tấm phủ · *wrap* tấm bọc, khăn choàng'],
        [nm('Manner of V-ing', 'cách thức'), 'cách V', '*throw* cách ném · *walk* dáng đi'],
        [nm('Place of V', 'nơi chốn'), 'chỗ để V', '*retreat* nơi ẩn náu · *turn* chỗ rẽ'],
      ] }),
      p('*buy* (n): ① the act of buying; ② the thing bought, as in *Carrots are the best buy this week.*', '*buy* (n): ① việc mua; ② món hàng mua được: *Carrots are the best buy this week.* ‘Tuần này mua cà rốt là hời nhất.’'),

      h3('', 'Adjective → noun', 'Tính từ → danh từ'),
      p('*daily* (= daily newspaper), *comic* (= comic actor), *(young) marrieds* (= young married people, informal). The noun was simply dropped from a familiar phrase **adjective + noun**.', '*daily* nhật báo (= *daily newspaper*), *comic* diễn viên hài (= *comic actor*), *(young) marrieds* các cặp vợ chồng trẻ (thân mật). Đơn giản là danh từ trong cụm quen thuộc **tính từ + danh từ** đã bị lược đi.'),
      p('Compare *comic* (adj) ‘funny; of or using comedy’ — *a comic song, comic opera* — with *comic* (n) ‘comedian’ — *a popular TV comic*.', 'So sánh *comic* (tính từ) ‘buồn cười; thuộc về hài kịch’: *a comic song* bài hát vui, *comic opera* nhạc kịch hài; với *comic* (danh từ) ‘diễn viên hài’: *a popular TV comic* một danh hài truyền hình.'),

      h3('', 'Noun → lexical verb', 'Danh từ → động từ từ vựng'),
      tb({ cls: 'pat', head: ['Quan hệ nghĩa', 'Nghĩa là', 'Ví dụ'], rows: [
        ['*Put in / on N*', 'cho vào N, dồn vào N', '*bottle* đóng chai · *corner* dồn vào góc'],
        ['*Deprive of N*', 'lấy N đi', '*peel* gọt vỏ · *skin* lột da'],
        ['*Use N as an instrument*', 'dùng N làm công cụ', '*brake* phanh · *knife* đâm bằng dao · *campaign* vận động, mở chiến dịch'],
        ['*Be / act as N*', 'làm nhiệm vụ của N', '*nurse* chăm sóc (người bệnh) · *referee* làm trọng tài'],
        ['*Make / change into N*', 'biến thành N', '*cash* đổi thành tiền mặt · *cripple* làm què quặt · *silence* làm cho im lặng'],
        ['*Send / go by N*', 'gửi hoặc đi bằng N', '*mail* gửi thư · *ship* chở bằng tàu · *bicycle* đi xe đạp · *motor* đi ô tô'],
        ['*Give N to*', 'thêm N vào', '*coat* phủ một lớp (sơn) · *mask* đeo mặt nạ, che giấu · *carpet* trải thảm'],
      ] }),
      voc('Ba động từ được chú nghĩa trong sách', [
        'silence|ˈsaɪləns|v [Tn]|to make somebody or something quiet|làm cho im lặng|*His voice silenced the room.* Giọng ông làm cả phòng im bặt.',
        'campaign|kæmˈpeɪn|v [I]|to work in an organised way for or against something|vận động, đấu tranh có tổ chức|*campaign against rent increases* vận động chống tăng tiền thuê nhà',
        'carpet|ˈkɑːpɪt|v [Tn]|to cover a floor with a carpet|trải thảm|*have the hallway carpeted* thuê người trải thảm hành lang',
      ]),

      h3('', 'Adjective → lexical verb', 'Tính từ → động từ từ vựng'),
      tb({ cls: 'pat', head: ['Loại động từ', 'Nghĩa là', 'Ví dụ'], rows: [
        [nm('Transitive', 'ngoại động từ'), '*make (more) Adj*<br>làm cho Adj (hơn)', '*calm* làm dịu · *dirty* làm bẩn · *wet* làm ướt: *Wet the clay before you shape it.* Hãy làm ướt đất sét trước khi nặn.'],
        [nm('Intransitive', 'nội động từ'), '*become Adj*<br>trở nên Adj', '*dry* khô đi · *empty* cạn đi, vắng đi'],
      ] }),
      ul(
        ['Sometimes a particle is added: *He **calmed** himself **down*** (made himself calm); *He **calmed down*** (became calm).', 'Đôi khi thêm tiểu từ: *He **calmed** himself **down*** ‘anh ấy tự trấn tĩnh’; *He **calmed down*** ‘anh ấy bình tĩnh lại’.'],
        ['This pattern competes with *–en*. Both may exist: *He **blacked** / **blackened** his face with soot.*', 'Mẫu này cạnh tranh với hậu tố *–en*. Có khi cả hai cùng tồn tại: *He **blacked** / **blackened** his face with soot.* ‘Anh ta bôi nhọ nồi đen mặt.’'],
      ),

      h('②', 'Complete conversion: minor categories', 'Chuyển loại hoàn toàn: các nhóm phụ', '98–102'),
      p('Some of these stay inside one word class: the *subclass* changes, for example from uncountable to countable noun.', 'Một số trường hợp vẫn ở trong cùng một từ loại, chỉ đổi **tiểu loại**, chẳng hạn từ danh từ không đếm được thành đếm được.'),
      tb({ cap: 'Đổi hẳn từ loại', pg: '98–102', cls: 'pat dir', head: ['Hướng chuyển', 'Ghi chú', 'Ví dụ'], rows: [
        [nm('Auxiliary verb → noun', 'trợ động từ → danh từ'), '*must* (n): điều phải làm, phải xem, phải nghe', '*This novel is a **must** for crime fans.* Ai mê truyện trinh thám đều phải đọc cuốn này.'],
        [nm('Phrase → noun', 'cụm từ → danh từ'), '*also-ran*: con ngựa ‘cũng chạy’ nhưng không thắng', '*My horse is always one of the **also-rans**.* Ngựa tôi cược lúc nào cũng nằm trong đám thua.'],
        [nm('Phrase → adjective', 'cụm từ → tính từ'), '*under the weather*: khó ở, hơi mệt', '*an **under-the-weather** feeling* cảm giác khó ở'],
        [nm('Affix → noun', 'phụ tố → danh từ'), '*–ism* → *ism* (n): học thuyết, chủ nghĩa', '*patriotism and other **isms*** chủ nghĩa yêu nước và các thứ ‘chủ nghĩa’ khác'],
        [nm('Adverb or preposition → verb', 'trạng từ, giới từ → động từ'), '*up* ‘lên’ (*run **up** the stairs, Stand **up**!*) → (v) bật dậy; tăng (giá)', '*She **upped** and left.* Cô ấy đứng phắt dậy bỏ đi. *They **upped** the price.* Họ tăng giá.'],
        ['', '*down* ‘xuống’ (*roll **down** the hill*) → (v) hạ gục; uống cạn', '*He **downed** his opponent.* Anh ta hạ gục đối thủ. *We **downed** our drinks and left.* Chúng tôi uống cạn ly rồi đi.'],
      ] }),
      tb({ cap: 'Đổi tiểu loại danh từ', pg: 99, cls: 'pat dir', head: ['Hướng chuyển', 'Nghĩa là', 'Ví dụ'], rows: [
        [nm('Non-count noun → count noun', 'không đếm được → đếm được'), '① *a unit of N*: một đơn vị của N<br>② *a kind of N*: một loại N<br>③ *an instance of N*: một trường hợp của N (danh từ trừu tượng)', '① *two **coffees*** hai ly cà phê<br>② *Some **paints** last longer than others.* Có loại sơn bền hơn loại khác.<br>③ *a **difficulty*** một điều khó khăn'],
        [nm('Count noun → non-count noun', 'đếm được → không đếm được'), '*N viewed as a measurable extent*: N xét như một đại lượng đo được (thường sau từ chỉ lượng)', '*a few square feet of **floor*** vài bộ vuông sàn nhà'],
        [nm('Proper noun → common noun', 'danh từ riêng → danh từ chung'), '① *a member of the class typified by N*: người thuộc kiểu của N<br>② *a person or place called N*: người hoặc nơi tên là N<br>③ *a product or work of N*: sản phẩm, tác phẩm của N<br>④ *something associated with N*: vật gắn với N', '① *a **Jeremiah*** một người bi quan (theo tên nhà tiên tri)<br>② *There are several **Cambridges**.* Có mấy nơi tên là Cambridge.<br>③ *a **Rolls Royce**, a **Sony**, a complete **Shakespeare*** một chiếc Rolls Royce, một máy Sony, trọn bộ Shakespeare<br>④ ***Wellingtons*** ủng cao su (theo Công tước Wellington)'],
        [nm('Stative noun → dynamic noun', 'danh từ tĩnh → danh từ động'), '*a fool*: ‘người ngốc’ → ‘người đang làm trò ngốc’', '*She’s not a **fool**.* Cô ấy không ngốc. (tĩnh)<br>*He’s being a **fool**.* Anh ta đang làm trò ngốc. (động)'],
      ] }),
      p('*Fool* also named the man a king or noble once paid to amuse people: a clown or jester.', '*Fool* ngày xưa còn chỉ người được vua hay quý tộc nuôi để mua vui: anh hề.'),
      tb({ cap: 'Đổi tiểu loại động từ', pg: '100–101', cls: 'pat dir', head: ['Hướng chuyển', 'Nghĩa là', 'Ví dụ'], rows: [
        [nm('Intransitive verb → transitive verb', 'nội động → ngoại động'), '*cause to V*: làm cho V', '*She **ran** out.* Cô ấy chạy ra. → *They **run** extra trains.* Họ cho chạy thêm tàu.'],
        [nm('Transitive verb → intransitive verb', 'ngoại động → nội động'), '① *can be V-ed*: có thể được V (hay đi với *well, badly*)<br>② *V oneself*: tự V mình<br>③ *V something*: lược tân ngữ<br>④ *be V-ed*: được V', '① *Your book **reads** well.* Sách của bạn đọc rất hay.<br>② *Have you **washed** yet?* Bạn tắm rửa chưa?<br>③ *We have **eaten** already.* Chúng tôi ăn rồi.<br>④ *The door **opened**.* Cửa mở ra.'],
        [nm('Intransitive verb → intensive verb', 'nội động → động từ nối'), '① *current meaning*: nghĩa hiện trạng<br>② *resulting meaning*: nghĩa kết quả', '① *He **lay** on his back.* Anh ấy nằm ngửa. → *He **lay** flat.* Anh ấy nằm dài ra.<br>② *The rain **fell** steadily.* Mưa rơi đều. → *He **fell** silent / ill / asleep.* Anh ấy lặng đi, ngã bệnh, thiếp ngủ. *She **fell** an easy prey to him.* Cô dễ dàng thành con mồi của hắn.'],
        [nm('Intensive verb → intransitive verb', 'động từ nối → nội động'), 'nghĩa của bổ ngữ nhập vào động từ', '*The milk **turned** sour.* Sữa bị chua. → *The milk **turned**.* Sữa hỏng (chua) rồi.'],
        [nm('Mono-transitive verb → complex transitive verb', 'ngoại động đơn → ngoại động phức'), '① *current meaning*: nghĩa hiện trạng<br>② *resulting meaning*: nghĩa kết quả', '① *The dog **caught** the biscuit.* Con chó bắt được cái bánh. → *We **caught** them sleeping.* Chúng tôi bắt gặp họ đang ngủ.<br>② ***Wipe** your feet.* Hãy chùi chân. → *I **wiped** it clean.* Tôi lau nó sạch bong.'],
      ] }),
      p('An **intensive verb** links the subject to a complement (*be, become, turn, lie flat*). A **mono-transitive** verb takes one object; a **complex transitive** verb takes an object plus a complement describing that object.', 'Động từ nối (*intensive verb*) nối chủ ngữ với bổ ngữ (*be, become, turn, lie flat*). **Ngoại động từ đơn** (*mono-transitive*) có một tân ngữ; **ngoại động từ phức** (*complex transitive*) có tân ngữ và bổ ngữ nói về tân ngữ đó.'),
      tb({ cap: 'Đổi tiểu loại tính từ', pg: 101, cls: 'pat dir', head: ['Hướng chuyển', 'Nghĩa là', 'Ví dụ'], rows: [
        [nm('Non-gradable adjective → gradable adjective', 'không thang độ → có thang độ'), '*legal* ‘thuộc về luật’ → ‘đúng luật, trọng luật’', '*my **legal** adviser* cố vấn pháp lý của tôi (không nói *very legal adviser*) → *a very **legal** turn of mind* một đầu óc rất trọng luật; *It’s perfectly **legal**.* Hoàn toàn hợp pháp.'],
        [nm('Stative adjective → dynamic adjective', 'tĩnh → động'), '*friendly* ‘thân thiện’ → ‘đang tỏ ra thân thiện’', '*a **friendly** smile* một nụ cười thân thiện → *He’s just being **friendly**.* Anh ấy chỉ đang tỏ ra thân thiện thôi.'],
      ] }),

      h('③', 'Approximate conversion', 'Chuyển loại gần đúng', 102),
      p('The class changes together with a small change in sound or spelling. Two patterns are regular.', 'Từ loại đổi kèm một thay đổi nhỏ về âm hoặc chính tả. Có hai mẫu đều đặn.'),
      h3('', 'Voicing of the final consonant', 'Hữu thanh hoá phụ âm cuối'),
      tb({ head: ['Danh từ (vô thanh)', 'Phiên âm', 'Động từ (hữu thanh)', 'Phiên âm', 'Âm đổi'], rows: [
        [W('advice', 'lời khuyên'), '{/ədˈvaɪs/}', W('advise', 'khuyên'), '{/ədˈvaɪz/}', '{/s → z/}'],
        [W('thief', 'kẻ trộm'), '{/θiːf/}', W('thieve', 'trộm cắp'), '{/θiːv/}', '{/f → v/}'],
        [W('sheath', 'cái bao (kiếm)'), '{/ʃiːθ/}', W('sheathe', 'tra vào bao'), '{/ʃiːð/}', '{/θ → ð/}'],
        [W('house', 'ngôi nhà'), '{/haʊs/}', '*house* cho ở', '{/haʊz/}', '{/s → z/} (chữ viết không đổi)'],
      ] }),
      h3('', 'Shift of stress', 'Dời trọng âm'),
      p('With many two-syllable words the verb is stressed on the **second** syllable and the noun on the **first**.', 'Ở nhiều từ hai âm tiết, động từ nhấn âm tiết **thứ hai**, danh từ nhấn âm tiết **thứ nhất**.'),
      tb({ cap: 'Mười bốn cặp trong sách', pg: 102, head: ['Từ', 'Danh từ', 'Nghĩa', 'Động từ', 'Nghĩa'], rows: [
        ['*conduct*', '{/ˈkɒndʌkt/}', 'hạnh kiểm', '{/kənˈdʌkt/}', 'tiến hành, chỉ huy'],
        ['*conflict*', '{/ˈkɒnflɪkt/}', 'xung đột', '{/kənˈflɪkt/}', 'mâu thuẫn'],
        ['*contrast*', '{/ˈkɒntrɑːst/}', 'sự tương phản', '{/kənˈtrɑːst/}', 'đối chiếu'],
        ['*convert*', '{/ˈkɒnvɜːt/}', 'người cải đạo', '{/kənˈvɜːt/}', 'chuyển đổi'],
        ['*convict*', '{/ˈkɒnvɪkt/}', 'người bị kết án', '{/kənˈvɪkt/}', 'kết án'],
        ['*export*', '{/ˈekspɔːt/}', 'hàng xuất khẩu', '{/ɪkˈspɔːt/}', 'xuất khẩu'],
        ['*extract*', '{/ˈekstrækt/}', 'đoạn trích', '{/ɪkˈstrækt/}', 'rút ra'],
        ['*import*', '{/ˈɪmpɔːt/}', 'hàng nhập khẩu', '{/ɪmˈpɔːt/}', 'nhập khẩu'],
        ['*insult*', '{/ˈɪnsʌlt/}', 'lời sỉ nhục', '{/ɪnˈsʌlt/}', 'lăng mạ'],
        ['*permit*', '{/ˈpɜːmɪt/}', 'giấy phép', '{/pəˈmɪt/}', 'cho phép'],
        ['*present*', '{/ˈpreznt/}', 'món quà', '{/prɪˈzent/}', 'trình bày, trao tặng'],
        ['*produce*', '{/ˈprɒdjuːs/}', 'nông sản', '{/prəˈdjuːs/}', 'sản xuất'],
        ['*rebel*', '{/ˈrebl/}', 'người nổi loạn', '{/rɪˈbel/}', 'nổi loạn'],
        ['*record*', '{/ˈrekɔːd/}', 'hồ sơ; kỷ lục; đĩa hát', '{/rɪˈkɔːd/}', 'ghi lại'],
      ] }),
      tip('**D**anh từ nhấn **đ**ầu, **động** từ nhấn **đuôi**. Đọc to: *a REcord* / *to reCORD*, *a PREsent* / *to preSENT*.', 'Danh đầu, động đuôi'),
      ex({ id: 'q1', title: 'Kiểm tra nhanh', own: 'câu hỏi thêm, ngoài sách', type: 'choice', cols: 2, en: 'In which direction has the word in bold been converted?', vi: 'Từ in đậm đã chuyển loại theo hướng nào?', opts: ['động từ → danh từ', 'danh từ → động từ', 'tính từ → động từ', 'trợ động từ → danh từ', 'giới từ → động từ'],
        items: [
          { q: '*Please **butter** the toast.*', a: 1, w: 'Có tân ngữ *the toast* nên *butter* ở đây là động từ ‘phết bơ lên’. Mẫu *give N to*, giống *coat, carpet*.' },
          { q: '*Have a **look** at this.*', a: 0, w: 'Đứng sau mạo từ *a* nên *look* ở đây là danh từ ‘cái nhìn’. Nhóm sự kiện, hoạt động, giống *a walk, a laugh*.' },
          { q: '*The room **cooled** slowly.*', a: 2, w: 'Có đuôi *–ed* nên là động từ ‘mát đi’, lấy từ tính từ *cool* ‘mát’. Mẫu *become Adj*, giống *dry, empty*.' },
          { q: '*This museum is a **must**.*', a: 3, w: 'Đứng sau mạo từ *a* nên là danh từ: ‘nơi nhất định phải tới’.' },
          { q: '*They **upped** the price.*', a: 4, w: 'Có đuôi *–ed* và có tân ngữ *the price*: đã thành động từ.' },
          { q: '*She **elbowed** her way through.*', a: 1, w: 'Có đuôi *–ed* nên là động từ, lấy từ danh từ *elbow* ‘khuỷu tay’. Dùng khuỷu tay làm công cụ để chen, giống *knife, brake*.' },
        ] }),
      sum(
        ['Conversion changes the class of a word without adding an affix.', 'Chuyển loại đổi từ loại mà không thêm phụ tố.'],
        ['Complete conversion: no change of form. Approximate conversion: final consonant voiced, or stress shifted.', 'Chuyển loại hoàn toàn: hình thức không đổi. Chuyển loại gần đúng: phụ âm cuối hữu thanh hoá, hoặc trọng âm dời chỗ.'],
        ['The main directions are verb → noun, noun → verb, adjective → noun, adjective → verb.', 'Các hướng chính: động từ → danh từ, danh từ → động từ, tính từ → danh từ, tính từ → động từ.'],
      ),
    ],
  });
})();
