/* Vận dụng theo chủ điểm cuối chương, có gợi ý tự soạn. */
(function () {
  const tasks = [
    [
      'Two pupils decline filming. How can they still participate in class?',
      'Hai học sinh từ chối ghi hình. Làm sao để các em vẫn học cùng lớp?',
      'Keep the lesson and opportunities the same. Test camera angles and microphones so neither images nor voices are captured. If that cannot be guaranteed, use a different data source.',
      'Giữ nguyên hoạt động và cơ hội học. Thử góc quay và micro để không thu hình lẫn tiếng của hai em. Nếu không bảo đảm được, hãy đổi nguồn dữ liệu.',
    ],
    [
      'Turn “Does motivation matter?” into a question you could answer in one term.',
      'Chuyển “Động lực có quan trọng không?” thành câu hỏi trả lời được trong một học kỳ.',
      'Among first-year students, how strongly do initial motivation ratings relate to vocabulary gains over twelve weeks? Measure vocabulary twice and avoid a causal claim.',
      'Ở sinh viên năm nhất, điểm động lực ban đầu liên hệ mạnh đến đâu với mức tăng điểm từ vựng sau 12 tuần? Đo từ vựng hai lần và tránh kết luận nhân quả.',
    ],
    [
      'How would you elicit embedded questions without giving learners a sentence to copy?',
      'Bạn sẽ gợi cho người học dùng câu hỏi gián tiếp thế nào mà không cho sẵn câu để chép?',
      'Have a reporter collect questions from classmates, then tell an absent friend what everyone asked. Pilot the task to see whether learners merely repeat direct questions.',
      'Cho một học viên đóng vai phóng viên thu câu hỏi của cả lớp rồi kể cho bạn vắng mặt nghe mọi người đã hỏi gì. Thử trước xem người học có chỉ nhắc nguyên câu trực tiếp không.',
    ],
    [
      'A speaker stops for 0.4 seconds, says “um”, then pauses for 0.6 seconds. What do you code?',
      'Người nói im 0,4 giây, nói “ừm” rồi im 0,6 giây. Bạn gán mã thế nào?',
      'With the half-second rule, count one silent pause. The filler separates the two gaps. Give it its own code if filled pauses matter to the question.',
      'Theo ngưỡng nửa giây, tính một khoảng lặng. Tiếng đệm tách hai khoảng im. Gán mã riêng cho tiếng đệm nếu câu hỏi nghiên cứu cần đến nó.',
    ],
    [
      'One class receives drills from teacher A, another does projects with teacher B. Can a difference be attributed to the method?',
      'Một lớp luyện mẫu với giáo viên A, lớp kia làm dự án với giáo viên B. Có thể quy chênh lệch cho phương pháp không?',
      'Teacher and method vary together. Have several teachers each use both methods with comparable groups. Check initial proficiency and time on task.',
      'Giáo viên và phương pháp cùng thay đổi. Có thể để mỗi giáo viên trong số nhiều người dạy cả hai cách cho các nhóm tương đương. Kiểm tra đầu vào và thời gian thực hiện.',
    ],
    [
      'Learners watch a model complaint or no model, then rate their own success from 1 to 5. Identify the variables and one limit.',
      'Học viên xem hoặc không xem mẫu lời phàn nàn, rồi tự đánh giá mức thành công từ 1 đến 5. Xác định biến và một giới hạn.',
      'Model exposure is the independent variable. The ordinal self-rating is the outcome. To assess actual performance as well, have independent raters judge recorded complaints without knowing the condition.',
      'Việc xem mẫu là biến độc lập. Mức tự đánh giá theo thứ bậc là biến phụ thuộc. Để đo cả biểu hiện thực tế, nhờ người chấm độc lập nghe bản ghi mà không biết điều kiện của người nói.',
    ],
    [
      'Two coworkers are learning English at work. How could you study how each learns to ask for help?',
      'Hai đồng nghiệp học tiếng Anh tại nơi làm việc. Làm sao tìm hiểu mỗi người học cách nhờ giúp đỡ?',
      'Follow each case across several shifts with permission. Compare requests in field notes with each learner’s recollections. Look for exceptions when the listener or workload changes.',
      'Xin phép theo dõi từng trường hợp qua nhiều ca. So lời nhờ trong ghi chép với hồi tưởng của từng người. Tìm ngoại lệ khi người nghe hoặc khối lượng công việc thay đổi.',
    ],
    [
      'A class reports learning new idioms today. How would you check later use?',
      'Cả lớp cho biết hôm nay đã học được thành ngữ mới. Bạn sẽ kiểm tra việc sử dụng về sau thế nào?',
      'Collect uptake sheets now. Next week, set up a role play with natural opportunities for the idioms. Compare reported learning with appropriate use and note missing opportunities.',
      'Thu phiếu ghi nhận ngay. Tuần sau, tổ chức đóng vai có cơ hội dùng thành ngữ tự nhiên. Đối chiếu điều học viên báo cáo với cách dùng phù hợp và ghi nhận chỗ thiếu cơ hội.',
    ],
    [
      'Design a mixed study of why teenagers choose a foreign language. Where do the two phases connect?',
      'Thiết kế nghiên cứu hỗn hợp về lý do thiếu niên chọn ngoại ngữ. Hai pha nối nhau ở đâu?',
      'Interview a varied group, derive categories such as family ties or future work, then turn these into survey items for a wider sample. Keep an open option for missing reasons. Integration starts when themes shape the questionnaire.',
      'Phỏng vấn nhóm đa dạng, rút các chủ đề như quan hệ gia đình hay nghề nghiệp rồi chuyển thành mục khảo sát cho mẫu rộng hơn. Chừa ô mở cho lý do còn thiếu. Việc tích hợp bắt đầu khi chủ đề định hình bảng hỏi.',
    ],
    [
      'Revise the claim “Planning makes everyone more fluent” using the four illustrative cases.',
      'Dùng bốn trường hợp minh họa để sửa kết luận “Chuẩn bị giúp tất cả mọi người nói trôi chảy hơn”.',
      'Three of four speakers paused less often with planning, and the mean fell by two pauses per minute. One speaker showed no change. This small illustration measures only one aspect of fluency.',
      'Khi được chuẩn bị, ba trong bốn người ngừng ít hơn, trung bình cả nhóm giảm hai lần mỗi phút. Một người không đổi. Ví dụ nhỏ này chỉ đo một mặt của độ trôi chảy.',
    ],
  ];

  LX.store.research.task = (chapter, pg) => {
    const [en, vi, answer, translation] = tasks[chapter - 1];
    return LX.B.ex({
      id: 'apply', type: 'open', title: 'Apply it · Vận dụng', short: 'Vận dụng',
      own: 'Phỏng theo chủ điểm tr. ' + pg + ' · Gợi ý tự soạn',
      en, vi, items: [{ a: `<span class="research-pair">${LX.B.nm(answer, translation)}</span>` }],
    });
  };
})();
