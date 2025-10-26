import { ChevronDown } from "lucide-react";
import cosmicBg from "@assets/generated_images/Cosmic_nebula_hero_background_c341dd71.png";

export default function HeroSection() {
  const scrollToContent = () => {
    const contentSection = document.getElementById("introduction");
    contentSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${cosmicBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/70 to-background"></div>
      </div>
      
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div className="backdrop-blur-sm bg-background/30 rounded-xl p-12 border border-primary/20">
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent" data-testid="text-hero-title">
            Core Concepts of Bashar
          </h1>
          <p className="font-serif text-2xl md:text-3xl text-muted-foreground mb-4 italic" data-testid="text-hero-subtitle">
            Wisdom from the Essassani Civilization
          </p>
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto" data-testid="text-hero-description">
            An exploration of unconditional love, following your excitement, 
            and understanding the profound nature of reality
          </p>
        </div>
      </div>

      <button 
        onClick={scrollToContent}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer hover-elevate rounded-full p-3"
        aria-label="Scroll to content"
        data-testid="button-scroll-down"
      >
        <ChevronDown className="w-8 h-8 text-primary" />
      </button>
    </section>
  );
}
