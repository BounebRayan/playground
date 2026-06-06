import Link from "next/link";
import { Swords, Trophy, Zap, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const exercises = [
  { name: "Pushups", emoji: "💪", color: "#00FF88" },
  { name: "Squats", emoji: "🦵", color: "#00BFFF" },
  { name: "Pullups", emoji: "🏋️", color: "#FF0040" },
];

const features = [
  {
    icon: Swords,
    title: "Real-Time Battles",
    description: "60-second duels against players worldwide. Most reps wins.",
  },
  {
    icon: Zap,
    title: "AI Rep Detection",
    description: "MediaPipe Pose validates every rep. No cheating, pure competition.",
  },
  {
    icon: Trophy,
    title: "ELO Rankings",
    description: "Climb from Bronze to Grandmaster. Seasonal resets keep it fresh.",
  },
  {
    icon: Users,
    title: "Clans & Challenges",
    description: "Team up, compete weekly, and challenge friends directly.",
  },
];

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero */}
      <section className="relative px-4 py-24 sm:py-32 lg:py-40">
        <div className="absolute inset-0 bg-gradient-to-b from-neon/5 via-transparent to-transparent pointer-events-none" />
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neon/20 bg-neon/5 px-4 py-1.5 text-sm text-neon">
            <span className="h-2 w-2 rounded-full bg-neon animate-pulse" />
            Season 1 Now Live
          </div>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight mb-6">
            <span className="text-foreground">COMPETE.</span>
            <br />
            <span className="text-neon glow-text">SWEAT.</span>
            <br />
            <span className="text-foreground">DOMINATE.</span>
          </h1>
          <p className="text-lg sm:text-xl text-foreground-secondary max-w-2xl mx-auto mb-10">
            Real-time fitness battles with AI-powered exercise detection.
            Climb the ranks. Earn achievements. Become a legend.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild className="animate-pulse-glow">
              <Link href="/register">
                <Swords className="h-5 w-5" />
                Play Now — Free
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/leaderboard">View Leaderboard</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Exercises */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="grid grid-cols-3 gap-4 sm:gap-6">
            {exercises.map((ex) => (
              <Card
                key={ex.name}
                className="text-center hover:border-neon/30 transition-all hover:shadow-glow group cursor-default"
              >
                <CardContent className="pt-6 pb-6">
                  <div className="text-4xl mb-3 group-hover:animate-float">{ex.emoji}</div>
                  <p className="font-display font-bold text-sm sm:text-base" style={{ color: ex.color }}>
                    {ex.name}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-3xl font-bold text-center mb-12">
            How It <span className="text-neon">Works</span>
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="hover:border-neon/20 transition-colors">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neon/10 border border-neon/20">
                        <Icon className="h-5 w-5 text-neon" />
                      </div>
                      <div>
                        <p className="text-xs text-muted mb-1">Step {i + 1}</p>
                        <h3 className="font-display font-bold mb-2">{feature.title}</h3>
                        <p className="text-sm text-foreground-secondary">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <Card className="border-neon/20 bg-gradient-to-br from-bg-card to-bg-elevated p-8 sm:p-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-4">
              Ready to Enter the <span className="text-neon">Arena</span>?
            </h2>
            <p className="text-foreground-secondary mb-8">
              Join thousands of athletes competing for glory. Your rank awaits.
            </p>
            <Button size="lg" asChild>
              <Link href="/register">Create Free Account</Link>
            </Button>
          </Card>
        </div>
      </section>
    </div>
  );
}
