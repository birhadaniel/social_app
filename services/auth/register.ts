import { generateToken } from "@/lib/auth";
import prisma from "@/lib/db";
import bcrypt from "bcryptjs";


export async function register(
  { name, email, password }: 
  { name: string; email: string; password: string }
) {
  const existingUser = await prisma.user.findFirst({
    where: { OR: [{ email }, { name }] },
  });
 
   if (existingUser) {
    if (existingUser.email === email) {
      throw new Error("Email already in use");
    }
    if (existingUser.name === name) {
      throw new Error("Username already taken");
    }
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
    },
  });

  const token = generateToken({ userId: user.id });
  return { id: user.id, name: user.name, email: user.email, token };
}