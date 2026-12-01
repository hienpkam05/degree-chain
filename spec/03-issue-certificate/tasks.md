# Tasks — Cấp văn bằng

**Phiên bản: 1.0** · Trạng thái xem [`TASKS.md`](../../TASKS.md)

### ISSUE-1 · Model Certificate + admin — *Claude* · cần AUTH-1
- Theo data-model; validator `cert_code`, file PDF ≤ 10 MB; đăng ký Django admin (chỉ đọc các field on-chain).

### ISSUE-2 · Kiểm chứng tx cấp bằng — *Claude* · cần FOUND-7
- `chain.verify_issue_tx(tx_hash, cert_code, file_hash, wallet) -> IssueProof(block_number, issuer, issued_at)`; ném lỗi có thông báo theo bảng 1–7 trong design.

### ISSUE-3 · API `POST /certificates/` — *Claude* · cần ISSUE-1, ISSUE-2, AUTH-2
- Serializer multipart, tự tính `sha256`, gọi ISSUE-2, tự liên kết `student` theo `student_code`, trả `verify_url` từ `FRONTEND_VERIFY_URL`.

### ISSUE-4 · Test backend — *Claude*
| ID | Kịch bản | Kỳ vọng |
|---|---|---|
| T-IS1 | STUDENT gọi POST | 403 |
| T-IS2 | ISSUER, tx hợp lệ (mock web3) | 201, `file_hash` do backend tính |
| T-IS3 | Lần lượt sai từng điều kiện 2–7 | 400 đúng thông báo |
| T-IS4 | Gửi lại cùng `tx_hash` | 400 |
| T-IS5 | `student_code` khớp STUDENT | `student` được gán |

### ISSUE-5 · Trang `/issue` — *Codex* · cần AUTH-6, FOUND-6
- Form + stepper 5 bước; gọi contract qua Metamask; POST multipart; xử lý R-IS3, R-IS4, R-IS7.

### ISSUE-6 · Kết quả cấp bằng: QR + Etherscan — *Codex* · cần ISSUE-5
- Hiển thị tx hash, block, link Etherscan; QR `verify_url`; tải PNG.
- **Xong khi:** quét QR bằng điện thoại mở đúng `/verify?code=...`.
