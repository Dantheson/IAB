import { Lightbulb } from "lucide-react";
import { Card } from "@/components/ui/card";

interface MetaphorBoxProps {
  title?: string;
  children: React.ReactNode;
}

export default function MetaphorBox({ title = "Useful metaphor:", children }: MetaphorBoxProps) {
  return (
    <Card className="my-8 p-6 bg-gradient-to-br from-accent/20 to-accent/10 border-accent/30">
      <div className="flex gap-4">
        <Lightbulb className="w-6 h-6 text-accent-foreground flex-shrink-0 mt-1" />
        <div>
          {title && (
            <h4 className="font-semibold text-accent-foreground mb-3" data-testid="text-metaphor-title">
              {title}
            </h4>
          )}
          <div className="text-foreground leading-relaxed space-y-3" data-testid="text-metaphor-content">
            {children}
          </div>
        </div>
      </div>
    </Card>
  );
}
