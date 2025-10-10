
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
    console.error("Login error:", error);
   if (error instanceof ZodError) {
      return NextResponse.json(
        { message: "Invalid input", errors: error.flatten() },
        { status: 400 }
      );
    }

    const message =
      error instanceof Error ? error.message : "Login failed";
    const status = message === "Invalid credentials" ? 401 : 400;

    return NextResponse.json({ message }, { status });
  }
}