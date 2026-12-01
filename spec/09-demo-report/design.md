# Design — Kịch bản end-to-end

**Phiên bản: 1.0**

## Khởi động (local)

```bash
docker compose up -d
cd contracts && npx hardhat node                                   # terminal 1
cd contracts && npx hardhat run scripts/deploy.ts --network localhost
cd backend && python manage.py migrate && python manage.py seed_demo && python manage.py runserver   # terminal 2
cd frontend && npm run dev                                          # terminal 3
```

## Kịch bản

| # | Bước | Kỳ vọng | Khái niệm minh họa |
|---|---|---|---|
| 1 | `admin` đăng nhập, `/admin/issuers` → `addIssuer(ví issuer1)` | tx thành công, issuer1 có quyền | owner, phân quyền on-chain, gas |
| 2 | `issuer1` đăng nhập, `/issue`: cấp `UNI-2026-000001` cho `20210001` với `bang.pdf` | 5 bước xanh, có QR | hash, ký tx, event, backend kiểm chứng |
| 3 | `sv001` đăng nhập `/me` | thấy văn bằng, tải PDF, có QR | dữ liệu off-chain |
| 4 | Trình duyệt ẩn danh **không Metamask**, quét QR, chọn `bang.pdf` | **Valid** ở cả 2 nguồn | đọc view miễn phí, không cần tin backend |
| 5 | Sửa 1 byte trong `bang.pdf`, xác minh lại | **HashMismatch** | tính chất của hàm băm |
| 6 | Nhập mã `UNI-2026-999999` | **NotFound** | |
| 7 | `issuer1` thu hồi với lý do | xác minh lại → **Revoked** + lý do | bất biến: lịch sử vẫn còn |
| 8 | `/history` | thấy event cấp + thu hồi | event log, minh bạch |
| 9 | Django admin: `VerificationLog`; `/certificates` thống kê | số liệu khớp | |
| 10 | (Sepolia) Etherscan: tx cấp, thu hồi, event, contract Verified | | mạng công khai |

## Cấu trúc báo cáo gợi ý (`docs/`)

1. Mở đầu — bài toán, mục tiêu, phạm vi (từ `00-foundation/overview.md`)
2. Cơ sở lý thuyết — blockchain, hash, đồng thuận, Ethereum, smart contract, gas, ví
3. Phân tích & thiết kế — use case, kiến trúc, ERD, contract, sequence (từ `spec/`)
4. Triển khai — công nghệ, ảnh chụp màn hình
5. Đánh giá — bảng gas (SC-5), thời gian xác minh, so sánh truyền thống vs blockchain, hạn chế
6. Kết luận & hướng phát triển — Merkle batch, chữ ký số, DID, nhiều chain
