# Design — Tài khoản & đăng nhập

**Phiên bản: 1.0**

## Dữ liệu

Model `accounts.User` — xem [data-model.md](../00-foundation/data-model.md).
Validate trong `clean()`: ADMIN/ISSUER phải có `wallet_address` (regex `^0x[0-9a-f]{40}$` sau khi lowercase); STUDENT phải có `student_code`.

## API

| Method | Path | Quyền | Body → Response |
|---|---|---|---|
| POST | `/auth/login/` | public | `{username, password}` → `{access, refresh, user}` |
| POST | `/auth/refresh/` | public | `{refresh}` → `{access}` |
| GET | `/auth/me/` | đăng nhập | → `User` |

```json
// User
{ "id": 1, "username": "issuer1", "full_name": "Nguyễn Văn A", "role": "ISSUER",
  "wallet_address": "0xabc…", "institution": "Đại học Demo", "student_code": null }
```

Permission class dùng lại ở các tính năng khác: `IsAdmin`, `IsIssuer`, `IsStudent`, `IsAdminOrIssuer`.

## Luồng

```mermaid
sequenceDiagram
  actor U as Người dùng
  participant FE as Frontend
  participant BE as Backend
  U->>FE: username + mật khẩu
  FE->>BE: POST /auth/login/
  BE-->>FE: access + refresh + user
  FE->>FE: lưu token, dựng menu theo role
  Note over FE,BE: Mỗi request gắn Bearer access
  FE->>BE: request (access hết hạn)
  BE-->>FE: 401
  FE->>BE: POST /auth/refresh/
  BE-->>FE: access mới → gửi lại request
```

## Frontend

| Route | Mô tả |
|---|---|
| `/login` | Form đăng nhập; thành công → ISSUER `/issue`, ADMIN `/certificates`, STUDENT `/me` |

- Lưu token trong `localStorage` (đồ án học tập; ghi chú trong báo cáo về rủi ro XSS).
- `RequireRole` component bọc route bảo vệ.
- Thanh trên cùng: tên user, role, nút đăng xuất; cảnh báo lệch ví (R-AU5).

## Dữ liệu mẫu — `python manage.py seed_demo`

| username | role | Ghi chú |
|---|---|---|
| `admin` | ADMIN | `is_staff`, `is_superuser`; ví = Hardhat account #0 |
| `issuer1` | ISSUER | "Đại học Demo"; ví = Hardhat account #1 |
| `sv001`, `sv002` | STUDENT | `student_code` = `20210001`, `20210002` |

Mật khẩu mẫu in ra màn hình khi seed, chỉ dùng local, không ghi vào spec.
