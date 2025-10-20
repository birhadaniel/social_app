"use client";

import { useState, useEffect, useCallback } from "react";

export interface User {
  id: number;
  username: string;
  email?: string;
  bio?: string;
  avatar?: string;
}

interface UseUserReturn {
  user: User | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useUser(userId: number | string): UseUserReturn {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUser = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Unauthorized — please log in.");
        setLoading(false);
        return;
      }

      const endpoint =
        userId === "me" ? "/api/profile" : `/api/users/${userId}`;

      const res = await fetch(endpoint, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const data = await res.json();

      if (res.ok && data.success && data.data) {
        setUser(data.data.user || data.data);
      } else {
        setError(data.error || "Failed to load user data.");
      }
    } catch (err) {
      console.error("Error fetching user:", err);
      setError("Failed to fetch user data.");
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return { user, loading, error, refetch: fetchUser };
}
