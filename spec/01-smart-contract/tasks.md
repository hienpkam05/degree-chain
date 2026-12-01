# Tasks — Smart Contract

**Phiên bản: 1.0** · Owner: **Claude** · Trạng thái xem [`TASKS.md`](../../TASKS.md)

### SC-1 · Viết `CertificateRegistry.sol` · cần FOUND-2
- Theo đúng [design.md](design.md): struct, enum, mapping, modifier `onlyOwner` / `onlyIssuer`, custom error, event.
- Comment tiếng Việt giải thích khái niệm (storage, `msg.sender`, `view`, event, gas).
- **Xong khi:** compile không warning.

### SC-2 · Unit test · cần SC-1
`contracts/test/CertificateRegistry.ts`, phủ R-SC1 → R-SC7:

| ID | Kịch bản | Kỳ vọng |
|---|---|---|
| T-SC1 | Deploy | `owner()` = deployer |
| T-SC2 | Owner `addIssuer` / `removeIssuer` | `isIssuer` đổi; phát event |
| T-SC3 | Người khác `addIssuer` | revert `NotOwner` |
| T-SC4 | Issuer `issueCertificate` | lưu đúng struct; phát `CertificateIssued` |
| T-SC5 | Không phải issuer cấp | revert `NotIssuer` |
| T-SC6 | Cấp trùng `certId` | revert `AlreadyIssued` |
| T-SC7 | `fileHash = 0` | revert `InvalidHash` |
| T-SC8 | `verifyCertificate` | đủ 4 trạng thái |
| T-SC9 | Issuer thu hồi văn bằng của mình; owner thu hồi bất kỳ | `revoked = true`; phát `CertificateRevoked` |
| T-SC10 | Issuer B thu hồi văn bằng của A | revert `NotAuthorizedToRevoke` |
| T-SC11 | Thu hồi 2 lần / mã không tồn tại | revert `AlreadyRevoked` / `NotFound` |
| T-SC12 | Issuer bị xoá quyền | không cấp được; văn bằng cũ vẫn Valid |

- **Xong khi:** `npx hardhat test` xanh toàn bộ.

### SC-3 · Script deploy + xuất file chia sẻ · cần SC-1
- `scripts/deploy.ts`: deploy, ghi `shared/abi/CertificateRegistry.json` (mảng ABI) và **gộp** vào `shared/deployments.json` theo key `chainId` (không xoá mạng khác).
- **Xong khi:** `npx hardhat run scripts/deploy.ts --network localhost` tạo đúng 2 file.

### SC-4 · Seed dữ liệu local · cần SC-3
- `scripts/seed.ts`: `addIssuer(account #1)`, cấp 2 văn bằng mẫu từ file trong `contracts/fixtures/` (kèm PDF mẫu), thu hồi 1 văn bằng.
- In ra mã văn bằng + đường dẫn file để test frontend.

### SC-5 · Báo cáo gas · cần SC-2
- Bật `hardhat-gas-reporter`; xuất `contracts/gas-report.txt`; ghi bảng gas + quy đổi phí ước tính vào `docs/`.

### SC-6 · Deploy Sepolia · cần SC-3, FOUND-9
- Deploy lên Sepolia, verify source trên Etherscan, cập nhật `shared/deployments.json`.
- **Xong khi:** contract có tick "Verified" trên sepolia.etherscan.io.
