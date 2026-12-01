# Design — Xác minh văn bằng

**Phiên bản: 1.0**

## Contract

`verifyCertificate(bytes32 certId, bytes32 fileHash) view returns (VerifyStatus)` — miễn phí, thứ tự kiểm tra NotFound → Revoked → HashMismatch → Valid. `getCertificate(certId)` để lấy issuer, thời điểm cấp.

## Dữ liệu

Tạo model `certificates.VerificationLog` — xem [data-model.md](../00-foundation/data-model.md).

## API

### `GET /certificates/{cert_code}/` — public

→ bản public của `Certificate` (danh sách field ở [api-conventions.md](../00-foundation/api-conventions.md)); không có → 404.

### `POST /verify/` — public, multipart `{cert_code, pdf}`

Backend: tính `sha256(pdf)` → `chain.call_verify(keccak256(cert_code), hash)` → ghi `VerificationLog` (IP, user-agent) → trả:

```json
{
  "status": "Valid",
  "file_hash": "0x…",
  "on_chain": { "chain_id": 11155111, "contract": "0x…", "issuer": "0x…", "issued_at": 1767225600 },
  "certificate": { …bản public… }
}
```

`status` ∈ `NotFound | Valid | Revoked | HashMismatch`. `certificate = null` khi NotFound hoặc khi chain có nhưng DB chưa có.

## Luồng

```mermaid
sequenceDiagram
  actor V as VERIFIER
  participant FE as Frontend
  participant SC as Contract
  participant BE as Backend
  participant DB as PostgreSQL

  V->>FE: Quét QR / nhập mã + chọn PDF
  FE->>FE: fileHash = SHA-256(PDF)
  par Tự kiểm tra
    FE->>SC: verifyCertificate(certId, fileHash)
    SC-->>FE: status
  and Qua backend
    FE->>BE: POST /verify/
    BE->>SC: web3.py verifyCertificate
    BE->>DB: Ghi VerificationLog
    BE-->>FE: status + thông tin công khai
  end
  FE->>V: Kết quả 2 nguồn
```

## Frontend — route `/verify` (public, mặc định của `/`)

- Ô mã (tự điền từ `?code=`), chọn PDF kéo-thả, nút "Xác minh".
- Provider: Metamask nếu có **và** đúng mạng; ngược lại `JsonRpcProvider(VITE_RPC_URL)`.
- 2 thẻ kết quả cạnh nhau (điện thoại: xếp dọc); thẻ thông tin văn bằng bên dưới.
- Backend lỗi/không chạy → vẫn hiển thị kết quả on-chain, thẻ backend báo "Không kết nối được".

| Trạng thái | Màu | Thông điệp |
|---|---|---|
| Valid | xanh | Văn bằng hợp lệ — file khớp với bản đã cấp. |
| Revoked | cam | Văn bằng đã bị thu hồi. Lý do: … |
| HashMismatch | đỏ | File không khớp — có thể đã bị chỉnh sửa. |
| NotFound | xám | Không tìm thấy văn bằng với mã này. |
