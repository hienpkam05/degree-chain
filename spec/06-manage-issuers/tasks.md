# Tasks — Quản lý issuer

**Phiên bản: 1.0** · Trạng thái xem [`TASKS.md`](../../TASKS.md)

### ISSUER-1 · Tạo tài khoản ISSUER trong Django admin — *Claude* · cần AUTH-1
- Form admin bắt buộc ví + trường với role ISSUER; validate định dạng ví.

### ISSUER-2 · API `GET /issuers/` — *Claude* · cần AUTH-2
- Quyền ADMIN; trả danh sách tài khoản ISSUER. Test: STUDENT/ISSUER gọi → 403.

### ISSUER-3 · Trang `/admin/issuers` — *Codex* · cần AUTH-6, ISSUER-2
- Đọc event `IssuerAdded`/`IssuerRemoved` từ block deploy (`shared/deployments.json` → `block`), ghép với `/issuers/`; thêm/thu quyền qua Metamask.
