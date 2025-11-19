import { Highlight, themes } from "prism-react-renderer";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PythRunButton } from "@/components/pyth-ui/RunButton";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

interface CodePreviewProps {
  code: string;
  language: string;
  mode: "websocket" | "rest";
  isRunning: boolean;
  onRun: () => void;
  response: string | null;
}

export function CodePreview({ code, language, mode, isRunning, onRun, response }: CodePreviewProps) {
  const [copied, setCopied] = useState(false);
  const [isDark, setIsDark] = useState(true);

  // Detect theme change
  useEffect(() => {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          const isDark = document.documentElement.classList.contains('dark');
          setIsDark(isDark);
        }
      });
    });
    
    observer.observe(document.documentElement, { attributes: true });
    setIsDark(document.documentElement.classList.contains('dark'));

    return () => observer.disconnect();
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Use a lighter theme for light mode code blocks if desired, 
  // but nightOwl usually looks good in dark containers even in light mode.
  // For this design, we keep the code block dark to maintain the "terminal" feel.
  const theme = themes.nightOwl;

  return (
    <div className="flex flex-col h-full">
      <div className={cn(
        "relative group rounded-xl overflow-hidden border border-border shadow-2xl transition-all duration-500 bg-[#0d1117]", // Always dark background for terminal
        response ? "h-[300px]" : "h-auto min-h-[400px]"
      )}>
        <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
          <div className="flex items-center space-x-4">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
            </div>
            <span className="text-xs text-zinc-400 font-mono">
              {mode === "websocket" ? "client.ts" : "request.sh"}
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <PythRunButton isRunning={isRunning} onClick={onRun} />

            <Button
              size="icon"
              variant="ghost"
              className="h-6 w-6 text-zinc-400 hover:text-white"
              onClick={handleCopy}
            >
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            </Button>
          </div>
        </div>
        
        <div className="p-4 overflow-x-auto text-sm font-mono leading-relaxed h-full custom-scrollbar">
          <Highlight theme={theme} code={code} language={language}>
            {({ className, style, tokens, getLineProps, getTokenProps }) => (
              <pre className={className} style={{ ...style, background: 'transparent' }}>
                {tokens.map((line, i) => (
                  <div key={i} {...getLineProps({ line })} className="table-row">
                    <span className="table-cell text-right pr-4 select-none opacity-30 text-xs w-8 text-zinc-500">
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
        
        {/* Glow effect only in dark mode or always subtle */}
        <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-blue-600/20 blur-3xl opacity-20 pointer-events-none group-hover:opacity-30 transition-opacity" />
      </div>

      {/* Response Panel */}
      {response && (
         <div className="mt-4 relative group rounded-xl overflow-hidden border border-border shadow-xl animate-in fade-in slide-in-from-top-4 duration-500 bg-[#0d1117]">
          <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10">
            <span className="text-xs text-zinc-400 font-mono flex items-center">
              <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse" />
              Response (200 OK)
            </span>
            <span className="text-[10px] text-zinc-500 font-mono">14ms</span>
          </div>
          <div className="p-4 overflow-x-auto text-xs font-mono leading-relaxed max-h-[300px] custom-scrollbar">
             <Highlight theme={theme} code={response} language="json">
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
  );
}
