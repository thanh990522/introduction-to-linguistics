/* Section 3, mục 31–33. Phân tích cụm danh từ, cụm danh từ mơ hồ (sách trang 123–140) */
(function () {
  const { p, lead, h, h3, tb, tip, more, fix, sum, w, ex, st, stx } = LX.B;
  const page = (o) => LX.page('syntax', { unit: 'u3', ...o });
  const extra = 'câu hỏi thêm, ngoài sách';
  const C = (t) => `<span class="scroll">${LX.cutHTML(t)}</span>`;

  /* ---------- các dạng cây dùng lại nhiều lần ---------- */
  /* tính từ + danh từ ghép: a [small [arms factory]] */
  const adjComp = (det, a, m, n, h1 = 'headComN') => `(NP (DET (${det[0]} ${det[1]})) (N'1 (AP (A ${a})) (N'2 (${h1} (ModN ${m}) (headN ${n})))))`;
  /* cụm danh từ bổ nghĩa trước: a [[φ foreign language] teacher] */
  const modNP = (det, a, m, n) => `(NP (DET1 (${det[0]} ${det[1]})) (N'1 (AP (ModNP (DET2 φ) (N'3 (AP (A ${a})) (N'4 (headN ${m}))))) (N'2 (headN ${n}))))`;
  /* tính từ + danh từ sở hữu + danh từ: a [large [woman's garment]] */
  const adjPoss = (art, a, m, n) => `(NP (DET (ART ${art})) (N'1 (AP1 (A ${a})) (N'2 (AP2 (PossCommN ${m}'s)) (N'3 (headN ${n})))))`;
  /* cụm danh từ sở hữu: [[a large woman]'s] garment */
  const possNP = (art, a, m, n) => `(NP1 (DET1 (PossNP (NP2 (DET2 (ART ${art})) (N'2 (AP (A ${a})) (N'3 (headN2 ${m})))) (PossMarker 's))) (N'1 (headN1 ${n})))`;

  /* =============== 31–32 =============== */
  page({
    id: 'u3-5', nav: '31–32. Phân tích cụm danh từ', short: 'Section 3, mục 31–32', en: 'Noun phrase analyses', vi: 'Phân tích cụm danh từ', pg: '123–125',
    blocks: [
      lead('One small word, *much*, takes a different place in every tree. The word after it tells you which.', 'Một chữ *much* nhỏ bé mà mỗi cây đứng một chỗ. Từ ngay sau nó cho biết là chỗ nào.'),
      h('31', 'Noun phrase analyses', 'Phân tích cụm danh từ', '123–125'),
      p('A complete analysis means a tree without a single triangle: every word gets its own branch.', 'Phân tích trọn vẹn nghĩa là vẽ cây không dùng tam giác nào: mỗi từ có một nhánh riêng.'),
      tb({ cap: '*Much* làm hai nghề', pg: '123–124', head: ['Từ loại', 'Nghĩa', 'Đi với', 'Ví dụ'], rows: [
        ['tính từ chỉ lượng (QA)', '*a large amount or quantity (of sth)* một lượng lớn', 'danh từ **không đếm được**, nhất là trong câu phủ định, câu hỏi, hoặc sau *very, as, how, so, too*', '*I haven’t got **much money**.* Tôi không có nhiều tiền.<br>*There’s never very **much news** on Sundays.* Chủ nhật chẳng bao giờ có nhiều tin.<br>*Take as **much time** as you like.* Cứ thong thả.<br>*How **much petrol** do you need?* Bạn cần bao nhiêu xăng?'],
        ['trạng từ mức độ (DEG)', '*to a great extent or degree* hơn hẳn, … nhiều', '**so sánh hơn** và **so sánh nhất**', '***much louder*** to hơn nhiều · ***much more confidently*** tự tin hơn nhiều<br>*She’s **much better** today.* Hôm nay cô ấy khá hơn nhiều.<br>*My favourite is usually **much the most expensive**.* Thứ tôi thích thường là thứ đắt hơn hẳn mọi thứ khác.<br>*I would never willingly go anywhere by boat, **much less** go on a cruise.* Tôi chẳng bao giờ tự nguyện đi đâu bằng tàu, nói gì tới đi du thuyền.'],
      ] }),
      ex({ id: 'np', title: 'Vẽ cây đầy đủ cho năm cụm danh từ', short: 'Bài phân tích, mục 31', pg: '123–125', key: 'trang 123–125', type: 'open', qen: true, en: 'Using a tree-diagram to give a complete analysis for each of the following NPs means not using any triangle notation.', vi: 'Dùng sơ đồ cây phân tích đầy đủ từng cụm danh từ sau, không dùng tam giác. Hãy tự vẽ ra giấy trước khi mở đáp án.', items: [
        { q: '*much evening enjoyment*', a: '*Much* là **tính từ chỉ lượng** (QA), bổ nghĩa cho *evening enjoyment*.', w: 'Nghĩa: nhiều thú vui buổi tối. Sau *much* là danh từ không đếm được. *Evening enjoyment* là **danh từ ghép**, nằm ở N’₂. Ô từ hạn định để trống (φ).', st: { t: "(NP (DET φ) (N'1 (AP (QA much)) (N'2 (ComN (ModN evening) (headN enjoyment)))))" } },
        { q: '*a much harder job*', a: '*Much* là **trạng từ mức độ** (DEG), bổ nghĩa cho tính từ so sánh hơn *harder*.', w: 'Nghĩa: một công việc khó hơn nhiều. *Much harder* là một AP; cả AP ấy bổ nghĩa cho *job*, trung tâm của toàn cụm.', st: { t: "(NP (DET (ART a)) (N'1 (AP (DEG much) (headComparA harder)) (N'2 (headN job))))" } },
        { q: '*a much more expensive trip*', a: '*Much* là **trạng từ mức độ** bổ nghĩa cho cả cụm *more expensive*, không phải cho riêng *more*.', w: 'Nghĩa: một chuyến đi tốn kém hơn nhiều. *More* ở đây là trạng từ mức độ so sánh hơn, bổ nghĩa cho *expensive*. Trạng từ mức độ thì không nhận từ bổ nghĩa cho riêng nó (Burton-Roberts 1997: 65), nên *much* không bám vào *more* được; nó bám vào **cụm tính từ** *more expensive*.', st: { t: "(NP (DET (ART a)) (N'1 (AP (DEG1 much) (headAP (DEG2 more) (headA expensive))) (N'2 (headN trip))))" } },
        { q: '*much more white sand*', a: '*Much* là **trạng từ mức độ** bổ nghĩa cho *more*; *much more* là một AP bổ nghĩa cho *white sand*.', w: 'Nghĩa: nhiều cát trắng hơn hẳn. *More* lần này là dạng so sánh hơn của **tính từ chỉ lượng** *much* (*much, more, most*), nên nhận được trạng từ mức độ. *Sand* không đếm được. So với câu trên: ở đó *more* đo **độ** đắt, ở đây *more* đo **lượng** cát.', st: { t: "(NP (DET φ) (N'1 (AP1 (DEG much) (headComparA more)) (N'2 (AP2 (A white)) (headN sand))))" } },
        { q: '*[That was] much the best meal I’ve ever tasted*', a: '*Much* là **trạng từ chỉ mức độ** đứng ngoài cùng, bổ nghĩa cho *the best …*; cây của sách đặt nó ở ô RESTRIC.', w: 'Nghĩa: đó là bữa ăn ngon hơn hẳn mọi bữa tôi từng nếm. Mệnh đề tính ngữ (SubACl) *I’ve ever tasted* bổ nghĩa phía sau cho NP₂ *much the best meal*. Sách vẫn dùng một tam giác cho mệnh đề này.', st: { t: "(NP1 (NP2 (RESTRIC much) (NP3 (DET (ART the)) (N'1 (AP (SuperA best)) (N'2 (headN meal))))) (SubACl^ I've ever tasted))" } },
      ] }),
      tb({ cap: 'Nhìn từ đứng ngay sau *much*', head: ['Sau *much* là', '*much* bổ nghĩa cho', 'Dịch'], noth: true, rows: [
        ['danh từ: *much **evening enjoyment***', 'cả N’ phía sau (QA)', 'nhiều …'],
        ['tính từ + *-er*: *much **harder***', 'tính từ ấy (DEG)', '… hơn nhiều'],
        ['*more* + tính từ: *much **more expensive***', 'cả cụm *more expensive* (DEG)', '… hơn nhiều'],
        ['*more* + (tính từ +) danh từ, đo **lượng**: *much **more** white sand*', 'riêng *more* (DEG)', 'nhiều … hơn hẳn'],
        ['*the* + so sánh nhất: *much **the best** meal*', 'cả cụm *the best meal* (RESTRIC)', '… hơn hẳn mọi …'],
      ] }),
      tip('*More* đo **độ** hay đo **lượng**? Dịch thử: “đắt **hơn**” là độ, *more* bám vào tính từ. “**Nhiều** cát **hơn**” là lượng, *more* bám vào danh từ. Câu hỏi này sẽ gặp lại ở *more exciting ideas* trong mục 33.', 'Hơn, hay nhiều hơn?'),

      h('32', 'Mis-diagraming', 'Vẽ cây sai', '125'),
      p('These two trees look neat, and both are wrong. Find out why before you read on.', 'Hai cây dưới đây trông rất gọn, mà cả hai đều sai. Hãy tìm lý do trước khi đọc tiếp.'),
      st(
        { n: '(1)a', ok: false, vi: 'vài người đàn ông', t: "(NP (DET (ART a)) (N'1 (AP (QA few)) (N'2 (headN men))))" },
        { n: '(1)b', ok: false, vi: 'một ít bơ', t: "(NP (DET (ART a)) (N'1 (AP (QA little)) (N'2 (headN butter))))" },
      ),
      ex({ id: 'mis', title: 'Hai cây này sai ở đâu?', short: 'Câu hỏi mục 32', pg: 125, key: 'trang 125', type: 'open', qen: true, items: [
        { q: 'What’s wrong with the diagram of *a few men*?', a: 'Mạo từ *a* chỉ xác định được danh từ đếm được **số ít**. Tách *a* khỏi *few* thì được {*}*a men*.', w: '*A few* phải là **một khối**, một từ hạn định dạng cụm (phrasal determiner), nghĩa là *some* (Burton-Roberts 1997: 180).', st: { t: "(NP (DET (Q a few)) (N' (headN men)))" } },
        { q: 'What’s wrong with the diagram of *a little butter*?', a: 'Mạo từ *a* không đi với danh từ **không đếm được**: {*}*a butter*.', w: '*A little* cũng là một khối, một từ hạn định dạng cụm nghĩa là *some* ‘một ít’. Cả khối ngồi chung ghế DET, không tách *a* ra riêng được.', st: { t: "(NP (DET (Q a little)) (N' (headN butter)))" } },
      ] }),
      more('Phép thử nhanh: bỏ từ ở giữa rồi đọc phần còn lại. *a **few** men* → {*}*a men*: vậy *a few* là một khối. *a **small** man* → *a man* ✓: vậy *a* là mạo từ thật, *small* là tính từ. Coi chừng *a little boy* (cậu bé nhỏ) và *a little butter* (một ít bơ): cùng chữ *a little*, hai cây khác hẳn.', { title: '*A little boy* không giống *a little butter*' }),
      stx({ cap: 'Cùng chữ *little* (cây vẽ thêm)' },
        { vi: 'một cậu bé: *little* là **tính từ**', t: "(NP (DET (ART a)) (N'1 (AP (A little)) (N'2 (headN boy))))" },
        { vi: 'một ít bơ: *a little* là **từ chỉ lượng**', t: "(NP (DET (Q a little)) (N' (headN butter)))" },
      ),
      ex({ id: 'q1', title: 'Tự kiểm tra: đo lượng hay đo độ?', own: extra, type: 'choice', cols: 2, en: 'Is the underlined word a quantifying adjective (QA) or a degree adverb (DEG)?', vi: 'Từ gạch chân là tính từ chỉ lượng (QA) hay trạng từ mức độ (DEG)?', opts: ['QA: lượng', 'DEG: mức độ'], items: [
        { q: '*too <u>much</u> noise* quá nhiều tiếng ồn', a: 0, w: 'Sau nó là danh từ không đếm được *noise*: đo **lượng** tiếng ồn.' },
        { q: '*a <u>much</u> older house* một ngôi nhà cổ hơn nhiều', a: 1, w: 'Sau nó là tính từ so sánh hơn *older*: cho biết cổ hơn **bao nhiêu**.' },
        { q: '*<u>more</u> sugar* thêm đường', a: 0, w: 'Đứng ngay trước danh từ *sugar*. Đây là dạng so sánh hơn của *much*, đo **lượng** đường.' },
        { q: '*a <u>more</u> careful driver* một tài xế cẩn thận hơn', a: 1, w: 'Đo độ cẩn thận. Có *a* + số ít nên không thể là “nhiều tài xế hơn”.' },
        { q: '*<u>much</u> less money* ít tiền hơn nhiều', a: 1, w: '*Much* bổ nghĩa cho *less*; *less* mới là từ đo lượng tiền.' },
        { q: '*<u>many</u> old books* nhiều sách cũ', a: 0, w: '*Many* là bạn cùng nghề của *much*, đi với danh từ đếm được.' },
      ] }),
      fix('Trang 123, chú thích 2: *negative **an** interrogative verbs* → *negative **and** interrogative verbs*.', 123),
      sum(
        ['*Much* + noun = amount. *Much* + comparative or superlative = degree.', '*Much* + danh từ = lượng. *Much* + so sánh hơn, so sánh nhất = mức độ.'],
        ['*A few* and *a little* are single determiners. Never split them.', '*A few* và *a little* là một từ hạn định duy nhất. Đừng tách.'],
      ),
    ],
  });

  /* =============== 33.1–33.2 =============== */
  page({
    id: 'u3-6', nav: '33.1–33.2 Cụm danh từ mơ hồ', short: 'Section 3, mục 33.1–33.2', en: 'Structural ambiguity in noun phrases', vi: 'Cụm danh từ mơ hồ về cấu trúc', pg: '126–134',
    blocks: [
      lead('Same words, same order, two meanings. The secret is in the tree.', 'Cùng những từ ấy, cùng trật tự ấy, mà hai nghĩa. Bí mật nằm ở cái cây.'),
      h('33', 'Structural ambiguity in English noun phrases', 'Tính mơ hồ cấu trúc của cụm danh từ', '126–140'),
      h3('33.1', 'What is a structurally ambiguous noun phrase?', 'Thế nào là cụm danh từ mơ hồ cấu trúc?', '126–128'),
      p('A noun phrase is **structurally ambiguous** when its structure permits more than one interpretation.', 'Một cụm danh từ **mơ hồ về cấu trúc** khi cấu trúc của nó cho phép hiểu theo hơn một cách.'),
      tip('Tiếng Việt cũng có: **Ông già đi nhanh quá.** [Ông già] [đi nhanh quá] là cụ ấy bước nhanh. [Ông] [già đi nhanh quá] là ông ấy xuống sắc nhanh. Từ không đổi, chỉ **chỗ ngắt** đổi. Tiếng Anh cũng vậy: hãy hỏi tính từ đầu tiên **móc vào đâu**, vào từ ngay sau nó hay vào cả khối phía sau.', 'Ngắt ở đâu?'),
      w('two', { title: 'Đổi cách hiểu, cây đổi dạng', sub: 'Chọn một cụm, bấm A rồi B, để ý xem tính từ đầu tiên móc vào nút nào.', items: [
        { s: 'foreign teacher', w: 'a foreign language teacher', r: [
          { en: 'a language teacher who is foreign', vi: 'giáo viên dạy tiếng, là người nước ngoài', t: adjComp(['ART', 'a'], 'foreign', 'language', 'teacher', 'ComN'), say: '*Foreign* móc vào cả khối *language teacher*.' },
          { en: 'a teacher of a foreign language', vi: 'giáo viên dạy ngoại ngữ', t: modNP(['ART', 'a'], 'foreign', 'language', 'teacher'), say: '*Foreign* chỉ móc vào *language*, rồi cả hai mới bổ nghĩa cho *teacher*.' } ] },
        { s: 'old bicycle', w: 'an old girl’s bicycle', r: [
          { en: 'a girl’s bicycle that is old', vi: 'chiếc xe đạp nữ đã cũ', t: adjPoss('an', 'old', 'girl', 'bicycle'), say: '*Old* và *girl’s* lần lượt bổ nghĩa cho *bicycle*.' },
          { en: 'a bicycle for an old girl', vi: 'xe đạp của một cô gái lớn tuổi', t: possNP('an', 'old', 'girl', 'bicycle'), say: '*An old girl* họp thành NP trước, rồi mới thêm *’s*.' } ] },
        { s: 'more ideas', w: 'more exciting ideas', r: [
          { en: 'more ideas that are exciting', vi: 'thêm nhiều ý tưởng thú vị', t: "(NP (DET φ) (N'1 (AP1 (QA:ComparA more)) (N'2 (AP2 (A exciting)) (N'3 (headN ideas)))))", say: '*More* đo **lượng** ý tưởng.' },
          { en: 'ideas that are more exciting', vi: 'những ý tưởng thú vị hơn', t: "(NP (DET φ) (N'1 (AP (DEG:ComparAdv more) (headA exciting)) (N'2 (headN ideas))))", say: '*More* đo **độ** thú vị.' } ] },
      ] }),

      h3('33.1.1', '*Some Japanese print collectors*', 'Người Nhật, hay tranh Nhật?', '126'),
      st(
        { n: '(1)a', en: 'some Japanese collectors of prints', vi: 'một số nhà sưu tập tranh in **người Nhật**. *Japanese* bổ nghĩa cho danh từ ghép *print collectors*.', t: adjComp(['Q', 'some'], 'Japanese', 'print', 'collectors') },
        { n: '(1)b', en: 'some collectors of Japanese prints', vi: 'một số người sưu tập **tranh in Nhật**. *Japanese* bổ nghĩa cho danh từ *print*.', t: "(NP (DET (Q some)) (N'1 (AP1 (ModNP (DET φ) (N'3 (AP2 (A Japanese)) (N'4 (headN2 print))))) (N'2 (headN1 collectors))))" },
      ),
      h3('33.1.2', '*The old Rumanian history teacher*', 'Ai già? Cái gì của Rumani?', '126–127'),
      p('Two adjectives, three readings.', 'Hai tính từ, ba cách hiểu.'),
      st(
        { n: '(2)a', en: 'the old teacher of history who comes from Rumania', vi: 'thầy giáo già dạy sử, người Rumani: **người già, người Rumani**', t: "(NP (DET (ART the)) (N'1 (AP1 (A1 old)) (N'2 (AP2 (A2 Rumanian)) (N'3 (headComN (ModN history) (headN teacher))))))" },
        { n: '(2)b', en: 'the teacher of old Rumanian history', vi: 'giáo viên dạy cổ sử Rumani: **sử cổ, sử Rumani**', t: "(NP (DET (ART the)) (N'1 (AP1 (ModNP (DET φ) (N'3 (AP2 (A1 old)) (N'4 (AP3 (A2 Rumanian)) (N'5 (headN2 history)))))) (N'2 (headN1 teacher))))" },
        { n: '(2)c', en: 'the teacher of Rumanian history who is old', vi: 'thầy giáo già dạy sử Rumani: **người già, sử Rumani**', t: "(NP (DET (ART the)) (N'1 (AP1 (A1 old)) (N'2 (AP2 (ModNP (DET φ) (N'4 (AP3 (A2 Rumanian)) (N'5 (headN2 history))))) (N'3 (headN1 teacher)))))" },
      ),
      h3('33.1.3', '*More exciting ideas*', 'Thêm ý tưởng, hay thú vị hơn?', '128'),
      st(
        { n: '(3)a', en: 'more ideas that are exciting', vi: 'thêm nhiều ý tưởng thú vị. *More* là dạng so sánh hơn của tính từ chỉ lượng *many*, bổ nghĩa cho N’₂ *exciting ideas*.', t: "(NP (DET φ) (N'1 (AP1 (QA:ComparA more)) (N'2 (AP2 (A exciting)) (N'3 (headN ideas)))))" },
        { n: '(3)b', en: 'ideas that are more exciting', vi: 'những ý tưởng thú vị hơn. *More* là trạng từ mức độ so sánh hơn, bổ nghĩa cho tính từ *exciting*.', t: "(NP (DET φ) (N'1 (AP (DEG:ComparAdv more) (headA exciting)) (N'2 (headN ideas))))" },
      ),

      h3('33.2', 'Explain structurally ambiguous noun phrases', 'Giải thích cụm danh từ mơ hồ', '128–134'),
      p('Twelve phrases, two trees each. They follow only three patterns.', 'Mười hai cụm, mỗi cụm hai cây. Tất cả chỉ theo ba khuôn.'),
      tb({ head: ['Khuôn', 'Cách hiểu a: móc xa', 'Cách hiểu b: móc gần', 'Các cụm'], rows: [
        ['tính từ + N₁ + N₂', 'A [N₁ N₂]: tính từ tả **N₂**<br>*a language teacher who is **foreign***', '[A N₁] N₂: tính từ tả **N₁**<br>*a teacher of a **foreign** language*', '1, 7, 8, 9, 10, 11'],
        ['tính từ + N₁*’s* + N₂', 'A [N₁*’s* N₂]: tính từ tả **N₂**', '[A N₁]*’s* N₂: tính từ tả **N₁**', '2, 3, 4, 5, 6'],
        ['*more* + tính từ + N', '*more* [A N]: đo **lượng** N', '[*more* A] N: đo **độ** A', '12'],
      ] }),
      h3('33.2.1', '*A small arms factory*', 'Nhà máy nhỏ, hay súng nhỏ?', '128–129'),
      st(
        { n: '(1)a', en: 'an arms factory that is small', vi: 'một nhà máy vũ khí **quy mô nhỏ**. *Small* bổ nghĩa cho danh từ ghép *arms factory* ‘nơi chế tạo súng, thuốc nổ…’, gồm ModN *arms* và headN *factory*.', t: adjComp(['ART', 'a'], 'small', 'arms', 'factory') },
        { n: '(1)b', en: 'a factory for small arms', vi: 'một nhà máy làm **vũ khí cầm tay**. *Small arms* là danh từ ghép nghĩa là ‘vũ khí đủ nhẹ để cầm tay’, gồm A *small* và headN *arms*.', t: "(NP (DET (ART a)) (N'1 (AP (ModNP (DET φ) (N'3 (headComN (A small) (headN arms))))) (N'2 (headN factory))))" },
      ),
      h3('33.2.2', '*An old girl’s bicycle*', 'Xe cũ, hay cô gái già?', '129'),
      st(
        { n: '(2)a', en: 'a girl’s bicycle that is old', vi: 'một chiếc xe đạp nữ **đã cũ**. Tính từ *old* và danh từ sở hữu *girl’s* đều bổ nghĩa cho *bicycle*.', t: adjPoss('an', 'old', 'girl', 'bicycle') },
        { n: '(2)b', en: 'a bicycle for an old girl', vi: 'xe đạp của **một cô gái lớn tuổi**. *Old* bổ nghĩa cho *girl*, trung tâm của cụm danh từ sở hữu *an old girl’s*.', t: possNP('an', 'old', 'girl', 'bicycle') },
      ),
      h3('33.2.3', '*The world women’s congress*', 'Đại hội thế giới, hay phụ nữ thế giới?', '130'),
      st(
        { n: '(3)a', en: 'the women’s congress of the world', vi: 'đại hội phụ nữ **của thế giới**', t: "(NP (DET (ART the)) (N'1 (AP1 (ModN world)) (N'2 (AP2 (PossCommN women's)) (N'3 (headN congress)))))" },
        { n: '(3)b', en: 'the congress of world women', vi: 'đại hội của **phụ nữ thế giới**', t: "(NP1 (DET1 (PossNP (NP2 (DET2 (ART the)) (N'2 (headComN (ModN world) (headN2 women)))) (PossMarker 's))) (N'1 (headN1 congress)))" },
      ),
      h3('33.2.4', '*A nice man’s fur coat*', 'Áo đẹp, hay người tử tế?', '130'),
      st(
        { n: '(4)a', en: 'a man’s fur coat that is nice', vi: 'một chiếc áo lông nam **đẹp**', t: "(NP (DET (ART a)) (N'1 (AP1 (A nice)) (N'2 (AP2 (PossCommN man's)) (N'3 (headComN (ModN fur) (headN coat))))))" },
        { n: '(4)b', en: 'a fur coat of a nice man', vi: 'áo lông của một **người đàn ông tử tế**', t: "(NP1 (DET1 (PossNP (NP2 (DET2 (ART a)) (N'2 (AP (A nice)) (N'3 (headN2 man)))) (PossMarker 's))) (N'1 (headComN (ModN fur) (headN1 coat))))" },
      ),
      h3('33.2.5', '*A large woman’s garment*', 'Áo rộng, hay người to?', '131'),
      st(
        { n: '(5)a', en: 'a woman’s garment that is large', vi: 'một món đồ nữ **cỡ rộng**', t: adjPoss('a', 'large', 'woman', 'garment') },
        { n: '(5)b', en: 'a garment for a large woman', vi: 'quần áo cho **phụ nữ to người**', t: possNP('a', 'large', 'woman', 'garment') },
      ),
      h3('33.2.6', '*An advanced learner’s dictionary*', 'Từ điển nâng cao, hay người học giỏi?', '131'),
      st(
        { n: '(6)a', en: 'an advanced dictionary for learners', vi: 'một cuốn **từ điển nâng cao** cho người học', t: adjPoss('an', 'advanced', 'learner', 'dictionary') },
        { n: '(6)b', en: 'a dictionary for an advanced learner', vi: 'từ điển cho **người học trình độ cao**', t: possNP('an', 'advanced', 'learner', 'dictionary') },
      ),
      h3('33.2.7', '*A camel’s hair brush*', 'Cái bàn chải, hay một lần chải?', '132'),
      p('Here even the word *brush* has two senses: a tool with bristles, or the act of brushing.', 'Ở đây chính từ *brush* cũng có hai nghĩa: dụng cụ có lông cứng, hoặc một lần chải.'),
      st(
        { n: '(7)a', en: 'an implement with bristles used to brush, scrub, clean or tidy a camel’s hair', vi: '**cái bàn chải** dùng để chải lông lạc đà', t: "(NP (DET (ART a)) (N'1 (AP (PossCommN camel's)) (N'2 (headComN (ModN hair) (headN brush)))))" },
        { n: '(7)b', en: 'an act of brushing, scrubbing, cleaning or tidying the hair of a camel', vi: '**một lần chải** bộ lông của con lạc đà', t: "(NP (DET1 (ART a)) (N'1 (AP (ModNP (DET2 φ) (N'3 (PossCommN camel's) (headN2 hair)))) (N'2 (headN1 brush))))" },
      ),
      more('Ngoài đời, *a camel-hair brush* (cũng gọi *camel’s hair brush*) thường là **cọ vẽ lông mềm**, và thường làm bằng lông **sóc**, không phải lông lạc đà. Đó là cách hiểu thứ ba, không có trong sách.', { title: 'Cọ “lông lạc đà” làm bằng lông gì?', src: '[Wikipedia, “Camel-hair brush”](https://en.wikipedia.org/wiki/Camel-hair_brush); [Dictionary.com, mục *camel hair*](https://www.dictionary.com/browse/camel-hair)' }),
      h3('33.2.8', '*That greasy kid stuff*', 'Đồ nhờn, hay lũ trẻ lem nhem?', '132'),
      st(
        { n: '(8)a', en: 'that kid stuff which is greasy', vi: 'cái thứ đồ trẻ con **nhờn dầu** ấy', t: adjComp(['DEM', 'that'], 'greasy', 'kid', 'stuff') },
        { n: '(8)b', en: 'that stuff for greasy kids', vi: 'cái thứ dành cho **lũ trẻ lem nhem** ấy', t: modNP(['DEM', 'that'], 'greasy', 'kid', 'stuff') },
      ),
      h3('33.2.9', '*The basic book service*', 'Dịch vụ cơ bản, hay sách cơ bản?', '133'),
      st(
        { n: '(9)a', en: 'the book service that is basic', vi: '**dịch vụ** sách ở mức **cơ bản**', t: adjComp(['ART', 'the'], 'basic', 'book', 'service', 'ComN') },
        { n: '(9)b', en: 'the service for basic books', vi: 'dịch vụ về **sách cơ bản**', t: modNP(['ART', 'the'], 'basic', 'book', 'service') },
      ),
      h3('33.2.10', '*A foreign language teacher*', 'Thầy nước ngoài, hay tiếng nước ngoài?', '133'),
      st(
        { n: '(10)a', en: 'a language teacher who is foreign', vi: 'giáo viên dạy tiếng, **người nước ngoài**', t: adjComp(['ART', 'a'], 'foreign', 'language', 'teacher', 'ComN') },
        { n: '(10)b', en: 'a teacher of a foreign language', vi: 'giáo viên dạy **ngoại ngữ**', t: modNP(['ART', 'a'], 'foreign', 'language', 'teacher') },
      ),
      h3('33.2.11', '*An old car enthusiast*', 'Người già, hay xe cổ?', '134'),
      st(
        { n: '(11)a', en: 'a car enthusiast who is old', vi: 'một **người** mê xe **đã già**', t: adjComp(['ART', 'an'], 'old', 'car', 'enthusiast', 'ComN') },
        { n: '(11)b', en: 'an enthusiast about old cars', vi: 'một người mê **xe cổ**', t: modNP(['ART', 'an'], 'old', 'car', 'enthusiast') },
      ),
      h3('33.2.12', '*More ferocious curries*', 'Thêm món, hay cay thêm?', '134'),
      st(
        { n: '(12)a', en: 'more curries that are ferocious', vi: '**thêm nhiều** món cà ri cay xé. *More* là so sánh hơn của *many*, bổ nghĩa cho N’₂ *ferocious curries*.', t: "(NP (DET φ) (N'1 (AP1 (QA:ComparA more)) (N'2 (AP2 (A ferocious)) (N'3 (headN curries)))))" },
        { n: '(12)b', en: 'curries that are more ferocious', vi: 'những món cà ri **cay hơn**. *More* là trạng từ mức độ, bổ nghĩa cho *ferocious*.', t: "(NP (DET φ) (N'1 (AP (DEG:ComparAdv more) (headA ferocious)) (N'2 (headN curries))))" },
      ),
      tip('Muốn hết mơ hồ, viết lại bằng **giới từ** hoặc **mệnh đề**: *a teacher **of** a foreign language*, *a language teacher **who is** foreign*. Đó cũng chính là câu trả lời mẫu cho dạng đề “Explain the ambiguity”: hai lời diễn giải cộng hai cây.', 'Cách trả lời đề thi'),

      ex({ id: 'q1', title: 'Tự kiểm tra: tính từ móc vào đâu?', own: extra, type: 'choice', cols: 2, en: 'In the reading given, what does the first adjective modify?', vi: 'Theo cách hiểu cho sẵn, tính từ đầu tiên bổ nghĩa cho cái gì?', opts: ['danh từ thứ nhất', 'danh từ thứ hai (cả khối)'], items: [
        { q: '*an old car enthusiast* = người mê xe cổ', a: 0, w: '*[old car] enthusiast*: *old* tả *car*, xe thì cổ. Người mê xe có thể còn rất trẻ.' },
        { q: '*a large woman’s garment* = món đồ nữ cỡ rộng', a: 1, w: '*large [woman’s garment]*: *large* tả *garment*. Món đồ rộng, không phải người phụ nữ to.' },
        { q: '*the basic book service* = dịch vụ về sách cơ bản', a: 0, w: '*[basic book] service*: *basic* tả *book*. Sách ở mức cơ bản; dịch vụ thì không nhất thiết.' },
        { q: '*a nice man’s fur coat* = áo lông của người đàn ông tử tế', a: 0, w: '*[a nice man]’s fur coat*: *nice* tả *man*. Người thì tử tế, còn áo đẹp hay không thì chưa biết.' },
        { q: '*a small arms factory* = nhà máy vũ khí quy mô nhỏ', a: 1, w: '*small [arms factory]*: nhà máy thì nhỏ. Ghép kiểu *[small arms] factory* lại ra nhà máy làm vũ khí hạng nhẹ.' },
        { q: '*some Japanese print collectors* = nhà sưu tập tranh in người Nhật', a: 1, w: '*Japanese [print collectors]*: người sưu tập là người Nhật. Ghép kiểu *[Japanese print] collectors* lại ra người sưu tập tranh in Nhật.' },
      ] }),
      ex({ id: 'q2', title: 'Tự kiểm tra: giải thích bốn cụm mới', own: extra, type: 'open', cols: 2, qen: true, en: 'Give two paraphrases for each phrase.', vi: 'Diễn giải mỗi cụm theo hai cách. Mũi tên trong đáp án chỉ về trung tâm.', items: [
        { q: '*a French literature student*', a: '*a literature student who is French* · *a student of French literature*', w: `Sinh viên văn học, người Pháp: ${C('[a > [French > [literature > student]]]')}<br>Sinh viên ngành văn học Pháp: ${C('[a > [[French > literature] > student]]')}` },
        { q: '*small children’s shoes*', a: '*children’s shoes that are small* · *shoes for small children*', w: `Giày trẻ em cỡ nhỏ: ${C('[small > [children’s > shoes]]')}<br>Giày cho trẻ nhỏ: ${C('[[small > children’s] > shoes]')}` },
        { q: '*more interesting books*', a: '*more books that are interesting* · *books that are more interesting*', w: `Thêm nhiều sách hay: ${C('[more > [interesting > books]]')}<br>Những cuốn sách hay hơn: ${C('[[more > interesting] > books]')}` },
        { q: '*a heavy metal fan*', a: '*a metal fan that is heavy* · *a fan of heavy metal*', w: `Một cái quạt kim loại nặng: ${C('[a > [heavy > [metal > fan]]]')}<br>Một người mê nhạc heavy metal: ${C('[a > [[heavy > metal] > fan]]')}<br>Ở đây *fan* cũng có hai nghĩa, giống *brush* ở 33.2.7.` },
      ] }),
      fix('Trang 129, cây (2)b: nhãn của *girl* in là *headN*; các cây cùng loại ở trang 130–131 ghi *headN₂*, ở đây dùng thống nhất. Trang 131, cây (6)b thiếu nhãn *ART* dưới DET. Trang 133: mục *32.2.10* phải là *33.2.10*.<br>*Rumanian* là cách viết cũ; nay thường viết *Romanian*.', '129–133'),
      sum(
        ['Structurally ambiguous = one string of words, more than one tree.', 'Mơ hồ cấu trúc = một chuỗi từ, hơn một cây.'],
        ['Ask what the first adjective hooks on to: the next word, or the whole block.', 'Hỏi tính từ đầu tiên móc vào đâu: từ kế bên, hay cả khối.'],
        ['Answer with two paraphrases and two trees.', 'Trả lời bằng hai lời diễn giải và hai cây.'],
      ),
    ],
  });

  /* =============== 33.3–33.4 =============== */
  page({
    id: 'u3-7', nav: '33.3–33.4 Khử mơ hồ cụm danh từ', short: 'Section 3, mục 33.3–33.4', en: 'Disambiguating noun phrases', vi: 'Khử mơ hồ trong cụm danh từ', pg: '134–140',
    blocks: [
      lead('When two modifiers queue up after a noun, small signals show who belongs to whom.', 'Khi hai phần bổ nghĩa xếp hàng sau một danh từ, vài tín hiệu nhỏ cho biết ai là của ai.'),
      h3('33.3', 'Five signals that remove ambiguity', 'Năm tín hiệu khử mơ hồ', '134–138'),
      p('Two or more modifying groups after a head noun bring the danger of structural ambiguity. English has at least five common ways out (Stageberg 1965: 167–168).', 'Hai nhóm bổ nghĩa trở lên đứng sau danh từ trung tâm là có nguy cơ mơ hồ. Tiếng Anh có ít nhất năm lối thoát thường gặp (Stageberg 1965: 167–168).'),
      tb({ head: ['Tín hiệu', 'Công cụ', 'Ví dụ'], rows: [
        ['1. Giống<br><i lang="en">gender</i>', '*its / his / her*', '*the dog on the porch with (**its, his**) battered look*'],
        ['2. Người hay vật<br><i lang="en">person–thing</i>', '*who / which*', '*the young calf of the boy (**who, which**) was standing near the gate*'],
        ['3. Số<br><i lang="en">number</i>', '*was / were*', '*the rooms of the house which (**were, was**) dirty*'],
        ['4. Vị trí<br><i lang="en">position</i>', 'đặt sát danh từ', '*a dispute **at the courthouse** **on drinking***'],
        ['5. Đẳng lập<br><i lang="en">co-ordination</i>', '*that … **and** that …*', '*a second-hand car **that** he later traded for a motorcycle **and that** he loved to tinker with*'],
      ] }),
      h3('①', 'Gender', 'Giống: *its* hay *his*', '135'),
      stx({ cap: 'Cái nhìn, cái vẻ tơi tả ấy là của ai?' },
        { n: '(1)a', en: 'its = the porch’s', vi: 'con chó trên cái hiên nhà **trông tơi tả**. *Its* chỉ *the porch*, nên PP₂ nằm trong NP₃.', t: "(NP1 (NP2 (DET1 (ART1 the)) (N'1 (headN1 dog))) (AP1 (PP1 (P1 on) (NP3 (NP4 (DET2 (ART2 the)) (N'2 (headN2 porch))) (AP2 (PP2 (P2 with) (NP5^ its battered look)))))))" },
        { n: '(1)b', en: 'his = the dog’s', vi: '**con chó tơi tả** ở trên hiên. *His* chỉ *the dog* (chó đực), nên PP₁ bổ nghĩa cho cả *the dog on the porch*.', t: "(NP1 (NP2 (NP3 (DET (ART the)) (N' (headN dog))) (AP2 (PP2^ on the porch))) (AP1 (PP1^ with his battered look)))" },
      ),
      h3('②', 'Person or thing', 'Người hay vật: *who* hay *which*', '136'),
      stx({ cap: 'Ai đang đứng gần cổng?' },
        { n: '(2)a', en: 'who = the boy', vi: 'con bê của **cậu bé đang đứng gần cổng**', t: "(NP1 (NP2 (DET (ART the)) (N'1 (AP2 (A young)) (N'2 (headN1 calf)))) (AP1 (PP (P of) (NP3 (NP4 (DET (ART the)) (N'1 (headN2 boy))) (SubACl^ who was standing near the gate)))))" },
        { n: '(2)b', en: 'which = the calf', vi: '**con bê** của cậu bé, **con bê đang đứng gần cổng**', t: "(NP1 (NP2 (NP3 (DET1 (ART1 the)) (N'1 (AP (A young)) (N'2 (headN1 calf)))) (AP2 (PP^ of the boy))) (AP1 (SubACl^ which was standing near the gate)))" },
      ),
      h3('③', 'Number', 'Số: *were* hay *was*', '136–137'),
      stx({ cap: 'Cái gì bẩn?' },
        { n: '(3)a', en: 'were = the rooms', vi: '**các căn phòng** của ngôi nhà, **phòng bẩn**', t: "(NP1 (NP2 (NP3 (DET (ART the)) (N' (headN rooms))) (AP (PP^ of the house))) (SubACl^ which were dirty))" },
        { n: '(3)b', en: 'was = the house', vi: 'các căn phòng của **ngôi nhà bẩn**', t: "(NP1 (NP2 (DET1 (ART1 the)) (N' (headN1 rooms))) (AP (PP (P of) (NP3 (NP4 (DET2 (ART2 the)) (N' (headN2 house))) (SubACl^ which was dirty)))))" },
      ),
      h3('④', 'Position', 'Vị trí', '137'),
      stx({ cap: 'Tranh cãi ở toà án, hay uống rượu ở toà án?' },
        { n: '(4)a', vi: 'cuộc tranh cãi **ở toà án**, về chuyện uống rượu. Đặt *at the courthouse* sát *dispute* thì **hết mơ hồ**.', t: "(NP1 (NP2 (NP3 (DET (ART a)) (N' (headN dispute))) (AP2 (PP2^ at the courthouse))) (AP1 (PP1^ on drinking)))" },
        { n: '(4)b', vi: 'cuộc **tranh cãi** về chuyện uống rượu, diễn ra **ở toà án**', t: "(NP1 (NP2 (NP3 (DET (ART a)) (N' (headN dispute))) (AP2 (PP2^ on drinking))) (AP1 (PP1^ at the courthouse)))" },
        { n: '(4)b’', vi: 'cuộc tranh cãi về chuyện **uống rượu ở toà án**. Cùng chuỗi từ với (4)b: đây là chỗ mơ hồ.', t: "(NP1 (NP2 (DET (ART a)) (N' (headN dispute))) (AP (PP1 (P on) (NP2 (headGer drinking) (AdvP (PP2^ at the courthouse))))))" },
      ),
      h3('⑤', 'Co-ordination', 'Nối đẳng lập', '138'),
      p('Repeating *that* or *which* after *and* shows that both clauses belong to the same noun, *car*. Without *and*, the last clause belongs to *motorcycle*.', 'Lặp lại *that* hoặc *which* sau *and* là báo rằng cả hai mệnh đề cùng thuộc một danh từ, *car*. Không có *and* thì mệnh đề cuối là của *motorcycle*.'),
      stx({ cap: 'Anh ấy thích mày mò cái gì?', cls: 'one' },
        { n: '(5)a', en: 'he loved to tinker with the car', vi: 'chiếc **xe hơi** cũ mà sau này anh ấy đổi lấy xe máy và mà anh ấy rất thích mày mò', t: "(NP1 (NP2 (DET (ART a)) (N'1 (AP (ComA second-hand)) (N'2 (headN car)))) (SubACl1 (SubACl2^ that he later traded for a motorcycle) (~Conj and) (SubACl3^ that he loved to tinker with)))", rows: [['(5)a’', 'a|second-hand|car|which he later traded for a motorcycle|and|which he loved to tinker with', 'cùng nghĩa, dùng *which* thay *that*']] },
        { n: '(5)b', en: 'he loved to tinker with the motorcycle', vi: 'chiếc xe hơi cũ mà sau này anh ấy đổi lấy một chiếc **xe máy anh ấy rất thích mày mò**', t: "(NP1 (NP2 (DET (ART a)) (N'1 (AP (ComA second-hand)) (N'2 (headN car)))) (SubACl^ that he later traded for a motorcycle which he loved to tinker with))" },
        { n: '(6)', en: '[that he later traded] for a motorcycle which he loved to tinker with', vi: 'Mở tam giác của (5)b ra: *which he loved to tinker with* nằm trong NP₁, cạnh *a motorcycle*.', t: "(PP (P for) (NP1 (NP2 (DET (ART a)) (N'1 (headN motorcycle))) (SubACl^ which he loved to tinker with)))" },
      ),
      tip('Nhớ năm tín hiệu bằng một câu: **Giống – Người – Số – Chỗ – Nối**. Ba cái đầu là **giấy tờ tuỳ thân** (nam hay nữ, người hay vật, một hay nhiều): phần bổ nghĩa phải khớp giấy tờ với danh từ của nó. Hai cái sau là **chỗ ngồi**: ngồi sát ai, nắm tay ai.', 'Kiểm tra giấy tờ, xem chỗ ngồi'),
      ex({ id: 'q1', title: 'Tự kiểm tra: phần cuối là của ai?', own: extra, type: 'choice', cols: 2, en: 'Which noun does the last part belong to, and which signal tells you?', vi: 'Phần gạch chân thuộc về danh từ nào? Tín hiệu nào cho biết?', items: [
        { q: '*the owner of the dog <u>which was barking</u>*', o: ['người chủ', 'con chó'], a: 1, w: '*Which* chỉ vật: con chó đang sủa. Đổi thành *who* thì người chủ sủa!' },
        { q: '*the roof of the houses <u>that was damaged</u>*', o: ['mái nhà', 'những ngôi nhà'], a: 0, w: '*Was* số ít, khớp với *the roof*. Nếu những ngôi nhà bị hư thì phải là *were*.' },
        { q: '*the daughter of the king <u>with her crown</u>*', o: ['công chúa', 'nhà vua'], a: 0, w: '*Her* chỉ nữ, khớp với *the daughter*. Nếu là vương miện của nhà vua thì phải là *his*. Đây là tín hiệu **giống**.' },
        { q: '*the box of chocolates <u>that were melting</u>*', o: ['cái hộp', 'những viên sô-cô-la'], a: 1, w: '*Were* số nhiều, khớp với *chocolates*. Nếu cái hộp bị chảy thì phải là *was*.' },
        { q: '*a letter that I wrote to a friend <u>and that I never sent</u>*', o: ['lá thư', 'người bạn'], a: 0, w: '*And that* nối với *that I wrote*: cả hai cùng thuộc *a letter*.' },
        { q: '*a talk in the library <u>on noise</u>*', o: ['buổi nói chuyện', 'thư viện'], a: 0, w: '*A talk on noise*. Đảo lại thành *a talk on noise in the library* thì mơ hồ: nói chuyện ở thư viện, hay tiếng ồn ở thư viện?' },
      ] }),

      h3('33.4', 'Looks ambiguous, but is not', 'Trông mơ hồ mà không mơ hồ', '138–140'),
      p('Sometimes grammar allows two trees, but meaning rules one of them out.', 'Có khi ngữ pháp cho phép hai cây, nhưng nghĩa đã loại mất một.'),
      ex({ id: 'non', title: 'Ba cụm này có mơ hồ không?', short: 'Bài tập mục 33.4', pg: '138–140', key: 'trang 139–140', type: 'open', qen: true, en: 'Are the following noun phrases structurally non-ambiguous? How do you account for this?', vi: 'Các cụm danh từ sau có phải là **không** mơ hồ về cấu trúc không? Giải thích vì sao.', note: 'Đáp án chung: đúng, cả ba đều **không mơ hồ**. Mỗi cụm chỉ có một cách hiểu.', items: [
        { q: '*young car salesmen*', a: 'Không mơ hồ: *young* chỉ bổ nghĩa cho khối có *salesmen* làm trung tâm.', w: '**Người** thì trẻ được, **vật** thì không. *Young* không đi với *car* được, nên không lập thành cụm với *car*. Nghĩa: những người bán xe còn trẻ.', st: { t: "(NP (DET φ) (N'1 (AP (A young)) (N'2 (headComN1 (ModN car) (headComN2 salesmen)))))" } },
        { q: '*second-hand car salesmen*', a: 'Không mơ hồ: *second-hand* chỉ bổ nghĩa cho *car*.', w: 'Ngược lại, **vật** thì “đã qua sử dụng” được, **người** thì không. *Second-hand* phải lập thành cụm với *car*. Nghĩa: những người bán xe cũ.', st: { t: "(NP (DET φ) (N'1 (AP (ModNP (DET φ) (N'3 (AP (A second-hand)) (N'4 (headN car))))) (N'2 (headComN salesmen))))" } },
        { q: '*some beautiful print collectors*', a: 'Không mơ hồ: hiểu là *some beautiful collectors of prints*, không phải *some collectors of beautiful prints*.', w: 'Theo Burton-Roberts (1997: 164), ít nhất là với ông, *print* khi đã đứng làm từ bổ nghĩa thì không nhận thêm *beautiful* bổ nghĩa cho nó. Nghĩa: một số nhà sưu tập tranh in xinh đẹp. So với *some Japanese print collectors* ở 33.1.1: *Japanese print* là một loại tranh có tên hẳn hoi, còn *beautiful print* thì không.', st: { t: adjComp(['Q', 'some'], 'beautiful', 'print', 'collectors') } },
      ] }),
      ex({ id: 'q2', title: 'Tự kiểm tra: mơ hồ hay không?', own: extra, type: 'choice', cols: 2, opts: ['Mơ hồ', 'Không mơ hồ'], en: 'Ambiguous or not?', vi: 'Cụm này có mơ hồ về cấu trúc không?', items: [
        { q: '*hungry bus drivers*', a: 1, w: '‘những bác tài xe buýt đang đói’. Người đói được, xe buýt thì không: *hungry [bus drivers]*.' },
        { q: '*an Italian art dealer*', a: 0, w: 'Người Ý buôn tranh, *Italian [art dealer]*, hoặc người buôn tranh Ý, *[Italian art] dealer*. Cả hai đều hợp lý.' },
        { q: '*a tropical fruit seller*', a: 1, w: '‘người bán trái cây nhiệt đới’. Trái cây có loại nhiệt đới, người bán thì không: *[tropical fruit] seller*.' },
        { q: '*a cheap hotel guide*', a: 0, w: 'Cuốn sách rẻ tiền, viết về khách sạn: *cheap [hotel guide]*. Hoặc cuốn sách chỉ viết về các khách sạn rẻ: *[cheap hotel] guide*.' },
      ] }),
      fix('Trang 137, cây (3)b: nút trên cùng in *NP*, đúng ra là *NP₁* vì bên trong có NP₂. Trang 138: câu hỏi in *Are … STRUCTURALLY NON-AMBIGUOUS? If **not**, how do you account for this?*, còn đáp án lại xác nhận là chúng **không** mơ hồ; ở đây bỏ chữ *if not* cho khớp.<br>Trang 136: ở (2)b mệnh đề quan hệ nằm dưới nhãn AP₁, ở (3)a thì gắn thẳng vào NP₁. Hai cách vẽ có cùng ý nghĩa.', '136–138'),
      sum(
        ['Five signals: gender, person or thing, number, position, co-ordination.', 'Năm tín hiệu: giống, người hay vật, số, vị trí, nối đẳng lập.'],
        ['The attachment point in the tree is the meaning.', 'Điểm gắn trên cây chính là nghĩa.'],
        ['Meaning can block a tree that grammar allows.', 'Nghĩa có thể chặn một cây mà ngữ pháp cho phép.'],
      ),
    ],
  });
})();
