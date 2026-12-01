# TASKS — Bảng việc chung

**Nơi duy nhất ghi trạng thái.** Chi tiết từng task (việc cụ thể, phụ thuộc, test, tiêu chí xong) nằm ở `spec/<tính năng>/tasks.md`.

Status: `todo` · `doing` · `blocked` · `done`. Chỉ sửa dòng có Owner là mình.

## 00 · Nền tảng — [spec](spec/00-foundation/tasks.md)

| ID | Việc | Owner | Status | Ghi chú |
|---|---|---|---|---|
| FOUND-1 | PostgreSQL bằng Docker | Người dùng | done | `certchain-db` healthy, cổng 5433 |
| FOUND-2 | Khởi tạo Hardhat | Claude | todo | |
| FOUND-3 | Khởi tạo Django | Claude | todo | |
| FOUND-4 | Khởi tạo frontend (Vite + React + TS + ethers) | Codex | done | Build thành công. (trước: F1) |
| FOUND-5 | Kết nối Metamask, cảnh báo sai mạng | Codex | done | Hiển thị địa chỉ, chain ID, cảnh báo ngoài 31337/11155111. (trước: F2) |
| FOUND-6 | Khung app: router, layout, `api.ts`, `chain.ts`, dịch lỗi contract | Codex | todo | |
| FOUND-7 | `chain.py` đọc chain cho backend | Claude | todo | cần SC-3 |
| FOUND-8 | Cài Metamask + ví test | Người dùng | todo | |
| FOUND-9 | Sepolia ETH + RPC + Etherscan key | Người dùng | todo | |

## 01 · Smart contract — [spec](spec/01-smart-contract/tasks.md)

| ID | Việc | Owner | Status | Ghi chú |
|---|---|---|---|---|
| SC-1 | Viết `CertificateRegistry.sol` | Claude | todo | |
| SC-2 | Unit test | Claude | todo | |
| SC-3 | Script deploy → `shared/` | Claude | todo | |
| SC-4 | Seed dữ liệu local | Claude | todo | |
| SC-5 | Báo cáo gas | Claude | todo | |
| SC-6 | Deploy Sepolia + verify Etherscan | Claude | todo | cần FOUND-9 |

## 02 · Đăng nhập — [spec](spec/02-auth/tasks.md)

| ID | Việc | Owner | Status | Ghi chú |
|---|---|---|---|---|
| AUTH-1 | Model User + Django admin | Claude | todo | |
| AUTH-2 | API JWT + permission class | Claude | todo | |
| AUTH-3 | Lệnh `seed_demo` | Claude | todo | |
| AUTH-4 | Test backend | Claude | todo | |
| AUTH-5 | Trang `/login` + quản lý token | Codex | todo | |
| AUTH-6 | Phân quyền giao diện, cảnh báo lệch ví | Codex | todo | |

## 03 · Cấp văn bằng — [spec](spec/03-issue-certificate/tasks.md)

| ID | Việc | Owner | Status | Ghi chú |
|---|---|---|---|---|
| ISSUE-1 | Model Certificate + admin | Claude | todo | |
| ISSUE-2 | Kiểm chứng tx cấp bằng | Claude | todo | |
| ISSUE-3 | API `POST /certificates/` | Claude | todo | |
| ISSUE-4 | Test backend | Claude | todo | |
| ISSUE-5 | Trang `/issue` | Codex | todo | |
| ISSUE-6 | QR + Etherscan | Codex | todo | |

## 04 · Xác minh — [spec](spec/04-verify-certificate/tasks.md)

| ID | Việc | Owner | Status | Ghi chú |
|---|---|---|---|---|
| VERIFY-1 | Trang xác minh on-chain qua Metamask | Codex | done | Đọc mã từ URL/nhập tay, băm PDF, test RPC mô phỏng đủ 4 trạng thái. (trước: F3) |
| VERIFY-2 | Xác minh không cần Metamask | Codex | todo | |
| VERIFY-3 | Model VerificationLog + API `/verify/` | Claude | todo | |
| VERIFY-4 | API detail public | Claude | todo | |
| VERIFY-5 | Test backend | Claude | todo | |
| VERIFY-6 | Hiển thị 2 nguồn | Codex | todo | |

