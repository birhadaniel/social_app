"use client";

interface FeedTabsProps {
  activeTab: "forYou" | "following";
  setActiveTab: (tab: "forYou" | "following") => void;
}

export default function FeedTabs({ activeTab, setActiveTab }: FeedTabsProps) {
  return (
    <div className="flex justify-center gap-4">
      <button
        className={`px-4 py-2 rounded-lg font-semibold ${
          activeTab === "forYou"
            ? "bg-sky-600 text-white"
            : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        }`}
        onClick={() => setActiveTab("forYou")}
      >
        For You
      </button>
      <button
        className={`px-4 py-2 rounded-lg font-semibold ${
          activeTab === "following"
            ? "bg-sky-600 text-white"
            : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        }`}
        onClick={() => setActiveTab("following")}
      >
        Following
      </button>
    </div>
  );
}
