import { auth } from "@/lib/auth/auth";
import { prisma } from "@/lib/db/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Swords, TrendingUp, Flame, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RankBadge } from "@/components/ranks/RankBadge";
import { formatWinRate } from "@/lib/utils";
import { getEloToNextRank } from "@/lib/elo/ranks";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard" };

export default async function HomePage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const profile = await prisma.profile.findUnique({
    where: { userId: session.user.id },
  });

  if (!profile) redirect("/login");

  const recentMatches = await prisma.match.findMany({
    where: {
      OR: [{ player1Id: session.user.id }, { player2Id: session.user.id }],
      status: "COMPLETED",
    },
    orderBy: { endedAt: "desc" },
    take: 5,
    include: {
      player1: { include: { profile: true } },
      player2: { include: { profile: true } },
    },
  });

  const rankProgress = getEloToNextRank(profile.elo);

  const stats = [
    { label: "ELO", value: profile.elo.toLocaleString(), icon: TrendingUp, color: "text-neon" },
    { label: "Record", value: `${profile.totalWins}W / ${profile.totalLosses}L`, icon: Target, color: "text-gold" },
    { label: "Streak", value: profile.currentStreak.toString(), icon: Flame, color: "text-danger" },
    { label: "Win Rate", value: formatWinRate(profile.totalWins, profile.totalLosses), icon: TrendingUp, color: "text-purple" },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">
            Welcome back,{" "}
            <span className="text-neon">{profile.displayName ?? profile.username}</span>
          </h1>
          <div className="mt-2">
            <RankBadge tier={profile.rankTier} />
          </div>
        </div>
        <Button size="lg" asChild className="animate-pulse-glow">
          <Link href="/play">
            <Swords className="h-5 w-5" />
            Quick Play
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                  <span className="text-xs text-muted uppercase tracking-wider">{stat.label}</span>
                </div>
                <p className={`font-display text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {rankProgress.next && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Rank Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between text-sm mb-2">
              <RankBadge tier={rankProgress.current} size="sm" />
              <span className="text-muted">{rankProgress.remaining} ELO to next rank</span>
              <RankBadge tier={rankProgress.next} size="sm" />
            </div>
            <div className="h-2 rounded-full bg-bg-elevated overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-neon-dim to-neon transition-all duration-500"
                style={{ width: `${rankProgress.progress}%` }}
              />
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent Matches</CardTitle>
        </CardHeader>
        <CardContent>
          {recentMatches.length === 0 ? (
            <p className="text-muted text-sm text-center py-8">
              No matches yet.{" "}
              <Link href="/play" className="text-neon hover:underline">
                Play your first battle!
              </Link>
            </p>
          ) : (
            <div className="space-y-3">
              {recentMatches.map((match) => {
                const isPlayer1 = match.player1Id === session.user.id;
                const myReps = isPlayer1 ? match.player1Reps : match.player2Reps;
                const oppReps = isPlayer1 ? match.player2Reps : match.player1Reps;
                const opponent = isPlayer1 ? match.player2 : match.player1;
                const won = match.winnerId === session.user.id;
                const eloDelta = isPlayer1 ? match.player1EloDelta : match.player2EloDelta;

                return (
                  <div
                    key={match.id}
                    className="flex items-center justify-between rounded-lg border border-border-subtle bg-bg-secondary px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`font-display font-bold text-sm ${won ? "text-neon" : "text-danger"}`}>
                        {won ? "W" : "L"}
                      </span>
                      <div>
                        <p className="text-sm font-medium">
                          vs {opponent.profile?.username ?? "Unknown"}
                        </p>
                        <p className="text-xs text-muted capitalize">
                          {match.exerciseType.toLowerCase()} · {match.gameMode.toLowerCase()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-mono">{myReps}-{oppReps}</p>
                      {eloDelta != null && (
                        <p className={`text-xs ${eloDelta >= 0 ? "text-neon" : "text-danger"}`}>
                          {eloDelta >= 0 ? "+" : ""}{eloDelta} ELO
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
