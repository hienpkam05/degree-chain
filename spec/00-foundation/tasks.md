# Tasks — Nền tảng

**Phiên bản: 1.0** · Trạng thái xem [`TASKS.md`](../../TASKS.md)

### FOUND-1 · PostgreSQL bằng Docker — *Người dùng*
- `docker-compose.yml` (postgres:17-alpine, cổng host 5433, volume `pgdata`), cấu hình từ `backend/.env`.
- **Xong khi:** `docker compose ps` báo `healthy`.

### FOUND-2 · Khởi tạo Hardhat — *Claude*
- `contracts/`: Hardhat + TypeScript + `@nomicfoundation/hardhat-toolbox`, Solidity 0.8.24, network `localhost` và `sepolia` (đọc `contracts/.env`), `.env.example`.
- **Xong khi:** `npx hardhat compile` và `npx hardhat test` chạy được với contract rỗng.

### FOUND-3 · Khởi tạo Django — *Claude* · cần FOUND-1
- `backend/`: project `config`, app `accounts`, `certificates`; DRF, simplejwt, cors-headers, psycopg; đọc `backend/.env`; `requirements.txt`; `MEDIA_ROOT = backend/media`.
- `AUTH_USER_MODEL = "accounts.User"` khai báo trước migration đầu tiên (model chi tiết ở AUTH-1).
- **Xong khi:** `python manage.py migrate` chạy trên Postgres Docker, `/admin` mở được.

### FOUND-4 · Khởi tạo frontend — *Codex*
- Vite + React + TypeScript + ethers v6 trong `frontend/`.
- **Xong khi:** `npm run build` thành công.

### FOUND-5 · Kết nối Metamask — *Codex*
- Nút kết nối, hiển thị địa chỉ + chainId, cảnh báo sai mạng (khác 31337 / 11155111).

### FOUND-6 · Khung ứng dụng frontend — *Codex* · cần FOUND-4
- `react-router` với các route ở các tính năng; layout + thanh trên cùng (logo, menu, trạng thái ví).
- `api.ts`: gọi `VITE_API_URL`, tự gắn `Authorization` (token có từ AUTH-5).
- `chain.ts`: provider đọc chain — Metamask nếu có, nếu không `JsonRpcProvider(VITE_RPC_URL)`; nạp ABI + địa chỉ từ `shared/`.
- Bảng dịch custom error của contract → tiếng Việt (theo [01-smart-contract/design.md](../01-smart-contract/design.md)).
- `frontend/.env.example`.

### FOUND-7 · Module đọc chain cho backend — *Claude* · cần FOUND-3, SC-3
- `backend/certificates/chain.py`: nạp ABI + địa chỉ theo `CHAIN_ID` từ `shared/`; kết nối `RPC_URL`.
- Hàm chung: `get_receipt(tx_hash)`, `decode_events(receipt, name)`, `call_verify(cert_id, file_hash)`, `get_certificate(cert_id)`.
- Có thể mock trong test (inject client).

### FOUND-8 · Ví test — *Người dùng*
- Cài Metamask, tạo ví **riêng cho học tập**; thêm mạng Hardhat local (RPC `http://127.0.0.1:8545`, chainId 31337) và Sepolia.

### FOUND-9 · Sepolia — *Người dùng*
- Lấy Sepolia ETH từ faucet; tạo RPC URL (Alchemy/Infura) và Etherscan API key → điền `contracts/.env`.
