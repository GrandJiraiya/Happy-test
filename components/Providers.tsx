'use client'

import '@rainbow-me/rainbowkit/styles.css'
import { RainbowKitProvider, getDefaultConfig } from '@rainbow-me/rainbowkit'
import { base, baseSepolia } from 'wagmi/chains'
import { http, createConfig, WagmiProvider } from 'wagmi'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID

// Optional custom RPCs via env:
const baseRpc = process.env.NEXT_PUBLIC_BASE_RPC
const baseSepoliaRpc = process.env.NEXT_PUBLIC_BASE_SEPOLIA_RPC

const wagmiConfig = createConfig(
  getDefaultConfig({
    appName: 'Base Web3 Starter',
    projectId: projectId || 'demo-project-id',
    chains: [base, baseSepolia],
    transports: {
      [base.id]: http(baseRpc || undefined),
      [baseSepolia.id]: http(baseSepoliaRpc || undefined),
    },
    ssr: true,
  })
)

const queryClient = new QueryClient()

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          {/* attach connect button via custom element in layout header */}
          <div className="hidden" id="rk-slot" />
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  )
}

// Tiny web component to inject ConnectButton into layout header (for a cleaner layout.tsx)
if (typeof window !== 'undefined') {
  customElements.define('rainbow-kit-connect', class extends HTMLElement {
    connectedCallback() {
      import('@rainbow-me/rainbowkit').then(({ ConnectButton }) => {
        const root = this.attachShadow({ mode: 'open' })
        const el = document.createElement('div')
        root.appendChild(el)
        // Lazy render via React to avoid importing at server
        import('react').then(React => {
          import('react-dom/client').then(ReactDOM => {
            const Root = () => React.createElement(ConnectButton, {})
            ReactDOM.createRoot(el).render(React.createElement(Root))
          })
        })
      })
    }
  })
}
