import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { verifyToken } from "@/lib/auth"; // make sure you have this helper
import { createErrorResponse, createSuccessResponse } from "@/lib/apiResponse";


export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const userId = parseInt(id);
    if (isNaN(userId)) return createErrorResponse('Invalid user ID', 400);

    const token = request.headers.get('authorization')?.split(' ')[1];
    if (!token) return createErrorResponse('Unauthorized', 401);

    verifyToken(token); // ensures token is valid

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        posts: true,
        followers: true,
        following: true,
      },
    });

    if (!user) return createErrorResponse('User not found', 404);

    return createSuccessResponse(user, 'User fetched successfully');
  } catch (err: any) {
    return createErrorResponse(err.message, 500);
  }
}


export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const userId = parseInt(id);
    if (isNaN(userId)) return createErrorResponse('Invalid user ID', 400);

    const token = request.headers.get('authorization')?.split(' ')[1];
    if (!token) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }
    
    const decoded = verifyToken(token);
    if (decoded.userId !== userId) return createErrorResponse('Forbidden', 403);

    const body = await request.json();
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        name: body.name,
        bio: body.bio,
        profilePicture: body.profilePicture,
        notificationPreferences: body.notificationPreferences,
      },
    });

    return createSuccessResponse(updatedUser, 'Profile updated successfully');
  } catch (err: any) {
    return createErrorResponse(err.message, 500);
  }
}