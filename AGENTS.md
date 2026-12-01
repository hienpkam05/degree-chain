# AGENTS.md — Quy tắc làm việc chung (Claude Code + Codex)

File này là nguồn sự thật chung cho **mọi AI agent** làm việc trong repo (Codex đọc `AGENTS.md`, Claude Code đọc qua `CLAUDE.md`). Đọc hết trước khi bắt đầu bất kỳ việc gì.

## Dự án

Môn học: **Hệ thống xác thực văn bằng điện tử bằng Blockchain**. Mục tiêu chính là **học công nghệ blockchain** (smart contract, transaction, gas, ví, event), không phải làm sản phẩm thương mại — ưu tiên code rõ ràng, dễ giải thích hơn là nhiều tính năng.

Kiến trúc (không có backend):

```
frontend/ (React + Vite + ethers.js v6)  ──Metamask ký tx──►  contracts/ (Solidity, Hardhat) ── Sepolia / Hardhat local
```

- Trình duyệt tự tính SHA-256 của file PDF và gọi thẳng contract.
- Chỉ **hash** lên chain, không lưu tên/thông tin cá nhân lên chain.

## Phân công & quyền sở hữu thư mục

| Thư mục | Chủ sở hữu | Ghi chú |
|---|---|---|
| `contracts/` | **Claude** | Hardhat, Solidity, test, script deploy |
| `frontend/` | **Codex** | React app |
| `shared/` | Claude ghi, Codex đọc | ABI + địa chỉ contract đã deploy (sinh tự động) |
| `docs/` | Người dùng (agent hỗ trợ khi được nhờ) | Đặc tả, báo cáo, sơ đồ |
| `AGENTS.md`, `TASKS.md` | Chung | Sửa cẩn thận, chỉ phần liên quan đến mình |

**Quy tắc vàng:** không sửa file trong thư mục của agent khác. Cần thay đổi bên kia → ghi yêu cầu vào mục "Trao đổi" trong `TASKS.md`.

## Hợp đồng giao tiếp (interface)

- Đặc tả smart contract: [`docs/contract-spec.md`](docs/contract-spec.md). Đây là **thỏa thuận** giữa contracts và frontend.
- Muốn đổi interface → sửa `docs/contract-spec.md` + ghi vào "Trao đổi" + tăng số phiên bản spec. Không âm thầm đổi chữ ký hàm.
- Frontend lấy ABI từ `shared/abi/CertificateRegistry.json` và địa chỉ từ `shared/deployments.json`. Trước khi có file thật, frontend được phép viết code dựa theo spec.

## Quy trình mỗi phiên làm việc

1. Đọc `TASKS.md` → chọn task có `Owner` là mình và `Status` = `todo`.
2. Đổi status sang `doing`, làm việc.
3. Xong: chạy test/lint của phần mình, đổi status sang `done`, ghi 1 dòng kết quả.
4. Bị chặn bởi agent khác → status `blocked`, ghi lý do vào "Trao đổi".
5. **Thư mục này không dùng git.** Không chạy `git init`, không commit, không tạo repo. Người dùng tự quyết định việc này.

## Lệnh thường dùng

```bash
# contracts
cd contracts && npm install
npx hardhat compile
npx hardhat test
npx hardhat node                                   # chain local, chainId 31337
npx hardhat run scripts/deploy.ts --network localhost   # deploy + ghi shared/

# frontend
cd frontend && npm install
npm run dev
npm run build
```

## Quy ước code

- Solidity `^0.8.24`, dùng custom error thay vì `require` string, phát event cho mọi thao tác ghi.
- TypeScript cho cả script Hardhat và frontend.
- Comment tiếng Việt được phép (đây là đồ án học tập — comment giải thích khái niệm blockchain là điều tốt).
- Không commit private key, `.env`, mnemonic. Dùng `.env.example`.
