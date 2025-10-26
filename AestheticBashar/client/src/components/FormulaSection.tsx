import { Card } from "@/components/ui/card";
import { Sparkles, Target, Heart, Smile, Brain } from "lucide-react";

const steps = [
  {
    number: 1,
    icon: Sparkles,
    title: "Act on your Excitement",
    description: "Act on your Excitement, your Passion - whatever is most exciting to you - in the moment. Do this every moment that you can.",
    note: "(Excitement is your Higher Self, pointing you in a particular direction, hoping you move in that direction.)"
  },
  {
    number: 2,
    icon: Target,
    title: "Do this to the best of your ability",
    description: "Take it as far as you can go - until you can not take it any further.",
    note: "(Make sure your beliefs are not causing you to dampen your excitement ahead of time.)"
  },
  {
    number: 3,
    icon: Heart,
    title: "Act with no expectations",
    description: "Act on your Excitement/Passion with absolutely no insistence or assumption or expectation of what the outcome should be.",
    note: "Very often the ideal outcome will not be what you expect or intend. Your Higher Self knows the ideal outcome, but your physical mind can not really know that in advance."
  },
  {
    number: 4,
    icon: Smile,
    title: "Choose to remain positive",
    description: "Choose to remain in a positive state - regardless of what happens.",
    note: "If something undesireable happens, by remaining in a positive state even then, you are able to gain some positive benefit from that situation. Any circumstance is actually neutral, with no built-in meaning. You determine whether it has a positive or negative effect."
  },
  {
    number: 5,
    icon: Brain,
    title: "Investigate your beliefs",
    description: "Constantly investigate your belief systems, and release & replace the unpreferred beliefs:",
    note: "The fear-based beliefs you might have, and the beliefs that are not in alignment with who you prefer to be."
  }
];

export default function FormulaSection() {
  return (
    <section id="formula" className="py-24 px-6 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4" data-testid="text-formula-title">
            The Formula
          </h2>
          <p className="font-serif text-2xl text-primary mb-4 italic">
            The Essassani "Instruction Manual"
          </p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            This formula is the concentrated distillation of all the Essassani wisdom of "how life works" into one simple formula. This is not philosophy or religion. This is based on the physics of how reality actually works.
          </p>
        </div>

        <div className="relative">
          {steps.map((step, index) => (
            <div key={step.number} className="relative mb-8 last:mb-0">
              {index < steps.length - 1 && (
                <div className="absolute left-8 top-24 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 to-primary/20 hidden md:block" />
              )}
              
              <Card className="p-8 hover-elevate transition-all duration-300 relative" data-testid={`card-step-${step.number}`}>
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold font-serif">
                      {step.number}
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <step.icon className="w-6 h-6 text-primary" />
                      <h3 className="font-serif text-2xl font-semibold" data-testid={`text-step-${step.number}-title`}>
                        {step.title}
                      </h3>
                    </div>
                    
                    <p className="text-foreground leading-relaxed mb-3" data-testid={`text-step-${step.number}-description`}>
                      {step.description}
                    </p>
                    
                    <p className="text-sm text-muted-foreground italic border-l-2 border-accent pl-4">
                      {step.note}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>

        <Card className="mt-12 p-8 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
          <p className="text-lg leading-relaxed">
            <span className="font-semibold">FOLLOWING THIS FORMULA</span> - as precisely as you can - activates <span className="font-semibold text-primary">synchronicity</span> which is the organizing principle of the entire universe. By activating this synchronicity, automatically, things in your life flow more naturally, pleasantly, and desirably for you - and in perfect timing.
          </p>
        </Card>
      </div>
    </section>
  );
}
