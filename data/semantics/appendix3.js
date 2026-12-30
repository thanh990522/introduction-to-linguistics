/* Công cụ ôn tập của sách Ngữ nghĩa học (3): đính chính, tài liệu tham khảo.
   Nạp sau cùng vì trang tài liệu gom liên kết từ tất cả các bài. */
(function () {
  const { p, h, ul, tb, tip, html } = LX.B;
  const page = (o) => LX.page('sem', { unit: 'tools', crumb: 'Công cụ ôn tập', ...o });
  const at = (id, t) => `<span class="nw">[${t}](#sem-${id})</span>`;

  /* =============== Đính chính =============== */
  const E = (rows) => tb({ head: ['Trang', 'Sách in', 'Nên đọc là', 'Ghi chú'], cls: 'errt', rows });
  page({
    id: 'errata', nav: 'Đính chính so với bản in', short: 'Đính chính', en: 'Corrections to the printed book', vi: 'Các chỗ đính chính so với bản in',
    blocks: [
      p('These are the places where this site departs from the 2007 printing, listed so that you can mark your own copy. Nearly all are misprints. The ones that change a meaning or an answer come first.',
        'Đây là những chỗ trang web viết khác bản in năm 2007, ghi lại để bạn đánh dấu vào sách của mình. Hầu hết là lỗi in. Những chỗ làm đổi nghĩa hoặc đổi đáp án được đưa lên đầu.'),

      h('1', 'Corrections that change a meaning or an answer', 'Những chỗ làm đổi nghĩa hoặc đáp án'),
      E([
        ['17, 178', '*jew*', '***y**ew*', 'Tên cây ‘thuỷ tùng’, trong nhóm cây xanh quanh năm. ' + at('u2-1-e1', 'Bài tập 1')],
        ['24–25, 181', 'đề có *new, old*; đáp án có *short, long*', 'đưa cả bốn từ', 'Hai danh sách phải là một. ' + at('u2-2-e4', 'Bài tập 4')],
        ['37', '*eat his word*', '*eat his word**s***', 'Thành ngữ ‘phải rút lại lời mình đã nói’. Trang 36 in đúng. ' + at('u2-5', 'Mục 2.8.2')],
        ['38', '*washed his hand out of the matter*', '*washed his **hands of** the matter*', 'Thành ngữ ‘phủi tay, không dính vào nữa’. ' + at('u2-5', 'Mục 2.8.2')],
        ['41', '*a good head of business*', '*a good head **for** business*', '‘Có đầu óc kinh doanh’. ' + at('u2-6', 'Mục 2.8.3')],
        ['53, 186', '*Give every man thine ears, bid a few thy voice.*', '*Give every man **thy ear, but few** thy voice.*', 'Câu của Shakespeare, *Hamlet*, hồi I cảnh 3. ' + at('u2-8-e8c', 'Bài tập 8, câu 30')],
        ['65', '*a school of ants*', '*a **colony** of ants*', '*School* dùng cho cá. ' + at('u2-10', 'Mục 2.10')],
        ['80', 'hai từ *bank* đi ra từ *different Anglo-Saxon roots*', '*different roots*', 'Sách nói ngay sau đó: một từ mượn của tiếng Pháp, một từ gốc Scandinavia. ' + at('u2-13', 'Mục 2.13')],
        ['85, 201', '*the drunkard visitor*', '*the **drunken** visitor*', '*Drunkard* là danh từ ‘kẻ nghiện rượu’. ' + at('u2-14-e24', 'Bài tập 24, câu 1')],
        ['114', '(11) *the king of Sweden*: *countable noun: plural*', '*countable noun: **singular***', 'Chỉ có một ông vua. ' + at('u4-2', 'Mục 4.1.3.1')],
        ['125, 210', '*But before your encouragement*', '*But **for** your encouragement*', '*But for* là ‘nếu không nhờ’. ' + at('u4-4-e34', 'Bài tập 34, câu 23')],
        ['135', '(11) *B’s utterance*', '***Son’s** utterance*', 'Hai người trong ví dụ là *Mother* và *Son*. ' + at('u4-6', 'Mục 4.2.5')],
        ['138', '(8) *Patricia’s utterance*', '***Maria’s** utterance*', 'Người trả lời là *Maria*. ' + at('u4-6-e36', 'Bài tập 36, câu 8')],
        ['146', '*[Hurford and Heasley, 1984: 334]*', 'có lẽ là trang **2**34', 'Bản in năm 1983 của cuốn ấy chỉ có 291 trang ([CiNii](https://ci.nii.ac.jp/ncid/BA03835941)); câu trích kế tiếp ở trang 235. ' + at('u4-8', 'Mục 4.4.1')],
        ['161, 224', '*Be aware of dogs.*', '***Beware** of dogs.*', '*Be aware of* là ‘biết về’, *beware of* là ‘coi chừng’. ' + at('u4-9-e41', 'Bài tập 41, câu 9')],
        ['167', '*Tokyo is the captain of Japan.*', '*Tokyo is the **capital** of Japan.*', '*Captain* ‘thuyền trưởng’, *capital* ‘thủ đô’. ' + at('u4-11-e44', 'Bài tập 44, câu 8')],
        ['176', '*Then* dùng cho *past in 10(a) and present in (10)b*', '*past in 10(a) and **future** in 10(b)*', 'Ví dụ 10(b) nói về một buổi sắp tới. ' + at('u4-13', 'Mục 4.7.3')],
        ['203', 'in hai lần *10(b) means*', 'lần đầu là *10(**a**) means*', 'Đáp án câu 10. ' + at('u2-14-e24', 'Bài tập 24')],
        ['247', '*observation (of conversational implicature)*', '*(of conversational **maxims**)*', 'Lời dịch in cạnh đó ghi đúng: “(phương châm hội thoại)”. ' + at('words', 'Danh sách Anh – Việt')],
      ]),

      h('2', 'Front matter and Sections 1–2', 'Phần đầu sách và Section 1–2', 'iii–90'),
      E([
        ['v', 'mục lục ghi *Notational symbols* ở trang vii', 'trang ấy mang số iv', 'Phần đầu sách đánh số lệch; trang web ghi theo số in ở chân trang'],
        ['15', '*the semantic feature of which [+green in colour]*', '*… of which **is** [+green in colour]*', 'Thiếu động từ'],
        ['22', '*half shut or turn sideways*', '*half shut or turn**ed** sideways*', 'Trong lời giải nghĩa *squint*'],
        ['23', '*a liquid escape from a container*', '*a liquid escape**s***', 'Chủ ngữ số ít'],
        ['23', '*the most neural*', '*the most neu**t**ral*', '*Neural* là ‘thuộc thần kinh’'],
        ['23', '*She’s gone terribly thin since operation.*', '*since **her** operation*', 'Thiếu từ hạn định'],
        ['23', '*approve/disapprove* in hai lần', 'một lần', 'Trong dãy cặp trái nghĩa'],
        ['33', '*if he wants to be succeeded*', '*if he wants to **succeed***', 'Chú thích 17. *Be succeeded* là ‘được người khác kế nhiệm’'],
        ['41', '*Keat*, *Keat’s poems*', '*Keat**s***, *Keat**s**’s poems*', 'Nhà thơ John Keats'],
        ['41', '*a fairly tale*', '*a fair**y** tale*', 'Chú thích 21: ‘truyện cổ tích’'],
        ['48, 182', '*Interpret the meaning the following sentences*', '*the meaning **of** the following sentences*', 'Đề bài 8, lặp lại ở phần đáp án'],
        ['66', '*which meaning exemplify*', '*exemplif**ies***', 'Đề bài 13'],
        ['75', '*may or may not spelled the same*', '*may or may not **be** spelled the same*', 'Trong câu trích Fromkin và Rodman'],
        ['76, 197', '*shared be two members*', '*shared **by** two members*', 'Đề bài 17 và 18'],
        ['87', '*[Finegan, 1993: 148]*', '199**4**', 'Thư mục cuối sách chỉ có Finegan 1994'],
      ]),

      h('3', 'Section 3: Sentence meaning', 'Section 3: Nghĩa của câu', '91–108'),
      E([
        ['93', '*I’am cold*', '*I’m cold* hoặc *I am cold*', 'Dấu nháy đơn thay cho chữ *a* bị lược'],
        ['95', 'hai mục liền nhau cùng mang số 3.1.3', 'mục sau là 3.1.**4**', '*Distinction between a proposition, a sentence and an utterance*'],
        ['96', '*a proposition being a particular regional accent*', '*being **in** a particular regional accent*', 'Đề bài 29. Trang 207 in đúng'],
        ['103', '(21)b *the use of the laser is numerous*', '*the use**s** of the laser **are** numerous*', '*Numerous* cần danh từ số nhiều'],
        ['107', '(16)a *The Jones sold their house*', '*The Jones**es***', 'Tên cả gia đình phải ở số nhiều'],
      ]),

      h('4', 'Section 4: Utterance meaning', 'Section 4: Nghĩa của phát ngôn', '109–176'),
      E([
        ['111, 114, 144', '(1)a, (13), câu 5 của bài 39', 'thêm dấu nháy đóng', 'Phát ngôn phải nằm giữa hai dấu nháy'],
        ['115', '*factive*, *non-factive*', '*factual*, *non-factual* ở bảng thuật ngữ', 'Hai cách gọi của cùng một khái niệm, không phải lỗi'],
        ['116', '(29), (30) *change job*', '*change job**s***', 'Đổi việc là có hai việc'],
        ['118', '(43) *your bachelor degree*', '*your bachelor**’s** degree*', 'Thiếu sở hữu cách'],
        ['123, 209', 'bài 34 nhảy từ câu 14 sang câu 16', '(giữ nguyên số)', 'Cả đề lẫn đáp án đều không có câu 15'],
        ['126–127', 'câu 35 và 37 kết thúc bằng dấu hỏi', 'dấu chấm', 'Cả hai là câu trần thuật'],
        ['130', '(4)b *I’ve done the reading lists*', '*the reading **list***', 'Phải là cùng một câu với (4)a'],
        ['130', '*a different conversation implicature*', '*conversation**al** implicature*', 'Sai từ loại'],
        ['131', '*any conclusion that one reasonably entitled to draw*', '*one **is** reasonably entitled*', 'Chú thích 51'],
        ['132', '*Grice’ theory*', '*Grice**’s** theory*', 'Tên mục 4.2.4'],
        ['145', '*there are two action*', '*two action**s***', 'Ví dụ (4)'],
        ['146, 163', '*Richards et al, 1985*', '198**7**, theo thư mục cuối sách', 'Các chỗ khác đều ghi 1987'],
        ['147, 254', '*Searl*', '*Searl**e***', 'Tên tác giả'],
        ['156', '*May I hand in my final paper the day after tomorrow.*', 'thêm dấu hỏi', 'Bài tập 40, câu 19'],
        ['163', '*[Jule, 1996: 48]*', '***Y**ule*', 'Tên tác giả'],
        ['172', '*the co-operation principle*', '*the co-operati**ve** principle*', 'Tên gọi dùng ở mọi chỗ khác'],
        ['174', '*a number of overlapping distinction*', '*distinction**s***', 'Trong câu trích Finegan'],
        ['175', '*projection that now will apply*', '*project**ing** that now will apply*', 'Sai từ loại'],
        ['175', '*when he/she actually records the word*', '*the word**s***', 'Cả câu ghi âm, không phải một từ'],
      ]),

      h('5', 'Answer keys', 'Phần đáp án', '177–226'),
      E([
        ['181', '*walking with stiffs legs*', '*stif**f** legs*', 'Tính từ không có *-s*'],
        ['182', '*Christ trees*', '*Christ**mas** trees*', 'Trong câu trích Asher và Simpson'],
        ['182', '*in the each of the two blanks*', '*in each of the two blanks*', 'Đề bài 5'],
        ['193', '*betle nut*', '*bet**el** nut*', '‘Cây cau’'],
        ['194', '*croon soothing to a child*', '*croon sooth**ingly** to a child*', 'Bổ nghĩa cho động từ *croon* thì dùng trạng từ'],
        ['194', '*with close lips*', '*with close**d** lips*', 'Trong lời giải nghĩa *hum*'],
        ['198', '*poslysemy*', '*po**ly**semy*', 'Bài tập 19, câu 3'],
        ['200', '*whish means tolerate*', '***which** means tolerate*', 'Bài tập 21'],
        ['217', '*coffe*', '*coffe**e***', 'Bài tập 40, câu 7'],
        ['218', '(12) in thừa một dấu nháy', '*Certainly. Why don’t you take a seat?*', 'Bài tập 40'],
        ['223', '*What does the sign say, Mum.*', 'thêm dấu hỏi', 'Bài tập 41, câu 7'],
        ['226', '*permorfative*', '*per**form**ative*', 'Bài tập 45, câu 21'],
      ]),

      h('6', 'Word list and bibliography', 'Danh sách thuật ngữ và thư mục', '227–254'),
      E([
        ['228', '*co-operative* in hai lần', 'dòng đầu có lẽ là *co-operativ**eness***', 'Dòng ấy dịch bằng danh từ “tính hợp tác”'],
        ['234, 237, 244', '*onamatopoeic*, *semi-onamatopoeic*', '*on**o**matopoeic*', 'Chính tả'],
        ['238', '*theorical*', '*theor**et**ical*', 'Chính tả'],
        ['239, 243', '*unconcious metaphor*', '*uncon**s**cious*', 'Chính tả'],
        ['244', '*infrindge*', '*infringe*', 'Chính tả'],
        ['249', '*semantically anomolous*', '*anom**a**lous*', 'Chính tả'],
        ['252', '*Toroto*; *Holt. Renehart and Winston*', '*Toro**n**to*; *Holt, **Rine**hart and Winston*', 'Tên thành phố, tên nhà xuất bản'],
        ['253', '*Girce*; *Williams James Lectures*', '*Grice*; *William James Lectures*', 'Tên người'],
        ['253', '*Houndmill, Basingtoke*', '*Houndmill**s**, Basing**s**toke*', 'Địa danh'],
        ['253', '*Lakoff, R. (1983)*', '19**7**3', 'Năm xuất bản của cuốn *Issues in Linguistics* ([John Benjamins](https://benjamins.com/online/ebop/publications/5899))'],
      ]),

      h('7', 'Where the answer is open', 'Chỗ đáp án còn bàn được'),
      p('These are not misprints. The printed answer is always given first and marked as the book’s; this table shows where the site adds something.', 'Đây không phải lỗi in. Đáp án của sách luôn được ghi trước và ghi rõ là của sách; bảng này cho biết trang web nói thêm ở đâu.'),
      tb({ head: ['Bài tập', 'Đáp án của sách', 'Trang này ghi thêm'], rows: [
        [at('u2-8-e8e', 'Bài 8, câu 48 và 50'), 'hoán dụ', 'nhiều tài liệu gọi là ẩn dụ: chọn cách nào cũng được tính đúng'],
        [at('u2-8-e8e', 'Bài 8, câu 49'), 'ẩn dụ', 'phần sau của câu còn là nói giảm: cũng được tính đúng'],
        [at('u2-12-e19', 'Bài 19, câu 5'), '*admit – deny* thuộc lưỡng phân', 'người ta vẫn có thể im lặng, nên đây là lựa chọn gần nhất chứ không khít hẳn'],
        [at('u2-14-e20', 'Bài 20, câu 2, 3, 4, 8'), 'mỗi câu hai cách hiểu', 'thêm cách hiểu thứ ba cho *boring, deed, sole, punch*'],
        [at('u2-14-e21', 'Bài 21, câu 1'), '*bear* ‘sinh con’ và *bear* ‘chịu đựng’ là hai từ đồng âm', 'hầu hết từ điển coi là một động từ nhiều nghĩa'],
        [at('u2-15-e25', 'Bài 25, câu 5'), 'chó con có nét [+animate]', 'nét quyết định là [+canine], vì người cũng [+animate]'],
        [at('u3-1-e27', 'Bài 27, câu 1'), '*kill* cố ý, *cause to die* vô tình', 'thêm khác biệt về số sự việc'],
        [at('u3-3-e31', 'Bài 31, câu 4, 5, 6'), 'hai câu phỏng nghĩa nhau', 'ghi rõ chỗ hai câu không hoàn toàn bằng nhau'],
        [at('u3-4-e32', 'Bài 32, câu 15'), 'kéo theo một chiều ⇒', 'chấp nhận cả hai chiều ⇔'],
        [at('u3-4-e33', 'Bài 33, câu 7'), 'phỏng nghĩa', '‘không phải tất cả’ là một hàm ngôn, không phải điều được kéo theo'],
        [at('u4-4-e34', 'Bài 34, câu 2, 11, 18'), 'nêu tiền giả định', 'chỉ ra tình huống mà tiền giả định ấy không chắc'],
        [at('u4-6-e37', 'Bài 37, câu 8'), 'vi phạm phương châm về chất', 'cũng có thể xếp vào lượng: chấp nhận cả hai'],
        [at('u4-9-e40', 'Bài 40, câu 7'), 'lời mời là hành động cầu khiến', 'ở bài 42, chính sách xếp lời mời vào loại cam kết: chấp nhận cả hai'],
        [at('u4-9-e40', 'Bài 40, câu 11'), 'hành động cam kết', 'ở mục 4.5.3, sách gọi đó là lời cảnh báo, tức cầu khiến: chấp nhận cả hai'],
      ] }),

      tip('Thấy thêm lỗi nào, trong sách hay trên trang này, bạn cứ báo cho người quản lý trang để sửa. Khi trích dẫn cho bài viết, hãy trích đúng chữ trong bản in và thêm *[sic]* sau chỗ in sai.', 'Gặp lỗi khác thì sao?'),
    ],
  });

  /* =============== Tài liệu tham khảo =============== */
  const links = LX.pages.filter((q) => q.book === 'sem').map((q) => {
    const s = new Map(), add = (t, u) => { if (!s.has(u)) s.set(u, t); }, raw = JSON.stringify(q.blocks);
    raw.replace(/\[([^\]\[]+)\]\((https?:[^)\s]+)\)/g, (_, t, u) => add(t, u));
    raw.replace(/<a href=\\"(https?:[^"\\]+)\\"[^>]*>(.*?)<\/a>/g, (_, u, t) => add(t, u));
    return [q, [...s]];
  }).filter((x) => x[1].length);
  const HOST = (u) => new URL(u).hostname.replace(/^www\./, '');
  // nhãn chỉ ghi tên từ điển thì thêm từ được tra, để hai liên kết khác nhau không trùng tên
  const NAME = (t, u) => {
    const x = new URL(u), s = LX.plain(LX.md(t)), k = decodeURIComponent(x.searchParams.get('term') || x.searchParams.get('q') || x.pathname.split('/').pop()).replace(/_/g, ' ');
    if (s === 'Wikipedia') return `${s}, ${k}`;
    return /etymonline|merriam-webster|wiktionary|ahdictionary|almanac/.test(x.hostname) && !s.toLowerCase().includes(k.toLowerCase()) ? `${s}, ${k.toLowerCase()}` : s;
  };
  page({
    id: 'refs', nav: 'Tài liệu tham khảo', short: 'Tài liệu', en: 'References', vi: 'Tài liệu tham khảo và ghi công',
    blocks: [
      h('1', 'The book', 'Cuốn sách'),
      p('', 'Tô Minh Thanh (2007). *English Semantics*, **Giáo trình Ngữ nghĩa học tiếng Anh**. NXB Đại học Quốc gia TP. Hồ Chí Minh.'),
      p('', 'Trang web giữ cấu trúc bốn phần, thứ tự và số của các mục, mọi khái niệm, ví dụ, bảng và cả 45 bài tập của sách. Phần giảng giải, lời dịch và lời giải được **viết lại** bằng hai thứ tiếng chứ không chép nguyên văn; các định nghĩa trích nguyên văn đều ngắn và ghi rõ nguồn. Hãy đọc cùng bản in, và trích dẫn từ bản in khi làm bài.'),

      h('2', 'Authors cited in the book', 'Các tác giả được sách trích dẫn', '252–254'),
      p('Titles follow the bibliography at the end of the book, with the misprints corrected. The last column shows where the book cites each work.', 'Tên sách theo thư mục ở cuối giáo trình, đã sửa lỗi in. Cột cuối cho biết giáo trình dẫn cuốn ấy ở những trang nào.'),
      tb({ head: ['Tác giả, năm', 'Tác phẩm', 'Được dẫn ở trang'], rows: [
        ['Asher, R. E. & Simpson, J. M. Y. (eds.) (1994)', '*The Encyclopedia of Language and Linguistics*', '74, 182'],
        ['Austin, J. L. (1962)', '*How to Do Things with Words*', '163'],
        ['Crowther, J. (ed.) (1992)', '*Oxford Advanced Learner’s Dictionary: Encyclopedic Edition*', '23, 34, 36, 43–46, 181'],
        ['Finegan, E. (1994)', '*Language: Its Structure and Use*', '21, 26, 30, 58, 64, 87, 174'],
        ['Fromkin, V. & Rodman, R. (1993)', '*An Introduction to Language*, 5th edition', '14, 15, 75, 96, 99, 110'],
        ['Fromkin, V., Rodman, R., Collins, P. & Blair, D. (1990)', '*An Introduction to Language*, Australian edition', '110'],
        ['Goddard, C. (1998)', '*Semantic Analysis: A Practical Introduction*', '97, 99, 104'],
        ['Grice, H. P. (1967, 1975, 1978, 1989)', '“Logic and conversation”, in trong Cole & Morgan (eds.) (1975), *Syntax and Semantics 3*; “Further notes on logic and conversation”, in trong Cole (ed.) (1978), *Syntax and Semantics 9*; *Studies in the Way of Words*', '132, 134'],
        ['Hurford, J. R. & Heasley, B. (1984)', '*Semantics: A Coursebook*', '12, 27, 91–99, 105, 109, 131–133, 146, 163–167, 207'],
        ['Kearns, K. (2000)', '*Semantics*', 'chỉ có trong thư mục'],
        ['Lakoff, R. (1973)', '“Questionable answers and answerable questions”, in trong Kachru et al. (eds.), *Issues in Linguistics*', 'chỉ có trong thư mục'],
        ['Leech, G. (1983)', '*Principles of Pragmatics*', '150, 171'],
        ['Levinson, S. C. (1983)', '*Pragmatics*', '94, 129, 132–136'],
        ['Lyons, J. (1995)', '*Linguistic Semantics: An Introduction*', '10, 95'],
        ['Palmer, F. R. (1981)', '*Semantics*, 2nd edition', '10, 58, 59, 68, 105, 133, 136, 205'],
        ['Peccei, J. S. (1999)', '*Pragmatics*', '97, 99, 105, 106, 109, 110, 121, 131, 142, 151'],
        ['Richards, J., Platt, J. & Weber, H. (1987)', '*Longman Dictionary of Applied Linguistics*', '12, 20, 21, 25, 36, 109, 146, 163, 165'],
        ['Roach, P. (1991)', '*English Phonetics and Phonology: A Practical Course*, 2nd edition', '72'],
        ['Searle, J. R. (1981)', '*Speech Acts*', '147'],
        ['Yule, G. (1996)', '*Pragmatics*', '104, 128, 145, 163, 173, 175, 176'],
      ] }),

      h('3', 'Extra sources used on this site', 'Nguồn dùng cho phần “ngoài sách”'),
      ul(
        ['Frege, G. (1892). “Über Sinn und Bedeutung”. Russell, B. (1905). “On Denoting”.', 'Gốc của cặp khái niệm nghĩa và sở chỉ, dùng ở ' + at('u2-3', 'mục 2.5') + '.'],
        ['Lakoff, G. & Johnson, M. (1980). *Metaphors We Live By*. University of Chicago Press.', 'Ẩn dụ trong lời nói hằng ngày, dùng ở ' + at('u2-8', 'Bài tập 8') + '.'],
        ['Searle, J. R. (1979). “A taxonomy of illocutionary acts”, *Expression and Meaning*. Cambridge University Press.', 'Tên gọi *declaration*, dùng ở ' + at('u4-8', 'mục 4.4.3') + '.'],
      ),
      p('', 'Các trang mạng sau được dùng để kiểm tra dữ kiện, xếp theo bài.'),
      html(`<ul class="reff">${links.map(([q, a]) => `<li><a href="#${q.id}">${q.short || q.nav}</a><span>${a.map(([u, t]) => `<a href="${u}" target="_blank" rel="noopener">${NAME(t, u)}<small>${HOST(u)}</small></a>`).join('')}</span></li>`).join('')}</ul>`),

      h('4', 'Credits', 'Ghi công'),
      p('', 'Phông chữ: *Be Vietnam Pro*, và một bản rút gọn của *Gentium Book Plus* (đổi tên thành *LX Serif* theo yêu cầu của giấy phép), đều theo SIL Open Font License 1.1. Biểu tượng *Lucide*, giấy phép ISC. Giọng đọc là giọng có sẵn trong trình duyệt của bạn.'),
      p('', 'Nội dung gốc thuộc bản quyền của tác giả và nhà xuất bản. Trang này soạn cho mục đích học tập.'),
    ],
  });
})();
