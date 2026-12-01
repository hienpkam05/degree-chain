# Spec — DegreeChain

Đặc tả hệ thống xác thực văn bằng điện tử bằng Blockchain, **chia theo tính năng**. Mỗi tính năng chạy xuyên suốt contract → backend → frontend, làm xong tính năng nào là demo được tính năng đó.

## Cấu trúc

| Thư mục | Tính năng | Mã task |
|---|---|---|
| [00-foundation/](00-foundation/) | Nền tảng: tổng quan, kiến trúc, mô hình dữ liệu, quy ước API, khởi tạo dự án | `FOUND-*` |
| [01-smart-contract/](01-smart-contract/) | Contract `CertificateRegistry` | `SC-*` |
| [02-auth/](02-auth/) | Tài khoản, đăng nhập JWT, phân quyền | `AUTH-*` |
| [03-issue-certificate/](03-issue-certificate/) | Cấp văn bằng | `ISSUE-*` |
| [04-verify-certificate/](04-verify-certificate/) | Xác minh văn bằng | `VERIFY-*` |
| [05-revoke-certificate/](05-revoke-certificate/) | Thu hồi văn bằng | `REVOKE-*` |
| [06-manage-issuers/](06-manage-issuers/) | Quản lý trường cấp bằng (issuer) | `ISSUER-*` |
| [07-student-portal/](07-student-portal/) | Cổng sinh viên | `STUDENT-*` |
| [08-dashboard-history/](08-dashboard-history/) | Danh sách, thống kê, lịch sử on-chain | `DASH-*` |
| [09-demo-report/](09-demo-report/) | Chạy end-to-end, demo, báo cáo | `E2E-*` |

Mỗi thư mục tính năng gồm:

| File | Trả lời câu hỏi |
|---|---|
| `requirements.md` | Người dùng cần gì? Thế nào là đạt (tiêu chí nghiệm thu)? |
| `design.md` | Làm thế nào? (contract, API, DB, UI, sequence diagram) |
| `tasks.md` | Chia thành những việc nào, ai làm, phụ thuộc gì, xong khi nào? |

`00-foundation/` khác một chút: chứa tài liệu dùng chung cho mọi tính năng.

## Quy tắc

1. **Trạng thái task chỉ ghi ở [`../TASKS.md`](../TASKS.md).** `tasks.md` trong spec chỉ mô tả việc, không ghi todo/done.
2. Mỗi file có **số phiên bản** ở đầu. Sửa nội dung ảnh hưởng tới phần khác (tên hàm, field, endpoint) → tăng phiên bản + ghi 1 dòng vào "Trao đổi" trong `TASKS.md`.
3. Code theo spec. Thấy spec sai/thiếu → sửa spec trước, rồi sửa code.
4. Thêm tính năng mới → tạo thư mục `NN-ten-tinh-nang/` với đủ 3 file, thêm dòng vào bảng trên.
