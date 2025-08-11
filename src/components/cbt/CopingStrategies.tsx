import { Card, CardContent } from "@/components/ui/card";

const LIB: Record<string, string[]> = {
  angry: [
    "Count backwards from 20",
    "Squeeze and release (muscle relax)",
    "Ask for space and take belly breaths",
  ],
  nervous: [
    "5-4-3-2-1 Grounding",
    "Butterfly hugs (cross your arms and tap)",
    "Name 3 things you can control today",
  ],
  sad: [
    "Talk to a trusted person",
    "Write 3 kind things about yourself",
    "Listen to a favorite song",
  ],
  happy: [
    "Celebrate! Share a high-five",
    "Write down what went well",
    "Do a kind action for someone",
  ],
  tired: [
    "Stretch and sip water",
    "Close eyes for 60 seconds",
    "Plan a mini break",
  ],
  frustrated: [
    "Box breathing: 4 in, 4 hold, 4 out, 4 hold",
    "Break the problem into tiny steps",
    "Positive self-talk: I can try again",
  ],
};

export default function CopingStrategies({ feeling }: { feeling?: string }) {
  const items = (feeling && LIB[feeling]) || [
    "5-4-3-2-1 Grounding",
    "Butterfly hugs",
    "Take 3 belly breaths",
  ];

  return (
    <div className="grid sm:grid-cols-3 gap-3">
      {items.map((t, idx) => (
        <Card key={idx} className="hover-scale">
          <CardContent className="p-4 text-sm">{t}</CardContent>
        </Card>
      ))}
    </div>
  );
}
