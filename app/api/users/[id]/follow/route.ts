import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { verifyToken } from "@/lib/auth";

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const token = request.headers.get("authorization")?.split(" ")[1];
    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { userId: currentUserId } = verifyToken(token);
    const targetUserId = parseInt(params.id);

    if (currentUserId === targetUserId) {
      return NextResponse.json({ error: "You cannot follow yourself" }, { status: 400 });
    }

    // Check if already following
    const existingFollow = await prisma.follow.findUnique({
      where: { followerId_followedId: { followerId: currentUserId, followedId: targetUserId } },
    });

    if (existingFollow) {
      // Unfollow
      await prisma.follow.delete({
        where: { followerId_followedId: { followerId: currentUserId, followedId: targetUserId } },
      });
      return NextResponse.json({ success: true, message: "Unfollowed user" });
    }

    // Follow
    await prisma.follow.create({
      data: { followerId: currentUserId, followedId: targetUserId },
    });

    return NextResponse.json({ success: true, message: "Followed user" });
  } catch (err) {
    console.error("Follow API error:", err);
    return NextResponse.json({ error: err instanceof Error ? err.message : "Something went wrong" }, { status: 500 });
  }
}
