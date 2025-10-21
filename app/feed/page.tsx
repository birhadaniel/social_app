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
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setLoading(false);
          return;
        }
        const res = await fetch("/api/posts/feed?limit=10", {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (!res.ok){
           const data = await res.json();
          if (data.success && data.data) {
            setPosts(data.data.posts || []);
          } else {
            setPosts([]);
          }
        }else{
          console.error("Failed to fetch posts", res.status);
          setPosts([]);
        }
      } catch (err) {
         console.error("Failed to fetch posts", err);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handlePost = async (newPost: { content: string; mediaUrls?: string[] }) => {
    
    try {
      const token = localStorage.getItem("token");
      if (!token) {
         console.error('No token found');
        return;
      }
        
      const response = await fetch("/api/posts", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
         content: newPost.content,
         mediaUrls: newPost.mediaUrls?? [],
        }),
      });

      if (response.ok){
        const data = await response.json();
        if (data.success && data.data) {
          const refreshResponse = await fetch("/api/posts/feed?limit=10", {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          });
          
          if (refreshResponse.ok) {
            const refreshData = await refreshResponse.json();
            if (refreshData.success && refreshData.data) {
              setPosts(refreshData.data.posts || []);
            }
          }
        }
      } else{
         console.error('Failed to create post:', response.status);
      } 
    } catch (err) {
      console.error('Error creating post:', err);
    }
  };

  const filteredPosts =
    activeTab === "following" 
     ? posts.filter((p) => p.following === true) 
     : posts;

  return (
    <div className="bg-gray-100 min-h-screen text-gray-900">
      {/* Navbar */}
      <Navbar onCompose={() => setShowModal(true)} />

      <div className="flex justify-center gap-6 pt-6 px-4">
        <aside className="lg:block w-64">
          <Sidebar onCompose={() => setShowModal(true)} />
        </aside>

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
      </div>

      <div className="lg:hidden">
        <BottomNav />
      </div>
      {showModal && (
        <PostModal onClose={() => setShowModal(false)} onPost={handlePost} />
      )}
    </div>
  );
}
