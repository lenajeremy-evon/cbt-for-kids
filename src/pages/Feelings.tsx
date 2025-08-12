import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import SEO from "@/components/seo/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import FeelingsPicker from "@/components/cbt/FeelingsPicker";
import CopingStrategies from "@/components/cbt/CopingStrategies";
import BackgroundEmojiField from "@/components/BackgroundEmojiField";

export default function Feelings() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const problem = searchParams.get("problem") || "";
  const thought = searchParams.get("thought") || "";
  
  const [feeling, setFeeling] = useState<string | undefined>(undefined);

  const handleNext = () => {
    if (feeling) {
      navigate(`/behaviors?problem=${encodeURIComponent(problem)}&thought=${encodeURIComponent(thought)}&feeling=${encodeURIComponent(feeling)}`);
    }
  };

  return (
    <>
      <SEO
        title="How Are You Feeling? | CBT for Kids"
        description="Explore your feelings and discover calming tools to help you feel better."
        canonicalPath="/feelings"
      />
      <main className="relative min-h-screen bg-background">
        <BackgroundEmojiField />
        <section className="container py-12">
          <div className="max-w-3xl mx-auto">
            <header className="text-center mb-8 animate-fade-in">
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
                😊 How Are You Feeling?
              </h1>
              <p className="text-lg text-muted-foreground">
                Now that we've looked at your thoughts, let's explore how they made you feel.
              </p>
            </header>

            <div className="space-y-6">
              <Card className="animate-bounce-in">
                <CardHeader>
                  <CardTitle className="text-xl">Pick Your Feeling</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <p className="text-sm">
                      <strong>Remember your thought:</strong> "{thought}"
                    </p>
                    <p className="text-sm mt-2 text-muted-foreground">
                      How did this thought make you feel?
                    </p>
                  </div>
                  
                  <FeelingsPicker selected={feeling} onSelect={setFeeling} />
                </CardContent>
              </Card>

              {feeling && (
                <Card className="animate-fade-in">
                  <CardHeader>
                    <CardTitle className="text-xl">Try These Calming Tools</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CopingStrategies feeling={feeling} />
                  </CardContent>
                </Card>
              )}

              <div className="flex justify-between">
                <Button 
                  variant="outline" 
                  onClick={() => navigate(`/game?problem=${encodeURIComponent(problem)}&thought=${encodeURIComponent(thought)}`)}
                  className="hover:animate-wiggle"
                >
                  ← Back to Game
                </Button>
                <Button 
                  variant="hero" 
                  onClick={handleNext}
                  disabled={!feeling}
                  size="lg"
                  className="hover:animate-pulse-soft"
                >
                  Next: What Did You Do? →
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}