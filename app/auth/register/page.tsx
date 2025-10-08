"use client";

import Link from "next/link";
import { Mail, Lock, User } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function RegisterPage() {
  return (
    <main className="flex items-center justify-center min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-950 dark:to-gray-900 px-6 py-12">
      <div className="w-full max-w-md bg-white/70 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-xl p-8 space-y-6 border border-gray-100 dark:border-gray-700 transition-all duration-300">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
            Create an Account
          </h1>
        </div>
        <form className="flex flex-col gap-5 w-full">
          <Input
            type="text"
            placeholder="Enter your username"
            icon={<User className="w-5 h-5 text-gray-500" />}
          />
          <Input
            type="email"
            placeholder="Enter your email"
            icon={<Mail className="w-5 h-5 text-gray-500" />}
          />
          <Input
            type="password"
            placeholder="Enter your password"
            icon={<Lock className="w-5 h-5 text-gray-500" />}
          />

          <Button
            type="submit"
            className="w-full py-3 text-lg font-semibold rounded-xl shadow-md hover:shadow-lg bg-sky-600 hover:bg-sky-500 text-white transition-all duration-300 !bg-sky-600"
          >
            Register
          </Button>
        </form>

        <p className="text-gray-500 dark:text-gray-400 text-center text-sm">
          Already have an account?{" "}
          <Link
            href="/auth/login"
            className="text-sky-600 font-semibold hover:underline hover:text-sky-500 transition-colors duration-200"
          >
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}
