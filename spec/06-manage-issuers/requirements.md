# Requirements — Quản lý trường cấp bằng (issuer)

**Phiên bản: 1.0**

## User story

- Là **ADMIN**, tôi muốn tạo tài khoản cán bộ trường kèm địa chỉ ví, rồi cấp quyền phát hành on-chain cho ví đó.
- Là **ADMIN**, tôi muốn thu quyền một ví (vd. lộ private key) mà không ảnh hưởng văn bằng đã cấp.
- Là **ADMIN**, tôi muốn xem danh sách ví đang có quyền và ví nào đã có tài khoản.

## Tiêu chí nghiệm thu

| ID | Tiêu chí |
|---|---|
| R-IM1 | Chỉ ADMIN (đúng ví `owner`) thấy và dùng được trang `/admin/issuers`. |
| R-IM2 | Thêm/xoá issuer bằng tx Metamask; ví không phải owner → báo lỗi `NotOwner` bằng tiếng Việt. |
| R-IM3 | Danh sách issuer dựng từ event `IssuerAdded` / `IssuerRemoved` + kiểm tra `isIssuer`, kèm tên tài khoản/trường nếu ví khớp user trong DB. |
| R-IM4 | Đánh dấu rõ: ví có quyền nhưng chưa có tài khoản, và tài khoản ISSUER có ví nhưng chưa được cấp quyền on-chain. |
| R-IM5 | Thu quyền xong, văn bằng cũ của ví đó vẫn xác minh **Valid**. |
