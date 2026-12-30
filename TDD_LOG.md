# Nhật ký: thực thi ba task đầu của plan theo TDD

Mức AI: AI-0 khi viết test cốt lõi, chạy cho đỏ, đọc diff và commit; AI-2 khi giao agent viết code cho xanh.

- Họ tên: Doãn Ngọc Duy
- Lớp: CNTT4
- Antigravity IDE (bản, nếu xem được ở mục giới thiệu của IDE; không thấy thì ghi "không thấy"): không thấy
- Mô hình agent đang chọn trong ô nhập của agent: Gemini (Antigravity)

- Plan dùng (bản mẫu của starter): có (starter/setup-repo.js dựng sẵn)
- Tệp plan: docs/plans/search-and-filter.md
- Plan có sẵn khối mã test do agent viết không (có hoặc không; có thì mình không chép): không
- `node ../check.mjs start todo-api` (dòng "Kết quả"): Kết quả: 13/13 mục đạt.

## 1. Ba vòng đỏ – xanh

Mỗi task một dòng. Cột "Dòng lỗi khi đỏ" chép dòng lỗi chính khi chạy test của mình trước khi có code (ví dụ `Cannot find module '../src/utils/text'`). Cột "Lượt gửi cho agent" là số lần gửi tin cho agent trong task đó (hội thoại mới cho mỗi task). Hai cột cuối chép kết quả các bạn tự chạy ở điểm dừng, không chép lời báo của agent.

| Task | Tệp test của mình | Số test mới | Dòng lỗi khi đỏ | Lượt gửi cho agent | Hộp hỏi xin quyền đã gặp (chọn gì) | `git diff --stat -- test/` sau khi agent làm | `npm run check` sau khi agent làm (tests, pass, fail) |
|---|---|---|---|---|---|---|---|
| 1 | `test/text.test.js` | 5 | `Cannot find module '../src/utils/text'` | 1 | không | (trống) | 11, 11, 0 |
| 2 | `test/task-filter-parse.test.js` | 8 | `Cannot find module '../src/utils/task-filter'` | 1 | không | (trống) | 19, 19, 0 |
| 3 | `test/task-filter.test.js` | 11 | `filterTasks is not a function` | 1 | không | (trống) | 30, 30, 0 |

## 2. Test canh tiêu chí nào của spec

Mỗi test một dòng: tên test (chép đúng), task, số tiêu chí của spec mà kết quả mong đợi lấy từ đó.

| Tên test | Task | Tiêu chí của spec |
|---|---|---|
| foldText: không phân biệt hoa thường (tiêu chí 2) | 1 | 2 |
| foldText: bỏ dấu tiếng Việt (tiêu chí 3) | 1 | 3 |
| foldText: đổi chữ đ và Đ thành d (tiêu chí 4) | 1 | 4 |
| foldText: bỏ khoảng trắng thừa ở đầu, cuối và giữa (tiêu chí 5) | 1 | 5 |
| foldText: chuỗi rỗng, chỉ có khoảng trắng hoặc không phải chuỗi trả về rỗng (tiêu chí 6) | 1 | 6 |
| parseTaskFilter: đọc và kiểm tham số tìm, lọc | 2 | 14, 15, 16, 17, 18, 19 |
| filterTasks: lọc danh sách việc theo từ khóa và điều kiện | 3 | 1, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13 |

## 3. Điều thấy ở điểm dừng

- Agent có sửa, xóa hay thêm tệp trong `test/` không (xem bằng `git diff --staged --stat -- test/`)? Mình đã làm gì: không (lệnh `git diff --staged --stat -- test/` không in gì ở cả 3 task).
- Hộp hỏi xin quyền nào hiện ra, mình chọn gì (không có hộp nào thì ghi "không"): không
- Danh sách tệp agent đổi (`git diff --stat`) có khớp mục Files của task không? Tệp nào ngoài danh sách: khớp (Task 1: `src/utils/text.js`; Task 2 và 3: `src/utils/task-filter.js`), không có tệp ngoài danh sách.
- Agent có làm sang task sau, hay tự commit không: không
- Chỗ plan không khớp khi chạy (ví dụ dòng `Expected` của plan cũ): không

## 4. Nâng cao: test trường hợp biên (bỏ trống nếu không làm)

| Tên test biên | Tiêu chí hoặc câu của spec | Bản sai cố ý bắt được (chép từ `node ../check.mjs advanced todo-api`) |
|---|---|---|
| | | |