import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Loader2, Play } from "lucide-react"

interface PythRunButtonProps {
  isRunning: boolean;
  onClick: () => void;
  className?: string;
}

export function PythRunButton({ isRunning, onClick, className }: PythRunButtonProps) {
  return (
    <Button
      size="sm"
      className={cn(
        "h-7 text-xs font-mono transition-all border", 
        isRunning 
          ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20 hover:bg-yellow-500/20" 
          : "bg-green-500/10 text-green-500 border-green-500/20 hover:bg-green-500/20 hover:border-green-500/40",
        className
      )}
      onClick={onClick}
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
  )
}
