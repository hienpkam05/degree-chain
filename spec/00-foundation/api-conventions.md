# Quy ước REST API

**Phiên bản: 1.0** — áp dụng cho mọi endpoint. Endpoint cụ thể nằm trong `design.md` của từng tính năng.

- Base URL (dev): `http://localhost:8000/api`
- JSON; upload file dùng `multipart/form-data`.
- Xác thực: `Authorization: Bearer <access>` (JWT, xem [02-auth](../02-auth/design.md)).
- Lỗi: `{"detail": "thông báo"}` hoặc `{"field": ["lỗi"]}` (mặc định DRF) + mã 4xx. Thông báo tiếng Việt.
- Phân trang list: `?page=` → `{count, next, previous, results}`, 20 bản ghi/trang.
- CORS: cho phép `CORS_ALLOWED_ORIGINS` (dev: `http://localhost:5173`).

## Nguyên tắc "ví ký, backend kiểm chứng"

1. Backend **không giữ private key, không gửi transaction**.
2. Sau khi tx thành công, frontend gửi `tx_hash`. Backend đọc receipt + event bằng web3.py và **tự kiểm chứng** trước khi lưu — không tin dữ liệu frontend gửi về hash, issuer, block.
3. Mọi kiểm chứng tx đều kiểm: tx tồn tại, `status == 1`, `to` == địa chỉ contract của `chain_id`, có event đúng loại với tham số khớp.

## Mục lục endpoint

| Method | Path | Tính năng |
|---|---|---|
| POST | `/auth/login/` · `/auth/refresh/` · GET `/auth/me/` | [02-auth](../02-auth/design.md) |
| POST | `/certificates/` | [03-issue-certificate](../03-issue-certificate/design.md) |
| GET | `/certificates/{cert_code}/` · POST `/verify/` | [04-verify-certificate](../04-verify-certificate/design.md) |
| POST | `/certificates/{cert_code}/revoke/` | [05-revoke-certificate](../05-revoke-certificate/design.md) |
| GET | `/issuers/` | [06-manage-issuers](../06-manage-issuers/design.md) |
| GET | `/certificates/` · `/certificates/{cert_code}/pdf/` | [07-student-portal](../07-student-portal/design.md) |
| GET | `/stats/` | [08-dashboard-history](../08-dashboard-history/design.md) |

## Schema `Certificate` (dùng chung)

```json
{
  "cert_code": "UNI-2026-000123",
  "cert_id": "0x…",
  "student_code": "20210001",
  "student_name": "Trần Thị B",
  "degree": "Kỹ sư Công nghệ thông tin",
  "classification": "GIOI",
  "classification_display": "Giỏi",
  "issue_date": "2026-06-30",
  "file_hash": "0x…",
  "chain_id": 11155111,
  "tx_hash": "0x…",
  "block_number": 1234567,
  "issuer": { "full_name": "…", "institution": "Đại học Demo", "wallet_address": "0x…" },
  "status": "ACTIVE",
  "revoked_reason": null,
  "revoke_tx_hash": null,
  "created_at": "2026-12-01T08:00:00Z",
  "verify_url": "http://localhost:5173/verify?code=UNI-2026-000123"
}
```

**Bản public** (không đăng nhập) chỉ gồm: `cert_code, student_name, degree, classification, classification_display, issue_date, issuer.institution, chain_id, tx_hash, status, revoked_reason`.
