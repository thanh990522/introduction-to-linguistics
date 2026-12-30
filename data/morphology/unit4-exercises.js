/* Unit 4. Bài tập 1–18 và bài đọc thêm (sách trang 109–122, đáp án trang 132–139) */
(function () {
  const { p, lead, h, ul, tb, tip, more, fix, sum, ex, nm } = LX.B;
  const page = (o) => LX.page('morph', { unit: 'u4', ...o });
  const four = LX.store.four;
  const { cw } = LX;
  /* nhát cắt đầu tiên, rồi lời giải thích */
  const C = (a, b, t) => `<div class="iccut">${LX.icCut(['', '', [a, 'b'], [b, 'b']])}</div>${t}`;
  /* đáp án tự luận bằng hai thứ tiếng */
  const two = (en, vi) => `<div class="bi"><div class="en" lang="en">${en}</div><div class="vi">${vi}</div></div>`;
  const out = (t) => `<p class="xt"><span class="tagx">ngoài sách</span> ${t}</p>`;
  /* hai vế, có dấu cách ở giữa mà vẫn là từ ghép */
  const sw = (a, b, phrase) => LX.sw(phrase ? `${a}|${b}` : `${a}&nbsp;|${b}`, phrase);

  /* =============== Bài tập 1–3 =============== */
  page({
    id: 'u4-exa', nav: 'Bài tập A: từ đơn, từ phức, từ ghép (1–3)', short: 'Unit 4, bài tập A', en: 'Exercises on simple, complex and compound words', vi: 'Bài tập A: từ đơn, từ phức, từ ghép', pg: '109–113',
    meta: 'Bấm câu trả lời, lời giải hiện ra ngay',
    blocks: [
      ex({ id: 'ex1', no: 1, pg: '109–111', key: 'tr. 132', type: 'choice', opts: ['S', 'C-FB', 'C-BB'], cols: 2,
        en: 'Make the first IC cut where a cut is possible. Then classify each word: **S** simple; **C-FB** complex, with one free form as an IC; **C-BB** complex, with two bound forms as ICs.',
        vi: 'Cắt nhát IC đầu tiên nếu cắt được, rồi xếp loại: **S** từ đơn; **C-FB** từ phức có một thành tố trực tiếp là dạng tự do; **C-BB** từ phức có cả hai thành tố trực tiếp đều phụ thuộc.',
        items: [
          { q: '*knave*', say: 'knave', a: 0, w: 'Một hình vị: ‘kẻ bất lương’ (từ cũ). Không mảnh nào của nó mang nghĩa riêng nên không cắt được.' },
          { q: '*knavish*', say: 'knavish', a: 1, w: C('knav(e)', '–ish', '*knave* đứng một mình được. *–ish* ‘có tính chất của, giống như’ tạo tính từ: ‘gian giảo, bất lương’.') },
          { q: '*graph*', say: 'graph', a: 0, w: 'Một hình vị: ‘đồ thị’ (danh từ), ‘vẽ thành đồ thị’ (động từ). Vì dùng riêng được nên trong *telegraph* ở câu 4 nó là thành tố **tự do**.' },
          { q: '*telegraph*', say: 'telegraph', a: 1, w: C('tele–', 'graph', '*tele–* ‘xa’. *graph* là một từ có thật (câu 3) nên là dạng tự do. Cả từ nghĩa là ‘đánh điện báo’.') },
          { q: '*merge*', say: 'merge', a: 0, w: 'Một hình vị: ‘hợp nhất, hoà vào nhau’. Vì dùng riêng được nên trong *emerge* ở câu 6 nó là thành tố **tự do**.' },
          { q: '*emerge*', say: 'emerge', a: 1, w: C('e–', 'merge', '*e–* ‘ra ngoài’. Trong tiếng Latin, *mergere* là ‘nhúng, chìm’, nên *emerge* là ‘nổi lên khỏi chỗ chìm’, tức ‘hiện ra’.') },
          { q: '*moron*', say: 'moron', a: 0, w: 'Một hình vị: ‘người đần độn’ (nay là lời xúc phạm). *mor–* hay *–on* đều không có nghĩa riêng ở đây.' },
          { q: '*predict*', say: 'predict', a: 2, w: C('pre–', '–dict', '*pre–* ‘trước’, *–dict* ‘nói’ (như trong *contradict*). Không có từ *dict* nên gốc này phụ thuộc. ‘Nói trước’ = ‘dự đoán’.') },
          { q: '*purist*', say: 'purist', a: 1, w: C('pur(e)', '–ist', '*pure* ‘thuần khiết’ là từ tự do; *–ist* ‘người…’ tạo danh từ: ‘người khắt khe về sự chuẩn mực, nhất là trong ngôn ngữ hay nghệ thuật’.') },
          { q: '*comical*', say: 'comical', a: 1, w: C('comic', '–al', '*comic* là từ tự do; *–al* ‘thuộc về’ tạo tính từ: ‘buồn cười, khôi hài’.') },
          { q: '*carnal*', say: 'carnal', a: 2, w: C('carn–', '–al', '*carn–* ‘thịt’ không đứng một mình được. *Carnal* ‘thuộc về xác thịt’. Cùng gốc: *carnivore* ‘động vật ăn thịt’.') },
          { q: '*sophistic*', say: 'sophistic', a: 1, w: C('sophist', '–ic', 'Đừng cắt ngay *soph–*. Phần còn lại lớn nhất, *sophist* ‘kẻ nguỵ biện’, là từ tự do; *–ic* tạo tính từ ‘có tính nguỵ biện’.') },
          { q: '*misogynist*', say: 'misogynist', a: 2, w: C('misogyn–', '–ist', '{/mɪˈsɒdʒənɪst/} ‘kẻ ghét phụ nữ’. Không có từ *misogyn*; gốc này chỉ gặp trong *misogynist* và *misogyny* {/mɪˈsɒdʒəni/} ‘sự ghét phụ nữ’. *mis(o)–* ‘ghét’ còn có trong *misanthropist* {/mɪˈsænθrəpɪst/} ‘kẻ ghét loài người’.') },
          { q: '*refusal*', say: 'refusal', a: 1, w: C('refus(e)', '–al', 'Động từ *refuse* ‘từ chối’ + *–al* ‘quá trình hoặc trạng thái’ tạo danh từ ‘sự từ chối’.') },
          { q: '*porter*', say: 'porter', a: 2, w: C('port–', '–er', '‘Người khuân vác’. *port–* ở đây nghĩa là ‘mang, vác’ (như *portable, transport*). Từ *port* ‘cảng’ chỉ trùng mặt chữ, là hình vị khác, nên gốc này vẫn tính là phụ thuộc.') },
          { q: '*enable*', say: 'enable', a: 1, w: C('en–', 'able', '*en–* ‘làm cho’ + *able* ‘có thể’ = ‘làm cho (ai) có thể’.') },
          { q: '*mete*', say: 'mete', a: 0, w: 'Một hình vị: ‘đo’. Nghĩa này nay cũ; *mete out* ‘giáng, phân phát (hình phạt)’ thì còn dùng.' },
          { q: '*meter*', say: 'meter', a: 1, w: C('met(e)', '–er', '‘Đồng hồ đo’ (ga, nước, điện…) = vật dùng để *mete* ‘đo’.') },
          { q: '*chronometer*', say: 'chronometer', a: 1, w: C('chrono–', 'meter', '*chron(o)–* ‘thời gian’ + *meter* ‘đồng hồ đo’ (câu 18) = ‘đồng hồ rất chính xác, dùng khi đi biển’.') },
          { q: '*democracy*', say: 'democracy', a: 2, w: C('demo–', '–cracy', '*dem(o)–* ‘dân’ + *–cracy* ‘chính thể, sự cai trị’ = ‘nền dân chủ’. Cùng *demo–*: *demagogue* {/ˈdeməɡɒɡ/} ‘kẻ mị dân’, *demography* {/dɪˈmɒɡrəfi/} ‘nhân khẩu học’. Cùng *–cracy*: *technocracy* ‘chế độ kỹ trị’, *bureaucracy* ‘bộ máy quan liêu’.') },
        ] }),
      tip('Chỉ cần hai câu hỏi. **Cắt được không?** Không: S. Được thì hỏi tiếp: **mảnh to có phải là một từ tiếng Anh, đúng nghĩa đó không?** Có: C-FB. Không: C-BB.', 'Hai câu hỏi là đủ'),
      fix('Tr. 110: tiếng Latin của gốc *merge* là *mergere*, sách in *merger*. Tr. 111: *technolcracy* → *technocracy*.', '110–111'),

      ex({ id: 'ex2', no: 2, pg: 112, key: 'tr. 133', type: 'choice', opts: ['Comp · từ ghép', 'GS · cấu trúc ngữ pháp'],
        en: 'Is each underlined expression a compound (**Comp**) or a grammatical structure (**GS**)? Pay no attention to hyphens or spaces, for these are deceptive.',
        vi: 'Phần gạch chân là từ ghép (**Comp**) hay cấu trúc ngữ pháp (**GS**)? Đừng dựa vào gạch nối hay khoảng trắng, chúng dễ đánh lừa. Dấu {/ˈ/} là trọng âm chính, {/ˌ/} là trọng âm phụ.',
        items: [
          { q: '*Jim’s car is a <u>hardtop</u>.*', a: 0, w: '‘Xe mui cứng’: ô tô có mui bằng kim loại. Nghĩa riêng, không chèn được gì vào giữa.' },
          { q: '*This jar has <u>a rather hard top</u>.*', a: 1, w: '‘Một cái nắp khá cứng’. *Rather* bổ nghĩa cho *hard*, chứng tỏ *hard* còn là một từ riêng.' },
          { q: '*It was a <u>jack-in-the-box</u>.*', a: 0, w: '‘Hộp hình nộm’: đồ chơi, mở nắp thì hình nộm bật lên. Không có ai tên Jack ở trong hộp cả.' },
          { q: '*<u>The plant in the box</u> is rare.*', a: 1, w: '‘Cái cây trong hộp’. *in the box* bổ nghĩa cho *plant*. Chèn được: *the plant **over there** in the **small** box*.' },
          { q: '*A <u>ˈhot ˌdog</u> is not a ˌhot ˈdog.*', a: 0, w: 'Trọng âm chính rơi vào vế đầu *hot*, dấu hiệu của từ ghép. Nghĩa riêng, không suy ra được từ hai vế: ‘bánh mì kẹp xúc xích’.' },
          { q: '*A ˈhot ˌdog is not <u>a ˌhot ˈdog</u>.*', a: 1, w: 'Nhấn danh từ: ‘một con chó đang nóng’. Thêm được *very*: *a very hot dog*.' },
          { q: '*He has a <u>dog in the manger</u> attitude.*', a: 0, w: '‘Kẻ mình không dùng được cũng không cho ai dùng’. Từ này đến từ truyện ngụ ngôn con chó nằm trong máng cỏ, không cho bò ăn.' },
          { q: '*He has <u>a dog in the manger attitude</u>.*', a: 1, w: '‘Một thái độ ích kỷ kiểu ấy’. Lần này gạch chân cả cụm: danh từ chính *attitude* được từ ghép *dog in the manger* bổ nghĩa.' },
          { q: '*She has <u>a ˌstrong ˈhold</u> on him.*', a: 1, w: 'Nhấn *hold*: ‘một sự nắm giữ chặt’, tức ảnh hưởng mạnh. *strong* là tính từ thường, nói được *a stronger hold*.' },
          { q: '*She has a <u>ˈstronghold</u> on him.*', a: 0, w: 'Nhấn *strong*, viết liền. Sách chú nghĩa là *support*. ' + out('Trong từ điển, *stronghold* thường nghĩa là ‘pháo đài, thành trì’.') },
          { q: '*George found his <u>father-in-law</u>.*', a: 0, w: '‘Bố vợ’. Ba mảnh làm thành một khối, không chèn được gì: không nói *father-in-**the**-law*. So với câu 12, nơi *in trouble* chỉ là phần bổ nghĩa.' },
          { q: '*George found <u>his father in trouble</u>.*', a: 1, w: '‘Thấy bố mình đang gặp rắc rối’. Chèn được: *his father in **serious** trouble*.' },
          { q: '*They bought it on the <u>ˈblack ˌmarket</u>.*', a: 0, w: '‘Chợ đen’: việc mua bán lén lút, trái phép. Nhấn vế đầu, nghĩa riêng, không phải khu chợ màu đen. So với câu 14.' },
          { q: '*The electricity went off, and we were caught in <u>a black, completely lightless, market</u>.*', a: 1, w: '‘Một khu chợ tối đen, không chút ánh sáng’. Cả một cụm *completely lightless* chen vào giữa *black* và *market*.' },
          { q: '*His <u>spending money</u> was a source of annoyance to his father.*', a: 0, w: '‘Tiền tiêu vặt’: tiền **để** tiêu. Danh từ chính là *money*; *spending* nêu mục đích, giống *drinking* trong *drinking-water*.' },
          { q: '*<u>His spending money</u> was a source of annoyance to his father.*', a: 1, w: '‘Cách anh ta tiêu tiền’. *spending* là động từ dạng *–ing*, *money* là tân ngữ của nó. Thử: *His spending **so much** money*.' },
        ] }),
      fix('Câu 14 ở tr. 112 và 133 thiếu động từ: sách in *we caught in*, đúng ra là *we **were** caught in*. Câu 13 ở đề in *in the black market*, ở đáp án in *on the black market*; cách nói thông dụng là *on*.', '112, 133'),

      ex({ id: 'ex3', no: 3, pg: 113, key: 'tr. 134–135', type: 'choice', opts: ['S', 'C-FB', 'C-BB', 'Comp', 'GS'], cols: 2,
        en: 'Classify each item: **S** simple; **C-FB** complex, one free form as an IC; **C-BB** complex, two bound forms as ICs; **Comp** compound; **GS** grammatical structure. Make the first IC cut in C-FB, C-BB and Comp.',
        vi: 'Xếp loại: **S** từ đơn; **C-FB** từ phức, một IC tự do; **C-BB** từ phức, hai IC phụ thuộc; **Comp** từ ghép; **GS** cấu trúc ngữ pháp. Với C-FB, C-BB và Comp, hãy cắt nhát IC đầu tiên.',
        items: [
          { q: '*sharpshooter*', say: 'sharpshooter', a: 3, w: C('sharp', 'shooter', '‘Tay thiện xạ’: người bắn súng giỏi. Nhấn vế đầu, nghĩa riêng.') },
          { q: '*a sharp shooter*', a: 4, w: 'Cụm danh từ: tính từ *sharp* bổ nghĩa cho danh từ *shooter*. Viết rời, và chèn thêm được: *a sharp **young** shooter*.' },
          { q: '*act*', say: 'act', a: 0, w: 'Một hình vị: ‘hành động’. Vì dùng riêng được nên trong *react* ở câu 4 nó là thành tố **tự do**.' },
          { q: '*react*', say: 'react', a: 1, w: C('re–', 'act', '*re–* ‘lại, đáp lại’ là dạng phụ thuộc, *act* ‘hành động’ là dạng tự do (câu 3). Cả từ: ‘hành động đáp lại’, tức ‘phản ứng’.') },
          { q: '*storekeeper*', say: 'storekeeper', a: 3, w: C('store', 'keeper', '‘Chủ cửa hàng’ = *the keeper of a store*. Hai căn tố tự do *store* và *keep*, thêm *–er*.') },
          { q: '*Highlander*', say: 'Highlander', a: 1, w: C('Highland', '–er', '‘Người ở vùng Highland’ (cao nguyên Scotland). *–er* gắn vào cả khối *Highland*, không có từ *lander* theo nghĩa này. Bản thân *Highland* lại là từ ghép: *high* + *land*.') },
          { q: '*apparatus*', say: 'apparatus', a: 0, w: 'Một hình vị: ‘thiết bị, bộ máy’. Từ dài bốn âm tiết {/ˌæpəˈreɪtəs/}, nhưng không mảnh nào có nghĩa riêng trong tiếng Anh ngày nay.' },
          { q: '*contain*', say: 'contain', a: 2, w: C('con–', '–tain', '*–tain* ‘giữ’, gặp lại ở *retain, maintain*, không đứng một mình được; *con–* cũng vậy. Cả từ: ‘chứa đựng’, tức giữ ở bên trong.') },
          { q: '*recur*', say: 'recur', a: 2, w: C('re–', '–cur', '*re–* ‘lại’ + *–cur* ‘chạy’ (như *occur, incur*) = ‘tái diễn’.') },
          { q: '*current*', say: 'current', a: 2, w: C('cur(r)–', '–ent', 'Vẫn gốc ‘chạy’ của câu 9: ‘đang diễn ra’ hoặc ‘dòng chảy’.') },
          { q: '*unearth*', say: 'unearth', a: 1, w: C('un–', 'earth', '*un–* ‘đưa ra khỏi’ + *earth* ‘đất’ = ‘đào lên, khám phá ra’.') },
          { q: '*referee*', say: 'referee', a: 1, w: C('refer', '–ee', '‘Trọng tài’ = người được các cầu thủ *refer to* ‘nhờ phân xử’. *–ee* chỉ người chịu tác động.') },
          { q: '*solve*', say: 'solve', a: 0, w: 'Một hình vị: ‘giải, giải quyết’. Vì dùng riêng được nên trong *dissolve* (câu 14) và *solvent* (câu 15) nó là thành tố **tự do**.' },
          { q: '*dissolve*', say: 'dissolve', a: 1, w: C('dis–', 'solve', '‘Hoà tan; giải tán’. *solve* là từ có thật nên tính là dạng tự do.') },
          { q: '*solvent*', say: 'solvent', a: 1, w: C('solv(e)', '–ent', '‘Dung môi’: chất có khả năng hoà tan chất khác. *solve* là dạng tự do (câu 13), rụng *e* trước nguyên âm; *–ent* là hậu tố.') },
          { q: '*ˈbull’s ˌeye* ‘hồng tâm’', a: 3, w: C('bull’s', 'eye', 'Nhấn vế đầu, nghĩa riêng: tâm của tấm bia, không dính dáng tới con bò nào.') },
          { q: '*the ˌbull’s ˈeye* ‘con mắt của con bò’', a: 4, w: 'Nhấn *eye*. Sở hữu cách bình thường, chèn được: *the bull’s **left** eye*.' },
          { q: '*passbook*', say: 'passbook', a: 3, w: C('pass', 'book', '‘Sổ tiết kiệm’: sổ ngân hàng ghi tiền gửi, tiền rút. *pass* và *book* đều là từ dùng riêng được, nên đây là từ ghép.') },
          { q: '*disapproval*', say: 'disapproval', a: 1, w: C('disapprove', '–al', '*disapprove* ‘không tán thành’ + *–al* = ‘sự không tán thành’. Gỡ *–al* trước vì *–al* tạo danh từ từ **động từ**.') },
          { q: '*inaccessible*', say: 'inaccessible', a: 1, w: C('in–', 'accessible', '*in–* ‘không’ + *accessible* ‘tiếp cận được’. Không có động từ hay danh từ *inaccess*.') },
        ] }),
      fix('Tr. 113 và 134 chú *sharpshooter* là *one who is **killed** at a shooting* ‘người bị giết’; phải là *one who is **skilled** at shooting* ‘người bắn giỏi’. Tr. 113 in nhãn *WCp*, chính là *Comp* ở đáp án.', '113, 134'),
    ],
  });

  /* =============== Bài tập 4–8 =============== */
  page({
    id: 'u4-exb', nav: 'Bài tập B: cắt, trộn, viết tắt (4–8)', short: 'Unit 4, bài tập B', en: 'Exercises: clipping, blending, acronymy, back-formation', vi: 'Bài tập B: cắt ngắn, pha trộn, viết tắt, phái sinh ngược', pg: '114–115',
    meta: 'Gõ câu trả lời bằng tiếng Anh, không phân biệt chữ hoa chữ thường',
    blocks: [
      ex({ id: 'ex4', no: 4, pg: 114, key: 'tr. 135', type: 'text', cols: 2,
        en: 'Give the original words from which these clipped words were formed.', vi: 'Viết từ gốc đầy đủ của các từ rút gọn sau.',
        items: [
          { q: '*ad*', a: 'advertisement', w: cw('ad(vertisement)') + ' Giữ phần đầu, bỏ phần cuối: **cắt đuôi**. Nghĩa ‘quảng cáo’ và từ loại danh từ đều giữ nguyên.' },
          { q: '*gas*', a: 'gasoline|gasolene', w: cw('gas(oline)') + ' **Cắt đuôi.** *gasoline* là từ của tiếng Anh Mỹ chỉ ‘xăng’. Đừng lẫn với *gas* ‘khí’: hai từ chỉ trùng mặt chữ.' },
          { q: '*taxi*', a: 'taximeter|taxicab|taximeter cab', w: cw('taxi(meter)') + ' **Cắt đuôi.** *taximeter* là ‘đồng hồ tính cước’, rồi thành tên của chính chiếc xe gắn nó. ' + out('Đường đi đầy đủ là *taximeter cab* → *taxicab* → *taxi*, từ năm 1907.') },
          { q: '*cab*', a: 'cabriolet', w: cw('cab(riolet)') + ' **Cắt đuôi.** *cabriolet* vốn là ‘xe ngựa hai bánh’. Cái xe đổi theo thời, còn tên ngắn ở lại: nay *cab* là ‘xe tắc-xi’.' },
          { q: '*frat*', a: 'fraternity', w: cw('frat(ernity)') + ' **Cắt đuôi.** ‘Hội nam sinh viên’ ở đại học Mỹ. Dạng ngắn mang giọng thân mật.' },
          { q: '*photo*', a: 'photograph', w: cw('photo(graph)') + ' **Cắt đuôi.** ‘Bức ảnh’. Chỗ cắt ở đây trùng đúng ranh giới hai hình vị *photo–* ‘ánh sáng’ và *–graph* ‘ghi, vẽ’.' },
          { q: '*gin*', a: 'geneva|genever', w: '*geneva* → *gin*. **Cắt đuôi**, đổi chính tả *gen* thành *gin*. ‘Rượu gin’. ' + out('*Geneva* này không phải thành phố Geneva mà là tiếng Hà Lan *genever* ‘cây bách xù’, thứ quả tạo hương cho rượu.') },
          { q: '*curio*', a: 'curiosity', w: cw('curio(sity)') + ' **Cắt đuôi.** *curiosity* có hai nghĩa: ‘tính tò mò’ và ‘vật hiếm lạ’. *curio* chỉ giữ nghĩa thứ hai.' },
          { q: '*wig*', a: 'periwig', w: cw('(peri)wig') + ' Bỏ phần đầu, giữ phần cuối: **cắt đầu**. ‘Bộ tóc giả’. Ngày nay người ta hầu như chỉ dùng dạng ngắn.' },
          { q: '*bra*', a: 'brassiere|brassière', w: cw('bra(ssière)') + ' **Cắt đuôi.** ‘Áo ngực’, từ gốc tiếng Pháp. Ngày nay người ta hầu như chỉ dùng dạng ngắn.' },
          { q: '*brandy*', a: 'brandy wine|brandywine|brandy-wine', w: cw('brandy( wine)') + ' **Cắt đuôi.** ‘Rượu mạnh’ cất từ rượu vang, nên tên đầy đủ có chữ *wine*. ' + out('Tiếng Anh mượn của tiếng Hà Lan *brandewijn*.') },
          { q: '*pike* (road)', a: 'turnpike', w: cw('(turn)pike') + ' **Cắt đầu.** ‘Đường có thu phí’. Đề ghi thêm *road* để khỏi nhầm với *pike* ‘cá chó’ và *pike* ‘cây giáo’.' },
          { q: '*memo*', a: 'memorandum', w: cw('memo(randum)') + ' **Cắt đuôi.** ‘Bản ghi nhớ’. Dạng ngắn sống như một danh từ bình thường, số nhiều là *memos*.' },
          { q: '*cello*', a: 'violoncello', w: cw('(violon)cello') + ' **Cắt đầu.** ‘Đàn xen-lô’. Từ gốc mượn của tiếng Ý.' },
          { q: '*bus*', a: 'omnibus', w: cw('(omni)bus') + ' **Cắt đầu.** *omnibus* là ‘xe chở khách’, *bus* là ‘xe buýt’. ' + out('*Omnibus* trong tiếng Latin nghĩa là ‘cho mọi người’.') },
          { q: '*coon*', a: 'raccoon|racoon', w: cw('(rac)coon') + ' **Cắt đầu.** ‘Con gấu mèo’. ' + out('Đừng dùng dạng rút gọn này: nó còn là một từ miệt thị nặng nề nhắm vào người da đen. Hãy nói *raccoon*.') },
          { q: '*Phil*', a: 'Philip|Phillip', w: cw('Phil(ip)') + ' **Cắt đuôi.** Tên gọi thân mật cũng là một kiểu cắt ngắn; các câu từ 17 đến 24 đều là tên riêng.' },
          { q: '*Joe*', a: 'Joseph', w: cw('Jo(seph)') + ' → *Joe*. **Cắt đuôi**, rồi viết thêm *e* ở cuối.' },
          { q: '*Tom*', a: 'Thomas', w: cw('T(h)om(as)') + ' **Cắt đuôi.** *Th* trong tên này đọc là {/t/}, nên dạng ngắn viết luôn là *T*.' },
          { q: '*Al*', a: 'Albert|Alfred|Alvin', all: true, w: 'Ba tên khác nhau cùng rút gọn thành *Al*: ' + cw('Al(bert)') + ', ' + cw('Al(fred)') + ', ' + cw('Al(vin)') + '. **Cắt đuôi.** Vì thế khi gặp *Al*, phải nhờ ngữ cảnh mới biết tên đầy đủ.' },
          { q: '*Fred*', a: 'Frederick|Fredrick|Frederic|Alfred', w: cw('Fred(erick)') + ' **Cắt đuôi.** *Fred* cũng có thể là dạng cắt **đầu** của *Alfred*, nên trả lời *Alfred* vẫn được tính đúng.' },
          { q: '*Bert*', a: 'Albert|Herbert|Robert|Hubert|Bertram|Gilbert', w: cw('(Al)bert') + ' **Cắt đầu.** So với *Al* ở câu 20: cùng một tên *Albert*, cắt hai đầu khác nhau thì được hai tên gọi.' },
          { q: '*Gene*', a: 'Eugene', w: cw('(Eu)gene') + ' **Cắt đầu**: bỏ *Eu–*, giữ phần cuối *gene*. Đứng một mình thành tên riêng nên viết hoa chữ *G*.' },
          { q: '*Beth*', a: 'Elizabeth|Elisabeth', w: cw('(Eliza)beth') + ' **Cắt đầu**: bỏ *Eliza–*, giữ *beth*. Cũng tên ấy mà cắt đuôi thì được *Eliza*.' },
          { q: '*maitre d’* {/ˌmeɪtrə ˈdiː/}', a: 'maitre d\'hotel|maitre d\' hotel|maître d\'hôtel|maitre d hotel|maître d\'hotel', w: cw('maitre d’(hotel)') + ' {/ˌmeɪtrə dəʊˈtel/} ‘người quản lý phục vụ trong nhà hàng’, gốc tiếng Pháp. **Cắt đuôi**: bỏ *hotel*, giữ cả chữ *d’* nên nay đọc là {/diː/}.' },
        ] }),

      ex({ id: 'ex5', no: 5, pg: 114, key: 'tr. 135', type: 'text', set: true, cols: 2,
        en: 'Give the original of each of the following blends.', vi: 'Viết hai từ gốc của mỗi từ pha trộn. Gõ dạng ~từ 1 + từ 2~.',
        items: [
          { q: '*smog*', a: 'smoke + fog', w: cw('sm(oke)') + ' + ' + cw('(f)og') + ' Đầu của từ thứ nhất nối với đuôi của từ thứ hai. Nghĩa cũng trộn theo: *smoke* ‘khói’ và *fog* ‘sương mù’ thành ‘khói lẫn sương’.' },
          { q: '*telecast*', a: 'television + broadcast', w: cw('tele(vision)') + ' + ' + cw('(broad)cast') + ' Đầu của *television* ‘truyền hình’ nối với đuôi của *broadcast* ‘phát sóng’: ‘phát sóng truyền hình; chương trình truyền hình’.' },
          { q: '*electrocute*', a: 'electricity + execute|electric + execute|electro + execute', w: cw('electr(icity)') + ' + *o* + ' + cw('(exe)cute') + ' Đầu của *electricity* ‘điện’ nối với đuôi của *execute* ‘xử tử’, ở giữa có thêm nguyên âm nối *o*: ‘xử tử bằng điện, giật điện chết’.' },
          { q: '*splatter*', a: 'splash + spatter', w: cw('spl(ash)') + ' + ' + cw('(sp)atter') + ' Đầu của *splash* ‘làm bắn nước’ nối với đuôi của *spatter* ‘bắn lấm tấm’: ‘bắn tung toé’. Hai từ gốc vốn đã gần nghĩa nhau.' },
          { q: '*Amerindian*', a: 'American + Indian', w: cw('Amer(ican)') + ' + ' + cw('Indian') + ' Chỉ từ thứ nhất bị cắt, từ thứ hai *Indian* giữ nguyên: ‘(thuộc) người bản địa châu Mỹ’.' },
          { q: '*Eurasian*', a: 'European + Asian|Europe + Asian|Europe + Asia', w: cw('Eur(opean)') + ' + ' + cw('Asian') + ' Chỉ từ thứ nhất bị cắt, từ thứ hai *Asian* giữ nguyên: ‘(thuộc) Á–Âu’.' },
          { q: '*newsboy*', a: 'newspaper boy', w: cw('news(paper)') + ' + ' + cw('boy') + ' Chỉ từ thứ nhất bị cắt. *news* ở đây là *newspaper* ‘tờ báo’ chứ không phải ‘tin tức’: ‘cậu bé bán báo, giao báo’.' },
          { q: '*medicare*', a: 'medical care', w: cw('medi(cal)') + ' + ' + cw('care') + ' Chỉ từ thứ nhất bị cắt: *medical* ‘thuộc y tế’ + *care* ‘chăm sóc’. Viết hoa, *Medicare* là chương trình bảo hiểm y tế cho người cao tuổi ở Mỹ.' },
        ] }),

      ex({ id: 'ex6', no: 6, pg: '114–115', key: 'tr. 136', type: 'text',
        en: 'Give the blends that result from fusing these words.', vi: 'Trộn các từ sau thành một từ mới.',
        items: [
          { q: '*happening* ‘sự việc’ + *circumstances* ‘hoàn cảnh’', a: 'happenstances|happenstance', w: cw('happen(ing)') + ' + ' + cw('(circum)stances') + ' Giữ phần đầu của *happening*, giữ phần cuối của *circumstances*: ‘những việc xảy ra tình cờ’. Dạng số ít *happenstance* cũng được tính đúng.' },
          { q: '*automobile* ‘ô tô’ + *omnibus* ‘xe chở khách’', a: 'autobus', w: cw('auto(mobile)') + ' + ' + cw('(omni)bus') + ' Giữ phần đầu của *automobile*, giữ phần cuối của *omnibus*: ‘xe buýt’. Ngày nay người ta thường chỉ nói *bus*.' },
          { q: '*escalade* ‘sự leo thành bằng thang’ + *elevator* ‘thang máy’', a: 'escalator', w: cw('escala(de)') + ' + ' + cw('(eleva)tor') + ' ‘thang cuốn’. ' + out('*Escalator* vốn là nhãn hiệu, đăng ký năm 1900; các nguồn giải thích thành phần của nó không giống nhau ([Wikipedia: escalator](https://en.wikipedia.org/wiki/Escalator)).') },
          { q: '*blare* ‘kêu inh ỏi’ hoặc *blow* ‘thổi’ + *spurt* ‘phun vọt’', a: 'blurt', w: '*bl–* + ' + cw('(sp)urt') + ' Giữ phần đầu *bl–* của *blare* hay *blow*, giữ phần cuối của *spurt*: ‘buột miệng nói ra’. Dễ nhớ: lời nói **phun vọt** ra khỏi miệng.' },
          { q: '*squall* ‘gào thét’ + *squeak* ‘kêu chít chít’', a: 'squawk', w: '‘Kêu quang quác’. Hai từ gốc cùng mở đầu bằng *squ–*. ' + out('Từ điển Merriam-Webster cũng ghi *squawk* **có lẽ** do hai từ này trộn lại ([Merriam-Webster: squawk](https://merriam-webster.com/dictionary/squawk)).') },
        ] }),

      ex({ id: 'ex7', no: 7, pg: 115, key: 'tr. 136', type: 'text', cols: 2,
        en: 'Pronounce these acronyms and give their originals.', vi: 'Đọc to các từ viết tắt sau rồi viết dạng đầy đủ.',
        items: [
          { q: '*UN*', a: 'United Nations|the United Nations', w: '‘Liên Hợp Quốc’. Đọc rời từng chữ: {/ˌjuː ˈen/}. Âm đầu là {/j/}, một phụ âm, nên người ta nói *a UN report*, không nói {*}*an UN report*.' },
          { q: '*MC*', a: 'Master of Ceremonies', w: '‘Người dẫn chương trình’. Đọc rời từng chữ: {/ˌem ˈsiː/}. Từ nhỏ *of* không được lấy chữ đầu.' },
          { q: '*BBC*', a: 'British Broadcasting Corporation', w: '‘Tập đoàn Phát thanh – Truyền hình Anh’. Đọc rời từng chữ: {/ˌbiː biː ˈsiː/}, trọng âm chính rơi vào chữ cuối.' },
          { q: '*AD*', a: 'anno Domini|in the year of our Lord', w: '‘Sau Công nguyên’. Đọc rời từng chữ: {/ˌeɪ ˈdiː/}. Đây là chữ đầu của tiếng **Latin**, nghĩa đen ‘vào năm của Chúa’, không phải *after death*.' },
          { q: '*BC*', a: 'before Christ', w: '‘Trước Công nguyên’. Đọc rời từng chữ: {/ˌbiː ˈsiː/}. Khác với *AD* ở câu 4, hai chữ này là chữ đầu của tiếng **Anh**.' },
          { q: '*TESL*', a: 'Teaching English as a Second Language|Teaching of English as a Second Language', w: '{/ˌtiː iː es ˈel/} hoặc {/ˈtesl/}: dạy tiếng Anh như ngôn ngữ thứ hai. Đọc rời hay đọc liền đều được.' },
          { q: '*EFL*', a: 'English as a Foreign Language', w: '‘Tiếng Anh như một ngoại ngữ’. Đọc rời từng chữ: {/ˌiː ef ˈel/}. Hai từ nhỏ *as* và *a* không được lấy chữ đầu.' },
          { q: '*VIP*', a: 'very important person', w: '‘Nhân vật rất quan trọng’. Đọc rời từng chữ: {/ˌviː aɪ ˈpiː/}, khác với *FIFA* ở câu 9, đọc liền như một từ.' },
          { q: '*FIFA*', a: 'Fédération Internationale de Football Association|Federation Internationale de Football Association|Federation of International Football Associations|International Federation of Association Football', w: '{/ˈfiːfə/} Liên đoàn Bóng đá Quốc tế, đọc liền như một từ. Đáp án trong sách in *Federation of International Football Associations*; tên chính thức là tiếng Pháp.' },
          { q: '*NAM*', a: 'National Association of Manufacturers', w: '‘Hiệp hội các nhà sản xuất quốc gia’ của Mỹ. Đọc rời từng chữ: {/ˌen eɪ ˈem/}. Từ nhỏ *of* không được lấy chữ đầu.' },
        ] }),
      fix('*FIFA* viết tắt từ tên tiếng Pháp *Fédération Internationale de Football Association*. Nguồn: [FIFA: 120 năm thành lập](https://inside.fifa.com/fr/organisation/media-releases/la-fifa-celebre-le120e-anniversaire-de-sa-creation-a-paris).', 136),

      ex({ id: 'ex8', no: 8, pg: 115, key: 'tr. 136–137', type: 'text', cols: 2,
        en: 'These verbs are back-formations. Write the words from which they are formed.', vi: 'Các động từ sau đều do phái sinh ngược mà có. Viết từ gốc của chúng.',
        items: [
          { q: '*bootleg*', a: 'bootlegger|bootlegging', w: 'Theo sách, danh từ *bootlegger* ‘kẻ buôn rượu lậu’ có trước. Bỏ *–er* ‘người làm việc gì’ thì còn động từ *bootleg* ‘buôn lậu (rượu, băng đĩa)’.' },
          { q: '*typewrite*', a: 'typewriter|typewriting', w: '*typewriter* ‘máy đánh chữ’ có trước. Bỏ *–er* theo khuôn *writer → write* thì được động từ *typewrite* ‘đánh máy’.' },
          { q: '*coronate*', a: 'coronation', w: 'Từ *coronation* ‘lễ đăng quang’, bỏ *–ion*, thêm *e*: ‘làm lễ đăng quang cho’. Động từ thường dùng hơn là *crown*.' },
          { q: '*resurrect*', a: 'resurrection', w: '*resurrection* ‘sự sống lại’ có trước. Bỏ *–ion* theo khuôn *direction → direct* thì được động từ *resurrect* ‘làm sống lại’.' },
          { q: '*baby-sit*', a: 'baby-sitter|babysitter|baby sitter|baby-sitting|babysitting|baby sitting', w: '*baby-sitter* ‘người trông trẻ’ có trước. Bỏ *–er* theo khuôn *singer → sing* thì được động từ ‘trông trẻ’. Xuất phát từ *baby-sitting*, bỏ *–ing*, cũng được tính đúng.' },
          { q: '*advance-register*', a: 'advance-registration|advance registration', w: '*advance-registration* ‘sự đăng ký trước’ có trước. Bỏ *–ation*, viết lại đuôi *–er* theo khuôn *registration → register*: ‘đăng ký trước’.' },
          { q: '*laze*', a: 'lazy|laziness', w: 'Tính từ *lazy* ‘lười’ có trước. Người nói coi *–y* là hậu tố như trong *rainy*, bỏ nó đi rồi thêm *e*: động từ *laze* ‘nằm ườn, lười nhác’.' },
          { q: '*jell*', a: 'jelly', w: 'Danh từ *jelly* ‘thạch’ có trước. Bỏ *–y* thì được động từ *jell* ‘đông lại như thạch’; nghĩa bóng: ‘(ý tưởng) thành hình rõ ràng’.' },
          { q: '*escalate*', a: 'escalator|escalation', w: '*escalator* ‘thang cuốn’ có trước. Bỏ *–or*, thêm *e* theo khuôn *operator → operate*: ‘leo thang, tăng dần’.' },
          { q: '*reminisce*', a: 'reminiscence', w: '*reminiscence* ‘sự hồi tưởng’ có trước. Bỏ *–ence*, thêm *e* thì được động từ *reminisce* {/ˌremɪˈnɪs/} ‘hồi tưởng’.' },
          { q: '*orate*', a: 'oration|orator', w: '*oration* ‘bài diễn văn’ có trước. Bỏ *–ion*, thêm *e* theo khuôn *creation → create*: ‘diễn thuyết (dài dòng)’.' },
          { q: '*donate*', a: 'donation', w: '*donation* ‘sự quyên góp’ có trước. Bỏ *–ion*, thêm *e* theo khuôn *creation → create*: ‘quyên góp, tặng’.' },
          { q: '*televise*', a: 'television', w: '*television* ‘truyền hình’ có trước. Bỏ *–ion*, thêm *e* theo khuôn *revision → revise*: ‘phát trên truyền hình’.' },
        ] }),
      tip('Ba bài, ba thao tác. **Cắt ngắn** (bài 4): một từ, cắt cho gọn, từ loại giữ nguyên. **Pha trộn** (bài 5–6): hai từ, cắt rồi dán. **Phái sinh ngược** (bài 8): một từ, bỏ cái đuôi, ra **động từ** mới.', 'Phân biệt cho chắc'),
    ],
  });

  /* =============== Bài tập 9–14 =============== */
  const REL = { a: '① để làm gì', b: '② A làm việc B', c: '③ tác động lên cái gì', d: '④ từ đâu ra, nhờ cái gì', e: '⑤ ở đâu, khi nào', f: '⑥ khác' };
  const cp = (n, w0, en, vi, r, why) => ({ q: `*${w0}*`, say: w0.replace(' (fig.)', ''), a: `*= ${en}*`, w: `‘${vi}’. ${why} Quan hệ: **${REL[r]}**.` });
  const PH = ['cụm danh từ (noun phrase)', 'danh từ ghép (compound noun)'];
  page({
    id: 'u4-exc', nav: 'Bài tập C: từ ghép (9–14)', short: 'Unit 4, bài tập C', en: 'Exercises on compounds', vi: 'Bài tập C: từ ghép', pg: '116–119',
    blocks: [
      ex({ id: 'ex9', no: 9, pg: 116, key: 'tr. 137–138', type: 'open', cols: 2,
        en: 'Indicate the meaning relation between the parts of the following English compounds.', vi: 'Diễn giải quan hệ nghĩa giữa hai vế của mỗi từ ghép. Hãy tự nói ra một câu tiếng Anh trước khi mở đáp án.',
        note: 'Ví dụ: *chessboard* = *board for playing chess on* ‘bàn để chơi cờ lên trên’. Bắt đầu từ **vế sau**, rồi hỏi vế trước liên quan với nó thế nào.',
        items: [
          cp(1, 'chessboard', 'board for playing chess on', 'bàn cờ', 'a', 'Vế chính là *board* ‘bàn, bảng’. Hỏi ‘bàn để làm gì?’: để chơi cờ *chess* trên đó.'),
          cp(2, 'flycatcher', 'bird that catches flies for food', 'chim đớp ruồi', 'c', '*catcher* chứa động từ *catch* ‘bắt’. Hỏi ‘bắt con gì?’: bắt ruồi *flies*. Tên một loài chim, dù trong từ không có chữ ‘chim’.'),
          cp(3, 'sunlight', 'light given by the sun', 'ánh nắng', 'd', 'Vế chính là *light* ‘ánh sáng’. Hỏi ‘ánh sáng từ đâu ra?’: từ mặt trời *sun*.'),
          cp(4, 'daybreak', 'break of the day', 'rạng đông', 'b', '*break* ở đây là lúc hé ra. Hỏi ‘cái gì hé ra?’: ngày *day*. Tiếng Anh có hẳn câu *The day breaks* ‘Trời rạng sáng’.'),
          cp(5, 'frostbite', 'bite from frost', 'chứng tê cóng do giá rét', 'd', '*bite* ‘vết cắn’ dùng theo nghĩa bóng. Hỏi ‘bị cái gì cắn?’: sương giá *frost*.'),
          cp(6, 'driftwood', 'wood that drifts', 'gỗ trôi dạt', 'b', 'Vế chính là *wood* ‘gỗ’. Vế trước là động từ *drift* ‘trôi dạt’, cho biết gỗ làm gì: *The wood drifts*.'),
          cp(7, 'popcorn', 'corn that has popped', 'bỏng ngô, bắp rang', 'b', 'Vế chính là *corn* ‘ngô’. Vế trước là động từ *pop* ‘nổ bốp’: hạt ngô đã nổ bung.'),
          cp(8, 'handshake', 'shake by the hand', 'cái bắt tay', 'f', '*shake* ở đây là danh từ ‘cái lắc’. *hand* cho biết lắc bằng gì: hai người nắm tay nhau rồi lắc.'),
          cp(9, 'brainwashing (fig.)', 'washing of the brain', 'sự tẩy não (nghĩa bóng)', 'c', '*washing* chứa động từ *wash* ‘rửa’. Hỏi ‘rửa cái gì?’: bộ não *brain*. Nghĩa bóng: ép người ta bỏ hết niềm tin cũ.'),
          cp(10, 'match maker', 'one who makes matches', 'người mai mối', 'c', '*maker* chứa động từ *make* ‘tạo ra’. Hỏi ‘tạo ra cái gì?’: *matches* ‘những cuộc hôn nhân, những đôi hợp nhau’.'),
          { q: '*mince-meat*', say: 'mince-meat', a: '*= meat that has been minced*', w: '‘Thịt băm’. Vế chính là *meat* ‘thịt’. Vế trước là động từ *mince* ‘băm’, và thịt là thứ **bị** băm. Quan hệ: **' + REL.c + '**. ' + out('Ngày nay *mincemeat* thường chỉ thứ nhân bánh làm bằng trái cây khô và gia vị; thịt băm là *mince* (Anh) hoặc *ground meat* (Mỹ).') },
          cp(12, 'drinking-water', 'water for drinking', 'nước uống', 'a', 'Vế chính là *water* ‘nước’. Vế trước dạng *–ing* nêu mục đích: nước **để** uống, không phải ‘nước đang uống’.'),
          cp(13, 'typing-paper', 'paper for typing on', 'giấy đánh máy', 'a', 'Vế chính là *paper* ‘giấy’. Vế trước dạng *–ing* nêu mục đích: giấy **để** đánh máy lên đó.'),
          cp(14, 'sleepwalking', 'walking in one’s sleep', 'chứng mộng du', 'e', 'Vế chính là *walking* ‘việc đi lại’. Hỏi ‘đi lúc nào?’: trong khi ngủ, *in one’s sleep*.'),
          cp(15, 'sunbather', 'one who bathes in the sun', 'người tắm nắng', 'e', '*bather* chứa động từ *bathe* ‘tắm’. Hỏi ‘tắm ở đâu?’: ngoài nắng, *in the sun*. Không phải ‘tắm cho mặt trời’.'),
          cp(16, 'homework', 'work done at home', 'bài tập về nhà', 'e', 'Vế chính là *work* ‘việc phải làm’. Hỏi ‘làm ở đâu?’: ở nhà, *at home*.'),
          cp(17, 'workbench', 'bench for working at', 'bàn làm việc của thợ', 'a', 'Vế chính là *bench* ‘bàn thợ’. Vế trước *work* nêu mục đích: bàn **để** đứng hoặc ngồi làm việc.'),
          cp(18, 'motorcycle', 'cycle powered by a motor', 'xe gắn máy', 'd', 'Vế chính là *cycle* ‘xe hai bánh’. Hỏi ‘chạy nhờ cái gì?’: nhờ động cơ *motor*.'),
          cp(19, 'silkworm', 'worm that produces silk', 'con tằm', 'c', 'Vế chính là *worm* ‘con sâu’. Hỏi ‘nó làm ra cái gì?’: tơ *silk*. So với *sunlight*: ở đó vế **trước** mới là thứ tạo ra vế sau.'),
          cp(20, 'sawdust', 'dust produced by sawing', 'mùn cưa', 'd', 'Vế chính là *dust* ‘bụi’. Hỏi ‘bụi từ đâu ra?’: từ việc cưa gỗ, *sawing*.'),
          cp(21, 'doorknob', 'knob on a door', 'núm cửa', 'e', 'Vế chính là *knob* ‘núm’. Hỏi ‘núm ở đâu?’: trên cánh cửa, *on a door*.'),
          cp(22, 'tape-measure', 'tape used for measuring', 'thước dây', 'a', 'Câu này ngược thứ tự với đa số: sách diễn giải *tape* ‘dây’ là vế chính, còn vế **sau** *measure* ‘đo’ nêu công dụng.'),
          cp(23, 'soap-flake', 'flake of soap', 'vảy xà phòng', 'f', 'Vế chính là *flake* ‘mảnh mỏng, vảy’. Vế trước cho biết nó làm bằng chất gì: xà phòng *soap*.'),
          cp(24, 'cowshed', 'shed for cows', 'chuồng bò', 'a', 'Vế chính là *shed* ‘lán, chuồng’. Hỏi ‘chuồng dành cho con gì?’: cho bò, *for cows*.'),
          { q: '*butterfingers*', say: 'butterfingers', a: '*= person with butter on his fingers; person who is likely to drop things*', w: '‘Người hậu đậu, cầm gì rơi nấy’. Quan hệ: **' + REL.f + '**. Nghĩa bóng: tay trơn như dính bơ. Từ này không chỉ một loại ngón tay mà chỉ **người** có những ngón tay ấy.' },
        ] }),
      tb({ cap: 'Xếp 25 từ ghép theo quan hệ nghĩa', cls: 'pat', head: ['Quan hệ', 'Khuôn diễn giải', 'Các từ trong bài'], rows: [
        ['① để làm gì', '*B for (doing) A*', '*chessboard, drinking-water, typing-paper, workbench, tape-measure, cowshed*'],
        ['② A làm việc B, hoặc B làm việc A', '*B that A-s; A B-s*', '*daybreak* (*the day breaks*), *driftwood* (*wood drifts*), *popcorn* (*corn pops*)'],
        ['③ tác động lên cái gì', '*B that V-s A; V-ing of A*', '*flycatcher, brainwashing, match maker, mince-meat, silkworm*'],
        ['④ từ đâu ra, nhờ cái gì', '*B from / by A*', '*sunlight, frostbite, motorcycle, sawdust*'],
        ['⑤ ở đâu, khi nào', '*B in / at / on A*', '*sleepwalking, sunbather, homework, doorknob*'],
        ['⑥ khác', 'bộ phận, chất liệu, ẩn dụ', '*handshake* (bắt bằng tay), *soap-flake* (mảnh của xà phòng), *butterfingers* (ẩn dụ)'],
      ] }),
      p('This grouping was added by the website to help you remember. The book only asks for a paraphrase of each word.', 'Bảng phân nhóm này do trang web thêm vào để dễ nhớ; sách chỉ yêu cầu diễn giải từng từ.'),

      ex({ id: 'ex10', no: 10, pg: 117, key: 'tr. 138', type: 'choice',
        en: 'Match each expression under A with the one statement under B that characterizes it.', vi: 'Ghép mỗi cách nói ở cột A với một lời mô tả ở cột B. Có một lời mô tả thừa.',
        opts: ['1. compound noun', '2. base morpheme plus derivational prefix', '3. phrase consisting of adjective plus noun', '4. base morpheme plus inflectional suffix', '5. base morpheme plus derivational suffix', '6. idiom', '7. grammatical morpheme followed by lexical morpheme'],
        items: [
          { n: 'a', q: '*noisy crow*', a: 2, w: '‘Con quạ ồn ào’: cụm từ gồm tính từ + danh từ. Nói được *a very noisy crow*.' },
          { n: 'b', q: '*eat crow*', a: 5, w: 'Thành ngữ: ‘phải nhận mình sai, chịu nhục’. Không ai ăn con quạ nào cả.' },
          { n: 'c', q: '*scarecrow*', a: 0, w: 'Danh từ ghép: *scare* ‘doạ’ + *crow* ‘quạ’ = ‘vật dùng để doạ quạ’, tức ‘bù nhìn’. Hai căn tố tự do, viết liền, nghĩa riêng: nó không phải một con quạ.' },
          { n: 'd', q: '*the crow*', a: 6, w: '*the* là hình vị **ngữ pháp**: chỉ báo ‘vật đã xác định’, không gọi tên thứ gì. *crow* ‘con quạ’ là hình vị **từ vựng**: gọi tên một loài chim.' },
          { n: 'e', q: '*crow-like*', a: 4, w: '‘Giống quạ’: căn tố + hậu tố **phái sinh** *–like*, danh từ thành tính từ.' },
          { n: 'f', q: '*crows*', a: 3, w: '‘Những con quạ’: căn tố *crow* + hậu tố **biến tố** {S1}. Đuôi này chỉ thêm nghĩa số nhiều, không tạo từ mới như *–like* ở câu 5.' },
        ] }),
      more('Lời mô tả thừa là số 2, căn tố + tiền tố phái sinh. Với *crow*, một từ kiểu đó sẽ có dạng như *anti-crow* ‘chống quạ’.', { title: 'Còn số 2?' }),

      ex({ id: 'ex11', no: 11, pg: 117, key: 'tr. 117', type: 'open',
        en: 'Is *long-eared* a compound word? How is it different from other compounds like *teacup* or *greenhouse*?', vi: '*Long-eared* ‘tai dài’ có phải là từ ghép không? Nó khác *teacup* ‘tách trà’ hay *greenhouse* ‘nhà kính’ ở chỗ nào?',
        items: [
          { q: '*long-eared* / *teacup, greenhouse*', a: 'Có. *Long-eared* là **từ ghép phái sinh**, khác ở ba mặt: cấu tạo, cách viết, từ loại.', w: two(
            '<p>Yes, it is, but of a different kind.</p><ul class="in"><li>**Structure.** *Long-eared* is a *derivational compound* of three morphemes: two free bases, *long* and *ear*, plus the bound morpheme *–ed*. *Teacup* and *greenhouse* consist of two free bases only.</li><li>**Spelling.** *Long-eared* has a hyphen; *teacup* and *greenhouse* are written as one word.</li><li>**Part of speech.** *Long-eared* is a compound adjective; *teacup* and *greenhouse* are compound nouns.</li></ul>',
            '<p>Có, nhưng thuộc kiểu khác.</p><ul class="in"><li>**Cấu tạo.** *Long-eared* là **từ ghép phái sinh** gồm ba hình vị: hai căn tố tự do *long, ear* và hình vị phụ thuộc *–ed*. *Teacup* và *greenhouse* chỉ gồm hai căn tố tự do.</li><li>**Cách viết.** *Long-eared* có gạch nối; hai từ kia viết liền.</li><li>**Từ loại.** *Long-eared* là tính từ ghép; hai từ kia là danh từ ghép.</li></ul>') + out('Cách viết là khác biệt yếu nhất, vì đề bài 2 đã nhắc: gạch nối và khoảng trắng dễ đánh lừa. Nhát cắt đầu tiên mới nói lên bản chất: (*long ear*) | *–ed* so với *tea* | *cup*.') },
        ] }),

      ex({ id: 'ex12', no: 12, pg: '117–118', key: 'tr. 117–118', type: 'open',
        en: 'Comment on the following definition of words: ‘A word is a group of morphemes that have meaning.’', vi: 'Nhận xét định nghĩa sau: ‘Từ là một nhóm hình vị có nghĩa.’',
        items: [
          { q: '*‘A word is a group of morphemes that have meaning.’*', a: 'Nhìn chung chấp nhận được, nhưng **không đúng với mọi từ**.', w: two(
            '<p>The definition is generally acceptable: many words do contain two or more meaningful morphemes, such as *decentralization, undoubtedly, irresistible*. But it does not hold for all English words.</p><ul class="in"><li>**One morpheme is enough.** *doubt, lion, narrow, crocodile, Connecticut* are not groups.</li><li>**Not every word has lexical meaning.** The article *the* only modifies what follows; no dictionary-type meaning can be given for it.</li><li>**Some prepositions are nearly empty.** They are fixed by the word before them: verbs (*blame something **on** somebody, blame somebody **for** something*), adjectives (*interested **in**, clever **at***), nouns (*concern **for / about**, sympathies **on***). They only connect that word to its object; they are predictable and can hardly be replaced.</li></ul>',
            '<p>Định nghĩa này nhìn chung chấp nhận được: nhiều từ đúng là gồm hai hình vị có nghĩa trở lên, như *decentralization* sự phân quyền, *undoubtedly* chắc chắn, *irresistible* không cưỡng nổi. Nhưng nó không đúng với mọi từ.</p><ul class="in"><li>**Một hình vị cũng đủ thành từ.** *doubt, lion, narrow, crocodile, Connecticut* không phải là ‘nhóm’.</li><li>**Không phải từ nào cũng có nghĩa từ vựng.** Mạo từ *the* chỉ bổ nghĩa cho phần đi sau, không có nghĩa kiểu tra từ điển.</li><li>**Một số giới từ gần như rỗng nghĩa.** Chúng do từ đứng trước quyết định: động từ (*blame … **on**, blame … **for*** đổ lỗi), tính từ (*interested **in*** quan tâm, *clever **at*** giỏi), danh từ (*concern **for / about*** mối lo, *sympathies **on*** lời chia buồn). Chúng chỉ nối từ đó với tân ngữ, đoán trước được và khó thay thế.</li></ul>') + out('Còn một điểm yếu nữa: định nghĩa này **quá rộng**. *The old man* cũng là một nhóm hình vị có nghĩa mà đâu phải một từ. Vì thế các định nghĩa ở [mục 1](#morph-u4-1) phải thêm tiêu chí **đứng một mình được** và **không chia cắt được**.') },
        ] }),

      ex({ id: 'ex13', no: 13, pg: '118–119', key: 'tr. 118–119', type: 'open',
        en: 'In the light of compound nouns and noun phrases, explain the ambiguity of the following sentences.', vi: 'Dùng sự khác nhau giữa danh từ ghép và cụm danh từ để giải thích vì sao hai câu sau có hai nghĩa.',
        items: [
          { q: '*The firemen burst into the <u>smoking room</u>.*', a: '① phòng dành cho người hút thuốc · ② căn phòng đang bốc khói', w: two(
            '<ul class="in"><li>' + sw('smoking', 'room') + ' ‘a room where smoking is allowed’: a **compound noun**, like *laughing gas, eating apples, looking glasses, spending money*. *The* modifies the whole compound.</li><li>' + sw('smoking', 'room', true) + ' ‘a room full of smoke’: a **noun phrase**. The head *room* is modified by the present participle *smoking* and by *the*.</li></ul>',
            '<ul class="in"><li>‘Phòng (trong khách sạn) được phép hút thuốc’: **danh từ ghép**, cùng kiểu *laughing gas* khí cười, *eating apples* táo ăn tươi, *looking glasses* gương soi, *spending money* tiền tiêu vặt. *The* bổ nghĩa cho cả từ ghép.</li><li>‘Căn phòng đầy khói’: **cụm danh từ**. Danh từ chính *room* được hiện tại phân từ *smoking* và *the* bổ nghĩa.</li></ul>') },
          { q: '*He has two <u>French teachers</u>.*', a: '① hai giáo viên người Pháp · ② hai giáo viên dạy tiếng Pháp', w: two(
            '<ul class="in"><li>' + sw('French', 'teachers', true) + ' ‘teachers from France’: a **noun phrase**. The head *teachers* is modified by the adjective of nationality *French*.</li><li>' + sw('French', 'teachers') + ' ‘teachers whose subject is French’: a **compound noun**. *French* is a noun, the name of a language, and one of the two free bases.</li></ul>',
            '<ul class="in"><li>‘Giáo viên đến từ nước Pháp’: **cụm danh từ**. Danh từ chính *teachers* được tính từ chỉ quốc tịch *French* bổ nghĩa.</li><li>‘Giáo viên có môn dạy là tiếng Pháp’: **danh từ ghép**. *French* là danh từ, tên một thứ tiếng, và là một trong hai căn tố tự do.</li></ul>') + out('Chấm trọng âm do trang này thêm, theo quy tắc ở [mục 3](#morph-u4-3): từ ghép mạnh vế đầu, cụm từ mạnh danh từ. Khi viết thì mơ hồ, khi nói thì trọng âm giúp phân biệt.') },
        ] }),

      ex({ id: 'ex14', no: 14, pg: 119, key: 'tr. 119', type: 'choice', opts: PH,
        en: 'Consider the underlined utterances. Are they of the same value? Explain.', vi: 'Các phần gạch chân có cùng giá trị ngữ pháp không? Giải thích.',
        items: [
          { n: '1a', q: '*There was <u>a plant in the box</u>.*', a: 0, t: ['a plant in the box', 'cụm danh từ', ['a', 'b', 'một'], ['plant in the box', 'danh từ + bổ ngữ', ['plant', 'b', 'cái cây'], ['in the box', 'b', 'trong hộp']]],
            w: 'Danh từ chính là *plant*. Phía trước có *a*, phía sau có cụm giới từ *in the box*; cả hai bổ nghĩa cho nó. Mở ra được: *a **tall** plant in the **small** box*.' },
          { n: '1b', q: '*There was <u>a jack-in-the-box</u>.*', a: 1, t: ['a jack-in-the-box', 'mạo từ + danh từ', ['a', 'b', 'một'], ['jack-in-the-box', 'b', 'hộp hình nộm bật lên']],
            w: 'Danh từ chính là **cả khối** *jack-in-the-box*, được *a* bổ nghĩa. Không mở ra được: không nói {*}*a jack-in-the-**small**-box*.' },
          { n: '2a', q: '*He found <u>his father in trouble</u>.*', a: 0, t: ['his father in trouble', 'cụm danh từ', ['his', 'b', 'của anh ấy'], ['father in trouble', 'danh từ + bổ ngữ', ['father', 'b', 'bố'], ['in trouble', 'b', 'đang gặp rắc rối']]],
            w: 'Danh từ chính là *father*, được *his* và *in trouble* bổ nghĩa. Mở ra được: *his father in **deep** trouble*.' },
          { n: '2b', q: '*He found <u>his father-in-law</u>.*', a: 1, t: ['his father-in-law', 'đại từ sở hữu + danh từ', ['his', 'b', 'của anh ấy'], ['father-in-law', 'b', 'bố vợ']],
            w: 'Danh từ chính là **cả khối** *father-in-law*, được *his* bổ nghĩa.' },
          { n: 'Kết', type: 'open', q: 'Vậy câu a và câu b có cùng giá trị không?', a: 'Không. Trông giống nhau (danh từ + *in* + danh từ) nhưng cấu trúc khác hẳn.', w: two(
            'No. In (1)a and (2)a the underlined part is a **noun phrase**: a head noun with a modifier before it and a prepositional phrase after it. In (1)b and (2)b, *jack-in-the-box* and *father-in-law* are **compound nouns**: each is a single unit, and only *a* or *his* modifies it.',
            'Không. Ở (1)a và (2)a, phần gạch chân là **cụm danh từ**: danh từ chính có từ bổ nghĩa đứng trước và cụm giới từ đứng sau. Ở (1)b và (2)b, *jack-in-the-box* và *father-in-law* là **danh từ ghép**: mỗi từ là một khối, chỉ có *a* hoặc *his* bổ nghĩa cho nó.') },
        ] }),
    ],
  });

  /* =============== Bài tập 15–18 =============== */
  page({
    id: 'u4-exd', nav: 'Bài tập D: tự luận, tổng hợp (15–18)', short: 'Unit 4, bài tập D', en: 'Short essays and review', vi: 'Bài tập D: tự luận và tổng hợp', pg: '120',
    blocks: [
      ex({ id: 'ex15', no: 15, pg: 120, key: 'tr. 138', type: 'open',
        en: 'What is CLIPPING? Are CLIPPED WORDS considered as free forms? Give examples to illustrate your presentation.', vi: 'Cắt ngắn là gì? Từ rút gọn có được coi là dạng tự do không? Cho ví dụ.',
        items: [
          { q: '*Clipping; clipped words as free forms?*', a: 'Cắt ngắn là bỏ bớt đầu, đuôi hoặc cả hai đầu của từ. Có, từ rút gọn **là dạng tự do**.', w: two(
            '<p>**Clipping** is the removal of part of a word:</p><ul class="in"><li>at the end: *advertisement* → *advert / ad*, *fanatic* → *fan*;</li><li>at the beginning: *omnibus* → *bus*, *airplane* → *plane*;</li><li>at both ends: *influenza* → *flu*, *refrigerator* → *fridge*.</li></ul><p>In English, clipped words are **free forms**, since they can occur on their own in a sentence: *I saw an interesting **ad** yesterday. There is no milk left in the **fridge**.*</p>',
            '<p>**Cắt ngắn** là bỏ đi một phần của từ:</p><ul class="in"><li>ở cuối: *advertisement* → *advert / ad* quảng cáo, *fanatic* → *fan* người hâm mộ;</li><li>ở đầu: *omnibus* → *bus* xe buýt, *airplane* → *plane* máy bay;</li><li>ở cả hai đầu: *influenza* → *flu* bệnh cúm, *refrigerator* → *fridge* tủ lạnh.</li></ul><p>Trong tiếng Anh, từ rút gọn là **dạng tự do** vì chúng xuất hiện độc lập trong câu: *I saw an interesting **ad** yesterday.* Hôm qua tôi thấy một mẩu quảng cáo hay. *There is no milk left in the **fridge**.* Trong tủ lạnh hết sữa rồi.</p>') + out('Bằng chứng nữa: từ rút gọn nhận được biến tố như mọi từ khác: *ads, fans, buses, fridges*.') },
        ] }),
      fix('Câu ví dụ trong đáp án, *There is nothing beer left in the fridge*, thiếu từ. Có lẽ là *nothing **but** beer* ‘chỉ còn bia’ hoặc *no beer* ‘hết bia’.', 138),

      ex({ id: 'ex16', no: 16, pg: 120, key: 'tr. 138–139', type: 'open',
        en: 'As far as structure is concerned, how do COMPLEX WORDS differ from COMPOUND WORDS? Give appropriate examples to illustrate that.', vi: 'Xét về cấu tạo, từ phức khác từ ghép như thế nào? Cho ví dụ.',
        items: [
          { q: '*Complex words / compound words*', a: 'Từ phức có ít nhất **một thành tố trực tiếp phụ thuộc**; từ ghép có ít nhất **hai căn tố tự do**.', w: two(
            '<p>**Complex words** contain at least one bound morpheme as an immediate constituent. They fall into two subclasses:</p><ul class="in"><li>*free-base* (FB): one IC is free: *lioness, uncertain, rainy, rebirth, deepen, disappear*;</li><li>*bound-base* (BB): both ICs are bound: *televise, terminate, rupture, matricide, preclude, extract, somniferous*.</li></ul><p>**Compound words** have at least two free bases, with or without bound morphemes: *high-born, northeast, desk-lamp(s), ill-treat(ed), mother-in-law, smoke screen, worldly-wise*.</p>',
            '<p>**Từ phức** có ít nhất một hình vị phụ thuộc làm thành tố trực tiếp. Có hai tiểu loại:</p><ul class="in"><li>**căn tố tự do** (FB), một IC là dạng tự do: *lioness* sư tử cái, *uncertain* không chắc, *rainy* có mưa, *rebirth* sự tái sinh, *deepen* đào sâu thêm, *disappear* biến mất;</li><li>**căn tố phụ thuộc** (BB), cả hai IC đều phụ thuộc: *televise* phát truyền hình, *terminate* chấm dứt, *rupture* sự rạn vỡ, *matricide* tội giết mẹ, *preclude* loại trừ, *extract* rút ra, *somniferous* gây ngủ.</li></ul><p>**Từ ghép** có ít nhất hai căn tố tự do, có thể kèm hình vị phụ thuộc: *high-born* dòng dõi cao quý, *northeast* đông bắc, *desk-lamp(s)* đèn bàn, *ill-treat(ed)* ngược đãi, *mother-in-law* mẹ vợ, mẹ chồng, *smoke screen* màn khói, *worldly-wise* từng trải.</p>') },
        ] }),

      ex({ id: 'ex17', no: 17, pg: 120, key: 'tr. 139', type: 'open',
        en: 'Why is it said that a WORD COMPOUND is a solid block?', vi: 'Vì sao nói từ ghép là một khối đặc?',
        items: [
          { q: '*sweetheart* / *a sweet heart*', a: 'Vì **không chèn được gì** vào giữa các vế của nó.', w: two(
            '<p>Compound words are solid blocks because they cannot be divided by inserting anything. *Sweetheart* is indivisible: nothing can go between *sweet* and *heart*.</p><ul class="in"><li>*She is a sweetheart.* (compound noun)</li><li>{*}*She is a sweet**er**heart.*</li><li>{*}*She is a sweet**kind**heart.*</li></ul><p>Grammatical structures, on the contrary, can be divided:</p><ul class="in"><li>*She has a sweet heart.* (noun phrase)</li><li>*She has a sweet**er** heart than her sister.*</li><li>*She has a sweet, **kind** heart.*</li><li>*She has a **very** sweet heart.*</li></ul>',
            '<p>Từ ghép là khối đặc vì không thể tách ra để chèn thứ gì vào. *Sweetheart* ‘người yêu’ không chia cắt được: giữa *sweet* và *heart* không có chỗ cho từ nào.</p><ul class="in"><li>danh từ ghép: ‘Cô ấy là một người yêu dấu’;</li><li>thêm *–er* vào giữa: sai;</li><li>thêm *kind* vào giữa: sai.</li></ul><p>Trái lại, cấu trúc ngữ pháp thì tách được:</p><ul class="in"><li>cụm danh từ: ‘Cô ấy có trái tim nhân hậu’;</li><li>‘nhân hậu hơn chị mình’;</li><li>‘dịu dàng, tử tế’;</li><li>‘rất nhân hậu’.</li></ul>') },
        ] }),

      ex({ id: 'ex18', no: 18, pg: 120, key: 'tr. 139', type: 'choice', cols: 2,
        en: 'Name the word-formation process of each of the following words.', vi: 'Gọi tên cách tạo ra mỗi từ sau.',
        items: [
          { q: '*doorknob*', say: 'doorknob', ...four(8, 2, 5, 6), w: '**Compounding.** *door* ‘cửa’ + *knob* ‘núm’ = ‘núm cửa’. Hai từ còn nguyên vẹn; nếu có từ bị cắt bớt thì đã là *blending*.' },
          { q: '*telly*', say: 'telly', ...four(3, 2, 4, 7), w: '**Clipping.** *television set* cắt đuôi, chỉnh lại chính tả. Vẫn là danh từ, vẫn là ‘ti-vi’.' },
          { q: '*nylon*', say: 'nylon', ...four(0, 1, 2, 4), w: '**Coinage.** Tên đặt ra cho một sản phẩm mới. ' + out('Hãng DuPont công bố năm 1938, sửa dần từ *no run* ‘không tuột sợi’; chuyện ghép từ New York và London chỉ là lời đồn ([Science History Institute: nylon](https://www.sciencehistory.org/distillations/magazine/nylon-a-revolution-in-textiles)).') },
          { q: '*porter*', say: 'porter', ...four(6, 5, 7, 8), w: '**Suffixation**, một nhánh của *affixation*: *port–* ‘mang, vác’ + *–er* ‘người’.' },
          { q: '*silence* (v)', say: 'silence', ...four(5, 3, 6, 7), w: '**Conversion.** Danh từ *silence* ‘sự im lặng’ dùng làm động từ ‘làm cho im lặng’; hình thức không đổi.' },
          { q: '*radar*', say: 'radar', ...four(4, 0, 2, 3), w: '**Acronymy.** *radio detecting and ranging*, đọc liền như một từ. *ra–* lấy hai chữ của *radio*.' },
          { q: '*chunnel*', say: 'chunnel', ...four(2, 3, 4, 8), w: '**Blending.** ' + cw('ch(annel)') + ' + ' + cw('(t)unnel') + ': đầu của *channel* ‘eo biển’ nối với đuôi của *tunnel* ‘đường hầm’ = ‘đường hầm dưới eo biển Manche’.' },
          { q: '*cantata*', say: 'cantata', ...four(1, 0, 2, 6), w: '**Borrowing.** *cantata* {/kænˈtɑːtə/} là từ tiếng Ý chỉ một tác phẩm có lời hát và nhạc đệm. Tiếng Anh lấy nguyên cả hình thức lẫn nghĩa.' },
          { q: '*ESL*', ...four(4, 0, 2, 3), w: '**Acronymy.** *English as a Second Language*, đọc rời từng chữ {/ˌiː es ˈel/}.' },
          { q: '*televise*', say: 'televise', ...four(7, 3, 5, 6), w: '**Back-formation.** Danh từ *television* có trước; bỏ *–ion*, thêm *e* thì ra động từ *televise*. Từ loại đã đổi nên đây không phải *clipping* như *telly* ở câu 2.' },
        ] }),
      p('Not sure about an item? Go back to the [checklist](#morph-u4-6-h6) in lesson 6.', 'Chưa chắc ở câu nào? Xem lại [bảng tự hỏi](#morph-u4-6-h6) ở mục 6.'),
    ],
  });

  /* =============== Đọc thêm =============== */
  page({
    id: 'u4-read', nav: 'Đọc thêm: từ ghép', short: 'Unit 4, đọc thêm', en: 'Extra reading: compounds', vi: 'Đọc thêm: từ ghép', pg: '121–122',
    blocks: [
      lead('English keeps building new words out of old ones, with almost no limit.', 'Tiếng Anh cứ lấy từ cũ xây từ mới, gần như không có giới hạn.'),
      p('The book reprints a passage from Fromkin & Rodman (1993: 53–55). This page retells its points with all its examples.', 'Sách in lại một đoạn của Fromkin & Rodman (1993: 53–55). Trang này thuật lại từng ý, giữ đủ các ví dụ.'),
      h('1', 'Almost any combination works', 'Kết hợp kiểu nào cũng được', 121),
      tb({ cap: 'Hàng: vế trước. Cột: vế sau.', head: ['', '+ tính từ', '+ danh từ', '+ động từ'], rows: [
        [nm('Adjective +', 'tính từ +'), '*bittersweet* vừa đắng vừa ngọt', '*poorhouse* nhà tế bần', '*highborn* dòng dõi cao quý'],
        [nm('Noun +', 'danh từ +'), '*headstrong* bướng bỉnh', '*rainbow* cầu vồng', '*spoonfeed* đút từng thìa; mớm sẵn'],
        [nm('Verb +', 'động từ +'), '*carryall* túi to đựng đủ thứ', '*pickpocket* kẻ móc túi', '*sleepwalk* mộng du'],
      ] }),
      p('*Frigidaire* belongs here too: the adjective *frigid* plus the noun *air*.', '*Frigidaire* cũng thuộc loại này: tính từ *frigid* ‘lạnh buốt’ + danh từ *air* ‘không khí’.'),

      h('2', 'Which word class is the compound?', 'Từ ghép thuộc từ loại nào?', 121),
      tb({ cls: 'pat', head: ['Hai vế', 'Từ loại của từ ghép', 'Ví dụ'], rows: [
        [nm('Same class', 'cùng từ loại'), 'giữ từ loại đó', '**danh từ:** *girlfriend* bạn gái · *fighter-bomber* máy bay tiêm kích ném bom · *paper clip* kẹp giấy · *elevator-operator* người điều khiển thang máy · *landlord* chủ nhà cho thuê · *milkman* người giao sữa<br>**tính từ:** *icy-cold* lạnh như băng · *red-hot* nóng đỏ · *worldly-wise* từng trải'],
        [nm('Different classes', 'khác từ loại'), 'thường theo **vế cuối**', '**danh từ + tính từ → tính từ:** *headstrong* bướng bỉnh · *watertight* kín nước · *lifelong* suốt đời<br>**động từ + danh từ → danh từ:** *pickpocket* kẻ móc túi · *pinchpenny* người keo kiệt · *daredevil* kẻ liều mạng · *sawbones* (lóng) bác sĩ phẫu thuật'],
        [nm('With a preposition', 'có một giới từ'), 'theo **vế không phải giới từ**', '*overtake* vượt · *undertake* đảm nhận · *uplift* nâng lên · *hanger-on* kẻ bám theo · *sundown* lúc mặt trời lặn · *afterbirth* nhau thai · *downfall* sự suy sụp'],
      ] }),
      tip('**Vế cuối cầm lái.** Nhưng nếu vế cuối là giới từ thì vế kia cầm lái: *hanger-**on*** là danh từ vì *hanger* là danh từ.', 'Ai cầm lái?'),
      more('Bài đọc chỉ nói ‘trong nhiều trường hợp’, vì vẫn có ngoại lệ, ngay trong bảng ở mục 1: *carryall* là danh từ dù vế cuối là *all*; *highborn* là tính từ dù vế cuối *born* là một dạng của động từ.', { title: 'Quy tắc có ngoại lệ' }),

      h('3', 'Length and spelling', 'Độ dài và cách viết', 121),
      ul(
        ['Two-word compounds are the most common, but no upper limit can be fixed: *three-time loser, four-dimensional space-time, sergeant-at-arms, mother-of-pearl, man about town, master of ceremonies, daughter-in-law*.', 'Từ ghép hai vế phổ biến nhất, nhưng khó định giới hạn trên: *three-time loser* kẻ thua ba lần, *four-dimensional space-time* không–thời gian bốn chiều, *sergeant-at-arms* viên chức giữ trật tự, *mother-of-pearl* xà cừ, *man about town* tay chơi thành thị, *master of ceremonies* người dẫn chương trình, *daughter-in-law* con dâu.'],
        ['Spelling does not tell you what a compound is. One is solid (*blackbird*), one has a hyphen (*gold-tail*), one has a space (*smoke screen*), and there is no rule behind it.', 'Chính tả không cho biết đâu là từ ghép. Có từ viết liền (*blackbird* chim hoét đen), có từ gạch nối (*gold-tail* bướm đêm đuôi vàng), có từ viết rời (*smoke screen* màn khói), không theo quy tắc nào.'],
      ),

      h('4', 'Meaning is not always a sum', 'Nghĩa không phải lúc nào cũng là phép cộng', '121–122'),
      p('A *blackboard* may be green or white. Not everyone who wears a *red coat* is a *Redcoat*; to have one or the other in your closet are two very different things.', '*Blackboard* có thể màu xanh hay trắng. Người mặc *red coat* ‘áo khoác đỏ’ chưa chắc là *Redcoat* ‘lính Anh ngày xưa’; cất cái nào trong tủ quần áo là hai chuyện khác hẳn nhau.'),
      tb({ cap: 'Cùng khuôn, khác quan hệ', pg: 122, cls: 'lay', head: ['Đúng nghĩa đen', 'Không đúng nghĩa đen'], noth: true, rows: [
        ['*boathouse*: nhà để thuyền', '*cathouse*: không phải nhà cho mèo (lóng Mỹ: nhà chứa)'],
        ['*jumping bean*: hạt đậu biết nhảy', '*looking glass*: không phải cái kính biết nhìn, mà là gương soi'],
        ['*falling star*: ‘ngôi sao’ đang rơi', '*eating apple*: không phải quả táo biết ăn, mà là táo để ăn tươi'],
        ['*magnifying glass*: kính phóng to mọi vật', '*laughing gas*: không phải chất khí biết cười, mà là khí làm người ta cười'],
      ] }),
      p('In those compounds the parts still help a little. In others they do not help at all: a *jack-in-a-box* is a tropical tree, a *turncoat* is a traitor; a *highbrow* need not have a high brow, a *bigwig* a big wig, or an *egghead* an egg-shaped head.', 'Ở những từ trên, nghĩa từng vế vẫn giúp được ít nhiều. Có những từ thì không giúp gì cả: *jack-in-a-box* là một loài cây nhiệt đới, *turncoat* là kẻ phản bội; *highbrow* ‘trí thức’ chẳng cần trán cao, *bigwig* ‘nhân vật lớn’ chẳng cần bộ tóc giả to, *egghead* ‘trí thức’ chẳng cần đầu hình quả trứng.'),
      p('You might guess *hunchback* the first time you hear it. You would hardly guess that *flatfoot* means ‘detective’ or ‘policeman’, although it makes sense once you know.', 'Gặp *hunchback* lần đầu, bạn có thể đoán ra ‘người gù’. Nhưng khó mà đoán được *flatfoot* là ‘thám tử, cảnh sát’, dù biết rồi thì thấy cũng có lý.'),

      h('5', 'So what must a dictionary contain?', 'Vậy từ điển phải ghi những gì?', 122),
      p('Many compounds must be learned like simple words, so dictionaries must list **words** as well as **morphemes**. The **morphological rules** belong to the grammar: they show how words are related and let us make new ones.', 'Nhiều từ ghép phải học như học từ đơn, nên từ điển phải ghi cả **từ** lẫn **hình vị**. Còn **quy tắc hình thái** thuộc về ngữ pháp: chúng cho thấy các từ liên quan với nhau ra sao và cho phép ta tạo từ mới.'),
      p('Dr. Seuss has fun with these rules in *Fox in Socks* (1965), where beetles that fight with paddles in a puddle are having a ‘tweetle beetle puddle paddle battle’.', 'Dr. Seuss đùa với quy tắc ghép từ trong truyện *Fox in Socks* (1965): lũ bọ *tweetle* đánh nhau bằng mái chèo trong vũng nước, thế là thành một *tweetle beetle puddle paddle battle*.'),
      tip('Gặp từ ghép dài, hãy đọc **từ phải sang trái**: *battle* trận đánh ← *paddle* bằng mái chèo ← *puddle* trong vũng nước ← *tweetle beetle* của lũ bọ tweetle.', 'Đọc ngược từ ghép dài'),
      fix('Chú thích cuối trang in tên truyện là *Fox in Sox*; tên đúng là *Fox in **Socks***.', 122),
      ex({ id: 'q1', title: 'Vế nào cầm lái?', own: 'câu hỏi thêm, ngoài sách', type: 'choice', cols: 2, en: 'Which word class does each compound belong to?', vi: 'Mỗi từ ghép sau thuộc từ loại nào?', opts: ['danh từ', 'động từ', 'tính từ'],
        items: [
          { q: '*seasick* ‘say sóng’', a: 2, w: 'Vế cuối quyết định. *sea* là danh từ, *sick* là **tính từ**, nên cả từ là tính từ.' },
          { q: '*scarecrow* ‘bù nhìn’', a: 0, w: 'Vế cuối quyết định. *scare* là động từ, *crow* là **danh từ**, nên cả từ là danh từ.' },
          { q: '*dry-clean* ‘giặt khô’', a: 1, w: 'Vế cuối quyết định. *dry* là tính từ, *clean* là **động từ**, nên cả từ là động từ.' },
          { q: '*passer-by* ‘người qua đường’', a: 0, w: 'Vế cuối *by* là giới từ nên không quyết định. Lấy theo vế còn lại: *passer* ‘người đi qua’ là **danh từ**.' },
          { q: '*outlive* ‘sống lâu hơn’', a: 1, w: 'Có một vế là giới từ (*out*) thì lấy theo vế kia: *live* ‘sống’ là **động từ**.' },
          { q: '*onlooker* ‘người đứng xem’', a: 0, w: 'Có một vế là giới từ (*on*) thì lấy theo vế kia: *looker* ‘người nhìn’ là **danh từ**.' },
        ] }),
      sum(
        ['Almost any two word classes can be combined; the last part usually decides the class.', 'Hầu như từ loại nào cũng ghép được với nhau; vế cuối thường quyết định từ loại.'],
        ['Neither spelling nor the parts alone tell you what a compound is or means.', 'Cả chính tả lẫn từng vế đều không đủ để biết đâu là từ ghép và nó nghĩa là gì.'],
        ['Dictionaries list words and morphemes; the rules live in the grammar.', 'Từ điển ghi từ và hình vị; quy tắc thì nằm trong ngữ pháp.'],
      ),
    ],
  });
})();
