/* Thiết kế, lớp học và báo cáo · chương 6–10 */
(function () {
  const { chapter, rows } = LX.store.research;
  const { lead, p, h, ul, eq, html, nm } = LX.B;

  // Cùng dữ liệu giả định dùng cho biểu đồ chương 6 và bảng đối chiếu chương 9.
  const pairs = [['A', 6, 3], ['B', 5, 5], ['C', 7, 4], ['D', 6, 4]];
  const mean = i => pairs.reduce((s, r) => s + r[i], 0) / pairs.length;
  const bars = ([id, before, planned]) => `<div class="pause-row"><b>${id}</b>
    <div>${[before, planned].map((v,i) => `<div class="pause-bar"><span>${i ? 30 : 0} s</span><i style="width:calc((100% - 4.3rem) * ${v/7})"></i><strong>${v}</strong></div>`).join('')}</div></div>`;
  const chart = html(`<figure class="pause-chart">
    <figcaption>${LX.bi('**Silent pauses per minute** · Simulated data', '**Số khoảng lặng mỗi phút** · Dữ liệu giả định')}</figcaption>
    ${bars([nm('Mean', 'Trung bình'), mean(1), mean(2)])}
    <details><summary>${nm('Compare the four speakers', 'So sánh bốn người nói')}</summary>${pairs.map(bars).join('')}</details></figure>`);

  chapter(6, [
    lead('How much does planning change the number of pauses? A quantitative design specifies what to measure, what to compare and which alternative explanations to check.',
      'Chuẩn bị làm thay đổi số lần ngừng nói bao nhiêu? Thiết kế định lượng xác định đại lượng đo, đối tượng so sánh và những cách giải thích khác cần kiểm tra.'),
    h('6.1–4', 'Make a fair comparison', 'So sánh công bằng', '257–268'),
    p('In this example each learner tells two comparable picture stories, once with **0 seconds** and once with **30 seconds** to plan. Match vocabulary, difficulty, instructions, speaking time and recording conditions.',
      'Trong ví dụ này, mỗi người kể hai truyện tranh tương đương, một lần **nói ngay**, một lần **chuẩn bị 30 giây**. Cân đối từ vựng, độ khó, hướng dẫn, thời gian nói và điều kiện ghi âm.'),
    eq('0 s → 30 s  /  30 s → 0 s', 'Nói ngay → chuẩn bị  /  Chuẩn bị → nói ngay'),
    p('**Counterbalance** the order so practice or fatigue does not always favor one condition. Also rotate which story gets planning time. A different story for each condition in a fixed order would confound story and treatment.',
      '**Đối cân thứ tự** để luyện tập hoặc mệt mỏi không luôn thiên về một điều kiện. Luân phiên cả truyện được chuẩn bị. Nếu luôn cho chuẩn bị cùng một truyện, khó tách ảnh hưởng của truyện khỏi can thiệp.'),
    h('6.5', 'Which design fits?', 'Chọn thiết kế nào?', '268–282'),
    rows(
      ['Correlational', 'Tương quan', 'Observe whether habitual practice and fluency vary together. Motivation could affect both. Association alone cannot establish causation.', 'Xem mức luyện tập thường ngày và độ trôi chảy có cùng biến thiên không. Động lực có thể ảnh hưởng cả hai. Chỉ tương quan thì chưa suy ra nhân quả.'],
      ['Experiment', 'Thực nghiệm', 'Randomly assign learners to conditions. Compare two treatments, or compare a treatment with a control receiving no target treatment.', 'Phân ngẫu nhiên người học vào các điều kiện. So hai cách can thiệp hoặc so với nhóm đối chứng không nhận can thiệp đang xét.'],
      ['Quasi-experiment', 'Bán thực nghiệm', 'Apply different treatments to existing classes without random assignment. Check baseline differences, teacher and timetable. Sampling determines who enters, assignment determines who gets what.', 'Can thiệp khác nhau ở các lớp có sẵn mà không phân nhóm ngẫu nhiên. Kiểm tra đầu vào, giáo viên và lịch học. Chọn mẫu quyết định ai tham gia, phân nhóm quyết định ai nhận gì.'],
      ['Pretest and posttest', 'Đo trước và sau', 'Compare changes across groups. Add a delayed test for retention. A posttest-only design avoids pretest sensitization but lacks an initial measure.', 'So mức thay đổi giữa các nhóm. Thêm lần đo muộn để xem khả năng duy trì. Chỉ đo sau tránh tác động của lần đo trước nhưng thiếu mốc ban đầu.'],
      ['Repeated measures', 'Đo lặp', 'Each learner contributes multiple scores. Keep observations paired by learner, as in the story task.', 'Mỗi người có nhiều điểm đo. Giữ đúng cặp số đo của từng người như trong nhiệm vụ kể chuyện.'],
      ['Factorial', 'Đa nhân tố', 'Cross planning time with story difficulty. A main effect averages across the other factor. An interaction means the planning effect depends on difficulty.', 'Kết hợp thời gian chuẩn bị với độ khó. Hiệu ứng chính tính trung bình qua các mức của yếu tố kia. Có tương tác khi tác động của chuẩn bị phụ thuộc độ khó.'],
      ['Time series and one-shot', 'Chuỗi thời gian và đo một lần', 'Repeated observations around a change show trends. A single observation can describe performance but cannot show individual growth.', 'Đo nhiều lần trước và sau một thay đổi giúp thấy xu hướng. Đo một lần mô tả kết quả tại thời điểm đó nhưng không cho thấy tiến bộ cá nhân.'],
      ['Research synthesis', 'Tổng hợp nghiên cứu', 'Set inclusion rules and compare studies systematically. Meta-analysis combines comparable effect sizes and examines variation across studies.', 'Đặt tiêu chí chọn và đối chiếu có hệ thống. Phân tích gộp kết hợp các cỡ hiệu ứng tương thích và xem xét sự khác biệt giữa nghiên cứu.']),
    h('', 'Read the data', 'Đọc số liệu minh họa'),
    p('Count silent gaps of at least half a second between words and divide by minutes of speech, including pauses. For example, 9 gaps in 90 seconds gives 6 per minute.',
      'Đếm khoảng lặng từ nửa giây giữa các từ, chia cho số phút nói tính cả khoảng ngừng. Ví dụ, 9 lần trong 90 giây tương ứng 6 lần mỗi phút.'),
    chart,
    p('Subtract the no-planning rate from the planning rate for each speaker. Differences are −3, 0, −3 and −2. The mean difference is **−2 pauses per minute**. B shows no change. Four invented cases illustrate calculation only.',
      'Với từng người, lấy tần suất khi chuẩn bị trừ tần suất khi nói ngay. Chênh lệch là −3, 0, −3 và −2. Trung bình **giảm 2 lần ngừng mỗi phút**. B không đổi. Bốn trường hợp giả định này chỉ minh họa phép tính.'),
    p('In a real report, show sample size, spread, effect size and uncertainty. For paired observations, analyze within-person differences. [Explore why B differs](#research-ch9).',
      'Khi báo cáo thực tế, nêu cỡ mẫu, độ phân tán, cỡ hiệu ứng và độ bất định. Với số đo theo cặp, phân tích chênh lệch trong từng người. [Tìm hiểu vì sao B khác](#research-ch9).'),
    p('**From the book.** Gass (1994) compared the same learners’ judgments of relative clauses one week apart to assess consistency.',
      '**Ví dụ trong sách.** Gass (1994) so sánh đánh giá mệnh đề quan hệ của cùng người học ở hai lần cách nhau một tuần để xem mức nhất quán.', '274'),
  ], ['Everyone speaks without planning first. What could mimic a planning benefit?', 'Tất cả đều nói ngay ở lượt đầu. Điều gì có thể khiến ta tưởng chuẩn bị có lợi?'],
  [['Practice on the first task', 'Luyện tập ở lượt đầu'], ['Random sampling', 'Chọn mẫu ngẫu nhiên']], 0,
  ['The second performance may improve through familiarity. Rotate the order across learners.', 'Lần hai có thể tốt hơn vì đã quen nhiệm vụ. Hãy đảo thứ tự giữa người học.']);

  chapter(7, [
    lead('What did learners do with 30 seconds? Qualitative research explores meaning and process in context. Start with the learner’s account and check it against what happened.',
      'Người học đã làm gì trong 30 giây? Nghiên cứu định tính tìm hiểu ý nghĩa và quá trình trong bối cảnh cụ thể. Bắt đầu từ lời người học và đối chiếu với diễn biến thực tế.'),
    h('7.1', 'Whose perspective?', 'Góc nhìn của ai?', '298–303'),
    p('An **emic** account uses participants’ own categories. An **etic** account uses an analyst’s framework. A teacher may hear hesitation while a learner describes choosing a more precise word. Record both and reflect on how your role shapes the interview.',
      'Góc nhìn **người trong cuộc** dùng cách phân loại của người tham gia. Góc nhìn **từ bên ngoài** dùng khung phân tích của nhà nghiên cứu. Giáo viên nghe thấy sự ngập ngừng, còn người học kể mình đang chọn từ chính xác hơn. Ghi cả hai và tự xem vai trò của mình ảnh hưởng cuộc phỏng vấn ra sao.'),
    h('7.2', 'Design and data sources', 'Thiết kế và nguồn dữ liệu', '303–319'),
    rows(
      ['Ethnography', 'Dân tộc học', 'Spend time with a group to learn its practices and shared meanings. When does this class treat silence as polite? Access and trust take time.', 'Gắn bó với nhóm để hiểu tập quán và ý nghĩa chung. Khi nào lớp này coi im lặng là lịch sự? Cần thời gian tiếp cận và tạo niềm tin.'],
      ['Case study', 'Nghiên cứu trường hợp', 'Define a case, such as one class over a term. Select informative cases purposefully and draw on several sources. Explain the limits of transfer.', 'Khoanh rõ trường hợp, chẳng hạn một lớp trong một học kỳ. Chọn có chủ đích những trường hợp giàu thông tin và dùng nhiều nguồn. Nêu giới hạn khi áp dụng nơi khác.'],
      ['Interview', 'Phỏng vấn', 'Structured interviews standardize questions. Semi-structured interviews allow follow-ups. Unstructured ones follow the speaker. Avoid leading prompts and pressure to please.', 'Dạng có cấu trúc cố định câu hỏi. Dạng bán cấu trúc cho phép hỏi sâu. Dạng không cấu trúc đi theo lời kể. Tránh mớm lời và áp lực trả lời cho vừa ý người hỏi.'],
      ['Observation', 'Quan sát', 'Record actions and timing separately from interpretation. A visible recorder may alter behavior.', 'Ghi hành động và thời điểm tách khỏi phần diễn giải. Thiết bị ghi hình có thể làm thay đổi hành vi.'],
      ['Diary or journal', 'Nhật ký', 'Collect short entries after each task to follow change over time. Check gaps and the burden of writing.', 'Thu ghi chép ngắn sau từng nhiệm vụ để theo dõi thay đổi. Lưu ý chỗ bỏ sót và gánh nặng viết.']),
    p('**From the book.** Schmidt (1983) followed Wes for three years. His everyday communication developed further than his accuracy on several grammatical forms. The case reveals an uneven learning path.',
      '**Ví dụ trong sách.** Schmidt (1983) theo dõi Wes trong ba năm. Khả năng giao tiếp hằng ngày của Wes phát triển hơn độ chính xác ở một số dạng ngữ pháp. Trường hợp này cho thấy tiến bộ không đồng đều.', '309'),
    h('7.3', 'From an excerpt to a theme', 'Từ lời kể đến chủ đề', '319–324'),
    eq('Collect → code → compare → ask again', 'Thu thập → gán mã → đối chiếu → hỏi tiếp'),
    rows(
      ['Excerpt A', 'Lời kể A', '“I picked the verbs first so I wouldn’t get stuck.” → **Choosing words ahead of time**.', '“Em chọn trước mấy động từ để khỏi bí.” → **Chọn từ trước**.'],
      ['Excerpt B', 'Lời kể B', '“I put the pictures in order in my head.” → **Sequencing events**.', '“Em sắp thứ tự các bức tranh trong đầu.” → **Sắp xếp sự kiện**.'],
      ['Tentative theme', 'Chủ đề tạm thời', 'Learners prepare at different levels, from individual words to the whole story. Look for a learner who did neither.', 'Người học chuẩn bị ở nhiều cấp độ, từ từng từ đến cả câu chuyện. Tìm thêm người không làm theo cả hai cách.']),
    p('In **inductive analysis**, develop categories through repeated reading. In **cyclical analysis**, use early patterns to guide the next round of observation. **Grounded theory** goes further by systematically comparing cases to build a theory from data.',
      '**Phân tích quy nạp** hình thành nhóm mã qua nhiều lần đọc. **Phân tích theo chu kỳ** dùng phát hiện ban đầu để định hướng vòng quan sát tiếp theo. **Lý thuyết nền** đi xa hơn, so sánh có hệ thống các trường hợp để xây dựng lý thuyết từ dữ liệu.'),
    h('', 'How credible is the interpretation?', 'Diễn giải có đáng tin không?', '320–324'),
    ul(
      ['**Credibility:** compare interviews with notes and recordings. Ask participants whether the interpretation fits and seek contrary cases.', '**Tính khả tín:** đối chiếu phỏng vấn với ghi chép và bản ghi. Hỏi người tham gia xem diễn giải có phù hợp và tìm trường hợp trái chiều.'],
      ['**Transferability:** describe the setting and participants closely enough for readers to assess relevance elsewhere.', '**Khả năng chuyển giao:** mô tả đủ kỹ bối cảnh và người tham gia để độc giả cân nhắc áp dụng nơi khác.'],
      ['**Dependability and confirmability:** document changes in procedure and link each claim to evidence, including conflicting excerpts.', '**Tính nhất quán và khả năng kiểm chứng:** lưu thay đổi quy trình và nối từng nhận định với bằng chứng, kể cả trích đoạn trái chiều.']),
    p('**Triangulation** compares sources, methods, investigators or theories. Counting a recurring code may support an interpretation. A count alone does not turn the project into a mixed-methods study.',
      '**Đối chiếu đa nguồn** có thể dùng nhiều nguồn dữ liệu, phương pháp, nhà nghiên cứu hoặc lý thuyết. Đếm một mã lặp lại có thể hỗ trợ diễn giải. Riêng phép đếm chưa đủ để gọi là nghiên cứu hỗn hợp.'),
  ], ['Which follow-up is less leading?', 'Câu hỏi tiếp theo nào ít dẫn dắt hơn?'],
  [['Were you afraid of making a mistake?', 'Có phải em sợ sai không?'], ['What was on your mind then?', 'Lúc đó em đang nghĩ gì?']], 1,
  ['The open prompt lets the speaker introduce a reason without first suggesting fear.', 'Câu hỏi mở để người nói tự nêu lý do mà không gợi trước nỗi sợ.']);

  chapter(8, [
    lead('A classroom is a setting. You can count turns, interpret experiences or combine both. Decide how much to intervene in the normal lesson.',
      'Lớp học là một bối cảnh. Bạn có thể đếm lượt lời, diễn giải trải nghiệm hoặc kết hợp cả hai. Hãy xác định mức can thiệp vào tiết học thường lệ.'),
    h('8.1–2', 'Observe a lesson', 'Quan sát một tiết học', '342–360'),
    p('Choose the unit first, such as a turn, activity or one-minute interval. Record who speaks to whom, grouping, materials and language. “Three learners spoke” requires less inference than “the group was engaged”.',
      'Trước hết chọn đơn vị như lượt lời, hoạt động hay khoảng một phút. Ghi ai nói với ai, cách chia nhóm, học liệu và ngôn ngữ. “Ba em phát biểu” đòi hỏi ít suy diễn hơn “nhóm hào hứng”.'),
    p('TALOS tracks target-language classroom behavior. COLT describes activities and features of communication. Check that categories match the question, pilot any changes and train observers.',
      'TALOS theo dõi hành vi trong lớp học ngôn ngữ đích. COLT mô tả hoạt động và đặc điểm giao tiếp. Kiểm tra hạng mục có khớp câu hỏi, thử những điểm điều chỉnh và tập huấn người quan sát.'),
    h('8.3', 'What did learners notice?', 'Người học chú ý điều gì?', '360–368'),
    rows(
      ['Uptake sheet', 'Phiếu ghi nhận sau giờ học', 'Ask learners what they believe they learned today. Check later retention separately.', 'Hỏi người học tự thấy mình học được gì hôm nay. Cần đo riêng khả năng nhớ về sau.'],
      ['Stimulated recall', 'Hồi tưởng có gợi dẫn', 'Replay a specific turn soon after class to ask what the learner noticed.', 'Phát lại một lượt lời ngay sau giờ học để hỏi người học đã chú ý điều gì.'],
      ['Diary', 'Nhật ký', 'Compare repeated entries with field notes to track changing participation.', 'Đối chiếu các lần viết với ghi chép hiện trường để theo dõi thay đổi trong mức tham gia.']),
    h('8.4', 'Before recording', 'Trước khi ghi hình', '368–375'),
    p('Arrange permission and consent, protect nonparticipants, test microphones, allow time to get used to equipment and minimize disruption. Mark lesson segments consistently, secure files and debrief the class.',
      'Xin phép và lấy đồng thuận, bảo vệ người không tham gia, thử micro, cho lớp làm quen với thiết bị và hạn chế gián đoạn. Đánh dấu các đoạn tiết học nhất quán, bảo vệ tệp và giải thích lại cho lớp sau nghiên cứu.'),
    h('8.5', 'Improve teaching', 'Cải thiện việc dạy', '375–385'),
    eq('Plan → act → observe → reflect → revise', 'Lập kế hoạch → hành động → quan sát → suy ngẫm → điều chỉnh'),
    p('In **action research**, a teacher might add planning time to encourage quieter learners, log turns, collect reflections and adjust the next lesson. For an instructional effect, compare learning over time against a suitable baseline or comparison group.',
      'Trong **nghiên cứu hành động**, giáo viên có thể thêm thời gian chuẩn bị để khuyến khích học viên ít nói, ghi lượt lời, thu phản hồi và sửa tiết sau. Muốn đánh giá hiệu quả dạy học, so tiến bộ theo thời gian với mốc đầu hoặc nhóm so sánh phù hợp.'),
    p('**Aptitude–treatment interaction** asks whether learners with different aptitudes benefit differently from the same teaching options. Check prior studies before choosing the aptitude measure.',
      '**Tương tác giữa năng khiếu và can thiệp** đặt câu hỏi liệu hiệu quả tương đối của các cách dạy có thay đổi theo năng khiếu người học. Xem nghiên cứu trước khi chọn phép đo năng khiếu.'),
  ], ['Which observation involves less interpretation?', 'Quan sát nào cần ít diễn giải hơn?'],
  [['A asked two questions.', 'A hỏi hai câu.'], ['A felt confident.', 'A cảm thấy tự tin.']], 0,
  ['Questions can be checked in a transcript. Confidence needs additional evidence.', 'Có thể kiểm tra câu hỏi trên bản chép. Mức tự tin cần thêm bằng chứng.']);

  chapter(9, [
    lead('A drop in the mean can hide different experiences. Mixed methods connect numerical patterns with qualitative evidence to answer a question neither strand can fully answer alone.',
      'Mức giảm trung bình có thể che khuất những trải nghiệm khác nhau. Phương pháp hỗn hợp nối xu hướng số liệu với bằng chứng định tính để trả lời câu hỏi mà riêng từng phần chưa giải đáp trọn vẹn.'),
    h('9.1–3', 'Why mix?', 'Vì sao kết hợp?', '398–403'),
    p('Write a question for each strand and one for integration. **How much** did pauses change? **How** did learners plan? **How do their strategies help explain differences in pause rates?** Budget time and expertise for both analyses.',
      'Viết một câu hỏi cho mỗi phần và một câu để tích hợp. Số lần ngừng thay đổi **bao nhiêu**? Người học chuẩn bị **thế nào**? **Chiến lược của họ giúp lý giải chênh lệch tần suất ngừng ra sao?** Dự trù thời gian và chuyên môn cho cả hai phần.'),
    h('9.4', 'Five designs', 'Năm thiết kế', '403–406'),
    p('**QUAN** = quantitative, **QUAL** = qualitative. “+” shows concurrent work, “→” shows order. Parentheses mark a supporting strand.',
      '**QUAN** = định lượng, **QUAL** = định tính. Dấu “+” chỉ song song, “→” chỉ thứ tự. Phần trong ngoặc đóng vai trò bổ trợ.'),
    rows(
      ['Concurrent triangulation', 'Đối chiếu song song', '**QUAN + QUAL** · Gather counts and accounts during the same period. Analyze separately, then check where findings agree or diverge.', '**QUAN + QUAL** · Thu số liệu và lời kể cùng giai đoạn. Phân tích riêng rồi xem kết quả trùng hay lệch ở đâu.'],
      ['Concurrent embedded', 'Lồng ghép đồng thời', '**QUAN (+ QUAL)** · During an experiment, collect diaries to understand how learners experience the intervention.', '**QUAN (+ QUAL)** · Trong lúc thực nghiệm, thu thêm nhật ký để hiểu trải nghiệm của người học với can thiệp.'],
      ['Sequential explanatory', 'Tuần tự giải thích', '**QUAN → QUAL** · Find contrasting pause patterns, then interview those speakers to explore why.', '**QUAN → QUAL** · Tìm các kiểu thay đổi trái ngược rồi phỏng vấn những người đó để lý giải.'],
      ['Sequential exploratory', 'Tuần tự khám phá', '**QUAL → QUAN** · Discover strategies in interviews, build survey items from them and estimate how common each is in a larger sample.', '**QUAL → QUAN** · Tìm chiến lược qua phỏng vấn, chuyển thành mục khảo sát rồi ước tính mức phổ biến trong mẫu lớn hơn.'],
      ['Sequential embedded', 'Lồng ghép tuần tự', '**(QUAL) → QUAN** or **QUAN → (QUAL)** · A smaller phase supports the main trial, for example by checking how participants interpret test instructions beforehand.', '**(QUAL) → QUAN** hoặc **QUAN → (QUAL)** · Một pha phụ hỗ trợ thử nghiệm chính, chẳng hạn tìm hiểu trước cách người tham gia hiểu hướng dẫn làm bài.']),
    h('9.5–7', 'Where does integration happen?', 'Tích hợp ở bước nào?', '407–411'),
    p('Decide timing and priority. Connect phases through sampling, build an instrument from earlier findings or bring results together in a joint display. Software such as NVivo or Dedoose can organize sources. The researcher must explain the connection.',
      'Xác định thời điểm và mức ưu tiên. Có thể nối hai pha qua chọn mẫu, xây công cụ từ phát hiện trước hoặc đặt kết quả cạnh nhau trong một bảng. NVivo hay Dedoose giúp tổ chức dữ liệu. Người nghiên cứu cần lý giải mối liên hệ.'),
    eq('Measure four speakers → select A and B → interview → interpret together', 'Đo bốn người → chọn A và B → phỏng vấn → diễn giải chung'),
    p('**Illustration.** From the [four speakers](#research-ch6-h3), choose two contrasting cases. Match each change in pauses per minute with an account from the [interviews](#research-ch7-h3).',
      '**Minh họa.** Trong [bốn người nói](#research-ch6-h3), chọn hai trường hợp tương phản. Ghép thay đổi số lần ngừng mỗi phút với [lời phỏng vấn](#research-ch7-h3) của chính người đó.'),
    rows(
      ['A · 6 → 3', 'A · giảm 3', 'A chose verbs in advance. Having words ready may have reduced time spent searching for them.', 'A chọn sẵn động từ. Có từ sẵn có thể giúp A bớt mất thời gian tìm từ.'],
      ['B · 5 → 5', 'B · không đổi', 'B sequenced events. Planning may have improved story organization, a benefit the pause count would miss.', 'B sắp xếp sự kiện. Chuẩn bị có thể giúp câu chuyện mạch lạc hơn, điều mà số lần ngừng không phản ánh.']),
    p('**Joint inference:** planning may serve different purposes. Test the interpretation by assessing coherence and checking other cases. If sources disagree, check timing, sampling and definitions and report the mismatch.',
      '**Suy luận chung:** mỗi người có thể chuẩn bị vì mục đích khác nhau. Kiểm tra cách giải thích này bằng cách đánh giá tính mạch lạc và xem thêm trường hợp khác. Nếu nguồn mâu thuẫn, kiểm tra thời điểm, mẫu, định nghĩa và báo cáo điểm lệch.'),
    p('**From the book.** Jang and colleagues (2008) compared survey findings with interview and focus group evidence in a matrix organized by theme.',
      '**Ví dụ trong sách.** Jang và cộng sự (2008) dùng bảng theo chủ đề để đối chiếu kết quả khảo sát với phỏng vấn và thảo luận nhóm.', '409'),
  ], ['Interviews reveal new strategies. You build a survey to estimate their prevalence. Which design?', 'Phỏng vấn phát hiện chiến lược mới. Bạn lập khảo sát để ước tính mức phổ biến. Thiết kế nào?'],
  [['Sequential explanatory', 'Tuần tự giải thích'], ['Sequential exploratory', 'Tuần tự khám phá']], 1,
  ['Qualitative findings shape the next quantitative measure. The purpose is exploration followed by estimation.', 'Phát hiện định tính định hình phép đo định lượng tiếp theo. Mục đích là khám phá trước rồi ước tính.']);

  chapter(10, [
    lead('Return to each research question. State what the data show, what might explain it and how far the conclusion can travel.',
      'Quay lại từng câu hỏi nghiên cứu. Nêu dữ liệu cho thấy gì, điều gì có thể lý giải kết quả và kết luận áp dụng được đến đâu.'),
    h('10.1–2', 'Results, discussion and limits', 'Kết quả, thảo luận và giới hạn', '423–433'),
    rows(
      ['Results', 'Kết quả', 'In the illustrative data, the mean fell from 6 to 4 pauses per minute. Show units, individual variation and uncertainty.', 'Trong dữ liệu minh họa, trung bình giảm từ 6 xuống 4 lần ngừng mỗi phút. Nêu đơn vị, khác biệt cá nhân và độ bất định.'],
      ['Discussion', 'Thảo luận', 'Summarize the pattern, weigh explanations, compare prior studies and explain practical or theoretical implications.', 'Tóm tắt xu hướng, cân nhắc cách lý giải, đối chiếu nghiên cứu trước và nêu hàm ý thực tiễn hoặc lý thuyết.'],
      ['Limitations and next steps', 'Giới hạn và hướng tiếp theo', 'One story task tells us little about conversation. Repeat with dialogues and measure turn-taking before advising all teachers.', 'Một nhiệm vụ kể chuyện cho biết ít về hội thoại. Hãy lặp lại với đối thoại và đo luân phiên lượt lời trước khi khuyến nghị rộng rãi.']),
    h('10.3–4', 'Report voices and numbers', 'Trình bày lời kể và số liệu', '433–438'),
    p('For qualitative work, describe context, researcher role and analytic decisions. Pair each theme with representative excerpts and exceptions. For mixed methods, identify timing and priority and show how integrating evidence changes the answer.',
      'Với định tính, mô tả bối cảnh, vai trò người nghiên cứu và quyết định phân tích. Mỗi chủ đề cần trích đoạn tiêu biểu và ngoại lệ. Với hỗn hợp, nêu thứ tự, mức ưu tiên và cho thấy việc tích hợp làm thay đổi câu trả lời ra sao.'),
    h('10.5', 'Before submission', 'Trước khi nộp', '438–450'),
    ul(
      ['**Reader and purpose.** Match the title, abstract and vocabulary to the audience. Link the literature gap to questions and any hypotheses.', '**Độc giả và mục đích.** Chọn nhan đề, tóm tắt và từ ngữ phù hợp người đọc. Nối khoảng trống tài liệu với câu hỏi và giả thuyết nếu có.'],
      ['**Reproducibility.** Describe design, permissions, logistics, participants, materials, data collection, exclusions, coding and analysis in enough detail to repeat.', '**Khả năng lặp lại.** Mô tả đủ rõ thiết kế, cấp phép, tổ chức, người tham gia, học liệu, cách thu thập, tiêu chí loại trừ, mã hóa và phân tích để người khác có thể lặp lại.'],
      ['**Final checks.** Match claims to evidence and citations to references. Label figures and tables, check notes, acknowledgments, style and permissions. Plan how to return findings to participants.', '**Rà soát cuối.** Đối chiếu kết luận với bằng chứng, trích dẫn với danh mục. Ghi nhãn hình bảng, kiểm tra chú thích, lời cảm ơn, thể thức và quyền sử dụng. Lên kế hoạch chia sẻ kết quả với người tham gia.']),
    h('10.6', 'Open science', 'Khoa học mở', '451–452'),
    p('Preregister planned analyses when appropriate. Distinguish later exploration. Share permitted materials through repositories such as IRIS or OSF and write a plain-language summary for OASIS. Respect consent and protect identifiable recordings.',
      'Khi phù hợp, đăng ký trước kế hoạch phân tích. Phân biệt phần khám phá phát sinh về sau. Chia sẻ học liệu được phép qua IRIS hoặc OSF và viết tóm tắt phổ thông cho OASIS. Tôn trọng đồng thuận và bảo vệ bản ghi có thể nhận diện người nói.'),
  ], ['Where should you weigh competing explanations?', 'Nên cân nhắc các cách giải thích khác nhau ở đâu?'],
  [['Discussion', 'Thảo luận'], ['Reference list', 'Danh mục tài liệu']], 0,
  ['The discussion connects the evidence to alternative interpretations and previous work.', 'Phần thảo luận nối bằng chứng với các cách diễn giải và nghiên cứu trước.']);
})();
