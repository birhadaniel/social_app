"use client";

interface FeedTabsProps {
  activeTab: "forYou" | "following";
  setActiveTab: (tab: "forYou" | "following") => void;
}

export default function FeedTabs({ activeTab, setActiveTab }: FeedTabsProps) {
  return (
    <div className="flex justify-center gap-4">
      <button
        className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
          activeTab === "forYou"
            ? "!bg-sky-600 text-white shadow-sm"
            : "!bg-gray-200 text-gray-800 hover:bg-gray-300"
        }`}
        onClick={() => setActiveTab("forYou")}
      >
        For You
      </button>
      <button
        className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
          activeTab === "following"
            ? "!bg-sky-600 text-white shadow-sm"
            : "!bg-gray-200 text-gray-800 hover:bg-gray-300"
        }`}
        onClick={() => setActiveTab("following")}
      >
        Following
      </button>
    </div>
  );
}
