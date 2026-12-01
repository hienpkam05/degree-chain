# Hệ thống xác thực văn bằng điện tử bằng Blockchain

Đồ án môn học. Trường cấp văn bằng → hash SHA-256 của file PDF được ghi lên Ethereum qua smart contract → bất kỳ ai cũng xác minh được văn bằng có bị sửa đổi hay đã bị thu hồi.

| Thư mục | Nội dung |
|---|---|
| `contracts/` | Smart contract Solidity (Hardhat) |
| `frontend/` | Web React + ethers.js + Metamask |
| `shared/` | ABI + địa chỉ contract đã deploy |
| `docs/` | Đặc tả, kế hoạch, báo cáo |

- Quy tắc làm việc cho AI agent: [AGENTS.md](AGENTS.md)
- Bảng việc: [TASKS.md](TASKS.md)
- Đặc tả contract: [docs/contract-spec.md](docs/contract-spec.md)
