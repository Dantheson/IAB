import { Card } from "@/components/ui/card";
import { Rocket } from "lucide-react";

export default function ExcitementSection() {
  return (
    <section id="excitement" className="py-16 px-6 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-4 mb-8">
          <Rocket className="w-10 h-10 text-primary" />
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center" data-testid="text-excitement-title">
            Follow your Excitement!
          </h2>
          <Rocket className="w-10 h-10 text-primary" />
        </div>

        <h3 className="font-serif text-2xl font-semibold text-center mb-8 text-primary">
          Finding your "Purpose" in Life
        </h3>

        <Card className="p-8 mb-8 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
          <p className="text-lg leading-relaxed text-foreground text-center">
            <span className="font-semibold text-primary text-xl">Excitement</span> is your Higher Self's way of communicating to you. 
            It's the energy signature that tells you: <span className="font-semibold">"This path aligns with your highest purpose."</span>
          </p>
        </Card>

        <div className="space-y-6 text-lg leading-relaxed">
          <p className="text-foreground">
            When you follow your excitement - your passion - in every moment that you can, 
            you are following the path of least resistance toward your highest joy and purpose.
          </p>

          <p className="text-foreground">
            Your excitement is not random. It's a precise navigational tool, 
            a compass that your Higher Self uses to guide you toward the experiences, 
            people, and opportunities that serve your highest good.
          </p>

          <p className="text-foreground">
            The key is to act on your excitement <span className="font-semibold">without attachment to the outcome</span>. 
            Trust that by following what excites you most in the present moment, 
            you are always on the right path - even if you can't see where it leads.
          </p>
        </div>

        <Card className="mt-8 p-6 bg-muted/30">
          <h4 className="font-semibold mb-4 text-center">Remember:</h4>
          <ul className="space-y-3 text-foreground">
            <li className="flex gap-3">
              <span className="text-primary flex-shrink-0">→</span>
              <span>Your excitement is unique to you. What excites you won't necessarily excite others.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary flex-shrink-0">→</span>
              <span>Following your excitement doesn't mean avoiding challenges - it means facing them with joy.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary flex-shrink-0">→</span>
              <span>The universe supports you when you follow your passion with integrity and authenticity.</span>
            </li>
          </ul>
        </Card>
      </div>
    </section>
  );
}
