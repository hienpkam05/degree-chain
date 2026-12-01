# Hệ thống xác thực văn bằng điện tử bằng Blockchain

Đồ án môn học. Trường cấp văn bằng → hash SHA-256 của file PDF được ghi lên Ethereum qua smart contract → bất kỳ ai cũng xác minh được văn bằng có bị sửa đổi hay đã bị thu hồi.

| Thư mục | Nội dung |
|---|---|
| `contracts/` | Smart contract Solidity (Hardhat) |
| `backend/` | API Django REST + PostgreSQL + web3.py |
| `frontend/` | Web React + ethers.js + Metamask |
| `shared/` | ABI + địa chỉ contract đã deploy |
| `spec/` | Đặc tả hệ thống (kiến trúc, contract, DB, API, luồng, test) |
| `docs/` | Báo cáo, slide, tài liệu môn học |

- Quy tắc làm việc cho AI agent: [AGENTS.md](AGENTS.md)
- Bảng việc: [TASKS.md](TASKS.md)
- Đặc tả: [spec/](spec/README.md)
