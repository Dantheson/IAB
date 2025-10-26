import { Card } from "@/components/ui/card";

export default function VibrationSection() {
  return (
    <section id="vibrations" className="py-16 px-6 bg-muted/20 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-center" data-testid="text-vibration-title">
          All "things" are the same one thing vibrating at different rates
        </h2>

        <p className="text-lg leading-relaxed mb-8 text-foreground">
          Just as water and steam and ice are all the same thing vibrating at
          different frequencies, likewise, matter and energy are the same substance
          vibrating at different frequencies.
        </p>

        <Card className="p-8 mb-8">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold">Frequency</th>
                  <th className="text-left py-3 px-4 font-semibold">Water Analogy</th>
                  <th className="text-left py-3 px-4 font-semibold">Spirit Form</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-primary font-semibold">Highest frequencies</td>
                  <td className="py-3 px-4 text-muted-foreground">Steam</td>
                  <td className="py-3 px-4">Consciousness</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-3 px-4 text-primary font-semibold">Medium frequencies</td>
                  <td className="py-3 px-4 text-muted-foreground">Water (liquid)</td>
                  <td className="py-3 px-4">Spirit (electromagnetic energy)</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-primary font-semibold">Lower frequencies</td>
                  <td className="py-3 px-4 text-muted-foreground">Ice</td>
                  <td className="py-3 px-4">Matter</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>

        <div className="space-y-4 text-lg leading-relaxed">
          <p className="text-foreground">
            All things are Spirit vibrating at different frequencies. Matter is
            solidified energy. Matter is Spirit energy vibrating at a slower frequency.
            <span className="font-semibold"> Your body is solidified Spirit</span>, crystallized Spirit.
          </p>
          
          <p className="text-foreground">
            Your Spirit is not in your body. <span className="font-semibold">Your body is in your Spirit.</span>
          </p>
          
          <p className="text-foreground">
            As you raise your vibrations, you become more Spirit-like, moving closer towards fluid-like
            Spirit, thereby making your reality creation more malleable and easily changeable.
          </p>
        </div>
      </div>
    </section>
  );
}
