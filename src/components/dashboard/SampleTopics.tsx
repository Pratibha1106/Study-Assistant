"use client";

import { useState } from "react";
import { Search, Clock, Star, BookOpen } from "lucide-react";
import { SAMPLE_TOPICS, TopicCategory, SampleTopic } from "@/lib/sampleTopics";
import { useTopics } from "@/hooks/useTopics";
import { motion, AnimatePresence } from "framer-motion";

export function SampleTopics({ onSelect }: { onSelect: (text: string, title: string) => void }) {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"all" | "recent" | "favorites">("all");
  const { recentTopics, favoriteTopics, toggleFavorite, addRecent } = useTopics();

  const handleSelect = (topic: SampleTopic) => {
    addRecent(topic);
    onSelect(topic.notes, topic.name);
  };

  const filteredCategories = SAMPLE_TOPICS.map(cat => ({
    ...cat,
    topics: cat.topics.filter(t => t.name.toLowerCase().includes(search.toLowerCase()))
  })).filter(cat => cat.topics.length > 0);

  return (
    <div className="glass rounded-3xl p-6 relative overflow-hidden flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <BookOpen className="text-blue-400 h-5 w-5" /> Quick Start Topics
        </h2>
        
        <div className="flex items-center gap-2 bg-black/20 p-1 rounded-xl">
          <button 
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${tab === "all" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white"}`}
            onClick={() => setTab("all")}
          >
            All
          </button>
          <button 
            className={`px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1 transition-colors ${tab === "recent" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white"}`}
            onClick={() => setTab("recent")}
          >
            <Clock className="h-3.5 w-3.5" /> Recent
          </button>
          <button 
            className={`px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1 transition-colors ${tab === "favorites" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white"}`}
            onClick={() => setTab("favorites")}
          >
            <Star className="h-3.5 w-3.5" /> Favorites
          </button>
        </div>
      </div>

      {tab === "all" && (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search B.Tech CS topics (e.g. DBMS, Python, Deadlock)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-black/20 border border-white/5 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
          />
        </div>
      )}

      <div className="mt-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
        <AnimatePresence mode="popLayout">
          {tab === "all" && filteredCategories.map((cat, i) => (
            <motion.div 
              key={cat.category}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-6 last:mb-0"
            >
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">{cat.category}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.topics.map(topic => {
                  const isFav = favoriteTopics.some(t => t.name === topic.name);
                  return (
                    <div key={topic.name} className="group relative flex items-center">
                      <button
                        onClick={() => handleSelect(topic)}
                        className="bg-white/5 hover:bg-white/10 border border-white/5 text-gray-200 px-3 py-2 rounded-lg text-sm transition-colors"
                      >
                        {topic.name}
                      </button>
                      <button
                        onClick={() => toggleFavorite(topic)}
                        className={`absolute -right-2 -top-2 p-1 rounded-full bg-[#0B1220] border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity ${isFav ? 'opacity-100 text-yellow-400' : 'text-gray-500 hover:text-yellow-400'}`}
                      >
                        <Star className="h-3 w-3" fill={isFav ? "currentColor" : "none"} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
          
          {tab === "all" && filteredCategories.length === 0 && (
            <div className="text-center py-8 text-gray-500">No topics found matching "{search}"</div>
          )}

          {tab === "recent" && (
            <div className="flex flex-wrap gap-2">
              {recentTopics.length === 0 ? (
                <div className="text-center py-8 text-gray-500 w-full">No recent topics yet.</div>
              ) : (
                recentTopics.map(topic => (
                  <button
                    key={`recent-${topic.name}`}
                    onClick={() => handleSelect(topic)}
                    className="bg-white/5 hover:bg-white/10 border border-white/5 text-gray-200 px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2"
                  >
                    <Clock className="h-3 w-3 text-gray-500" />
                    {topic.name}
                  </button>
                ))
              )}
            </div>
          )}

          {tab === "favorites" && (
            <div className="flex flex-wrap gap-2">
              {favoriteTopics.length === 0 ? (
                <div className="text-center py-8 text-gray-500 w-full">No favorite topics yet. Click the star on any topic to save it here.</div>
              ) : (
                favoriteTopics.map(topic => (
                  <div key={`fav-${topic.name}`} className="group relative flex items-center">
                    <button
                      onClick={() => handleSelect(topic)}
                      className="bg-white/5 hover:bg-white/10 border border-white/5 text-gray-200 px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2"
                    >
                      <Star className="h-3 w-3 text-yellow-400" fill="currentColor" />
                      {topic.name}
                    </button>
                    <button
                      onClick={() => toggleFavorite(topic)}
                      className="absolute -right-2 -top-2 p-1 rounded-full bg-[#0B1220] border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity text-gray-500 hover:text-red-400"
                    >
                      ×
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
