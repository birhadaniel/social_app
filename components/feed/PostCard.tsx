"use client";

import { Heart, MessageCircle, MoreHorizontal } from "lucide-react";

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
    <div className="bg-whit rounded-2xl shadow-sm border border-gray-200 p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <img
            src={user.profilePicture ?? "/default-avatar.png"}
            alt={user.name}
            className="w-11 h-11 rounded-full object-cover border"
          />
          <div>
            <p className="font-semibold text-gray-900">
              {user.name}
            </p>
            <p className="text-xs text-gray-500">@user{user.id}</p>
          </div>
        </div>
        <button className="text-gray-400 hover:text-gray-600 ">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      {content && (
        <p className="text-gray-800 ">
          {content}
        </p>
      )}

      {/* Media Grid */}
      {mediaUrls.length > 0 && (
        <div
          className={`grid gap-2 rounded-lg overflow-hidden ${
            mediaUrls.length === 1
              ? "grid-cols-1"
              : mediaUrls.length === 2
              ? "grid-cols-2"
              : "grid-cols-3"
          }`}
        >
          {mediaUrls.map((url, idx) => (
            <img
              key={idx}
              src={url}
              alt={`media-${idx}`}
              className="w-full object-cover rounded-lg max-h-80 border"
            />
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-200">
        <div className="flex items-center gap-6 text-gray-500 ">
          <button
            onClick={onLike}
            className="flex items-center gap-2 hover:text-red-500 transition"
          >
            <Heart
              className={`w-5 h-5 ${
                likedByUser ? "fill-red-500 text-red-500" : ""
              }`}
            />
            <span className="text-sm">{likesCount}</span>
          </button>

          <button className="flex items-center gap-2 hover:text-sky-500 transition">
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm">{commentsCount}</span>
          </button>
        </div>

        {following && (
          <span className="text-sm font-semibold text-sky-600">Following</span>
        )}
      </div>
    </div>
  );
}
