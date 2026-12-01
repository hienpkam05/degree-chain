# Tasks — Cổng sinh viên

**Phiên bản: 1.0** · Trạng thái xem [`TASKS.md`](../../TASKS.md)

### STUDENT-1 · API `GET /certificates/` theo role — *Claude* · cần ISSUE-1, AUTH-2
- Lọc queryset theo role, search, filter status, phân trang.

### STUDENT-2 · API tải PDF — *Claude* · cần ISSUE-1
- `FileResponse` với kiểm tra quyền.

### STUDENT-3 · Test backend — *Claude*
| ID | Kịch bản | Kỳ vọng |
|---|---|---|
| T-ST1 | List theo từng role | mỗi role chỉ thấy đúng phạm vi |
| T-ST2 | Chủ / issuer đã cấp / ADMIN tải PDF | 200 |
| T-ST3 | STUDENT khác tải PDF | 403 |

### STUDENT-4 · Trang `/me` — *Codex* · cần AUTH-6, STUDENT-1
- Theo design; QR dùng lại component của ISSUE-6.
