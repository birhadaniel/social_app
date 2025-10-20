"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import BackButton from "@/components/ui/BackButton";
import { Heart, MessageCircle } from "lucide-react";
import { usePost } from "@/hooks/usePost";

export default function PostDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { post, comments, liked, loading, toggleLike, addComment } = usePost(id!);
  const [newComment, setNewComment] = useState("");

  if (loading) return <p className="text-center mt-10 text-gray-600">Loading...</p>;
  if (!post) return <p className="text-center mt-10 text-gray-600">Post not found</p>;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <BackButton to="/feed" />
      <div className="border-b border-gray-200 p-4 text-center">
        <span className="text-sm text-gray-500">Post #{id}</span>
      </div>

      <div className="bg-white p-4 shadow-sm border-b border-gray-200">
        <div className="flex items-center gap-3 mb-2">
          <img
            src={post.user.profilePicture ?? "/default-avatar.png"}
            alt={post.user.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <p className="font-semibold text-gray-900">{post.user.name}</p>
        </div>
        <p className="text-gray-800 mb-3">{post.content}</p>
        <div className="flex items-center gap-6 mt-3 text-gray-500">
          <button onClick={toggleLike} className="flex items-center gap-1">
            <Heart className={`w-5 h-5 ${liked ? "text-red-500" : "text-gray-500"}`} />
            <span>{post._count.likes}</span>
          </button>
          <div className="flex items-center gap-1">
            <MessageCircle className="w-5 h-5" />
            <span>{post._count.comments}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {comments.length === 0 ? (
          <p className="text-center text-gray-500 mt-6">No comments yet. Be the first!</p>
        ) : (
          <ul className="divide-y divide-gray-200">
            {comments.map((c) => (
              <li key={c.id} className="p-4 flex gap-3">
                <img
                  src={c.user.profilePicture ?? "/default-avatar.png"}
                  alt={c.user.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-sm">@{c.user.name}</p>
                  <p className="text-sm text-gray-700 mt-1">{c.content}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="border-t border-gray-200 p-3 flex items-center gap-2 sticky bottom-0 bg-white">
        <input
          type="text"
          placeholder="Add a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          className="flex-1 rounded-full bg-gray-100 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
        <button
          onClick={() => {
            addComment(newComment);
            setNewComment("");
          }}
          disabled={!newComment.trim()}
          className="px-4 py-2 rounded-full bg-sky-600 text-white text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Post
        </button>
      </div>
    </div>
  );
}
