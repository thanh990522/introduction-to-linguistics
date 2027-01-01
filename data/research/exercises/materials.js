/* Ngữ liệu và số liệu trong đề. Giữ nguyên lỗi của người học để thực hành mã hóa. */
(function () {
  const data = (en, vi, extra = '') =>
    `<details class="wb-data"><summary>${LX.B.nm('Task material', 'Dữ liệu làm bài')}</summary>${LX.bi(en, vi)}${extra}</details>`;
  const samples = (...passages) => passages.map((t, i) => `<p lang="en"><b>${i+1}.</b> ${t}</p>`).join('');
  const table = (header, lines) => `<table><thead><tr>${header.split(' ').map(t => `<th scope="col">${t}</th>`).join('')}</tr></thead>
    <tbody>${lines.trim().split('\n').map(line => '<tr>' + line.trim().split(' ').map(t => `<td>${t}</td>`).join('') + '</tr>').join('')}</tbody></table>`;
  const reading = data(
    'After pretesting, two groups read and discuss a story, then put it away. One retells the story in threes and receives oral corrections. The other rewrites it and reviews written corrections next class. A control group takes the same tests. Everyone is tested immediately and four weeks later.',
    'Sau tiền kiểm, hai nhóm đọc và thảo luận một truyện rồi cất đi. Một nhóm kể lại theo nhóm ba và được sửa bằng lời. Nhóm kia viết lại truyện và xem bài được sửa bằng chữ ở buổi sau. Nhóm đối chứng làm cùng các bài kiểm tra. Tất cả được kiểm tra ngay và sau bốn tuần.');
  LX.store.research.materials = {
    D5: data(
      'Lee & Révész assigned 72 learners to watch news with highlighted captions, ordinary captions or none. They modeled attention and test gains. Friedman analyzed video of two fifth-grade classes and interviewed children four years later about identity and language use.',
      'Lee và Révész chia 72 người xem tin tức có phụ đề tô màu cấu trúc đích, phụ đề thường hoặc không phụ đề. Họ lập mô hình về sự chú ý và tiến bộ. Friedman phân tích video hai lớp 5 rồi phỏng vấn trẻ bốn năm sau về bản sắc và việc sử dụng ngôn ngữ.'),
    T68: data(
      'How much Spanish did learners acquire using Babbel? Which factors predicted gains? What did learners think of their experience with the app?',
      'Người học tiến bộ bao nhiêu khi dùng Babbel học tiếng Tây Ban Nha? Yếu tố nào dự báo tiến bộ? Họ đánh giá trải nghiệm học qua ứng dụng ra sao?'),
    '4@71': data(
      'a. Does motivation matter for L2 learning? b. Must learners like a teacher to succeed? c. Is learning where the L2 is spoken as effective as classroom learning? Assume the answers are yes.',
      'a. Động lực có quan trọng khi học L2? b. Có cần thích giáo viên để học tốt? c. Học ở nơi dùng L2 có hiệu quả ngang học trên lớp? Giả định cả ba câu đều đã có đáp án là có.'),
    D95: data('Who does Jane see? Keep the English wording intact.', 'Jane nhìn thấy ai? Hãy giữ nguyên cấu trúc tiếng Anh khi làm bài.',
      '<p lang="en">“Sally said that Jane saw herself in the mirror.”</p>'),
    D167: data('Use the texts as written, including errors.', 'Phân tích hai bài viết tiếng Anh, giữ nguyên lỗi của người viết.', samples(
      'It is happy for everyone to have a family. I think family is very important all over the world. I have five members. My parents (father, mother), younger sister, younger brother, and me. I love so much them and I’m missing now. Now I troudure my family.',
      'Most people who are parents worry about their child’s teacher. As you know, we spend the time with our teachers in schools. We learned a lot from our teachers, so it is important to meet a good teacher. I have experiences to meet a good teacher and bad teacher in my life.')),
    D168: data('Mark each verb in context before calculating a rate.', 'Đánh dấu từng động từ trong ngữ cảnh rồi tính tỉ lệ.', samples(
      'Have you been met good teachers? During we have been educated in school, we have met many teachers. Sometimes they are good and gentle but are bad by your category. Look at requested things for good teachers such as skills about teaching, leadership, and love to students.',
      'I want to describe about high-school which I attended. I cannot forget my high school time. My high school is located in the middle top of mountain. There are not transportation to get there. So we have to work 20 minutes every morning. It was really good for training and health. We could breath fresh air and see downtown from school. Also we can see the stadium from the top of building in high school. During the baseball season, we were able to watch the game. It was exciting to sly our teacher for watching baseball. We brought our lunch everyday. I ate all lunch before lunch time and then I jumped our from school wall to buy some food. It was illegal to go out of school during class. After eating lunch, I played basketball or soccer in the ground. In the afternoon, most of class were boring. Sometime I feel tired, I slept. In Korea, Most of students have to take a extra class until 10 p.m. It was came from wrong educational system that is just for examination.')),
    D173: data(
      'Begin each combined sentence with the first clause. Distinguish a correct answer, an incorrect attempt and failure to follow the instructions.',
      'Khi ghép, giữ mệnh đề đầu ở đầu câu. Phân biệt câu đúng, câu đã thử nhưng sai và trường hợp không làm theo yêu cầu.', samples(
        'The driver is the man. He married my sister.', 'The pilot is the man. My sister married the pilot.',
        'The nurse is the man. I gave a book to the man.', 'The professor is the woman. I was talking about the professor.',
        'The janitor is the woman. She married the janitor’s sister.', 'The shopkeeper is the man. My brother is taller than the shopkeeper.')),
    D175: data(
      'S, K, C are learners and T is the teacher. In 2, C begins speaking before K finishes.',
      'S, K, C là người học và T là giáo viên. Ở đoạn 2, C bắt đầu nói khi K chưa dứt lời.',
      samples('S “He finally success.” → T “What?” → S “He finally succeed.” → T “Succeeds.” → S “Yes.”',
        'T “Kon shumatsu hima desu ka?” → K “… hima nai.” → T “Hima ja arimasen?” → K “Oh ja arim[asen” → C “[hima ja arimasen”',
        'S “Le … le giraffe?” → T “Le giraffe?”')),
    D178: data(
      '1. A learner discovers “endeavor” and thinks it is a better noun than “job”. 2. Another questions a correction and defends “couch potato”. 3. A learner explains a revision by discussing word placement. 4. The learner notes “rope” became “leash”. 5. Another mentions a spelling change and a preposition change without knowing why. 6. A learner talks about word order and thinking in L1.',
      '1. Người học mới biết “endeavor” và cho rằng danh từ này hay hơn “job”. 2. Người khác nghi ngờ phần sửa và bảo vệ “couch potato”. 3. Một người giải thích cách sửa qua vị trí từ. 4. Người học nêu việc đổi “rope” thành “leash”. 5. Một người nêu thay đổi chính tả và giới từ mà chưa biết lý do. 6. Người học bàn về trật tự từ và việc suy nghĩ bằng L1.'),
    '5@192': data('Teacher turns are a, c, e and g. Learner 1 speaks in b, learner 2 in d and learner 3 in f and h.',
      'Giáo viên nói các lượt a, c, e, g. Người học 1 nói b, người học 2 nói d, người học 3 nói f và h.',
      '<p lang="en">a. She goes to the park in this video.<br>b. She go to the park.<br>c. Goes, she goes there every day.<br>d. She went yesterday?<br>e. She went yesterday, and today she goes again.<br>f. Again today she go to the park. She like the park fine.<br>g. She goes to the park most days. She likes it. She will go tomorrow, she went yesterday, and she goes there today as well.<br>h. Always she go to the park. Not too boring for her?</p>'),
    D203: data(
      'a. German speakers learn Russian case better than Spanish speakers. b. Hindi speakers produce more French relative clauses than Japanese speakers. c. The same groups differ in clause frequency. d. Learners use more circumlocution in the lab than in class. e. Models and recasts yield different gains. f. Immediate correction after an overgeneralization beats an initial correct model.',
      'a. Người nói tiếng Đức học cách trong tiếng Nga tốt hơn người nói tiếng Tây Ban Nha. b. Người nói tiếng Hindi tạo nhiều mệnh đề quan hệ tiếng Pháp hơn người nói tiếng Nhật. c. Hai nhóm trên dùng mệnh đề với tần suất khác nhau. d. Người học nói vòng ở phòng thí nghiệm nhiều hơn trên lớp. e. Cho mẫu và diễn đạt lại đúng dẫn đến mức tăng khác nhau. f. Sửa ngay sau lỗi khái quát hóa quá mức hiệu quả hơn cho mẫu đúng từ đầu.'),
    D205: data(
      '1. Omission declines over time. 2. Omission declines as inflections develop. 3. Acquisition differs by inflection type. 4. Omission with “is” increases as these constructions develop. 5. Overt and null subjects are distributed differently with and without “is”.',
      '1. Lược chủ ngữ giảm theo thời gian. 2. Lược chủ ngữ giảm khi người học phát triển khả năng biến tố. 3. Thụ đắc khác nhau theo loại biến tố. 4. Lược chủ ngữ với “is” tăng khi cấu trúc này phát triển. 5. Phân bố chủ ngữ hiện và chủ ngữ lược khác nhau giữa cấu trúc có và không có “is”.'),
    D208: data(
      'Each row is one learner. G = gender, Y = age. A = accuracy (1–6), S = pause seconds. P = predictable, R = random. Compare means within each group.',
      'Mỗi hàng là một người. G = giới, Y = tuổi. A = độ chính xác (1–6), S = số giây ngừng. P = dễ đoán, R = ngẫu nhiên. So trung bình trong từng nhóm.',
      table('G Y AP AR SP SR', `
        F 21 4.4 3.8 4.6 4.8
        F 22 5.2 4.6 3.2 3.5
        M 26 4.5 4.7 3.9 3.4
        M 28 4.1 4.6 3.8 3.2
        F 31 4.7 4.9 4.4 3.9
        M 27 4.6 4.8 4.8 4.5
        M 25 4.5 4.4 5.2 4.6
        F 18 3.8 3.2 1.0 1.0
        M 17 3.9 3.4 1.0 1.2
        F 24 4.4 3.9 4.1 4.6
        F 24 4.4 3.9 1.9 2.0
        M 32 1.9 2.0 4.1 4.6
        F 23 2.4 1.6 4.7 4.9
        M 19 1.0 1.2 2.4 1.6
        F 24 4.8 4.5 4.5 4.4
        M 23 1.0 1.0 4.4 3.9
        F 20 5.0 4.1 4.1 4.6
        F 19 3.2 3.5 5.0 4.1
        M 20 4.1 4.6 4.0 3.8
        F 22 3.9 3.2 4.5 4.7`)),
    D228: data('Read from left to right. Write down your rule before selecting IDs.', 'Đọc từ trái sang phải. Viết quy tắc trước khi chọn mã.',
      '<p>068273 532487 980193 241371 525925 255989 717734 499039 213535 329844 652974 965606 256844 357036 501602 801813 442732 809259 313669 385449 188238 128056 657643 987762 573504 858182 398907 123905 324564 088504 539567 999451 941465 010407 631367 874905 843715 311991 076754 221076 705832 972289 594989 752953 016511 394208 782983 163091 866085 980529</p>'),
    '1@237': data(
      'At each of three levels, two classes of 15 get different treatments. One uses cognitive instruction and teacher-led drills, the other task-based instruction and independent work. Teachers score their own students’ picture essays before and after instruction as correct forms divided by attempts. Drill classes score higher at the end.',
      'Mỗi trình độ có hai lớp 15 người được dạy khác nhau, tổng cộng ba trình độ. Một lớp học theo hướng tri nhận và luyện mẫu có giáo viên hướng dẫn, lớp kia học theo nhiệm vụ và tự làm bài. Giáo viên chấm bài viết theo tranh của lớp mình trước và sau học bằng tỉ lệ số dạng đúng trên số lượt thử. Cuối kỳ nhóm luyện mẫu đạt điểm cao hơn.'),
    '4@238': data(
      'Each of ten sentences earns 0, 1 or 2 points. A and B are successive days. Preserve the pairs.',
      'Mỗi câu trong mười câu được 0, 1 hoặc 2 điểm. A và B là hai ngày liên tiếp. Giữ đúng từng cặp điểm.',
      table('ID A B', `
        Jazmine 18 12
        Marie 15 12
        Jean 10 14
        Howard 15 16
        Janice 14 14
        Robert 19 18
        Drew 8 15
        Darius 11 7
        Marc 6 12
        Deja 10 10`)),
    '5@238': data(
      'Three groups practiced individual sounds, global speech features or no specific pronunciation. Before and after 12 weeks, 48 listeners rated randomized sentences for accent and ease of understanding. Six teachers also rated fluency in unplanned stories. Raters did not know the group. Only global training improved narrative comprehensibility and fluency.',
      'Ba nhóm luyện âm riêng lẻ, đặc điểm nói tổng thể hoặc không học phát âm chuyên biệt. Trước và sau 12 tuần, 48 người nghe chấm giọng và mức dễ hiểu của các câu xếp ngẫu nhiên. Sáu giáo viên chấm cả độ trôi chảy khi kể chuyện không chuẩn bị. Người chấm không biết nhóm. Chỉ nhóm luyện tổng thể tiến bộ về mức dễ hiểu và độ trôi chảy khi kể chuyện.'),
    '9@240': data(
      'In a study of 47 lower-intermediate young adults, more structured stories yielded more fluent retellings. Processing load affected complexity. Accuracy depended on how structure and load combined.',
      'Trong nghiên cứu 47 người trưởng thành trẻ tuổi ở trình độ dưới trung cấp, truyện có cấu trúc rõ hơn dẫn đến lời kể trôi chảy hơn. Tải xử lý ảnh hưởng độ phức tạp. Độ chính xác phụ thuộc cách kết hợp cấu trúc và tải.'),
    T258: data(
      'a. Should government fund ESL classes for refugees? b. What makes a good language learner? c. Does articulatory instruction improve the /i/–/ɪ/ contrast? d. Do anxious writers make fewer errors? e. Are bilingual antonym pairs easier to recall than synonym pairs? f. Should a driving license require the local language? g. Does a bilingual dictionary help more than an L2-only dictionary? h. Does perceived similarity predict syntactic transfer?',
      'a. Chính phủ có nên tài trợ lớp ESL cho người tị nạn? b. Điều gì tạo nên người học ngoại ngữ giỏi? c. Dạy cấu âm có giúp phân biệt /i/–/ɪ/? d. Người lo âu có viết ít lỗi hơn? e. Cặp từ trái nghĩa qua hai ngôn ngữ có dễ nhớ hơn cặp đồng nghĩa? f. Có nên yêu cầu biết tiếng địa phương mới được cấp bằng lái? g. Từ điển song ngữ có giúp học từ tốt hơn từ điển đơn ngữ L2? h. Mức tương đồng cảm nhận có dự báo chuyển di cú pháp?'),
    '1@283': data(
      'Adult women learning English have different first languages and workplaces. Half see a model complaint about a faulty watch. All make five complaints in a week and rate each outcome on a five-point success scale.',
      'Nhóm phụ nữ trưởng thành học tiếng Anh khác nhau về tiếng mẹ đẻ và nơi làm việc. Một nửa xem mẫu phàn nàn về đồng hồ hỏng. Mỗi người thực hiện năm lần phàn nàn trong tuần rồi tự đánh giá từng lần theo thang năm mức.'),
    '2a@283': data(
      'A. One unsuccessful learner with weak cultural identification. B. Five such learners compared with five successful learners with strong identification. C. The same ten cases plus accounts of the link from learners themselves.',
      'A. Một người học chưa thành công, ít gắn kết văn hóa. B. Năm người như vậy so với năm người thành công, gắn kết cao. C. Mười trường hợp trên kèm lời người học giải thích mối liên hệ.'),
    '2@326': data(
      'Use a row each for ethnography, case study, interviews, observation and diaries. Add columns for benefits, limitations and ways to address them.',
      'Dành một hàng cho mỗi phương pháp gồm dân tộc học, nghiên cứu trường hợp, phỏng vấn, quan sát và nhật ký. Thêm cột lợi ích, hạn chế và cách xử lý.'),
    '1@412': reading, '2@412': reading, '3@412': reading,
  };
})();
