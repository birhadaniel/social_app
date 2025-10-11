"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/ui/Sidebar";
import BottomNav from "@/components/ui/BottomNav";
import Navbar from "@/components/ui/Navbar";
import FeedTabs from "@/components/feed/FeedTabs";
import PostCard from "@/components/feed/PostCard";
import PostModal from "@/components/feed/PostModel";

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

  // Fetch posts from feed API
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
              profilePicture: p.user.profilePicture ?? undefined, // avoid null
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

  // Create new post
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
    setPosts((prev) => [data.post, ...prev]); // prepend new post
  } catch (err) {
    console.error(err);
  }
};

  const filteredPosts =
    activeTab === "following"
      ? posts.filter((post) => post.following)
      : posts;

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      <Sidebar onCompose={() => setShowModal(true)} />

      <main className="sm:ml-60 flex justify-center">
        <div className="w-full max-w-2xl px-2 pt-6 pb-20">
          <Navbar onCompose={() => setShowModal(true)} />

          <div className="sticky top-0 z-40 bg-gray-50 dark:bg-gray-950 pt-2 pb-3 border-b border-gray-200 dark:border-gray-800">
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
            <p className="text-center text-gray-500 mt-4">
              No posts to show here
            </p>
          )}
        </div>
      </main>

      <BottomNav />

      {showModal && (
        <PostModal onClose={() => setShowModal(false)} onPost={handlePost} />
      )}
    </div>
  );
}
