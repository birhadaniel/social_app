"use client";

import { useEffect } from "react";
import Sidebar from "@/components/ui/Sidebar";
import BottomNav from "@/components/ui/BottomNav";
import EditProfileForm, {
  EditableUser,
} from "@/components/profile/EditProfileForm";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useUser } from "@/hooks/useUser";
import { updateUser } from "@/lib/api";
import { useUserStore } from "@/lib/UserStore";

export default function EditProfilePage() {
  const router = useRouter();
  const { userId, loading: authLoading } = useAuth();

  const { user, error } = useUser(userId || 0);
  const { setUser } = useUserStore();

  useEffect(() => {
    if (user) setUser(user);
  }, [user, setUser]);

  const handleSave = async (updated: EditableUser) => {
    if (!userId) {
      console.error("No valid user ID available");
      return;
    }
    try {
      await updateUser(userId, {
        username: updated.username,
        bio: updated.bio,
      });
      router.push(`/profile/${userId}`);
    } catch (err) {
      console.error("Failed to update profile:", err);
    }
  };

  if (authLoading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  if (!user)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p>No user data found</p>
      </div>
    );

  const current: EditableUser = {
    id: user.id,
    username: user.username,
    bio: user.bio || "",
    avatar: user.avatar || "/images/default-avatar.png",
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Sidebar />
      <main className="sm:ml-60 flex justify-center">
        <div className="w-full max-w-2xl px-4 pt-6 pb-20">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Edit Profile
          </h1>
          <EditProfileForm
            initial={current}
            onSave={handleSave}
            onCancel={() => router.back()}
          />
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
