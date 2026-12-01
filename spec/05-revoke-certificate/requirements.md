# Requirements — Thu hồi văn bằng

**Phiên bản: 1.0**

## User story

- Là **ISSUER**, tôi muốn thu hồi văn bằng do mình cấp kèm lý do (cấp nhầm, gian lận), để người xác minh thấy văn bằng không còn hiệu lực.
- Là **ADMIN**, tôi muốn thu hồi được mọi văn bằng trong trường hợp đặc biệt.

## Tiêu chí nghiệm thu

| ID | Tiêu chí |
|---|---|
| R-RV1 | Nút "Thu hồi" chỉ hiện với ISSUER đã cấp văn bằng đó hoặc ADMIN, và chỉ khi `status = ACTIVE`. |
| R-RV2 | Bắt buộc nhập lý do (≥ 5 ký tự); có hộp xác nhận "Thao tác này không thể hoàn tác trên blockchain". |
| R-RV3 | Ký tx qua Metamask → backend kiểm chứng event `CertificateRevoked` rồi mới đổi `status = REVOKED`. |
| R-RV4 | Sau thu hồi, xác minh văn bằng đó trả **Revoked** kèm lý do. |
| R-RV5 | Lý do thu hồi nằm trên chain (event) — không ai xoá được. |
