import Link from "next/link";
import { Swords, Users, Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const modes = [
  {
    href: "/play/ranked",
    title: "Ranked Battle",
    description: "Compete for ELO. Matched with similar skill players.",
    icon: Swords,
    badge: "ELO",
    color: "text-neon",
    border: "hover:border-neon/40",
  },
  {
    href: "/play/casual",
    title: "Casual Battle",
    description: "Practice and have fun. No ELO changes.",
    icon: Zap,
    badge: "Practice",
    color: "text-gold",
    border: "hover:border-gold/40",
  },
  {
    href: "/play/challenge",
    title: "Challenge Mode",
    description: "Challenge a friend via invite link.",
    icon: Users,
    badge: "Private",
    color: "text-purple",
    border: "hover:border-purple/40",
  },
];

const exercises = [
  { type: "pushup", label: "Pushups", emoji: "💪" },
  { type: "squat", label: "Squats", emoji: "🦵" },
  { type: "pullup", label: "Pullups", emoji: "🏋️" },
];

export const metadata = { title: "Play" };

export default function PlayPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold mb-2">
          Choose Your <span className="text-neon">Battle</span>
        </h1>
        <p className="text-foreground-secondary">Select a game mode to enter the arena</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {modes.map((mode) => {
          const Icon = mode.icon;
          return (
            <Link key={mode.href} href={mode.href}>
              <Card className={`h-full transition-all cursor-pointer ${mode.border} hover:shadow-glow`}>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Icon className={`h-6 w-6 ${mode.color}`} />
                    <Badge variant="secondary">{mode.badge}</Badge>
                  </div>
                  <CardTitle className="text-base">{mode.title}</CardTitle>
                  <CardDescription>{mode.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          );
        })}
      </div>

      <div>
        <h2 className="font-display text-lg font-bold mb-4">Exercise Types</h2>
        <div className="grid grid-cols-3 gap-4">
          {exercises.map((ex) => (
            <Card key={ex.type} className="text-center">
              <CardContent className="pt-6 pb-6">
                <div className="text-3xl mb-2">{ex.emoji}</div>
                <p className="font-display text-sm font-bold">{ex.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
