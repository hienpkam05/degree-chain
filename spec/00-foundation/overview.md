# Tổng quan

**Phiên bản: 1.0**

## Bài toán

Văn bằng giấy dễ bị làm giả; xác minh thủ công phải gửi yêu cầu về trường, mất vài ngày đến vài tuần. Hệ thống ghi **dấu vân tay (hash SHA-256)** của file văn bằng PDF lên Ethereum. Bất kỳ ai có file + mã văn bằng đều kiểm tra được ngay: văn bằng có thật không, có bị sửa không, có bị thu hồi không.

## Mục tiêu (môn học)

- Hiểu và áp dụng: hash, smart contract, transaction, gas, ví & chữ ký, event, phân quyền on-chain.
- Có demo chạy end-to-end trên Hardhat local và Sepolia testnet.

## Phạm vi

| Trong phạm vi | Ngoài phạm vi |
|---|---|
| 1 contract dùng chung, nhiều trường (issuer) do ADMIN cấp quyền | Mainnet, quy mô quốc gia |
| Cấp, thu hồi, xác minh văn bằng | Chữ ký số chính phủ |
| Tài khoản ADMIN / ISSUER / STUDENT | Tự sinh file PDF văn bằng (trường upload PDF có sẵn) |
| Mạng: Hardhat local (31337), Sepolia (11155111) | IPFS |

## Tác nhân

| Tác nhân | Mô tả | Cần ví Metamask | Cần tài khoản |
|---|---|---|---|
| ADMIN | Quản trị, là `owner` của contract; cấp/thu quyền issuer | ✔ | ✔ |
| ISSUER | Cán bộ trường; cấp và thu hồi văn bằng do mình cấp | ✔ | ✔ |
| STUDENT | Sinh viên; xem, tải văn bằng, lấy QR | ✘ | ✔ |
| VERIFIER | Nhà tuyển dụng / bất kỳ ai; xác minh văn bằng | ✘ | ✘ |

## Use case → tính năng

```mermaid
flowchart LR
  A([ADMIN]) --- UC1[Đăng nhập]
  A --- UC2[Thêm/xoá issuer]
  A --- UC8[Thống kê]
  I([ISSUER]) --- UC1
  I --- UC3[Cấp văn bằng]
  I --- UC4[Thu hồi văn bằng]
  I --- UC5[Danh sách đã cấp]
  I --- UC8
  S([STUDENT]) --- UC1
  S --- UC6[Xem & tải văn bằng, QR]
  V([VERIFIER]) --- UC7[Xác minh văn bằng]
  V --- UC9[Lịch sử on-chain]
```

| Use case | Tính năng | Chạm blockchain |
|---|---|---|
| UC1 Đăng nhập | [02-auth](../02-auth/) | — |
| UC2 Thêm/xoá issuer | [06-manage-issuers](../06-manage-issuers/) | ghi (tx) |
| UC3 Cấp văn bằng | [03-issue-certificate](../03-issue-certificate/) | ghi (tx) |
| UC4 Thu hồi văn bằng | [05-revoke-certificate](../05-revoke-certificate/) | ghi (tx) |
| UC5 Danh sách văn bằng | [08-dashboard-history](../08-dashboard-history/) | — |
| UC6 Cổng sinh viên | [07-student-portal](../07-student-portal/) | — |
| UC7 Xác minh | [04-verify-certificate](../04-verify-certificate/) | đọc (view, miễn phí) |
| UC8 Thống kê | [08-dashboard-history](../08-dashboard-history/) | — |
| UC9 Lịch sử on-chain | [08-dashboard-history](../08-dashboard-history/) | đọc event |

## Yêu cầu phi chức năng

| ID | Yêu cầu |
|---|---|
| NF1 | **Không có thông tin cá nhân trên chain** — chỉ hash và địa chỉ ví. |
| NF2 | **Backend không giữ private key**; mọi tx do người dùng ký bằng Metamask. |
| NF3 | Xác minh **không cần ví, không cần tài khoản**, không tốn gas. |
| NF4 | Kết quả xác minh kiểm chứng được độc lập với backend (frontend tự gọi contract). |
| NF5 | Xác minh trả kết quả < 3 giây trên Sepolia. |
| NF6 | Mật khẩu băm (Django PBKDF2); API dùng JWT; secret nằm trong `.env`. |
| NF7 | Giao diện tiếng Việt, dùng được trên điện thoại (quét QR rồi xác minh). |
