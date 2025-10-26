import { Card } from "@/components/ui/card";
import QuoteBlock from "./QuoteBlock";

export default function BeliefsSection() {
  return (
    <section id="beliefs" className="py-16 px-6 bg-muted/20 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-center" data-testid="text-beliefs-title">
          Feelings & Beliefs
        </h2>

        <div className="space-y-6 text-lg leading-relaxed mb-8">
          <p className="text-foreground">
            What we <span className="font-semibold">believe</span> and totally "trust to be so", 
            sets up the alignment from which we receive that particular "version" of reality. 
            This trust or "knowing" is the mechanism by which creation takes place.
          </p>

          <p className="text-foreground">
            Without believing, we would create no reality and be non-existent. 
            At every given moment, we are always totally believing <span className="font-semibold">something</span>.
          </p>
        </div>

        <Card className="p-8 mb-8 bg-gradient-to-br from-primary/5 to-accent/5">
          <h3 className="font-serif text-2xl font-semibold mb-4">Here's the "physics" of how this works:</h3>
          <div className="space-y-4 text-foreground">
            <p>
              Just as a radio must first vibrate at a particular frequency
              in order to "receive" the one particular broadcast (from all
              of the possible simultaneous broadcasts) that happens to be vibrating at
              that same frequency, likewise...
            </p>
            
            <p className="font-semibold text-primary text-xl">
              Each belief gets you vibrating at a unique set of frequencies.
            </p>
            
            <p>
              These frequencies then attract, by sympathetic resonance, those holograms
              vibrating on the same frequencies.
            </p>
            
            <p>
              That is, out of the "background" universal
              matrix of infinite possible holograms (all of the infinite possible "versions"
              of reality that are simultaneously existing), those holograms and
              symbols that synchronistically vibrate at the same frequencies as
              the frequencies of your belief, get "pulled out" from this matrix
              and "received" by you as the actual "external physical experiences"
              that you then sense as "real" - that you sense as "objective reality".
            </p>
            
            <p className="font-semibold">
              So each belief is a unique set of frequencies
              which is a <span className="text-primary">template</span> that determines which holograms you attract
              into your experience.
            </p>
          </div>
        </Card>

        <QuoteBlock>
          All possible "versions" of your reality already exist. In fact, they are all here - right under your nose - right now!
        </QuoteBlock>

        <Card className="mt-8 p-6 bg-muted/30">
          <h4 className="font-semibold mb-4 text-lg">Key Understanding:</h4>
          <p className="text-foreground leading-relaxed">
            You don't create your reality from scratch. You <span className="font-semibold">select</span> which 
            version of reality (from infinite possibilities) you experience, based on the vibrational 
            frequency of your beliefs. Change your beliefs, change your frequency, change your reality.
          </p>
        </Card>
      </div>
    </section>
  );
}
