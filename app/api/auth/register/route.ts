import { registerSchema } from "@/lib/validation";
import { register } from "@/services/auth/register";
import { NextResponse } from "next/server";
import { ZodError } from "zod";


export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password } = registerSchema.parse(body);
    const result = await register({ name, email, password });
   
    return NextResponse.json({
      message: 'User registered successfully',
      token: result.token,
      userId: result.id,
      user: {
        id: result.id,
        username: result.name,
        email: result.email
      }
    }, { status: 201 });
  } catch (error) {
   if (error instanceof ZodError) {
      return NextResponse.json(
        { message: "Validation failed", errors: error.issues },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { message: "Registration failed", error: String(error) },
      { status: 400 }
    );
  }
}