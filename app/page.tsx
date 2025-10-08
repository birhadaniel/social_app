import Image from "next/image";
import Link from "next/link";
import Button from '@/components/ui/Button'

export default function Home() {
  return (
    <main className="flex items-center justify-center min-h-screen bg-gradient-to-b from-white via-blue-50 to-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 px-6 overflow-hidden">
      <div className="flex flex-col items-center text-center max-w-2xl w-full gap-6 md:gap-10 transition-colors duration-300">
        <div className=" px-4 animate-fadeIn animation-delay-200">
          <h1 className="text-[clamp(1.5rem,5vw,3rem)] font-extrabold text-gray-900 dark:text-white">
            SocialApp
          </h1>
        </div>
        <div className="flex flex-col items-center w-full gap-6 animate-fadeIn animation-delay-400">
          <Button
            href="/auth/register"
            className="w-full max-w-sm px-8 py-3 text-lg shadow-md hover:shadow-lg transition dark:bg-sky-600 dark:hover:bg-sky-500"
          >
            Get Started
          </Button>

          <p className="text-gray-500 dark:text-gray-400">
            Already have an account?{" "}
            <Link
              href="/auth/login"
              className="text-sky-500 font-semibold hover:underline cursor-pointer focus:outline-none"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </main>

  );
}
