// app/api/posts/feed/route.ts
import { NextRequest } from 'next/server';
import prisma from '@/lib/db';
import { verifyToken } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    const token = req.headers.get('authorization')?.split(' ')[1];
    if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const { userId } = verifyToken(token);

    // Get posts from people the user is following
    const posts = await prisma.post.findMany({
      where: {
        user: {
          followers: {
            some: { followerId: userId }
          }
        }
      },
      include: {
        user: { select: { id: true, name: true, profilePicture: true } },
        _count: { select: { likes: true, comments: true } }
      },
      orderBy: { createdAt: 'desc' },
      take: 20
    });

    return NextResponse.json({ success: true, data: { posts } });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}
