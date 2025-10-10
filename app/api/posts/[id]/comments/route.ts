// app/api/posts/[id]/comments/route.ts
import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { verifyToken } from '@/lib/auth';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const postId = parseInt(params.id);
  const comments = await prisma.comment.findMany({
    where: { postId },
    include: { user: { select: { id: true, name: true, profilePicture: true } } },
    orderBy: { createdAt: 'asc' }
  });
  return NextResponse.json({ success: true, data: comments });
}

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const token = req.headers.get('authorization')?.split(' ')[1];
  if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  const { userId } = verifyToken(token);

  const postId = parseInt(params.id);
  const { content } = await req.json();
  if (!content) return NextResponse.json({ success: false, message: 'Content is required' }, { status: 400 });

  const comment = await prisma.comment.create({
    data: { postId, userId, content },
    include: { user: { select: { id: true, name: true, profilePicture: true } } }
  });
  return NextResponse.json({ success: true, data: comment });
}
