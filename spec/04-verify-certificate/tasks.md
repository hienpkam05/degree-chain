# Tasks — Xác minh văn bằng

**Phiên bản: 1.0** · Trạng thái xem [`TASKS.md`](../../TASKS.md)

### VERIFY-1 · Trang xác minh on-chain qua Metamask — *Codex*
- Đọc `?code=`, hash PDF, gọi `verifyCertificate`, hiển thị 4 trạng thái.
- (Đã làm trước khi chia spec — trước đây là F3.)

### VERIFY-2 · Xác minh không cần Metamask — *Codex* · cần FOUND-6
- Chuyển sang provider của `chain.ts`: Metamask nếu có + đúng mạng, ngược lại `JsonRpcProvider(VITE_RPC_URL)`.
- **Xong khi:** T-VE-F1: trình duyệt ẩn danh không có Metamask xác minh được.

### VERIFY-3 · Model VerificationLog + API `/verify/` — *Claude* · cần FOUND-7, ISSUE-1
- Ghi log mọi lần gọi; lấy IP từ `REMOTE_ADDR` (hoặc `X-Forwarded-For` nếu có).

### VERIFY-4 · API `GET /certificates/{cert_code}/` public — *Claude* · cần ISSUE-1
- Serializer public riêng, không lộ field nhạy cảm.

### VERIFY-5 · Test backend — *Claude*
| ID | Kịch bản | Kỳ vọng |
|---|---|---|
| T-VE1 | `/verify/` với mock trả từng status | trả đúng status, tạo 1 `VerificationLog` |
| T-VE2 | NotFound | `certificate = null`, log có `certificate = null` |
| T-VE3 | Detail public | không có `student_code`, `file_hash`, link PDF |

### VERIFY-6 · Hiển thị 2 nguồn + thông tin văn bằng — *Codex* · cần VERIFY-2, VERIFY-3
- Gọi song song on-chain và `/verify/`; cảnh báo khi lệch; backend lỗi vẫn hiện kết quả on-chain.
