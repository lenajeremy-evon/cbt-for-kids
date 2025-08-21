import heroIllustration from "@/assets/hero-illustration.png";
import brainCharacter from "@/assets/brain-character.png";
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
          <div className="rounded-lg bg-gradient-to-r from-secondary to-purple-500 text-secondary-foreground px-6 py-10 shadow-2xl relative overflow-hidden">
            {/* Hero illustration */}
            <div className="absolute top-0 right-0 w-64 h-32 opacity-20">
              <img 
                src={heroIllustration} 
                alt="Fun colorful characters" 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="relative z-10 flex items-center gap-6">
              <img 
                src={brainCharacter} 
                alt="Happy brain character" 
                className="w-20 h-20 animate-bounce"
              />
              <div className="flex-1">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-center font-fredoka">
                  CBT Tools for Kids! 🌈
                </h1>
                <p className="mt-3 text-lg text-secondary-foreground/90 max-w-2xl mx-auto text-center font-nunito font-medium">
                  Explore your thoughts, feelings, and behaviors. Learn helpful skills to feel calmer and more confident! ✨
                </p>
              </div>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2">
              <div className="w-full sm:w-[460px]">
                <Input
                  placeholder="Type a problem... e.g., I’m scared about school"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onKeyUp={(e) => e.key === 'Enter' && onGo()}
                  aria-label="Describe your problem"
                />
              </div>
              <Button variant="hero" size="xl" onClick={onGo} aria-label="Start tool" className="bg-gradient-to-r from-primary to-pink-500 hover:from-pink-500 hover:to-primary transform hover:scale-110 transition-all duration-300 font-fredoka font-bold text-lg shadow-lg hover:shadow-xl animate-pulse">
                🚀 Start Adventure ➜
              </Button>
            </div>
          </div>
        </header>

        <section className="container pb-12">
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {CATEGORIES.map((c, index) => (
              <Card 
                key={c.value} 
                className="transition-all duration-300 hover:scale-105 hover:shadow-lg hover:-translate-y-1 animate-bounce-in cursor-pointer bg-gradient-to-br from-white to-blue-50 border-2 border-primary/20 hover:border-primary/50"
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  animationFillMode: 'both'
                }}
              >
                <CardContent className="p-4 flex items-center justify-between">
                  <div>
                    <h2 className="font-semibold font-fredoka text-lg">{c.label}</h2>
                    <p className="text-sm text-muted-foreground font-nunito">Tap to explore! 🎯</p>
                  </div>
                  <Button
                    variant="playful"
                    size="pill"
                    onClick={() => navigate(`/thoughts?problem=${encodeURIComponent(c.label)}`)}
                    aria-label={`Explore ${c.label}`}
                    className="hover:animate-wiggle bg-gradient-to-r from-accent to-green-400 hover:from-green-400 hover:to-accent font-fredoka font-bold"
                  >
                    Try! 🎈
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
