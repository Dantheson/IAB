import QuoteBlock from "./QuoteBlock";
import MetaphorBox from "./MetaphorBox";
import { Card } from "@/components/ui/card";

export default function ReceivingSection() {
  return (
    <section id="receiving" className="py-16 px-6 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-center" data-testid="text-receiving-title">
          "Receiving" the Reality you Desire
        </h2>

        <div className="space-y-6 text-lg leading-relaxed">
          <p className="text-foreground">
            A radio does not have to create the program it wishes to hear.
            It merely needs to receive an already-existing program. And it makes
            itself an effective receiver by matching frequencies, synchronizing
            frequencies - creating a similarity of vibrations - with the program it wishes to receive.
          </p>

          <p className="text-foreground">
            Likewise, you don't have to create the reality you desire, because
            it already exists - among the infinite probable realities all simultaneously
            co-existing. All you have to do is make yourself an effective "antenna",
            so that by similarity of vibrations, you can receive that reality.
            And this makes it physiologically "real" for you.
          </p>
        </div>

        <QuoteBlock>
          First, you have to be that vibration. Then, you automatically receive that reality.
        </QuoteBlock>

        <p className="text-lg leading-relaxed text-foreground mb-8">
          You must "see" the reality you prefer as now existing
          in the moment. Then, it will become tangible in your outer reality.
        </p>

        <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5 mb-8">
          <h3 className="font-serif text-2xl font-semibold mb-4 text-center">How do we select which reality to experience?</h3>
          <p className="text-lg text-center text-foreground">
            We select and receive specific "versions" of reality by our <span className="font-semibold text-primary">beliefs</span>.
          </p>
          <p className="text-lg text-center text-foreground mt-2">
            We select and receive by our <span className="font-semibold text-primary">100% trust</span> in "what we know is so".
          </p>
        </Card>

        <MetaphorBox>
          <p>
            Let's say you have many light bulbs - each of a different color. By themselves, each light bulb can not light up - until it is screwed into a socket. The socket provides the <span className="font-semibold">energy</span> to "activate" the colored light bulb.
          </p>
          <p>
            Without the socket, the colored light bulbs can do nothing.
          </p>
          <p>
            Well, each belief is like a light bulb. And YOU are the socket (the energizing source that "activates" any particular belief).
          </p>
          <p>
            So, if you wish to change your belief, imagine unscrewing that belief (disconnecting its energy source) from its socket (YOU and YOUR ENERGY).
          </p>
          <p>
            And then imagine screwing in your <span className="font-semibold italic">preferred</span> belief into that socket (thus activating it with YOUR ENERGY).
          </p>
          <p className="font-semibold">
            It's that easy.
          </p>
        </MetaphorBox>

        <Card className="p-6 bg-muted/30 mt-8">
          <h4 className="font-semibold mb-4">Just remember:</h4>
          <ul className="space-y-2 text-foreground">
            <li className="flex gap-2">
              <span className="text-primary">•</span>
              <span>By itself, each belief has no energy and can do nothing.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary">•</span>
              <span>The belief only "activates" when YOU energize it with YOUR energy.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary">•</span>
              <span>And YOU and ONLY YOU get to select <span className="font-semibold">which</span> belief you wish to energize.</span>
            </li>
          </ul>
        </Card>
      </div>
    </section>
  );
}
