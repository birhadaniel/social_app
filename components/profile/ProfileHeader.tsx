"use client";

import { useState } from "react";
import { UserPlus, MessageCircle, Check, Settings, Edit } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface ProfileHeaderProps {
  user: {
    id: number;
    username: string;
    bio?: string;
    profilePicture?: string | null;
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
  const [followingState, setFollowingState] = useState(isFollowing);
  const [conversationState, setConversationState] = useState(hasConversation);
  const router = useRouter();

  const handleFollowToggle = async (action: "follow" | "unfollow") => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please log in first.");
      return;
    }

    try {
      const response = await fetch(`/api/users/${user.id}/follow`, {
        method: action === "follow" ? "POST" : "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        setFollowingState(action === "follow");
      } else {
        console.error("Failed to follow/unfollow:", response.status);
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

      if (response.ok) {
        setConversationState(true);
        router.push(`/messages/${user.id}`);
      }
    } catch (error) {
      console.error("Message start failed:", error);
    }
  };

  const isOwnProfile = currentUserId === user.id;

  return (
    <div className="flex flex-col items-center text-center p-6 border-b border-gray-200 bg-white">
      <div className="w-24 h-24 rounded-full bg-sky-500 flex items-center justify-center text-white font-bold text-4xl overflow-hidden">
        {user.profilePicture ? (
          <Image
            src={user.profilePicture}
            alt={user.username}
            className="w-24 h-24 object-cover"
          />
        ) : (
          user.username?.[0]?.toUpperCase() || "U"
        )}
      </div>

      <h1 className="mt-4 text-2xl font-bold text-gray-900">
        {user.username}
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
              onClick={() => router.push("/settings/profile")}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-sm font-medium"
            >
              <Edit className="w-4 h-4" /> Edit Profile
            </button>
          </>
        ) : followingState ? (
          <button
            onClick={() => handleFollowToggle("unfollow")}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-sm font-medium"
          >
            <Check className="w-4 h-4" /> Following
          </button>
        ) : (
          <button
            onClick={() => handleFollowToggle("follow")}
            className="flex items-center gap-2 px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-full text-sm font-medium"
          >
            <UserPlus className="w-4 h-4" /> Follow
          </button>
        )}

        {!isOwnProfile && (
          <button
            onClick={handleMessage}
            disabled={conversationState}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
              conversationState
                ? "bg-gray-100 text-gray-600"
                : "bg-green-600 hover:bg-green-700 text-white"
            }`}
          >
            <MessageCircle className="w-4 h-4" />
            {conversationState ? "Has Conversation" : "Message"}
          </button>
        )}
      </div>
    </div>
  );
}
