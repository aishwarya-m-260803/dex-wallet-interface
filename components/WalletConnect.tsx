"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { useAccount, useConnect, useDisconnect } from "wagmi";

export default function WalletConnect() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  const [open, setOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Separate dynamic browser extensions from the WalletConnect QR utility
  const extensionConnectors = connectors.filter((c) => c.id !== "walletConnect");
  const walletConnectConnector = connectors.find((c) => c.id === "walletConnect");

  const shortAddress = address
    ? address.slice(0, 6) + "..." + address.slice(-4)
    : "";

  return (
    <>
      <div className="p-4 relative">
        {!isConnected ? (
          <button
            onClick={() => setShowModal(true)}
            className="bg-gradient-to-r from-purple-500 to-indigo-500 px-5 py-2 rounded-lg text-white font-medium hover:opacity-90 transition"
          >
            Connect Wallet
          </button>
        ) : (
          <div>
            <button
              onClick={() => setOpen(!open)}
              className="bg-gray-800 px-4 py-2 rounded-lg text-white font-medium hover:bg-gray-700 transition"
            >
              {shortAddress}
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-56 bg-[#111122] border border-gray-700 rounded-xl p-4 shadow-xl z-50">
                <button
                  onClick={() => {
                    disconnect();
                    setOpen(false);
                  }}
                  className="text-red-400 text-sm font-medium w-full text-left hover:text-red-300 transition"
                >
                  Disconnect
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {showModal &&
        typeof window !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/70 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          >
            <div
              className="bg-[#0f0f2e] border border-white/5 w-[360px] p-6 rounded-2xl text-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Connect Wallet</h2>
                <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-white">✕</button>
              </div>

              <div className="space-y-3">
                {extensionConnectors.length > 0 ? (
                  extensionConnectors.map((connector) => (
                    <button
                      key={connector.uid}
                      onClick={() => {
                        connect({ connector });
                        setShowModal(false);
                      }}
                      className="w-full flex items-center gap-3 bg-white/5 hover:bg-white/10 px-4 py-3 rounded-xl transition border border-white/5 hover:border-purple-500/30"
                    >
                      {connector.icon ? (
                        <img src={connector.icon} className="w-6 h-6 rounded-md" alt={connector.name} />
                      ) : (
                        <div className="w-6 h-6 rounded-md bg-purple-500/20 flex items-center justify-center text-xs">🌐</div>
                      )}
                      <span className="font-medium">{connector.name}</span>
                    </button>
                  ))
                ) : (
                  <p className="text-xs text-gray-400 text-center py-2">
                    No desktop wallet extensions detected.
                  </p>
                )}

                {walletConnectConnector && (
                  <button
                    onClick={async (e) => {
                      e.preventDefault();
                      e.stopPropagation();

                      if (typeof window !== "undefined") {
                        try {
                          setShowModal(false);
                          setTimeout(() => {
                            connect({ connector: walletConnectConnector });
                          }, 100);
                        } catch (error) {
                          console.error("WalletConnect setup failed to launch:", error);
                        }
                      }
                    }}
                    className="w-full flex items-center gap-3 bg-white/5 hover:bg-white/10 px-4 py-3 rounded-xl transition border border-white/5 hover:border-purple-500/30 cursor-pointer"
                  >
                    <img src="/walletconnect.png" className="w-6 h-6" alt="WalletConnect" />
                    <span className="font-medium">WalletConnect (QR Code)</span>
                  </button>
                )}

                <button
                  onClick={() => window.open("https://ethereum.org/en/wallets/", "_blank")}
                  className="w-full mt-4 bg-gradient-to-r from-indigo-500 to-purple-500 py-3 rounded-xl text-white font-medium hover:opacity-90 transition"
                >
                  I don’t have a wallet
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}