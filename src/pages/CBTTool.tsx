import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import SEO from "@/components/seo/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import ThoughtTraps from "@/components/cbt/ThoughtTraps";
import DragDropGame from "@/components/cbt/DragDropGame";
import FeelingsPicker from "@/components/cbt/FeelingsPicker";
import CopingStrategies from "@/components/cbt/CopingStrategies";
import ReflectionCard from "@/components/cbt/ReflectionCard";

const detectTraps = (text: string) => {
  const lowers = text.toLowerCase();
  const traps: string[] = [];
  if (/always|never|everyone|no one/.test(lowers)) traps.push("Black-and-white thinking");
  if (/what if|i can't|ruin|worst|scared/.test(lowers)) traps.push("Catastrophizing");
  if (/they|she|he|must|hate/.test(lowers)) traps.push("Mind reading");
  return traps.length ? traps : ["Catastrophizing", "Black-and-white thinking", "Mind reading"];
};

const reframeIdeas = (traps: string[]) => {
  const ideas: string[] = [];
  if (traps.includes("Catastrophizing")) ideas.push("It feels big now, and I can handle it step by step.");
  if (traps.includes("Black-and-white thinking")) ideas.push("I can make mistakes and still be awesome.");
  if (traps.includes("Mind reading")) ideas.push("Maybe they’re having a tough day too—there could be other reasons.");
  return ideas.slice(0, 3);
};

export default function CBTTool() {
  const [params] = useSearchParams();
  const initialQ = params.get("q") || params.get("category") || "";

  const [step, setStep] = useState(1);
  const [thought, setThought] = useState("");
  const [feeling, setFeeling] = useState<string | undefined>(undefined);
  const [behavior, setBehavior] = useState("");
  const [plan, setPlan] = useState("");

  useEffect(() => {
    if (initialQ) setThought(initialQ);
  }, [initialQ]);

  const traps = useMemo(() => detectTraps(thought), [thought]);
  const ideas = useMemo(() => reframeIdeas(traps), [traps]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'CBT Triangle for Kids',
    description: 'Interactive steps to explore thoughts, feelings, and behaviors.',
    author: { '@type': 'Organization', name: 'CBT Kids' },
  };

  return (
    <>
      <SEO
        title="CBT Tool for Kids | Thoughts • Feelings • Behaviors"
        description="A kid-friendly, step-by-step CBT tool to explore thoughts, feelings, and behaviors with playful activities."
        canonicalPath="/tool"
        jsonLd={jsonLd}
      />
      <main className="min-h-screen bg-background">
        <section className="container py-8 md:py-12">
          <header className="mb-6">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">CBT Tool for Kids</h1>
            <p className="text-muted-foreground mt-2">Thoughts → Feelings → Behaviors</p>
          </header>

          <div className="grid gap-6 md:grid-cols-2 stagger-fade-in">
            <Card className="animate-bounce-in transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <CardHeader>
                <CardTitle className="text-lg">🧠 1. Thoughts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <label className="text-sm font-medium" htmlFor="thought">What did you think when that happened?</label>
                <Input
                  id="thought"
                  placeholder="e.g., I'm scared about school tomorrow"
                  value={thought}
                  onChange={(e) => setThought(e.target.value)}
                  className="transition-all duration-200 focus:scale-105"
                />
                <p className="text-sm text-muted-foreground">
                  Thoughts are the stories our brain tells us — sometimes helpful, sometimes not.
                </p>
                <ThoughtTraps />
                <div className="pt-2">
                  <h3 className="font-semibold mb-2">Mini-game: Sort thoughts</h3>
                  <DragDropGame />
                </div>
                <div className="pt-2">
                  <h3 className="font-semibold mb-2">Try a reframe:</h3>
                  <ul className="list-disc pl-6 space-y-1">
                    {ideas.map((idea, i) => (
                      <li key={i} className="text-sm animate-fade-in" style={{ animationDelay: `${i * 0.2}s` }}>{idea}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="secondary" onClick={() => setStep(1)} aria-label="Go to Thoughts" className="hover:animate-wiggle">Thoughts</Button>
                  <Button variant="hero" onClick={() => setStep(2)} aria-label="Go to Feelings">Next: Feelings</Button>
                </div>
              </CardContent>
            </Card>

            <Card className={`animate-bounce-in transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${step >= 2 ? '' : 'opacity-60'}`}>
              <CardHeader>
                <CardTitle className="text-lg">😊 2. Feelings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm">How did that thought make you feel?</p>
                <FeelingsPicker selected={feeling} onSelect={setFeeling} />
                <div>
                  <h3 className="font-semibold mb-2">Try these calming tools:</h3>
                  <CopingStrategies feeling={feeling} />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="secondary" onClick={() => setStep(1)} aria-label="Back to Thoughts" className="hover:animate-wiggle">Back</Button>
                  <Button variant="hero" onClick={() => setStep(3)} aria-label="Go to Behaviors">Next: Behaviors</Button>
                </div>
              </CardContent>
            </Card>

            <Card className={`md:col-span-2 animate-bounce-in transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${step >= 3 ? '' : 'opacity-60'}`}>
              <CardHeader>
                <CardTitle className="text-lg">🏃 3. Behaviors</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="behavior">What did you do (or want to do)?</label>
                    <Textarea id="behavior" placeholder="e.g., I yelled at my brother" value={behavior} onChange={(e) => setBehavior(e.target.value)} className="transition-all duration-200 focus:scale-105" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="plan">New plan for next time</label>
                    <Textarea id="plan" placeholder="e.g., I’ll take 3 belly breaths or ask for space" value={plan} onChange={(e) => setPlan(e.target.value)} />
                  </div>
                </div>
                <ReflectionCard question="How do you think your new plan might change how you feel?" />
                <div className="flex justify-end gap-2">
                  <Button variant="secondary" onClick={() => setStep(2)} aria-label="Back to Feelings" className="hover:animate-wiggle">Back</Button>
                  <Button variant="hero" onClick={() => setStep(3)} aria-label="Finish" className="hover:animate-tada">Finish</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </>
  );
}
