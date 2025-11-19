import { Configurator } from "@/components/sections/configurator";
import heroBg from "@assets/generated_images/Dark_abstract_data_flow_background_cc6b7ca5.png";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col pt-20 pb-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Data Flow Background" 
          className="w-full h-full object-cover opacity-40 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background/50" />
      </div>

      <div className="container mx-auto px-4 relative z-10 flex-1 flex flex-col">
        {/* Hero Text Content */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Pyth Pro Live
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
            High-fidelity data for <br />
            mission-critical apps.
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
            Direct access to first-party market data with sub-millisecond latency. 
            Configure your stream and start building in minutes.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="h-12 px-8 text-base bg-white text-black hover:bg-white/90">
              Start Building <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 text-base border-white/10 hover:bg-white/5">
              Read Documentation
            </Button>
          </div>
        </div>

        {/* Interactive Configurator Section */}
        <div className="mt-auto">
          <Configurator />
        </div>
      </div>
    </section>
  );
}
