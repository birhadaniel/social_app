"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Image as ImageIcon, Video, X } from "lucide-react";
import { useUser } from "@/hooks/useUser";
import { useAuth } from "@/hooks/useAuth";

interface PostModalProps {
  onClose: () => void;
  onPost: (newPost:{content: string, mediaUrls?: string[] }) => void;
}

export default function PostModal({ onClose, onPost }: PostModalProps) {
  const [content, setContent] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [mediaUrls, setMediaUrls] = useState<string[]>([]);
  const [preview, setPreview] = useState<string | null>(null);

   const { userId, loading: authLoading } = useAuth();

   const isUserIdReady = typeof userId === 'number';
  const { user, error: userError } = useUser(isUserIdReady ? userId : 0);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
       setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleSubmit = async () => {
    if (!content.trim()) return;

    let uploadedUrl: string | undefined;

    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        uploadedUrl = data.url;
      } catch (error) {
        console.error("Upload failed:", error);
      }
    }

    const newPost = {
      content,
      mediaUrls: uploadedUrl ? [uploadedUrl] : [],
    };

    onPost(newPost);
    setContent("");
    setFile(null);
    setMediaUrls([]);
    setPreview(null);
    onClose();
  };

    if (authLoading || !isUserIdReady || userError) {
    return (
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
        <p className="text-white">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
        <p className="text-white">User not found or not logged in.</p>
      </div>
    );
  }


  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white/90  rounded-2xl shadow-lg w-full max-w-md max-h-[90vh] overflow-y-auto p-4">
        <div className="flex items-center space-x-3 mb-4 sticky top-0 bg-white/90  z-10">
          <Image
            src={user.avatar ?? '/images/default-avatar.png'} 
            alt={user.username ?? 'User'}
            width={40}
            height={40}
            className="rounded-full"
          />
          <div>
            <p className="font-semibold text-gray-900 ">
              {user.username}
            </p>
            <p className="text-xs text-gray-500">Public</p>
          </div>
          <button
            onClick={onClose}
            className="ml-auto text-gray-400 hover:text-gray-600 "
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input area */}
        <textarea
          placeholder="What's on your mind"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full p-3 border border-gray-200  rounded-lg mb-3 bg-transparent focus:outline-none resize-none text-gray-900  placeholder-gray-400 "
        />

        {/* Preview */}
        {preview && (
          <div className="mb-3">
            {file?.type.startsWith("video/") ? (
              <video src={preview} controls className="w-full rounded-lg" />
            ) : (
              <Image
                src={preview}
                alt="Preview"
                width={500}
                height={500}
                unoptimized
                className="w-full rounded-lg object-cover"
              />
            )}
          </div>
        )}

        {/* Add media */}
        <div className="flex items-center justify-between border border-gray-200  rounded-lg px-3 py-2 mb-4 bg-transparent">
          <p className="text-sm text-gray-500">Add to your post</p>
          <div className="flex space-x-4">
            <label className="cursor-pointer text-sky-600 hover:text-sky-800">
              <ImageIcon className="w-5 h-5" />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>
            <label className="cursor-pointer text-sky-600 hover:text-sky-800">
              <Video className="w-5 h-5" />
              <input
                type="file"
                accept="video/*"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex space-x-2">
          <button
            onClick={onClose}
            className="flex-1 !bg-gray-200  hover:bg-gray-300  text-gray-700  font-semibold py-2 rounded-lg cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 !bg-sky-700 hover:bg-sky-600 text-white font-semibold py-2 rounded-lg cursor-pointer"
          >
            Post
          </button>
        </div>
      </div>
    </div>
  );
}
