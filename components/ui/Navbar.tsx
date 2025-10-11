"use client";
import {
  Menu,
  Home,
  Search,
  Bell,
  Mail,
  User,
  PlusCircle,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";

type MenuItem = {
  href?: string;
  label: string;
  icon: typeof Home;
  action?: () => void;
};

type Props = {
  onCompose?: () => void;
};

export default function Navbar({ onCompose }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { userId } = useAuth();

  // Menu items with icons 
  const menuItems: MenuItem[] = [
    { href: "/feed", label: "Home", icon: Home },
    { href: "/search", label: "Explore", icon: Search },
    { href: "/notifications", label: "Notifications", icon: Bell },
    { href: "/messages", label: "Messages", icon: Mail },
    { href: userId ? `/profile/${userId}` : "/auth/login", label: "Profile", icon: User },
    { label: "Create Post", icon: PlusCircle, action: onCompose },
    { href: "/", label: "Logout", icon: LogOut },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(query.trim())}`;
    }
  };


  return (
    <header className="sticky top-0 z-50 flex items-center justify-between bg-white border-b border-gray-200 px-4 py-3 sm:hidden">

      <Link href="/feed" className="text-xl font-bold text-sky-500">
        SocialApp
      </Link>
      <form
        onSubmit={handleSearch}
        className="flex items-center bg-gray-100 rounded-full px-3 py-1 mx-3 flex-1 max-w-[180px]"
      >
        <Search className="w-4 h-4 text-gray-500 mr-2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..."
          className="bg-transparent text-sm text-gray-800 w-full focus:outline-none"
        />
      </form>

      <div className="flex items-center gap-4" >
        <Link href="/messages" className="text-gray-700 hover:text-sky-600">
          <Mail className="w-4 h-4" />
        </Link>
        <Link href="/notifications" className="text-gray-700 hover:text-sky-600">
          <Bell className="w-4 h-4" />
        </Link>
        <Link href={userId ? `/profile/${userId}` : "/auth/login"} className="text-gray-700 hover:text-sky-600">
          <User className="w-4 h-4" />
        </Link>
        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="p-2 rounded-md hover:!bg-gray-100 transition-colors"
          aria-expanded={open}
         aria-label="Toggle menu"
        >
          <Menu className="w-6 h-6 text-gray-700" />
        </button>
      </div>


      {/* Dropdown */}
      {open && (
        <>
          <div
            className="fixed inset-0 bg-black/20 z-40"
            onClick={() => setOpen(false)}
          />

          <nav className="absolute top-full left-0 right-0 z-50 bg-white shadow-lg border-t border-gray-200 rounded-b-lg mx-2 overflow-hidden">
            <ul className="flex flex-col py-2">
              {menuItems.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-100 transition-colors"
                    >
                      <item.icon className="w-5 h-5 mr-3" />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  ) : (
                    <button
                      onClick={() => {
                        item.action?.();
                        setOpen(false);
                      }}
                      className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-100 w-full text-left"
                    >
                      <item.icon className="w-5 h-5 mr-3" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </>
      )}
    </header>
  );
}
