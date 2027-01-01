/* Từ câu hỏi đến phép đo · chương 1–5 */
(function () {
  const { chapter, rows } = LX.store.research;
  const { lead, h, p, ul, eq } = LX.B;

  chapter(1, [
    lead('Research starts with a question and a systematic way to test possible answers. L2 means a language learned in addition to a first language (L1).',
      'Nghiên cứu bắt đầu từ một câu hỏi và cách kiểm tra có hệ thống các câu trả lời khả dĩ. L2 là ngôn ngữ học thêm sau tiếng mẹ đẻ (L1).'),
    h('1.1–2', 'What would count as evidence?', 'Bằng chứng nào trả lời được câu hỏi?', '2–7'),
    p('“Planning helps” is a hunch. Ask **what changes**, **for whom** and **under what conditions**. A recording reveals pauses. Only the speaker can tell you what they remember thinking.',
      '“Chuẩn bị trước có ích” mới là phỏng đoán. Hãy hỏi **điều gì thay đổi**, **với ai** và **trong điều kiện nào**. Bản ghi cho biết chỗ ngừng. Chỉ người nói mới kể được họ nhớ mình đã nghĩ gì.'),
    rows(
      ['Quantitative', 'Định lượng', 'Measure a difference or association. [Compare pause rates](#research-ch6).', 'Đo chênh lệch hoặc mối liên hệ. [So sánh số lần ngừng mỗi phút](#research-ch6).'],
      ['Qualitative', 'Định tính', 'Interpret experiences in context. [Explore planning strategies](#research-ch7).', 'Diễn giải trải nghiệm trong bối cảnh cụ thể. [Tìm hiểu cách chuẩn bị](#research-ch7).'],
      ['Mixed methods', 'Hỗn hợp', 'Integrate both. [Use accounts to interpret a pattern](#research-ch9).', 'Tích hợp hai hướng. [Dùng lời kể để lý giải xu hướng](#research-ch9).']),
    h('1.3', 'Consent and privacy', 'Đồng thuận và quyền riêng tư', '7–23'),
    ul(
      ['Explain tasks, duration, risks, benefits, recordings, data use and withdrawal in a language participants understand. Check understanding before they decide.', 'Giải thích nhiệm vụ, thời lượng, rủi ro, lợi ích, việc ghi âm, sử dụng dữ liệu và quyền rút lui bằng ngôn ngữ người tham gia hiểu. Kiểm tra xem họ đã hiểu trước khi quyết định.'],
      ['Offer a genuine choice without grade penalties. With children, follow rules for guardian permission and seek the child’s own assent.', 'Cho phép từ chối mà không bị trừ điểm. Với trẻ em, tuân thủ quy định về sự cho phép của người giám hộ và hỏi xem chính trẻ có đồng ý không.'],
      ['A voice or searchable post can identify someone. Restrict access, separate names from codes and agree on retention. Confidential records can still identify people.', 'Giọng nói hoặc bài đăng có thể truy ngược danh tính. Hạn chế quyền truy cập, tách tên khỏi mã và thống nhất thời hạn lưu. Dữ liệu được bảo mật vẫn có thể chứa thông tin nhận dạng.'],
      ['Online recruitment widens access but invites self-selection. A sample drawn mostly from Western, educated, industrialized, rich, democratic settings (WEIRD) may miss other learning contexts.', 'Tuyển trực tuyến tiếp cận nhiều người nhưng dễ thiên lệch do người học tự chọn tham gia. Mẫu chủ yếu từ xã hội phương Tây, học vấn cao, công nghiệp hóa, giàu và dân chủ (WEIRD) có thể bỏ sót bối cảnh khác.']),
    h('1.4', 'Ethics review', 'Thẩm định đạo đức', '24–29'),
    p('The Nuremberg Code, Helsinki Declaration and Belmont Report inform protections for participants. Respect choice, weigh harm against benefit and recruit fairly.',
      'Bộ quy tắc Nuremberg, Tuyên bố Helsinki và Báo cáo Belmont đặt nền tảng bảo vệ người tham gia. Tôn trọng lựa chọn, cân nhắc lợi ích với nguy cơ và tuyển chọn công bằng.'),
    p('Before recruitment, check local requirements. Submit a protocol covering recruitment, consent, procedures, data protection and debriefing. The responsible body decides the review route, including any exemption.',
      'Trước khi tuyển người, kiểm tra quy định tại cơ sở. Hồ sơ cần nêu cách tuyển, xin đồng thuận, tiến hành, bảo vệ dữ liệu và giải thích sau nghiên cứu. Cơ quan có thẩm quyền quyết định mức xét duyệt, kể cả việc miễn xét duyệt.'),
  ], ['A teacher keeps a key linking names to codes. Are the data anonymous?', 'Giáo viên giữ bảng nối mã với tên. Dữ liệu đã ẩn danh chưa?'],
  [['Yes', 'Rồi'], ['No', 'Chưa']], 1,
  ['The key permits identification. Protect it separately and describe the records as coded.', 'Bảng mã vẫn cho phép xác định danh tính. Cần cất riêng và mô tả đây là dữ liệu đã gán mã.']);

  chapter(2, [
    lead('Could someone read your question and tell what evidence to collect? If not, narrow it.',
      'Đọc câu hỏi xong, người khác đã biết cần thu bằng chứng gì chưa? Nếu chưa, hãy thu hẹp câu hỏi.'),
    h('2.1', 'Read a report backwards', 'Đọc ngược một báo cáo', '42–60'),
    rows(
      ['Title and abstract', 'Nhan đề và tóm tắt', 'Identify the problem, participants, method and main finding. Check the claim against the results.', 'Xác định vấn đề, người tham gia, phương pháp và phát hiện chính. Đối chiếu nhận định với kết quả.'],
      ['Introduction', 'Mở đầu', 'Trace prior findings and disputes to a gap, a goal and specific questions.', 'Từ kết quả và tranh luận trước đây, tìm khoảng trống, mục tiêu và câu hỏi cụ thể.'],
      ['Methods', 'Phương pháp', 'Who took part? What materials, procedures, coding and analyses produced the evidence?', 'Ai tham gia? Tài liệu, quy trình, cách mã hóa và phân tích nào tạo ra bằng chứng?'],
      ['Results and discussion', 'Kết quả và thảo luận', 'Separate observations from explanations. Check limitations, references, notes and appendices.', 'Tách điều quan sát được khỏi lời giải thích. Xem giới hạn, tài liệu dẫn, chú thích và phụ lục.']),
    p('A quantitative report often separates results from discussion. A qualitative account may weave interpretation into episodes. A mixed report must show how the strands connect.',
      'Báo cáo định lượng thường tách kết quả khỏi thảo luận. Bài định tính có thể đan diễn giải vào từng sự kiện. Bài hỗn hợp cần chỉ ra hai phần liên kết ở đâu.'),
    h('2.2', 'From topic to question', 'Từ đề tài đến câu hỏi', '60–68'),
    eq('Population + contrast + outcome + context', 'Đối tượng + điều kiện so sánh + kết quả cần đo + bối cảnh'),
    p('**Topic:** speaking fluency. **Question:** Among B1 learners telling picture stories, how many fewer or more silent pauses per minute occur with 30 seconds of planning than with none?',
      '**Đề tài:** độ trôi chảy khi nói. **Câu hỏi:** Khi người học B1 kể chuyện theo tranh, nếu được chuẩn bị 30 giây thay vì nói ngay, số khoảng lặng mỗi phút tăng hay giảm bao nhiêu?'),
    p('**Hypothesis:** planning reduces pauses. This predicts a direction. For an exploratory interview, ask how learners plan and leave the answer open. Check access, equipment, time and transcription workload.',
      '**Giả thuyết:** chuẩn bị giúp giảm số lần ngừng. Dự đoán này có hướng. Khi phỏng vấn khám phá, hãy hỏi người học chuẩn bị ra sao và để ngỏ câu trả lời. Kiểm tra khả năng tiếp cận, thiết bị, thời gian và khối lượng phiên âm.'),
    h('2.3', 'Replication', 'Nghiên cứu lặp lại', '68–70'),
    p('Repeat the procedure with a new group to check robustness. To test the limits of a finding, deliberately vary one feature, such as proficiency. Document what changed and preserve instructions and scoring rules.',
      'Lặp lại quy trình với nhóm mới để kiểm tra kết quả có ổn định không. Muốn biết giới hạn áp dụng, chủ động đổi một yếu tố như trình độ. Ghi rõ thay đổi và lưu hướng dẫn cùng quy tắc chấm.'),
  ], ['Which is a testable prediction?', 'Đâu là dự đoán có thể kiểm tra?'],
  [['Planning reduces pauses per minute.', 'Chuẩn bị làm giảm số lần ngừng mỗi phút.'], ['Is planning useful?', 'Chuẩn bị có ích không?']], 0,
  ['A stated direction and a measurable outcome let the evidence challenge the prediction.', 'Có hướng thay đổi và đại lượng đo cụ thể thì dữ liệu có thể bác bỏ dự đoán.']);

  chapter(3, [
    lead('A task creates opportunities to observe something. If a story never calls for past tense, missing past forms tell you little about mastery.',
      'Nhiệm vụ tạo cơ hội quan sát. Nếu câu chuyện không đòi hỏi dùng thì quá khứ, việc thiếu dạng quá khứ cho biết rất ít về năng lực người kể.'),
    h('3.1–4', 'Language knowledge and processing', 'Kiến thức và xử lý ngôn ngữ', '78–100'),
    rows(
      ['Acceptability', 'Mức chấp nhận', 'Rate how natural a sentence sounds. Vary one feature, balance items and add fillers. Magnitude estimation rates items relative to a reference.', 'Chấm độ tự nhiên của câu. Thay đổi một đặc điểm, cân đối câu thử và thêm câu đệm. Ước lượng độ lớn dùng câu mốc để so sánh.'],
      ['Imitation and interpretation', 'Lặp lại và diễn giải', 'Ask learners to reproduce a sentence or match it to a scene. Check memory demands and whether pictures allow guessing.', 'Yêu cầu nhắc lại câu hoặc ghép câu với cảnh. Xem gánh nặng trí nhớ và khả năng đoán nhờ tranh.'],
      ['Reaction time', 'Thời gian phản ứng', 'Time a choice or reveal text segment by segment in self-paced reading. Compare equivalent regions and check comprehension.', 'Đo thời gian chọn đáp án hoặc đọc từng đoạn theo tốc độ riêng. So sánh vùng tương đương và kiểm tra mức hiểu.'],
      ['Gaze and brain signals', 'Ánh mắt và tín hiệu não', 'Eye-tracking records fixations and returns. Brain measures such as event-related potentials track responses to stimuli. Neither directly reveals a thought.', 'Theo dõi mắt ghi điểm dừng và lần nhìn lại. Điện thế liên quan sự kiện phản ánh đáp ứng não với kích thích. Cả hai đều cần diễn giải thận trọng.']),
    h('3.5', 'Interaction tasks', 'Nhiệm vụ tương tác', '100–110'),
    rows(
      ['Information gap', 'Khoảng trống thông tin', 'Describe a hidden picture or spot differences. In a jigsaw, each partner holds a piece needed for the joint solution.', 'Tả tranh bạn không nhìn thấy hoặc tìm điểm khác nhau. Khi ghép thông tin, mỗi bên giữ một phần cần thiết để cùng giải quyết nhiệm vụ.'],
      ['Consensus', 'Đồng thuận', 'Choose one class trip together. Record how learners justify choices and resolve disagreement.', 'Cùng chọn một chuyến đi cho lớp. Ghi cách học viên nêu lý do và giải quyết bất đồng.'],
      ['Consciousness raising', 'Nâng cao nhận thức', 'Have pairs infer a rule from examples. Compare their reasoning in speech, chat or video, allowing for the medium.', 'Cho từng cặp rút quy tắc từ ví dụ. So sánh lập luận khi nói trực tiếp, nhắn tin hoặc gọi video, có tính đến ảnh hưởng của kênh giao tiếp.']),
    h('3.6', 'Strategies and recall', 'Chiến lược và hồi tưởng', '110–117'),
    p('Observe actions. A **think-aloud** captures verbalized thoughts during the task but may change performance. **Immediate recall** follows the task. **Stimulated recall** uses a cue such as a replayed pause. Ask “What were you thinking here?” without suggesting a reason.',
      'Quan sát hành động. **Nghĩ thành lời** diễn ra trong lúc làm và có thể làm thay đổi cách thực hiện. **Hồi tưởng tức thì** diễn ra ngay sau đó. **Hồi tưởng có gợi dẫn** dùng tín hiệu như phát lại một khoảng ngừng. Hỏi “Lúc này bạn nghĩ gì?” để tránh mớm lý do.'),
    h('3.7', 'Language in context', 'Ngôn ngữ trong bối cảnh', '117–126'),
    p('Compare spontaneous talk with stories elicited by pictures or silent film. Narrative inquiry explores how people make sense of experience through stories.',
      'So sánh hội thoại tự nhiên với lời kể gợi ra từ tranh hoặc phim câm. Nghiên cứu tự sự xem người kể lý giải trải nghiệm qua câu chuyện như thế nào.'),
    p('To study requests, vary power and familiarity. A **discourse completion test (DCT)** elicits a reply to a scenario. Role play adds a partner’s response. Replay video to explore how the request was understood.',
      'Để nghiên cứu lời nhờ, thay đổi vị thế và độ thân quen. **Bài hoàn thành diễn ngôn (DCT)** yêu cầu đáp lời trong tình huống cho sẵn. Đóng vai có thêm phản hồi của bạn diễn. Phát lại video để tìm hiểu cách người nghe hiểu lời nhờ.'),
    h('3.8–10', 'Surveys, databases and piloting', 'Khảo sát, kho dữ liệu và thử nghiệm', '126–132'),
    p('Ask one thing per item. Use closed options for comparison and open prompts for explanations. Check an existing corpus for suitable speakers, tasks and permissions. Pilot instructions and timing, then verify the target forms actually occur.',
      'Mỗi mục chỉ hỏi một ý. Dùng câu đóng để so sánh và câu mở để tìm lời giải thích. Kiểm tra người nói, nhiệm vụ và quyền sử dụng trong kho ngữ liệu sẵn có. Thử trước hướng dẫn và thời lượng, rồi xem cấu trúc cần nghiên cứu có thực sự xuất hiện không.'),
  ], ['How can you explore a particular pause without interrupting the story?', 'Làm sao tìm hiểu một khoảng ngừng cụ thể mà không ngắt lời kể?'],
  [['Think-aloud', 'Nghĩ thành lời'], ['Stimulated recall', 'Hồi tưởng có gợi dẫn']], 1,
  ['Replay the moment afterwards. The response is a recollection and may be incomplete.', 'Phát lại thời điểm đó sau khi kể xong. Lời hồi tưởng có thể không đầy đủ.']);

  chapter(4, [
    lead('Coding turns a recording or text into units you can compare. Write a rule that another person could apply to the same material.',
      'Mã hóa biến bản ghi hoặc văn bản thành các đơn vị có thể so sánh. Hãy viết quy tắc để người khác cũng áp dụng được trên cùng tư liệu.'),
    h('4.1', 'Prepare a transcript', 'Lập bản phiên âm', '149–158'),
    p('Assign speaker codes and timestamps. Define symbols for overlap, repairs and silence. For pause research, “I (0.8) went home” records 0.8 seconds of silence. Check automatic transcripts against audio because software may remove hesitations.',
      'Đặt mã người nói và mốc thời gian. Quy ước cách ghi lời chồng lấn, tự sửa và im lặng. Với “Tôi (0,8) về nhà”, khoảng lặng dài 0,8 giây. So bản chép tự động với âm thanh vì phần mềm có thể bỏ chỗ ngập ngừng.'),
    h('4.2', 'What does a number mean?', 'Con số biểu thị điều gì?', '158–164'),
    rows(
      ['Nominal', 'Định danh', 'A label such as “request” or “apology”. Count cases.', 'Nhãn như “nhờ vả” hay “xin lỗi”. Đếm số trường hợp.'],
      ['Ordinal', 'Thứ bậc', 'Low, medium, high. The gaps need not be equal.', 'Thấp, vừa, cao. Khoảng cách giữa các bậc có thể khác nhau.'],
      ['Interval', 'Khoảng', 'Equal steps, arbitrary zero. A score of 0 on a z scale is the mean.', 'Các bước bằng nhau, mốc 0 do quy ước. Điểm z bằng 0 là mức trung bình.'],
      ['Ratio', 'Tỉ lệ', 'A real zero. A two-second pause lasts twice as long as a one-second pause.', 'Có điểm không tuyệt đối. Ngừng hai giây dài gấp đôi ngừng một giây.']),
    h('4.3', 'Choose a coding system', 'Chọn hệ thống mã', '164–181'),
    rows(
      ['T-unit', 'Đơn vị T', 'One independent clause plus its dependent clauses. “I left because it rained” is one T-unit.', 'Một mệnh đề độc lập cùng các mệnh đề phụ thuộc vào nó. “Tôi đi vì trời mưa” là một đơn vị T.'],
      ['SOC', 'Dùng dạng bắt buộc', 'If past marking appears correctly in 8 of 10 obligatory contexts, suppliance is 80%. Define what counts as obligatory.', 'Nếu đánh dấu quá khứ đúng ở 8 trong 10 ngữ cảnh bắt buộc thì tỉ lệ là 80%. Cần định nghĩa ngữ cảnh bắt buộc.'],
      ['CAF', 'Phức tạp, chính xác, trôi chảy', 'Possible indicators are clauses per T-unit, proportion of error-free units and pauses per minute. Each captures a different dimension.', 'Có thể dùng số mệnh đề mỗi đơn vị T, tỉ lệ đơn vị không lỗi và số lần ngừng mỗi phút. Mỗi chỉ báo phản ánh một khía cạnh.'],
      ['Custom codes', 'Mã tự xây dựng', 'Distinguish question forms, feedback moves, classroom turns or draft revisions. For interviews, compare excerpts as themes emerge.', 'Phân biệt dạng câu hỏi, cách phản hồi, lượt lời hay lần sửa bản thảo. Với phỏng vấn, so sánh các trích đoạn khi chủ đề dần hiện ra.']),
    h('4.4–6', 'Check agreement and keep a record', 'Kiểm tra mức nhất trí và lưu quy trình', '181–191'),
    eq('18 agreements ÷ 20 decisions = 90% agreement', '18 lần trùng mã ÷ 20 lần đối chiếu = 90% nhất trí'),
    p('Have two coders independently label a varied subset. Percentage agreement ignores chance. Cohen’s kappa adjusts for chance agreement between two coders assigning categories. Report the sample, timing and statistic before resolving disagreements.',
      'Cho hai người độc lập mã hóa một phần dữ liệu đa dạng. Tỉ lệ nhất trí bỏ qua trùng hợp ngẫu nhiên. Kappa của Cohen điều chỉnh yếu tố này khi hai người phân loại. Báo cáo mẫu, thời điểm và chỉ số trước khi cùng giải quyết bất đồng.'),
    p('Pilot the codebook, include boundary cases, record revisions and revisit earlier data. Use a spreadsheet or coding software to link each label to its source.',
      'Thử sổ tay mã, thêm trường hợp sát ranh giới, ghi lần sửa và xem lại dữ liệu cũ. Dùng bảng tính hoặc phần mềm mã hóa để từng nhãn truy được về nguồn.'),
  ], ['A codebook counts silent pauses of at least 0.5 seconds. Which qualifies?', 'Quy tắc đếm khoảng lặng từ 0,5 giây trở lên. Trường hợp nào đạt?'],
  [['0.4 s', '0,4 giây'], ['0.5 s', '0,5 giây']], 1,
  ['“At least” includes the threshold. Use the same rule for every recording.', '“Từ … trở lên” tính cả đúng ngưỡng. Dùng cùng quy tắc cho mọi bản ghi.']);

  chapter(5, [
    lead('A stopwatch may give consistent readings. Does pause duration alone tell us how fluently someone speaks?',
      'Đồng hồ có thể đo rất ổn định. Nhưng chỉ thời lượng ngừng có cho biết một người nói trôi chảy đến đâu không?'),
    h('5.2–4', 'From hypothesis to variables', 'Từ giả thuyết đến biến', '202–210'),
    p('“Planning changes pause rate” is non-directional. “Planning reduces pause rate” is directional. A null hypothesis might specify zero mean difference.',
      '“Chuẩn bị làm thay đổi tần suất ngừng” là giả thuyết không hướng. “Chuẩn bị làm giảm tần suất ngừng” có hướng. Giả thuyết không có thể đặt chênh lệch trung bình bằng 0.'),
    rows(
      ['Independent variable', 'Biến độc lập', 'What varies across conditions? Planning time, 0 or 30 seconds.', 'Điều kiện nào thay đổi? Thời gian chuẩn bị, 0 hoặc 30 giây.'],
      ['Dependent variable', 'Biến phụ thuộc', 'What outcome is measured? Silent pauses per minute.', 'Đo kết quả nào? Số khoảng lặng mỗi phút.'],
      ['Moderator', 'Biến điều tiết', 'Does the planning effect differ by proficiency?', 'Tác động của chuẩn bị có khác theo trình độ không?'],
      ['Intervening variable', 'Biến trung gian', 'Less anxiety might explain how planning changes speech. Test that possibility separately.', 'Bớt lo âu có thể lý giải vì sao chuẩn bị làm thay đổi lời nói. Cần kiểm tra riêng cơ chế này.'],
      ['Control variable', 'Biến kiểm soát', 'Keep story length comparable. If only the planning group gets easier stories, difficulty is a confound.', 'Giữ độ dài truyện tương đương. Nếu chỉ nhóm được chuẩn bị nhận truyện dễ hơn, độ khó là yếu tố gây nhiễu.']),
    p('**Operationalize** fluency narrowly here. Count silent gaps of at least 0.5 s between words, divide by recording minutes from first to last word, and report the threshold.',
      '**Thao tác hóa** một khía cạnh của độ trôi chảy. Đếm khoảng lặng từ 0,5 giây giữa các từ, chia cho thời lượng tính bằng phút từ lúc bắt đầu nói đến hết từ cuối và báo cáo ngưỡng đã dùng.'),
    h('5.5', 'Validity and sampling', 'Độ giá trị và chọn mẫu', '210–233'),
    rows(
      ['Face and content', 'Bề mặt và nội dung', 'Does the task look appropriate? Does it cover the target skills? One story omits conversational turn-taking.', 'Nhiệm vụ trông có phù hợp không? Có bao quát kỹ năng cần đo không? Kể chuyện chưa đo việc luân phiên hội thoại.'],
      ['Construct and criterion', 'Khái niệm và tiêu chí', 'Does the measure capture the intended ability? Compare with an independent rating or predict later performance.', 'Phép đo có phản ánh đúng năng lực cần đo? Đối chiếu với đánh giá độc lập hoặc dự báo kết quả về sau.'],
      ['Internal', 'Nội tại', 'Check prior proficiency, language experience, dropout, maturation, attention, practice effects, equivalent tests, setting and instructions before attributing change to treatment.', 'Trước khi quy thay đổi cho can thiệp, kiểm tra trình độ đầu vào, kinh nghiệm, bỏ cuộc, trưởng thành, chú ý, hiệu ứng luyện tập, độ tương đương của đề, bối cảnh và hướng dẫn.'],
      ['External', 'Bên ngoài', 'Define the target population. Random sampling supports generalization. Report limitations of convenience samples and collect relevant background data.', 'Xác định tổng thể đích. Lấy mẫu ngẫu nhiên hỗ trợ khái quát hóa. Nêu giới hạn của mẫu thuận tiện và thu thông tin nền liên quan.']),
    h('5.6', 'Reliability', 'Độ tin cậy', '233–236'),
    p('Check consistency across raters, within a rater over time, across repeated tests or equivalent forms, and among items measuring one construct. Internal consistency can be estimated with split halves, KR-20 for binary items or Cronbach’s alpha.',
      'Kiểm tra sự nhất quán giữa người chấm, giữa các lần cùng người chấm, giữa lần đo lặp hoặc đề tương đương và giữa các mục đo cùng khái niệm. Có thể ước tính nhất quán nội tại bằng cách chia đôi, KR-20 cho mục nhị phân hoặc alpha của Cronbach.'),
  ], ['Two raters agree perfectly on pause counts. Does that establish overall speaking proficiency?', 'Hai người đếm khoảng ngừng hoàn toàn trùng nhau. Đã đủ để đánh giá toàn bộ năng lực nói chưa?'],
  [['No', 'Chưa'], ['Yes', 'Đủ']], 0,
  ['Agreement supports reliability for this count. Proficiency also includes other dimensions, such as accuracy.', 'Sự nhất trí hỗ trợ độ tin cậy của phép đếm. Năng lực nói còn có các mặt khác như độ chính xác.']);
})();
