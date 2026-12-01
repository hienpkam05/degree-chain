# Requirements — Xác minh văn bằng

**Phiên bản: 1.0**

## User story

- Là **nhà tuyển dụng**, tôi muốn quét QR trên văn bằng (hoặc nhập mã) và chọn file PDF ứng viên gửi, để biết ngay văn bằng có thật, có bị sửa, có bị thu hồi không — **không cần cài ví, không cần tài khoản**.
- Là **nhà tuyển dụng**, tôi muốn thấy thông tin cơ bản (tên, văn bằng, xếp loại, ngày cấp, trường) để đối chiếu với hồ sơ.
- Là **người học blockchain**, tôi muốn thấy kết quả tự kiểm tra trên chain song song với kết quả từ backend, để hiểu rằng không cần tin server.

## Tiêu chí nghiệm thu

| ID | Tiêu chí |
|---|---|
| R-VE1 | Mở `/verify?code=X` → ô mã tự điền X. |
| R-VE2 | **Không có Metamask vẫn xác minh được** (đọc chain qua RPC công khai). |
| R-VE3 | Kết quả là 1 trong 4: Valid (xanh), Revoked (cam, kèm lý do), HashMismatch (đỏ), NotFound (xám). |
| R-VE4 | Hiển thị 2 nguồn: "Tự kiểm tra on-chain" và "Backend"; khác nhau → cảnh báo đỏ, tin on-chain. |
| R-VE5 | Valid/Revoked: hiển thị thông tin công khai + tx hash + link Etherscan. Không lộ MSSV, file hash gốc, file PDF. |
| R-VE6 | Mỗi lần xác minh qua backend được ghi log (phục vụ thống kê). |
| R-VE7 | Kết quả < 3 giây trên Sepolia; dùng được trên điện thoại. |
