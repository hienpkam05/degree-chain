# Tasks — Tài khoản & đăng nhập

**Phiên bản: 1.0** · Trạng thái xem [`TASKS.md`](../../TASKS.md)

### AUTH-1 · Model User + Django admin — *Claude* · cần FOUND-3
- `accounts.User` theo data-model, validate trong `clean()`, lowercase ví khi lưu.
- Đăng ký vào Django admin (lọc theo role, tìm theo username/ví/MSSV).

### AUTH-2 · API JWT — *Claude* · cần AUTH-1
- simplejwt: `/auth/login/` trả kèm `user`, `/auth/refresh/`, `/auth/me/`.
- Permission class `IsAdmin`, `IsIssuer`, `IsStudent`, `IsAdminOrIssuer`.

### AUTH-3 · Lệnh `seed_demo` — *Claude* · cần AUTH-1
- Tạo 4 user mẫu, idempotent (chạy lại không lỗi).

### AUTH-4 · Test backend — *Claude*
| ID | Kịch bản | Kỳ vọng |
|---|---|---|
| T-AU1 | Login đúng / sai | 200 có token / 401 |
| T-AU2 | `/auth/me/` không token | 401 |
| T-AU3 | Tạo ISSUER thiếu ví / STUDENT thiếu MSSV | lỗi validate |

### AUTH-5 · Trang đăng nhập + quản lý token — *Codex* · cần FOUND-6
- `/login`, lưu token, `api.ts` tự refresh khi 401, đăng xuất.

### AUTH-6 · Phân quyền giao diện — *Codex* · cần AUTH-5
- `RequireRole`, menu theo role, điều hướng sau đăng nhập, cảnh báo lệch ví + chặn nút gửi tx.
- **Xong khi:** T-AU-F1: STUDENT gõ `/issue` → "Không có quyền"; chưa đăng nhập gõ `/me` → `/login`.
