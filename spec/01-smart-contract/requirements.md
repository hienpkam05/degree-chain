# Requirements — Smart Contract

**Phiên bản: 1.0**

## Mục tiêu

Một contract `CertificateRegistry` dùng chung, lưu dấu vân tay văn bằng của nhiều trường, ai cũng xác minh được, không ai sửa được lịch sử.

## User story

- Là **ADMIN**, tôi muốn cấp/thu quyền phát hành cho ví của từng trường, để chỉ trường hợp lệ mới cấp được bằng.
- Là **ISSUER**, tôi muốn ghi hash văn bằng lên chain, để văn bằng không thể bị giả mạo hay sửa đổi.
- Là **ISSUER**, tôi muốn thu hồi văn bằng mình đã cấp kèm lý do, khi phát hiện sai sót/gian lận.
- Là **bất kỳ ai**, tôi muốn kiểm tra một cặp (mã văn bằng, file) miễn phí và nhận kết quả rõ ràng.

## Tiêu chí nghiệm thu

| ID | Tiêu chí |
|---|---|
| R-SC1 | Chỉ `owner` thêm/xoá được issuer. |
| R-SC2 | Chỉ issuer đang có quyền cấp được văn bằng; mỗi `certId` chỉ cấp được **một lần**. |
| R-SC3 | Không chấp nhận `fileHash = 0`. |
| R-SC4 | Issuer chỉ thu hồi được văn bằng do chính mình cấp; `owner` thu hồi được mọi văn bằng; không thu hồi 2 lần. |
| R-SC5 | `verifyCertificate` trả đúng 1 trong 4 trạng thái: NotFound, Valid, Revoked, HashMismatch. |
| R-SC6 | Mọi thao tác ghi phát event để frontend/backend theo dõi. |
| R-SC7 | Issuer bị xoá quyền → không cấp mới được, văn bằng đã cấp **vẫn Valid**. |
| R-SC8 | Không lưu bất kỳ dữ liệu cá nhân nào. |
| R-SC9 | Có số liệu gas cho từng hàm ghi (phục vụ chương đánh giá). |
