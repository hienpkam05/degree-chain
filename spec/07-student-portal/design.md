# Design — Cổng sinh viên

**Phiên bản: 1.0**

## API

### `GET /certificates/` — đăng nhập

Phạm vi theo role: ADMIN tất cả · ISSUER do mình cấp · STUDENT của mình. Query: `?search=` (mã, tên, MSSV), `?status=ACTIVE|REVOKED`, `?page=`. Trả danh sách phân trang `Certificate` đầy đủ.

Endpoint này cũng dùng cho trang `/certificates` của ISSUER/ADMIN ([08-dashboard-history](../08-dashboard-history/design.md)).

### `GET /certificates/{cert_code}/pdf/`

Quyền: STUDENT sở hữu, ISSUER đã cấp, ADMIN. Trả `application/pdf`, `Content-Disposition: attachment; filename="<cert_code>.pdf"`.

## Frontend — route `/me` (STUDENT)

- Thẻ cho mỗi văn bằng: mã, văn bằng, xếp loại, ngày cấp, trường, trạng thái.
- Nút: Tải PDF · Xem QR (modal, tải PNG) · Sao chép link xác minh · Mở trang xác minh.
- Không có văn bằng → "Chưa có văn bằng nào được cấp cho MSSV <code>."
