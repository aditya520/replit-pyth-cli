import { useState } from "react";
import { ConfigControls } from "./ConfigControls";
import { CodePreview } from "./CodePreview";
import { ConfigState, FEED_IDS } from "./types";

export function Configurator() {
  const [config, setConfig] = useState<ConfigState>({
    feedId: "BTC/USD",
    chain: "solana",
    rate: "fixed_200ms",
  });
  const [mode, setMode] = useState<"websocket" | "rest">("websocket");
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
      <ConfigControls 
        config={config} 
        setConfig={setConfig} 
        mode={mode} 
        setMode={setMode} 
      />
      
      <CodePreview 
        code={codeSnippet} 
        language={language} 
        mode={mode}
        isRunning={isRunning}
        onRun={handleRun}
        response={response}
      />
    </div>
  );
}
