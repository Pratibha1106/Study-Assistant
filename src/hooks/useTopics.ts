"use client";

import { useState, useEffect } from "react";
import { SampleTopic } from "@/lib/sampleTopics";

export function useTopics() {
  const [recentTopics, setRecentTopics] = useState<SampleTopic[]>([]);
  const [favoriteTopics, setFavoriteTopics] = useState<SampleTopic[]>([]);

  useEffect(() => {
    try {
      const storedRecent = localStorage.getItem("studyHelper_recentTopics");
      if (storedRecent) setRecentTopics(JSON.parse(storedRecent));

      const storedFav = localStorage.getItem("studyHelper_favoriteTopics");
      if (storedFav) setFavoriteTopics(JSON.parse(storedFav));
    } catch (err) {
      console.error("Failed to load topics from local storage", err);
    }
  }, []);

  const toggleFavorite = (topic: SampleTopic) => {
    setFavoriteTopics(prev => {
      const isFav = prev.some(t => t.name === topic.name);
      const next = isFav 
        ? prev.filter(t => t.name !== topic.name)
        : [...prev, topic];
      localStorage.setItem("studyHelper_favoriteTopics", JSON.stringify(next));
      return next;
    });
  };

  const addRecent = (topic: SampleTopic) => {
    setRecentTopics(prev => {
      const filtered = prev.filter(t => t.name !== topic.name);
      const next = [topic, ...filtered].slice(0, 10);
      localStorage.setItem("studyHelper_recentTopics", JSON.stringify(next));
      return next;
    });
  };

  return {
    recentTopics,
    favoriteTopics,
    toggleFavorite,
    addRecent
  };
}
