import { ArrowRight, BookOpen, Code2, Layers, Terminal, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const CARDS = [
  {
    title: "Getting Started",
    description: "Learn the basics of integrating Pyth data into your application.",
    icon: Zap,
    href: "/docs/intro",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
  },
  {
    title: "API Reference",
    description: "Detailed documentation for WebSocket and REST endpoints.",
    icon: Terminal,
    href: "/docs/api",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    title: "SDK Guides",
    description: "Client libraries for EVM, Solana, Aptos, and more.",
    icon: Code2,
    href: "/docs/sdks",
    color: "text-purple-400",
    bg: "bg-purple-400/10",
  },
  {
    title: "Use Cases",
    description: "Explore example implementations for DeFi, trading, and more.",
    icon: Layers,
    href: "/docs/use-cases",
    color: "text-green-400",
    bg: "bg-green-400/10",
  },
];

export function Features() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to build</h2>
          <p className="text-muted-foreground text-lg">
            Comprehensive documentation, guides, and examples to help you integrate high-fidelity market data.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CARDS.map((card, idx) => (
            <a
              key={idx}
              href={card.href}
              className="group relative p-6 rounded-xl border border-white/5 bg-card/50 hover:bg-card hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-colors", card.bg, card.color)}>
                <card.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                {card.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {card.description}
              </p>
              <div className="flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0">
                Read more <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </a>
          ))}
        </div>

        {/* Secondary Section: Browse by Use Case */}
        <div className="mt-32">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                <div>
                    <h2 className="text-2xl md:text-3xl font-bold mb-2">Browse by Use Case</h2>
                    <p className="text-muted-foreground">Find specific implementation guides for your needs.</p>
                </div>
                <a href="/use-cases" className="text-primary hover:text-primary/80 flex items-center text-sm font-medium">
                    View all use cases <ArrowRight className="w-4 h-4 ml-1" />
                </a>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {["Perpetuals Trading", "Lending & Borrowing", "Stablecoins"].map((useCase, i) => (
                    <div key={i} className="group cursor-pointer">
                        <div className="aspect-video rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 mb-4 overflow-hidden relative">
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                            {/* Placeholder graphic */}
                            <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-50 transition-opacity">
                                <BookOpen className="w-12 h-12 text-white" />
                            </div>
                        </div>
                        <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">{useCase}</h3>
                        <p className="text-sm text-muted-foreground">Learn how to integrate real-time price feeds for {useCase.toLowerCase()}.</p>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
