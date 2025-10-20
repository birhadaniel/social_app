"use client";

import { Heart, MessageCircle } from "lucide-react";

interface Post {
  id: number;
  content: string;
  createdAt: string;
  mediaUrls?: string[] | null;
  likesCount: number;
  commentsCount: number;
  author?: {
    username: string;
    profilePicture?: string | null;
  } | null;
}

interface UserPostsProps {
  posts: Post[];
}

export default function UserPosts({ posts }: UserPostsProps) {
  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Posts</h2>
      {posts.length > 0 ? (
        posts.map((post) => (
          <div
            key={post.id}
            className="p-4 bg-white rounded-lg shadow-sm border border-gray-200"
          >
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-sky-500 flex items-center justify-center text-white text-sm overflow-hidden">
                {post.author?.profilePicture ? (
                  <img
                    src={post.author.profilePicture}
                    alt={post.author.username}
                    className="w-8 h-8 object-cover"
                  />
                ) : (
                  post.author?.username?.[0]?.toUpperCase() || "U"
                )}
              </div>
              <div>
                <p className="font-medium text-gray-800">
                  {post.author?.username || "Unknown"}
                </p>
                <p className="text-xs text-gray-500">
                  {new Date(post.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            <p className="text-gray-800 mb-4">{post.content}</p>
            {post.mediaUrls && post.mediaUrls.length > 0 && (
              <div className="grid grid-cols-2 gap-2 mb-4">
                {post.mediaUrls.map((url, idx) => (
                  <img
                    key={idx}
                    src={url}
                    alt={`Media ${idx + 1}`}
                    className="rounded-lg object-cover"
                  />
                ))}
              </div>
            )}
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Heart className="w-4 h-4" />
                <span>{post.likesCount}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MessageCircle className="w-4 h-4" />
                <span>{post.commentsCount}</span>
              </div>
            </div>
          </div>
        ))
      ) : (
        <p className="text-center text-gray-500 py-8">
          No posts found for this user.
        </p>
      )}
    </div>
  );
}
