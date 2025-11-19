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
      <TabsList className="w-full flex bg-transparent border-b border-border p-0 h-auto rounded-none gap-8">
        <TabsTrigger 
          value="websocket" 
          className="relative rounded-none bg-transparent px-0 pb-3 pt-2 font-medium text-muted-foreground shadow-none transition-none data-[state=active]:text-primary data-[state=active]:shadow-none after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 data-[state=active]:after:scale-x-100 hover:text-foreground"
        >
          <Network className="w-4 h-4 mr-2" />
          WebSocket Stream
        </TabsTrigger>
        <TabsTrigger 
          value="rest" 
          className="relative rounded-none bg-transparent px-0 pb-3 pt-2 font-medium text-muted-foreground shadow-none transition-none data-[state=active]:text-primary data-[state=active]:shadow-none after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 data-[state=active]:after:scale-x-100 hover:text-foreground"
        >
          <Globe className="w-4 h-4 mr-2" />
          REST API
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