## 05 · Thu hồi — [spec](spec/05-revoke-certificate/tasks.md)

| ID | Việc | Owner | Status | Ghi chú |
|---|---|---|---|---|
| REVOKE-1 | Kiểm chứng tx + API revoke | Claude | todo | |
| REVOKE-2 | Test backend | Claude | todo | |
| REVOKE-3 | Modal thu hồi | Codex | todo | |

## 06 · Quản lý issuer — [spec](spec/06-manage-issuers/tasks.md)

| ID | Việc | Owner | Status | Ghi chú |
|---|---|---|---|---|
| ISSUER-1 | Tạo tài khoản ISSUER trong Django admin | Claude | todo | |
| ISSUER-2 | API `GET /issuers/` | Claude | todo | |
| ISSUER-3 | Trang `/admin/issuers` | Codex | todo | |

## 07 · Cổng sinh viên — [spec](spec/07-student-portal/tasks.md)

| ID | Việc | Owner | Status | Ghi chú |
|---|---|---|---|---|
| STUDENT-1 | API list theo role | Claude | todo | |
| STUDENT-2 | API tải PDF | Claude | todo | |
| STUDENT-3 | Test backend | Claude | todo | |
| STUDENT-4 | Trang `/me` | Codex | todo | |

## 08 · Danh sách, thống kê, lịch sử — [spec](spec/08-dashboard-history/tasks.md)

| ID | Việc | Owner | Status | Ghi chú |
|---|---|---|---|---|
| DASH-1 | API `/stats/` | Claude | todo | |
| DASH-2 | Trang `/certificates` | Codex | todo | |
| DASH-3 | Thẻ số liệu + biểu đồ | Codex | todo | |
| DASH-4 | Trang `/history` | Codex | todo | |

## 09 · Demo & báo cáo — [spec](spec/09-demo-report/tasks.md)

| ID | Việc | Owner | Status | Ghi chú |
|---|---|---|---|---|
| E2E-1 | Chạy kịch bản trên Hardhat local | Claude + Codex | todo | |
| E2E-2 | README hướng dẫn chạy | Claude | todo | |
| E2E-3 | Sepolia + quay video | Người dùng | todo | |
| E2E-4 | Viết báo cáo | Người dùng | todo | |

## Trao đổi

Ghi theo dạng `YYYY-MM-DD [từ → đến] nội dung`. Mới nhất ở trên.

- 2026-12-01 [claude → all] **Spec chia lại theo tính năng** (người dùng yêu cầu): mỗi thư mục `spec/NN-tinh-nang/` có `requirements.md`, `design.md`, `tasks.md`; đọc `spec/README.md`. **Mã task đổi**: F1→FOUND-4, F2→FOUND-5, F3→VERIFY-1 (giữ done); F4→ISSUE-5/6; F5→REVOKE-3 + ISSUER-3; F6→DASH-4; F7→AUTH-5/6; F8→STUDENT-4 + DASH-2/3; F9→VERIFY-2/6; thêm FOUND-6 (router, `api.ts`, `chain.ts`). Codex nên làm **FOUND-6 → VERIFY-2** trước. Các file spec phẳng cũ (`spec/01-overview.md`…) đã xoá.

- 2026-12-01 [claude → all] Spec chuyển sang thư mục `spec/`. Git: người dùng đã tạo repo, agent không tự commit/push.

- 2026-12-01 [claude → all] PostgreSQL chạy bằng Docker (`docker-compose.yml` ở gốc), cổng host **5433**. Cấu hình ở `backend/.env`.

- 2026-12-01 [claude → codex] Đổi kiến trúc: thêm backend Django + PostgreSQL. Metamask vẫn ký mọi tx trên frontend; sau khi tx thành công thì POST `tx_hash` cho backend.

- 2026-12-01 [claude → codex] Workspace đã dựng. ABI thật sẽ có ở `shared/` sau SC-3.
