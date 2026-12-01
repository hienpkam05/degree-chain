# Tasks — Thu hồi văn bằng

**Phiên bản: 1.0** · Trạng thái xem [`TASKS.md`](../../TASKS.md)

### REVOKE-1 · Kiểm chứng tx + API revoke — *Claude* · cần ISSUE-3
- `chain.verify_revoke_tx(...)`; endpoint `POST /certificates/{cert_code}/revoke/`; quyền: issuer đã cấp hoặc ADMIN.

### REVOKE-2 · Test backend — *Claude*
| ID | Kịch bản | Kỳ vọng |
|---|---|---|
| T-RV1 | Issuer đã cấp, event hợp lệ | 200, REVOKED |
| T-RV2 | Issuer khác | 403 |
| T-RV3 | Event sai `certId` / sai người ký | 400 |
| T-RV4 | Thu hồi văn bằng đã REVOKED | 400 |

### REVOKE-3 · Modal thu hồi — *Codex* · cần DASH-2
- Modal theo design; xử lý từ chối ký và lỗi revert; xong thì cập nhật dòng trong bảng.
