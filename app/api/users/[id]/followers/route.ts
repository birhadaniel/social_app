import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { verifyToken } from "@/lib/auth";

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const token = request.headers.get("authorization")?.split(" ")[1];
    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    verifyToken(token); // optional: just to verify the user is authenticated
    const targetUserId = parseInt(params.id);

    const followers = await prisma.follow.findMany({
      where: { followedId: targetUserId },
      select: {
        follower: {
          select: {
            id: true,
            name: true,
            profilePicture: true,
          },
        },
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    });

    const formattedFollowers = followers.map(f => ({
      id: f.follower.id,
      name: f.follower.name,
      profilePicture: f.follower.profilePicture,
      followedAt: f.createdAt,
    }));

    return NextResponse.json({ success: true, followers: formattedFollowers });
  } catch (err) {
    console.error("Followers API error:", err);
    return NextResponse.json({ error: err instanceof Error ? err.message : "Something went wrong" }, { status: 500 });
  }
}
