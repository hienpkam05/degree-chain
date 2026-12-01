# Kiến trúc

**Phiên bản: 1.0**

## Sơ đồ thành phần

```mermaid
flowchart LR
  subgraph Browser
    FE[Frontend<br/>React + Vite + ethers.js]
    MM[Metamask]
  end
  subgraph Server
    BE[Backend<br/>Django + DRF + web3.py]
    DB[(PostgreSQL<br/>Docker :5433)]
    FS[[media/<br/>file PDF]]
  end
  SC{{CertificateRegistry<br/>Hardhat local / Sepolia}}

  FE -- ký tx --> MM -- gửi tx --> SC
  FE -- đọc view / event --> SC
  FE -- REST + JWT --> BE
  BE -- đọc receipt, event, view --> SC
  BE --> DB
  BE --> FS
```

## Thành phần

| Thành phần | Thư mục | Chủ sở hữu | Công nghệ |
|---|---|---|---|
| Smart contract | `contracts/` | Claude | Solidity ^0.8.24, Hardhat (TypeScript) |
| Backend | `backend/` | Claude | Python 3.14, Django, DRF, simplejwt, django-cors-headers, web3.py v7, psycopg v3 |
| Database | `docker-compose.yml` | — | PostgreSQL 17 (Docker), cổng host 5433 |
| Frontend | `frontend/` | Codex | React 19, TypeScript, Vite 6, ethers v6, react-router |
| Dữ liệu chia sẻ | `shared/` | Claude ghi | `abi/CertificateRegistry.json`, `deployments.json` |

## Phân chia dữ liệu

| Dữ liệu | On-chain | PostgreSQL | Lý do |
|---|---|---|---|
| `certId` (keccak256 của mã) | ✔ | ✔ | khoá tra cứu |
| `fileHash` (SHA-256 PDF) | ✔ | ✔ | bằng chứng toàn vẹn |
| Ví issuer, thời điểm cấp | ✔ | ✔ (bản sao) | chứng minh ai cấp |
| Trạng thái thu hồi + lý do | ✔ (event) | ✔ | không ai xoá được lịch sử |
| Tên, MSSV, ngành, xếp loại | ✘ | ✔ | dữ liệu cá nhân |
| File PDF | ✘ | ✔ (media/) | lớn, cá nhân |
| Tài khoản, log xác minh | ✘ | ✔ | |

**Nguồn sự thật:** blockchain cho hash và trạng thái. DB và chain lệch nhau → **chain đúng**.

## Nguyên tắc thiết kế

1. **Ví ký, backend kiểm chứng.** Frontend gửi tx qua Metamask → gửi `tx_hash` cho backend → backend đọc receipt bằng web3.py, so khớp event rồi mới lưu.
2. **Xác minh hai nguồn.** Trang xác minh vừa tự gọi contract vừa gọi backend — chứng minh không cần tin backend.
3. **Đọc chain không cần ví.** Không có Metamask → frontend dùng `JsonRpcProvider(VITE_RPC_URL)`.

## Route frontend

`/` chuyển tới `/verify`. Chưa đăng nhập vào route bảo vệ → `/login`; sai role → "Không có quyền".

| Route | Quyền | Tính năng |
|---|---|---|
| `/verify` | public, không cần ví | [04-verify-certificate](../04-verify-certificate/design.md) |
| `/history` | public | [08-dashboard-history](../08-dashboard-history/design.md) |
| `/login` | public | [02-auth](../02-auth/design.md) |
| `/issue` | ISSUER | [03-issue-certificate](../03-issue-certificate/design.md) |
| `/certificates` | ISSUER, ADMIN | [08-dashboard-history](../08-dashboard-history/design.md) |
| `/me` | STUDENT | [07-student-portal](../07-student-portal/design.md) |
| `/admin/issuers` | ADMIN | [06-manage-issuers](../06-manage-issuers/design.md) |

Thanh trên cùng: tên hệ thống, menu theo role, trạng thái ví (địa chỉ rút gọn + tên mạng), cảnh báo sai mạng / lệch ví, tên user + đăng xuất.

## Cấu hình

| File | Biến | Ghi chú |
|---|---|---|
| `backend/.env` | `POSTGRES_DB/USER/PASSWORD/HOST/PORT` | dùng chung cho Docker và Django |
| | `DJANGO_SECRET_KEY`, `DJANGO_DEBUG`, `DJANGO_ALLOWED_HOSTS` | |
| | `CORS_ALLOWED_ORIGINS`, `FRONTEND_VERIFY_URL` | |
| | `CHAIN_ID`, `RPC_URL` | backend chỉ đọc chain |
| `contracts/.env` | `SEPOLIA_RPC_URL`, `DEPLOYER_PRIVATE_KEY`, `ETHERSCAN_API_KEY` | **chỉ** dùng để deploy |
| `frontend/.env` | `VITE_API_URL`, `VITE_RPC_URL`, `VITE_DEFAULT_CHAIN_ID` | |

## Cổng dịch vụ (dev)

| Dịch vụ | URL |
|---|---|
| Hardhat node | `http://127.0.0.1:8545` |
| PostgreSQL | `localhost:5433` |
| Django | `http://localhost:8000` (API `/api`, admin `/admin`) |
| Vite | `http://localhost:5173` |
