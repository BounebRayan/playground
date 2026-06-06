import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import Google from "next-auth/providers/google";
import Discord from "next-auth/providers/discord";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db/prisma";
import { loginSchema } from "@/lib/validations/auth";
import { authConfig } from "./auth.config";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      allowDangerousEmailAccountLinking: true,
    }),
    Discord({
      clientId: process.env.DISCORD_CLIENT_ID,
      clientSecret: process.env.DISCORD_CLIENT_SECRET,
      allowDangerousEmailAccountLinking: true,
    }),
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const user = await prisma.user.findUnique({
          where: { email: parsed.data.email.toLowerCase() },
          include: { profile: true },
        });

        if (!user?.passwordHash || user.isBanned) return null;

        const valid = await bcrypt.compare(
          parsed.data.password,
          user.passwordHash
        );
        if (!valid) return null;

        await prisma.user.update({
          where: { id: user.id },
          data: { lastLoginAt: new Date() },
        });

        return {
          id: user.id,
          email: user.email,
          name: user.profile?.displayName ?? user.profile?.username,
          image: user.profile?.avatarUrl,
        };
      },
    }),
  ],
  callbacks: {
    ...authConfig.callbacks,
    async signIn({ user, account }) {
      if (!user.email) return false;

      const existing = await prisma.user.findUnique({
        where: { email: user.email.toLowerCase() },
      });

      if (existing?.isBanned) return false;

      if (account && account.provider !== "credentials" && !existing) {
        const baseUsername = user.email
          .split("@")[0]
          .replace(/[^a-zA-Z0-9_]/g, "_")
          .slice(0, 15);

        let username = baseUsername;
        let suffix = 1;
        while (await prisma.profile.findUnique({ where: { username } })) {
          username = `${baseUsername}_${suffix++}`;
        }

        const activeSeason = await prisma.season.findFirst({
          where: { isActive: true },
        });

        await prisma.user.create({
          data: {
            email: user.email.toLowerCase(),
            emailVerified: new Date(),
            accounts: {
              create: {
                type: account.type,
                provider:
                  account.provider === "google"
                    ? "GOOGLE"
                    : account.provider === "discord"
                      ? "DISCORD"
                      : "CREDENTIALS",
                providerAccountId: account.providerAccountId,
                access_token: account.access_token,
                refresh_token: account.refresh_token,
                expires_at: account.expires_at,
                token_type: account.token_type,
                scope: account.scope,
                id_token: account.id_token,
              },
            },
            profile: {
              create: {
                username,
                displayName: user.name ?? username,
                avatarUrl: user.image,
                seasonId: activeSeason?.id,
              },
            },
          },
        });
      }

      return true;
    },
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
      }

      if (trigger === "update" && session) {
        Object.assign(token, session);
      }

      if (token.id) {
        const dbUser = await prisma.user.findUnique({
          where: { id: token.id as string },
          include: { profile: true },
        });

        if (dbUser?.profile) {
          token.username = dbUser.profile.username;
          token.elo = dbUser.profile.elo;
          token.rankTier = dbUser.profile.rankTier;
          token.role = dbUser.role;
          token.isBanned = dbUser.isBanned;
        }
      }

      return token;
    },
  },
});
