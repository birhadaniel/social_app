"use client";

import { useState } from "react";
import { UserPlus, MessageCircle, Check, Edit } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface ProfileHeaderProps {
  user: {
    id: number;
    name: string;
    bio?: string;
    avatar?: string | null;
    followersCount: number;
    followingCount: number;
    postsCount: number;
  };
  isFollowing: boolean;
  hasConversation: boolean;
  currentUserId: number | null;
}

export default function ProfileHeader({
  user,
  isFollowing,
  hasConversation,
  currentUserId,
}: ProfileHeaderProps) {
  const [following, setFollowing] = useState(isFollowing);
  const [hasChat, setHasChat] = useState(hasConversation);
  const router = useRouter();

  const isOwnProfile = currentUserId === user.id;

  const handleFollowToggle = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please log in first.");
      return;
    }

    try {
      const action = following ? "DELETE" : "POST";
      const response = await fetch(`/api/users/${user.id}/follow`, {
        method: action,
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        setFollowing(!following);
      }  
    } catch (error) {
      console.error("Follow action failed:", error);
    }
  };

  const handleMessage = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please log in first.");
      return;
    }

    try {
      const response = await fetch(`/api/messages`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          receiverId: user.id,
          content: "Hello! 👋",
        }),
      });

      if (!response.ok) {
        setHasChat(true);
        router.push(`/messages/${user.id}`);
      }
    } catch (error) {
      console.error("Message start failed:", error);
    }
  };


  return (
    <div className="flex flex-col items-center text-center p-6 border-b border-gray-200 bg-white">
      <div className="w-24 h-24 rounded-full bg-sky-500 flex items-center justify-center text-white font-bold text-4xl overflow-hidden">
        {user.avatar ? (
          <Image
            src={user.avatar}
            alt={user.name}
            className="w-24 h-24 object-cover"
          />
        ) : (
          user.name?.[0]?.toUpperCase() || "U"
        )}
      </div>

      <h1 className="mt-4 text-2xl font-bold text-gray-900">
        {user.name}
      </h1>
      {user.bio && (
        <p className="mt-2 text-gray-600 max-w-sm">{user.bio}</p>
      )}

      {/* Stats */}
      <div className="mt-4 flex space-x-8">
        <div>
          <p className="font-bold text-gray-900">{user.postsCount}</p>
          <p className="text-sm text-gray-500">Posts</p>
        </div>
        <div>
          <p className="font-bold text-gray-900">{user.followersCount}</p>
          <p className="text-sm text-gray-500">Followers</p>
        </div>
        <div>
          <p className="font-bold text-gray-900">{user.followingCount}</p>
          <p className="text-sm text-gray-500">Following</p>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-5 flex space-x-2">
        {isOwnProfile ? (
          <>
            <button
              onClick={() => router.push("/profile/")}
              className="flex items-center gap-2 px-4 py-2 !bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-sm font-medium"
            >
              <Edit className="w-4 h-4" /> Edit Profile
            </button>
          </>
        ) : (
          <>
            <button
              onClick={handleFollowToggle}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
                following
                  ? "bg-gray-100 hover:bg-gray-200 text-gray-700"
                  : "bg-sky-600 hover:bg-sky-700 text-white"
              }`}
            >
              {following ? (
                <>
                  <Check className="w-4 h-4" /> Following
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" /> Follow
                </>
              )}
            </button>

            <button
              onClick={handleMessage}
              disabled={hasChat}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
                hasChat
                  ? "bg-gray-100 text-gray-600"
                  : "bg-green-600 hover:bg-green-700 text-white"
              }`}
            >
              <MessageCircle className="w-4 h-4" />
              {hasChat ? "Has Conversation" : "Message"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
