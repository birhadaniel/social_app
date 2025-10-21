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

interface EditProfilePageProps {
  params: { id: string };
}
export default function EditProfilePage({ params }: EditProfilePageProps) {
  const router = useRouter();
  const { userId, loading: authLoading } = useAuth();
  const { setUser, updateUser: updateStoreUser } = useUserStore();

  const userNumericId = Number(params.id);
  const { user, error: userError } = useUser(userNumericId);

  useEffect(() => {
    if (user && typeof user.id === "number") {
      setUser(user);
    }
  }, [user, setUser]);

   const isOwnProfile = userId === userNumericId;

  if (authLoading) return <p>Loading authentication...</p>;
  if (!userId) return <p className="text-red-500">Please log in to edit your profile</p>;
  if (userError) return <p className="text-red-500">{userError}</p>;
  if (!user) return <p>Loading user data...</p>;
  if (!isOwnProfile)
    return <p className="text-red-500">You can only edit your own profile.</p>;

  const current: EditableUser = {
    id: user.id,
    name: user.username,
    bio: user.bio ?? "",
    avatar: user.avatar ?? "/images/default-avatar.png",
  };


  const handleSave = async (updated: EditableUser) => {
    try {
      await updateUser(updated.id, {
        name: updated.name,
        bio: updated.bio,
      });

      updateStoreUser(String(updated.id), {
        id: updated.id,
        name: updated.name,
        bio: updated.bio,
        avatar: updated.avatar,
      });

      router.push(`/profile/${updated.id}`);
    } catch (err) {
      console.error("Failed to update profile:", err);
    }
  };

  const handleCancel = () => {
    router.push(`/profile/${userNumericId}`);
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
            onCancel={handleCancel}
          />
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
