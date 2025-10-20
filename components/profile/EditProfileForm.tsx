"use client";

import { useState } from "react";
import Image from "next/image";

export interface EditableUser {
  id: number;
  username: string;
  bio?: string;
  avatar: string;
}

interface EditProfileFormProps {
  initial: EditableUser;
  onSave: (u: EditableUser) => Promise<void>;
  onCancel?: () => void;
}

export default function EditProfileForm({
  initial,
  onSave,
  onCancel,
}: EditProfileFormProps) {
  const [username, setUsername] = useState(initial.username);
  const [bio, setBio] = useState(initial.bio ?? "");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSave = async () => {
    setLoading(true);
    setMessage(null);
    try {
      await onSave({ ...initial, username, bio });
      setMessage("Profile updated successfully!");
    } catch (error) {
      setMessage("Error updating profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 max-w-md mx-auto space-y-4 shadow-sm">
      <div className="flex items-center gap-4">
        <Image
          src={initial.avatar}
          alt="Avatar"
          width={72}
          height={72}
          className="rounded-full"
        />
        <span className="text-sm text-gray-600">Profile photo</span>
      </div>

      <div className="grid gap-2">
        <label className="text-sm text-gray-600">Username</label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-sky-500"
          disabled={loading}
        />
      </div>

      <div className="grid gap-2">
        <label className="text-sm text-gray-600">Bio</label>
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          rows={3}
          className="border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-sky-500 resize-none"
          disabled={loading}
        />
      </div>

      {message && (
        <p
          className={`text-sm ${
            message.includes("successfully") ? "text-green-600" : "text-red-500"
          }`}
        >
          {message}
        </p>
      )}

      <div className="flex gap-2">
        <button
          onClick={onCancel}
          className="flex-1 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold"
          disabled={loading}
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          className="flex-1 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-semibold"
          disabled={loading}
        >
          {loading ? "Saving..." : "Save"}
        </button>
      </div>
    </div>
  );
}
