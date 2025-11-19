import * as React from "react"
import { cn } from "@/lib/utils"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface PythSelectProps {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  options: { id: string; name: string }[];
  className?: string;
}

export function PythSelect({ label, value, onValueChange, options, className }: PythSelectProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <label className="text-sm font-medium text-foreground/80">{label}</label>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger className="w-full bg-background/50 border-white/10 hover:bg-white/5 hover:text-white hover:border-primary/30 transition-colors h-11">
          <SelectValue placeholder="Select option" />
        </SelectTrigger>
        <SelectContent className="bg-card border-white/10 text-foreground">
          {options.map((option) => (
            <SelectItem
              key={option.id}
              value={option.id}
              className="cursor-pointer focus:bg-primary/20 focus:text-primary py-3"
            >
              {option.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
