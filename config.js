// ============================================================
// THE LAST POLAR BEAR ($Grinch) — MASTER SITE CONFIGURATION (v2)
// Change activeChain or ca here to update the entire website.
// ============================================================

window.GRINCH_CONFIG = {
  tokenName: "The Last Polar Bear",
  ticker: "$Grinch",
  ca: "0x51dbd137bdf90e1f234415e60b5495b87ce57777",
  activeChain: "bsc",

  socials: {
    x: "https://x.com/grinchbearbnb",
    xHandle: "@grinchbearbnb",
    xPost: "https://x.com/nonanon124/status/2135337921368518715",
    instagram: "https://www.instagram.com/p/DhN9tpHJCE6/",
    bbc: "https://www.bbc.co.uk/programmes/articles/42C2fncBN46Sd7jrVzBCJqK/the-grinch-a-reindeer-hunting-polar-bear"
  },

  chains: {
    bsc: {
      id: "bsc",
      label: "BSC",
      fullName: "BSC",
      nativeSymbol: "BNB",
      dexName: "PancakeSwap",
      walletName: "MetaMask / Trust / OKX Wallet",
      accent: "#F0B90B",
      buyUrl: (ca) => `https://pancakeswap.finance/swap?outputCurrency=${ca}`,
      chartUrl: (ca) => `https://dexscreener.com/bsc/${ca}`,
      explorerUrl: (ca) => `https://bscscan.com/token/${ca}`,
      gmgnUrl: (ca) => `https://gmgn.ai/bsc/token/${ca}`
    },
    eth: {
      id: "eth",
      label: "ETH",
      fullName: "Ethereum",
      nativeSymbol: "ETH",
      dexName: "Uniswap",
      walletName: "MetaMask / Rabby Wallet",
      accent: "#627EEA",
      buyUrl: (ca) => `https://app.uniswap.org/swap?outputCurrency=${ca}`,
      chartUrl: (ca) => `https://dexscreener.com/ethereum/${ca}`,
      explorerUrl: (ca) => `https://etherscan.io/token/${ca}`,
      gmgnUrl: (ca) => `https://gmgn.ai/eth/token/${ca}`
    },
    sol: {
      id: "sol",
      label: "SOL",
      fullName: "Solana",
      nativeSymbol: "SOL",
      dexName: "Raydium / Jupiter",
      walletName: "Phantom / Solflare",
      accent: "#14F195",
      buyUrl: (ca) => `https://jup.ag/swap/SOL-${ca}`,
      chartUrl: (ca) => `https://dexscreener.com/solana/${ca}`,
      explorerUrl: (ca) => `https://solscan.io/token/${ca}`,
      gmgnUrl: (ca) => `https://gmgn.ai/sol/token/${ca}`
    },
    base: {
      id: "base",
      label: "BASE",
      fullName: "Base",
      nativeSymbol: "ETH (Base)",
      dexName: "Uniswap (Base)",
      walletName: "Coinbase Wallet / MetaMask",
      accent: "#3B82F6",
      buyUrl: (ca) => `https://app.uniswap.org/swap?chain=base&outputCurrency=${ca}`,
      chartUrl: (ca) => `https://dexscreener.com/base/${ca}`,
      explorerUrl: (ca) => `https://basescan.org/token/${ca}`,
      gmgnUrl: (ca) => `https://gmgn.ai/base/token/${ca}`
    }
  }
};
