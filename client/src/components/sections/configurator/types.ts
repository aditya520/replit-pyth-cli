export interface ConfigState {
  feedId: string;
  chain: string;
  rate: string;
}

export const FEED_IDS = [
  { id: "BTC/USD", name: "Bitcoin (BTC/USD)", feedIdNum: 3 },
  { id: "ETH/USD", name: "Ethereum (ETH/USD)", feedIdNum: 112 },
  { id: "SOL/USD", name: "Solana (SOL/USD)", feedIdNum: 1 },
];

export const CHAINS = [
  { id: "solana", name: "Solana" },
  { id: "evm", name: "EVM (Ethereum, Arbitrum, etc)" },
  { id: "aptos", name: "Aptos" },
];

export const RATES = [
  { id: "real_time", name: "Real-time (Best effort)" },
  { id: "fixed_200ms", name: "Fixed Rate (200ms)" },
  { id: "fixed_50ms", name: "Fixed Rate (50ms)" },
];
