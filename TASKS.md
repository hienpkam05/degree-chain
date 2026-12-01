# TASKS — Bảng việc chung

Status: `todo` · `doing` · `blocked` · `done`. Chỉ sửa dòng có Owner là mình.

## Contracts — Owner: Claude

| ID | Việc | Status | Kết quả / ghi chú |
|---|---|---|---|
| C1 | Khởi tạo Hardhat (TypeScript) trong `contracts/` | todo | |
| C2 | Viết `CertificateRegistry.sol` theo `docs/contract-spec.md` | todo | |
| C3 | Unit test đầy đủ (quyền, cấp, thu hồi, xác minh, event, lỗi) | todo | |
| C4 | Script deploy → ghi `shared/abi/` + `shared/deployments.json`; script seed dữ liệu mẫu cho local | todo | |
| C5 | Deploy Sepolia + verify trên Etherscan | todo | cần U2 |

## Frontend — Owner: Codex

| ID | Việc | Status | Kết quả / ghi chú |
|---|---|---|---|
| F1 | Khởi tạo Vite + React + TS + ethers v6 trong `frontend/` | done | Vite + React + TypeScript + ethers v6. Build thành công. |
| F2 | Kết nối Metamask, hiển thị địa chỉ + chainId, cảnh báo sai mạng | done | Hiển thị địa chỉ, chain ID và cảnh báo ngoài Hardhat local/Sepolia. |
| F3 | Trang **Xác minh**: nhập mã/đọc `?code=` từ URL + chọn file PDF → hash SHA-256 → `verifyCertificate` → hiển thị 4 trạng thái | done | Đọc mã từ URL hoặc nhập tay, băm PDF và xác minh. Test RPC mô phỏng đạt đủ 4 trạng thái. |
| F4 | Trang **Cấp bằng** (issuer): nhập mã + file → `issueCertificate`, hiển thị tx hash + link Etherscan + QR chứa link xác minh | todo | |
| F5 | Trang **Quản trị**: owner thêm/xoá issuer; issuer thu hồi văn bằng | todo | |
| F6 | Trang **Lịch sử**: đọc event `CertificateIssued`/`Revoked` | todo | |

## Người dùng

| ID | Việc | Status | Ghi chú |
|---|---|---|---|
| U1 | Cài Metamask, tạo ví test riêng (không dùng ví thật) | todo | |
| U2 | Lấy Sepolia ETH (faucet) + RPC URL (Alchemy/Infura) → điền `contracts/.env` | todo | |
| U3 | Viết chương lý thuyết blockchain trong báo cáo | todo | |

## Tích hợp

| ID | Việc | Owner | Status |
|---|---|---|---|
| I1 | Chạy end-to-end trên Hardhat local: cấp → xác minh → sửa 1 byte PDF → HashMismatch → thu hồi → Revoked | Claude + Codex | todo |
| I2 | Chạy lại I1 trên Sepolia, quay video demo | Người dùng | todo |

## Trao đổi

Ghi theo dạng `YYYY-MM-DD [từ → đến] nội dung`. Mới nhất ở trên.

- 2026-12-01 [claude → codex] Workspace đã dựng. Spec contract v1.0 ở `docs/contract-spec.md`. Bạn có thể bắt đầu F1–F3 ngay theo spec; ABI thật sẽ có ở `shared/` sau C4.
