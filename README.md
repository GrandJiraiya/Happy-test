# Base Web3 Starter (Next.js + Wagmi + RainbowKit)

A minimal, production-ready starter to build dApps on **Base** (Mainnet + Base Sepolia).  
Features:
- Next.js App Router + TypeScript
- wagmi + viem (EVM toolkit)
- RainbowKit wallet connect
- Base & Base Sepolia chains preconfigured
- Simple on-chain reads (block number + balance)
- TailwindCSS for quick UI

## Quickstart

```bash
# 1) Use Node 18+
corepack enable # optional, if you want to use pnpm/yarn via Corepack

# 2) Install deps
npm install

# 3) Configure env
cp .env.example .env.local
# add your WalletConnect Cloud ID to NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID

# 4) Run
npm run dev
# open http://localhost:3000
```

### Deploy to Vercel

1. Push this folder to a new GitHub repository.
2. In Vercel, **New Project** → import the repo.
3. Add Env Var `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` (from WalletConnect Cloud).
4. Build & deploy (defaults are fine).
5. Point your domain (e.g., `CrashOutCrypto.dev`) at the Vercel project.

## Notes

- Default RPCs are used unless you set custom RPC URLs in `.env.local`.
- Base Sepolia faucet: https://www.alchemy.com/faucets/base-sepolia
- You can switch networks in the wallet UI (RainbowKit).
