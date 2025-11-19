import { ConfigState, FEED_IDS, CHAINS, RATES } from "./types";
import { PythSelect } from "@/components/pyth-ui/Select";
import { PythTabs } from "@/components/pyth-ui/Tabs";
import { Terminal } from "lucide-react";

interface ConfigControlsProps {
  config: ConfigState;
  setConfig: (config: ConfigState) => void;
  mode: "websocket" | "rest";
  setMode: (mode: "websocket" | "rest") => void;
}

export function ConfigControls({ config, setConfig, mode, setMode }: ConfigControlsProps) {
  return (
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

      <div className="space-y-6 bg-card border border-border p-6 rounded-xl shadow-sm relative overflow-hidden transition-colors duration-300">
        
        <PythTabs value={mode} onValueChange={(v) => setMode(v as "websocket" | "rest")} />

        <div className="space-y-6 pt-4">
            <PythSelect
              label="Price Feed"
              value={config.feedId}
              onValueChange={(val) => setConfig({ ...config, feedId: val })}
              options={FEED_IDS}
            />

            <PythSelect
              label="Target Chain"
              value={config.chain}
              onValueChange={(val) => setConfig({ ...config, chain: val })}
              options={CHAINS}
            />

            <PythSelect
              label="Update Frequency"
              value={config.rate}
              onValueChange={(val) => setConfig({ ...config, rate: val })}
              options={RATES}
            />
        </div>
      </div>
    </div>
  );
}
