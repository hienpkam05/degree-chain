import { BrowserProvider, Contract, hexlify, id, isAddress } from 'ethers'
import type { Eip1193Provider, InterfaceAbi } from 'ethers'

const deployments = import.meta.glob<Record<string, { address: string }>>(
  '../../shared/deployments.json', { eager: true, import: 'default' }
)['../../shared/deployments.json']
const abi = import.meta.glob<InterfaceAbi>(
  '../../shared/abi/CertificateRegistry.json', { eager: true, import: 'default' }
)['../../shared/abi/CertificateRegistry.json'] ?? [
  'function verifyCertificate(bytes32 certId, bytes32 fileHash) view returns (uint8)'
]

export function deployment(chainId: string) {
  const address = deployments?.[chainId]?.address
  return address && isAddress(address) ? address : undefined
}

export const outcomes = [
  ['Không tìm thấy', 'Chưa có văn bằng mang mã này trên mạng đã chọn.'],
  ['Hợp lệ', 'Mã băm của tệp PDF khớp với văn bằng đã cấp.'],
  ['Đã thu hồi', 'Văn bằng mang mã này đã bị thu hồi.'],
  ['Tệp không khớp', 'Mã băm của tệp PDF khác với bản đã đăng ký.']
] as const

export async function verify(wallet: Eip1193Provider, chainId: string, address: string, code: string, file: File) {
  const digest = await crypto.subtle.digest('SHA-256', await file.arrayBuffer())
  const hash = hexlify(new Uint8Array(digest))
  const provider = new BrowserProvider(wallet, Number(chainId))
  try {
    const contract = new Contract(address, abi, provider)
    const status = Number(await contract.verifyCertificate(id(code), hash))
    if (!outcomes[status]) throw new Error('Unknown VerifyStatus')
    return status
  } finally {
    provider.destroy()
  }
}
