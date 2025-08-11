import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ThoughtTraps() {
  const items = [
    {
      name: "Catastrophizing",
      example: "This is going to ruin everything!",
      try: "It might feel big now, but I can handle it.",
    },
    {
      name: "Black-and-white thinking",
      example: "If I’m not perfect, I’m a failure.",
      try: "I can make mistakes and still be awesome.",
    },
    {
      name: "Mind reading",
      example: "They didn’t talk to me, so they must hate me.",
      try: "Maybe they’re just having a hard day too.",
    },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {items.map((t) => (
        <Card key={t.name} className="hover-scale">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{t.name}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm space-y-2">
            <p><span className="font-medium">Example:</span> “{t.example}”</p>
            <p><span className="font-medium">Try:</span> “{t.try}”</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
