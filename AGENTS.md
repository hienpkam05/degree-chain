# AGENTS.md — Quy tắc làm việc chung (Claude Code + Codex)

File này là nguồn sự thật chung cho **mọi AI agent** làm việc trong thư mục này (Codex đọc `AGENTS.md`, Claude Code đọc qua `CLAUDE.md`). Đọc hết trước khi bắt đầu bất kỳ việc gì.

## Dự án

Môn học: **Hệ thống xác thực văn bằng điện tử bằng Blockchain**. Mục tiêu chính là **học công nghệ blockchain** (smart contract, transaction, gas, ví, event), không phải làm sản phẩm thương mại — ưu tiên code rõ ràng, dễ giải thích hơn là nhiều tính năng.

Kiến trúc:

```
                    ┌──────── Metamask ký tx ────────►  contracts/  (Solidity, Hardhat)
                    │                                     Hardhat local / Sepolia
frontend/ ──────────┤                                          ▲
(React + Vite +     │                                          │ web3.py đọc receipt, event,
 ethers.js v6)      └──── REST + JWT ────►  backend/  ─────────┘ gọi hàm view để kiểm chứng
                                            (Django + DRF)
                                                 │
                                  PostgreSQL (Docker, cổng 5433) + media/ (file PDF)
```

- Trình duyệt tính SHA-256 file PDF, **ví Metamask ký mọi transaction**. Backend **không giữ private key**.
- Chỉ **hash** lên chain. Thông tin cá nhân, file PDF, tài khoản, log xác minh nằm ở PostgreSQL.
- Sau mỗi tx, frontend gửi `tx_hash` cho backend; backend tự kiểm chứng trên chain rồi mới lưu.

## Phân công & quyền sở hữu thư mục

| Thư mục | Chủ sở hữu | Ghi chú |
|---|---|---|
| `contracts/` | **Claude** | Hardhat, Solidity, test, script deploy |
| `backend/` | **Claude** | Django + DRF + PostgreSQL + web3.py |
| `frontend/` | **Codex** | React app |
| `shared/` | Claude ghi, mọi bên đọc | ABI + địa chỉ contract đã deploy (sinh tự động) |
| `spec/` | Chung (theo quy tắc trong `spec/README.md`) | Đặc tả hệ thống — nguồn sự thật cho mọi phần |
| `docs/` | Người dùng (agent hỗ trợ khi được nhờ) | Báo cáo, slide, tài liệu môn học |
| `AGENTS.md`, `TASKS.md` | Chung | Sửa cẩn thận, chỉ phần liên quan đến mình |

**Quy tắc vàng:** không sửa file trong thư mục của agent khác. Cần thay đổi bên kia → ghi yêu cầu vào mục "Trao đổi" trong `TASKS.md`.

## Hợp đồng giao tiếp (interface)

Toàn bộ đặc tả nằm trong [`spec/`](spec/README.md), **chia theo tính năng**: mỗi thư mục `spec/NN-tinh-nang/` có `requirements.md`, `design.md`, `tasks.md`. Tài liệu dùng chung ở `spec/00-foundation/`. Quan trọng nhất:

- Smart contract: [`spec/01-smart-contract/design.md`](spec/01-smart-contract/design.md) — giữa contracts ↔ frontend ↔ backend.
- Quy ước API + mục lục endpoint: [`spec/00-foundation/api-conventions.md`](spec/00-foundation/api-conventions.md) — endpoint chi tiết nằm trong `design.md` của từng tính năng.
- Mô hình dữ liệu: [`spec/00-foundation/data-model.md`](spec/00-foundation/data-model.md).
- Muốn đổi interface → sửa file spec + tăng số phiên bản + ghi vào "Trao đổi". Không âm thầm đổi chữ ký hàm hay endpoint.
- ABI ở `shared/abi/CertificateRegistry.json`, địa chỉ ở `shared/deployments.json` (frontend và backend cùng đọc). Trước khi có file thật, được phép code theo spec.

## Quy trình mỗi phiên làm việc

1. Đọc `TASKS.md` → chọn task có `Owner` là mình, `Status` = `todo`, và các task phụ thuộc đã `done`.
2. Đọc `requirements.md`, `design.md`, `tasks.md` của tính năng chứa task đó. Đổi status sang `doing`, làm việc.
3. Xong: chạy test/lint của phần mình, đổi status sang `done`, ghi 1 dòng kết quả.
4. Bị chặn bởi agent khác → status `blocked`, ghi lý do vào "Trao đổi".
5. **Git do người dùng quản lý** (repo `degree-chain`). Agent không tự commit, push, tạo nhánh hay chạy lệnh git làm thay đổi lịch sử — chỉ làm khi người dùng yêu cầu rõ ràng.

## Lệnh thường dùng

```bash
# contracts
cd contracts && npm install
npx hardhat compile
npx hardhat test
npx hardhat node                                        # chain local, chainId 31337
npx hardhat run scripts/deploy.ts --network localhost   # deploy + ghi shared/

# database — PostgreSQL chạy trong Docker (ở thư mục gốc), cổng host 5433
docker compose up -d                # cần backend/.env trước
docker compose ps
docker compose exec db psql -U certchain -d certchain

# backend  (Windows: .venv\Scripts\activate)
cd backend && python -m venv .venv && .venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_demo          # tạo user mẫu
python manage.py runserver          # http://localhost:8000
python manage.py test

# frontend
cd frontend && npm install
npm run dev                         # http://localhost:5173
npm run build
npm test
```

## Quy ước code

- Solidity `^0.8.24`, dùng custom error thay vì `require` string, phát event cho mọi thao tác ghi.
- Backend: Django + Django REST Framework, `djangorestframework-simplejwt`, `django-cors-headers`, `web3` (web3.py v7), `psycopg` v3. Cấu hình qua `backend/.env` (có `.env.example`). Custom user model ngay từ đầu.
- TypeScript cho script Hardhat và frontend.
- Comment tiếng Việt được phép (đồ án học tập — comment giải thích khái niệm blockchain là điều tốt).
- Không commit/chia sẻ private key, `.env`, mnemonic, mật khẩu DB.
