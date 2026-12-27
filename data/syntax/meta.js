/* Sách 2: English Syntax. Khai báo sách, trang chủ của sách. */
(function () {
  const { p, lead, h, cards, tip, ul, st } = LX.B;

  LX.book({
    id: 'syntax', en: 'English Syntax', vi: 'Cú pháp học',
    units: [
      { id: 'u1', en: 'Word classes', vi: 'Section 1. Từ loại', open: true },
      { id: 'u2', en: 'Types of phrases, clauses and sentences', vi: 'Section 2. Cụm từ, mệnh đề và câu' },
      { id: 'u3', en: 'Grammatical relations', vi: 'Section 3. Quan hệ ngữ pháp' },
      { id: 'u4', en: 'Sample tests', vi: 'Section 4. Đề thi mẫu' },
      { id: 'tools', en: 'Study tools', vi: 'Công cụ ôn tập', open: true },
    ],
    foot: `<p>Nội dung theo: Tô Minh Thanh (2008), <i>English Syntax: Tài liệu ôn thi tuyển sinh sau đại học chuyên ngành Giảng dạy tiếng Anh</i>, tái bản lần thứ nhất có chỉnh sửa, NXB Đại học Quốc gia TP. Hồ Chí Minh. Nhãn <span class="pg">tr. N</span> chỉ số trang trong sách in.</p>
      <p>Phần giảng giải được viết lại bằng hai thứ tiếng; định nghĩa trích nguyên văn đều ghi nguồn. Khối có nhãn “ngoài sách” là phần bổ sung. Xem <a href="#syntax-errata">các chỗ đính chính</a> và <a href="#syntax-refs">tài liệu tham khảo</a>.</p>`,
  });

  const chip = (k, t) => `<span class="sk c${k}">${t}</span>`;

  LX.page('syntax', {
    id: '', nav: 'Trang đầu sách', en: 'English Syntax', vi: 'Cú pháp học tiếng Anh',
    crumb: 'Tô Minh Thanh · NXB Đại học Quốc gia TP. Hồ Chí Minh, 2008',
    hero: 'two',
    heroOpts: {
      title: 'Cùng những từ ấy, cùng thứ tự ấy, mà hai nghĩa',
      sub: 'Từ ngữ không đổi. Cái thay đổi là cấu trúc, và cấu trúc chính là thứ cú pháp học nghiên cứu.',
      items: [
        { w: 'He killed the robber with a knife.', s: 'the robber with a knife', r: [
          { en: '*He* used a knife.', vi: 'Anh ta dùng dao để giết tên cướp.', t: "(S (NP (PRO He)) (VP1 (VP2 (Vgrp:monotrans^ killed) (NP:dO^ the robber)) (AdvP:opA_of_Instrument (PP^ with a knife.))))", say: '*with a knife* gắn vào cụm động từ: nó cho biết anh ta giết bằng gì.' },
          { en: '*The robber* had a knife.', vi: 'Tên cướp bị giết là tên có mang dao.', t: "(S (NP (PRO He)) (VP (Vgrp:monotrans^ killed) (NP1:dO (NP2^ the robber) (AP (PP^ with a knife.)))))", say: '*with a knife* nằm trong cụm danh từ: nó cho biết tên cướp nào.' },
        ] },
        { w: 'the old Rumanian history teacher', s: 'old Rumanian history teacher', r: [
          { en: 'an old Rumanian who teaches history', vi: 'thầy giáo dạy sử, đã già, người Ru-ma-ni', t: "(NP (DET (ART the)) (N'1 (AP1 (A1 old)) (N'2 (AP2 (A2 Rumanian)) (N'3 (headComN (ModN history) (headN teacher))))))" },
          { en: 'someone who teaches old Rumanian history', vi: 'người dạy môn cổ sử Ru-ma-ni', t: "(NP (DET (ART the)) (N'1 (AP1 (ModNP (DET φ) (N'3 (AP2 (A1 old)) (N'4 (AP3 (A2 Rumanian)) (N'5 (headN2 history)))))) (N'2 (headN1 teacher))))" },
          { en: 'an old person who teaches Rumanian history', vi: 'thầy giáo già dạy môn lịch sử Ru-ma-ni', t: "(NP (DET (ART the)) (N'1 (AP1 (A1 old)) (N'2 (AP2 (ModNP (DET φ) (N'4 (AP3 (A2 Rumanian)) (N'5 (headN2 history))))) (N'3 (headN1 teacher)))))" },
        ] },
        { w: 'more exciting ideas', r: [
          { en: 'more ideas that are exciting', vi: 'thêm nhiều ý tưởng hấp dẫn nữa', t: "(NP (DET φ) (N'1 (AP1 (QA:ComparA more)) (N'2 (AP2 (A exciting)) (N'3 (headN ideas)))))" },
          { en: 'ideas that are more exciting', vi: 'những ý tưởng hấp dẫn hơn', t: "(NP (DET φ) (N'1 (AP (DEG:ComparAdv more) (headA exciting)) (N'2 (headN ideas))))" },
        ] },
      ],
    },
    blocks: [
      lead('Syntax studies how words combine into phrases, clauses and sentences.', 'Cú pháp học nghiên cứu cách từ kết hợp thành cụm từ, mệnh đề và câu.'),
      p('Switch between the readings on the board above. Not a single word changes, yet the meaning does, because the words are grouped differently. A **tree diagram** makes that grouping visible. By the end of the book you will be able to draw such a tree for almost any English sentence.',
        'Hãy bấm qua lại giữa các cách hiểu trên bảng. Không từ nào thay đổi, vậy mà nghĩa đổi, vì các từ được gom nhóm khác nhau. **Sơ đồ cây** làm cho cách gom nhóm ấy hiện ra trước mắt. Học hết sách, bạn sẽ tự vẽ được cây cho gần như mọi câu tiếng Anh.'),

      h('', 'How to read a tree', 'Cách đọc sơ đồ cây'),
      st({ n: '(18)a', en: 'Phil sunbathed beside a stream.', vi: 'Phil nằm phơi nắng bên một con suối.', t: '(S (NP (PropN Phil)) (VP1 (VP2 (Vgrp:intrans^ sunbathed)) (AdvP:opA_of_Location (PP^ beside a stream.))))' }),
      ul(
        ['Read from the top down. The whole sentence is **S**; each fork shows what a larger unit is made of.', '**Đọc từ trên xuống.** Cả câu là **S**; mỗi chỗ rẽ nhánh cho biết một đơn vị lớn gồm những phần nào.'],
        ['A **triangle** covers a group of words that is not analysed further.', '**Tam giác** phủ lên một nhóm từ không cần phân tích sâu hơn.'],
        ['Square brackets under a label give extra information, for example the **function** of the unit or the type of the verb.', '**Ngoặc vuông** dưới nhãn ghi thêm thông tin, ví dụ **chức năng** của đơn vị hoặc loại động từ.'],
        ['**Bold** words are heads: the word that a phrase is built around.', 'Từ **in đậm** là từ trung tâm: từ mà cả cụm xoay quanh.'],
        ['The symbol **φ** marks a position left unfilled, and **[E]** a subject that is understood but not spoken.', 'Ký hiệu **φ** đánh dấu một vị trí bỏ trống, còn **[E]** là chủ ngữ hiểu ngầm, không nói ra.'],
      ),
      tip('Chạm vào một nhãn bất kỳ để xem tên đầy đủ và phạm vi của nó. Bấm **Vẽ từng bước** để cây mọc ra từng tầng, giống như khi bạn tự vẽ trên giấy. Danh sách đầy đủ các nhãn ở trang [Bảng ký hiệu](#syntax-sym).', 'Cây trên trang này bấm được'),

      h('', 'Colour code', 'Bảng màu dùng suốt cuốn sách'),
      cards([
        { en: `${chip('n', 'NP')} noun phrase`, vi: 'cụm danh từ', body: ['*the lonely man*', 'người đàn ông cô độc'] },
        { en: `${chip('v', 'VP')} verb phrase`, vi: 'cụm động từ', body: ['*lost his wallet*', 'làm mất ví'] },
        { en: `${chip('a', 'AP')} adjective phrase`, vi: 'cụm tính từ', body: ['*very enthusiastic*', 'rất hăng hái'] },
        { en: `${chip('d', 'AdvP')} adverb phrase`, vi: 'cụm trạng từ', body: ['*very enthusiastically*', 'một cách rất hăng hái'] },
        { en: `${chip('p', 'PP')} prepositional phrase`, vi: 'cụm giới từ', body: ['*beside a stream*', 'bên một con suối'] },
        { en: `${chip('s', 'S')} sentence, clause`, vi: 'câu, mệnh đề', body: ['*Phil sunbathed.*', 'Phil phơi nắng.'] },
      ], { min: 210 }),

      h('', 'The four sections', 'Bốn phần của sách'),
      cards([
        { href: 'syntax-u1-1', ic: 'case-sensitive', en: '1. Word classes', vi: 'Từ loại', body: ['What a word class is, and two ways of recognising one: by the shape of the word and by its seat in the sentence.', 'Từ loại là gì, và hai cách nhận ra nó: nhìn hình dạng của từ, hoặc nhìn chỗ ngồi của từ trong câu.'], ex: 'Tr. 1–14 · 8 bài tập' },
        { href: 'syntax-u2-1', ic: 'network', en: '2. Phrases, clauses and sentences', vi: 'Cụm từ, mệnh đề và câu', body: ['Noun phrases and everything that can modify a noun, the classes of English verbs, and how clauses are joined into sentences.', 'Cụm danh từ và mọi thứ có thể bổ nghĩa cho danh từ, các loại động từ tiếng Anh, và cách mệnh đề ghép thành câu.'], ex: 'Tr. 15–98' },
        { href: 'syntax-u3-1', ic: 'git-fork', en: '3. Grammatical relations', vi: 'Quan hệ ngữ pháp', body: ['Heads, modifiers, complements and adjuncts; structural ambiguity; phrase structure rules; deep and surface structure.', 'Trung tâm, bổ nghĩa, bổ ngữ và trạng ngữ; hiện tượng mơ hồ về cấu trúc; quy tắc cấu trúc cụm từ; cấu trúc sâu và cấu trúc bề mặt.'], ex: 'Tr. 99–177' },
        { href: 'syntax-u4-1', ic: 'clipboard-check', en: '4. Sample tests', vi: 'Đề thi mẫu', body: ['Four real entrance examinations in Linguistics, with the printed keys and a detailed explanation of every answer.', 'Bốn đề thi tuyển sinh thật của môn Ngôn ngữ học, kèm đáp án của sách và lời giải chi tiết cho từng câu.'], ex: 'Tr. 178–196 · 4 đề' },
      ], { min: 270 }),

      h('', 'How to study here', 'Cách học trên trang này'),
      ul(
        ['', '**Đọc hai cột.** Tiếng Anh bên trái (chữ có chân), tiếng Việt bên phải (chữ không chân). Nút **Song ngữ / EN / VI** ở góc trên cho phép ẩn bớt một thứ tiếng để tự kiểm tra.'],
        ['', '**Tự vẽ trước, xem sau.** Gặp một cụm từ mới, hãy vẽ cây ra giấy rồi mới so với cây trên trang.'],
        ['', '**Làm bài rồi mới mở đáp án.** Mỗi câu có đáp án và lời giải riêng. Kết quả được lưu trên máy của bạn.'],
        ['', '**Tìm nhanh.** Nhấn phím / rồi gõ tiếng Anh hoặc tiếng Việt, không cần dấu.'],
        ['', '**Ôn lại** bằng [trang tổng kết](#syntax-sum), [thẻ ghi nhớ](#syntax-cards), [bảng thuật ngữ](#syntax-terms) và [phòng tập gắn nhãn cây](#syntax-lab).'],
      ),
      h('', 'Who the book is for', 'Sách viết cho ai', 'vi'),
      p('In the preface (dated 20 January 2005) the author explains that few foreign textbooks match the syllabus of the entrance examination for the Master’s programme in TESOL at the University of Social Sciences and Humanities, Vietnam National University – Ho Chi Minh City. This book fills that gap. It is also meant for undergraduates taking the Syntax course, for graduate students, and for teachers in in-service training who take Linguistics.',
        'Trong Lời nói đầu (đề ngày 20-1-2005), tác giả cho biết không phải sách nước ngoài nào cũng khớp với đề cương thi tuyển sinh sau đại học chuyên ngành Giảng dạy tiếng Anh của Trường Đại học Khoa học Xã hội và Nhân văn, ĐHQG TP. Hồ Chí Minh; cuốn này ra đời để lấp chỗ trống đó. Sách cũng dành cho sinh viên học môn Syntax, học viên cao học và giáo viên các khoá bồi dưỡng học môn Linguistics. Đề cương thi in đầu sách được tóm lại ở trang [Đề cương ôn thi](#syntax-plan).'),
    ],
  });
})();
