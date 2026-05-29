# NovaSwap: Advanced Web3 DEX Wallet Interface

A modern, high-performance decentralized exchange (DEX) frontend built using **Next.js**, **TypeScript**, and **Tailwind CSS**.
This interface provides a seamless cryptographic swap environment, optimized data streaming via custom RPC configurations, and an advanced wallet onboarding module designed to eliminate wallet injection conflicts.

---

## Features

### Conflict-Free Wallet Discovery (EIP-6963 Standard)

* Implements the modern **EIP-6963: Multi-Injected Provider Discovery** protocol.
* Dynamically scans the user's browser environment to extract isolated communication channels for every installed extension.
* Prevents competing wallet browser extensions (MetaMask, Trust Wallet, Coinbase Wallet) from clashing over the shared `window.ethereum` object.

---

### Universal Mobile Bridge (WalletConnect Protocol)

* Integrates the **WalletConnect Protocol** for seamless mobile wallet connectivity.
* Uses an optimized client-side rendering flow to avoid Next.js runtime conflicts.
* Displays a custom **QR Code Modal** allowing connection with **150+ mobile wallets**.

---

### High-Performance RPC Lane

* Connected to **Binance Smart Chain (BSC) Testnet** for safe development.
* Uses dedicated RPC endpoint:

  ```
  https://bsc-testnet-rpc.publicnode.com
  ```
* Ensures fast and reliable:

  * Wallet balance fetching
  * Transaction execution
  * Blockchain state updates

---

### Modern Dark-Mode UI/UX

* Clean, responsive swap interface with neon dark theme.
* Uses `createPortal` for rendering modals outside layout constraints.
* Prevents hydration mismatch issues using client-side guards.
* Wallet dropdown includes:

  * Shortened address (`0x1234...abcd`)
  * Secure disconnect handling

---

## Interface & User Flow Previews

### 1. Core Onboarding

| Main Dashboard (Disconnected)              | Connection Modal                                  |
| ------------------------------------------ | ------------------------------------------------- |
| ![Main Layout](./public/screenshots/dashboard.png) | ![Connect Wallet](./public/screenshots/connectWallet.png) |

---

### 2. Browser Extension Integration

| Trust Wallet                                  | Connected State                                  | MetaMask                               |
| --------------------------------------------- | ------------------------------------------------ | -------------------------------------- |
| ![Trust Wallet](./public/screenshots/trustWallet.png) | ![Address Dropdown](./public/screenshots/publicAddr.png) | ![MetaMask](./public/screenshots/metamask.png) |

---

### 3. WalletConnect (Mobile Bridge)

| QR Code                                    | Wallet List                          |
| ------------------------------------------ | ------------------------------------ |
| ![QR Code](./public/screenshots/walletConnect.png) | ![Wallets](./public/screenshots/wallets.png) |

---

## Tech Stack

| Technology         | Purpose                        |
| ------------------ | ------------------------------ |
| **Next.js**        | React framework & routing      |
| **Wagmi v2**       | Web3 state + wallet connectors |
| **Viem**           | Blockchain interactions        |
| **TypeScript**     | Type safety                    |
| **Tailwind CSS**   | Styling                        |
| **TanStack Query** | Data caching & fetching        |

---

## Project Structure

```
app/
├── providers.tsx       # Wagmi + Query + Chain config
├── layout.tsx          # Root layout
├── page.tsx            # Swap UI

components/
├── WalletConnect.tsx   # Wallet logic + modal

public/
├── screenshots/        # UI images

.env.local              # Environment variables
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/dex-wallet-interface.git
cd dex-wallet-interface
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Setup environment variables

Create `.env.local`:

```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=626fd5e49b11dbe5c3c7a4222537aeba
```

---

### 4. Run the development server

```bash
npm run dev
```

---

### 5. Open in browser

```
http://localhost:3000
```

---

## Future Enhancements

*  AMM smart contract integration
*  TradingView chart integration
*  Slippage & gas optimization tools
*  Transaction history tracking

---

## Author

**Aishwarya M**
