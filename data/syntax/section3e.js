/* Section 3, mục 35–36. Phân tích câu, cụm động từ mơ hồ (sách trang 147–161) */
(function () {
  const { p, lead, h, h3, tb, tip, more, fix, sum, w, ex, st, fsx, html } = LX.B;
  const page = (o) => LX.page('syntax', { unit: 'u3', ...o });
  const extra = 'câu hỏi thêm, ngoài sách';

  /* =============== 35 =============== */
  page({
    id: 'u3-9', nav: '35. Phân tích câu', short: 'Section 3, mục 35', en: 'Sentence analyses', vi: 'Phân tích câu', pg: '147–157',
    blocks: [
      lead('Two sentences can look like twins and still have different skeletons. The verb decides.', 'Hai câu trông như sinh đôi mà bộ xương vẫn khác nhau. Động từ quyết định điều đó.'),
      h('35', 'Sentence analyses', 'Phân tích câu', '147–157'),

      h3('35.1', 'Four jobs of a prepositional phrase', 'Bốn việc của cụm giới từ', '147–148'),
      st(
        { n: '(1)a', en: 'monotransitive-prepositional verb + prepositional object', vi: 'Max liếc nhìn người nhào lộn đang rơi. PP là **tân ngữ giới từ**.', t: '(S (NP (PropN Max)) (VP (Vgrp:monotrans-prep^ glanced) (PP:prepO^ at the falling acrobat.)))' },
        { n: '(1)b', en: 'intensive verb + subjective complement', vi: 'Oscar chắc đang ở trong buồng máy. PP là **bổ ngữ của chủ ngữ**.', t: '(S (NP (PropN Oscar)) (VP (Vgrp:intens^ should be) (PP:sP/sC^ in the engine room.)))' },
        { n: '(2)a', en: 'intransitive verb + optional adverbial adjunct', vi: 'Phil tắm nắng bên một dòng suối. PP là **trạng ngữ tuỳ ý**.', t: '(S (NP (PropN Phil)) (VP1 (VP2 (Vgrp:intrans^ sunbathed)) (AdvP:opA_of_Location (PP^ beside a stream.))))' },
        { n: '(2)b', en: 'intransitive verb + obligatory adverbial adjunct', vi: 'Nhà hát Quốc gia nằm gần con sông. PP là **trạng ngữ bắt buộc**.', t: '(S (NP^ The National Theatre) (VP1 (Vgrp:intrans^ stands) (AdvP:obA_of_Location (PP^ near the river.))))' },
      ),
      tb({ cap: 'Hỏi gì để biết PP làm việc nào', head: ['PP là', 'Câu hỏi', 'Thử'], rows: [
        ['prepO', 'Động từ có đòi đúng giới từ ấy không?', '*glance **at***: *What did Max glance at?* Max liếc nhìn cái gì?'],
        ['sP/sC', 'Có động từ nối (*be, seem …*) không?', '{*}*Oscar should be.* Bỏ PP thì câu gãy.'],
        ['opA', 'Bỏ PP đi, câu còn sống không?', '*Phil sunbathed.* ✓ Phil tắm nắng.'],
        ['obA', 'Nội động từ mà bỏ PP thì câu cụt?', '{*}*The National Theatre stands.* Nhà hát nằm … ở đâu?'],
      ] }),

      h3('35.2', 'Is the prepositional phrase an indirect object?', 'Cụm giới từ có phải là tân ngữ gián tiếp không?', '148–151'),
      p('A PP belongs to the complementation of a **ditransitive** verb only if it matches a noun phrase working as an **indirect object**. So swap the two: *write letters to the White House* → *write the White House letters*.', 'PP chỉ được tính là bổ túc của ngoại động từ **kép** khi nó ứng với một NP làm **tân ngữ gián tiếp**. Vậy hãy đảo hai phần: *write letters to the White House* → *write the White House letters*.'),
      p('Only noun phrases for living things, or for things we can treat as living, can be indirect objects.', 'Chỉ cụm danh từ chỉ vật sống, hoặc vật có thể coi như sống, mới làm được tân ngữ gián tiếp.'),
      tip('**Người nhận hay địa chỉ?** Ở *to the White House* có người mở thư: **người nhận** (iO). Ở *to Africa* chỉ có một **địa chỉ**: châu Phi không mở thư được.', 'Có ai đưa tay ra nhận không?'),
      ex({ id: 'io', title: 'PP có thuộc bổ túc của ngoại động từ kép không?', short: 'Bài tập mục 35.2', pg: '148–151', key: 'trang 148–151', type: 'choice', qen: true, opts: ['iO: ngoại động từ kép', 'không phải iO'], en: 'Decide whether the prepositional phrase is part of the complementation of a ditransitive verb.', vi: 'Xét xem cụm giới từ có phải là một phần bổ túc của ngoại động từ kép hay không.', items: [
        { q: '*Holden is writing letters <u>to Africa</u>.*', a: 1, w: 'Holden đang viết thư gửi sang châu Phi. {*}*Holden is writing Africa letters* không phải là cách nói lại hợp lý. *Write* ở đây là ngoại động từ **đơn**; tân ngữ trực tiếp là cả cụm *letters to Africa*.', st: { t: "(S (NP1 (PropN Holden)) (VP (Vgrp:monotrans^ is writing) (NP2:dO (NP3 (DET φ) (N'1 (headN letters))) (AP (PP^ to Africa.)))))" } },
        { q: '*Holden is writing letters <u>to the White House</u>.*', a: 0, w: 'Holden đang viết thư cho Nhà Trắng. Nói lại được: *Holden is writing the White House letters* ✓. *Write* ở đây là ngoại động từ **kép**.', st: { t: '(S (NP1 (PropN Holden)) (VP (Vgrp:ditrans^ is writing) (NP2:dO^ letters) (PP:iO^ to the White House.)))' } },
        { q: '*Max took the hyena <u>to the station</u>.*', a: 1, w: 'Max đưa con linh cẩu ra nhà ga. {*}*Max took the station the hyena.* PP là **trạng ngữ bắt buộc chỉ điểm đến** của ngoại động từ đơn *take*.', st: { t: '(S (NP1 (PropN Max)) (VP (Vgrp:monotrans^ took) (NP2:dO^ the hyena) (PP:obA_of_Terminus^ to the station.)))' } },
        { q: '*Max lent his hyena <u>to the Dramatic Society</u>.*', a: 0, w: 'Max cho hội kịch mượn con linh cẩu của mình. Nói lại được: *Max lent the Dramatic Society his hyena* ✓. *Lend* là ngoại động từ kép.', st: { t: '(S (NP1 (PropN Max)) (VP (Vgrp:ditrans^ lent) (NP2:dO^ his hyena) (PP:iO^ to the Dramatic Society.)))' } },
        { q: '*William baked a cake <u>for Mary</u>.*', a: 0, w: 'William nướng một cái bánh cho Mary. Mary là một người: *William baked Mary a cake* ✓.', st: { t: '(S (NP (PropN William)) (VP (Vgrp:ditrans^ baked) (NP:dO^ a cake) (PP:iO^ for Mary.)))' } },
        { q: '*William baked a cake <u>for Christmas</u>.*', a: 1, w: 'William nướng một cái bánh để đón Giáng sinh. Giáng sinh là ngày lễ, không phải người. PP là **trạng ngữ tuỳ ý chỉ mục đích** của ngoại động từ đơn *bake*.<br>Nhưng nếu **nhân hoá** *Christmas* thành một người, *William baked Christmas a cake* lại đúng ngữ pháp, và *for Christmas* thành iO, y như *for Mary*.', fs: [['nghĩa thường', 'S William | V:monotrans baked | dO a cake | opA:of_Purpose for Christmas'], ['nhân hoá', 'S William | V:ditrans baked | dO a cake | iO for Christmas']] },
        { q: '*She is saving a place <u>for Sophie</u>.*', a: 0, w: 'Cô ấy đang giữ một chỗ cho Sophie. Sophie là một người: *She is saving Sophie a place* ✓.', fs: [['', 'S She | V:ditrans is saving | dO a place | iO for Sophie']] },
        { q: '*She is saving the money <u>for a new car</u>.*', a: 1, w: 'Cô ấy đang để dành tiền mua xe mới. Chiếc xe là vật không sống, không “nhận” tiền được: {*}*She is saving a new car the money*. PP là **trạng ngữ tuỳ ý chỉ mục đích** của ngoại động từ đơn *save*.', fs: [['', 'S She | V:monotrans is saving | dO the money | opA:of_Purpose for a new car']] },
      ] }),

      h3('35.3', 'Explain the difference between two sentences', 'Giải thích chỗ khác nhau giữa hai câu', '151–154'),
      p('The sentences in each pair differ in the internal structure of their verb phrases.', 'Hai câu trong mỗi cặp khác nhau ở cấu trúc bên trong của cụm động từ.'),
      tip('Sau động từ có hai NP? Thử đặt **dấu bằng** giữa chúng. *her = an angel* ✓: ngoại động từ **phức**, NP thứ hai là oC. *her = a taxi* ✗: vậy là **trao quà**, ngoại động từ **kép**, NP thứ nhất là người nhận.', 'Dấu bằng hay món quà?'),
      ex({ id: 'pairs', title: 'Tám cặp câu', short: 'Bài tập mục 35.3', pg: '151–154', key: 'trang 151–154', type: 'open', qen: true, en: 'Explain the difference between the two sentences.', vi: 'Giải thích sự khác nhau giữa hai câu trong mỗi cặp.', items: [
        { q: '*The meeting lasted three hours.*<br>*The meeting lasted for three hours.*', a: 'a: ngoại động từ đơn + bổ ngữ của vị từ. b: nội động từ + trạng ngữ bắt buộc chỉ khoảng thời gian.', w: 'Cả hai đều là “Cuộc họp kéo dài ba tiếng”. Động từ **đo lường** (*last, extend …*) nối với NP hoặc PP chỉ ‘extent’: giá bao nhiêu, dài bao nhiêu, bao lâu.', fs: [['(1)a', 'S The meeting | V:monotrans lasted | predC three hours'], ['(1)b', 'S The meeting | V:intrans lasted | obA:of_Extent_in_Time for three hours']] },
        { q: '*The seafront extends four miles.*<br>*The seafront extends for four miles.*', a: 'Giống cặp 1, nhưng là khoảng **không gian**.', w: 'Dải bờ biển trải dài bốn dặm. Không có *for*: *four miles* là một NP mà động từ đòi, nên *extends* là ngoại động từ đơn đi với **predC**. Có *for*: phần sau là PP, nên *extends* là nội động từ và PP là trạng ngữ **bắt buộc**.', fs: [['(2)a', 'S The seafront | V:monotrans extends | predC four miles'], ['(2)b', 'S The seafront | V:intrans extends | obA:of_Extent_in_Space for four miles']] },
        { q: '*He called her an angel.*<br>*He called her a taxi.*', a: 'a: *call* là ngoại động từ **phức**. b: *call* là ngoại động từ **kép**.', w: 'a: Anh ấy gọi cô ấy là thiên thần (*her = an angel*). b: Anh ấy gọi cho cô ấy một chiếc taxi (*a taxi for her*).', fs: [['(3)a', 'S He | V:complex called | dO her | oC an angel'], ['(3)b', 'S He | V:ditrans called | iO her | dO a taxi']] },
        { q: '*I’ll make you First Secretary.*<br>*I’ll make you an omelette.*', a: 'a: *make* là ngoại động từ **phức**. b: *make* là ngoại động từ **kép**.', w: 'a: Tôi sẽ đưa anh lên làm Bí thư thứ nhất. b: Tôi sẽ làm cho bạn một món trứng chiên. Hiểu nhầm b theo kiểu a thì người nghe hoá thành món trứng!', fs: [['(4)a', 'S I | V:complex ’ll make | dO you | oC First Secretary'], ['(4)b', 'S I | V:ditrans ’ll make | iO you | dO an omelette']] },
        { q: '*The two friends fell out.*<br>*The two friends walked out.*', a: 'a: *fell out* là **intransVAC** nghĩa là ‘quarreled’. b: *walked* là nội động từ, *out* là trạng ngữ chỉ hướng.', w: 'a: Hai người bạn cãi nhau. Động từ *fell* và tiểu từ *out* gộp thành một khối (Stageberg 1965: 220). b: Hai người bạn đi ra ngoài.', st: [{ n: '(5)a', t: "(S (NP (DET (ART The)) (N'1 (QA (NUM two)) (N'2 (headN friends)))) (VP (Vgrp:intransVAC^ fell out.)))" }, { n: '(5)b', t: "(S (NP (DET (ART The)) (N'1 (QA (NUM two)) (N'2 (headN friends)))) (VP1 (VP2 (Vgrp:intrans^ walked)) (AdvP:opA_of_Direction (Adv out.))))" }] },
        { q: '*The samovar broke.*<br>*Anna broke the samovar.*', a: 'a: *broke* là **nội** động từ. b: *broke* là **ngoại** động từ đơn.', w: 'a: Cái ấm samovar bị vỡ (*separated into two or more parts as a result of force or strain*). b: Anna làm vỡ cái ấm samovar (*caused the samovar to break*). *The samovar* là chủ ngữ ở a, tân ngữ ở b, mà vẫn là thứ bị vỡ.', st: [{ n: '(6)a', t: "(S (NP (DET (ART The)) (N' (headN samovar))) (VP (Vgrp:intrans^ broke.)))" }, { n: '(6)b', t: '(S (NP1 (PropN Anna)) (VP (Vgrp:monotrans^ broke) (NP2:dO^ the samovar.)))' }] },
        { q: '*Ed will make Liz a good wife.*<br>*Ed will make Liz lots of money.*', a: 'a: *will make* là ngoại động từ **phức**, *a good wife* là oC của *Liz*. b: *will make* là ngoại động từ **kép**, *Liz* là iO, *lots of money* là dO.', w: 'a: Ed sẽ khiến Liz thành một người vợ tốt (*will cause Liz to be / become*). b: Ed sẽ kiếm cho Liz thật nhiều tiền (*will provide Liz with*).', st: [{ n: '(7)a', t: '(S (NP1 (PropN Ed)) (VP (Vgrp:complex^ will make) (NP2:dO^ Liz) (NP3:oC^ a good wife.)))' }, { n: '(7)b', t: '(S (NP1 (PropN Ed)) (VP (Vgrp:ditrans^ will make) (NP2:iO^ Liz) (NP3:dO^ lots of money.)))' }] },
        { q: '*The burglar left the house in a mess.*<br>*The burglar left the house in a few minutes.*', a: 'a: *left* là ngoại động từ **phức**, *in a mess* là oC. b: *left* là ngoại động từ **đơn**, *in a few minutes* là trạng ngữ thời gian.', w: 'a: Tên trộm bỏ lại ngôi nhà trong cảnh bừa bộn (*caused or allowed the house to remain in a certain condition*). b: Vài phút sau tên trộm rời ngôi nhà (*went away from the house*).<br>Thử bằng *be*: *The house was in a mess* ✓, {*}*The house was in a few minutes*. dO và oC của nó luôn nối với nhau được bằng *be*.', st: [{ n: '(8)a', t: '(S (NP1^ The burglar) (VP (Vgrp:complex^ left) (NP2:dO^ the house) (PP:oP/oC^ in a mess.)))' }, { n: '(8)b', t: '(S (NP1^ The burglar) (VP1 (VP2 (Vgrp:monotrans^ left) (NP2:dO^ the house)) (AdvP:opA_of_Time (PP^ in a few minutes.))))' }] },
      ] }),
      ex({ id: 'q1', title: 'Tự kiểm tra: dấu bằng hay món quà?', own: extra, type: 'choice', cols: 2, qen: true, opts: ['= (dO + oC)', 'quà (iO + dO)'], en: 'Complex transitive or ditransitive?', vi: 'Ngoại động từ phức hay kép?', items: [
        { q: '*They elected him president.*', a: 0, w: 'Họ bầu ông ấy làm chủ tịch. *He is president* ✓' },
        { q: '*They sent him a letter.*', a: 1, w: 'Họ gửi cho anh ấy một lá thư. *a letter to him* ✓' },
        { q: '*She considers the plan a waste of time.*', a: 0, w: 'Cô ấy cho rằng kế hoạch đó phí thời gian. *The plan is a waste of time* ✓' },
        { q: '*The noise gave me a headache.*', a: 1, w: 'Tiếng ồn làm tôi đau đầu. Tôi “nhận” cơn đau đầu.' },
        { q: '*We named the cat Mimi.*', a: 0, w: 'Chúng tôi đặt tên con mèo là Mimi. *The cat is Mimi* ✓' },
        { q: '*Dad bought us ice cream.*', a: 1, w: 'Ba mua kem cho chúng tôi. Có người nhận và món quà: *bought ice cream for us* ✓. Còn *We are ice cream* thì vô lý.' },
      ] }),

      h3('35.4', 'Re-analyse thirteen sentence pairs', 'Phân tích lại mười ba cặp câu', '154–157'),
      p('Cover the strips, name each part yourself, then check.', 'Che các dải màu, tự gọi tên từng phần, rồi mở ra so.'),
      ex({ id: 're', title: 'Mười ba cặp câu', short: 'Bài tập mục 35.4', pg: '154–157', key: 'trang 154–157', type: 'open', qen: true, en: 'Re-analyse the following sentence pairs. They differ from each other in the internal structure of their verb phrases.', vi: 'Phân tích lại các cặp câu sau. Chúng khác nhau ở cấu trúc bên trong của cụm động từ.', items: [
        { q: '*He tasted the strange meat with great care.*<br>*The meat tasted salty and spicy.*', a: 'a: *tasted* ‘nếm’, ngoại động từ đơn. b: *tasted* ‘có vị’, động từ nối.', w: 'Câu a đổi sang bị động được: *The strange meat was tasted with great care* ✓. Câu b không có bị động, nhưng thay *tasted* bằng *was* thì vẫn xuôi: *The meat was salty and spicy* ✓. Sau động từ nối là cụm tính từ tả chủ ngữ.', fs: [['(1)a', 'S He | V:monotrans tasted | dO the strange meat | opA:of_Manner with great care', 'Anh ấy nếm miếng thịt lạ thật cẩn thận.'], ['(1)b', 'S The meat | V:intens tasted | sC salty and spicy', 'Miếng thịt có vị mặn và cay.']] },
        { q: '*His favorite pastime is swimming.*<br>*He likes swimming in his leisure time.*', a: 'a: *swimming* là bổ ngữ của chủ ngữ. b: *swimming* là tân ngữ trực tiếp.', w: 'Cả hai *swimming* đều là danh động từ; khác nhau là vai trong câu. Câu a đảo hai vế được, vì hai vế chỉ cùng một thứ: *Swimming is his favorite pastime* ✓. Câu b không đảo được: *Swimming likes him* ✗. Hỏi *What does he like?* Anh ấy thích gì? → *swimming*.', fs: [['(2)a', 'S His favorite pastime | V:intens is | sC swimming', 'Thú tiêu khiển ưa thích của anh ấy là bơi.'], ['(2)b', 'S He | V:monotrans likes | dO swimming | opA:of_Time in his leisure time', 'Anh ấy thích bơi lúc rảnh.']] },
        { q: '*We were reluctant to leave.*<br>*We were reluctant, to tell the truth.*', a: 'a: *to leave* nằm trong cụm tính từ. b: *to tell the truth* là **disjunct**, bổ nghĩa cho cả câu.', w: 'Dấu phẩy là chìa khoá. **Disjunct** nêu thái độ của người nói đối với điều mình nói (Jackson 1980: 26): *Frankly, I can’t see George doing the job either.* Nói thẳng ra, tôi cũng không nghĩ George làm được việc đó. Xem thêm [mục 30](#syntax-u3-4).', fs: [['(3)a', 'S We | V:intens were | sC reluctant to leave', 'Chúng tôi không muốn đi.'], ['(3)b', 'S We | V:intens were | sC reluctant, | D to tell the truth', 'Thú thật là chúng tôi đã miễn cưỡng.']] },
        { q: '*My brother stayed an outstanding student.*<br>*The government stayed the execution.*', a: 'a: *stayed* = *remained*, động từ nối. b: *stayed* = *delayed*, ngoại động từ đơn.', w: 'Câu a: hai cụm danh từ chỉ cùng một người, và thay được bằng *was*: *My brother was an outstanding student* ✓. Câu b: chính phủ không phải là vụ hành quyết; đây là việc tác động lên một đối tượng, nên có bị động: *The execution was stayed* ✓.', fs: [['(4)a', 'S My brother | V:intens stayed | sC an outstanding student', 'Anh tôi vẫn là một sinh viên xuất sắc.'], ['(4)b', 'S The government | V:monotrans stayed | dO the execution', 'Chính phủ hoãn vụ hành quyết.']] },
        { q: '*She turned red at the thought.*<br>*She turned right at the corner.*', a: 'a: *turned* = *became, got*, động từ nối. b: *turned* = *went round something*, nội động từ.', w: 'Riêng câu b có hai cách hiểu, tuỳ *right* nghĩa là “bên phải” hay “ngay”.', fs: [['(5)a', 'S She | V:intens turned | sC red | opA:of_Cause at the thought', 'Nghĩ tới đó, cô ấy đỏ mặt.'], ['(5)b', 'S She | V:intrans turned | obA:of_Direction right | opA:of_Location at the corner', '*right* ≠ *left*: Cô ấy rẽ **phải** ở góc đường.'], ['(5)b’', 'S She | V:intrans turned | x:Adv right | opA:of_Location at the corner', '*right* = *exactly*: Cô ấy rẽ **ngay** tại góc đường.']] },
        { q: '*He returned a slightly different umbrella.*<br>*He returned home several hours later.*', a: 'a: *returned* = *give, bring, send (sb, sth) back*, ngoại động từ đơn. b: *returned* = *came or went back to a place*, nội động từ.', w: 'Câu a có vật được trả, đổi sang bị động được: *A slightly different umbrella was returned* ✓. Câu b thì *home* là trạng từ, trả lời cho *Where?* Về đâu?, không phải thứ được đem trả.', fs: [['(6)a', 'S He | V:monotrans returned | dO a slightly different umbrella', 'Anh ấy trả lại một cây dù hơi khác.'], ['(6)b', 'S He | V:intrans returned | opA:of_Terminus home | opA:of_Time several hours later', 'Vài tiếng sau anh ấy về nhà.']] },
        { q: '*Mark got a scheme to win Kathy’s heart.*<br>*Mark got a job to earn money for his holiday.*', a: 'a: *to win …* nằm **trong** NP tân ngữ. b: *to earn …* là trạng ngữ chỉ mục đích, đứng **ngoài** NP.', w: 'Thử thêm *in order*: *got a job **in order** to earn money* ✓. Câu a không thêm được mà giữ nguyên nghĩa: đó là “kế hoạch chinh phục”, một thứ duy nhất.', fs: [['(7)a', 'S Mark | V:monotrans got | dO a scheme to win Kathy’s heart', 'Mark nghĩ ra một kế để chinh phục trái tim Kathy.'], ['(7)b', 'S Mark | V:monotrans got | dO a job | opA:of_Purpose to earn money for his holiday', 'Mark kiếm việc làm để có tiền đi nghỉ.']] },
        { q: '*I ran across my old friend.*<br>*I ran across a field.*', a: 'a: *ran across* là **monotransVAC**, động từ cụm không tách được. b: *across a field* là trạng ngữ chỉ đường đi.', w: 'Câu a: *ran across* = *met by chance* ‘tình cờ gặp’, hai từ làm thành một nghĩa mới; bỏ *across* là mất nghĩa đó. Câu b: *ran* vẫn là ‘chạy’, bỏ cả cụm giới từ thì câu vẫn đúng: *I ran* ✓. Hỏi *Where did you run?* Chạy qua đâu? → *across a field*.', fs: [['(8)a', 'S I | V:monotransVAC ran across | dO my old friend', 'Tôi tình cờ gặp lại người bạn cũ.'], ['(8)b', 'S I | V:intrans ran | opA:of_Path across a field', 'Tôi chạy băng qua một cánh đồng.']] },
        { q: '*Leave the door open.*<br>*Leave the cooking to me.*', a: 'a: *leave* là ngoại động từ phức. b: *leave* là ngoại động từ kép.', w: 'Chèn *be* để thử. Câu a: *the door is open* ✓, vậy *open* tả cánh cửa và là bổ ngữ của tân ngữ. Câu b: *the cooking is to me* ✗; ở đây có việc được giao (*the cooking*) và người nhận việc (*me*), tức hai tân ngữ. Chủ ngữ *you* được hiểu ngầm vì cả hai là câu mệnh lệnh.', fs: [['(9)a', 'V:complex Leave | dO the door | oC open', 'Cứ để cửa mở. *The door is open* ✓'], ['(9)b', 'V:ditrans Leave | dO the cooking | iO to me', 'Việc nấu nướng cứ để cho tôi.']] },
        { q: '*Several women moved to help her.*<br>*Several women offered to help her.*', a: 'a: *to help her* là trạng ngữ chỉ mục đích. b: *to help her* là tân ngữ trực tiếp.', w: 'Hỏi thử: *Offered what?* Ngỏ ý làm gì? → *to help her*. Còn *moved* thì hỏi *What for?* Để làm gì?', fs: [['(10)a', 'S Several women | V:intrans moved | opA:of_Purpose to help her', 'Vài phụ nữ bước tới để giúp cô ấy.'], ['(10)b', 'S Several women | V:monotrans offered | dO to help her', 'Vài phụ nữ ngỏ ý giúp cô ấy.']] },
        { q: '*We asked some questions.*<br>*We asked three times.*', a: 'a: *some questions* là tân ngữ trực tiếp. b: *three times* là trạng ngữ chỉ tần suất.', w: 'Cả hai đều trông như cụm danh từ, nên phải thử. Câu a: *Some questions were asked* ✓. Câu b: *Three times were asked* ✗. *Three times* trả lời cho *How often?* Mấy lần?, còn điều được hỏi thì câu không nói ra.', fs: [['(11)a', 'S We | V:monotrans asked | dO some questions', 'Chúng tôi hỏi vài câu.'], ['(11)b', 'S We | V:intrans asked | opA:of_Frequency three times', 'Chúng tôi hỏi ba lần.']] },
        { q: '*I loved her the instant I saw her.*<br>*I gave her the ticket she asked for.*', a: 'a: *her* là tân ngữ trực tiếp, *the instant …* là trạng ngữ thời gian. b: *her* là tân ngữ gián tiếp, *the ticket …* là tân ngữ trực tiếp.', w: 'Câu a: *the instant I saw her* = *as soon as I saw her*, trả lời cho *When?* Khi nào? Câu b: người nhận đưa ra sau được bằng *to*: *I gave the ticket to her* ✓. Làm vậy với câu a thì vô nghĩa, vì *the instant* không phải thứ đem cho.', fs: [['(12)a', 'S I | V:monotrans loved | dO her | opA:of_Time the instant I saw her', 'Tôi yêu cô ấy ngay giây phút vừa nhìn thấy.'], ['(12)b', 'S I | V:ditrans gave | iO her | dO the ticket she asked for', 'Tôi đưa cô ấy tấm vé cô ấy xin.']] },
        { q: '*I never hold that man my friend.*<br>*My brain can’t hold so much information.*', a: 'a: *hold* = *regard, consider*, ngoại động từ phức. b: *hold* = *contain*, ngoại động từ đơn.', w: 'Câu a: sau động từ có hai cụm danh từ chỉ cùng một người, chèn *to be* được: *hold that man to be my friend* ✓. Vậy *my friend* là bổ ngữ của tân ngữ. Câu b chỉ có một cụm danh từ, là thứ được chứa.', fs: [['(13)a', 'S I | opA:of_Frequency never | V:complex hold | dO that man | oC my friend', 'Tôi không bao giờ coi người đàn ông đó là bạn.'], ['(13)b', 'S My brain | V:monotrans can’t hold | dO so much information', 'Đầu tôi không chứa nổi ngần ấy thông tin.']] },
      ] }),
      tb({ cap: 'Một động từ, nhiều nghề: gom từ mục 35', head: ['Động từ', 'Nghề 1', 'Nghề 2'], rows: [
        ['*taste*', 'nếm (monotrans)', 'có vị (intens)'], ['*stay*', '*remain* (intens)', '*delay* (monotrans)'], ['*turn*', '*become* (intens)', '*go round* (intrans)'],
        ['*return*', '*give back* (monotrans)', '*come back* (intrans)'], ['*leave*', 'để cho ở tình trạng (complex); giao việc (ditrans)', 'rời khỏi (monotrans)'], ['*hold*', '*consider* (complex)', '*contain* (monotrans)'],
        ['*call, make*', 'gọi là, khiến thành (complex)', 'gọi giùm, làm cho (ditrans)'], ['*break*', 'vỡ (intrans)', 'làm vỡ (monotrans)'],
      ] }),
      ex({ id: 'q2', title: 'Tự kiểm tra: động từ này làm nghề gì?', own: extra, type: 'choice', cols: 2, qen: true, opts: ['intrans', 'intens', 'monotrans', 'ditrans', 'complex'], en: 'Subcategorise the verb.', vi: 'Xếp loại động từ trong câu.', items: [
        { q: '*The milk turned sour.*', a: 1, w: 'Sữa bị chua. Sau động từ là tính từ tả chủ ngữ: *milk = sour*.' },
        { q: '*He turned the key.*', a: 2, w: 'Anh ấy vặn chìa khoá. Có vật bị tác động, nên đổi sang bị động được: *The key was turned* ✓.' },
        { q: '*The baby grew quickly.*', a: 0, w: 'Em bé lớn nhanh. *Quickly* là trạng ngữ, bỏ đi câu vẫn đủ: *The baby grew* ✓.' },
        { q: '*The sky grew dark.*', a: 1, w: 'Trời tối dần. *Grew* ở đây gần với *became*, và *dark* tả chủ ngữ: *sky = dark*.' },
        { q: '*They kept the window open.*', a: 4, w: 'Họ để cửa sổ mở. *The window was open* ✓, vậy *open* là bổ ngữ của tân ngữ.' },
        { q: '*They kept me a seat.*', a: 3, w: 'Họ giữ cho tôi một chỗ. Có người nhận (*me*) và thứ được nhận (*a seat*): *kept a seat for me* ✓' },
        { q: '*The film lasted two hours.*', a: 2, w: 'Bộ phim dài hai tiếng. Theo cách gọi của sách: ngoại động từ đơn + predC.' },
        { q: '*She found her son a job.*', a: 3, w: 'Bà ấy tìm việc cho con trai. *a job for her son* ✓' },
      ] }),
      fix('Trang 149–150: câu (3) ở đề là *Max **took***, lời giải lại viết *Max **bring***; câu (4) đề là *Max **lent***, lời giải viết “iO of *bring*”. Ở đây dùng *took* và *lent*. Trang 149: *complemented the dO* → *complemented **by** the dO*. Trang 150: *the iO the ditransitive verb* → *the iO **of** the ditransitive verb*.<br>Trang 151: *each another* → *each other*. Trang 152: *I’ll **mae**, I’ll **ma*** → *make*. Trang 153, cây (5)b: *AR* → *ART*. Trang 155, (4)b: *NP/Do* → *NP/dO*. Trang 157, (12)b: *the ticket she asked* → *asked **for***.', '149–156'),
      sum(
        ['A PP can be a prepositional object, a subject complement, an adjunct or an indirect object.', 'PP có thể là tân ngữ giới từ, bổ ngữ của chủ ngữ, trạng ngữ hoặc tân ngữ gián tiếp.'],
        ['PP = indirect object only if “verb + receiver + thing” also works.', 'PP là tân ngữ gián tiếp chỉ khi nói được “động từ + người nhận + vật”.'],
        ['Object and object complement can be joined by *be*. Two objects cannot.', 'Tân ngữ và bổ ngữ của tân ngữ nối được bằng *be*. Hai tân ngữ thì không.'],
      ),
    ],
  });

  /* =============== 36 =============== */
  const amb = (n, en, vi, pg, a, b, note) => [
    h3('36.' + n, `*${en}*`, vi, pg),
    fsx({ key: false }, ['(' + n + ')a', ...a], ['(' + n + ')b', ...b]),
    ...(note ? [html(`<p class="vi">${LX.md(note)}</p>`)] : []),
  ];
  page({
    id: 'u3-10', nav: '36. Cụm động từ mơ hồ', short: 'Section 3, mục 36', en: 'Structural ambiguity in verb phrases', vi: 'Cụm động từ mơ hồ về cấu trúc', pg: '157–161',
    blocks: [
      lead('Did the witch switch on the stove, or roll over on it? The tree knows.', 'Mụ phù thuỷ bật bếp, hay trở mình trên bếp? Hỏi cái cây thì biết.'),
      h('36', 'Structural ambiguity in English verb phrases', 'Tính mơ hồ cấu trúc của cụm động từ', '157–161'),
      p('Ten verb phrases, two readings each. Every time, one word or phrase could be doing two different jobs.', 'Mười cụm động từ, mỗi cụm hai cách hiểu. Lần nào cũng vậy, có một từ hoặc một cụm có thể làm hai việc khác nhau.'),
      tb({ cap: 'Bốn nguồn mơ hồ', head: ['Chỗ mơ hồ', 'Câu hỏi cần đặt', 'Gặp ở câu'], rows: [
        ['Phần cuối bám vào đâu', 'Bổ nghĩa cho danh từ sát bên, hay cho cả cụm động từ?', '2, 3, 7, 10'],
        ['Động từ thuộc loại nào', '*consider, find*: loại một tân ngữ, hai tân ngữ, hay tân ngữ + bổ ngữ?', '1, 9'],
        ['Chữ nhỏ nắm tay ai', '*on, in*: tiểu từ của động từ, hay giới từ của danh từ?', '5, 6, 8'],
        ['*V-ing* là gì', 'Một phần của nhóm động từ, hay tính ngữ của danh từ?', '4'],
      ] }),
      w('two', { title: 'Mười câu, hai mươi cây', sub: 'Đề của sách bảo giải thích bằng sơ đồ cây; lời giải in dưới dạng dải chức năng. Các cây ở đây được vẽ thêm cho đủ.', items: [
        { s: '1 hard', w: 'He considered the applicant hard.', r: [
          { en: 'He thought about the applicant with care.', vi: 'Ông ấy cân nhắc kỹ người dự tuyển.', t: '(S (NP1 (PRO He)) (VP1 (VP2 (Vgrp:monotrans^ considered) (NP2:dO^ the applicant)) (AdvP:opA_of_Manner (Adv hard))))' },
          { en: 'He regarded the applicant as difficult to accept.', vi: 'Ông ấy thấy người dự tuyển khó được nhận.', t: '(S (NP1 (PRO He)) (VP (Vgrp:complex^ considered) (NP2:dO^ the applicant) (AP:oP/oC (A hard))))' } ] },
        { s: '2 binoculars', w: 'He watched the hunters with binoculars.', r: [
          { en: 'The hunters had binoculars.', vi: 'Các thợ săn có ống nhòm.', t: '(S (NP1 (PRO He)) (VP (Vgrp:monotrans^ watched) (NP2:dO (NP3^ the hunters) (AP (PP^ with binoculars)))))' },
          { en: 'He used binoculars.', vi: 'Anh ấy dùng ống nhòm.', t: '(S (NP1 (PRO He)) (VP1 (VP2 (Vgrp:monotrans^ watched) (NP2:dO^ the hunters)) (AdvP:opA_of_Means (PP^ with binoculars))))' } ] },
        { s: '3 lights on', w: 'The car coasted into the garage with lights on.', r: [
          { en: 'The garage had its lights on.', vi: 'Nhà xe đang sáng đèn.', t: '(S (NP1^ The car) (VP1 (VP2 (Vgrp:intrans^ coasted)) (AdvP:opA_of_Terminus (PP1 (P into) (NP2 (NP3^ the garage) (AP (PP2^ with lights on)))))))' },
          { en: 'The car had its lights on.', vi: 'Chiếc xe đang bật đèn.', t: '(S (NP1^ The car) (VP1 (VP2 (VP3 (Vgrp:intrans^ coasted)) (AdvP1:opA_of_Terminus (PP1^ into the garage))) (AdvP2:opA_of_Manner (PP2^ with lights on))))' } ] },
        { s: '4 sidewalks', w: 'They are moving sidewalks.', r: [
          { en: 'They are relocating some sidewalks.', vi: 'Họ đang dời vỉa hè.', t: '(S (NP1 (PRO They)) (VP (Vgrp:monotrans^ are moving) (NP2:dO (ComN sidewalks))))' },
          { en: 'They are sidewalks that move.', vi: 'Đó là những băng chuyền cho người đi bộ.', t: "(S (NP1 (PRO They)) (VP (Vgrp:intens are) (NP2:sP/sC (DET φ) (N'1 (AP (V-Part moving)) (N'2 (headComN sidewalks))))))" } ] },
        { s: '5 stove', w: 'The witch turned on the stove.', r: [
          { en: 'She rolled over on top of the stove.', vi: 'Mụ phù thuỷ trở mình trên bếp lò.', t: '(S (NP1^ The witch) (VP1 (VP2 (Vgrp:intrans^ turned)) (AdvP:opA_of_Location (PP (P on) (NP2^ the stove)))))' },
          { en: 'She switched the stove on.', vi: 'Mụ phù thuỷ bật bếp.', t: '(S (NP1^ The witch) (VP (Vgrp:monotransVAC (V turned) (Prt on)) (NP2:dO^ the stove)))' } ] },
        { s: '6 train', w: 'She decided on the train.', r: [
          { en: 'She chose the train.', vi: 'Cô ấy chọn đi tàu hoả.', t: '(S (NP1 (PRO She)) (VP (Vgrp:monotrans-prep^ decided) (PP:prepO^ on the train)))' },
          { en: 'She made up her mind while travelling.', vi: 'Cô ấy quyết định lúc đang trên tàu.', t: '(S (NP1 (PRO She)) (VP1 (VP2 (Vgrp:intrans^ decided)) (AdvP:opA_of_Location (PP^ on the train))))' } ] },
        { s: '7 well', w: 'He runs the office and deals with critical clients well.', r: [
          { en: 'He deals well with critical clients.', vi: 'Chỉ khen việc tiếp khách.', t: '(S (NP (PRO He)) (Co-VP (VP1^ runs the office) (~Conj and) (VP2 (VP3^ deals with critical clients) (AdvP:opA_of_Manner (Adv well)))))' },
          { en: 'He does both things well.', vi: 'Khen cả hai việc.', t: '(S (NP (PRO He)) (VP1 (Co-VP (VP2^ runs the office) (~Conj and) (VP3^ deals with critical clients)) (AdvP:opA_of_Manner (Adv well))))' } ] },
        { s: '8 moonlight', w: 'The teacher stood drinking in the moonlight.', r: [
          { en: 'The teacher enjoyed the sight of the moonlight.', vi: 'Thầy giáo đứng say sưa ngắm ánh trăng.', t: '(S (NP1^ The teacher) (VP (Vgrp:intrans stood) (AdvP:obA_of_Manner (PartP (Vgrp:monotransVAC (V drinking) (Prt in)) (NP2:dO^ the moonlight)))))' },
          { en: 'The teacher had a drink out in the moonlight.', vi: 'Thầy giáo đứng uống dưới ánh trăng.', t: '(S (NP1^ The teacher) (VP (Vgrp:intrans stood) (AdvP1:obA_of_Manner (PartP1 (PartP2 (Vgrp:intrans drinking)) (AdvP2:opA_of_Location (PP (P in) (NP2^ the moonlight)))))))' } ] },
        { s: '9 companion', w: 'Max found Ed an amusing companion.', r: [
          { en: 'Max found an amusing companion for Ed.', vi: 'Max tìm cho Ed một người bạn vui tính.', t: '(S (NP1 (PropN Max)) (VP (Vgrp:ditrans^ found) (NP2:iO (PropN Ed)) (NP3:dO^ an amusing companion)))' },
          { en: 'Max thought Ed was an amusing companion.', vi: 'Max thấy Ed là một người bạn vui tính.', t: '(S (NP1 (PropN Max)) (VP (Vgrp:complex^ found) (NP2:dO (PropN Ed)) (NP3:oP/oC^ an amusing companion)))' } ] },
        { s: '10 only', w: 'The members only were allowed to buy beer.', r: [
          { en: 'Nobody but the members was allowed to buy beer.', vi: 'Chỉ hội viên mới được mua bia.', t: '(S (NP1 (NP2^ The members) (RESTRIC only)) (VP^ were allowed to buy beer))' },
          { en: 'Buying beer was all the members were allowed to do.', vi: 'Hội viên chỉ được phép mua bia mà thôi.', t: '(S (NP^ The members) (VP1 (AdvP:opA_of_Degree (Adv only)) (VP2^ were allowed to buy beer)))' } ] },
      ] }),

      ...amb(1, 'He considered the applicant hard.', 'Cân nhắc kỹ, hay thấy khó?', 157,
        ['S He | V:monotrans considered | dO the applicant | opA:of_Manner hard', 'Ông ấy cân nhắc **kỹ** người dự tuyển. *Hard* là **trạng từ** ‘carefully, with care’; *considered* = *thought about, took into account*.'],
        ['S He | V:complex considered | dO the applicant | oC hard', 'Ông ấy thấy người dự tuyển **khó** được nhận. *Hard* là **tính từ** ‘difficult to be accepted’; *considered* = *regarded*.']),
      ...amb(2, 'He watched the hunters with binoculars.', 'Ai cầm ống nhòm?', 158,
        ['S He | V:monotrans watched | dO the hunters with binoculars', 'Anh ấy theo dõi **những thợ săn mang ống nhòm**. PP là tính ngữ đứng sau, bổ nghĩa cho *the hunters*.'],
        ['S He | V:monotrans watched | dO the hunters | opA:of_Means with binoculars', 'Anh ấy **dùng ống nhòm** theo dõi những thợ săn. PP là trạng ngữ chỉ phương tiện của *watched*.']),
      ...amb(3, 'The car coasted into the garage with lights on.', 'Đèn của ai sáng?', 158,
        ['S The car | V:intrans coasted | opA:of_Terminus into the garage with lights on', 'Chiếc xe thả trôi vào **cái nhà xe đang sáng đèn**. *With lights on* bổ nghĩa cho *the garage*.'],
        ['S The car | V:intrans coasted | opA:of_Terminus into the garage | opA:of_Manner with lights on', 'Chiếc xe **bật đèn** thả trôi vào nhà xe.'],
        '*Coast* nghĩa là ‘move, esp. downhill (in a car, on a bicycle, etc.) without using power’: để xe tự trôi, không dùng máy.'),
      ...amb(4, 'They are moving sidewalks.', 'Dời vỉa hè, hay vỉa hè biết chạy?', '158–159',
        ['S They | V:monotrans are moving | dO sidewalks', 'Họ **đang dời** các vỉa hè. *Moving* thuộc động từ hữu hạn *are moving*.'],
        ['S They | V:intens are | sC moving sidewalks', 'Đó là những **băng chuyền cho người đi bộ**. *Moving* là phân từ làm tính ngữ, đứng trước danh từ ghép *sidewalks*.']),
      ...amb(5, 'The witch turned on the stove.', 'Trở mình, hay bật bếp?', 159,
        ['S The witch | V:intrans turned | opA:of_Location on the stove', 'Mụ phù thuỷ **trở mình** trên bếp lò. *Turned* = ‘move so that a different side faces outwards or upwards’.'],
        ['S The witch | V:monotransVAC turned on | dO the stove', 'Mụ phù thuỷ **bật** bếp. *Turned on* = ‘caused (the stove) to start functioning’.']),
      ...amb(6, 'She decided on the train.', 'Chọn tàu, hay quyết định trên tàu?', '159–160',
        ['S She | V:monotrans-prep decided | prepO on the train', 'Cô ấy **chọn đi tàu hoả**. *Decided on* = *chose, selected* hoặc *took, accepted*. *On the train* là tân ngữ giới từ, bắt buộc.'],
        ['S She | V:intrans decided | opA:of_Location on the train', 'Cô ấy **quyết định khi đang ở trên tàu**. *Decided* = *made up her mind*. *On the train* là trạng ngữ, bỏ được.']),
      ...amb(7, 'He runs the office and deals with critical clients well.', 'Giỏi một việc, hay giỏi cả hai?', 160,
        ['S He | x:VP1 runs the office | C and | V:monotrans-prep deals | prepO with critical clients | opA:of_Manner well', 'Ông ấy điều hành văn phòng, và **tiếp khách khó tính rất khéo**. *Well* chỉ thuộc cụm động từ thứ hai.'],
        ['S He | x:VP1_+_and_+_VP2 runs the office and deals with critical clients | opA:of_Manner well', 'Ông ấy làm **cả hai việc** đều giỏi. *Well* bổ nghĩa cho cả kết cấu đẳng lập.']),
      ...amb(8, 'The teacher stood drinking in the moonlight.', 'Uống ánh trăng, hay uống dưới trăng?', '160–161',
        ['S The teacher | V:intrans stood | V:monotransVAC drinking in | dO the moonlight', 'Thầy giáo đứng **say sưa ngắm ánh trăng**. *Drink in* = ‘observe with pleasure’.'],
        ['S The teacher | V:intrans stood | V:intrans drinking | opA:of_Location in the moonlight', 'Thầy giáo đứng uống **dưới ánh trăng**.'],
        'Cả hai cách, cụm phân từ (PartP) *drinking in the moonlight* đều là **trạng ngữ bắt buộc chỉ cách thức** của *stood*. Khác nhau ở bên trong cụm ấy.'),
      ...amb(9, 'Max found Ed an amusing companion.', 'Tìm giúp Ed, hay thấy Ed vui tính?', 161,
        ['S Max | V:ditrans found | iO Ed | dO an amusing companion', 'Max **tìm cho Ed** một người bạn vui tính = *Max found an amusing companion for Ed.*'],
        ['S Max | V:complex found | dO Ed | oC an amusing companion', 'Max **thấy Ed là** một người bạn vui tính. *Ed is an amusing companion* ✓']),
      ...amb(10, 'The members only were allowed to buy beer.', 'Chỉ hội viên, hay chỉ mua bia?', 161,
        ['S The members only | x:predicate were allowed to buy beer', '**Chỉ hội viên** mới được mua bia. *Only* là từ giới hạn (restricter), nhấn mạnh NP *the members*.'],
        ['S The members | opA:of_Degree only | x:predicate were allowed to buy beer', 'Hội viên **chỉ được** mua bia. *Only* là trạng ngữ chỉ mức độ, nhấn mạnh cả cụm động từ.'],
        'Chỗ đứng **sau danh từ** của tính ngữ trùng khít với chỗ đứng **trước động từ** của trạng ngữ. Vì trùng chỗ nên mới mơ hồ.'),
      tip('Khi nói, giọng gỡ rối giúp ta. Ngắt hơi: *The members only // were allowed …* là chỉ hội viên. *The members // only were allowed …* là chỉ được mua bia. Khi viết, hãy đổi câu: *Only the members were allowed …*', 'Ngắt hơi để hết mơ hồ'),
      ex({ id: 'q1', title: 'Tự kiểm tra: giải thích bốn câu mới', own: extra, type: 'open', qen: true, en: 'Give two readings of each sentence.', vi: 'Nêu hai cách hiểu của mỗi câu và phân tích từng cách.', items: [
        { q: '*He hit the man with an umbrella.*', a: 'Ai có cái dù?', w: 'Giống câu 2: PP bám vào *the man*, hoặc bám vào cụm động từ.', fs: [['a', 'S He | V:monotrans hit | dO the man with an umbrella', 'Anh ấy đánh người đàn ông cầm dù.'], ['b', 'S He | V:monotrans hit | dO the man | opA:of_Instrument with an umbrella', 'Anh ấy lấy dù đánh người đàn ông.']] },
        { q: '*They fed her dog biscuits.*', a: 'Cho chó của cô ấy ăn bánh, hay cho cô ấy ăn bánh của chó?', w: 'Chỗ cắt khác nhau: *[her dog] [biscuits]* hoặc *[her] [dog biscuits]*. Động từ vẫn là ngoại động từ kép.', fs: [['a', 'S They | V:ditrans fed | iO her dog | dO biscuits', 'Họ cho con chó của cô ấy ăn bánh quy.'], ['b', 'S They | V:ditrans fed | iO her | dO dog biscuits', 'Họ cho cô ấy ăn bánh dành cho chó.']] },
        { q: '*They are cooking apples.*', a: 'Đang nấu táo, hay là loại táo để nấu?', w: 'Giống câu 4: *cooking* thuộc nhóm động từ, hoặc đứng trước danh từ. Ở b, *cooking apples* là danh từ ghép: táo dùng để nấu.', fs: [['a', 'S They | V:monotrans are cooking | dO apples', 'Họ đang nấu táo.'], ['b', 'S They | V:intens are | sC cooking apples', 'Đó là loại táo để nấu.']] },
        { q: '*He looked over the fence.*', a: 'Nhìn qua hàng rào, hay xem xét hàng rào?', w: 'Giống câu 5: *over* là giới từ, hoặc là tiểu từ. Thử: *looked the fence over* ✓ chỉ còn nghĩa b.', fs: [['a', 'S He | V:intrans looked | opA:of_Direction over the fence', 'Anh ấy nhìn qua bên kia hàng rào.'], ['b', 'S He | V:monotransVAC looked over | dO the fence', 'Anh ấy xem xét hàng rào.']] },
      ] }),
      fix('Trang 159, (4)b: *sidewalks* đi sau động từ nối *are* mà ghi nhãn *Compound Noun/**dO***; đúng ra cụm *moving sidewalks* là **bổ ngữ của chủ ngữ** (sP/sC).', 159),
      sum(
        ['Ask which word the last phrase belongs to.', 'Hỏi phần cuối thuộc về từ nào.'],
        ['Ask what kind of verb it is in each reading.', 'Hỏi động từ thuộc loại nào trong mỗi cách hiểu.'],
        ['Answer with two paraphrases and two structures.', 'Trả lời bằng hai cách nói lại và hai cấu trúc.'],
      ),
    ],
  });
})();
