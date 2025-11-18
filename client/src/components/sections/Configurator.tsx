import { useState, useEffect } from "react";
import { Check, ChevronDown, Copy, Terminal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Highlight, themes } from "prism-react-renderer";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

interface ConfigState {
  feedId: string;
  chain: string;
  rate: string;
}

const FEED_IDS = [
  { id: "BTC/USD", name: "Bitcoin (BTC/USD)" },
  { id: "ETH/USD", name: "Ethereum (ETH/USD)" },
  { id: "SOL/USD", name: "Solana (SOL/USD)" },
];

const CHAINS = [
  { id: "solana", name: "Solana" },
  { id: "evm", name: "EVM (Ethereum, Arbitrum, etc)" },
  { id: "aptos", name: "Aptos" },
];

const RATES = [
  { id: "real_time", name: "Real-time (Best effort)" },
  { id: "fixed_200ms", name: "Fixed Rate (200ms)" },
  { id: "fixed_50ms", name: "Fixed Rate (50ms)" },
];

export function Configurator() {
  const [config, setConfig] = useState<ConfigState>({
    feedId: "BTC/USD",
    chain: "solana",
    rate: "fixed_200ms",
  });
  const [copied, setCopied] = useState(false);

  // Generate the code snippet based on config
  const codeSnippet = `
import { PythLazerClient } from "@pythnetwork/pyth-lazer-sdk";

const client = await PythLazerClient.create(
  ["wss://pyth-lazer-0.dourolabs.app/v1/stream"],
  "YOUR_ACCESS_TOKEN"
);

client.subscribe({
  type: "subscribe",
  subscriptionId: 1,
  priceFeedIds: ["${config.feedId}"],
  properties: ["price", "bestBid", "bestAsk"],
  chains: ["${config.chain}"],
  channel: "${config.rate}",
});

client.addMessageListener((message) => {
  console.log("Received update for ${config.feedId}:", message);
});
`.trim();

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8 w-full max-w-6xl mx-auto">
      {/* Left Column: Controls */}
      <div className="space-y-8 flex flex-col justify-center">
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-primary flex items-center gap-2">
            <Terminal className="w-5 h-5" />
            Interactive Configuration
          </h3>
          <p className="text-muted-foreground text-lg">
            Customize your data stream parameters to see how the API request adapts in real-time.
          </p>
        </div>

        <div className="space-y-6 bg-card/50 border border-white/5 p-6 rounded-xl backdrop-blur-sm">
          {/* Feed Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground/80">Price Feed</label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full justify-between bg-background/50 border-white/10 hover:bg-white/5 hover:text-white">
                  {FEED_IDS.find((f) => f.id === config.feedId)?.name}
                  <ChevronDown className="w-4 h-4 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-[300px] bg-card border-white/10 text-foreground">
                {FEED_IDS.map((feed) => (
                  <DropdownMenuItem
                    key={feed.id}
                    onClick={() => setConfig({ ...config, feedId: feed.id })}
                    className="cursor-pointer focus:bg-primary/20 focus:text-primary"
                  >
                    {feed.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Chain Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground/80">Target Chain</label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full justify-between bg-background/50 border-white/10 hover:bg-white/5 hover:text-white">
                  {CHAINS.find((c) => c.id === config.chain)?.name}
                  <ChevronDown className="w-4 h-4 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-[300px] bg-card border-white/10 text-foreground">
                {CHAINS.map((chain) => (
                  <DropdownMenuItem
                    key={chain.id}
                    onClick={() => setConfig({ ...config, chain: chain.id })}
                    className="cursor-pointer focus:bg-primary/20 focus:text-primary"
                  >
                    {chain.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Rate Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground/80">Update Frequency</label>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full justify-between bg-background/50 border-white/10 hover:bg-white/5 hover:text-white">
                  {RATES.find((r) => r.id === config.rate)?.name}
                  <ChevronDown className="w-4 h-4 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-[300px] bg-card border-white/10 text-foreground">
                {RATES.map((rate) => (
                  <DropdownMenuItem
                    key={rate.id}
                    onClick={() => setConfig({ ...config, rate: rate.id })}
                    className="cursor-pointer focus:bg-primary/20 focus:text-primary"
                  >
                    {rate.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Right Column: Code Preview */}
      <div className="relative group rounded-xl overflow-hidden border border-white/10 bg-[#0d1117] shadow-2xl">
        <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/5">
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
            <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
          </div>
          <span className="text-xs text-muted-foreground font-mono">client.ts</span>
          <Button
            size="icon"
            variant="ghost"
            className="h-6 w-6 text-muted-foreground hover:text-white"
            onClick={handleCopy}
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
          </Button>
        </div>
        
        <div className="p-4 overflow-x-auto text-sm font-mono leading-relaxed">
          <Highlight theme={themes.nightOwl} code={codeSnippet} language="typescript">
            {({ className, style, tokens, getLineProps, getTokenProps }) => (
              <pre className={className} style={{ ...style, background: 'transparent' }}>
                {tokens.map((line, i) => (
                  <div key={i} {...getLineProps({ line })} className="table-row">
                    <span className="table-cell text-right pr-4 select-none opacity-30 text-xs w-8">
                      {i + 1}
                    </span>
                    <span className="table-cell">
                      {line.map((token, key) => (
                        <span key={key} {...getTokenProps({ token })} />
                      ))}
                    </span>
                  </div>
                ))}
              </pre>
            )}
          </Highlight>
        </div>
        
        {/* Glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-blue-600/20 blur-3xl opacity-20 pointer-events-none group-hover:opacity-30 transition-opacity" />
      </div>
    </div>
  );
}
