# Requirements — Tài khoản & đăng nhập

**Phiên bản: 1.0**

## User story

- Là **ADMIN / ISSUER / STUDENT**, tôi muốn đăng nhập bằng username + mật khẩu, để dùng các chức năng của vai trò mình.
- Là **ADMIN**, tôi muốn tạo tài khoản cho cán bộ trường và sinh viên (qua Django admin).
- Là **ISSUER**, tôi muốn được cảnh báo khi ví Metamask đang chọn không phải ví đã đăng ký cho tài khoản, để tránh ký nhầm.

## Tiêu chí nghiệm thu

| ID | Tiêu chí |
|---|---|
| R-AU1 | Đăng nhập đúng → nhận `access` (60 phút) + `refresh` (1 ngày); sai → 401, thông báo tiếng Việt. |
| R-AU2 | `access` hết hạn → frontend tự refresh, người dùng không bị đá ra; refresh hỏng → về `/login`. |
| R-AU3 | Menu và route hiển thị theo role; vào route không đủ quyền → `/login` (chưa đăng nhập) hoặc "Không có quyền". |
| R-AU4 | ADMIN/ISSUER bắt buộc có `wallet_address` hợp lệ; STUDENT bắt buộc có `student_code`. |
| R-AU5 | Ví Metamask ≠ `wallet_address` của user (ADMIN/ISSUER) → cảnh báo, chặn gửi tx. |
| R-AU6 | Có lệnh tạo dữ liệu mẫu để chạy demo nhanh. |
| R-AU7 | Trang `/verify` và `/history` **không** yêu cầu đăng nhập. |
