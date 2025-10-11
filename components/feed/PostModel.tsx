"use client";

import { useState } from "react";
import { X } from "lucide-react";
import Button from "@/components/ui/Button";

interface PostModalProps {
  onClose: () => void;
  onPost: (content: string, mediaUrls?: string[]) => void;
}

export default function PostModal({ onClose, onPost }: PostModalProps) {
  const [content, setContent] = useState("");
  const [mediaUrls, setMediaUrls] = useState<string[]>([]);

  const handleSubmit = () => {
    if (!content.trim() && mediaUrls.length === 0) return;
    onPost(content, mediaUrls);
    setContent("");
    setMediaUrls([]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 w-full max-w-md relative">
        <button
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 dark:hover:text-white"
          onClick={onClose}
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Create Post</h2>
        <textarea
          placeholder="What's on your mind?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full p-3 border rounded-lg bg-gray-50 dark:bg-gray-800 border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-sky-500 text-gray-900 dark:text-gray-200"
        />

        <div className="flex justify-end mt-4 gap-2">
          <Button onClick={handleSubmit} className="bg-sky-600 hover:bg-sky-500 text-white">
            Post
          </Button>
        </div>
      </div>
    </div>
  );
}
