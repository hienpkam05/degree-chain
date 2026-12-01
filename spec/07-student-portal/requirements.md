# Requirements — Cổng sinh viên

**Phiên bản: 1.0**

## User story

- Là **STUDENT**, tôi muốn xem danh sách văn bằng của mình, tải file PDF gốc và lấy QR xác minh, để gửi cho nhà tuyển dụng.

## Tiêu chí nghiệm thu

| ID | Tiêu chí |
|---|---|
| R-ST1 | STUDENT chỉ thấy văn bằng gắn với tài khoản mình. |
| R-ST2 | Tải được PDF gốc (đúng file đã hash — xác minh bằng file tải về phải Valid). |
| R-ST3 | Mỗi văn bằng có QR + nút sao chép link xác minh. |
| R-ST4 | Văn bằng bị thu hồi hiển thị nhãn "Đã thu hồi" + lý do. |
| R-ST5 | Người khác (không phải chủ, issuer đã cấp, ADMIN) tải PDF → 403. |
