"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Lock } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function LoginPage() {
  return (
    <main className="flex items-center justify-center min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-950 dark:to-gray-900 px-6 py-12">
      <div className="w-full max-w-md bg-white/70 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-xl p-8 space-y-6 border border-gray-100 dark:border-gray-700 transition-all duration-300">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
            Hey, Welcome Back!
          </h1>
        </div>

        <form className="flex flex-col gap-5 w-full">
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

          <div className="flex justify-end">
            <Link
              href="/auth/resetPassword"
              className="text-sm font-medium text-sky-600 hover:text-sky-500 hover:underline transition-colors duration-200"
            >
              Forgot Password?
            </Link>
          </div>

          <Button
            type="submit"
            className="w-full py-3 text-lg font-semibold rounded-xl shadow-md hover:shadow-lg bg-sky-600 hover:bg-sky-500 text-white transition-all duration-300 !bg-sky-600"
          >
            Login
          </Button>
        </form>

        <p className="text-gray-500 dark:text-gray-400 text-center text-sm">
          Don’t have an account?{" "}
          <Link
            href="/auth/register"
            className="text-sky-600 font-semibold hover:underline hover:text-sky-500 transition-colors duration-200"
          >
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
}
