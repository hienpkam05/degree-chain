# Mô hình dữ liệu (Django / PostgreSQL)

**Phiên bản: 1.0** — toàn bộ model ở một chỗ; mỗi tính năng ghi rõ nó dùng/tạo model nào.

## Quy ước

- Hash, tx hash: hex **chữ thường** có `0x`, 66 ký tự → `CharField(max_length=66)`.
- Địa chỉ ví: hex **chữ thường** có `0x`, 42 ký tự. So sánh luôn ở dạng chữ thường.
- `cert_id = keccak256(utf8(cert_code))` · `file_hash = sha256(bytes PDF)`.
- App Django: `accounts` (User) · `certificates` (Certificate, VerificationLog).

## ERD

```mermaid
erDiagram
  USER ||--o{ CERTIFICATE : "cấp (issuer)"
  USER |o--o{ CERTIFICATE : "sở hữu (student)"
  CERTIFICATE |o--o{ VERIFICATION_LOG : "được xác minh"

  USER {
    bigint id PK
    varchar username UK
    varchar full_name
    varchar role "ADMIN | ISSUER | STUDENT"
    varchar wallet_address UK "nullable"
    varchar institution
    varchar student_code UK "nullable"
  }
  CERTIFICATE {
    bigint id PK
    varchar cert_code UK
    varchar cert_id UK
    bigint student_id FK "nullable"
    varchar student_code
    varchar student_name
    varchar degree
    varchar classification
    date issue_date
    varchar pdf
    varchar file_hash
    int chain_id
    varchar tx_hash UK
    bigint block_number
    bigint issuer_id FK
    varchar issuer_wallet
    varchar status "ACTIVE | REVOKED"
    text revoked_reason
    varchar revoke_tx_hash UK "nullable"
    timestamptz revoked_at
  }
  VERIFICATION_LOG {
    bigint id PK
    bigint certificate_id FK "nullable"
    varchar cert_code
    varchar submitted_file_hash
    varchar result
    int chain_id
    inet ip_address
    varchar user_agent
    timestamptz verified_at
  }
```

## `accounts.User` (kế thừa `AbstractUser`) — tạo ở [02-auth](../02-auth/)

| Field | Kiểu | Ràng buộc |
|---|---|---|
| `role` | `CharField(10, choices)` | `ADMIN` / `ISSUER` / `STUDENT`, mặc định `STUDENT` |
| `full_name` | `CharField(150)` | |
| `wallet_address` | `CharField(42, null, unique)` | bắt buộc với ADMIN, ISSUER |
| `institution` | `CharField(200, blank)` | tên trường của ISSUER |
| `student_code` | `CharField(32, null, unique)` | bắt buộc với STUDENT |

`AUTH_USER_MODEL = "accounts.User"` — đặt **trước** migration đầu tiên.

## `certificates.Certificate` — tạo ở [03-issue-certificate](../03-issue-certificate/)

| Field | Kiểu | Ràng buộc / ghi chú |
|---|---|---|
| `cert_code` | `CharField(64, unique)` | `^[A-Z0-9-]{3,64}$` |
| `cert_id` | `CharField(66, unique)` | keccak256(cert_code) |
| `student` | `FK(User, null, SET_NULL)` | tự liên kết theo `student_code` |
| `student_code` | `CharField(32, db_index)` | |
| `student_name` | `CharField(150)` | |
| `degree` | `CharField(200)` | |
| `classification` | `CharField(20, choices)` | `XUAT_SAC` / `GIOI` / `KHA` / `TRUNG_BINH` |
| `issue_date` | `DateField` | |
| `pdf` | `FileField(upload_to="certificates/%Y/")` | chỉ `.pdf`, ≤ 10 MB |
| `file_hash` | `CharField(66)` | **backend tự tính** |
| `chain_id` | `PositiveIntegerField` | |
| `tx_hash` | `CharField(66, unique)` | |
| `block_number` | `PositiveBigIntegerField` | |
| `issuer` | `FK(User, PROTECT)` | |
| `issuer_wallet` | `CharField(42)` | lấy từ event |
| `status` | `CharField(10, choices, db_index)` | `ACTIVE` / `REVOKED` |
| `revoked_reason` | `TextField(blank)` | cập nhật ở [05-revoke](../05-revoke-certificate/) |
| `revoke_tx_hash` | `CharField(66, null, unique)` | |
| `revoked_at` | `DateTimeField(null)` | |
| `created_at` / `updated_at` | auto | |

## `certificates.VerificationLog` — tạo ở [04-verify-certificate](../04-verify-certificate/)

| Field | Kiểu | Ghi chú |
|---|---|---|
| `certificate` | `FK(Certificate, null, SET_NULL)` | null khi NotFound |
| `cert_code` | `CharField(64)` | mã người dùng nhập |
| `submitted_file_hash` | `CharField(66)` | |
| `result` | `CharField(20, choices, db_index)` | `NotFound` / `Valid` / `Revoked` / `HashMismatch` |
| `chain_id` | `PositiveIntegerField` | |
| `ip_address` | `GenericIPAddressField(null)` | |
| `user_agent` | `CharField(255, blank)` | cắt ngắn nếu dài |
| `verified_at` | `DateTimeField(auto_now_add, db_index)` | |
