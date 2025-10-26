import { Card } from "@/components/ui/card";

const topics = [
  { id: "five-laws", label: "The basic Blueprint of the Structure of Existence" },
  { id: "formula", label: "The Formula - The Essassani \"Instruction Manual\"" },
  { id: "free-will", label: "Self-aware, self-reflective, free-will entity" },
  { id: "vibrations", label: "All \"things\" are the same one thing vibrating at different rates" },
  { id: "receiving", label: "\"Receiving\" the Reality you Desire" },
  { id: "three-phases", label: "3 Phases for receiving the \"version\" of reality you prefer" },
  { id: "already-have", label: "You ALREADY have everything you desire" },
  { id: "manifesting", label: "2 quick Techniques for Manifesting your preferred Reality" },
  { id: "visualization-effective", label: "Visualization - how to do it effectively" },
  { id: "parallel-realities", label: "Shifting between Parallel Realities" },
  { id: "challenging", label: "Handling challenging situations" },
  { id: "beliefs", label: "Feelings & Beliefs" },
  { id: "changing-feelings", label: "Changing your Feelings" },
  { id: "changing-beliefs", label: "Changing your Beliefs" },
  { id: "neutral-props", label: "Neutral Props" },
  { id: "excitement", label: "Follow your excitement! Finding your \"Purpose\" in Life" },
  { id: "timing", label: "Trusting your Timing" },
  { id: "synchronicity", label: "Positive Synchronicity" },
  { id: "beliefs-valid", label: "All beliefs are equally valid" },
  { id: "easy-change", label: "Making it Easy to Change your Beliefs" },
  { id: "present-past", label: "The PRESENT is not the result of the PAST" },
  { id: "fear", label: "How FEAR can serve you" },
  { id: "uniqueness", label: "The Uniqueness of Each Incarnation" },
  { id: "abundance", label: "Abundance" },
  { id: "unified-society", label: "Unified Society" },
  { id: "meaning-purpose", label: "The Meaning of Life, and The Purpose of Existence" },
  { id: "judgment", label: "Judgment and Preference" },
  { id: "love-guilt", label: "Love, Guilt, and Hate" },
  { id: "co-creating", label: "Co-Creating an Experience" },
  { id: "death", label: "The \"Death\" Transition" },
  { id: "personality", label: "Personality" },
  { id: "time", label: "Time" },
  { id: "actual-belief", label: "Actual Belief? or what you think you Believe?" },
  { id: "holographic", label: "External Reality = Holographic Illusion" },
  { id: "visualization", label: "Visualization" },
  { id: "spirit", label: "We never left Spirit" },
];

export default function TopicsIndex() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-16 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-center" data-testid="text-topics-title">
          The Topics
        </h2>
        
        <Card className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {topics.map((topic) => (
              <button
                key={topic.id}
                onClick={() => scrollToSection(topic.id)}
                className="text-left px-4 py-2 rounded-md hover-elevate text-foreground hover:text-primary transition-colors"
                data-testid={`link-topic-${topic.id}`}
              >
                {topic.label}
              </button>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}
