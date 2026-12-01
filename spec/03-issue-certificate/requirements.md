# Requirements — Cấp văn bằng

**Phiên bản: 1.0**

## User story

- Là **ISSUER**, tôi muốn nhập thông tin sinh viên và tải file PDF văn bằng lên, ký giao dịch bằng Metamask, để văn bằng được ghi nhận trên blockchain.
- Là **ISSUER**, sau khi cấp tôi muốn có QR code chứa link xác minh để in lên văn bằng hoặc gửi cho sinh viên.

## Tiêu chí nghiệm thu

| ID | Tiêu chí |
|---|---|
| R-IS1 | Chỉ ISSUER đăng nhập + ví đúng + mạng đúng mới bấm được "Cấp". |
| R-IS2 | Frontend hiển thị từng bước: ① Tính hash → ② Chờ ký → ③ Chờ xác nhận block → ④ Lưu backend → ⑤ Xong. |
| R-IS3 | Từ chối ký trên Metamask → báo lỗi, **không** gọi backend. |
| R-IS4 | Contract revert → hiển thị thông báo tiếng Việt (vd. "Mã văn bằng này đã được cấp trước đó"). |
| R-IS5 | Backend chỉ lưu khi tự kiểm chứng tx: thành công, đúng contract, event có `certId == keccak256(cert_code)`, `fileHash == sha256(pdf)`, `issuer ==` ví của user. |
| R-IS6 | Gửi lại cùng `tx_hash` → bị từ chối. |
| R-IS7 | Tx thành công nhưng backend từ chối (vd. upload nhầm file) → hiển thị lỗi + tx hash, cho phép gửi lại form với file đúng (không cần tx mới). |
| R-IS8 | Kết quả hiển thị: tx hash, block, link Etherscan (Sepolia), QR của `verify_url`, nút tải QR PNG. |
| R-IS9 | `student_code` trùng với một STUDENT → văn bằng tự gắn vào tài khoản sinh viên đó. |
