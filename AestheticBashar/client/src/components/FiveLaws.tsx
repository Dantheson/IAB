import { Card } from "@/components/ui/card";
import { Infinity, Clock, Zap, FlipHorizontal2, TrendingUp } from "lucide-react";

const laws = [
  {
    number: 1,
    icon: Infinity,
    title: "You exist. (I AM)",
    description: "If you exist now, your existence is eternal: You have always existed and you always will exist. You may change form, but you are existing always. So.....relax.....you'll be around forever."
  },
  {
    number: 2,
    icon: Clock,
    title: "Everything is Here/Now.",
    description: "Time and Space are illusions. (But your experiences within Time/Space are \"real\".) There is only Here/Now."
  },
  {
    number: 3,
    icon: Zap,
    title: "The All is one, and the One is all.",
    description: "Just as each tiny section of a hologram contains the information for the entire hologram, likewise we are all inter-connected. The part contains the Whole. Everything is truly just one totally-interconnected \"thing\"."
  },
  {
    number: 4,
    icon: FlipHorizontal2,
    title: "What you put out is what you get back.",
    description: "The \"outside\" is a reflection of the \"inside\". Physical reality is actually a 3-dimensional holographic mirror: Your physical reality is just a holographic reflection of what you most strongly believe to be true."
  },
  {
    number: 5,
    icon: TrendingUp,
    title: "The only constant is change",
    description: "The only constant in the universe is change - except for the first 4 postulates, which never change. So.....might as well get used to eternally-changing Creation. Enjoy the ride! Surf the changes!"
  }
];

export default function FiveLaws() {
  return (
    <section id="five-laws" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4" data-testid="text-section-title">
            The 5 Basic Laws of Creation
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            These 5 Basic Laws are true Everywhere/Everywhen in the universe - including ALL dimensions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {laws.map((law) => (
            <Card 
              key={law.number} 
              className="p-8 hover-elevate transition-all duration-300 border-primary/10"
              data-testid={`card-law-${law.number}`}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="flex-shrink-0 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-3xl font-serif font-bold text-primary">{law.number}</span>
                </div>
                <law.icon className="w-8 h-8 text-primary mt-3" />
              </div>
              
              <h3 className="font-serif text-xl font-semibold mb-3" data-testid={`text-law-${law.number}-title`}>
                {law.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed" data-testid={`text-law-${law.number}-description`}>
                {law.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
