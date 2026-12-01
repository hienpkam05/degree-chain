# Design — Cấp văn bằng

**Phiên bản: 1.0**

## Contract

`issueCertificate(bytes32 certId, bytes32 fileHash)` — chỉ issuer; phát `CertificateIssued(certId, fileHash, issuer, issuedAt)`. Xem [01-smart-contract/design.md](../01-smart-contract/design.md).

## Dữ liệu

Tạo model `certificates.Certificate` — xem [data-model.md](../00-foundation/data-model.md).

## API — `POST /certificates/` (ISSUER, multipart)

| Field | Kiểu | Ghi chú |
|---|---|---|
| `cert_code` | string | `^[A-Z0-9-]{3,64}$`, duy nhất |
| `student_code` | string | trùng STUDENT → tự liên kết |
| `student_name` | string | |
| `degree` | string | |
| `classification` | string | `XUAT_SAC` · `GIOI` · `KHA` · `TRUNG_BINH` |
| `issue_date` | `YYYY-MM-DD` | |
| `pdf` | file | `.pdf`, ≤ 10 MB |
| `chain_id` | int | phải bằng `CHAIN_ID` của backend |
| `tx_hash` | string | tx `issueCertificate` |

Kiểm chứng (dùng `chain.py` từ FOUND-7) — sai điều nào trả `400` kèm lý do:

| # | Kiểm tra | Thông báo |
|---|---|---|
| 1 | `tx_hash` chưa có trong DB | "Giao dịch này đã được ghi nhận." |
| 2 | Receipt tồn tại, `status == 1` | "Giao dịch không tồn tại hoặc thất bại." |
| 3 | `receipt.to ==` địa chỉ contract | "Giao dịch không gửi tới contract của hệ thống." |
| 4 | Có event `CertificateIssued` | "Không tìm thấy sự kiện cấp văn bằng." |
| 5 | `event.certId == keccak256(cert_code)` | "Mã văn bằng không khớp với giao dịch." |
| 6 | `event.fileHash == sha256(pdf)` | "File PDF không khớp với hash đã ghi trên blockchain." |
| 7 | `event.issuer ==` `request.user.wallet_address` | "Giao dịch không phải do ví của bạn ký." |

`201` → `Certificate` (schema ở [api-conventions.md](../00-foundation/api-conventions.md)). `block_number`, `issuer_wallet` lấy từ receipt/event.

## Luồng

```mermaid
sequenceDiagram
  actor I as ISSUER
  participant FE as Frontend
  participant MM as Metamask
  participant SC as Contract
  participant BE as Backend
  participant DB as PostgreSQL

  I->>FE: Nhập thông tin SV + chọn PDF
  FE->>FE: certId = keccak256(cert_code)<br/>fileHash = SHA-256(PDF)
  FE->>MM: issueCertificate(certId, fileHash)
  MM->>I: Xác nhận tx + phí gas
  MM->>SC: Gửi tx đã ký
  SC-->>FE: receipt (CertificateIssued)
  FE->>BE: POST /certificates/ (thông tin + PDF + tx_hash)
  BE->>BE: sha256(PDF)
  BE->>SC: web3.py get receipt, decode event
  BE->>BE: Kiểm tra 1–7
  BE->>DB: Lưu Certificate
  BE-->>FE: 201 Certificate
  FE->>I: tx hash, Etherscan, QR
```

## Frontend — route `/issue` (ISSUER)

- Form theo bảng field trên; chọn PDF kéo-thả; hiển thị `fileHash` ngay sau khi chọn file (cho người học thấy hash).
- Stepper 5 bước (R-IS2); lỗi ở bước nào hiện ở bước đó.
- Kết quả: tx hash, block, link `https://sepolia.etherscan.io/tx/<hash>` (Hardhat local → chỉ hiện hash), QR `verify_url` (thư viện gợi ý `qrcode`), nút tải PNG.
- Nút "Gửi lại backend" khi ở trạng thái R-IS7.
