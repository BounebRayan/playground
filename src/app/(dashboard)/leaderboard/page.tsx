import { prisma } from "@/lib/db/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RankBadge } from "@/components/ranks/RankBadge";
import { formatWinRate } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata = { title: "Leaderboard" };

export default async function LeaderboardPage() {
  const players = await prisma.profile.findMany({
    orderBy: { elo: "desc" },
    take: 50,
    select: {
      username: true,
      elo: true,
      rankTier: true,
      totalWins: true,
      totalLosses: true,
      country: true,
    },
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">
          Global <span className="text-neon">Leaderboard</span>
        </h1>
        <p className="text-foreground-secondary mt-1">Top 50 players by ELO</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Rankings</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {players.length === 0 ? (
            <p className="text-muted text-sm text-center py-12">No players yet. Be the first!</p>
          ) : (
            <div className="divide-y divide-border-subtle">
              {players.map((player, i) => (
                <div
                  key={player.username}
                  className="flex items-center gap-4 px-6 py-3 hover:bg-bg-elevated/50 transition-colors"
                >
                  <span className="font-display font-bold text-muted w-8 text-center">
                    {i < 3 ? ["🥇", "🥈", "🥉"][i] : `#${i + 1}`}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{player.username}</p>
                    {player.country && (
                      <p className="text-xs text-muted">{player.country}</p>
                    )}
                  </div>
                  <RankBadge tier={player.rankTier} size="sm" />
                  <div className="text-right hidden sm:block">
                    <p className="font-display font-bold text-neon">{player.elo}</p>
                    <p className="text-xs text-muted">
                      {formatWinRate(player.totalWins, player.totalLosses)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
