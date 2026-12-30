/* Section 2, mục 3–8. Cụm từ, mệnh đề; cụm danh từ và bổ nghĩa đứng trước danh từ (sách trang 15–31) */
(function () {
  const { p, lead, h, h3, q, ul, tb, cards, eq, tip, more, fix, sum, w, ex, nm, st, stx, fs, fsx } = LX.B;
  const page = (o) => LX.page('syntax', { unit: 'u2', ...o });
  const extra = 'câu hỏi thêm, ngoài sách';

  /* =============== 3–5 =============== */
  page({
    id: 'u2-1', nav: '3–5. Cụm từ và mệnh đề; AP và AdvP', short: 'Section 2, mục 3–5', en: 'Phrases vs. clauses; adjective phrases vs. adverb phrases', vi: 'Cụm từ và mệnh đề; cụm tính từ và cụm trạng từ', pg: '15–18',
    blocks: [
      lead('A phrase is a building block. A clause is two blocks joined by the subject–predicate relation.', 'Cụm từ là một khối xây. Mệnh đề là hai khối nối với nhau bằng quan hệ chủ – vị.'),
      h('3', 'Phrases and clauses', 'Cụm từ và mệnh đề', 15),
      h3('3.1', 'Phrases', 'Cụm từ', 15),
      q('‘Sequences of words that can function as constituents in the structure of sentences are called PHRASES.’', 'Burton-Roberts (1997: 14)', 'Những chuỗi từ có thể làm thành tố trong cấu trúc câu được gọi là CỤM TỪ.'),
      p('*The woman in that 1978 Lincoln Continental* is a phrase, because the whole string moves into the sentence as one piece. It is the subject in (1) and the direct object in (2).', '*The woman in that 1978 Lincoln Continental* ‘người phụ nữ trong chiếc Lincoln Continental đời 1978 kia’ là một cụm từ, vì cả chuỗi đi vào câu như một khối: nó là chủ ngữ trong (1) và là tân ngữ trực tiếp trong (2).'),
      fsx({ key: false, cls: 'one' },
        ['(1)', 'S The woman in that 1978 Lincoln Continental | V is | opA possibly | V wanted | opA by the police.', 'Người phụ nữ trong chiếc Lincoln Continental đời 1978 kia có thể đang bị cảnh sát truy nã.'],
        ['(2)', 'x Do | S you | V see | dO the woman in that 1978 Lincoln Continental?', 'Anh có thấy người phụ nữ trong chiếc Lincoln Continental đời 1978 kia không?'],
      ),
      p('A phrase is a unit twice over: a **syntactic unit**, because it has a function in the sentence, and a **semantic unit**, because it makes one piece of sense (Burton-Roberts 1997: 18).', 'Cụm từ là đơn vị theo cả hai nghĩa: **đơn vị cú pháp**, vì nó giữ một chức năng trong câu; và **đơn vị ngữ nghĩa**, vì nó tạo thành một ý trọn vẹn (Burton-Roberts 1997: 18).'),
      h3('3.2', 'Clauses', 'Mệnh đề', 15),
      p('A clause has two partners (Jacobs 1995: 49): a constituent with the **subject** relation, usually a noun phrase, and a **verb phrase** with the **predicate** relation.', 'Mệnh đề có hai vế (Jacobs 1995: 49): một thành tố giữ quan hệ **chủ ngữ**, thường là cụm danh từ, và một **cụm động từ** giữ quan hệ **vị ngữ**.'),
      tb({ head: ['Chuỗi từ', 'Có cụm động từ không?', 'Kết luận'], rows: [
        ['*the woman in that 1978 Lincoln Continental*', 'Không', 'cụm từ'],
        ['*You must follow the woman in that 1978 Lincoln Continental.*', 'Có: *must follow the woman…*', '**mệnh đề** ‘Anh phải bám theo người phụ nữ…’'],
      ] }),
      ul(
        ['The subject is not always expressed: an **imperative** such as *Follow her!* has none.', 'Chủ ngữ không phải lúc nào cũng hiện ra: câu **mệnh lệnh** như *Follow her!* ‘Bám theo cô ta!’ không có chủ ngữ.'],
        ['The verb phrase may be **finite** (it shows tense: *follows, followed*) or **non-finite** (*to follow, following*).', 'Cụm động từ có thể **hữu hạn** (có thì: *follows, followed*) hoặc **không hữu hạn** (*to follow, following*).'],
      ),
      tip('Tìm động từ và hỏi **ai làm?** Có cả hai, dù một bên hiểu ngầm, thì đó là **mệnh đề**. Chỉ là một mảnh, chưa nói được chuyện gì xảy ra, thì đó là **cụm từ**.', 'Cụm từ hay mệnh đề?'),

      h('4', 'Adjective phrases and adverb phrases', 'Cụm tính từ và cụm trạng từ', '15–17'),
      p('The two phrases are built in the same way. Only the head differs.', 'Hai loại cụm này xây giống hệt nhau, chỉ khác từ trung tâm.'),
      st(
        { n: 'AP', vi: 'rất hăng hái', t: '(AP (DEG very) (headA enthusiastic))' },
        { n: 'AP', vi: 'mát dễ chịu', t: '(AP (Adv beautifully) (headA cool))' },
        { n: 'AdvP', vi: 'một cách rất hăng hái', t: '(AdvP (DEG very) (headAdv enthusiastically))' },
        { n: 'AdvP', vi: 'tệ, mà cũng dễ hiểu', t: '(AdvP (Adv understandably) (headAdv badly))' },
      ),
      h3('4.1', 'The adjective phrase', 'Cụm tính từ (AP)', '15–16'),
      p('The head of an AP is an adjective (**headA**). It may stand alone, which is the minimal form (*very enthusiastic* → *enthusiastic*), or be pre-modified by one of two kinds of adverb.', 'Trung tâm của AP là tính từ (**headA**). Tính từ có thể đứng một mình, đó là dạng tối thiểu (*very enthusiastic* → *enthusiastic*), hoặc được một trong hai loại trạng từ bổ nghĩa phía trước.'),
      tb({ head: ['Loại trạng từ', 'Danh sách trong sách', 'Cụm ví dụ'], rows: [
        [nm('DEG: degree or intensifying adverbs', 'trạng từ mức độ, nói tính chất ấy mạnh tới đâu; có hoặc không có đuôi –ly'),
          '*very, highly, extremely, terribly, awfully, completely, much, quite, so, too, rather, somewhat, hardly, fairly, moderately, partially, slightly, increasingly, incredibly*',
          '*rather dubious* khá đáng ngờ · *somewhat noisy* hơi ồn · *quite acceptable* khá ổn · *too modest* quá khiêm tốn · *very colorful* rất sặc sỡ · *really demanding* thật sự đòi hỏi cao · *extremely subtle* cực kỳ tinh tế · *terribly sorry* vô cùng xin lỗi · *awfully slow* chậm kinh khủng · *fairly good* khá tốt · *highly recommended* rất nên dùng · *moderately easy* dễ vừa phải · *incredibly polite* lịch sự không ngờ · *extraordinarily rude* thô lỗ lạ thường'],
        [nm('Adv: general or non-intensifying adverbs', 'trạng từ chung, có đuôi –ly, thường còn làm việc khác của trạng từ'),
          '*frankly, potentially, enthusiastically, immediately, annoyingly, oddly, disgustingly, amazingly, suspiciously, awkwardly, beautifully*',
          '*amazingly warm* ấm đến ngạc nhiên · *beautifully cool* mát dễ chịu · *annoyingly simple* đơn giản đến bực mình · *disgustingly rich* giàu đến phát ghét · *theoretically untenable* không đứng vững về lý thuyết · *oddly inconclusive* lạ là vẫn chưa ngã ngũ · *diabolically tinted* nhuốm màu ma quái · *immediately recognizable* nhận ra ngay · *horribly burnt* cháy khủng khiếp'],
      ] }),
      p('The two lists are the book’s. *Really* and *extraordinarily* appear among its example phrases but in neither list; they are placed here by meaning.', 'Hai danh sách là của sách. *Really* và *extraordinarily* có trong cụm ví dụ nhưng không có trong danh sách nào; ở đây chúng được xếp theo nghĩa.'),
      h3('4.2', 'The adverb phrase', 'Cụm trạng từ (AdvP)', '16–17'),
      p('The head is an adverb (**headAdv**). Again it may stand alone (*very enthusiastically* → *enthusiastically*) or be modified by another adverb.', 'Trung tâm là trạng từ (**headAdv**). Nó cũng có thể đứng một mình (*very enthusiastically* → *enthusiastically*) hoặc được một trạng từ khác bổ nghĩa.'),
      ul(
        ['Usually a degree adverb.', 'Thường là trạng từ mức độ: *very quickly* rất nhanh · *quite wonderfully* khá tuyệt vời · *somewhat fleetingly* hơi thoáng qua · *extremely faithfully* cực kỳ trung thành.'],
        ['Sometimes a general adverb. It expresses the speaker’s own judgement, directly (*amazingly*) or indirectly (*horribly*).', 'Đôi khi là trạng từ chung. Khi đó nó bộc lộ đánh giá của người nói, trực tiếp (*amazingly*) hoặc gián tiếp (*horribly*): *amazingly well* giỏi đến kinh ngạc · *understandably badly* tệ, mà cũng dễ hiểu · *horribly fast* nhanh khủng khiếp · *incredibly gracefully* duyên dáng không ngờ.'],
      ),
      more('Sách nhận xét bổ nghĩa **sau** trạng từ hiếm gặp. Trường hợp quen thuộc nhất là *enough*: *quickly enough* ‘đủ nhanh’, *funnily enough* ‘lạ thay’.', { title: 'Khi trạng từ được bổ nghĩa phía sau' }),

      h('5', 'Attributive and predicative adjectives', 'Tính từ làm định ngữ và tính từ làm vị ngữ', '17–18'),
      cards([
        { ic: 'arrow-left', en: 'Attributive function', vi: 'Chức năng định ngữ', body: ['Before the noun, inside the noun phrase.', 'Đứng trước danh từ, bên trong cụm danh từ.'], ex: '*an **interesting** story* một câu chuyện hay<br>*a **somewhat anxious** mother* một người mẹ hơi lo lắng' },
        { ic: 'arrow-right', en: 'Predicative function', vi: 'Chức năng vị ngữ', body: ['After a copula such as *be, seem, sound, feel*.', 'Đứng sau động từ nối như *be, seem, sound, feel*.'], ex: '*Naomi is **anxious about Jim’s health**.* Naomi lo cho sức khoẻ của Jim.<br>*Jim seems **concerned that Naomi will worry too much**.* Jim có vẻ e rằng Naomi sẽ lo quá.' },
      ], { min: 300 }),
      h3('5.2', 'An AP with something after its head can only be predicative', 'AP có phần theo sau tính từ thì chỉ làm vị ngữ được', 17),
      fsx({ key: false },
        ['(1)a', 'x * | S She | V is | sC a somewhat anxious about her son’s health mother.', '✗ Cụm *about her son’s health* chen giữa tính từ và danh từ: sai.'],
        ['(1)b', 'S She | V is | sC somewhat anxious about her son’s health.', '✓ Bà ấy hơi lo cho sức khoẻ của con trai.'],
      ),
      h3('5.3', 'Adjectives restricted to one position', 'Những tính từ chỉ đứng được một chỗ', '17–18'),
      tb({ head: ['Loại', 'Trước danh từ', 'Sau động từ nối'], rows: [
        [nm('Attributive only', 'chỉ làm định ngữ'), '✓ (2)a *The **main** reason is his laziness.* Lý do chính là tính lười của nó.', '✗ (3)a {*}*The reason is **main**.*'],
        ['', '✓ (2)b *He’s a **mere** youth.* Nó chỉ là một thằng nhóc.', '✗ (3)b {*}*This youth is **mere**.*'],
        [nm('Predicative only', 'chỉ làm vị ngữ'), '✗ (2)c {*}*He is a **faint** patient.*', '✓ (3)c *He feels **faint**.* Anh ấy thấy choáng váng.'],
        ['', '✗ (2)d {*}*This is an **asleep** boy.*', '✓ (3)d *The boy is **asleep**.* Cậu bé đang ngủ.'],
        [nm('Both', 'cả hai chỗ, đây là đa số'), '✓ (4)a *The **charming** girl attracts his attention.* Cô gái duyên dáng thu hút anh.', '✓ (4)b *The girl is **charming**.* Cô gái thật duyên dáng.'],
        ['', '✓ (5)a *She’s a **lonely** wife.* Chị là một người vợ cô đơn.', '✓ (5)b *I sometimes feel **lonely**.* Đôi khi tôi thấy cô đơn.'],
      ] }),
      more('*Faint* chỉ bị cấm đứng trước danh từ khi mang nghĩa ‘choáng váng, sắp ngất’. Với nghĩa ‘mờ nhạt, yếu ớt’, nó đứng trước danh từ bình thường: *a faint smile* ‘nụ cười thoáng qua’, *a faint sound* ‘âm thanh yếu ớt’. Phần lớn từ bắt đầu bằng *a–* (*asleep, awake, alive, afraid*) chỉ làm vị ngữ.', { title: 'Một từ, hai nghĩa, hai cách đứng' }),
      ex({ id: 'q1', title: 'Tự kiểm tra: cụm từ, mệnh đề, vị trí của tính từ', short: 'Tự kiểm tra', own: extra, type: 'choice', cols: 2,
        en: 'Choose the right description.', vi: 'Chọn cách mô tả đúng.',
        items: [
          { q: '*beside the old stone bridge*', o: ['cụm từ', 'mệnh đề'], a: 0, w: 'Không có động từ. Đây là cụm giới từ ‘bên cây cầu đá cũ’.' },
          { q: '*when the rain stopped*', o: ['cụm từ', 'mệnh đề'], a: 1, w: 'Có chủ ngữ *the rain* và động từ hữu hạn *stopped*: mệnh đề phụ thuộc ‘khi mưa tạnh’.' },
          { q: '*Close the window.*', o: ['cụm từ', 'mệnh đề'], a: 1, w: 'Câu mệnh lệnh: chủ ngữ *you* hiểu ngầm, động từ *close* đứng đầu.' },
          { q: '*a really demanding teacher*', o: ['*really* là DEG', '*really* là Adv chung'], a: 0, w: '*Really* nói mức độ của *demanding* ‘đòi hỏi cao’, giống *very*.' },
          { q: '*{*}an alone child*', o: ['sai vì *alone* chỉ làm vị ngữ', 'sai vì *alone* chỉ làm định ngữ'], a: 0, w: 'Phải nói *The child is alone* ‘Đứa bé ở một mình’. *Alone* thuộc nhóm từ bắt đầu bằng *a–*.' },
          { q: '*{*}She is a proud of her son mother.*', o: ['sai vì *proud* không đứng trước danh từ được', 'sai vì AP có phần theo sau tính từ'], a: 1, w: '*a proud mother* hoàn toàn đúng. Câu sai vì *of her son* theo sau *proud*, mà AP như thế chỉ làm vị ngữ: *She is proud of her son.*' },
        ] }),
      fix('Câu (1) sách in *his son’s health* cho chủ ngữ *She … mother*; ở đây sửa thành *her son’s health*.', 17),
      sum(
        ['Phrase = one unit of form and sense. Clause = subject + verb phrase (finite or non-finite).', 'Cụm từ = một đơn vị về hình thức và ý nghĩa. Mệnh đề = chủ ngữ + cụm động từ (hữu hạn hoặc không hữu hạn).'],
        ['AP = (DEG or Adv) + headA. AdvP = (DEG or Adv) + headAdv.', 'AP = (DEG hoặc Adv) + headA. AdvP = (DEG hoặc Adv) + headAdv.'],
        ['Attributive: before the noun. Predicative: after a copula. An AP with a post-modifier is predicative only.', 'Định ngữ: trước danh từ. Vị ngữ: sau động từ nối. AP có phần theo sau tính từ thì chỉ làm vị ngữ.'],
      ),
    ],
  });

  /* =============== 6–7 =============== */
  page({
    id: 'u2-2', nav: '6–7. Cụm danh từ, cụm động từ, N-bar', short: 'Section 2, mục 6–7', en: 'Noun phrases, verb phrases and the N-bar', vi: 'Cụm danh từ, cụm động từ và bậc N’', pg: '18–21',
    blocks: [
      lead('A phrase has a head and, around it, modifiers it can do without and complements it cannot.', 'Mỗi cụm có một trung tâm; quanh nó là những phần bổ nghĩa bỏ được và những bổ ngữ không bỏ được.'),
      h('6.1', 'The noun phrase', 'Cụm danh từ (NP)', 18),
      p('An NP has a nominal head, normally a noun or a pronoun, with or without modifiers before and after it.', 'NP có trung tâm là danh từ hoặc đại từ, có thể kèm phần bổ nghĩa phía trước và phía sau.'),
      st({ n: '(1)', vi: 'cái áo sơ-mi vải bông màu xanh tôi mượn của anh tôi', t: "(NP1 (NP2 (DET (ART the)) (N'1 (AP1 (A blue)) (N'2 (AP2 (ModN cotton)) (N'3 (headN shirt))))) (AP (Relative_Clause^ that I borrowed from my brother)))" }),
      tb({ head: ['Phần', 'Từ ngữ trong (1)', 'Vai trò'], rows: [
        [nm('pre-modification', 'bổ nghĩa trước'), '*the, blue, cotton*', 'thu hẹp dần: áo nào, màu gì, vải gì'],
        [nm('head', 'trung tâm'), '***shirt***', 'từ không thể bỏ'],
        [nm('post-modification', 'bổ nghĩa sau'), '*that I borrowed from my brother*', 'nói thêm để nhận ra đúng cái áo'],
      ] }),
      p('Why call *blue* a **modifier**? Because it does two things to *the shirt*: it **limits** (all other colours are out) and it **adds** (the shirt now has a colour).', 'Vì sao gọi *blue* là **phần bổ nghĩa** (modifier)? Vì nó làm hai việc với *the shirt*: **giới hạn** (loại mọi màu khác) và **bổ sung** (chiếc áo giờ có thêm màu).'),
      ul(
        ['A modifier may be separated from its head by other words, as in (2).', 'Phần bổ nghĩa có thể đứng cách trung tâm vài từ, như trong (2): *a **butterfly** in the garden **which was fluttering among the flowers*** ‘con bướm trong vườn đang chập chờn giữa đám hoa’. *Which…* nói về con bướm, không nói về khu vườn.'],
        ['A noun or pronoun alone is also a complete NP, as in (3).', 'Một danh từ hay đại từ đứng một mình cũng là NP trọn vẹn, như trong (3): (3)a *The truck was loaded with **cabbages**.* ‘Xe chất đầy bắp cải.’ (3)b *They flew down to **Aiken**, South Carolina.* ‘Họ bay xuống Aiken, bang Nam Carolina.’'],
      ),

      h('6.2', 'The verb phrase', 'Cụm động từ (VP)', '19–20'),
      p('The one thing a VP must contain is a **verb group** (Vgrp): one lexical verb with up to four auxiliaries and *not*. The Vgrp is the head of the VP.', 'Thứ duy nhất bắt buộc phải có trong VP là **nhóm động từ** (Vgrp): một động từ chính, kèm tối đa bốn trợ động từ và *not*. Vgrp là trung tâm của VP.'),
      tb({ cap: 'Nhóm động từ dài nhất (ví dụ của Jackson 1980: 18)', noth: true, head: ['trợ động từ 1', '', 'trợ động từ 2', 'trợ động từ 3', 'trợ động từ 4', 'động từ chính'], cls: 'symt q6', rows: [
        ['*may*', '*not*', '*have*', '*been*', '*being*', '***interrogated***'],
        ['tình thái', 'phủ định', 'hoàn thành', 'tiếp diễn', 'bị động', 'thẩm vấn'],
      ] }),
      p('*They may not have been being interrogated* is grammatical, though hardly anyone ever says such a thing.', '*They may not have been being interrogated* ‘Có lẽ lúc đó họ không phải đang bị thẩm vấn’ đúng ngữ pháp, dù ngoài đời hiếm ai nói thế.'),
      h3('', 'Modifiers or complements?', 'Phần bổ nghĩa hay bổ ngữ?', '19–20'),
      tb({ head: ['', 'Modifier (phần bổ nghĩa)', 'Complement (bổ ngữ)'], rows: [
        [nm('What is it?', 'Là gì?'), 'Trạng ngữ **tuỳ ý**: cho biết hoàn cảnh (cách thức, nơi chốn, thời gian…).', 'Phần **làm đủ** cho động từ: tân ngữ trực tiếp, tân ngữ gián tiếp, bổ ngữ của chủ ngữ, bổ ngữ của tân ngữ, bổ ngữ của vị từ.'],
        [nm('Relation', 'Quan hệ'), '**modification**, phụ thuộc **một chiều** (⇒): có nó hay không, Vgrp vẫn đứng vững.', '**complementation**, phụ thuộc **hai chiều** (⇔): hai bên cần nhau.'],
        [nm('Leave it out', 'Thử bỏ đi'), '(4)a *The baby was sleeping (soundly).* ✓ Em bé đang ngủ (say).<br>(4)b *Phil had lost his leather wallet (beside a stream).* ✓ Phil đã làm mất cái ví da (bên bờ suối).', '{*}*Phil had lost.* ✗ (với nghĩa ‘đánh mất’)<br>{*}*Phil his leather wallet.* ✗'],
      ] }),
      fs(
        ['(4)a', 'S The baby | V was sleeping | opA soundly.', 'Em bé đang ngủ say.'],
        ['(4)b', 'S Phil | V had lost | dO his leather wallet | opA beside a stream.', 'Phil đã đánh mất cái ví da bên một con suối.'],
        ['(5)a', 'S The baby | V was lying | obA on his back.', 'Em bé đang nằm ngửa.'],
        ['(5)b', 'x * | S The baby | V was lying.', '✗ Thiếu nơi chốn hay tư thế, câu bị hụt.'],
      ),
      p('Sentence (5)a is a warning: not every adverbial is optional. *Lie* needs a place or a position to be complete, so *on his back* is an **obligatory** adjunct (obA). Its relation to the verb is complementation, not modification.', 'Câu (5)a là lời nhắc: không phải trạng ngữ nào cũng bỏ được. *Lie* ‘nằm’ cần nơi chốn hay tư thế thì mới đủ ý, nên *on his back* là trạng ngữ **bắt buộc** (obA). Quan hệ của nó với động từ là bổ túc (complementation), không phải bổ nghĩa.'),
      st({ n: '(6)', vi: 'Phil đã đánh mất cái ví da bên một con suối.', t: '(S (NP (PropN Phil)) (VP1 (VP2 (Vgrp:transitive^ had lost) (NP:direct_object^ his leather wallet)) (AdvP:optional_Adjunct_of_Location (PP^ beside a stream.))))' }),
      p('The tree shows the difference. The **complement** *his leather wallet* is a sister of the Vgrp, inside VP₂. The **modifier** *beside a stream* hangs one storey higher, as a sister of the whole VP₂.', 'Cây cho thấy sự khác biệt. **Bổ ngữ** *his leather wallet* là “chị em” của Vgrp, nằm trong VP₂. **Phần bổ nghĩa** *beside a stream* treo cao hơn một tầng, là chị em của cả VP₂.'),
      tip('Bổ ngữ là **người nhà**: ở chung tầng với động từ, thiếu là nhà lộn xộn. Trạng ngữ tuỳ ý là **khách**: ngồi tầng trên, về lúc nào cũng được.', 'Người nhà và khách'),

      h('7', 'The N-bar: a storey between NP and N', 'N-bar (N’): tầng nằm giữa NP và N', '20–21'),
      p('Take *the lonely man*. The word *one* can replace *lonely man* and leave *the* behind, so *lonely man* is a constituent, a sister of the determiner. But what kind?', 'Xét *the lonely man* ‘người đàn ông cô độc’. Từ *one* thay được cho *lonely man* mà để lại *the*, vậy *lonely man* là một thành tố, chị em của từ hạn định. Nhưng nó thuộc loại gì?'),
      ul(
        ['Not a full **NP**: it still needs a determiner.', 'Không phải **NP** trọn vẹn: nó còn thiếu từ hạn định.'],
        ['Not a single **N**: it has two words.', 'Không phải một **N** đơn: nó có tới hai từ.'],
        ['So we need a category in between: **N’**, read “N-bar”.', 'Vậy cần một bậc trung gian: **N’**, đọc là “N-bar”.'],
      ),
      st({ vi: 'người đàn ông cô độc', t: "(NP (DET the) (N' (AP (A lonely)) (N man)))" }),
      w('slot', { title: '<span lang="en">One</span> thay cho N’, không thay cho N hay NP', sub: 'Ví dụ thêm, ngoài sách. Trong mọi câu, hãy hỏi: từ trong ô thay cho phần nào?', pre: 'I know this lonely man and that', post: '.',
        items: [
          ['one', 1, '*one* = *lonely man*: ‘Tôi biết người đàn ông cô độc này và người kia.’ Từ hạn định *that* vẫn giữ nguyên, nên phần được thay đúng là N’.'],
          ['lonely man', 1, 'Cách nói đầy đủ, chưa thay.'],
          ['him', 0, '*him* thay cho **cả NP**, nên không đứng sau từ hạn định *that* được.'],
          ['lonely one', 1, 'Ở đây *one* chỉ thay cho *man*. *Man* một mình cũng là một N’ (N’ nhỏ nhất), nên vẫn thay được.'],
        ] }),
      sum(
        ['NP = pre-modifiers + head + post-modifiers. VP = Vgrp + complements (needed) + modifiers (optional).', 'NP = bổ nghĩa trước + trung tâm + bổ nghĩa sau. VP = Vgrp + bổ ngữ (bắt buộc) + phần bổ nghĩa (tuỳ ý).'],
        ['Modification is one-way (⇒); complementation is two-way (⇔).', 'Bổ nghĩa là phụ thuộc một chiều (⇒); bổ túc là phụ thuộc hai chiều (⇔).'],
        ['N’ is bigger than N and smaller than NP: everything in the NP except the determiner.', 'N’ lớn hơn N, nhỏ hơn NP: là phần còn lại của NP sau khi tách từ hạn định.'],
      ),
    ],
  });

  /* =============== 8.1–8.4 =============== */
  page({
    id: 'u2-3', nav: '8.1–8.4 Trước danh từ: từ hạn định, lượng, số, AP', short: 'Section 2, mục 8.1–8.4', en: 'Pre-nominal modifiers (1): determiners, quantities, numerals, adjective phrases', vi: 'Bổ nghĩa trước danh từ (1): từ hạn định, từ chỉ lượng, số từ, cụm tính từ', pg: '21–27',
    blocks: [
      lead('Up to nine kinds of element can queue up in front of a noun. Here are the first four.', 'Có tới chín loại thành phần xếp hàng được trước một danh từ. Đây là bốn loại đầu.'),
      tb({ cap: 'Hàng chờ trước danh từ (tóm tắt mục 8)', cls: 'symt q7', noth: true, rows: [
        ['**8.9** từ giới hạn', '**8.1** tiền hạn định', '**8.1** từ hạn định', '**8.2–8.3** lượng, số', '**8.4, 8.6, 8.7** tính từ, sở hữu, phân từ', '**8.5, 8.8** danh từ, danh động từ', '**danh từ trung tâm**'],
        ['*especially*', '*all*', '*my*', '*three*', '*very charming*', '*college*', '***friends***'],
      ] }),
      h('8.1', 'Determiners', 'Từ hạn định (DET)', '21–23'),
      p('Articles, demonstratives and possessives compete for one seat. Only one of them can appear in a noun phrase: {*}*the my book*, {*}*this John’s book*.', 'Mạo từ, từ chỉ định và từ sở hữu giành nhau một ghế. Mỗi cụm danh từ chỉ chứa được một từ trong số đó: {*}*the my book*, {*}*this John’s book*.'),
      h3('8.1.1', 'Determiners that can follow a pre-determiner', 'Từ hạn định có thể đứng sau tiền hạn định', 21),
      p('The **pre-determiners** (PRE-DET) are *all, both* and *half*. Three groups of determiners can follow them.', '**Tiền hạn định** (PRE-DET) gồm *all* ‘tất cả’, *both* ‘cả hai’, *half* ‘một nửa’. Ba nhóm từ hạn định đứng sau chúng được.'),
      cards([
        { en: '① articles', vi: 'mạo từ', body: '*the, a / an*' },
        { en: '② possessives', vi: 'từ sở hữu', body: '*her, his, its, their, your, John’s, the book’s*…' },
        { en: '③ demonstratives', vi: 'từ chỉ định', body: '*this, that, these, those*' },
      ], { min: 210 }),
      st(
        { n: '(1)a', vi: 'tất cả những người đàn ông đó', t: "(NP1 (PRE-DET all) (NP2 (DET (ART the)) (N' (headN men))))" },
        { n: '(1)b', vi: 'cả hai người bạn cùng phòng chăm học của tôi', t: "(NP1 (PRE-DET both) (NP2 (DET (PossA my)) (N'1 (AP (A studious)) (N'2 (headN roommates)))))" },
        { n: '(1)c', vi: 'một nửa số sách mới của Harry', t: "(NP1 (PRE-DET half) (NP2 (DET (PossPropN Harry's)) (N'1 (AP (A new)) (N'2 (headN books)))))" },
      ),
      h3('8.1.2', 'Determiners that never follow a pre-determiner', 'Từ hạn định không bao giờ đứng sau tiền hạn định', '21–22'),
      cards([
        { en: 'Quantifiers (Q)', vi: 'Từ chỉ lượng', body: '*some* vài · *any* bất kỳ · *no* không · *each* mỗi · *enough* đủ · *either* một trong hai · *neither* không cái nào trong hai · *another* một … khác' },
        { en: 'Interrogative determiners', vi: 'Từ hạn định nghi vấn', body: '*what* gì, nào · *which* nào (trong số có hạn) · *whose* của ai' },
        { en: 'Exclamatory determiner', vi: 'Từ hạn định cảm thán', body: '*what (a / an)* … thật là …!' },
      ], { min: 260 }),
      st(
        { n: '(2)a', vi: 'vài lỗi', t: "(NP (DET (Q some)) (N' (headN mistakes)))" },
        { n: '(2)b', vi: 'sân ga nào', t: "(NP (DET (INTERROG._DET which)) (N' (headN platform)))" },
        { n: '(2)c', vi: 'cảnh đẹp làm sao', t: "(NP (DET (EXCLAM._DET what a)) (N' (headN view)))" },
      ),
      tb({ cap: 'Ba từ WH làm từ hạn định', pg: '22, chú thích 1–3', head: ['Từ', 'Vai trò', 'Ví dụ'], rows: [
        ['***what*** {/wɒt/}', 'từ hạn định, ‘(những) … mà’', '***What** money I have will be yours when I die.* Có bao nhiêu tiền, khi chết bố để lại hết cho con.<br>*I spent **what** little time with my family.* Tôi dành chút thời gian ít ỏi ấy cho gia đình.<br>***What** family and friends I still have live abroad.* Gia đình, bạn bè tôi còn lại đều ở nước ngoài.'],
        ['', 'cảm thán', '***What** awful weather we’re having!* Thời tiết gì mà tệ thế!<br>***What** beautiful flowers!* Hoa đẹp quá!<br>***What** a (lovely) view!* Cảnh đẹp làm sao!'],
        ['', 'nghi vấn, chọn trong số **không hạn định**', '*Guess **what** famous writer said this.* Đố bạn nhà văn nổi tiếng nào đã nói câu này.<br>*I asked her **what** experience she has had.* Tôi hỏi cô ấy đã có kinh nghiệm gì.<br>***What** books have you got to read on the subjects?* Bạn phải đọc những sách gì về các đề tài ấy?<br>***What** woman are you thinking of?* Anh đang nghĩ tới người phụ nữ nào?'],
        ['***which*** {/wɪtʃ/}', 'nghi vấn, chọn trong số **có hạn**', '***Which** way is quicker, by bus or by train?* Đi đường nào nhanh hơn, xe buýt hay tàu hoả?<br>*Ask him **which** platform the London train leaves from.* Hỏi anh ấy xem tàu đi London khởi hành từ sân ga nào.'],
        ['', '**đại từ** nghi vấn', '***Which** is your favourite subject?* Bạn thích môn nào nhất?<br>*Here are the recently published books. Tell me **which** are worth reading.* Đây là sách mới xuất bản. Cho tôi biết cuốn nào đáng đọc.<br>*The twins are so much alike that I can’t tell **which** is which.* Hai đứa sinh đôi giống nhau đến nỗi tôi không biết đứa nào là đứa nào.'],
        ['***whose*** {/huːz/}', 'từ hạn định hoặc đại từ nghi vấn', '***Whose** (house) is that?* Kia là (nhà) của ai?<br>*I wonder **whose** (book) this is.* Không biết (sách) này của ai.'],
      ] }),
      h3('8.1.3', 'The possessive determiner', 'Từ hạn định sở hữu', '22–23'),
      p('A possessive can be a possessive adjective (*my, your, his, her*…), a possessive proper noun (*John’s, Alice’s, Doris’s*…), or a **whole NP** followed by the possessive marker *’s* (PossMarker). In (3)b the determiner contains an NP of its own.', 'Phần sở hữu có thể là tính từ sở hữu (*my, your, his, her*…), danh từ riêng ở sở hữu cách (*John’s, Alice’s, Doris’s*…), hoặc **cả một NP** cộng dấu sở hữu *’s* (PossMarker). Trong (3)b, bên trong từ hạn định lại có một NP khác.'),
      st(
        { n: '(3)a', vi: 'bìa (sách) của anh ấy / của John', t: "(NP (DET (PossA/PossPropN his/John's)) (N' (headN cover)))" },
        { n: '(3)b', vi: 'bìa của cuốn sách', t: "(NP1 (DET (PossNP (NP2 (DET (ART the)) (N'2 (headN2 book))) (PossMarker 's))) (N'1 (headN1 cover)))" },
      ),
      h3('8.1.4', 'The unfilled determiner φ', 'Từ hạn định bỏ trống φ', 23),
      p('Even a one-word NP such as *essays* or *smoke* has the structure DET + N’. The determiner seat is there, but empty. Two reasons:', 'Ngay cả NP chỉ có một từ như *essays* hay *smoke* cũng có cấu trúc DET + N’. Ghế từ hạn định vẫn ở đó, chỉ là đang trống. Có hai lý do:'),
      ul(
        ['These NPs **could** take a determiner: *the smoke, my essays*.', 'Các NP này **có thể** nhận từ hạn định: *the smoke, my essays*.'],
        ['The empty seat **means** something. It makes the NP indefinite and general: *smoke* is more general than *the smoke*, and even than *some smoke*.', 'Ghế trống ấy **có nghĩa**. Nó làm cho NP thành bất định và chung chung: *smoke* ‘khói nói chung’ rộng hơn *the smoke* ‘làn khói đó’, và rộng hơn cả *some smoke* ‘một ít khói’.'],
      ),
      st(
        { n: '(4)a', vi: 'các bài luận (danh từ đếm được số nhiều)', t: "(NP (DET φ) (N' (headN essays)))" },
        { n: '(4)b', vi: 'khói (danh từ không đếm được)', t: "(NP (DET φ) (N' (headN smoke)))" },
      ),
      tip('φ giống **số 0** trong toán: không có gì ở đó, nhưng bỏ nó đi thì sai. Hễ vẽ NP mà không thấy từ hạn định, hãy viết φ.', 'Ghế trống vẫn phải vẽ'),

      h('8.2', 'Quantifying adjectives', 'Tính từ chỉ lượng (QA)', '23–24'),
      p('QAs express an **indefinite** quantity: *much, many, few, little*. They sit inside the N-bar, not in the determiner seat, because they behave like adjectives in two ways.', 'QA chỉ số lượng **không xác định**: *much, many, few, little*. Chúng nằm trong N’, không ngồi ghế từ hạn định, vì giống tính từ ở hai điểm.'),
      ul(
        ['They follow determiners, including the unfilled one: *those many books, the little butter that I have, some few successes; φ many books, φ much garlic*.', 'Đứng sau từ hạn định, kể cả ghế trống: *those many books* nhiều cuốn sách ấy · *the little butter that I have* chút bơ ít ỏi tôi có · *some few successes* dăm ba thành công · *φ many books* nhiều sách · *φ much garlic* nhiều tỏi.'],
        ['They are gradable, so a degree adverb can modify them: *very many books, too much garlic, so few ideas, very little tact*.', 'Có mức độ, nên trạng từ mức độ bổ nghĩa được: *very many books* rất nhiều sách · *too much garlic* quá nhiều tỏi · *so few ideas* quá ít ý tưởng · *very little tact* rất ít sự tế nhị.'],
      ),
      st(
        { n: '(5)a', vi: 'dăm ba thành công', t: "(NP (DET (Q/DEM/ART some)) (N'1 (AP (QA few)) (N'2 (headN successes))))", rows: [['(5)a’', 'those|many|books', 'nhiều cuốn sách ấy'], ['(5)a’’', 'the|little|butter', 'chút bơ ít ỏi'], ['(5)a’’’', 'φ|much|garlic', 'nhiều tỏi']] },
        { n: '(5)b', vi: 'quá ít ý tưởng', t: "(NP (DET φ) (N'1 (AP (DEG so) (QA few)) (N'2 (headN ideas))))", rows: [['(5)b’', 'φ|too|much|garlic', 'quá nhiều tỏi'], ['(5)b’’', 'φ|very|many|books', 'rất nhiều sách'], ['(5)b’’’', 'φ|very|little|tact', 'rất ít sự tế nhị']] },
      ),
      h3('8.2.2', 'Word-group quantifying adjectives', 'Tính từ chỉ lượng gồm nhiều từ', 24),
      p('A whole word group can do the job of one QA. It may be the only pre-modifier in the NP. Fractions belong here too.', 'Cả một nhóm từ có thể làm việc của một QA. Nó có thể là phần bổ nghĩa trước duy nhất trong NP. Phân số cũng thuộc nhóm này.'),
      ul(['', '*plenty of, a lot of, lots of* nhiều · *a great / good deal of* rất nhiều · *a (small, large, great, considerable…) amount of* một lượng (nhỏ, lớn…) · *considerable numbers of* một số lớn · *one-third of* một phần ba · *two-thirds of* hai phần ba · *three-fifths of* ba phần năm']),
      st({ n: '(6)a', vi: 'một số ít người', t: "(NP (DET φ) (N'1 (AP (QA^ a small amount of)) (N'2 (headN people))))", rows: [['(6)b', 'φ|considerable numbers of|war victims', 'một số lớn nạn nhân chiến tranh'], ['(6)c', 'φ|a great/good deal of|money/trouble', 'rất nhiều tiền / rắc rối'], ['(6)d', 'φ|one-third of|time', 'một phần ba thời gian'], ['(6)e', 'φ|three-fifths of|students', 'ba phần năm số sinh viên']] }),
      fix('*A small amount of people* trong (6)a không hợp chuẩn: *amount* đi với danh từ không đếm được (*a small amount of money*), còn với người thì dùng *a small number of people*. Cấu trúc cây thì vẫn đúng.', 24),

      h('8.3', 'Numerals', 'Số từ (NUM)', '24–26'),
      p('Numerals express a **definite** quantity. Two kinds:', 'Số từ chỉ số lượng **xác định**. Có hai loại:'),
      cards([
        { ic: 'list-checks', en: 'cardinal', vi: 'số đếm', body: '*one, two, three* … *ninety-nine*' },
        { ic: 'arrow-right', en: 'ordinal', vi: 'số thứ tự', body: '*first, second, third, fourth* … *last*' },
      ], { min: 240 }),
      p('They follow the determiner, filled or not, so they are treated like quantifying adjectives inside the N-bar (Burton-Roberts 1997: 161).', 'Chúng đứng sau từ hạn định, dù ghế ấy có người hay trống, nên được xử lý như tính từ chỉ lượng trong N’ (Burton-Roberts 1997: 161).'),
      st(
        { n: '(7)a', vi: 'rất nhiều lỗi', t: "(NP (DET φ) (N'1 (AP (DEG very) (QA many)) (N'2 (headN mistakes))))" },
        { n: '(7)b', vi: 'một lỗi duy nhất đó', t: "(NP (DET (ART the)) (N'1 (AP (NUM one)) (N'2 (headN mistake))))" },
      ),
      h3('8.3.2', 'Two expressions of quantity side by side', 'Hai từ chỉ số lượng đứng cạnh nhau', '25–26'),
      tb({ head: ['Công thức', 'Ví dụ'], rows: [
        ['số thứ tự + từ chỉ lượng bất định', '*the **first few** hours* vài giờ đầu tiên'],
        ['số thứ tự + số đếm', '*the **second five** days* năm ngày tiếp theo'],
        ['từ chỉ lượng bất định + số đếm tròn', '***several thousand** people* mấy nghìn người · ***many score** of ants* hàng mấy chục con kiến'],
      ] }),
      p('A *score* is a set of twenty; the plural keeps the same form (*three score and ten* = 70).', '*Score* là nhóm hai mươi, số nhiều không đổi dạng: *a score of people* hai mươi người, *three score and ten* = 3 × 20 + 10 = 70.', 25),
      p('Ordinals usually come before cardinals, (8)a, but the order can be reversed, (8)b. Stageberg (1965: 240–241), who calls this class **post-determiners** (POST-DET), admits it is untidy: a *terra incognita* nobody has fully mapped.', 'Số thứ tự thường đứng trước số đếm, (8)a, nhưng cũng có khi đảo lại, (8)b. Stageberg (1965: 240–241) gọi lớp này là **hậu hạn định** (POST-DET) và thừa nhận nó lộn xộn: một ~terra incognita~ ‘vùng đất chưa ai biết’, chưa ai vẽ xong bản đồ.'),
      st(
        { n: '(8)a', vi: 'ba sinh viên đầu tiên', t: "(NP (DET (ART the)) (N'1 (AP1 (NUM1:ordinal first)) (N'2 (AP2 (NUM2:cardinal three)) (N'3 (headN students)))))" },
        { n: '(8)b', vi: 'hai giải nhất', t: "(NP (DET (ART the)) (N'1 (AP1 (NUM1:cardinal two)) (N'2 (AP2 (NUM2:ordinal first)) (N'3 (headN prizes)))))" },
      ),
      p('Read the trees and the meanings part ways: *the first three students* are three people at the front of one line; *the two first prizes* are two prizes, each of them a first prize.', 'Nhìn cây là thấy nghĩa khác nhau: *the first three students* là ba người đứng đầu một hàng; *the two first prizes* là hai giải, giải nào cũng là giải nhất.'),
      h3('8.3.4', 'Numerals come before other adjectives', 'Số từ đứng trước các tính từ khác', 26),
      st(
        { n: '(9)a', vi: 'ba món bắp cải tím muối cuối cùng', t: "(NP (DET (ART the)) (N'1 (AP1 (NUM1:ordinal last)) (N'2 (AP2 (NUM2:cardinal three)) (N'3 (AP3 (ModComN (A red) (headN2 cabbage))) (headN1 pickles)))))" },
        { n: '(9)b', vi: 'hai người bạn chơi lông bông này', t: "(NP (DET (DEM these)) (N'1 (AP1 (NUM:cardinal two)) (N'2 (AP2 (A aimless)) (N'3 (headComN^ playfellows)))))" },
      ),

      h('8.4', 'Adjective phrases before the noun', 'Cụm tính từ trước danh từ (AP)', '26–27'),
      p('An attributive AP has a head adjective, alone or with a degree adverb, (10)c, or a general adverb, (10)d. One AP or several can stand before the noun: each adds a storey to the N-bar.', 'AP làm định ngữ có tính từ trung tâm, đứng một mình hoặc đi với trạng từ mức độ, (10)c, hay trạng từ chung, (10)d. Trước danh từ có thể có một hoặc nhiều AP: mỗi AP thêm một tầng N’.'),
      st(
        { n: '(10)a', vi: 'vài cái bánh rán to, đầy mỡ, còn bỏ dở', t: "(NP (DET (Q some)) (N'1 (AP1 (A1 large)) (N'2 (AP2 (A2 greasy)) (N'3 (AP3 (V-Part uneaten)) (N'4 (headN fritters))))))" },
        { n: '(10)b', vi: 'cảnh đẹp làm sao', t: "(NP1 (PRE-DET φ) (NP2 (DET (EXCLAMATORY_DET what a)) (N'1 (AP (A lovely)) (N'2 (headN view)))))" },
        { n: '(10)c', vi: 'hai nhà khoa học nguyên tử rất duyên dáng ấy', t: "(NP (DET (DEM those)) (N'1 (AP1 (NUM two)) (N'2 (AP2 (DEG very) (headA charming)) (N'3 (AP3 (A atomic)) (N'4 (headN scientists))))))" },
        { n: '(10)d', vi: 'thời tiết mát dễ chịu', t: "(NP1 (PRE-DET φ) (NP2 (DET φ) (N'1 (AP (Adv beautifully) (headA cool)) (N'2 (headN weather)))))" },
      ),
      tip('Mỗi phần bổ nghĩa trước là một **lớp áo**: mặc thêm một lớp, cây thêm một tầng N’. Đếm số lớp áo là biết N’ cao nhất mang số mấy: bốn từ *some large greasy uneaten* có ba lớp áo (*some* là từ hạn định, không tính), nên danh từ nằm ở N’₄.', 'Đếm tầng N’'),
      ex({ id: 'q1', title: 'Tự kiểm tra: ghế nào?', short: 'Tự kiểm tra', own: extra, type: 'choice', cols: 2, opts: ['DET', 'PRE-DET', 'QA', 'NUM', 'A'], qen: true,
        en: 'What label does the word in bold carry?', vi: 'Từ in đậm mang nhãn gì?',
        items: [
          { q: '**all** my friends', a: 1, w: 'Đứng **trước** từ hạn định *my*, nên là tiền hạn định. *All* không chiếm ghế của *my*.' },
          { q: '**some** friends', a: 0, w: '*some* là từ chỉ lượng (Q) ngồi ghế từ hạn định: không nói {*}*the some friends*.' },
          { q: 'my **few** friends', a: 2, w: 'Đứng **sau** từ hạn định *my* và có mức độ (*my very few friends*): tính từ chỉ lượng, nằm trong N’.' },
          { q: 'my **last** two friends', a: 3, w: 'Đứng sau *my*, trước số đếm *two*. Sách xếp *last* vào số thứ tự, cùng nhóm với *first, second*.' },
          { q: 'those **atomic** scientists', a: 4, w: 'Tính từ bổ nghĩa cho *scientists*, đứng sau từ hạn định *those* và nằm trong N’.' },
          { q: '**whose** friends', a: 0, w: 'Từ hạn định nghi vấn; giống *my*, nó chiếm ghế DET.' },
        ] }),
      fix('Chú thích 1 trang 22: *What family and friends I still have live a broad* → *abroad*.', 22),
      sum(
        ['DET is one seat: article, possessive, demonstrative, quantifier or WH-determiner. Empty = φ.', 'DET là một ghế duy nhất: mạo từ, sở hữu, chỉ định, từ chỉ lượng hoặc từ WH. Trống thì ghi φ.'],
        ['*All, both, half* sit in front of DET.', '*All, both, half* ngồi trước DET.'],
        ['QA, NUM and AP live inside N’, each on its own storey, quantity first.', 'QA, NUM và AP ở trong N’, mỗi phần một tầng, số lượng đứng trước.'],
      ),
    ],
  });

  /* =============== 8.5–8.9 =============== */
  page({
    id: 'u2-4', nav: '8.5–8.9 Trước danh từ: danh từ, sở hữu, phân từ, từ giới hạn', short: 'Section 2, mục 8.5–8.9', en: 'Pre-nominal modifiers (2): nouns, possessives, participles, gerunds, restricters', vi: 'Bổ nghĩa trước danh từ (2): danh từ, sở hữu cách, phân từ, danh động từ, từ giới hạn', pg: '27–31',
    blocks: [
      lead('The closer an element stands to the noun, the closer its tie to it.', 'Thành phần nào đứng càng gần danh từ thì gắn với danh từ càng chặt.'),
      h('8.5', 'Pre-modifying nouns', 'Danh từ bổ nghĩa cho danh từ (ModN)', '27–28'),
      p('A noun can modify another noun: *roof maintenance*, *wool neckties*. The bond is so tight that the pair is treated not as a phrase but as one word, a **compound noun** (ComN). That is why nothing can come between them: we say *expensive roof maintenance*, never {*}*roof expensive maintenance* (Burton-Roberts 1997: 163).',
        'Danh từ có thể bổ nghĩa cho danh từ khác: *roof maintenance* ‘việc bảo trì mái nhà’, *wool neckties* ‘cà vạt len’. Mối nối chặt tới mức cả cặp không được coi là cụm từ mà là một từ, tức **danh từ ghép** (ComN). Vì vậy không gì chen vào giữa được: nói *expensive roof maintenance*, không nói {*}*roof expensive maintenance* (Burton-Roberts 1997: 163).'),
      st(
        { n: '(11)a', vi: 'việc bảo trì mái nhà tốn kém', t: "(NP (DET (Q some)) (N'1 (AP (A expensive)) (N'2 (ComN (ModN roof) (headN maintenance)))))" },
        { n: '(11)b', vi: 'hai cái cà vạt len của George', t: "(NP (DET (PossPropN George's)) (N'1 (AP (NUM two)) (N'2 (ComN (ModN wool) (headN neckties)))))" },
      ),
      h3('8.5.2', 'More than one modifying noun', 'Nhiều danh từ bổ nghĩa xếp chồng', 28),
      p('Noun modifiers can themselves be modified, so two noun phrases that look alike may have different trees.', 'Bản thân danh từ bổ nghĩa cũng có thể được bổ nghĩa. Vì vậy hai cụm trông giống nhau có thể có hai cây khác nhau.'),
      st(
        { n: '(12)a', vi: 'bộ dây an toàn dành cho trẻ em: *child* + *safety harness*', t: "(NP (DET (ART the)) (N' (headComN1 (ModN1 child) (headComN2 (ModN2 safety) (headN harness)))))" },
        { n: '(12)b', vi: 'nhóm hành động vì trẻ em nghèo: *child poverty* + *action group*', t: "(NP (DET (ART the)) (N'1 (AP (ModNP (DET φ) (N'3 (headComN1 (ModN1 child) (headN1 poverty))))) (N'2 (headComN2 (ModN2 action) (headN2 group)))))" },
      ),
      h3('8.5.3', 'What a modifying noun refuses', 'Danh từ bổ nghĩa không chấp nhận gì?', 28),
      p('It cannot be followed by a modifier of its own. (13) is ungrammatical because *after Kunisada* modifies *print*.', 'Nó không nhận phần bổ nghĩa **phía sau** cho riêng mình. (13) sai vì *after Kunisada* ‘theo phong cách Kunisada’ bổ nghĩa cho *print* ‘tranh in’.'),
      eq('(13) {*}*some [Japanese **print** after Kunisada] **collectors***', 'Phải nói vòng: *some collectors of Japanese prints after Kunisada* ‘vài nhà sưu tập tranh in Nhật Bản theo phong cách Kunisada’.'),
      more('Utagawa Kunisada (1786–1865) là hoạ sĩ tranh khắc gỗ nổi tiếng của Nhật. *A print after Kunisada* là bức tranh làm theo một tác phẩm của ông.', { title: 'Kunisada là ai?', src: '[Wikipedia, “Kunisada”](https://en.wikipedia.org/wiki/Kunisada)' }),

      h('8.6', 'Possessive common nouns', 'Danh từ chung ở sở hữu cách (PossCommN)', '28–29'),
      p('*Summer’s* in *the summer’s roses* does not say who owns the roses. It behaves like an adjective, and can stand anywhere between the determiner and the head (Stageberg 1965: 238).', '*Summer’s* trong *the summer’s roses* không cho biết hoa hồng thuộc về ai. Nó hoạt động như tính từ, và đứng được ở bất cứ chỗ nào giữa từ hạn định và danh từ trung tâm (Stageberg 1965: 238).'),
      st(
        { n: '(14)a', vi: 'những bông hồng đỏ nở vào mùa hè', t: "(NP (DET (ART the)) (N'1 (AP1 (PossCommN summer's)) (N'2 (AP2 (A red)) (N'3 (headN roses)))))" },
        { n: '(14)b', vi: 'cùng nghĩa với (14)a', t: "(NP (DET (ART the)) (N'1 (AP1 (A red)) (N'2 (AP2 (PossCommN summer's)) (N'3 (headN roses)))))" },
        { n: '(15)a', vi: 'hoa hồng vườn nở vào mùa hè', t: "(NP (DET (ART the)) (N'1 (AP (PossCommN summer's)) (N'2 (headComN (ModN garden) (headN roses)))))" },
        { n: '(15)b', vi: 'hoa hồng vườn màu đỏ nở vào mùa hè', t: "(NP (DET (ART the)) (N'1 (AP1 (PossCommN summer's)) (N'2 (AP2 (A red)) (N'3 (headComN (ModN garden) (headN roses))))))" },
      ),
      tip('*the summer’s roses*: *the* đi với *roses* (hoa hồng của mùa hè) → *summer’s* là **PossCommN**, nằm trong N’. *the book’s cover*: *the* đi với *book* (bìa của cuốn sách đó) → *the book’s* là **PossNP**, ngồi ghế DET. Hỏi “*the* đi với danh từ nào?” là phân biệt được.', 'Hai kiểu ’s'),

      h('8.7', 'Verb participles', 'Phân từ (V-Part)', '29–30'),
      p('Present participles (active) and past participles (passive) can pre-modify a noun.', 'Hiện tại phân từ (nghĩa chủ động) và quá khứ phân từ (nghĩa bị động) có thể bổ nghĩa trước danh từ.'),
      tb({ head: ['Active present participles (đang làm)', 'Passive past participles (đã bị, đã được)'], rows: [
        ['*the preced**ing** statement* câu nói trước đó', '*a brok**en** heart* trái tim tan vỡ'],
        ['*melt**ing** snow* tuyết đang tan', '*slic**ed** cake* bánh đã cắt lát'],
        ['*fall**ing** leaves* lá đang rơi', '*photocopi**ed** materials* tài liệu đã photo'],
        ['*those leap**ing** / dropp**ing** clicks* những tiếng lách cách nảy lên / rơi xuống ấy', '*these depart**ed** guests* những vị khách đã ra về này'],
      ], noth: true }),
      st(
        { n: '(16)a', vi: 'những vị khách đã ra về ấy', t: "(NP (DET (DEM those)) (N'1 (AP (V-Part departed)) (N'2 (headN guests))))" },
        { n: '(16)b', vi: 'một kết thúc khá bất ngờ', t: "(NP (DET (ART a)) (N'1 (AP (DEG quite) (headA unexpected)) (N'2 (headN ending))))" },
      ),
      more('*Departed* thật ra không mang nghĩa bị động: *depart* là nội động từ, *departed guests* là khách **đã rời đi**, giống *fallen leaves* ‘lá đã rụng’. Quá khứ phân từ của nội động từ chỉ sự hoàn tất, không chỉ bị động.', { title: 'Quá khứ phân từ không phải lúc nào cũng bị động' }),
      h3('', 'Participle or true adjective?', 'Phân từ hay tính từ thật?', '30, chú thích 5'),
      tb({ head: ['', 'Tính từ thật (A)', 'Phân từ (V-Part)'], rows: [
        ['Ví dụ', '*tiring* gây mệt · *tired* mệt · *(un)interesting* (không) thú vị · *(un)interested* (không) quan tâm · *bored* chán · *boring* gây chán · *devoted* tận tuỵ · *relieved* nhẹ nhõm · *unexpected* bất ngờ · *surprising* đáng ngạc nhiên · *charming* duyên dáng · *demanding* đòi hỏi cao · *pleasing* dễ chịu', '*leering* liếc đểu · *forgotten* bị lãng quên · *sliced* đã cắt lát · *congealing* đang đông lại'],
        ['Đi với trạng từ mức độ?', '✓ *rather pleasing, very interesting, quite unexpected, extremely devoted*', '✗ {*}*the very leering manager*, {*}*a slightly forgotten valley*, {*}*rather sliced cake*'],
        ['Đi với trạng từ chung?', '✓', '✓ *the rapidly congealing gravy* nước xốt đang đông lại nhanh: *rapidly congealing* là một AP'],
      ] }),
      p('One word can live on both sides. *Unexpected* in (16)b carries *quite*, so it is an adjective; *departed* in (16)a cannot.', 'So hai cây ở trên: *unexpected* trong (16)b đi với *quite* nên là tính từ (headA); *departed* trong (16)a thì không, nên là phân từ (V-Part).'),

      h('8.8', 'Gerunds', 'Danh động từ (V-Ger)', 30),
      p('A gerund before a noun looks exactly like a present participle. Meaning and structure tell them apart.', 'Danh động từ đứng trước danh từ trông y hệt hiện tại phân từ. Phải dựa vào nghĩa và cấu trúc để phân biệt.'),
      tb({ head: ['Phân từ: danh từ ấy ĐANG làm việc đó', 'Danh động từ: vật DÙNG ĐỂ làm việc đó'], rows: [
        ['*living organisms* sinh vật sống', '*living rooms* phòng khách (phòng để sinh hoạt)'],
        ['*the sleeping guard* người gác đang ngủ', '*the sleeping car* toa giường nằm (toa để ngủ)'],
        ['*a drinking horse* con ngựa đang uống nước', '*drinking water* nước uống (nước để uống)'],
      ], noth: true }),
      st(
        { n: '(17)a', vi: 'người gác đang ngủ: phân từ + danh từ', t: "(NP (DET (ART the)) (N'1 (AP (V-Part sleeping)) (N'2 (headN guard))))" },
        { n: '(17)b', vi: 'toa giường nằm: danh động từ + danh từ = **danh từ ghép**', t: "(NP (DET (ART the)) (N' (ComN (V-Ger sleeping) (headN car))))" },
      ),
      tip('Thử đọc lại bằng hai khuôn: **“N đang –ing”** (*guard who is sleeping* ✓, {*}*car that is sleeping* ✗) và **“N để –ing”** (*car for sleeping* ✓, {*}*guard for sleeping* ✗). Khuôn nào có nghĩa thì theo khuôn đó. Trọng âm cũng khác: danh từ ghép nhấn vào từ đầu, *SLEEPing car*.', 'Đang ngủ hay để ngủ?'),

      h('8.9', 'Restricters', 'Từ giới hạn (RESTRIC)', 31),
      p('Restricters are a handful of adverbs: *just, only, even, quite, especially, merely, particularly* (Stageberg 1965: 242). They stand at the very front.', 'Từ giới hạn là một nhúm trạng từ: *just* chỉ, *only* chỉ, *even* ngay cả, *quite* khá, *especially* đặc biệt là, *merely* chỉ đơn thuần, *particularly* nhất là (Stageberg 1965: 242). Chúng đứng ngoài cùng, trước tất cả.'),
      h3('①', 'Modifying a head noun alone', 'Bổ nghĩa cho riêng danh từ trung tâm', 31),
      st({ n: '(18)a', vi: 'chỉ con gái thôi', t: "(NP1 (RESTRIC just) (NP2 (DET φ) (N' (headN girls))))", rows: [['(18)b', 'even|φ|water', 'ngay cả nước'], ['(18)c', 'especially|φ|candy', 'đặc biệt là kẹo']] }),
      h3('②', 'Modifying a whole noun phrase', 'Bổ nghĩa cho cả cụm danh từ', 31),
      st(
        { n: '(19)a', vi: 'nhất là tất cả khách của chúng tôi', t: "(NP1 (RESTRIC especially) (NP2 (PRE-DET all) (NP3 (DET (PossA our)) (N' (headN guests)))))" },
        { n: '(19)b', vi: 'nhất là con mèo con đốm của cô ấy', t: "(NP1 (RESTRIC particularly) (NP2 (DET (PossA her)) (N'1 (AP (V-Part spotted)) (N'2 (headN kitten)))))" },
      ),
      ul(['', '**Các ví dụ khác của sách:** *only ten short minutes* chỉ mười phút ngắn ngủi · *just college girls* chỉ là nữ sinh đại học · *just romantic college girls* chỉ là mấy cô nữ sinh lãng mạn · *just another romantic college girl* lại thêm một cô nữ sinh lãng mạn · *even the empty box* ngay cả cái hộp rỗng · *just some white athletic socks* chỉ mấy đôi vớ thể thao trắng · *quite a few people* khá nhiều người · *quite a lot of wine* khá nhiều rượu · *quite some car* một chiếc xe không vừa · *quite a party* một bữa tiệc ra trò.']),
      tb({ cap: 'Ba cách dùng *quite* dễ nhầm', pg: '31, chú thích 6–7', head: ['Cụm', 'Nghĩa'], rows: [
        ['*quite a few, quite a lot (of)*', 'một số lượng đáng kể: **nhiều**, không phải ‘ít’'],
        ['*quite some …, quite a …*', 'người hay vật ấy **khác thường, đáng nể**'],
      ] }),
      ex({ id: 'q1', title: 'Tự kiểm tra: phân từ, danh động từ hay tính từ?', short: 'Tự kiểm tra', own: extra, type: 'choice', cols: 2, opts: ['V-Part (phân từ)', 'V-Ger (danh động từ)', 'A (tính từ)'], qen: true,
        en: 'Label the word in bold.', vi: 'Gắn nhãn cho từ in đậm.',
        items: [
          { q: 'a **walking** stick', a: 1, w: 'Gậy **để** chống khi đi, không phải cây gậy đang đi. *Walking stick* là danh từ ghép.' },
          { q: 'a **walking** dictionary', a: 0, w: '‘Cuốn từ điển biết đi’, tức người uyên bác: từ điển (ví von) **đang** đi lại. Nghĩa bóng nhưng vẫn theo khuôn “N đang –ing”.' },
          { q: 'a **boring** speech', a: 2, w: 'Thêm *very* được: *a very boring speech* ✓. Vậy đây là tính từ ‘chán ngắt’.' },
          { q: 'the **boiling** water', a: 0, w: 'Nước **đang** sôi. Không thêm *very* được: {*}*very boiling water*. Vậy đây là phân từ.' },
          { q: 'a **boiling** point', a: 1, w: 'Điểm **để** sôi, tức nhiệt độ sôi; điểm thì không tự sôi.' },
          { q: 'a **stolen** wallet', a: 0, w: 'Ví **đã bị** đánh cắp; không nói {*}*a very stolen wallet*.' },
          { q: 'a **worried** mother', a: 2, w: 'Thêm *very* được: *a very worried mother* ✓. Vậy đây là tính từ ‘lo lắng’.' },
        ] }),
      fix('Trang 31: trích dẫn ghi *Stageberg, 1956*; cuốn *An Introductory English Grammar* mà sách dùng ở mọi chỗ khác là bản **1965**.', 31),
      sum(
        ['Noun + noun = compound noun: nothing can come in between.', 'Danh từ + danh từ = danh từ ghép: không gì chen vào giữa.'],
        ['*–ing* before a noun: “doing it” → participle (AP); “for doing it” → gerund (ComN); goes with *very* → adjective.', '*–ing* trước danh từ: “đang làm” → phân từ (AP); “để làm” → danh động từ (ComN); đi với *very* → tính từ.'],
        ['Restricters stand first and scope over everything after them.', 'Từ giới hạn đứng đầu tiên và phủ lên mọi thứ phía sau.'],
      ),
    ],
  });
})();
