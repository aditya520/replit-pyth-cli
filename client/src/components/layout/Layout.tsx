import { Navbar } from "./Navbar";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
}

export function Layout({ children, className }: LayoutProps) {
  return (
    <div className={cn("min-h-screen bg-background text-foreground flex flex-col font-sans transition-colors duration-300", className)}>
      <Navbar />
      <main className="flex-1 relative">
        {children}
      </main>
      <footer className="border-t border-border py-12 bg-background/50">
        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8 text-sm text-muted-foreground">
          <div className="space-y-4">
            <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center text-primary font-bold font-mono">
              P
            </div>
            <p>Real-time market data for the future of finance.</p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Product</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-primary transition-colors">Price Feeds</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Benchmarks</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Entropy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Developers</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-primary transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">GitHub</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
