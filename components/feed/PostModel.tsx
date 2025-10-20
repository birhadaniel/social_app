"use client";

import { useState } from "react";
import { X, Image as ImageIcon, Smile } from "lucide-react";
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
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg relative p-6">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Create Post
        </h2>

        {/* Content area */}
        <div className="flex items-start gap-3">
          {/* Avatar */}
          <img
            src="/default-avatar.png"
            alt="User Avatar"
            className="w-10 h-10 rounded-full object-cover border"
          />

          {/* Input area */}
          <div className="flex-1">
            <textarea
              placeholder="What's on your mind?"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full min-h-[100px] resize-none border-1 border-gray-200 bg-transparent text-gray-900  placeholder-gray-400 focus:outline-none text-[15px] p-3"
            />
          </div>
        </div>

        {/* Media upload / feeling icons */}
        <div className="flex items-center justify-between mt-4 border-t border-gray-200 pt-3">
          <div className="flex items-center gap-4 text-gray-500">
            <button className="hover:text-sky-600 transition" title="Add Photo">
              <ImageIcon className="w-5 h-5" />
            </button>
            <button className="hover:text-yellow-500 transition" title="Add Feeling">
              <Smile className="w-5 h-5" />
            </button>
          </div>

          <Button
            onClick={handleSubmit}
            className="!bg-sky-600 hover:bg-sky-500 text-white font-semibold rounded-full px-5 py-2"
          >
            Post
          </Button>
        </div>
      </div>
    </div>
  );
}
