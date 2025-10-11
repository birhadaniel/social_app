"use client";

import { Heart, MessageCircle } from "lucide-react";

interface PostCardProps {
  id: number;
  content: string;
  mediaUrls?: string[];
  likesCount: number;
  commentsCount: number;
  user: {
    id: number;
    name: string;
    profilePicture?: string | null;
  };
  likedByUser?: boolean;
  following?: boolean;
  onLike?: () => void;
}

export default function PostCard({
  id,
  content,
  mediaUrls = [],
  likesCount,
  commentsCount,
  user,
  likedByUser,
  following,
  onLike,
}: PostCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center gap-3 mb-2">
        <img
          src={user.profilePicture ?? "/default-avatar.png"}
          alt={user.name}
          className="w-10 h-10 rounded-full object-cover"
        />
        <span className="font-semibold text-gray-900 dark:text-white">{user.name}</span>
        {following && (
          <span className="ml-auto text-sm text-sky-600 font-semibold">Following</span>
        )}
      </div>

      {content && <p className="text-gray-800 dark:text-gray-300">{content}</p>}

      {mediaUrls.length > 0 && (
        <div className="mt-2 grid gap-2">
          {mediaUrls.map((url, idx) => (
            <img
              key={idx}
              src={url}
              alt={`media-${idx}`}
              className="w-full max-h-96 object-cover rounded-lg"
            />
          ))}
        </div>
      )}

      <div className="flex items-center gap-6 mt-3 text-gray-500 dark:text-gray-400">
        <button className="flex items-center gap-1" onClick={onLike}>
          <Heart
            className={`w-5 h-5 ${likedByUser ? "text-red-500" : "text-gray-500 dark:text-gray-400"}`}
          />
          <span>{likesCount}</span>
        </button>
        <div className="flex items-center gap-1">
          <MessageCircle className="w-5 h-5" />
          <span>{commentsCount}</span>
        </div>
      </div>
    </div>
  );
}
