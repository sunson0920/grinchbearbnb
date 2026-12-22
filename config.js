// ============================================================
// THE LAST POLAR BEAR ($Grinch) — MASTER SITE CONFIGURATION
// Change ACTIVE_CHAIN or CA here to update the entire website.
// ============================================================

window.GRINCH_CONFIG = {
  tokenName: "The Last Polar Bear",
  ticker: "$Grinch",
  // Set to real contract address at launch; live DexScreener stats activate automatically.
  ca: "0x51dbd137bdf90e1f234415e60b5495b87ce57777",
  // Default active chain key: "bsc" | "eth" | "sol" | "base"
  activeChain: "bsc",

  socials: {
    x: "https://x.com/grinchbearbnb",
    xPost: "https://x.com/nonanon124/status/2135337921368518715",
    instagram: "https://www.instagram.com/p/DhN9tpHJCE6/",
    bbc: "https://www.bbc.co.uk/programmes/articles/42C2fncBN46Sd7jrVzBCJqK/the-grinch-a-reindeer-hunting-polar-bear"
  },

  chains: {
    bsc: {
      id: "bsc",
      label: "BSC",
      fullName: "BNB Smart Chain",
      nativeSymbol: "BNB",
      dexName: "PancakeSwap",
      walletName: "MetaMask / Trust / OKX Wallet",
      accent: "#F5C451",
      buyUrl: (ca) => ca === "0xcomingsoon"
        ? "https://pancakeswap.finance/swap"
        : `https://pancakeswap.finance/swap?outputCurrency=${ca}`,
      chartUrl: (ca) => ca === "0xcomingsoon"
        ? "https://dexscreener.com/bsc"
        : `https://dexscreener.com/bsc/${ca}`,
      explorerUrl: (ca) => ca === "0xcomingsoon"
        ? "https://bscscan.com/"
        : `https://bscscan.com/token/${ca}`,
      gmgnUrl: (ca) => ca === "0xcomingsoon"
        ? "https://gmgn.ai/bsc"
        : `https://gmgn.ai/bsc/token/${ca}`
    },
    eth: {
      id: "eth",
      label: "ETH",
      fullName: "Ethereum",
      nativeSymbol: "ETH",
      dexName: "Uniswap",
      walletName: "MetaMask / Rabby Wallet",
      accent: "#627EEA",
      buyUrl: (ca) => ca === "0xcomingsoon"
        ? "https://app.uniswap.org/swap"
        : `https://app.uniswap.org/swap?outputCurrency=${ca}`,
      chartUrl: (ca) => ca === "0xcomingsoon"
        ? "https://dexscreener.com/ethereum"
        : `https://dexscreener.com/ethereum/${ca}`,
      explorerUrl: (ca) => ca === "0xcomingsoon"
        ? "https://etherscan.io/"
        : `https://etherscan.io/token/${ca}`,
      gmgnUrl: (ca) => ca === "0xcomingsoon"
        ? "https://gmgn.ai/eth"
        : `https://gmgn.ai/eth/token/${ca}`
    },
    sol: {
      id: "sol",
      label: "SOL",
      fullName: "Solana",
      nativeSymbol: "SOL",
      dexName: "Raydium / Jupiter",
      walletName: "Phantom / Solflare",
      accent: "#14F195",
      buyUrl: (ca) => ca === "0xcomingsoon"
        ? "https://jup.ag/"
        : `https://jup.ag/swap/SOL-${ca}`,
      chartUrl: (ca) => ca === "0xcomingsoon"
        ? "https://dexscreener.com/solana"
        : `https://dexscreener.com/solana/${ca}`,
      explorerUrl: (ca) => ca === "0xcomingsoon"
        ? "https://solscan.io/"
        : `https://solscan.io/token/${ca}`,
      gmgnUrl: (ca) => ca === "0xcomingsoon"
        ? "https://gmgn.ai/sol"
        : `https://gmgn.ai/sol/token/${ca}`
    },
    base: {
      id: "base",
      label: "BASE",
      fullName: "Base",
      nativeSymbol: "ETH (Base)",
      dexName: "Uniswap (Base)",
      walletName: "Coinbase Wallet / MetaMask",
      accent: "#3B82F6",
      buyUrl: (ca) => ca === "0xcomingsoon"
        ? "https://app.uniswap.org/swap?chain=base"
        : `https://app.uniswap.org/swap?chain=base&outputCurrency=${ca}`,
      chartUrl: (ca) => ca === "0xcomingsoon"
        ? "https://dexscreener.com/base"
        : `https://dexscreener.com/base/${ca}`,
      explorerUrl: (ca) => ca === "0xcomingsoon"
        ? "https://basescan.org/"
        : `https://basescan.org/token/${ca}`,
      gmgnUrl: (ca) => ca === "0xcomingsoon"
        ? "https://gmgn.ai/base"
        : `https://gmgn.ai/base/token/${ca}`
    }
  }
};
