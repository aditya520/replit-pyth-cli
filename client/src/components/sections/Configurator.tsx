import { useState } from "react";
import { Check, ChevronDown, Copy, Terminal, Play, Loader2, Globe, Network } from "lucide-react";
import { Highlight, themes } from "prism-react-renderer";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

interface ConfigState {
  feedId: string;
  chain: string;
  rate: string;
}

const FEED_IDS = [
  { id: "BTC/USD", name: "Bitcoin (BTC/USD)", feedIdNum: 3 },
  { id: "ETH/USD", name: "Ethereum (ETH/USD)", feedIdNum: 112 },
  { id: "SOL/USD", name: "Solana (SOL/USD)", feedIdNum: 1 },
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
  const [mode, setMode] = useState<"websocket" | "rest">("websocket");
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [response, setResponse] = useState<string | null>(null);

  const selectedFeed = FEED_IDS.find(f => f.id === config.feedId);
  const feedIdNum = selectedFeed?.feedIdNum || 3;

  // Generate the code snippet based on config
  const wsCodeSnippet = `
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

  const restCodeSnippet = `
curl --location --request GET 'https://pyth-lazer-0.dourolabs.app/v1/latest_price' \\
--header 'Authorization: Bearer YOUR_ACCESS_TOKEN' \\
--header 'Content-Type: application/json' \\
--data-raw '{
  "priceFeedIds": [${feedIdNum}],
  "properties": ["price","bestBidPrice","bestAskPrice","publisherCount","exponent","confidence"],
  "chains": ["${config.chain}"],
  "channel": "${config.rate}",
  "deliveryFormat": "binary",
  "jsonBinaryEncoding": "hex"
}'
`.trim();

  const codeSnippet = mode === "websocket" ? wsCodeSnippet : restCodeSnippet;
  const language = mode === "websocket" ? "typescript" : "bash";

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRun = () => {
    setIsRunning(true);
    setResponse(null);
    
    // Simulate API call
    setTimeout(() => {
      const basePrice = config.feedId === "BTC/USD" ? 65000 : config.feedId === "ETH/USD" ? 3500 : 150;
      const randomFactor = 1 + (Math.random() * 0.001 - 0.0005);
      const price = Math.floor(basePrice * randomFactor * 100000000);
      
      const mockResponse = {
        "type": "latest_price",
        "parsed": {
          "timestampUs": Date.now() * 1000,
          "priceFeeds": [
            {
              "priceFeedId": feedIdNum,
              "price": price.toString(),
              "confidence": "500000",
              "exponent": -8,
              "publisherCount": 18
            }
          ]
        },
        [config.chain]: {
          "encoding": "hex",
          "data": "b9011a82d239c094c52016990d6ca2b261dbb1157ad503cbd3ea0679493316150cf3457624d19ec3f6e0a0e94373ab0971e39d939beda15cc02eb3c5454eb700f1f7310df65210bee4fcf5b1cee1e537fabcfd95010297653b94af04d454fc473e94834f2a0075d3c7938094b99e52260600030201000000010000b5ea6fea00000002000000010000c58f44d3010000"
        }
      };
      
      setResponse(JSON.stringify(mockResponse, null, 2));
      setIsRunning(false);
    }, 1200);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8 w-full max-w-6xl mx-auto">
      {/* Left Column: Controls */}
      <div className="space-y-8 flex flex-col justify-center">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-primary flex items-center gap-2">
              <Terminal className="w-5 h-5" />
              Interactive Configuration
            </h3>
          </div>
          <p className="text-muted-foreground text-lg">
            Customize your data stream parameters. Switch between WebSocket streaming and REST polling to see the difference.
          </p>
        </div>

        <div className="space-y-6 bg-card/50 border border-white/5 p-6 rounded-xl backdrop-blur-sm relative overflow-hidden">
          
          <Tabs value={mode} onValueChange={(v) => setMode(v as "websocket" | "rest")} className="w-full mb-6">
            <TabsList className="w-full grid grid-cols-2 bg-background/50 border border-white/5">
              <TabsTrigger value="websocket" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                <Network className="w-4 h-4 mr-2" />
                WebSocket Stream
              </TabsTrigger>
              <TabsTrigger value="rest" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                <Globe className="w-4 h-4 mr-2" />
                REST API
              </TabsTrigger>
            </TabsList>
          </Tabs>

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
      <div className="flex flex-col h-full">
        <div className={cn(
          "relative group rounded-xl overflow-hidden border border-white/10 bg-[#0d1117] shadow-2xl transition-all duration-500",
          response ? "h-[300px]" : "h-auto min-h-[400px]"
        )}>
          <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/5">
            <div className="flex items-center space-x-4">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
              </div>
              <span className="text-xs text-muted-foreground font-mono">
                {mode === "websocket" ? "client.ts" : "request.sh"}
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                className={cn(
                  "h-7 text-xs font-mono transition-all", 
                  isRunning ? "bg-yellow-500/20 text-yellow-500" : "bg-green-500/20 text-green-500 hover:bg-green-500/30"
                )}
                onClick={handleRun}
                disabled={isRunning}
              >
                {isRunning ? (
                  <>
                    <Loader2 className="w-3 h-3 mr-1 animate-spin" /> Running...
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 mr-1" /> Run
                  </>
                )}
              </Button>

              <Button
                size="icon"
                variant="ghost"
                className="h-6 w-6 text-muted-foreground hover:text-white"
                onClick={handleCopy}
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              </Button>
            </div>
          </div>
          
          <div className="p-4 overflow-x-auto text-sm font-mono leading-relaxed h-full">
            <Highlight theme={themes.nightOwl} code={codeSnippet} language={language}>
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

        {/* Response Panel */}
        {response && (
           <div className="mt-4 relative group rounded-xl overflow-hidden border border-white/10 bg-[#0d1117] shadow-2xl animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/5">
              <span className="text-xs text-muted-foreground font-mono flex items-center">
                <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse" />
                Response (200 OK)
              </span>
              <span className="text-[10px] text-muted-foreground font-mono">14ms</span>
            </div>
            <div className="p-4 overflow-x-auto text-xs font-mono leading-relaxed max-h-[300px]">
               <Highlight theme={themes.nightOwl} code={response} language="json">
                  {({ className, style, tokens, getLineProps, getTokenProps }) => (
                    <pre className={className} style={{ ...style, background: 'transparent' }}>
                      {tokens.map((line, i) => (
                        <div key={i} {...getLineProps({ line })} className="table-row">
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
           </div>
        )}
      </div>
    </div>
  );
}
