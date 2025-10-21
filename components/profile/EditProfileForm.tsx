"use client";

import { useState } from "react";
import Image from "next/image";

export interface EditableUser {
  id: number;
  name: string;
  bio?: string;
  avatar: string;
}

interface EditProfileFormProps {
  initial: EditableUser;
  onSave: (user: EditableUser) => Promise<void> | void;
  onCancel?: () => void;
}

export default function EditProfileForm({
  initial,
  onSave,
  onCancel,
}: EditProfileFormProps) {
  const [name, setName] = useState(initial.name);
  const [bio, setBio] = useState(initial.bio ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSave = async () => {
    if (!name.trim()) {
      setError("Name cannot be empty");
      return;
    }
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      await onSave({ 
        id: initial.id,
        name: name.trim(),
        bio: bio.trim(),
        avatar: initial.avatar,
      });
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 space-y-6 transition-all">
      <h2 className="text-lg font-semibold text-gray-900">Profile Information</h2>
      <div className="flex items-center gap-4">
        <div className="relative w-20 h-20">
          <Image
            src={initial.avatar || "/images/default-avatar.png"}
            alt="Profile Avatar"
            fill
            className="rounded-full object-cover border border-gray-300"
          />
        </div>
        <span className="text-sm text-gray-500">
          Profile photo 
        </span>
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium text-gray-700">Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-sky-500 text-gray-900"
          disabled={loading}
          placeholder="Enter your Name"
        />
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium text-gray-700">Bio</label>
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-sky-500 resize-none text-gray-900"
          disabled={loading}
          placeholder="Write something about yourself..."
        />
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}
      {success && <p className="text-green-600 text-sm">Profile updated successfully!</p>}

      <div className="flex gap-3 pt-3">
        <button
          onClick={onCancel}
          className="flex-1 px-4 py-2 rounded-lg !bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold transition-colors"
          disabled={loading}
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          className="flex-1 px-4 py-2 rounded-lg !bg-sky-600 hover:bg-sky-500 text-white font-semibold transition-colors disabled:opacity-70"
          disabled={loading}
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
