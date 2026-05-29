"use client";

import { WagmiProvider, createConfig, http } from "wagmi";
import { bscTestnet } from "wagmi/chains";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { walletConnect } from "wagmi/connectors";


const config = createConfig({
  chains: [bscTestnet],

  multiInjectedProviderDiscovery: true,

  connectors: [
    walletConnect({
      projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID as string,
      showQrModal: true,
      qrModalOptions: {
        themeMode: "dark",
      },
    }),
  ],


  transports: {
    [bscTestnet.id]: http("https://bsc-testnet-rpc.publicnode.com"),
  },
});

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </WagmiProvider>
  );
}