/* Section 3, mục 30. Trạng ngữ (sách trang 112–123) */
(function () {
  const { p, lead, h, h3, ul, tb, tip, more, fix, sum, w, ex, nm, st, fsx, html } = LX.B;
  const page = (o) => LX.page('syntax', { unit: 'u3', ...o });
  const extra = 'câu hỏi thêm, ngoài sách';
  const T = (x, y, t, c) => `<text x="${x}" y="${y}"${c ? ` class="${c}"` : ''}>${t}</text>`;
  const L3 = (x, y, en, vi, eg) => T(x, y, en, 'b') + T(x, y + 21, vi, 'v') + T(x, y + 44, eg, 'i');
  /* bảng: [tên Anh, tên Việt, câu hỏi Anh, câu hỏi Việt, ví dụ] */
  const kinds = (rows, o = {}) => tb({ ...o, head: ['Loại', 'Trả lời câu hỏi', 'Ví dụ'], rows: rows.map((r) => [nm(r[0], r[1]), nm(r[2], r[3]), r[4].join('<br>')]) });
  const tl4 = (f) => html(`<div class="odg sm">${f.map((x) => `<figure><figcaption><span class="en" lang="en">${x[0]}</span> <span class="vi">${x[1]}</span></figcaption><svg viewBox="0 0 220 64" aria-hidden="true"><path d="M8 44H206"/><path class="hd" d="M214 44l-10-5v10z"/>${x[2]}</svg></figure>`).join('')}</div>`);
  const dot = (x) => `<circle cx="${x}" cy="44" r="7"/>`;

  page({
    id: 'u3-4', nav: '30. Các loại trạng ngữ', short: 'Section 3, mục 30', en: 'Types of adverbial adjuncts', vi: 'Các loại trạng ngữ', pg: '112–123',
    blocks: [
      lead('When, where, how, why, on what condition, how much: every adjunct answers one question about the event.', 'Khi nào, ở đâu, thế nào, vì sao, với điều kiện gì, đến mức nào: mỗi trạng ngữ trả lời một câu hỏi về sự việc.'),
      h('30', 'Types of adverbial adjuncts', 'Các loại trạng ngữ', '112–123'),
      h3('30.1', 'What an adjunct does', 'Trạng ngữ làm gì?', '112'),
      p('Any VP may take one or more **adverbial adjuncts**. They tell the circumstances of the action, process or event: place, time, manner and so on (Jackson 1980: 25).', 'VP nào cũng có thể nhận thêm một hay nhiều **trạng ngữ**. Chúng cho biết hoàn cảnh của hành động, quá trình hay sự việc: nơi chốn, thời gian, cách thức… (Jackson 1980: 25).'),
      tb({ head: ['Hình thức', 'Ví dụ'], rows: [
        [nm('adverb, adverb phrase', 'trạng từ, cụm trạng từ'), '*The girl slipped and **almost** fell.* Cô bé trượt chân và suýt ngã.'],
        [nm('prepositional phrase', 'cụm giới từ'), '*I go to work **by bus**.* Tôi đi làm bằng xe buýt.'],
        [nm('infinitive phrase', 'cụm động từ nguyên mẫu'), '*She wrote quickly **in order to finish in time**.* Cô ấy viết nhanh để kịp giờ.'],
        [nm('participial phrase', 'cụm phân từ'), '*He came in **smiling**.* Anh ấy mỉm cười bước vào. (ví dụ thêm)'],
        [nm('subordinate finite clause', 'mệnh đề phụ hữu hạn'), '*The roof leaks **whenever it rains**.* Cứ mưa là mái nhà dột.'],
      ] }),
      h3('30.2', 'Sixteen kinds, sorted by meaning', 'Mười sáu loại, xếp theo nghĩa', '112–120'),
      p('The book uses intransitive verbs almost throughout, so that nothing distracts from the adjunct. In the examples below the adjunct is in **bold**.', 'Sách hầu như chỉ dùng nội động từ để không gì che mất trạng ngữ. Trong các ví dụ dưới đây, trạng ngữ được in **đậm**.'),
      w('flow', { title: 'Trạng ngữ này thuộc loại nào?', sub: 'Lấy một câu bất kỳ, chọn trạng ngữ rồi trả lời lần lượt.',
        nodes: {
          a: { en: 'Which question does the adjunct answer?', q: 'Trạng ngữ trả lời câu hỏi nào?', a: [['When?', 'b', 'khi nào, bao lâu, mấy lần'], ['Where?', 'c', 'ở đâu, đi đâu, từ đâu'], ['How?', 'd', 'thế nào, bằng gì, với ai'], ['Why? What for?', 'e', 'vì sao, để làm gì'], ['If …? Although …?', 'f', 'nếu, dù'], ['How much?', 'g', 'đến mức nào, cũng, chỉ']] },
          b: { en: 'What about time?', q: 'Nói gì về thời gian?', a: [['Lúc nào', 'r:point', '*at night*'], ['Trong bao lâu', 'r:dur', '*for a week*'], ['Bao nhiêu lần', 'r:freq', '*twice a week*'], ['Trước hay sau việc khác', 'r:rel', '*after this*']] },
          c: { en: 'What about place?', q: 'Nói gì về nơi chốn?', a: [['Diễn ra ở đâu', 'r:loc', '*at a dance*'], ['Xa bao nhiêu', 'r:dist', '*for seven miles*'], ['Về phía nào', 'r:dir', '*due north*'], ['Tới đích nào', 'r:term', '*to the church*'], ['Từ đâu', 'r:src', '*from Cambridge*'], ['Qua đâu', 'r:path', '*via New York*']] },
          d: { en: 'What about the way it is done?', q: 'Nói gì về cách làm?', a: [['Làm theo cách nào', 'r:man', '*gently*'], ['Với tư cách gì, thay cho ai', 'r:guise', '*as a friend*'], ['So với cái gì', 'r:comp', '*than accurately*'], ['Cùng ai, kèm gì', 'r:acc', '*with someone else*'], ['Bằng phương tiện, đường lối nào', 'r:means', '*by bus*'], ['Dùng đồ vật gì', 'r:instr', '*with cotton thread*']] },
          e: { en: 'What kind of why?', q: '“Vì sao” kiểu nào?', a: [['Vì một điều có thật', 'r:cause', '*because I was told*'], ['Phòng một điều có thể xảy ra', 'r:cont', '*in case of fire*'], ['Để đạt điều mình muốn', 'r:purp', '*for the sake of my health*'], ['Kết cục kéo theo, không cố ý', 'r:res', '*so much that he’s got stomachache*']] },
          f: { en: 'Does it block the event or not?', q: 'Nó có cản được sự việc không?', a: [['Không cản được: dù vậy vẫn …', 'r:conc', '*despite the bad weather*'], ['Có, phải thoả nó thì mới …', 'r:cond', '*unless they receive support*']] },
          g: { en: 'What does it do to the statement?', q: 'Nó làm gì với lời khẳng định?', a: [['Cho biết mức độ', 'r:deg', '*slightly, completely*'], ['Thêm vào điều đã nói', 'r:add', '*also, too, either*'], ['Loại trừ khả năng khác', 'r:restr', '*only, just*']] },
        },
        ends: {
          point: ['30.2.1 ①', 'Time: Point of Time', 'thời điểm', '*My father works **at night**.*'], dur: ['30.2.1 ②', 'Time: Duration', 'thời lượng', '*The bell rang **all day long**.*'], freq: ['30.2.1 ③', 'Time: Frequency', 'tần suất', '*We meet **twice a week**.*'], rel: ['30.2.1 ④', 'Time: Temporal relationship', 'quan hệ trước sau', '*They had arrived **before the meeting started**.*'],
          loc: ['30.2.2 ①', 'Place: Location', 'địa điểm', '*A bus lay **in a ditch**.*'], dist: ['30.2.2 ②', 'Place: Distance', 'khoảng cách', '*They’ve walked **for seven miles**.*'], dir: ['30.2.2 ③', 'Place: Direction', 'hướng', '*We are flying **due north**.*'], term: ['30.2.2 ④', 'Place: Terminus', 'điểm đến', '*The director has come **home**.*'], src: ['30.2.2 ⑤', 'Place: Source', 'điểm xuất phát', '*He jumped **off the roof**.*'], path: ['30.2.2 ⑥', 'Place: Path', 'đường đi', '*He jumped **over the wall**.*'],
          man: ['30.2.3', 'Manner', 'cách thức', '*The gears work **very smoothly**.*'], guise: ['30.2.4', 'Behalf or Guise', 'thay mặt, tư cách', '*Tom came **instead of Paul**.*'], comp: ['30.2.5', 'Comparison', 'so sánh', '*He did as much **as he could**.*'], acc: ['30.2.6', 'Accompaniment', 'người, vật đi cùng', '*I left **with someone else**.*'], means: ['30.2.7', 'Means', 'phương tiện', '*Mrs. Brown never travels **by air**.*'], instr: ['30.2.8', 'Instrument', 'công cụ', '*She often sews **with cotton thread**.*'],
          cause: ['30.2.9', 'Cause or Reason', 'nguyên nhân, lý do', '*I went there **because I was told**.*'], cont: ['30.2.10', 'Contingency', 'phòng khi', '*You should leave immediately **in case of fire**.*'], purp: ['30.2.11', 'Purpose', 'mục đích', '*He’s gone **on business**.*'], res: ['30.2.12', 'Result', 'kết quả', '*He drank so much **that he’s got stomachache**.*'],
          conc: ['30.2.13', 'Concession', 'nhượng bộ', '*They kept on swimming **despite the bad weather**.*'], cond: ['30.2.14', 'Condition', 'điều kiện', '*We can play **as long as it doesn’t rain**.*'],
          deg: ['30.2.15', 'Degree or Extent', 'mức độ', '*I had to agree **partially**.*'], add: ['30.2.16 ①', 'Addition', 'thêm vào', '*She **also** plays well.*'], restr: ['30.2.16 ②', 'Restriction', 'giới hạn', '*I’m **only** joking.*'],
        } }),

      h3('30.2.1', 'Time', 'Thời gian', '113'),
      tl4([
        ['① Point of Time', 'thời điểm', dot(110)],
        ['② Duration', 'thời lượng', '<path class="bar" d="M50 44H165"/>'],
        ['③ Frequency', 'tần suất', dot(35) + dot(80) + dot(125) + dot(170)],
        ['④ Temporal relationship', 'quan hệ trước sau', dot(60) + dot(160) + '<path class="rd" d="M64 32Q110 4 152 30"/><path class="hr" d="M157 34l-3-11-7 8z"/>'],
      ]),
      kinds([
        ['① Point of Time', 'thời điểm', 'When? At what time?', 'khi nào, lúc mấy giờ', ['(1)a *My father works **at night**.* Cha tôi làm việc ban đêm.', '(1)b *We’ll be flying over France **at eight thirty tonight**.* Tám rưỡi tối nay chúng tôi sẽ đang bay trên nước Pháp.', '(1)c *I’ll come **some time / next week**.* Lúc nào đó / tuần sau tôi sẽ đến.', '(1)d *They arrived **the next day / at a quarter past nine**.* Họ đến vào hôm sau / lúc chín giờ mười lăm.']],
        ['② Duration, Extent in Time', 'thời lượng', 'How long?', 'bao lâu', ['(2)a *I’d like to go **for a week** in silence.* Tôi muốn im lặng suốt một tuần.', '(2)b *The two drivers must stay **until the police get there**.* Hai tài xế phải ở lại đến khi cảnh sát tới.', '(2)c *He works hard **from morning till night**.* Anh ấy làm việc vất vả từ sáng đến tối.', '(2)d *The bell rang **all day long**.* Chuông reo suốt cả ngày.', '(2)e *It lasted **years**.* Chuyện đó kéo dài nhiều năm.', '(2)f *I’ve been working here **since 1981 / since I graduated from my university**.* Tôi làm ở đây từ năm 1981 / từ khi tốt nghiệp đại học.']],
        ['③ Frequency', 'tần suất', 'How often? How many times?', 'bao lâu một lần, mấy lần', ['(3)a *He comes home late **from time to time**.* Thỉnh thoảng anh ấy về nhà muộn.', '(3)b *We meet **twice a week** and eat out **every Friday evening**.* Chúng tôi gặp nhau tuần hai lần và ăn ngoài mỗi tối thứ Sáu.', '(3)c *The roof leaks **whenever it rains**.* Cứ mưa là mái nhà dột.', '(3)d *The electrician **always / usually / often / sometimes / rarely / never** works overtime.* Người thợ điện luôn / thường / hay / đôi khi / hiếm khi / không bao giờ làm thêm giờ.']],
        ['④ Temporal relationship', 'quan hệ thời gian giữa hai sự việc', 'When?', 'trước hay sau việc gì', ['(4)a ***After this** the conversation sank for a while into mere sociability.* Sau chuyện này, câu chuyện có lúc chỉ còn là xã giao.', '(4)b *They had arrived **before the meeting started**.* Họ đã đến trước khi cuộc họp bắt đầu.']],
      ]),

      h3('30.2.2', 'Place, or Space', 'Nơi chốn, không gian', '113–115'),
      html(`<div class="odg wide"><figure><figcaption><span class="en" lang="en">One journey, six kinds of place</span> <span class="vi">Một chuyến đi, sáu loại nơi chốn</span></figcaption><div class="scroll"><svg viewBox="0 0 920 262" role="img" aria-label="Source là điểm xuất phát, Path là đường đi qua, Direction là hướng, Terminus là đích, Distance là quãng đường, Location là nơi sự việc diễn ra tại chỗ"><path class="rt" d="M110 140Q400 20 690 140"/><circle cx="110" cy="140" r="9"/><circle class="o" cx="400" cy="80" r="9"/><path class="hd" d="M568 102l-16-13-4 19z"/><path class="pin" d="M690 140c-13-16-18-24-18-33a18 18 0 1 1 36 0c0 9-5 17-18 33z"/><path d="M110 232H690M110 224V240M690 224V240"/><path class="dash" d="M762 30V240"/><path class="pin" d="M840 140c-13-16-18-24-18-33a18 18 0 1 1 36 0c0 9-5 17-18 33z"/>${L3(110, 170, '⑤ Source', 'điểm xuất phát', 'from Cambridge')}${L3(400, 18, '⑥ Path', 'đường đi', 'via New York')}${L3(586, 40, '③ Direction', 'hướng', 'due north')}${L3(690, 170, '④ Terminus', 'điểm đến', 'home')}${L3(840, 170, '① Location', 'địa điểm', 'at a dance')}${T(400, 180, '② Distance', 'b')}${T(400, 201, 'khoảng cách', 'v')}${T(400, 223, 'for seven miles', 'i')}</svg></div></figure></div>`),
      kinds([
        ['① Location, Position', 'địa điểm, vị trí', 'Where?', 'ở đâu', ['(5)a *They stomped **upstairs**.* Họ giậm chân thình thịch trên lầu.', '(5)b *My sister and her boyfriend met **at a dance**.* Chị tôi và bạn trai quen nhau ở một buổi khiêu vũ.', '(5)c *I can hardly study **at home**.* Ở nhà tôi khó mà học được.', '(5)d *A Panamanian passenger bus lay **in a ditch**.* Một chiếc xe khách Panama nằm dưới mương.', '(5)e *He always hides **where I can never reach**.* Nó luôn trốn ở chỗ tôi không bao giờ với tới.']],
        ['② Distance, Extent in Space', 'khoảng cách', 'How far?', 'bao xa', ['(6)a *I can’t walk **much farther**.* Tôi không đi xa thêm được bao nhiêu nữa.', '(6)b *We ran **no more than two blocks**.* Chúng tôi chạy không quá hai dãy phố.', '(6)c *I’ll jog **as far as I can**.* Tôi sẽ chạy bộ xa hết mức có thể.', '(6)d *You should not go **too near / too close**.* Bạn không nên đến quá gần.', '(6)e *They’ve walked **for seven miles**.* Họ đã đi bộ bảy dặm.']],
        ['③ Direction', 'hướng', 'In what direction?', 'về hướng nào', ['(7)a *A visitor came **in**.* Một vị khách bước vào.', '(7)b *A tiger has got **out**.* Một con hổ đã xổng ra.', '(7)c *We are flying **due north**.* Chúng tôi đang bay về hướng chính bắc.', '(7)d *Opinion is shifting **in favour of the new scheme**.* Dư luận đang ngả sang ủng hộ kế hoạch mới.']],
        ['④ Terminus', 'điểm đến', 'Where?', 'đến đâu', ['(8)a *The director has come **home**.* Giám đốc đã về nhà.', '(8)b *She goes **to the church** to take a few pictures.* Cô ấy đến nhà thờ để chụp vài tấm ảnh.', '(8)c *He jumped **onto the ground / into the air**.* Anh ấy nhảy xuống đất / nhảy lên không.', '(8)d *They go **where / wherever they are told**.* Người ta bảo đi đâu thì họ đi đó.']],
        ['⑤ Source', 'điểm xuất phát', 'From which? From where? From whom?', 'từ đâu, từ ai', ['(9)a *She graduated **from Cambridge** with a degree in law.* Cô ấy tốt nghiệp Cambridge với bằng luật.', '(9)b *He borrowed freely **from other writers**.* Ông ấy vay mượn thoải mái từ các nhà văn khác.', '(9)c *He jumped **off the roof**.* Anh ấy nhảy từ mái nhà xuống.', '(9)d *He’s come straight back **from the construction site**.* Anh ấy về thẳng từ công trường.']],
        ['⑥ Path', 'đường đi', 'By / through / along / via / by way of which?', 'qua đâu, theo đường nào', ['(10)a *They are traveling to France **by way of London**.* Họ đang đi Pháp theo ngả London.', '(10)b *You can go from London to Washington **via New York**.* Bạn có thể đi từ London tới Washington qua New York.', '(10)c *He jumped **out of the window / over the wall**.* Anh ấy nhảy qua cửa sổ / qua tường.', '(10)d *A lot of vehicles travel **along the street**.* Rất nhiều xe chạy dọc con phố.', '(10)e *The train whistled **past (the village)**.* Đoàn tàu hú còi chạy ngang qua (ngôi làng).', '(10)f *We came **by country roads**, not **by the motor road**.* Chúng tôi đi đường làng chứ không đi xa lộ.', '(10)g *The burglar got in **through the window** and escaped **through the back door**.* Tên trộm vào bằng cửa sổ và thoát ra bằng cửa sau.']],
      ]),
      tip('*Home* trả lời hai câu hỏi khác nhau. *I study **at home*** hỏi “học **ở** đâu?”: Location. *He has come **home*** hỏi “về **đến** đâu?”: Terminus. Động từ đứng yên hay di chuyển quyết định loại.', 'Đứng yên hay di chuyển?'),

      h3('30.2.3–30.2.8', 'The “how” family', 'Họ hàng nhà “thế nào”', '115–117'),
      kinds([
        ['3. Manner', 'cách thức', 'How? In what way?', 'thế nào, bằng cách nào', ['(11)a *The gears work **very smoothly**.* Các bánh răng chạy rất êm.', '(11)b *She came in **gently / in a gentle way**.* Cô ấy nhẹ nhàng bước vào.', '(11)c *He jumped **this way**.* Anh ấy nhảy như thế này.', '(11)d *I lingered **on purpose**.* Tôi cố ý nán lại.', '(11)e *He behaves **quite strangely / in a very strange way / as if he is going to be attacked**.* Anh ta cư xử khá lạ / rất lạ / như thể sắp bị tấn công.']],
        ['4. Behalf, Guise', 'thay mặt, tư cách', 'Who for? Instead of whom? What as? What into?', 'thay ai, với tư cách gì, thành ra gì', ['(12)a *I come here **as a friend**.* Tôi đến đây với tư cách một người bạn.', '(12)b *Tom came **instead of Paul**.* Tom đến thay Paul.', '(12)c *He set out **poor / as a pauper**.* Lúc ra đi anh ta nghèo / là một kẻ khố rách.', '(12)d *He came back **rich / a rich man / as a millionaire**.* Khi trở về anh ta giàu có / là người giàu / là triệu phú.', '(12)e *Mavis left the house **a smiling, confident woman**.* Rời khỏi nhà, Mavis là một phụ nữ tươi cười, tự tin.']],
        ['5. Comparison', 'so sánh', 'How?', 'so với gì', ['(13)a *Our coach left earlier **than it should have done**.* Xe của chúng tôi chạy sớm hơn giờ phải chạy.', '(13)b *This M.C. speaks more fluently **than accurately**.* Người dẫn chương trình này nói trôi chảy hơn là chính xác.', '(13)c *He did as much **as he could**.* Anh ấy đã làm hết sức mình.', '(13)d *The students can’t translate as well **as their professor does**.* Sinh viên không dịch hay bằng giáo sư của họ.', '(13)e *You must translate as accurately **as possible**.* Bạn phải dịch chính xác hết mức có thể.', '(13)f *The lip curled **like a snail’s foot**.* Cái môi cong lên như chân ốc sên.']],
        ['6. Accompaniment', 'người, vật đi cùng', 'With / without whom or what? And who else?', 'cùng ai, kèm gì, còn ai nữa', ['(14)a *I went to the ball **with the handsome Prince Igor**.* Tôi đi dự vũ hội cùng hoàng tử Igor điển trai.', '(14)b *I left **with someone else**.* Tôi ra về cùng người khác.', '(14)c *He’s coming downstairs **with two sleeping bags over the top of his head**.* Anh ấy đang xuống cầu thang, trùm trên đầu hai cái túi ngủ.', '(14)d *I can’t live **without you**.* Tôi không thể sống thiếu bạn.', '(14)e *I’ve come out **without any money**.* Tôi ra ngoài mà không mang đồng nào.', '(14)f *Tom came **as well as Paul**.* Ngoài Paul ra, Tom cũng đến.']],
        ['7. Means', 'phương tiện, cách thực hiện', 'How? By what means?', 'bằng phương tiện gì', ['(15)a *Mrs. Brown never travels **by air**.* Bà Brown không bao giờ đi máy bay.', '(15)b *They got over to that deserted village **on foot / on horseback**.* Họ đi bộ / cưỡi ngựa sang ngôi làng bỏ hoang ấy.', '(15)c *I go to work **by bus**.* Tôi đi làm bằng xe buýt.', '(15)d *He got here **by running all the way from home**.* Anh ấy đến được đây nhờ chạy một mạch từ nhà.']],
        ['8. Instrument', 'công cụ', 'With / without what?', 'dùng vật gì', ['(16)a *The prisoner escaped **with only a razor blade**.* Người tù vượt ngục chỉ với một lưỡi dao cạo.', '(16)b *I can hardly study **without an up-to-date dictionary**.* Không có từ điển mới thì tôi khó mà học.', '(16)c *She frequently writes **in pencil**.* Cô ấy hay viết bằng bút chì.', '(16)d *You should not read **by artificial light**.* Bạn không nên đọc dưới ánh sáng nhân tạo.', '(16)e *They usually pay **in cash**, not **by check**.* Họ thường trả tiền mặt, không trả bằng séc.', '(16)f *She often sews **with cotton thread**.* Cô ấy thường may bằng chỉ bông.']],
      ]),
      p('Accompaniment slides from clear manner to something vaguer. In (14)a–b someone really goes along, and the opposite would be *independently* or *by myself*, both of them manner. In (14)c the sleeping bags do tell how he comes down, but the exact relation is hard to name.', 'Loại “đi cùng” trải từ cách thức rõ ràng tới chỗ khó gọi tên. Ở (14)a–b có người đi cùng thật, và từ trái nghĩa sẽ là *independently* (một mình), *by myself* (tự tôi), đều chỉ cách thức. Ở (14)c, hai cái túi ngủ có cho biết anh ấy xuống cầu thang thế nào, nhưng quan hệ chính xác thì khó nói.'),
      tip('Đều dịch là “bằng” nhưng khác nhau: **Means** là **đường lối, cách đi** (*by bus, on foot, by running*), **Instrument** là **món đồ cầm trong tay** (*with a razor blade, in pencil*). Còn **with** + người là đi cùng: *with someone else*.', '“Bằng” cách nào hay “bằng” cái gì?'),

      h3('30.2.9–30.2.12', 'The “why” family', 'Họ hàng nhà “vì sao”', '117–118'),
      kinds([
        ['9. Cause, Reason', 'nguyên nhân, lý do', 'Why?', 'vì sao', ['(17)a *He [was buried under bricks, and] died **of head injuries**.* Ông ấy bị gạch vùi và chết vì chấn thương đầu.', '(17)b *We missed the plane **through being held up on the motorway**.* Chúng tôi lỡ máy bay vì kẹt trên xa lộ.', '(17)c *The old man walked slowly **because of his bad legs / because his legs are bad**.* Ông cụ đi chậm vì chân đau.', '(17)d *I went there **because I was told**.* Tôi đến đó vì được bảo đến.', '(17)e *I’ve been waiting here **as I know you’ll certainly come and pick me up**.* Tôi đợi ở đây vì biết chắc bạn sẽ đến đón.', '(17)f *The plan fell down **because it proved to be expensive**.* Kế hoạch đổ bể vì hoá ra quá tốn kém.', '(17)g *He thrives **on positive criticism**.* Anh ấy phát triển tốt nhờ những lời góp ý tích cực.']],
        ['10. Contingency', 'phòng khi, e rằng', 'Why?', 'phòng chuyện gì', ['(18)a *They decided to retreat at once **for fear (that) / lest they should be cut from the main force**.* Họ quyết định rút ngay vì sợ bị cắt khỏi lực lượng chính.', '(18)b *You should leave immediately **in case of fire**.* Nếu có cháy, bạn phải rời đi ngay.', '(18)c *You had better not ski **in case the weather is really bad**.* Bạn đừng trượt tuyết thì hơn, phòng khi thời tiết quá xấu.', '(18)d *We started early **for fear of a possible traffic jam**.* Chúng tôi khởi hành sớm vì sợ kẹt xe.']],
        ['11. Purpose', 'mục đích', 'What for? For what purpose?', 'để làm gì', ['(19)a *I’ve got to write **to report what I’ve been doing so far**.* Tôi phải viết để báo cáo những gì đã làm tới giờ.', '(19)b *She just works **for her own account**.* Cô ấy chỉ làm cho riêng mình.', '(19)c *He’s gone **on business**, not **for pleasure**.* Anh ấy đi công việc chứ không đi chơi.', '(19)d *I jog **for the sake of my health**.* Tôi chạy bộ vì sức khoẻ.', '(19)e *The ground crew even crawled into the un-pressurised luggage compartments **so as not to be left behind**.* Nhân viên mặt đất còn bò vào cả khoang hành lý không điều áp để khỏi bị bỏ lại.', '(19)f *They always walk **so that / in order that they may / might get plenty of exercise**.* Họ luôn đi bộ để được vận động nhiều.']],
        ['12. Result', 'kết quả', 'With what result?', 'đến nỗi nào', ['(20)a *He drank so much **that he’s got stomachache**.* Anh ấy uống nhiều đến nỗi đau bụng.', '(20)b *My father smoked so heavily **that he got lung cancer**.* Cha tôi hút thuốc nhiều đến nỗi bị ung thư phổi.', '(20)c *He jumped so high **that he easily crossed the barrier**.* Anh ấy nhảy cao đến nỗi qua rào dễ dàng.', '(20)d *The third couple danced so beautifully **that all the examiners awarded them the maximal point**.* Cặp thứ ba nhảy đẹp đến nỗi mọi giám khảo đều cho điểm tối đa.']],
      ]),
      tb({ cap: 'Bốn loại “vì sao”, tách bằng hai câu hỏi', head: ['', 'Việc ấy có thật chưa?', 'Có cố ý không?', 'Dấu hiệu'], rows: [
        [nm('Cause / Reason', 'nguyên nhân / lý do'), '**chắc chắn** đã, đang hoặc sẽ xảy ra', '', '*because, as, of, through*. Khách quan thì gọi là *cause* (17)a–c; chủ quan thì gọi là *reason* (17)d–e; (17)f–g khó phân định.'],
        [nm('Contingency', 'phòng khi'), 'chỉ **có thể** xảy ra', '', '*in case, lest, for fear (that)* (Campbell 1962: 59)'],
        [nm('Purpose', 'mục đích'), 'chưa, còn đang nhắm tới', '**cố ý**', '*to, in order to, so that*; mệnh đề hay có ***may / might***'],
        [nm('Result', 'kết quả'), 'đã xảy ra', '**không cố ý**', '*so … that*; mệnh đề **không bao giờ** có *may / might* (Campbell 1962: 58)'],
      ] }),
      p('Purpose is close to reason. (19)a can be turned into *The reason I’ve got to write is to report what I’ve been doing so far.*', 'Mục đích rất gần lý do. (19)a có thể đổi thành *The reason I’ve got to write is to report what I’ve been doing so far.* Lý do tôi phải viết là để báo cáo những gì đã làm tới giờ.'),

      h3('30.2.13–30.2.14', 'Concession and Condition', 'Nhượng bộ và điều kiện', '118–119'),
      kinds([
        ['13. Concession', 'nhượng bộ', 'In spite of what?', 'bất chấp điều gì', ['(21)a *He doesn’t succeed **however hard he tries**.* Dù cố đến đâu anh ấy cũng không thành công.', '(21)b *She fails **however much she does**.* Dù làm nhiều đến mấy cô ấy vẫn thất bại.', '(21)c *They kept on swimming **(even) though / in spite of the fact that the weather was bad**.* · *They kept on swimming **despite / in spite of the bad weather**.* Họ vẫn bơi tiếp dù thời tiết xấu.', '(21)d *[1700 miners have been out for seven months and,] **despite intimidation**, no one has gone back to work.* 1700 thợ mỏ đã bãi công bảy tháng và, dù bị đe doạ, không ai đi làm lại.']],
        ['14. Condition', 'điều kiện', 'Under what condition(s)?', 'với điều kiện gì', ['(22)a *These people cannot operate **unless they receive support**.* Những người này không hoạt động được nếu không được hỗ trợ.', '(22)b *You may leave right now **provided that you work overtime tomorrow**.* Bạn có thể về ngay, miễn là mai làm thêm giờ.', '(22)c *We can play **as long as it doesn’t rain**.* Miễn là trời không mưa thì chúng ta chơi được.', '(22)d *You can leave, **if necessary**.* Bạn có thể đi, nếu cần.', '(22)e *And **if you were in the mood** we could at least go.* Và nếu bạn có hứng thì ít ra chúng ta cũng đi được.']],
      ]),
      p('A concession runs against the main clause, and the main clause wins. A condition, positive or negative, decides whether the main clause holds.', 'Nhượng bộ đi ngược lại mệnh đề chính, và mệnh đề chính vẫn thắng. Điều kiện, dù khẳng định hay phủ định, quyết định mệnh đề chính có đúng hay không.'),

      h3('30.2.15–30.2.16', 'Degree, Addition, Restriction', 'Mức độ, thêm vào, giới hạn', '119–120'),
      kinds([
        ['15. Degree, Extent', 'mức độ', 'How much? How many? To what degree?', 'bao nhiêu, tới mức nào', ['(23)a *[The government had predicted that] rateable values would rise **by about seven times**.* Chính phủ đã dự đoán giá trị tính thuế sẽ tăng khoảng bảy lần.', '(23)b *The land tenure system varies **slightly** from place to place.* Chế độ sở hữu đất mỗi nơi hơi khác nhau.', '(23)c *He pointed **very obviously** at the woman in the fur coat.* Anh ta chỉ rất lộ liễu vào người phụ nữ mặc áo lông.', '(23)d *He can **hardly** have arrived yet.* Khó có chuyện anh ấy đã đến nơi.', '(23)e *The girl slipped and **almost** fell.* Cô bé trượt chân và suýt ngã.', '(23)f *She’s getting on **a bit** now.* Giờ bà ấy cũng hơi có tuổi rồi.', '(23)g *I had to agree **partially / completely / to a certain extent**.* Tôi buộc phải đồng ý một phần / hoàn toàn / ở một mức nào đó.', '(23)h *I **quite** agree / understand.* Tôi hoàn toàn đồng ý / hiểu.', '(23)i *I can’t agree **more**.* Tôi không thể đồng ý hơn được nữa, tức hoàn toàn đồng ý.']],
        ['16 ①. Addition', 'thêm vào', 'What else?', 'còn gì nữa', ['(24)a *She **also** plays well.* Cô ấy chơi cũng hay.', '(24)b *I did, **too**.* Tôi cũng vậy.', '(24)c *I didn’t, **either**.* Tôi cũng không.']],
        ['16 ②. Restriction', 'giới hạn', 'What only?', 'chỉ thế thôi, không gì khác', ['(24)d *I’m **only** joking.* Tôi chỉ đùa thôi.', '(24)e *Well, they **just** fell behind, you know.* À, họ chỉ bị tụt lại thôi, bạn biết đấy.']],
      ]),
      p('Additive adjuncts do not link pieces of discourse, as conjuncts do. They add one idea to another already mentioned (Biber et al. 1999: 779).', 'Trạng ngữ thêm vào không nối các đoạn lời nói như trạng từ liên kết (conjunct). Chúng thêm một ý vào ý đã nhắc tới (Biber et al. 1999: 779).'),
      p('Additive and restrictive adjuncts are also hard to move. Their position tells which part is in focus, so moving them changes the meaning, or even the kind of adverbial.', 'Trạng ngữ thêm vào và giới hạn cũng khó dời chỗ. Vị trí của chúng cho biết phần nào được nhấn, nên dời đi là đổi nghĩa, thậm chí đổi cả loại.'),
      tb({ head: ['Câu', '', 'Loại'], noth: true, rows: [
        ['(25)a *A heart born **especially** for me, Jackie used to tease.*', 'Một trái tim sinh ra **dành riêng** cho tôi, Jackie hay trêu thế.', 'adjunct (trạng ngữ), nhấn *for me*'],
        ['(25)a’ ***Especially** a heart born for me, Jackie used to tease.*', '**Nhất là** một trái tim sinh ra cho tôi, Jackie hay trêu thế.', 'disjunct (trạng ngữ bình luận)'],
        ['(25)b *Mr. Arce Gomez **also** has a human rights reputation.*', 'Ông Arce Gomez **còn** có tiếng về mặt nhân quyền.', 'adjunct (trạng ngữ)'],
        ['(25)b’ ***Also** Mr. Arce Gomez has a human rights reputation.*', '**Ngoài ra**, ông Arce Gomez có tiếng về mặt nhân quyền.', 'conjunct (trạng ngữ liên kết)'],
      ] }),
      more('**Adjunct** nằm trong câu, cho biết hoàn cảnh của sự việc và trả lời được câu hỏi *when, where, how*…: *She spoke **frankly**.* Cô ấy nói một cách thẳng thắn.<br>**Disjunct** đứng ngoài câu, là lời bình của người nói về cả câu: ***Frankly**, she’s wrong.* Nói thẳng ra thì cô ấy sai.<br>**Conjunct** nối câu này với câu trước: ***However**, she was wrong.* Tuy nhiên, cô ấy đã sai.<br>Mẹo: *frankly* sau động từ là **cách nói của cô ấy**, đầu câu là **cách nói của tôi**.', { title: 'Adjunct, disjunct, conjunct khác nhau ra sao?', src: 'cách phân loại của Quirk et al. (1985), chương 8' }),

      h3('30.3', 'Before or after the verb', 'Trước hay sau động từ', '120'),
      st(
        { n: '(26)a', vi: 'Phil tắm nắng bên một con suối. Trạng ngữ đứng **sau**.', t: '(S (NP (PropN Phil)) (VP1 (VP2 (Vgrp:intrans^ sunbathed)) (AdvP:opA_of_Location (PP^ beside a stream.))))' },
        { n: '(26)b', vi: 'Một du khách bất chợt ngã quỵ. Trạng ngữ đứng **trước**.', t: '(S (NP^ A tourist) (VP1 (AdvP:opA_of_Manner (Adv suddenly)) (VP2 (Vgrp:intrans^ collapsed.))))' },
      ),
      h3('30.4', 'Several adjuncts together', 'Nhiều trạng ngữ cùng lúc', '121'),
      p('Adjuncts of different types may occur together, in various orders.', 'Các trạng ngữ khác loại có thể đi cùng nhau, thứ tự khá linh hoạt.'),
      fsx({ key: 'S V opA', cls: 'one' },
        ['(27)a', 'S He | V travels | opA:of_Degree a lot | opA:of_Source_and_Terminus from and to Hanoi.', 'Anh ấy đi lại rất nhiều, hết từ Hà Nội đi lại về Hà Nội.'],
        ['(27)b', 'S She | V wrote | opA:of_Manner quickly | opA:of_Purpose in order to finish in time.', 'Cô ấy viết nhanh để kịp giờ.'],
        ['(27)c', 'S The cat | V crept | opA:of_Manner silently | opA:of_Direction towards the bird.', 'Con mèo lặng lẽ rón rén về phía con chim.'],
        ['(27)d', 'S I | V want to go | opA:of_Terminus somewhere slightly more exotic | opA:of_Purpose for a change.', 'Tôi muốn đến một nơi lạ hơn một chút cho đổi gió.'],
        ['(27)e', 'S He | V will | opA:of_Degree certainly | V die | opA:of_Condition if you don’t call a doctor.', 'Chắc chắn anh ấy sẽ chết nếu bạn không gọi bác sĩ.'],
      ),
      p('In a tree every adjunct adds one more VP layer. Here there are three.', 'Trong cây, mỗi trạng ngữ thêm một tầng VP nữa. Ở đây có ba.'),
      st({ n: '(27)f', vi: 'Cô ấy hầu như không bao giờ đi ngủ trước nửa đêm.', t: '(S (NP (PRO She)) (VP1 (AdvP1:opA_of_Frequency (DEG hardly) (headAdv ever)) (VP2 (VP3 (VP4 (Vgrp:intrans^ goes)) (AdvP3:opA_of_Terminus_⇒_Purpose (PP^ to bed))) (AdvP2:opA_of_Point_of_Time (PP^ before midnight.)))))' }),
      p('*To bed* is a Terminus that implies a Purpose: one goes to bed to sleep.', '*To bed* là điểm đến, nhưng hàm ý mục đích: lên giường là để ngủ.'),

      h3('30.5', 'An obligatory adjunct may be understood', 'Trạng ngữ bắt buộc có khi được hiểu ngầm', '121'),
      p('With enough context an obligatory adjunct may be left out. The missing part is shown in &lt;\u00a0&gt;.', 'Khi ngữ cảnh đã đủ rõ, trạng ngữ bắt buộc có thể lược đi. Phần bị lược để trong dấu &lt;\u00a0&gt;.'),
      ul(
        ['(28)a *[The two patients were also released from Guy’s yesterday afternoon.] One remained &lt;**in hospital**&gt; for an exploratory operation on a shoulder injury.*', 'Chiều qua hai bệnh nhân ấy cũng được bệnh viện Guy’s cho ra. Một người ở lại &lt;**bệnh viện**&gt; để mổ thăm dò vết thương ở vai.'],
        ['(28)b *“Why have I been here?” he wanted to say. “How long do I have to stay &lt;**here**&gt;?”*', '“Sao tôi lại ở đây?” ông muốn nói. “Tôi phải ở &lt;**đây**&gt; bao lâu?”'],
      ),
      h3('30.6', 'Obligatory first, optional next', 'Bắt buộc trước, tuỳ ý sau', '121–122'),
      p('An optional adjunct may follow an obligatory adjunct of Place. The obligatory one sits next to the verb.', 'Trạng ngữ tuỳ ý có thể đứng sau trạng ngữ nơi chốn bắt buộc. Phần bắt buộc nằm sát động từ.'),
      fsx({ key: 'obA opA', cls: 'one' },
        ['(29)a', 'S We | V have lived | obA:of_Location here | opA:of_Extent_in_Time for ten years.', 'Chúng tôi sống ở đây đã mười năm.'],
        ['(29)b', 'S We | V went | obA:of_Terminus to Rome | opA:of_Path by Milan and Florence.', 'Chúng tôi đi Rome theo ngả Milan và Florence.'],
        ['(29)c', 'S A van carrying farm workers | V ran | obA:of_Source off a foggy rural road | x and | V plunged | obA:of_Terminus into a murky canal | opA:of_Point_of_Time today.', 'Hôm nay một xe chở công nhân nông trại lao khỏi con đường quê mù sương và đâm xuống một con kênh đục ngầu.'],
        ['(29)d', 'S He | V ’s coming | obA:of_Direction downstairs | opA:of_Accompaniment with two sleeping bags over the top of his head.', 'Anh ấy đang xuống cầu thang, trùm trên đầu hai cái túi ngủ.'],
        ['(29)e', 'S She | V slid | obA:of_Path over the questions | opA:of_Manner without answering them.', 'Cô ấy lướt qua các câu hỏi mà không trả lời.'],
        ['(29)f', 'S Daddy | V came | obA:of_Terminus home | opA:of_Source from work | opA:of_Manner earlier than usual.', 'Bố đi làm về nhà sớm hơn mọi khi.'],
      ),
      h3('30.7', 'One obligatory adjunct or two', 'Một hay hai trạng ngữ bắt buộc', '122'),
      p('Usually one obligatory adjunct is enough. In (30)a and (31)a both are needed: each shorter sentence is still English, but the VP no longer means the same.', 'Thường một trạng ngữ bắt buộc là đủ. Ở (30)a và (31)a thì cần cả hai: câu rút ngắn vẫn đúng tiếng Anh, nhưng nghĩa của VP không còn như cũ.'),
      fsx({ key: false },
        ['(30)a', 'S The project | V would go | obA:of_Direction forwards | obA:of_Manner as planned.', 'Dự án sẽ tiến triển đúng như kế hoạch.'],
        ['(30)b', 'S The project | V would go | obA:of_Direction forwards.', 'Dự án sẽ tiến triển. (không nói có đúng kế hoạch không)'],
        ['(30)c', 'S The project | V would go | obA:of_Manner as planned.', 'Dự án sẽ diễn ra như kế hoạch. (không nói có tiến lên không)'],
        ['(31)a', 'S The jumbo jet | V flew | obA:of_Direction up | obA:of_Terminus into the open air.', 'Chiếc phản lực khổng lồ bay vút lên khoảng không.'],
        ['(31)b', 'S The jumbo jet | V flew | obA:of_Direction up.', 'Chiếc phản lực khổng lồ bay lên.'],
        ['(31)c', 'S The jumbo jet | V flew | obA:of_Terminus into the open air.', 'Chiếc phản lực khổng lồ bay vào khoảng không.'],
      ),
      p('It is not always easy to tell an obligatory adjunct from an optional one, but the distinction matters for what the whole VP means.', 'Không phải lúc nào cũng dễ phân biệt trạng ngữ bắt buộc với trạng ngữ tuỳ ý, nhưng phân biệt được mới hiểu đúng nghĩa của cả VP.'),

      h3('30.8', 'Nouns and adjectives doing an adverb’s job', 'Danh từ, tính từ làm việc của trạng từ', '122–123'),
      p('Some nouns and NPs serve as adjuncts of Time, Place or Manner without any preposition. Jacobs (1995: 26) takes this to be a relic of a time when case suffixes did the work of prepositions.', 'Một số danh từ và cụm danh từ làm trạng ngữ thời gian, nơi chốn hoặc cách thức mà không cần giới từ. Jacobs (1995: 26) xem đây là di tích của thời đuôi cách làm thay việc của giới từ.'),
      tb({ head: ['Loại', 'Danh từ, cụm danh từ'], rows: [
        ['Thời gian', '*Tuesday, the next day, last night, next week, the day before yesterday, yesterday afternoon, all the time, every Friday evening, some time, then*'],
        ['Nơi chốn', '*home, here, there*'],
        ['Cách thức, mức độ, tư cách', '*this way, a bit, a lot, a pauper, a rich man, a smiling, confident woman*'],
      ] }),
      p('Adjectives such as *rich* and *poor* can also be adjuncts of Manner or Guise.', 'Tính từ như *rich*, *poor* cũng làm được trạng ngữ cách thức hoặc tư cách.'),
      st(
        { n: '(32)a', vi: 'Lúc nào đó tôi sẽ đến.', t: "(S (NP1 (PRO I)) (VP1 (VP2 (Vgrp:intrans^ 'll come)) (AdvP (NP2^ some time.))))", rows: [['(32)b', 'I|’ll come|next week.', 'Tuần sau tôi sẽ đến.'], ['(32)c', 'He|jumped|this way.', 'Anh ấy nhảy như thế này.']] },
        { n: '(33)a', vi: 'Lúc ra đi anh ta nghèo.', t: '(S (NP (PRO He)) (VP1 (VP2 (Vgrp:intrans^ set out)) (AdvP (AP (A poor.)))))', rows: [['(33)b', 'He|came back|rich.', 'Khi trở về anh ta giàu có.']] },
      ),

      ex({ id: 'q1', title: 'Tự kiểm tra: sáu loại nơi chốn', own: extra, type: 'choice', cols: 2, en: 'What kind of Place does the underlined adjunct express?', vi: 'Trạng ngữ gạch chân thuộc loại nơi chốn nào?', opts: ['Location', 'Distance', 'Direction', 'Terminus', 'Source', 'Path'], items: [
        { q: '*The ball rolled <u>under the fence</u> and into the road.* Quả bóng lăn qua dưới hàng rào rồi ra đường.', a: 5, w: 'Gầm hàng rào là chỗ quả bóng **đi qua** trên đường tới đích. Đích là *into the road*.' },
        { q: '*Smoke rose <u>from the chimney</u>.* Khói bốc lên từ ống khói.', a: 4, w: 'Khói bắt đầu **từ đâu**? Từ ống khói: đó là điểm xuất phát.' },
        { q: '*The children were playing <u>in the yard</u>.* Bọn trẻ đang chơi ngoài sân.', a: 0, w: 'Không di chuyển đi đâu, chỉ cho biết chỗ diễn ra.' },
        { q: '*The river flows <u>southwards</u>.* Con sông chảy về phía nam.', a: 2, w: 'Chỉ nói chảy về **phía** nào, không nói tới đâu thì dừng.' },
        { q: '*They drove <u>to the coast</u>.* Họ lái xe ra bờ biển.', a: 3, w: 'Đi **tới đâu** thì dừng? Tới bờ biển: đó là đích đến, có *to* đi trước.' },
        { q: '*We had to walk <u>three kilometres</u>.* Chúng tôi phải đi bộ ba cây số.', a: 1, w: 'Trả lời *How far?* Bao xa? Đây là độ dài quãng đường, không phải nơi chốn.' },
      ] }),
      ex({ id: 'q2', title: 'Tự kiểm tra: bốn kiểu “vì sao”', own: extra, type: 'choice', cols: 2, en: 'Cause / Reason, Contingency, Purpose or Result?', vi: 'Nguyên nhân / lý do, phòng khi, mục đích hay kết quả?', opts: ['Cause / Reason', 'Contingency', 'Purpose', 'Result'], items: [
        { q: '*Take an umbrella <u>in case it rains</u>.* Mang ô đi, phòng khi trời mưa.', a: 1, w: 'Trời chưa mưa, chỉ **có thể** mưa. *In case* nêu tình huống cần đề phòng.' },
        { q: '*She whispered <u>so that nobody might hear her</u>.* Cô ấy thì thầm để không ai nghe thấy.', a: 2, w: 'Cô ấy **cố ý** thì thầm để được như vậy. *So that* + *might* là dấu hiệu của mục đích.' },
        { q: '*She whispered so softly <u>that nobody heard her</u>.* Cô ấy thì thầm khẽ đến nỗi không ai nghe thấy.', a: 3, w: 'Không cố ý; chỉ là kết cục. Đặt cạnh câu trước để thấy khác biệt.' },
        { q: '*The match was cancelled <u>because of the fog</u>.* Trận đấu bị huỷ vì sương mù.', a: 0, w: 'Trả lời *Why?* Vì sao? Sương mù là chuyện **có thật**, có trước, và gây ra việc huỷ trận.' },
        { q: '*He spoke slowly <u>for fear of being misunderstood</u>.* Anh ấy nói chậm vì sợ bị hiểu lầm.', a: 1, w: 'Bị hiểu lầm là điều có thể xảy ra, chưa xảy ra.' },
        { q: '*They stopped <u>to have a rest</u>.* Họ dừng lại để nghỉ.', a: 2, w: 'Trả lời *What for?* Để làm gì? Thêm *in order* được: *stopped in order to have a rest* ✓.' },
      ] }),
      ex({ id: 'q3', title: 'Tự kiểm tra: họ hàng nhà “thế nào”', own: extra, type: 'choice', cols: 2, en: 'Manner, Means, Instrument or Accompaniment?', vi: 'Cách thức, phương tiện, công cụ hay người, vật đi cùng?', opts: ['Manner', 'Means', 'Instrument', 'Accompaniment'], items: [
        { q: '*She opened the tin <u>with a knife</u>.* Cô ấy mở hộp bằng con dao.', a: 2, w: 'Con dao là **món đồ** cầm trong tay để làm việc. Hỏi *With what?* Bằng gì?' },
        { q: '*She came <u>with her sister</u>.* Cô ấy đến cùng em gái.', a: 3, w: 'Cùng ai? Vẫn là *with*, nhưng với người thì là đi cùng.' },
        { q: '*She spoke <u>with great care</u>.* Cô ấy nói rất cẩn thận.', a: 0, w: 'Đổi được thành trạng từ *very carefully*. Phần này cho biết nói **như thế nào**.' },
        { q: '*She earns a living <u>by teaching English</u>.* Cô ấy kiếm sống bằng nghề dạy tiếng Anh.', a: 1, w: 'Trả lời *By what means?* Bằng cách gì? Dạy học là **cách** kiếm sống, không phải món đồ cầm tay.' },
        { q: '*He left <u>without a word</u>.* Anh ấy bỏ đi không nói một lời.', a: 0, w: 'Đổi được thành *silently*. Đừng để *without* đánh lừa.' },
        { q: '*The parcel was sent <u>by air mail</u>.* Bưu kiện được gửi bằng đường hàng không.', a: 1, w: 'Đường hàng không là **phương tiện** chuyển bưu kiện. Với phương tiện, tiếng Anh dùng *by* và không có mạo từ.' },
      ] }),
      fix('Trang 114: *where(ever)* → *where(ver)*. Trang 116: *Below some more adverbial adjuncts* thiếu động từ *are*. Trang 117: *head injures* → *head injuries*, *has been associate with* → *associated*. Trang 120: *Biber et all* → *et al.*; *adjuncts of Additive … Restrictive* → *of Addition … of Restriction*. Trang 121: *an adverbial obligatory adjunct* → *an obligatory adverbial adjunct*. Trang 122: câu (31)c in thành (31)c’.<br>Trang 122, câu (29)f: sách ghi *earlier than usual* là *Manner*. Theo chính cách phân loại ở 30.2.5 thì đây là *Comparison*. Trang 121, câu (27)e: *certainly* ghi là *Degree*, hiểu là mức độ **chắc chắn**.<br>Trang 118 không nêu câu hỏi cho loại *Result*, trang 120 không nêu câu hỏi cho *Addition* và *Restriction*; câu hỏi trong bảng do trang soạn.', '113–122'),
      sum(
        ['Ask the question first: when, where, how, why, if, how much. The answer names the adjunct.', 'Đặt câu hỏi trước: khi nào, ở đâu, thế nào, vì sao, nếu gì, mức nào. Câu trả lời cho ra tên trạng ngữ.'],
        ['Contingency is only possible; cause is certain. Purpose is intended; result is not.', 'Phòng khi chỉ là có thể; nguyên nhân là chắc chắn. Mục đích là cố ý; kết quả thì không.'],
        ['Obligatory adjuncts stand next to the verb; optional ones add a VP layer each.', 'Trạng ngữ bắt buộc đứng sát động từ; mỗi trạng ngữ tuỳ ý thêm một tầng VP.'],
      ),
    ],
  });
})();
