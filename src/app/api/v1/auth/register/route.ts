import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db/prisma";
import { registerSchema } from "@/lib/validations/auth";
import { apiSuccess, apiError } from "@/types/api";
import { RESERVED_USERNAMES } from "@/lib/constants";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        apiError("VALIDATION_ERROR", "Invalid input", parsed.error.flatten()),
        { status: 400 }
      );
    }

    const { email, password, username } = parsed.data;
    const normalizedEmail = email.toLowerCase();
    const normalizedUsername = username.toLowerCase();

    if (RESERVED_USERNAMES.includes(normalizedUsername)) {
      return NextResponse.json(
        apiError("USERNAME_RESERVED", "This username is not available"),
        { status: 400 }
      );
    }

    const existingEmail = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });
    if (existingEmail) {
      return NextResponse.json(
        apiError("EMAIL_EXISTS", "An account with this email already exists"),
        { status: 409 }
      );
    }

    const existingUsername = await prisma.profile.findUnique({
      where: { username: normalizedUsername },
    });
    if (existingUsername) {
      return NextResponse.json(
        apiError("USERNAME_EXISTS", "This username is already taken"),
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const activeSeason = await prisma.season.findFirst({
      where: { isActive: true },
    });

    const user = await prisma.user.create({
      data: {
        email: normalizedEmail,
        passwordHash,
        profile: {
          create: {
            username: normalizedUsername,
            displayName: username,
            seasonId: activeSeason?.id,
          },
        },
      },
      include: { profile: true },
    });

    return NextResponse.json(
      apiSuccess({
        id: user.id,
        email: user.email,
        username: user.profile?.username,
      }),
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      apiError("INTERNAL_ERROR", "Something went wrong"),
      { status: 500 }
    );
  }
}
