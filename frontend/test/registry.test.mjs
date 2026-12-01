import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import test from 'node:test'
import { Interface, keccak256 } from 'ethers'
import { createServer } from 'vite'

test('Verification sends the spec v1 hashes via eth_call and maps all four statuses', async () => {
  const server = await createServer({
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, watch: null }
  })
  try {
    const { verify, outcomes } = await server.ssrLoadModule('/src/registry.ts')
    const abi = new Interface(['function verifyCertificate(bytes32, bytes32) view returns (uint8)'])
    const code = 'ĐH-2026-001'
    const bytes = Buffer.from([0x25, 0x50, 0x44, 0x46, 0xff, 0x00])
    const file = new File([bytes], 'degree.pdf', { type: 'application/pdf' })
    const address = '0x0000000000000000000000000000000000000001'
    const data = abi.encodeFunctionData('verifyCertificate', [
      keccak256(Buffer.from(code, 'utf8')),
      '0x' + createHash('sha256').update(bytes).digest('hex')
    ])
    const labels = ['Không tìm thấy', 'Hợp lệ', 'Đã thu hồi', 'Tệp không khớp']
    for (const [status, label] of labels.entries()) {
      const wallet = {
        async request({ method, params }) {
          if (method === 'eth_chainId') return '0x7a69'
          assert.equal(method, 'eth_call')
          assert.equal(params[0].to, address)
          assert.equal(params[0].data, data)
          return abi.encodeFunctionResult('verifyCertificate', [status])
        }
      }
      const result = await verify(wallet, '31337', address, code, file)
      assert.equal(result, status)
      assert.equal(outcomes[result][0], label)
    }
  } finally {
    await server.close()
  }
})
