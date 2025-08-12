import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import SEO from "@/components/seo/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import ThoughtTraps from "@/components/cbt/ThoughtTraps";
import BackgroundEmojiField from "@/components/BackgroundEmojiField";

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
  if (traps.includes("Mind reading")) ideas.push("Maybe they're having a tough day too—there could be other reasons.");
  return ideas.slice(0, 3);
};

export default function Thoughts() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialProblem = searchParams.get("problem") || "";
  
  const [thought, setThought] = useState("");

  useEffect(() => {
    if (initialProblem) setThought(initialProblem);
  }, [initialProblem]);

  const traps = detectTraps(thought);
  const ideas = reframeIdeas(traps);

  const handleNext = () => {
    if (thought.trim()) {
      navigate(`/game?problem=${encodeURIComponent(initialProblem)}&thought=${encodeURIComponent(thought)}`);
    }
  };

  return (
    <>
      <SEO
        title="What Were You Thinking? | CBT for Kids"
        description="Explore your thoughts and learn about thinking patterns in this kid-friendly CBT exercise."
        canonicalPath="/thoughts"
      />
      <main className="relative min-h-screen bg-background">
        <BackgroundEmojiField />
        <section className="container py-12">
          <div className="max-w-2xl mx-auto">
            <header className="text-center mb-8 animate-fade-in">
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
                🧠 What Were You Thinking?
              </h1>
              <p className="text-lg text-muted-foreground">
                Let's explore the thoughts that popped into your head when you experienced: "{initialProblem}"
              </p>
            </header>

            <Card className="animate-bounce-in">
              <CardHeader>
                <CardTitle className="text-xl">Tell us about your thoughts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium" htmlFor="thought">
                    What did you think when that happened?
                  </label>
                  <Input
                    id="thought"
                    placeholder="e.g., I'm scared about school tomorrow"
                    value={thought}
                    onChange={(e) => setThought(e.target.value)}
                    className="text-lg p-4 transition-all duration-200 focus:scale-105"
                    onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                  />
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    💡 <strong>Remember:</strong> Thoughts are the stories our brain tells us — sometimes helpful, sometimes not.
                  </p>
                </div>

                <ThoughtTraps />

                {thought && (
                  <div className="animate-fade-in">
                    <h3 className="font-semibold mb-3">Try thinking about it this way:</h3>
                    <ul className="space-y-2">
                      {ideas.map((idea, i) => (
                        <li 
                          key={i} 
                          className="bg-accent/20 p-3 rounded-lg text-sm animate-fade-in"
                          style={{ animationDelay: `${i * 0.2}s` }}
                        >
                          ✨ {idea}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex justify-between pt-4">
                  <Button 
                    variant="outline" 
                    onClick={() => navigate('/')}
                    className="hover:animate-wiggle"
                  >
                    ← Back Home
                  </Button>
                  <Button 
                    variant="hero" 
                    onClick={handleNext}
                    disabled={!thought.trim()}
                    size="lg"
                    className="hover:animate-pulse-soft"
                  >
                    Next: Sort Thoughts →
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </>
  );
}