# Design — Danh sách, thống kê, lịch sử on-chain

**Phiên bản: 1.0**

## API

- Danh sách: `GET /certificates/` — đặc tả ở [07-student-portal/design.md](../07-student-portal/design.md).
- Thống kê: `GET /stats/` — ADMIN (toàn hệ thống), ISSUER (chỉ văn bằng mình cấp):

```json
{
  "issued": 120,
  "revoked": 3,
  "verifications": 450,
  "verifications_by_status": { "Valid": 400, "HashMismatch": 30, "NotFound": 15, "Revoked": 5 }
}
```

Với ISSUER, `verifications` chỉ đếm log có `certificate.issuer = user`.

## Frontend

### `/certificates` (ISSUER, ADMIN)

- Hàng thẻ số liệu (đã cấp, đã thu hồi, lượt xác minh) + biểu đồ cột lượt xác minh theo kết quả.
- Ô tìm kiếm, bộ lọc trạng thái, bảng phân trang (cột theo R-DH2).
- Nút "Cấp văn bằng mới" → `/issue` (ISSUER).

### `/history` (public)

- `contract.queryFilter(CertificateIssued | CertificateRevoked, fromBlock = deployments[chainId].block)`.
- Bảng gộp 2 loại event, mới nhất trước: loại · `certId` rút gọn · issuer · block · thời gian (`getBlock`) · link tx.
- Ô "Tra cứu theo mã văn bằng" → tính `certId` và lọc (minh họa vì sao chain không cần lưu mã gốc).
