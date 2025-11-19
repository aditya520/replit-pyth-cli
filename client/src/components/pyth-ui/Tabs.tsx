import * as React from "react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import { Network, Globe } from "lucide-react"

interface PythTabsProps {
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

export function PythTabs({ value, onValueChange, className }: PythTabsProps) {
  return (
    <Tabs value={value} onValueChange={onValueChange} className={cn("w-full", className)}>
      <TabsList className="w-full grid grid-cols-2 bg-background/50 border border-white/5 h-12 p-1">
        <TabsTrigger 
          value="websocket" 
          className="data-[state=active]:bg-primary data-[state=active]:text-white h-full transition-all duration-300"
        >
          <Network className="w-4 h-4 mr-2" />
          WebSocket Stream
        </TabsTrigger>
        <TabsTrigger 
          value="rest" 
          className="data-[state=active]:bg-primary data-[state=active]:text-white h-full transition-all duration-300"
        >
          <Globe className="w-4 h-4 mr-2" />
          REST API
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
