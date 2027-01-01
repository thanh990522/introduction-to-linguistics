# Nhập môn Ngôn ngữ học (introduction-to-linguistics)

Trang web song ngữ Anh – Việt để tự học ngôn ngữ học tiếng Anh, soạn theo ba giáo trình của Tô Minh Thanh (NXB Đại học Quốc gia TP. Hồ Chí Minh) và sách phương pháp nghiên cứu của Alison Mackey và Susan M. Gass. Mỗi cuốn sách là một tab.

| Tab | Sách | Tình trạng |
| --- | --- | --- |
| Hình thái học | *English Morphology* – Giáo trình Hình thái học tiếng Anh (2003) | Đủ 4 bài, 43 bài tập có đáp án và lời giải |
| Cú pháp học | *English Syntax* – Tài liệu ôn thi tuyển sinh sau đại học (2008) | Đủ 41 mục và 4 đề thi mẫu: 38 bài học, 54 bài tập của sách và 46 bài thêm đều có đáp án, lời giải; hơn 240 sơ đồ cây vẽ được từng bước |
| Ngữ nghĩa học | *English Semantics* – Giáo trình Ngữ nghĩa học tiếng Anh (2007) | Đủ 4 phần: 33 bài học, 45 bài tập của sách (546 câu) và 89 câu hỏi thêm đều có đáp án, lời giải; trọn danh sách Anh – Việt cuối sách |
| Nghiên cứu L2 | *Second Language Research: Methodology and Design* – Alison Mackey & Susan M. Gass (Routledge, ấn bản 3, 2022) | Tóm lược cả 10 chương, 162 bài trong sách có đề, đáp án và giải thích Anh – Việt, 227 mục thuật ngữ và thẻ ghi nhớ, 16 câu trắc nghiệm và 10 bài vận dụng có gợi ý |

## Mở trang web

Không cần cài đặt hay biên dịch. Mở tệp `index.html` bằng trình duyệt, hoặc bật GitHub Pages cho nhánh `main`.

Để đi thẳng đến sách thứ tư, mở `index.html#research`. Ba thẻ đầu trang dẫn đến chương 7 (định tính), 6 (định lượng) và 9 (hỗn hợp). Bên dưới là mục lục theo thứ tự sách. Bài học dùng chung một tình huống giả định về thời gian chuẩn bị trước khi nói. Mỗi chương có liên kết tới chương gốc, bài tập và hai phần đáp án mẫu bằng tiếng Anh trong PDF. Nếu trình đọc không hỗ trợ nhảy trang, cộng 19 vào số trang in để tìm trang PDF tương ứng.

Mở `index.html#research-ex1` đến `index.html#research-ex10` hoặc chọn **Bài tập** trong mục lục. Gồm 104 hoạt động *Time to Think* và *Time to Do* cùng 58 bài *More to Do and More to Think About*. Một số bài có nhiều ý được tách thành các mục riêng, tổng cộng có 171 mục mở đáp án. Đề được diễn đạt lại. Bấm số trang để xem nguyên đề hoặc gợi ý của sách. Câu mở có bài làm tham khảo. Ví dụ tự soạn được ghi nhãn riêng.

## Cấu trúc

| Đường dẫn | Nội dung |
| --- | --- |
| `index.html` | Khung trang, nạp dữ liệu và mã theo thứ tự |
| `assets/css/site.css` | Giao diện chung |
| `assets/css/syntax.css` | Giao diện riêng của tab Cú pháp học (màu, sơ đồ cây, dải chức năng) |
| `assets/css/semantics.css` | Giao diện riêng của tab Ngữ nghĩa học (màu, hội thoại, sơ đồ bao nghĩa, thang độ) |
| `assets/css/research.css`, `assets/research.svg` | Giao diện, biểu đồ và hình minh họa của tab Nghiên cứu L2 |
| `assets/js/core.js` | Cú pháp soạn thảo, các khối nội dung, sơ đồ cây |
| `assets/js/exercises.js` | Bài tập: chấm điểm, đáp án, lời giải |
| `assets/js/widgets.js` | Hoạt động tương tác (cắt hình vị, phòng cắt IC, thẻ ghi nhớ…) |
| `assets/js/syntax.js` | Sơ đồ cây cú pháp, dải chức năng, nhát cắt thành tố, các hoạt động của tab Cú pháp học |
| `assets/js/semantics.js` | Hội thoại “nói ra – muốn nói”, nét nghĩa, sơ đồ bao nghĩa, các hoạt động của tab Ngữ nghĩa học |
| `assets/js/app.js` | Tab, mục lục, tìm kiếm, song ngữ, nền tối, toàn màn hình |
| `data/morphology/` | Nội dung cuốn Hình thái học, mỗi bài một nhóm tệp |
| `data/syntax/` | Nội dung cuốn Cú pháp học: `section1`–`section4b` là bài học và đề thi, `appendix1`–`appendix3` là công cụ ôn tập, đính chính, tài liệu |
| `data/semantics/` | Nội dung cuốn Ngữ nghĩa học: `unit1`–`unit4d` là bài học và bài tập, `appendix1`–`appendix3` là công cụ ôn tập, đính chính, tài liệu, `words` là danh sách Anh – Việt của sách |
| `data/research/` | `meta` đăng ký sách và số trang, `tasks` chứa bài vận dụng, `chapters1-5` và `chapters6-10` chứa bài học, `review` có khung đề cương và bài ôn, `glossary` dùng cho tra cứu và thẻ nhớ |

Trong `data/research/exercises/`, mỗi tệp từ `1.js` đến `10.js` chứa bài của một chương. `index.js` ghép từng cặp đề, đáp án và giải thích với trang PDF. `materials.js` bổ sung dữ liệu làm bài ngay trên web.

Cách viết nội dung được ghi ở đầu tệp `assets/js/core.js`, `assets/js/exercises.js`, `assets/js/syntax.js` và `assets/js/semantics.js`.

## Nội dung đối chiếu với sách

Nhãn “tr. N” cho biết số trang trong sách in. Phần thêm vào có nhãn “ngoài sách” hoặc “câu hỏi thêm”. Lỗi in được sửa và liệt kê ở trang *Các chỗ đính chính* của ba giáo trình đầu. Bản PDF cuốn Cú pháp học thiếu trang 197 (danh mục tài liệu tham khảo), nên trang *Tài liệu tham khảo* của tab này được lập lại từ các trích dẫn trong sách.

## Bản quyền

Nội dung gốc thuộc các tác giả và chủ sở hữu bản quyền tương ứng. Phần giảng giải trên trang được viết lại bằng hai thứ tiếng; các đoạn trích nguyên văn đều ngắn và ghi nguồn. Phông chữ và biểu tượng: xem `assets/LICENSES.md`.
