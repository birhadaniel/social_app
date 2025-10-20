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
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import Image from "next/image";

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
  const [avatarOpen, setAvatarOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { userId, logoutUser}= useAuth();
  const avatarRef = useRef<HTMLDivElement>(null);
  
  useEffect(() =>{
    const handleClickOutSide =  (e:MouseEvent) => {
      if (avatarRef.current && !avatarRef.current.contains(e.target as Node)){
        setAvatarOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutSide);
    return () => document.removeEventListener("mousedown",  handleClickOutSide);
  }, []);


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
        className="flex items-center bg-gray-100 rounded-full px-3 py-2 mx-3 flex-1 max-w-[300px]"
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

      <div className="flex items-center gap-3" >
        {userId && (
           <div className="relative" ref={avatarRef} >
              <button
                onClick={() => setAvatarOpen(!avatarOpen)}
                className="relative w-8 h-8 rounded-full overflow-hidden border border-gray-300 focus:outline-none"

              >
              <Image
                src={ "/default-avatar.png"}
                alt="User avatar"
                fill
                className="object-cover"
              />
              </button>
              {avatarOpen && (
              <div className="absolute right-0 mt-2 w-44 bg-white shadow-lg border border-gray-200 rounded-xl z-50">
                <ul className="flex flex-col text-gray-700">
                  <li>
                    <Link
                      href={`/profile/${userId}`}
                      className="flex items-center px-4 py-2 hover:bg-gray-100 transition-colors"
                      onClick={() => setAvatarOpen(false)}
                    >
                      <User className="w-4 h-4 mr-2" />
                      Profile
                    </Link>
                  </li>
                  <li>
                    <button
                      onClick={() => {
                        onCompose?.();
                        setAvatarOpen(false);
                      }}
                      className="flex items-center px-4 py-2 hover:bg-gray-100 w-full text-left transition-colors"
                    >
                      <PlusCircle className="w-4 h-4 mr-2" />
                      Create Post
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => {
                        logoutUser?.();
                        setAvatarOpen(false);
                      }}
                      className="flex items-center px-4 py-2 hover:bg-gray-100 w-full text-left text-red-500 transition-colors"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            )}
           </div>
        )}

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
