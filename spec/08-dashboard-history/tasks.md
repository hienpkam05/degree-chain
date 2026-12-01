# Tasks — Danh sách, thống kê, lịch sử

**Phiên bản: 1.0** · Trạng thái xem [`TASKS.md`](../../TASKS.md)

### DASH-1 · API `/stats/` — *Claude* · cần VERIFY-3
- Phạm vi theo role. Test T-DH1: ADMIN thấy toàn bộ, ISSUER chỉ phần mình, STUDENT → 403.

### DASH-2 · Trang `/certificates` — *Codex* · cần AUTH-6, STUDENT-1
- Bảng + tìm kiếm + lọc + phân trang; chỗ gắn nút Thu hồi (REVOKE-3).

### DASH-3 · Thẻ số liệu + biểu đồ — *Codex* · cần DASH-1, DASH-2

### DASH-4 · Trang `/history` — *Codex* · cần FOUND-6, SC-3
- Đọc event trực tiếp từ chain theo design; chạy được khi không có Metamask và khi backend tắt.
