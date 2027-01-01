/* Thuật ngữ theo trang 463–478. Các ví dụ dưới đây do trang tự soạn. */
(function () {
  const { p, w, nm } = LX.B;
  const { pdf } = LX.store.research;
  const terms = LX.store.terms.research = [];
  // Chương liên quan | thuật ngữ EN | VI | giải thích EN | VI | ví dụ EN | VI (bỏ trống nếu dùng chung).
  const add = (page, entries) => {
    entries.trim().split('\n').forEach(line => {
      const [ch, en, vi, a, b, x, y] = line.split('|');
      const pair = (s, t) => `<span class="research-pair">${nm(s, t)}</span>`;
      terms.push([en, vi, pair(a, b), y ? pair(x, y) : x, 'research-ch' + ch, page]);
    });
  };

  add(463, `
2|Abstract|Tóm tắt|A brief account of question, method and findings.|Tóm lược câu hỏi, phương pháp và phát hiện.|A journal summary|Tóm tắt bài báo
3|Acceptability judgment|Đánh giá mức chấp nhận|Rate how natural an utterance seems.|Đánh giá độ tự nhiên của phát ngôn.|Rating from 1 to 7|Chấm từ 1 đến 7
8|Action research|Nghiên cứu hành động|Practitioners investigate and improve their own practice.|Người thực hành nghiên cứu để cải tiến công việc.|Change pair work|Đổi cách làm việc đôi
6|Analysis of covariance (ANCOVA)|Phân tích hiệp phương sai|Compare groups while adjusting for covariates.|So sánh nhóm có điều chỉnh theo đồng biến.|Adjust for pretest|Hiệu chỉnh theo điểm đầu vào
6|Analysis of variance (ANOVA)|Phân tích phương sai|Test differences among means using variation.|Dùng biến thiên để kiểm định khác biệt trung bình.|Three teaching methods|Ba cách dạy
8|Aptitude–treatment interaction|Tương tác năng khiếu và can thiệp|Treatment effects vary by aptitude.|Hiệu quả can thiệp thay đổi theo năng khiếu.|Memory × method|Trí nhớ × phương pháp
6|Associational research|Nghiên cứu liên hệ|Examine variables that vary together.|Xem xét các biến cùng thay đổi.|Practice and scores|Luyện tập và điểm
6|Average|Trung bình|Here, the arithmetic mean.|Ở đây là trung bình cộng.|(4 + 6) ÷ 2 = 5
6|Bell curve|Đường cong hình chuông|Shape of a normal distribution.|Dạng của phân phối chuẩn.|N(0, 1)
5|Biodata|Thông tin nền|Relevant participant characteristics.|Đặc điểm liên quan của người tham gia.|Age, L1|Tuổi, tiếng mẹ đẻ`);
  add(464, `
7|Case study|Nghiên cứu trường hợp|Examine a bounded case in depth.|Tìm hiểu sâu một trường hợp có ranh giới rõ.|One class over a term|Một lớp trong một học kỳ
6|Chi-square (χ²)|Kiểm định chi bình phương|Compare observed counts with expected counts.|Đối chiếu tần số quan sát và kỳ vọng.|Group × response|Nhóm × câu trả lời
3|CHILDES|Kho ngữ liệu ngôn ngữ trẻ em|A child language data exchange system.|Hệ thống chia sẻ dữ liệu ngôn ngữ trẻ em.|Parent–child talk|Hội thoại cha mẹ và con
8|Classroom observation|Quan sát lớp học|Record lesson events systematically.|Ghi sự kiện lớp học có hệ thống.|Count turns|Đếm lượt lời
8|Classroom research|Nghiên cứu lớp học|Investigate teaching and learning in class.|Tìm hiểu dạy và học trong lớp.|Teacher feedback|Phản hồi của giáo viên
3|Closed role play|Đóng vai khép kín|Produce a limited response to a prompt.|Đáp lại tình huống trong khuôn khổ hẹp.|One refusal|Một lời từ chối
4|Coding|Mã hóa|Assign labels to units of data.|Gán nhãn cho đơn vị dữ liệu.|R = request|R = lời nhờ
4|Coding system|Hệ thống mã|Categories and rules for assigning them.|Các loại mã và quy tắc gán.|Error categories|Các loại lỗi
6|Comparison group design|Thiết kế nhóm so sánh|Compare alternative treatments.|So sánh các can thiệp khác nhau.|Oral vs written feedback|Góp ý nói và viết
3|Computer-mediated communication (CMC)|Giao tiếp qua máy tính|Interact via digital tools.|Tương tác qua công cụ số.|Video call|Gọi video
6|Confidence interval|Khoảng tin cậy|An interval from a procedure with a stated long-run coverage rate.|Khoảng ước lượng từ quy trình có tỉ lệ bao phủ xác định qua nhiều lần lấy mẫu.|95% CI [1, 3]
7|Confirmability|Khả năng kiểm chứng|Evidence lets others examine the interpretation.|Bằng chứng cho phép người khác xem xét diễn giải.|Coded excerpts|Trích đoạn đã gán mã`);
  add(465, `
3|Consciousness-raising task|Nhiệm vụ nâng cao nhận thức|Direct attention to a language feature.|Hướng chú ý vào đặc điểm ngôn ngữ.|Infer a rule|Rút quy tắc
3|Consensus task|Nhiệm vụ đồng thuận|Reach a joint decision.|Cùng đi đến quyết định.|Choose a trip|Chọn chuyến đi
5|Construct validity|Độ giá trị khái niệm|Evidence supports the intended interpretation of a measure.|Bằng chứng hỗ trợ cách hiểu phép đo theo khái niệm đích.|Fluency indicators|Chỉ báo độ trôi chảy
5|Content validity|Độ giá trị nội dung|Items cover the intended domain.|Các mục bao quát phạm vi cần đo.|All four skills|Cả bốn kỹ năng
6|Control group design|Thiết kế nhóm đối chứng|Compare with a group without the target treatment.|So với nhóm không nhận can thiệp đang xét.|Planning vs none|Chuẩn bị và nói ngay
5|Control variable|Biến kiểm soát|Hold a factor constant or adjust for it.|Giữ cố định hoặc hiệu chỉnh một yếu tố.|Equal task time|Thời lượng bằng nhau
5|Convenience sample|Mẫu thuận tiện|Recruit people who are easy to reach.|Tuyển những người dễ tiếp cận.|An available class|Một lớp sẵn có
3|Corpus / corpora|Kho ngữ liệu|A collection of language samples.|Tập hợp các mẫu ngôn ngữ.|Learner essays|Bài viết của người học
6|Correlation coefficient|Hệ số tương quan|Quantify the strength and direction of association.|Đo độ mạnh và hướng liên hệ.|r = −0.6
6|Correlational research|Nghiên cứu tương quan|Examine association without manipulating variables.|Xét liên hệ mà không thao tác biến.|Age and accuracy|Tuổi và độ chính xác
6|Counterbalancing|Đối cân|Vary order or assignment to balance nuisance effects.|Luân phiên thứ tự hoặc phân bổ để cân bằng ảnh hưởng phụ.|AB / BA
6|Covariate|Đồng biến|A predictor included for adjustment.|Biến dự báo dùng để hiệu chỉnh.|Initial score|Điểm ban đầu
7|Credibility|Tính khả tín|How convincing the interpretation is in context.|Mức thuyết phục của diễn giải trong bối cảnh.|Participant feedback|Phản hồi từ người tham gia
5|Criterion-related validity|Độ giá trị theo tiêu chí|Compare a measure to an external criterion.|Đối chiếu phép đo với tiêu chí bên ngoài.|Independent rating|Đánh giá độc lập
6|Critical value|Giá trị tới hạn|A boundary for a test decision.|Ngưỡng quyết định trong kiểm định.|z = ±1.96 (α = .05, two-sided)|z = ±1,96 (α = 0,05, hai phía)`);
  add(466, `
5|Cronbach’s α|Alpha của Cronbach|An index of internal consistency.|Chỉ số nhất quán nội tại.|α = .82
7|Cyclical data analysis|Phân tích theo chu kỳ|Alternate collection and analysis to refine focus.|Luân phiên thu và phân tích để thu hẹp trọng tâm.|Interview → code → ask again|Hỏi → gán mã → hỏi lại
3|Data|Dữ liệu|Evidence collected for analysis.|Tư liệu thu để phân tích.|Scores, recordings|Điểm, bản ghi
3|Data collection|Thu thập dữ liệu|Gather evidence systematically.|Thu bằng chứng có hệ thống.|Keep field notes|Ghi chép hiện trường
3|Data elicitation|Gợi tạo dữ liệu|Use prompts to obtain target responses.|Dùng kích thích để thu phản hồi cần nghiên cứu.|Picture prompt|Tranh gợi ý
4|Data sampling|Lấy mẫu dữ liệu|Select a subset for analysis.|Chọn một phần dữ liệu để phân tích.|Every fifth turn|Mỗi lượt thứ năm
1|Debriefing|Giải thích sau nghiên cứu|Explain the study afterwards and answer questions.|Giải thích sau khi tham gia và giải đáp thắc mắc.|Reveal task purpose|Nêu mục đích nhiệm vụ
6|Degrees of freedom|Bậc tự do|Independent information remaining after constraints.|Lượng thông tin độc lập còn lại sau ràng buộc.|df = n − 1 (paired t)|df = n − 1 (t theo cặp)
6|Delayed posttest|Hậu kiểm trì hoãn|Measure retention after a delay.|Đo khả năng duy trì sau một thời gian.|Four weeks later|Bốn tuần sau
7|Dependability|Tính nhất quán của quy trình|Trace how procedures support findings over time.|Theo dõi cách quy trình làm cơ sở cho phát hiện qua thời gian.|Decision log|Nhật ký quyết định
5|Dependent variable|Biến phụ thuộc|The outcome measured.|Kết quả được đo.|Pauses per minute|Số lần ngừng mỗi phút`);
  add(467, `
7|Diary research|Nghiên cứu nhật ký|Analyze repeated personal accounts.|Phân tích các ghi chép cá nhân định kỳ.|Weekly entries|Bài ghi hằng tuần
5|Directional hypothesis|Giả thuyết có hướng|Predict which way an outcome changes.|Dự đoán chiều thay đổi của kết quả.|A > B
3|Discourse completion test (DCT)|Bài hoàn thành diễn ngôn|Supply a reply to a scenario.|Đưa ra lời đáp cho tình huống.|Apologize to a tutor|Xin lỗi gia sư
6|Distribution|Phân phối|How values are spread and how often they occur.|Cách giá trị phân bố và tần suất xuất hiện.|Score histogram|Biểu đồ tần số điểm
6|Duncan’s multiple range test|Kiểm định đa khoảng Duncan|A procedure for comparing ordered means.|Thủ tục so sánh các trung bình đã sắp thứ tự.|A, B, C
3|Dyad|Cặp tương tác|Two people working together.|Hai người cùng làm việc.|Tutor and learner|Gia sư và học viên
8|Effect of instruction research|Nghiên cứu hiệu quả giảng dạy|Study changes associated with teaching.|Xét thay đổi liên quan đến giảng dạy.|Grammar gains|Tiến bộ ngữ pháp
6|Effect size|Cỡ hiệu ứng|Magnitude of a difference or relationship.|Độ lớn của khác biệt hay mối liên hệ.|Cohen’s d = 0.4
3|Elicited imitation|Lặp lại theo mẫu|Hear and reproduce an utterance.|Nghe và nhắc lại phát ngôn.|Repeat a question|Lặp lại câu hỏi
3|Elicited narrative|Lời kể có gợi dẫn|Tell a story in response to a prompt.|Kể chuyện theo gợi ý.|Retell a silent film|Kể lại phim câm
7|Emic|Góc nhìn người trong cuộc|Use participants’ categories.|Dùng cách phân loại của người tham gia.|A learner’s label|Nhãn do học viên đặt
1|Empirical research|Nghiên cứu thực chứng|Use observed evidence to answer questions.|Dựa vào bằng chứng quan sát để trả lời câu hỏi.|Analyze recordings|Phân tích bản ghi
6|Eta squared (η²)|Eta bình phương|Proportion of total variation attributed to an effect.|Tỉ lệ biến thiên tổng gắn với một hiệu ứng.|η² = .08
1|Ethics review board|Hội đồng đạo đức|Committee reviewing research protections.|Hội đồng xét biện pháp bảo vệ người tham gia.|IRB
7|Ethnography|Dân tộc học|Study shared cultural practices from within a group.|Tìm hiểu tập quán văn hóa từ góc nhìn nội bộ nhóm.|Classroom norms|Chuẩn mực lớp học
7|Etic|Góc nhìn bên ngoài|Use an external analytic framework.|Dùng khung phân tích từ bên ngoài.|Researcher categories|Phân loại của nhà nghiên cứu
6|Experimental research|Nghiên cứu thực nghiệm|Manipulate a condition and compare outcomes under controlled conditions.|Thao tác một điều kiện và so kết quả trong điều kiện kiểm soát.|Randomized trial|Thử nghiệm ngẫu nhiên`);
  add(468, `
5|External validity|Độ giá trị bên ngoài|How far results apply beyond the study.|Phạm vi áp dụng kết quả ngoài nghiên cứu.|Other schools|Trường khác
5|Face validity|Độ giá trị bề mặt|How appropriate the instrument appears.|Công cụ trông có vẻ phù hợp đến đâu.|Speaking task for speaking|Đo nói bằng nhiệm vụ nói
6|Factor analysis|Phân tích nhân tố|Model latent dimensions behind related measures.|Mô hình hóa các chiều tiềm ẩn sau những phép đo liên hệ.|Anxiety items|Các mục đo lo âu
6|Factorial design|Thiết kế đa nhân tố|Study two or more factors together.|Xét từ hai yếu tố đồng thời.|2 × 2
6|Fisher’s exact test|Kiểm định chính xác Fisher|An exact test of association in a contingency table.|Kiểm định chính xác liên hệ trong bảng chéo.|2 × 2
7|Focus groups|Thảo luận nhóm tập trung|A moderator elicits discussion among participants.|Người điều phối gợi thảo luận giữa người tham gia.|Teacher panel|Nhóm giáo viên
6|Friedman test|Kiểm định Friedman|Compare related conditions using ranks.|So các điều kiện liên quan bằng thứ hạng.|Three repeated tasks|Ba nhiệm vụ đo lặp
5|Generalizability|Khả năng khái quát hóa|Extent to which a sample supports wider conclusions.|Mức mẫu cho phép suy rộng kết luận.|Sample → population|Mẫu → tổng thể
7|Grounded theory|Lý thuyết nền|Develop theory through systematic comparison of data.|Xây dựng lý thuyết bằng so sánh dữ liệu có hệ thống.|Model of self-correction|Mô hình tự sửa lỗi
7|Halo effect|Hiệu ứng hào quang|Here, responses shaped by perceived expectations.|Trong sách này, trả lời theo kỳ vọng mà người tham gia cảm nhận.|Praise to please|Khen để làm vui lòng
8|Hawthorne effect|Hiệu ứng Hawthorne|Behavior changes with awareness of observation.|Hành vi thay đổi khi biết mình được quan sát.|More participation|Tham gia nhiều hơn
1|Human subjects committee|Hội đồng bảo vệ người tham gia|Review studies involving people.|Xét duyệt nghiên cứu có con người tham gia.|IRB
5|Hypothesis|Giả thuyết|A prediction open to empirical testing.|Dự đoán có thể kiểm tra bằng dữ liệu.|A ≠ B`);
  add(469, `
5|Independent variable|Biến độc lập|A factor used to explain variation in outcomes.|Yếu tố dùng để lý giải biến thiên kết quả.|Planning time|Thời gian chuẩn bị
7|Inductive data analysis|Phân tích quy nạp|Develop categories from the data.|Rút nhóm phân loại từ dữ liệu.|Excerpts → themes|Trích đoạn → chủ đề
6|Inferential statistics|Thống kê suy luận|Use samples to draw conclusions under uncertainty.|Dùng mẫu để suy luận trong điều kiện bất định.|Confidence interval|Khoảng tin cậy
3|Information-exchange tasks|Nhiệm vụ trao đổi thông tin|Participants share information to complete a task.|Chia sẻ thông tin để hoàn thành nhiệm vụ.|Jigsaw|Ghép thông tin
3|Information-gap tasks|Nhiệm vụ có khoảng trống thông tin|One participant needs information another has.|Một bên cần thông tin bên kia nắm giữ.|Find differences|Tìm điểm khác nhau
1|Informed consent|Đồng thuận sau khi được cung cấp thông tin|Voluntary agreement based on understanding.|Tự nguyện đồng ý trên cơ sở hiểu rõ.|Permission to record|Cho phép ghi âm
1|Institutional review board (IRB)|Hội đồng thẩm định đạo đức|Review risks and safeguards for participants.|Xét nguy cơ và biện pháp bảo vệ người tham gia.|Protocol review|Xét đề cương
5|Instrument reliability|Độ tin cậy của công cụ|Consistency of measurements.|Sự nhất quán của kết quả đo.|Test–retest|Đo lặp lại
6|Intact class|Lớp có sẵn|Learners grouped before the research.|Lớp đã được xếp trước nghiên cứu.|Class 8A|Lớp 8A
6|Interaction effect|Hiệu ứng tương tác|One factor’s effect depends on another.|Tác động của yếu tố này phụ thuộc yếu tố kia.|Time × difficulty|Thời gian × độ khó
5|Internal validity|Độ giá trị nội tại|How well a design rules out competing causes.|Mức thiết kế loại trừ nguyên nhân cạnh tranh.|Control practice effects|Kiểm soát hiệu ứng luyện tập
7|Interpretive research|Nghiên cứu diễn giải|Investigate meanings in context.|Tìm hiểu ý nghĩa trong bối cảnh.|Meaning of silence|Ý nghĩa của im lặng
4|Inter-rater reliability|Độ tin cậy giữa người chấm|Consistency across different raters.|Mức nhất quán giữa những người chấm.|Cohen’s κ
4|Interval scale|Thang khoảng|Equal intervals with an arbitrary zero.|Khoảng bằng nhau với mốc 0 do quy ước.|°C`);
  add(470, `
5|Intervening variable|Biến xen vào|A factor that may affect the link under study.|Yếu tố có thể tác động đến quan hệ đang xét.|Anxiety|Lo âu
7|Interview|Phỏng vấn|Elicit accounts through conversation.|Thu lời kể qua trao đổi.|Follow-up questions|Câu hỏi đào sâu
5|Intra-rater reliability|Độ tin cậy trong cùng người chấm|Consistency of one rater across occasions.|Mức nhất quán của một người chấm qua nhiều lần.|Rescore essays|Chấm lại bài
3|Introspective methods|Phương pháp nội quan|Ask people to report their mental processes.|Đề nghị người tham gia thuật lại quá trình suy nghĩ.|Think-aloud|Nghĩ thành lời
7|Investigator triangulation|Đối chiếu giữa nhà nghiên cứu|Compare interpretations from different investigators.|Đối chiếu diễn giải của nhiều nhà nghiên cứu.|Two analysts|Hai người phân tích
10|IRIS|Kho công cụ nghiên cứu ngôn ngữ|Repository for language research materials.|Kho lưu trữ tư liệu nghiên cứu ngôn ngữ.|Task instructions|Hướng dẫn nhiệm vụ
6|Kendall’s tau|Tau của Kendall|Measure association between rankings.|Đo mức liên hệ giữa thứ hạng.|τ = .5
6|Kruskal–Wallis|Kiểm định Kruskal–Wallis|Compare independent groups using ranks.|So các nhóm độc lập bằng thứ hạng.|Three classes|Ba lớp
5|Kuder–Richardson 20|Hệ số KR-20|Internal consistency of binary items.|Nhất quán nội tại của các mục nhị phân.|0 / 1
8|Laboratory research|Nghiên cứu phòng thí nghiệm|Study behavior in controlled settings.|Nghiên cứu hành vi trong môi trường kiểm soát.|Timed reading|Đọc có bấm giờ
6|Linear regression|Hồi quy tuyến tính|Model a mean outcome as a linear function.|Mô hình hóa trung bình kết quả bằng hàm tuyến tính.|ŷ = a + bx
3|Magnitude estimation|Ước lượng độ lớn|Rate a stimulus relative to a reference.|Đánh giá kích thích so với mốc.|Reference = 100|Mốc = 100
6|Main effect|Hiệu ứng chính|A factor’s effect averaged over the other factor.|Hiệu ứng một nhân tố tính trung bình qua nhân tố kia.|Overall planning effect|Tác động chung của chuẩn bị
6|Mann–Whitney U|Kiểm định U Mann–Whitney|Rank comparison for two independent groups.|So thứ hạng giữa hai nhóm độc lập.|Class A vs B|Lớp A và B`);
  add(471, `
6|Mean|Trung bình cộng|Sum divided by the number of values.|Tổng chia cho số giá trị.|(2 + 4) ÷ 2 = 3
6|Measures of central tendency|Số đo xu hướng trung tâm|Describe a typical value.|Mô tả giá trị điển hình.|Mean, median|Trung bình, trung vị
6|Measures of dispersion|Số đo độ phân tán|Describe spread around a center.|Mô tả mức phân tán quanh tâm.|Standard deviation|Độ lệch chuẩn
6|Measures of frequency|Số đo tần số|Describe how often something occurs.|Cho biết mức độ xuất hiện.|12 / 20 = 60%
6|Median|Trung vị|Middle of ordered values.|Giá trị giữa dãy đã sắp xếp.|1, 4, 9 → 4
6|Meta-analysis|Phân tích gộp|Combine comparable effect sizes across studies.|Tổng hợp cỡ hiệu ứng tương thích từ nhiều nghiên cứu.|Pooled effect|Hiệu ứng gộp
7|Methodological triangulation|Đối chiếu phương pháp|Examine a question through several methods.|Xét cùng câu hỏi bằng nhiều phương pháp.|Interview + observation|Phỏng vấn + quan sát
9|Mixed-methods research|Nghiên cứu hỗn hợp|Integrate quantitative and qualitative evidence.|Tích hợp bằng chứng định lượng và định tính.|QUAN → QUAL
6|Mode|Mốt|Most frequent value.|Giá trị xuất hiện nhiều nhất.|2, 2, 4 → 2
5|Moderator variable|Biến điều tiết|Changes the strength or direction of a relationship.|Làm thay đổi độ mạnh hoặc hướng liên hệ.|Proficiency level|Trình độ
3|Moving window|Cửa sổ di động|Reveal successive segments of a stimulus.|Hiện lần lượt từng phần kích thích.|Word-by-word reading|Đọc từng từ
9|Multiple-methods research|Nghiên cứu đa phương pháp|Here, a label for mixed methods.|Trong sách, cách gọi khác của nghiên cứu hỗn hợp.|QUAL → QUAN
6|Multiple regression|Hồi quy bội|Predict an outcome from several variables.|Dự báo kết quả từ nhiều biến.|Age + practice|Tuổi + mức luyện tập
6|Multivariate analysis of variance (MANOVA)|Phân tích phương sai đa biến|Compare groups on several outcomes jointly.|So các nhóm trên nhiều biến kết quả cùng lúc.|Accuracy and speed|Độ chính xác và tốc độ`);
  add(472, `
3|Naturalistic data|Dữ liệu tự nhiên|Evidence from ordinary activity.|Dữ liệu từ hoạt động thường ngày.|Family conversation|Hội thoại gia đình
3|Naturalistic setting|Bối cảnh tự nhiên|An everyday environment for language use.|Môi trường sử dụng ngôn ngữ thường ngày.|A shop|Cửa hàng
4|Nominal scale|Thang định danh|Unordered category labels.|Nhãn phân loại không có thứ bậc.|L1
5|Non-directional hypothesis|Giả thuyết không hướng|Predict a difference without its direction.|Dự đoán có khác biệt nhưng không nêu chiều.|A ≠ B
6|Nonparametric statistics|Thống kê phi tham số|Methods with fewer distributional assumptions.|Phương pháp ít đòi hỏi giả định về dạng phân phối.|Mann–Whitney U
6|Normal distribution|Phân phối chuẩn|Symmetric bell-shaped probability distribution.|Phân phối xác suất đối xứng hình chuông.|N(0, 1)
6|Null hypothesis significance testing|Kiểm định ý nghĩa giả thuyết không|Assess data compatibility with a null model.|Đánh giá mức phù hợp của dữ liệu với mô hình giả thuyết không.|p < .05
10|OASIS|Kho tóm tắt nghiên cứu phổ thông|Plain-language summaries of language studies.|Tóm tắt nghiên cứu ngôn ngữ bằng lời dễ hiểu.|Teacher summary|Tóm tắt cho giáo viên
7|Observations|Quan sát|Systematic records of behavior or events.|Ghi chép có hệ thống hành vi hoặc sự kiện.|Field notes|Ghi chép hiện trường
8|Observer’s paradox|Nghịch lý người quan sát|Observation can alter the behavior being studied.|Quan sát có thể làm đổi hành vi cần nghiên cứu.|Formal speech on camera|Nói trang trọng khi quay
6|Omega squared (ω²)|Omega bình phương|Estimate the share of variance explained.|Ước tính tỉ lệ phương sai được giải thích.|ω² = .07
6|One-shot design|Thiết kế đo một lần|Observe performance at one point.|Quan sát kết quả tại một thời điểm.|One interview round|Một đợt phỏng vấn
5|One-way hypothesis|Giả thuyết một hướng|Specify a predicted direction.|Chỉ rõ chiều dự đoán.|A < B
3|On-line task|Nhiệm vụ đồng thời|Here, report thoughts during performance.|Trong sách, thuật lại suy nghĩ trong khi làm.|Think-aloud|Nghĩ thành lời`);
  add(473, `
3|Open role play|Đóng vai mở|Allow unscripted interaction to develop.|Cho tương tác diễn tiến không theo lời thoại cố định.|Negotiate a refund|Thương lượng hoàn tiền
5|Operationalize|Thao tác hóa|Specify observable indicators of a concept.|Quy định chỉ báo quan sát được của khái niệm.|Pauses per minute|Khoảng ngừng mỗi phút
4|Ordinal scale|Thang thứ bậc|Order values without assuming equal intervals.|Xếp thứ tự, không giả định khoảng bằng nhau.|A1, A2, B1
6|Outlier|Giá trị ngoại lệ|An observation far from the rest.|Điểm quan sát cách xa phần còn lại.|2, 3, 3, 4, 95
6|Paired t-test|Kiểm định t theo cặp|Test the mean of paired differences.|Kiểm định trung bình chênh lệch theo cặp.|Same learners twice|Đo cùng người hai lần
6|Parameters|Tham số|Numerical properties of a population or model.|Đặc trưng số của tổng thể hoặc mô hình.|μ, σ
6|Parametric statistics|Thống kê tham số|Inference based on a model with specified parameters.|Suy luận dựa trên mô hình có tham số xác định.|t-test|Kiểm định t
1|Participant|Người tham gia|Person contributing data to research.|Người cung cấp dữ liệu nghiên cứu.|Learner A|Học viên A
5|Participant attrition|Hao hụt mẫu|Loss of participants during a study.|Giảm số người tham gia trong quá trình nghiên cứu.|30 → 24
6|Pearson product-moment correlation|Tương quan Pearson|Measure linear association between numerical variables.|Đo liên hệ tuyến tính giữa các biến số.|r = .42
3|Pilot study|Nghiên cứu thử|Small preliminary test of feasibility and procedures.|Thử quy mô nhỏ để kiểm tra tính khả thi và quy trình.|Try instructions|Thử hướng dẫn
5|Population|Tổng thể|All cases of interest.|Toàn bộ đối tượng muốn tìm hiểu.|All B1 learners at a school|Mọi học viên B1 tại trường
6|Post-hoc analysis|Phân tích hậu nghiệm|Follow-up comparisons after an initial analysis.|So sánh tiếp sau phân tích ban đầu.|Tukey HSD
6|Posttest|Hậu kiểm|Measure performance after treatment.|Đo kết quả sau can thiệp.|End-of-course test|Kiểm tra cuối khóa
6|Posttest-only design|Thiết kế chỉ đo sau|Measure outcomes without an initial test.|Đo kết quả mà không làm tiền kiểm.|A → O, B → O
6|Statistical power|Lực kiểm định|Chance of detecting a specified effect when present.|Xác suất phát hiện một hiệu ứng xác định khi nó tồn tại.|1 − β = .80`);
  add(474, `
8|Practitioner research|Nghiên cứu của người thực hành|Investigate one’s own professional practice.|Nghiên cứu thực hành chuyên môn của chính mình.|Teacher inquiry|Giáo viên tự nghiên cứu
5|Predictive validity|Độ giá trị dự báo|How well scores predict later outcomes.|Mức điểm số dự báo được kết quả về sau.|Placement → final score|Đầu vào → cuối khóa
6|Pretest|Tiền kiểm|Initial measurement before treatment.|Đo ban đầu trước can thiệp.|Baseline score|Điểm ban đầu
6|Pretest/posttest design|Thiết kế đo trước và sau|Measure change across an intervention.|Đo thay đổi qua can thiệp.|O₁ → X → O₂
6|Probability|Xác suất|A number from zero to one describing likelihood.|Số từ 0 đến 1 biểu thị khả năng xảy ra.|P(A) = .25
7|Purpose sample|Mẫu có chủ đích|Select cases for their relevance to a question.|Chọn trường hợp theo mức liên quan đến câu hỏi.|Contrasting speakers|Người nói tương phản
7|Qualitative research|Nghiên cứu định tính|Explore experience, meaning and process.|Tìm hiểu trải nghiệm, ý nghĩa và quá trình.|Diary themes|Chủ đề nhật ký
7|Quantification|Lượng hóa|Represent observations numerically.|Biểu diễn quan sát bằng số.|Count coded episodes|Đếm đoạn đã gán mã
6|Quantitative research|Nghiên cứu định lượng|Measure differences, patterns or associations numerically.|Đo khác biệt, xu hướng hoặc liên hệ bằng số.|Compare mean scores|So điểm trung bình
6|Quasi-experimental research|Nghiên cứu bán thực nghiệm|Study an intervention without random assignment.|Nghiên cứu can thiệp không phân nhóm ngẫu nhiên.|Existing classes assigned by schedule|Chia lớp theo lịch có sẵn
3|Questionnaire|Bảng hỏi|Set of questions for collecting responses.|Tập hợp câu hỏi dùng để thu phản hồi.|Strategy checklist|Danh sách chiến lược
6|R|Ngôn ngữ R|Environment for statistical computing and graphics.|Môi trường tính toán thống kê và vẽ biểu đồ.|mean(x)
5|Random sample|Mẫu ngẫu nhiên|Selection follows a chance mechanism.|Chọn mẫu bằng cơ chế ngẫu nhiên.|Draw names|Bốc thăm tên
6|Range|Khoảng biến thiên|Maximum minus minimum.|Giá trị lớn nhất trừ nhỏ nhất.|9 − 2 = 7
4|Ratio scale|Thang tỉ lệ|Equal intervals and a true zero.|Khoảng bằng nhau với điểm không tuyệt đối.|Seconds|Giây
3|Reaction time|Thời gian phản ứng|Delay between stimulus and response.|Thời gian từ kích thích đến phản ứng.|520 ms
6|Regression line|Đường hồi quy|Fitted line for a predicted response.|Đường biểu diễn giá trị dự báo theo mô hình.|ŷ = 2 + 3x`);
  add(475, `
5|Reliability|Độ tin cậy|Consistency of measurements under comparable conditions.|Mức nhất quán của phép đo trong điều kiện tương đương.|Stable ratings|Điểm chấm ổn định
6|Repeated measures design|Thiết kế đo lặp|Obtain multiple measurements per person.|Thu nhiều số đo từ mỗi người.|0 s, 30 s
2|Replication|Nghiên cứu lặp lại|Repeat a study to assess its findings.|Thực hiện lại nghiên cứu để kiểm tra kết quả.|New cohort|Khóa học viên mới
5|Representativeness|Tính đại diện|How well a sample reflects its population.|Mức mẫu phản ánh tổng thể.|Similar age profile|Cơ cấu tuổi tương tự
1|Research|Nghiên cứu|Systematic investigation of a question.|Tìm hiểu có hệ thống một câu hỏi.|Classroom study|Khảo sát lớp học
1|Research protocol|Đề cương nghiên cứu|Plan detailing procedures and protections.|Kế hoạch nêu quy trình và biện pháp bảo vệ.|Recruitment plan|Kế hoạch tuyển người
2|Research question|Câu hỏi nghiên cứu|Specific question guiding an investigation.|Câu hỏi cụ thể định hướng nghiên cứu.|Who benefits?|Ai hưởng lợi?
2|Research report|Báo cáo nghiên cứu|Account of method, evidence and conclusions.|Trình bày phương pháp, bằng chứng và kết luận.|Journal article|Bài báo khoa học
5|Sampling|Chọn mẫu|Select cases from a population.|Chọn trường hợp từ tổng thể.|Stratified selection|Chọn phân tầng
6|SAS|Phần mềm SAS|Statistical analysis software.|Phần mềm phân tích thống kê.|PROC MEANS
6|Scheffé|Kiểm định Scheffé|Follow-up procedure for multiple contrasts.|Thủ tục hậu nghiệm cho nhiều đối sánh.|A vs (B + C) / 2
7|Semi-structured interview|Phỏng vấn bán cấu trúc|Use planned questions and flexible follow-ups.|Dùng câu hỏi định trước và hỏi thêm linh hoạt.|Can you elaborate?|Bạn nói rõ hơn được không?
3|Sentence matching|Ghép câu|Decide whether two presented sentences match.|Xác định hai câu được đưa ra có khớp nhau không.|Same or different?|Giống hay khác?
5|Simple random sample|Mẫu ngẫu nhiên đơn|Every possible sample of the given size has equal chance.|Mọi mẫu cùng cỡ có xác suất được chọn như nhau.|Lottery|Bốc thăm
3|Small group|Nhóm nhỏ|Several people collaborating on a task.|Một số người cùng thực hiện nhiệm vụ.|Three learners|Ba học viên
6|Spearman’s rho|Rho của Spearman|Measure monotonic association using ranks.|Đo liên hệ đơn điệu bằng thứ hạng.|ρ = .64`);
  add(476, `
5|Split-half procedure|Phương pháp chia đôi|Assess consistency by comparing halves of a test.|Xét nhất quán bằng cách so hai nửa bài kiểm tra.|Odd vs even items|Câu lẻ và câu chẵn
9|Split-methods research|Nghiên cứu kết hợp phương pháp|Another term used for mixed methods in the book.|Tên khác của nghiên cứu hỗn hợp trong sách.|QUAN + QUAL
6|SPSS|Phần mềm SPSS|Statistical analysis package.|Bộ phần mềm phân tích thống kê.|Frequencies|Tần số
6|Standard deviation|Độ lệch chuẩn|Spread measured in the original units.|Độ phân tán tính theo đơn vị gốc.|SD = 2
6|Standard error of the difference|Sai số chuẩn của chênh lệch|Sampling variability of an estimated difference.|Độ biến thiên do lấy mẫu của chênh lệch ước lượng.|SE(A − B)
6|Standard error of the mean|Sai số chuẩn của trung bình|Sampling variability of a sample mean.|Độ biến thiên của trung bình mẫu qua các mẫu.|s / √n
6|Standard scores|Điểm chuẩn hóa|Express scores relative to a common reference.|Biểu diễn điểm theo hệ quy chiếu chung.|z = 1
7|Standardized interview|Phỏng vấn chuẩn hóa|Ask participants the same questions in the same way.|Hỏi các đối tượng cùng câu hỏi theo cùng cách.|Fixed script|Kịch bản cố định
6|Statistic|Thống kê mẫu|Numerical summary computed from a sample.|Đại lượng tóm tắt tính từ mẫu.|x̄
3|Stimulated recall|Hồi tưởng có gợi dẫn|Use a cue to recall thoughts from an earlier task.|Dùng tín hiệu gợi nhớ suy nghĩ khi làm nhiệm vụ trước đó.|Video replay|Phát lại video
5|Stratified random sample|Mẫu ngẫu nhiên phân tầng|Sample randomly within defined subgroups.|Lấy mẫu ngẫu nhiên trong từng nhóm đã xác định.|By proficiency|Theo trình độ
6|Strength of association|Độ mạnh liên hệ|Magnitude of a relationship.|Mức độ gắn kết giữa các biến.|r = .80
7|Structured interview|Phỏng vấn có cấu trúc|Use a predetermined set of questions.|Dùng bộ câu hỏi định sẵn.|Same question order|Cùng thứ tự hỏi
4|Suppliance in obligatory contexts (SOC)|Tỉ lệ dùng dạng bắt buộc|Correct supplies divided by required contexts.|Số lần dùng đúng chia số ngữ cảnh bắt buộc.|8 / 10 = 80%
3|Survey|Khảo sát|Collect information from a sample of respondents.|Thu thông tin từ mẫu người trả lời.|Attitude survey|Khảo sát thái độ
6|SYSTAT|Phần mềm SYSTAT|Software for statistical analysis.|Phần mềm phân tích thống kê.|Regression|Hồi quy
5|Systematic sample|Mẫu hệ thống|Select at regular intervals after a starting point.|Chọn theo khoảng cách cố định từ điểm đầu.|Every tenth name|Cứ mười tên chọn một
6|T score|Điểm T|Standard score with mean 50 and SD 10.|Điểm chuẩn hóa có trung bình 50 và độ lệch chuẩn 10.|T = 50 + 10z`);
  add(477, `
8|Teacher-initiated research|Nghiên cứu do giáo viên khởi xướng|Teacher-led inquiry into teaching or learning.|Giáo viên chủ động tìm hiểu việc dạy hoặc học.|Action research|Nghiên cứu hành động
7|Theoretical triangulation|Đối chiếu lý thuyết|Interpret evidence through different theories.|Diễn giải bằng chứng qua nhiều lý thuyết.|Social and cognitive views|Góc nhìn xã hội và nhận thức
7|Thick description|Mô tả sâu|Detailed account linking events, context and meaning.|Mô tả chi tiết nối sự kiện, bối cảnh và ý nghĩa.|Turn in context|Lượt lời trong bối cảnh
3|Think-aloud|Nghĩ thành lời|Verbalize thoughts while doing a task.|Nói ra suy nghĩ khi đang thực hiện nhiệm vụ.|Explain choices while writing|Nói lý do lựa chọn khi viết
6|Time series design|Thiết kế chuỗi thời gian|Measure repeatedly around an intervention.|Đo nhiều lần trước và sau can thiệp.|OOO → X → OOO
4|Transcription conventions|Quy ước phiên âm|Agreed symbols for features of talk.|Ký hiệu thống nhất cho đặc điểm lời nói.|(0.8) = 0.8 s
4|Transcription software|Phần mềm phiên âm|Tools to link recordings with text.|Công cụ nối bản ghi với văn bản.|Time-aligned text|Bản chép gắn thời gian
7|Transferability|Khả năng chuyển giao|Whether insights apply in another context.|Khả năng áp dụng phát hiện sang bối cảnh khác.|Another class|Lớp khác
7|Triangulation|Đối chiếu đa nguồn|Compare evidence from different perspectives.|Đối chiếu bằng chứng từ các góc nhìn khác nhau.|Notes + interviews|Ghi chép + phỏng vấn
3|Truth-value judgment|Đánh giá giá trị chân lý|Decide whether a statement fits a situation.|Xét phát biểu có đúng với tình huống không.|True or false?|Đúng hay sai?
6|T-test|Kiểm định t|Test a mean or a difference of means.|Kiểm định trung bình hoặc chênh lệch trung bình.|Paired t-test|Kiểm định t theo cặp
4|T-unit|Đơn vị T|Independent clause with its dependent clauses.|Mệnh đề độc lập cùng các mệnh đề phụ thuộc.|I ran because it rained.|Tôi chạy vì trời mưa.
6|Tukey|Kiểm định Tukey|Compare all pairs of group means with error control.|So từng cặp trung bình nhóm có kiểm soát sai lầm.|A–B, A–C, B–C`);
  add(478, `
5|Two-way hypothesis|Giả thuyết hai hướng|Predict a relationship without specifying direction.|Dự đoán liên hệ nhưng không định trước chiều.|A ≠ B
6|Type I error|Sai lầm loại I|Reject a true null hypothesis.|Bác bỏ giả thuyết không khi nó đúng.|False positive|Dương tính giả
6|Type II error|Sai lầm loại II|Fail to reject a false null hypothesis.|Không bác bỏ giả thuyết không khi nó sai.|False negative|Âm tính giả
4|Type-token ratio|Tỉ lệ loại từ trên lượt từ|Distinct word forms divided by all word occurrences.|Số dạng từ khác nhau chia tổng số lượt từ.|go go home → 2/3|đi đi về → 2/3
8|Uptake sheets|Phiếu ghi nhận sau giờ học|Learners report what they think they learned.|Người học ghi lại điều họ cho là đã học được.|Today I learned…|Hôm nay em học được…
5|Validity|Độ giá trị|Support for the intended interpretation or inference.|Cơ sở cho cách diễn giải hay suy luận dự kiến.|Evidence for a speaking score|Căn cứ cho điểm nói
6|VARBRUL|Phần mềm VARBRUL|Statistical tools for linguistic variation.|Công cụ thống kê biến thể ngôn ngữ.|Pronunciation variants|Biến thể phát âm
5|Variable|Biến|A feature that can take different values.|Đặc điểm có thể nhận nhiều giá trị.|Age|Tuổi
3|Verbal reporting|Tường thuật bằng lời|Report thoughts or strategies verbally.|Thuật lại suy nghĩ hoặc chiến lược bằng lời.|Think-aloud|Nghĩ thành lời
1|WEIRD|Nhóm dân số WEIRD|Western, educated, industrialized, rich and democratic contexts.|Bối cảnh phương Tây, học vấn cao, công nghiệp hóa, giàu và dân chủ.|Sampling bias risk|Nguy cơ lệch mẫu
6|Wilcoxon rank-sum test|Kiểm định tổng hạng Wilcoxon|Rank-based comparison of two independent samples.|So hai mẫu độc lập bằng thứ hạng.|Mann–Whitney U
6|Within-group design|Thiết kế trong nhóm|Compare repeated observations of the same individuals.|So các lần đo trên cùng người tham gia.|A → B
6|Z scores|Điểm z|Distance from the mean in standard deviations.|Khoảng cách đến trung bình theo đơn vị độ lệch chuẩn.|z = (x − μ) / σ`);

  LX.page('research', {
    id: 'glossary', unit: 'tools', nav: 'Thuật ngữ Anh – Việt', en: 'Glossary', vi: 'Thuật ngữ Anh – Việt', pg: '463–478',
    blocks: [
      p(`Filter by term or example. Chapter links point to related topics. [Original glossary](${pdf(463)}) · [Flashcards](#research-cards)`,
        `Lọc theo từ hoặc ví dụ. Cột cuối dẫn đến chương liên quan. [Bảng gốc](${pdf(463)}) · [Thẻ ghi nhớ](#research-cards)`),
      w('gloss', {
        book: 'research', ph: 'validity, dinh tinh',
        source: x => `<br><a href="${pdf(x[5])}" target="_blank" rel="noopener">PDF · ${x[5]}</a>`,
      }),
    ],
  });
  LX.page('research', {
    id: 'cards', unit: 'tools', nav: 'Thẻ ghi nhớ', en: 'Flashcards', vi: 'Thẻ ghi nhớ',
    blocks: [p('Recall the other language before turning the card over. Switch the front language for a second round.',
      'Tự nhớ nghĩa ở ngôn ngữ kia trước khi lật. Đổi ngôn ngữ mặt trước để ôn chiều ngược lại.'), w('cards', { book: 'research' })],
  });
})();
