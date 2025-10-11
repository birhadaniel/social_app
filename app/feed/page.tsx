"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/ui/Sidebar";
import Navbar from "@/components/ui/Navbar";
import FeedTabs from "@/components/feed/FeedTabs";
import PostCard from "@/components/feed/PostCard";
import PostModal from "@/components/feed/PostModel";
import BottomNav from "@/components/ui/BottomNav";

interface User {
  id: number;
  name: string;
  profilePicture?: string;
}

interface Post {
  id: number;
  content: string;
  mediaUrls: string[];
  likesCount: number;
  commentsCount: number;
  createdAt: string;
  user: User;
  likedByUser?: boolean;
  following?: boolean;
}

export default function FeedPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [activeTab, setActiveTab] = useState<"forYou" | "following">("forYou");
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await fetch("/api/posts/feed?limit=10", {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (!res.ok) throw new Error("Failed to fetch posts");
        const data = await res.json();
        setPosts(
          data.posts.map((p: any) => ({
            ...p,
            user: {
              ...p.user,
              profilePicture: p.user.profilePicture ?? undefined,
            },
          }))
        );
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handlePost = async (content: string, mediaUrls?: string[]) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const response = await fetch("/api/posts", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content,
          mediaUrls: mediaUrls || [],
        }),
      });

      if (!response.ok) throw new Error("Failed to create post");
      const data = await response.json();
      setPosts((prev) => [data.post, ...prev]);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredPosts =
    activeTab === "following" ? posts.filter((p) => p.following) : posts;

  return (
    <div className="bg-gray-100 min-h-screen text-gray-900">
      {/* Navbar */}
      <Navbar onCompose={() => setShowModal(true)} />

      {/* Layout */}
      <div className="flex justify-center gap-6 pt-6 px-4">
        {/* Left Sidebar */}
        <aside className="hidden lg:block w-64">
          <Sidebar onCompose={() => setShowModal(true)} />
        </aside>

        {/* Main Feed */}
        <main className="flex-1 max-w-2xl">
          <div className="sticky top-0 z-30 bg-gray-100 pb-3 border-b border-gray-200">
            <FeedTabs activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>

          {loading ? (
            <p className="text-center text-gray-500 mt-4">Loading posts...</p>
          ) : filteredPosts.length > 0 ? (
            <div className="mt-4 space-y-4">
              {filteredPosts.map((post) => (
                <PostCard key={post.id} {...post} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 mt-6">No posts to show</p>
          )}
        </main>

        {/* Right Sidebar */}
        <aside className="hidden xl:block w-72 space-y-6">
          {/* Who to Follow */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4">
            <h2 className="font-semibold text-gray-900 mb-3">Who to follow</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src="/default-avatar.png"
                    className="w-8 h-8 rounded-full border"
                    alt="Alex Thompson"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      Alex Thompson
                    </p>
                    <p className="text-xs text-gray-500">@alex</p>
                  </div>
                </div>
                <button className="text-sm font-semibold text-sky-600 hover:underline">
                  Follow
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src="/default-avatar.png"
                    className="w-8 h-8 rounded-full border"
                    alt="Maria"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      Maria 
                    </p>
                    <p className="text-xs text-gray-500">@maria</p>
                  </div>
                </div>
                <button className="text-sm font-semibold text-sky-600 hover:underline">
                  Follow
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom Nav (mobile) */}
      <div className="lg:hidden">
        <BottomNav />
      </div>

      {/* Post Modal */}
      {showModal && (
        <PostModal onClose={() => setShowModal(false)} onPost={handlePost} />
      )}
    </div>
  );
}
