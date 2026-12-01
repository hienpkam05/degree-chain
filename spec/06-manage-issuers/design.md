# Design — Quản lý issuer

**Phiên bản: 1.0**

Hai việc **độc lập**:
1. **Tài khoản** (DB): ADMIN tạo user role ISSUER + `wallet_address` + `institution` trong Django admin.
2. **Quyền on-chain**: ADMIN gọi `addIssuer(wallet)` trên contract.

Có tài khoản nhưng chưa `addIssuer` → tx cấp bằng revert `NotIssuer`.

## Contract

`addIssuer(address)` / `removeIssuer(address)` (owner), `isIssuer(address) view`, event `IssuerAdded` / `IssuerRemoved`.

## API

### `GET /issuers/` — ADMIN

Danh sách tài khoản ISSUER để ghép tên với ví on-chain → `[{ "username", "full_name", "institution", "wallet_address" }]`. Trạng thái quyền on-chain **không** lấy từ backend — frontend đọc trực tiếp từ contract.

## Luồng

```mermaid
sequenceDiagram
  actor A as ADMIN
  participant DJ as Django admin
  participant FE as Frontend
  participant MM as Metamask
  participant SC as Contract

  A->>DJ: Tạo user ISSUER + ví
  A->>FE: /admin/issuers, nhập ví
  FE->>MM: addIssuer(wallet)
  MM->>SC: Gửi tx (chỉ owner thành công)
  SC-->>FE: IssuerAdded
  FE->>FE: Làm mới danh sách
```

## Frontend — route `/admin/issuers` (ADMIN)

- Form "Thêm issuer": ô địa chỉ ví (validate `isAddress`), chọn nhanh từ tài khoản ISSUER chưa có quyền.
- Bảng: ví · tài khoản/trường · trạng thái on-chain (Có quyền / Đã thu) · nút Thu quyền.
- Cảnh báo theo R-IM4.
