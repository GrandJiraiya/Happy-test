'use client'

import { useAccount, useBalance, useChainId } from 'wagmi'
import { useBlockNumber } from 'wagmi'
import { formatEther } from 'viem'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import Link from 'next/link'

export default function Page() {
  const { address, isConnected } = useAccount()
  const chainId = useChainId()
  const { data: blockNumber } = useBlockNumber({ watch: true })
  const { data: bal } = useBalance({ address, chainId, query: { enabled: !!address } })

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <ConnectButton />
        <span className="text-sm px-2 py-1 rounded bg-gray-100 dark:bg-gray-900 border">
          {chainId ? `Chain ID: ${chainId}` : 'Not connected'}
        </span>
      </div>

      <div className="rounded-lg border p-4 space-y-2">
        <h2 className="text-xl font-semibold">Live Chain Data</h2>
        <p>Block Number: <span className="font-mono">{blockNumber?.toString() ?? '—'}</span></p>
        <p>
          {isConnected && bal
            ? <>Balance: <span className="font-mono">{Number(bal.value) ? formatEther(bal.value) : '0.0'}</span> {bal.symbol}</>
            : 'Connect a wallet to read balance'
          }
        </p>
        <p className="text-sm opacity-70">
          Tip: Use <Link href="https://www.alchemy.com/faucets/base-sepolia" target="_blank">Base Sepolia faucet</Link> for test ETH.
        </p>
      </div>

      <div className="rounded-lg border p-4 space-y-3">
        <h3 className="text-lg font-semibold">Network Targets</h3>
        <ul className="list-disc pl-5">
          <li>Base (Mainnet)</li>
          <li>Base Sepolia (Testnet)</li>
        </ul>
        <p className="text-sm opacity-70">
          Switch networks inside your wallet (RainbowKit).
        </p>
      </div>
    </div>
  )
}
