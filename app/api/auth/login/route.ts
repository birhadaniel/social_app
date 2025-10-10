
import { NextResponse } from 'next/server';
import { loginSchema } from '@/lib/validation';
import { login } from '@/services/auth/login';
import { ZodError } from "zod";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = loginSchema.parse(body);
    const result = await login({ email, password });
    
    return NextResponse.json({
      message: 'Login successful',
      token: result.token,
      userId: result.id,
      user: {
        id: result.id,
        name: result.name,
        email: result.email
      },
    },
      { status: 200 }
  );
  } catch (error) {
   return NextResponse.json({ message: 'Login failed', error: String(error) }, { status: 400 });
  }
}