// app/api/posts/[id]/like/route.ts
import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { verifyToken } from '@/lib/auth';

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const token = req.headers.get('authorization')?.split(' ')[1];
    if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    const { userId } = verifyToken(token);

    const postId = parseInt(params.id);

    const existing = await prisma.like.findFirst({ where: { postId, userId } });
    if (existing) {
      await prisma.like.delete({ where: { id: existing.id } });
      return NextResponse.json({ success: true, message: 'Post unliked' });
    }

    await prisma.like.create({ data: { postId, userId } });
    return NextResponse.json({ success: true, message: 'Post liked' });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}
