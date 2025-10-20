"use client";

import { useState, useEffect, useCallback } from "react";

interface User {
  id: number;
  name: string;
  profilePicture?: string;
}

interface Comment {
  id: number;
  content: string;
  user: User;
  createdAt: string;
}

interface Post {
  id: number;
  content: string;
  mediaUrls: string[];
  user: User;
  _count: {
    likes: number;
    comments: number;
  };
}

export function usePost(postId: string) {
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  // 🔹 Fetch post
  const fetchPost = useCallback(async () => {
    if (!token) return;
    try {
      const res = await fetch(`/api/posts/${postId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setPost(data.data);
      } else {
        setError(data.message);
      }
    } catch (err: any) {
      console.error("Error fetching post:", err);
      setError("Failed to load post");
    }
  }, [postId, token]);

  // 🔹 Fetch comments
  const fetchComments = useCallback(async () => {
    try {
      const res = await fetch(`/api/posts/${postId}/comments`);
      const data = await res.json();
      if (data.success) {
        setComments(data.data);
      } else {
        setError(data.message);
      }
    } catch (err: any) {
      console.error("Error fetching comments:", err);
      setError("Failed to load comments");
    }
  }, [postId]);

  // 🔹 Like/Unlike Post
  const toggleLike = useCallback(async () => {
    if (!token) return;
    try {
      const res = await fetch(`/api/posts/${postId}/like`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setLiked((prev) => !prev);
        setPost((prev) =>
          prev
            ? {
                ...prev,
                _count: {
                  ...prev._count,
                  likes: liked
                    ? prev._count.likes - 1
                    : prev._count.likes + 1,
                },
              }
            : prev
        );
      }
    } catch (err: any) {
      console.error("Error liking post:", err);
    }
  }, [postId, token, liked]);

  // 🔹 Add Comment
  const addComment = useCallback(
    async (content: string) => {
      if (!token || !content.trim()) return;
      try {
        const res = await fetch(`/api/posts/${postId}/comments`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ content }),
        });

        const data = await res.json();
        if (data.success) {
          setComments((prev) => [data.data, ...prev]);
        } else {
          setError(data.message);
        }
      } catch (err: any) {
        console.error("Error adding comment:", err);
      }
    },
    [postId, token]
  );

  // 🔹 Load data on mount
  useEffect(() => {
    setLoading(true);
    Promise.all([fetchPost(), fetchComments()]).finally(() =>
      setLoading(false)
    );
  }, [fetchPost, fetchComments]);

  return {
    post,
    comments,
    liked,
    loading,
    error,
    toggleLike,
    addComment,
    refetch: () => {
      fetchPost();
      fetchComments();
    },
  };
}
