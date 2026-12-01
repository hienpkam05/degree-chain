import { useEffect, useRef, useState, type FormEvent } from 'react'
import { createRoot } from 'react-dom/client'
import { deployment, outcomes, verify } from './registry'
import { useWallet } from './wallet'
import './style.css'

function App() {
  const { wallet, chainId, address, error, connecting, connect } = useWallet()
  const network = ({ '31337': 'Hardhat local', '11155111': 'Sepolia' } as Record<string, string>)[chainId]
  const registry = deployment(chainId)
  return <main>
    <header><strong>Tra cứu văn bằng</strong><span>Ethereum</span></header>
    <section aria-label="Ví và mạng" className="wallet">
      <div><strong>{network || 'Mạng blockchain'}</strong>{chainId && <small>Chain ID {chainId}</small>}</div>
      {address ? <code>{address}</code> : wallet && <button disabled={connecting} onClick={connect}>
        {connecting ? 'Đang kết nối…' : 'Kết nối MetaMask'}</button>}
    </section>
    <h1>Xác minh văn bằng</h1>
    <p>Đối chiếu tệp PDF với mã băm trường đã ghi trên blockchain.</p>
    {error && <p role="alert">{error}</p>}
    {!wallet ? <p role="status">Hãy mở trang bằng trình duyệt có MetaMask để truy vấn blockchain.</p>
      : chainId && !network ? <p role="alert">Mạng chưa được hỗ trợ. Hãy chuyển MetaMask sang Sepolia hoặc Hardhat local.</p>
      : network && !registry ? <p role="status">Chưa có địa chỉ hợp đồng cho mạng {network} trong cấu hình triển khai.</p> : null}
    <Verification key={chainId} wallet={wallet} chainId={chainId} registry={network && registry}/>
  </main>
}

function Verification({ wallet, chainId, registry }: {
  wallet: Window['ethereum'], chainId: string, registry?: string
}) {
  const [code, setCode] = useState(() => new URLSearchParams(location.search).get('code') ?? '')
  const [file, setFile] = useState<File>()
  const [result, setResult] = useState<number>()
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const request = useRef(0)
  useEffect(() => () => { request.current++ }, [])
  function reset() {
    request.current++
    setResult(undefined)
    setMessage('')
    setBusy(false)
  }
  async function submit(event: FormEvent) {
    event.preventDefault()
    reset()
    if (!wallet || !registry || !file || !code.trim()) return
    if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') {
      setMessage('Vui lòng chọn tệp PDF.')
      return
    }
    const current = request.current
    setBusy(true)
    try {
      const status = await verify(wallet, chainId, registry, code, file)
      if (current === request.current) setResult(status)
    } catch {
      if (current === request.current) setMessage('Không thể xác minh. Hãy kiểm tra tệp PDF, kết nối mạng và địa chỉ hợp đồng rồi thử lại.')
    } finally {
      if (current === request.current) setBusy(false)
    }
  }
  return <form onSubmit={submit}>
    <label htmlFor="code">Mã văn bằng</label>
    <input id="code" required placeholder="UNI-2026-000123" value={code}
      onChange={e => { reset(); setCode(e.target.value) }} />
    <label htmlFor="pdf">Tệp văn bằng PDF</label>
    <input id="pdf" type="file" accept=".pdf,application/pdf" required
      onChange={e => { reset(); setFile(e.target.files?.[0]) }} />
    <small>Tệp được tính mã băm ngay trên trình duyệt của bạn.</small>
    <button disabled={!wallet || !registry || !code.trim() || !file || busy}>
      {busy ? 'Đang xác minh…' : 'Xác minh văn bằng'}</button>
    <div aria-live="polite">{message || (result !== undefined && <aside>
      <strong>{outcomes[result][0]}</strong><p>{outcomes[result][1]}</p></aside>)}</div>
  </form>
}

createRoot(document.getElementById('root')!).render(<App />)
