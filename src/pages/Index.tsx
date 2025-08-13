import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SEO from "@/components/seo/SEO";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import BackgroundEmojiField from "@/components/BackgroundEmojiField";

const CATEGORIES = [
  { label: "I feel anxious", value: "nervous" },
  { label: "I made a mistake", value: "mistake" },
  { label: "I had a fight", value: "fight" },
  { label: "I’m scared about school", value: "school" },
  { label: "I feel overwhelmed", value: "overwhelmed" },
];

const Index = () => {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const onGo = () => {
    const query = q.trim();
    if (query) navigate(`/thoughts?problem=${encodeURIComponent(query)}`);
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      { '@type': 'Question', name: 'What is CBT?', acceptedAnswer: { '@type': 'Answer', text: 'CBT helps us notice how thoughts, feelings, and behaviors connect.' } },
      { '@type': 'Question', name: 'Is this for kids?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! This site is made for ages 8–12 with friendly language and activities.' } },
    ],
  };

  return (
    <>
      <SEO
        title="CBT Tools for Kids | Feelings Explorer"
        description="A bright, kid-friendly CBT space to explore thoughts, feelings, and behaviors with games and coping tools."
        canonicalPath="/"
        jsonLd={faqJsonLd}
      />
      <main className="relative min-h-screen overflow-hidden bg-background">
        <BackgroundEmojiField />
        <header className="container pt-10 pb-8 animate-fade-in">
          <div className="rounded-lg bg-secondary text-secondary-foreground px-6 py-10 shadow">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-center">
              CBT Tools for Kids
            </h1>
            <p className="mt-3 text-lg text-secondary-foreground/90 max-w-2xl mx-auto text-center">
              Explore your thoughts, feelings, and behaviors. Learn helpful skills to feel calmer and more confident.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2">
              <div className="w-full sm:w-[460px]">
                <Input
                  placeholder="Type a problem... e.g., I’m scared about school"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onKeyUp={(e) => e.key === 'Enter' && onGo()}
                  aria-label="Describe your problem"
                  className="text-black"
                />
              </div>
              <Button variant="hero" size="xl" onClick={onGo} aria-label="Start tool">
                Start ➜
              </Button>
            </div>
          </div>
        </header>

        <section className="container pb-12">
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {CATEGORIES.map((c, index) => (
              <Card 
                key={c.value} 
                className="transition-all duration-300 hover:scale-105 hover:shadow-lg hover:-translate-y-1 animate-bounce-in cursor-pointer"
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  animationFillMode: 'both'
                }}
              >
                <CardContent className="p-4 flex items-center justify-between">
                  <div>
                    <h2 className="font-semibold">{c.label}</h2>
                    <p className="text-sm text-muted-foreground">Tap to explore</p>
                  </div>
                  <Button
                    variant="playful"
                    size="pill"
                    onClick={() => navigate(`/thoughts?problem=${encodeURIComponent(c.label)}`)}
                    aria-label={`Explore ${c.label}`}
                    className="hover:animate-wiggle"
                  >
                    Try
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default Index;
