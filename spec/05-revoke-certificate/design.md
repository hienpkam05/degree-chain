# Design — Thu hồi văn bằng

**Phiên bản: 1.0**

## Contract

`revokeCertificate(bytes32 certId, string reason)` — issuer đã cấp hoặc owner; phát `CertificateRevoked(certId, by, reason)`. Lỗi: `NotFound`, `AlreadyRevoked`, `NotAuthorizedToRevoke`.

## API — `POST /certificates/{cert_code}/revoke/` (ISSUER đã cấp, ADMIN)

Body JSON: `{ "tx_hash": "0x…", "reason": "Phát hiện gian lận" }`

Kiểm chứng (chung với nguyên tắc ở [api-conventions.md](../00-foundation/api-conventions.md)): tx thành công, đúng contract, có event `CertificateRevoked` với `certId == cert.cert_id`, `by ==` ví của user, `reason` khớp. Đúng → cập nhật `status = REVOKED`, `revoked_reason`, `revoke_tx_hash`, `revoked_at` → `200 Certificate`. Sai → `400`. Văn bằng đã REVOKED → `400`.

## Luồng

```mermaid
sequenceDiagram
  actor I as ISSUER/ADMIN
  participant FE as Frontend
  participant MM as Metamask
  participant SC as Contract
  participant BE as Backend

  I->>FE: Chọn văn bằng, nhập lý do, xác nhận
  FE->>MM: revokeCertificate(certId, reason)
  MM->>SC: Gửi tx đã ký
  SC-->>FE: receipt (CertificateRevoked)
  FE->>BE: POST /certificates/{code}/revoke/
  BE->>SC: Kiểm chứng event
  BE-->>FE: 200 (status REVOKED)
```

## Frontend

- Nút "Thu hồi" trên từng dòng của trang `/certificates` ([08-dashboard-history](../08-dashboard-history/design.md)).
- Modal: ô lý do, cảnh báo không hoàn tác, các bước Ký → Chờ block → Lưu backend.
