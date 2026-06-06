"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Swords, Bell, LogOut, Settings, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RankBadge } from "@/components/ranks/RankBadge";
import { APP_NAME } from "@/lib/constants";
import type { RankTier } from "@/types/rank";

export function Navbar() {
  const { data: session } = useSession();

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-bg-primary/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href={session ? "/home" : "/"} className="flex items-center gap-2 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-neon/10 border border-neon/30 group-hover:shadow-glow transition-shadow">
            <Swords className="h-5 w-5 text-neon" />
          </div>
          <span className="font-display text-lg font-bold tracking-wider text-foreground">
            {APP_NAME}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {session ? (
            <>
              <Link href="/play" className="text-sm text-foreground-secondary hover:text-neon transition-colors">
                Play
              </Link>
              <Link href="/leaderboard" className="text-sm text-foreground-secondary hover:text-neon transition-colors">
                Leaderboard
              </Link>
              <Link href="/clans" className="text-sm text-foreground-secondary hover:text-neon transition-colors">
                Clans
              </Link>
            </>
          ) : (
            <>
              <Link href="/leaderboard" className="text-sm text-foreground-secondary hover:text-neon transition-colors">
                Leaderboard
              </Link>
            </>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {session ? (
            <>
              {session.user.rankTier && (
                <RankBadge
                  tier={session.user.rankTier as RankTier}
                  size="sm"
                />
              )}
              <Button variant="ghost" size="icon" asChild>
                <Link href="/notifications">
                  <Bell className="h-5 w-5" />
                </Link>
              </Button>
              <div className="hidden sm:flex items-center gap-2">
                <Button variant="ghost" size="sm" asChild>
                  <Link href={`/profile/${session.user.username}`}>
                    <User className="h-4 w-4" />
                    {session.user.username}
                  </Link>
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <Link href="/settings">
                    <Settings className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="ghost" size="icon" onClick={() => signOut({ callbackUrl: "/" })}>
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </>
          ) : (
            <>
              <Button variant="ghost" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/register">Sign Up</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
