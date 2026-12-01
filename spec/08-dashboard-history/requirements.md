# Requirements — Danh sách, thống kê, lịch sử on-chain

**Phiên bản: 1.0**

## User story

- Là **ISSUER / ADMIN**, tôi muốn xem danh sách văn bằng (tìm kiếm, lọc theo trạng thái), và thu hồi từ danh sách.
- Là **ISSUER / ADMIN**, tôi muốn xem số văn bằng đã cấp, đã thu hồi, số lượt xác minh theo kết quả.
- Là **bất kỳ ai**, tôi muốn xem lịch sử cấp/thu hồi đọc thẳng từ blockchain, để thấy tính minh bạch.

## Tiêu chí nghiệm thu

| ID | Tiêu chí |
|---|---|
| R-DH1 | Danh sách: tìm theo mã/tên/MSSV, lọc ACTIVE/REVOKED, phân trang; ISSUER chỉ thấy văn bằng mình cấp. |
| R-DH2 | Mỗi dòng có: mã, tên SV, văn bằng, ngày cấp, trạng thái, link tx, nút Thu hồi (theo [05-revoke](../05-revoke-certificate/requirements.md)). |
| R-DH3 | Thống kê: đã cấp, đã thu hồi, tổng lượt xác minh, lượt theo 4 kết quả (biểu đồ). |
| R-DH4 | Trang `/history` public, đọc event `CertificateIssued`/`CertificateRevoked` từ block deploy, **không** gọi backend; hiển thị `certId` (rút gọn), issuer, block, thời gian, link tx. |
| R-DH5 | `/history` không lộ dữ liệu cá nhân (vì chain cũng không có). |
