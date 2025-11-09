import './globals.css'
import type { Metadata } from 'next'
import { Providers } from '@/components/Providers'

export const metadata: Metadata = {
  title: 'Base Web3 Starter',
  description: 'Next.js + Wagmi + RainbowKit on Base',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <div className="min-h-screen">
            <header className="border-b">
              <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
                <h1 className="text-lg font-semibold">Base Web3 Starter</h1>
                <div>
                  <rainbow-kit-connect />
                </div>
              </div>
            </header>
            <main className="mx-auto max-w-5xl px-4 py-8">
              {children}
            </main>
            <footer className="border-t">
              <div className="mx-auto max-w-5xl px-4 py-6 text-sm opacity-70">
                Built with Next.js · Wagmi · RainbowKit · Viem · Tailwind
              </div>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  )
}
