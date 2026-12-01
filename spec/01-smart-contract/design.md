# Design — Smart Contract `CertificateRegistry`

**Phiên bản: 1.1** — mọi thay đổi phải tăng số phiên bản và ghi vào "Trao đổi" trong `TASKS.md`.
(1.1: chỉ thêm thông báo lỗi tiếng Việt, interface không đổi so với 1.0.)

## Khái niệm

| Thuật ngữ | Kiểu on-chain | Cách tính (frontend/script phải làm giống hệt) |
|---|---|---|
| `certCode` | — (chỉ off-chain) | Mã văn bằng người đọc được, ví dụ `"UNI-2026-000123"` |
| `certId` | `bytes32` | `keccak256(utf8(certCode))` → ethers v6: `ethers.id(certCode)` |
| `fileHash` | `bytes32` | SHA-256 của toàn bộ byte file PDF → `"0x" + hex(crypto.subtle.digest("SHA-256", buf))` |

Không lưu tên sinh viên hay dữ liệu cá nhân lên chain.

## Vai trò

- **owner**: địa chỉ deploy contract (đóng vai Bộ GD / quản trị). Thêm/xoá trường cấp bằng.
- **issuer**: trường được cấp quyền. Cấp và thu hồi văn bằng **do chính mình cấp**.
- **bất kỳ ai**: xác minh (hàm `view`, không tốn gas).

## Dữ liệu

```solidity
struct Certificate {
    bytes32 fileHash;
    address issuer;
    uint64  issuedAt;   // block.timestamp
    bool    revoked;
}

enum VerifyStatus { NotFound, Valid, Revoked, HashMismatch }  // 0,1,2,3
```

## Hàm

| Hàm | Quyền | Mô tả |
|---|---|---|
| `owner() view returns (address)` | ai cũng gọi | |
| `isIssuer(address) view returns (bool)` | ai cũng gọi | |
| `addIssuer(address issuer)` | owner | phát `IssuerAdded` |
| `removeIssuer(address issuer)` | owner | phát `IssuerRemoved` |
| `issueCertificate(bytes32 certId, bytes32 fileHash)` | issuer | lỗi nếu `certId` đã tồn tại hoặc `fileHash == 0`; phát `CertificateIssued` |
| `revokeCertificate(bytes32 certId, string reason)` | issuer đã cấp văn bằng đó, hoặc owner | phát `CertificateRevoked` |
| `getCertificate(bytes32 certId) view returns (Certificate)` | ai cũng gọi | trả struct rỗng nếu không tồn tại (`issuedAt == 0`) |
| `verifyCertificate(bytes32 certId, bytes32 fileHash) view returns (VerifyStatus)` | ai cũng gọi | thứ tự kiểm tra: NotFound → Revoked → HashMismatch → Valid |

## Event

```solidity
event IssuerAdded(address indexed issuer);
event IssuerRemoved(address indexed issuer);
event CertificateIssued(bytes32 indexed certId, bytes32 fileHash, address indexed issuer, uint64 issuedAt);
event CertificateRevoked(bytes32 indexed certId, address indexed by, string reason);
```

## Custom error

```solidity
error NotOwner();
error NotIssuer();
error AlreadyIssued(bytes32 certId);
error NotFound(bytes32 certId);
error AlreadyRevoked(bytes32 certId);
error NotAuthorizedToRevoke(bytes32 certId);
error InvalidHash();
```

Thông báo hiển thị cho người dùng (frontend dùng khi decode lỗi revert):

| Error | Thông báo |
|---|---|
| `NotOwner` | Chỉ quản trị viên (owner) mới được thực hiện thao tác này. |
| `NotIssuer` | Ví này chưa được cấp quyền phát hành văn bằng. |
| `AlreadyIssued` | Mã văn bằng này đã được cấp trước đó. |
| `NotFound` | Không tìm thấy văn bằng với mã này. |
| `AlreadyRevoked` | Văn bằng đã bị thu hồi trước đó. |
| `NotAuthorizedToRevoke` | Bạn chỉ được thu hồi văn bằng do chính mình cấp. |
| `InvalidHash` | Mã băm của file không hợp lệ. |

## File chia sẻ cho frontend

- `shared/abi/CertificateRegistry.json` — mảng ABI (sinh bởi script deploy).
- `shared/deployments.json`:

```json
{
  "31337":    { "network": "localhost", "address": "0x...", "deployedAt": "ISO-8601", "block": 1 },
  "11155111": { "network": "sepolia",   "address": "0x...", "deployedAt": "ISO-8601", "block": 123 }
}
```

Key là `chainId` dạng chuỗi — frontend chọn địa chỉ theo chain mà Metamask đang kết nối.
