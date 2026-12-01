import { useEffect, useState } from 'react'
import type { Eip1193Provider } from 'ethers'

interface Wallet extends Eip1193Provider {
  on(event: string, listener: () => void): void
  removeListener(event: string, listener: () => void): void
}

declare global {
  interface Window { ethereum?: Wallet }
}

export function useWallet() {
  const wallet = window.ethereum
  const [network, setNetwork] = useState({ chainId: '', address: '' })
  const [error, setError] = useState('')
  const [connecting, setConnecting] = useState(false)
  const [refresh, setRefresh] = useState(0)

  useEffect(() => {
    if (!wallet) return
    let version = 0
    async function read() {
      const current = ++version
      setNetwork({ chainId: '', address: '' })
      try {
        const [chain, accounts] = await Promise.all([
          wallet!.request({ method: 'eth_chainId' }),
          wallet!.request({ method: 'eth_accounts' })
        ])
        if (current === version) {
          setNetwork({ chainId: BigInt(chain).toString(), address: accounts[0] ?? '' })
          setError('')
        }
      } catch {
        if (current === version) setError('Không đọc được mạng và tài khoản từ ví.')
      }
    }
    void read()
    wallet.on('chainChanged', read)
    wallet.on('accountsChanged', read)
    wallet.on('connect', read)
    wallet.on('disconnect', read)
    return () => {
      version++
      for (const event of ['chainChanged', 'accountsChanged', 'connect', 'disconnect']) {
        wallet.removeListener(event, read)
      }
    }
  }, [wallet, refresh])

  async function connect() {
    if (!wallet) return
    setConnecting(true)
    try {
      await wallet.request({ method: 'eth_requestAccounts' })
      setRefresh(value => value + 1)
    } catch (reason) {
      setError((reason as { code?: number })?.code === 4001
        ? 'Bạn đã từ chối kết nối ví.' : 'Không thể kết nối ví. Hãy kiểm tra MetaMask.')
    } finally {
      setConnecting(false)
    }
  }
  return { wallet, ...network, error, connecting, connect }
}
