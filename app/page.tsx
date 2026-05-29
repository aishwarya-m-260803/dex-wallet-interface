"use client";

import { useState, useEffect } from "react";
import WalletConnect from "@/components/WalletConnect";
import { useSendTransaction, useAccount, useBalance } from "wagmi";
import { parseEther, formatEther } from "viem";

export default function Home() {
  const [amount, setAmount] = useState("");
  const [mounted, setMounted] = useState(false);
  
  const { sendTransaction } = useSendTransaction();
  const { address, isConnected } = useAccount();
  const { data: balance, isLoading } = useBalance({
    address,
  });

  const EXCHANGE_RATE = 240;
  const derivedUsdtAmount = amount && !isNaN(Number(amount)) 
    ? (parseFloat(amount) * EXCHANGE_RATE).toFixed(2) 
    : "";

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  const handleSwapAction = () => {
    // 1. If not connected, we prompt them via the navbar's portal structure or local warning
    if (!isConnected) {
      alert("Please connect your wallet using the button in the top right corner.");
      return;
    }

    if (!amount) return;

    const userAmount = parseFloat(amount);
    const userBalance = balance ? parseFloat(formatEther(balance.value)) : 0;

    if (userAmount > userBalance) {
      alert("Insufficient Balance");
      return;
    }

    sendTransaction({
      to: "0x000000000000000000000000000000000000dead",
      value: parseEther(amount),
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#050510] via-[#0a0a1f] to-[#0f0f2e] text-white">
      {/* Navbar Row */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 backdrop-blur-xl bg-white/5">
        <h1 className="text-lg font-semibold tracking-wide hover:opacity-80 transition cursor-pointer">
          NovaSwap
        </h1>
        <WalletConnect />
      </div>

      <div className="flex items-center justify-center min-h-[85vh]">
        <div className="relative bg-white/5 backdrop-blur-3xl border border-white/10 p-6 rounded-3xl w-[420px] shadow-[0_0_60px_rgba(139,92,246,0.15)]">
          
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-lg font-semibold">Swap</h2>
            <span className="text-xs bg-yellow-500/10 text-yellow-400 px-2 py-1 rounded-md">
              BSC Testnet
            </span>
          </div>

          <div className="bg-white/10 hover:bg-white/15 transition-all duration-200 border border-white/10 hover:border-purple-400/30 p-4 rounded-2xl mb-3">
            <div className="flex justify-between text-xs text-gray-400 mb-2">
              <span>From</span>
              <span>
                {isLoading
                  ? "Loading..."
                  : balance
                  ? `${parseFloat(formatEther(balance.value)).toFixed(4)} ${balance.symbol}`
                  : "0"}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <input
                type="number"
                min="0"
                step="any"
                placeholder="0.0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="bg-transparent outline-none text-3xl w-1/2 font-semibold placeholder-gray-500 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    if (balance) setAmount(formatEther(balance.value));
                  }}
                  className="text-xs bg-gray-700 px-2 py-1 rounded-md hover:bg-gray-600 transition"
                >
                  MAX
                </button>
                <button className="flex items-center gap-2 bg-gray-800 px-3 py-1.5 rounded-xl text-sm hover:bg-gray-700 transition cursor-pointer">
                  🟡 BNB
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-center my-3">
            <button className="bg-white/10 hover:bg-white/20 transition-all duration-200 p-2 rounded-full shadow-md hover:rotate-180">
              ⇅
            </button>
          </div>

          <div className="bg-white/10 hover:bg-white/15 transition-all duration-200 border border-white/10 hover:border-purple-400/30 p-4 rounded-2xl mb-4">
            <div className="flex justify-between text-xs text-gray-400 mb-2">
              <span>To</span>
              <span>Balance: --</span>
            </div>

            <div className="flex justify-between items-center">
              <input
                type="number"
                placeholder="0.0"
                readOnly
                value={derivedUsdtAmount}
                className="bg-transparent outline-none text-3xl w-1/2 font-semibold placeholder-gray-500 text-gray-300"
              />
              <button className="flex items-center gap-2 bg-gray-800 px-3 py-1.5 rounded-xl text-sm hover:bg-gray-700 transition cursor-pointer">
                🟢 USDT
              </button>
            </div>
          </div>

          <div className="text-xs text-gray-400 mb-5 flex justify-between">
            <span>1 BNB ≈ 240 USDT</span>
            <span>Fee: 0.3%</span>
          </div>

          <button
            onClick={handleSwapAction}
            className="w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 py-3 rounded-xl text-white font-semibold 
            hover:opacity-90 active:scale-[0.98] transition-all duration-150 shadow-lg"
          >
            {!isConnected
              ? "Connect Wallet First"
              : !amount
              ? "Enter Amount"
              : balance && parseFloat(amount) > parseFloat(formatEther(balance.value))
              ? "Insufficient Balance"
              : "Swap Tokens"}
          </button>

        </div>
      </div>
    </main>
  );
}