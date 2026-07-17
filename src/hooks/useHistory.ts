"use client";

import { useState, useEffect } from "react";
import { StudySet, StudyMode } from "@/types/study";

export interface HistoryItem {
  id: string;
  date: string;
  mode: StudyMode;
  title: string;
  data: StudySet;
}

export function useHistory() {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("studyHelper_history");
      if (stored) setHistory(JSON.parse(stored));
    } catch (err) {
      console.error("Failed to load history", err);
    }
  }, []);

  const addHistory = (data: StudySet) => {
    setHistory(prev => {
      const newItem: HistoryItem = {
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        mode: data.mode as StudyMode,
        title: data.title,
        data,
      };
      const next = [newItem, ...prev].slice(0, 50); // Keep last 50
      localStorage.setItem("studyHelper_history", JSON.stringify(next));
      return next;
    });
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("studyHelper_history");
  };

  return {
    history,
    addHistory,
    clearHistory
  };
}
