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
          <div className="rounded-3xl bg-gradient-to-r from-primary via-accent to-secondary text-white px-8 py-12 shadow-2xl relative overflow-hidden border-4 border-white/20">
            {/* Hero illustration */}
            <div className="absolute top-0 right-0 w-64 h-32 opacity-30">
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
                className="w-24 h-24 animate-bounce drop-shadow-lg"
              />
              <div className="flex-1">
                <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-center font-fredoka drop-shadow-lg">
                  CBT Tools for Kids! 🌈✨
                </h1>
                <p className="mt-4 text-xl text-white/95 max-w-2xl mx-auto text-center font-nunito font-bold drop-shadow-sm">
                  Explore your thoughts, feelings, and behaviors! Learn super helpful skills to feel calmer and more confident! 🚀💪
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
                  className="text-black"
                />
              </div>
              <Button variant="hero" size="xl" onClick={onGo} aria-label="Start tool" className="bg-white text-primary hover:bg-accent hover:text-white transform hover:scale-110 transition-all duration-300 font-fredoka font-black text-xl shadow-2xl hover:shadow-3xl animate-pulse border-4 border-primary/30 hover:border-white">
                🚀 START ADVENTURE! ➜
              </Button>
            </div>
          </div>
        </header>

        <section className="container pb-12">
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {CATEGORIES.map((c, index) => (
              <Card 
                key={c.value} 
                className="transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:-translate-y-2 animate-bounce-in cursor-pointer bg-gradient-to-br from-white via-accent/10 to-primary/10 border-4 border-primary/30 hover:border-accent shadow-xl"
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  animationFillMode: 'both'
                }}
              >
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <h2 className="font-black font-fredoka text-xl text-primary">{c.label}</h2>
                    <p className="text-lg text-secondary font-nunito font-bold">Tap to explore! 🎯✨</p>
                  </div>
                  <Button
                    variant="playful"
                    size="pill"
                    onClick={() => navigate(`/thoughts?problem=${encodeURIComponent(c.label)}`)}
                    aria-label={`Explore ${c.label}`}
                    className="hover:animate-wiggle bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary font-fredoka font-black text-lg shadow-lg hover:shadow-xl border-2 border-white"
                  >
                    TRY IT! 🎈
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="container pb-12">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-fredoka font-black text-primary mb-2">
              🎮 Fun Games Zone! 🎯
            </h2>
            <p className="text-lg text-secondary font-nunito font-bold">
              Play games and learn helpful thinking skills! 🧠✨
            </p>
          </div>
          <div className="flex justify-center">
            <Card className="transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:-translate-y-2 cursor-pointer bg-gradient-to-br from-white via-secondary/10 to-accent/10 border-4 border-secondary/30 hover:border-accent shadow-xl max-w-md">
              <CardContent className="p-6 text-center">
                <div className="text-6xl mb-4 animate-bounce">🎮</div>
                <h3 className="font-black font-fredoka text-2xl text-primary mb-2">
                  Thought Sorter Game
                </h3>
                <p className="text-lg text-secondary font-nunito font-bold mb-4">
                  Sort helpful vs unhelpful thoughts! 🌟
                </p>
                <Button
                  variant="playful"
                  size="lg"
                  onClick={() => navigate("/games")}
                  aria-label="Play thought sorting game"
                  className="hover:animate-wiggle bg-gradient-to-r from-secondary to-accent hover:from-accent hover:to-primary font-fredoka font-black text-lg shadow-lg hover:shadow-xl border-2 border-white w-full"
                >
                  🎯 PLAY NOW! 🎈
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </>
  );
};

export default Index;
