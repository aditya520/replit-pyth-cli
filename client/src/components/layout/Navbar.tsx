import { Link } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Search, Menu, X, Github } from "lucide-react";
import { useState } from "react";
import { ModeToggle } from "./ModeToggle";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md transition-colors duration-300">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold font-mono">
              P
            </div>
            <span className="font-bold text-lg tracking-tight">Pyth Pro</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/docs" className="hover:text-foreground transition-colors">Documentation</Link>
            <Link href="/api" className="hover:text-foreground transition-colors">API Reference</Link>
            <Link href="/guides" className="hover:text-foreground transition-colors">Guides</Link>
            <Link href="/community" className="hover:text-foreground transition-colors">Community</Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
            <input 
              type="text" 
              placeholder="Search documentation..." 
              className="bg-muted/50 border border-input rounded-full py-1.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 w-64 transition-all"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
              <span className="bg-muted rounded px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground">⌘K</span>
            </div>
          </div>
          
          <ModeToggle />
          
          <Button size="sm" variant="ghost" className="hidden md:flex">
            <Github className="w-5 h-5" />
          </Button>
          
          <Button className="hidden md:flex bg-foreground text-background hover:bg-foreground/90">
            Get Access Key
          </Button>

          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-background p-4 space-y-4">
          <Link href="/docs" className="block py-2 text-muted-foreground hover:text-foreground">Documentation</Link>
          <Link href="/api" className="block py-2 text-muted-foreground hover:text-foreground">API Reference</Link>
          <Link href="/guides" className="block py-2 text-muted-foreground hover:text-foreground">Guides</Link>
          <Button className="w-full bg-foreground text-background mt-4">Get Access Key</Button>
        </div>
      )}
    </nav>
  );
}
