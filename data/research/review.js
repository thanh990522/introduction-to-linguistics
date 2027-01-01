/* Tình huống luyện tập tự soạn */
(function () {
  const { rows } = LX.store.research;
  const { p, lead, h, eq, ex, nm } = LX.B;
  LX.page('research', {
    id: 'plan', unit: 'tools', nav: 'Lập đề cương', en: 'Plan a study', vi: 'Lập đề cương nghiên cứu',
    blocks: [
      lead('Start with the decision you need to make. Which evidence would change your mind?',
        'Bắt đầu từ quyết định bạn cần đưa ra. Bằng chứng nào sẽ khiến bạn đổi ý?'),
      h('', 'One topic, three plans', 'Một đề tài, ba đề cương'),
      rows(
        ['[Qualitative](#research-ch7)', '[Định tính](#research-ch7)', 'How do writers decide which peer comments to use? Select contrasting drafts, replay revision decisions with writers and compare themes across cases.', 'Người viết quyết định dùng góp ý nào của bạn học ra sao? Chọn bản thảo tương phản, cùng người viết xem lại quyết định chỉnh sửa và đối chiếu chủ đề giữa các trường hợp.'],
        ['[Quantitative](#research-ch6)', '[Định lượng](#research-ch6)', 'How much does peer feedback affect writing scores? Randomly assign feedback or self-review, match revision time and compare gains using blinded ratings.', 'Góp ý của bạn học ảnh hưởng điểm viết bao nhiêu? Phân ngẫu nhiên vào nhóm nhận góp ý hoặc tự rà soát, giữ thời gian sửa bằng nhau và so mức tiến bộ khi người chấm không biết nhóm.'],
        ['[Mixed](#research-ch9)', '[Hỗn hợp](#research-ch9)', 'Why do gains vary? Use scores to select writers with large and small gains. Interview them, then link their revision strategies to the score changes.', 'Vì sao mức tiến bộ khác nhau? Dùng điểm chọn người tiến bộ nhiều và ít. Phỏng vấn rồi ghép chiến lược sửa bài của từng người với thay đổi điểm.']),
      h('', 'Draft your protocol', 'Khung tự viết đề cương'),
      eq('Question → sample → evidence → analysis → claim', 'Câu hỏi → mẫu → bằng chứng → phân tích → kết luận'),
      rows(
        ['1 · [Rationale](#research-ch2)', '1 · [Lý do](#research-ch2)', 'What is still unknown? Whose experience or which difference will you study?', 'Điều gì còn chưa rõ? Bạn sẽ tìm hiểu trải nghiệm của ai hoặc chênh lệch nào?'],
        ['2 · [Participants](#research-ch1)', '2 · [Người tham gia](#research-ch1)', 'Who is eligible? How will you recruit, obtain consent and protect recordings?', 'Ai đủ điều kiện? Bạn tuyển người, xin đồng thuận và bảo vệ bản ghi thế nào?'],
        ['3 · [Procedure](#research-ch3)', '3 · [Quy trình](#research-ch3)', 'What will each participant do, for how long and in what order? How will you pilot the task?', 'Mỗi người làm gì, trong bao lâu và theo thứ tự nào? Bạn thử nhiệm vụ trước ra sao?'],
        ['4 · [Analysis](#research-ch4)', '4 · [Phân tích](#research-ch4)', 'What is one unit? How will you code, compare, check quality and integrate evidence where relevant?', 'Một đơn vị là gì? Bạn mã hóa, so sánh, kiểm tra chất lượng và tích hợp bằng chứng khi cần thế nào?'],
        ['5 · [Limits](#research-ch10)', '5 · [Giới hạn](#research-ch10)', 'What alternative explanation remains? Which materials can you share responsibly?', 'Còn cách lý giải nào khác? Bạn có thể chia sẻ tư liệu nào một cách có trách nhiệm?']),
      p('[Test your design choices](#research-quiz)', '[Luyện cách chọn thiết kế](#research-quiz)'),
    ],
  });

  const question = (en, vi, a, why, reason, o) => ({ q: LX.bi(en, vi), a, w: LX.bi(why, reason), o });
  LX.page('research', {
    id: 'quiz', unit: 'tools', nav: 'Ôn ba phương pháp', en: 'Which design fits?', vi: 'Chọn thiết kế phù hợp',
    blocks: [
      ex({
        id: 'methods', title: 'Methods · Phương pháp', short: 'Phương pháp', type: 'choice', own: 'Câu hỏi thêm',
        en: 'Choose the best match for the purpose of each study.', vi: 'Chọn phương pháp phù hợp nhất với mục đích của từng nghiên cứu.',
        opts: [nm('Qualitative', 'Định tính'), nm('Quantitative', 'Định lượng'), nm('Mixed methods', 'Hỗn hợp')],
        items: [
          question('Compare mean vocabulary gains after two kinds of practice.', 'So sánh mức tăng điểm từ vựng trung bình sau hai cách luyện.', 1,
            'The outcome is a numerical contrast between conditions.', 'Kết quả cần tìm là chênh lệch bằng số giữa hai điều kiện.'),
          question('Interpret a learner’s diary and interviews to understand a change in identity.', 'Diễn giải nhật ký và phỏng vấn để hiểu sự thay đổi bản sắc của một người học.', 0,
            'Both sources help interpret experience in context.', 'Cả hai nguồn cùng giúp diễn giải trải nghiệm trong bối cảnh cụ thể.'),
          question('Use survey scores to select unusual cases and explain their patterns through interviews.', 'Dùng điểm khảo sát chọn trường hợp khác thường rồi phỏng vấn để lý giải kết quả của họ.', 2,
            'The numerical finding guides case selection and the accounts explain it.', 'Số liệu định hướng chọn trường hợp và lời kể giải thích kết quả đó.'),
        ],
      }),
      ex({
        id: 'designs', title: 'Designs · Thiết kế', short: 'Thiết kế', type: 'choice', own: 'Câu hỏi thêm',
        en: 'Look for the order, unit of comparison or source of bias.', vi: 'Chú ý thứ tự, đơn vị so sánh hoặc nguồn thiên lệch.',
        items: [
          question('The same learners do both tasks. How should scores be treated?', 'Cùng người học làm cả hai nhiệm vụ. Xử lý điểm thế nào?', 0,
            'The two scores share a speaker. Preserve each pair.', 'Hai điểm thuộc cùng một người. Giữ chúng thành cặp.', [nm('Paired', 'Theo cặp'), nm('Independent', 'Độc lập')]),
          question('A diary contradicts your main theme. What next?', 'Một nhật ký trái với chủ đề chính. Làm gì tiếp?', 1,
            'A contrasting case can reveal when the theme applies.', 'Trường hợp trái chiều có thể cho thấy khi nào chủ đề còn phù hợp.', [nm('Discard it', 'Loại bỏ'), nm('Revisit the theme', 'Xem lại chủ đề')]),
          question('Collect ratings and interviews concurrently with equal weight, then compare them.', 'Thu điểm đánh giá và phỏng vấn cùng lúc, coi trọng hai bên như nhau rồi đối chiếu.', 0,
            'Both strands contribute in parallel to the same question.', 'Hai phần song song cùng trả lời một câu hỏi.', [nm('Concurrent triangulation', 'Đối chiếu song song'), nm('Sequential explanatory', 'Tuần tự giải thích')]),
        ],
      }),
    ],
  });
})();
