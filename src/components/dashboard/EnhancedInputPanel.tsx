"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, UploadCloud, FileText, File, Mic, 
  RotateCcw, RotateCw, Trash2, Layers, CheckSquare, 
  FileEdit, Map, AlertCircle, FileKey, Lightbulb, Zap
} from "lucide-react";
import { StudyMode } from "@/types/study";
import { cn } from "@/lib/utils";
import { SampleTopics } from "./SampleTopics";

const MAX_CHARS = 10000;

const ACTION_CARDS = [
  { id: "flashcards", label: "Flashcards", desc: "Interactive flip cards", icon: Layers, color: "from-blue-500 to-blue-600", active: true },
  { id: "quiz", label: "Quiz", desc: "Multiple choice test", icon: CheckSquare, color: "from-emerald-500 to-emerald-600", active: true },
  { id: "summary", label: "Summary", desc: "Condense long notes", icon: FileText, color: "from-purple-500 to-purple-600", active: false },
  { id: "revision", label: "Revision Notes", desc: "Bullet points for review", icon: FileEdit, color: "from-amber-500 to-amber-600", active: false },
  { id: "mindmap", label: "Mind Map", desc: "Visual concept map", icon: Map, color: "from-pink-500 to-pink-600", active: false },
  { id: "questions", label: "Important Qs", desc: "Predict exam questions", icon: AlertCircle, color: "from-red-500 to-red-600", active: false },
  { id: "cheatsheet", label: "Cheat Sheet", desc: "One-page quick reference", icon: FileKey, color: "from-cyan-500 to-cyan-600", active: false },
  { id: "concepts", label: "Key Concepts", desc: "Extract main ideas", icon: Lightbulb, color: "from-indigo-500 to-indigo-600", active: false },
];

export function EnhancedInputPanel({
  mode,
  onModeChange,
  onGenerate,
  loading,
}: {
  mode: StudyMode;
  onModeChange: (m: StudyMode) => void;
  onGenerate: (text: string, m: StudyMode) => void;
  loading: boolean;
}) {
  const [text, setText] = useState("");
  const [toast, setToast] = useState("");

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const readTime = Math.ceil(words / 200);
  const estItems = Math.max(0, Math.ceil(words / 50));

  function handleActionClick(actionId: string) {
    onModeChange(actionId as StudyMode);
    if (text.trim()) {
      onGenerate(text, actionId as StudyMode);
    } else {
      setToast("Please enter some notes first!");
      setTimeout(() => setToast(""), 3000);
    }
  }

  return (
    <section aria-labelledby="input-panel-heading" className="space-y-6">
      <h2 id="input-panel-heading" className="sr-only">Study Input Panel</h2>
      
      <SampleTopics onSelect={(notes) => setText(notes)} />

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 glass px-6 py-3 rounded-full flex items-center gap-2 border-amber-500/50 shadow-lg shadow-amber-500/20"
          >
            <Zap aria-hidden="true" className="h-4 w-4 text-amber-500" />
            <span className="text-white text-sm font-medium">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="glass rounded-3xl p-1 relative overflow-hidden group transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <div className="relative rounded-[20px] bg-[#0B1220]/80 p-6 flex flex-col gap-4">
          {/* Header Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 flex-wrap" role="group" aria-label="Input options">
              <button aria-label="Upload document" className="focus-ring flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 text-sm transition-colors" type="button">
                <UploadCloud aria-hidden="true" className="h-4 w-4" /> Upload
              </button>
              <button aria-label="Upload PDF" className="focus-ring flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 text-sm transition-colors" type="button">
                <FileText aria-hidden="true" className="h-4 w-4" /> PDF
              </button>
              <button aria-label="Voice input" className="focus-ring flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 text-sm transition-colors" type="button">
                <Mic aria-hidden="true" className="h-4 w-4" /> Voice
              </button>
            </div>
            
            <div className="flex items-center gap-2 text-gray-400">
              <button aria-label="Clear text" onClick={() => setText("")} className="focus-ring p-1.5 hover:text-white hover:bg-white/5 rounded-lg transition-colors"><Trash2 aria-hidden="true" className="h-4 w-4" /></button>
            </div>
          </div>

          <label htmlFor="study-notes" className="sr-only">Paste your notes here</label>
          <textarea
            id="study-notes"
            value={text}
            onChange={(e) => setText(e.target.value.slice(0, MAX_CHARS))}
            placeholder="Paste your lecture notes, textbook chapters, or describe a topic here..."
            className="focus-ring w-full resize-none bg-transparent text-lg text-white placeholder-gray-500 focus:outline-none min-h-[160px] font-sans"
            aria-describedby="text-stats"
          />

          {/* Footer Stats */}
          <div id="text-stats" className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 mt-2" aria-live="polite">
            <div className="flex items-center gap-6 text-xs text-gray-400 font-mono">
              <span className="flex items-center gap-1"><span className="text-blue-400">{text.length}</span> / {MAX_CHARS} chars</span>
              <span><span className="text-purple-400">{words}</span> words</span>
              <span><span className="text-emerald-400">{readTime}m</span> read</span>
              <span>~<span className="text-amber-400">{estItems}</span> items</span>
            </div>
            {text && <span className="text-xs text-emerald-500 animate-pulse flex items-center gap-1" role="status">Draft saved</span>}
          </div>
        </div>
      </div>

      <fieldset>
        <legend className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4 px-1">What would you like to generate?</legend>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {ACTION_CARDS.map((action, i) => (
            <motion.button
              key={action.id}
              onClick={() => handleActionClick(action.id)}
              disabled={loading}
              aria-label={`Generate ${action.label}`}
              className={cn(
                "focus-ring relative text-left p-4 rounded-2xl border transition-all duration-300 overflow-hidden group",
                action.active ? "border-white/10 glass-hover cursor-pointer" : "border-white/5 bg-white/5 opacity-60 cursor-not-allowed"
              )}
              whileHover={action.active ? { y: -2, scale: 1.02 } : {}}
              whileTap={action.active ? { scale: 0.98 } : {}}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              {loading && mode === action.id && action.active && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-sm z-20">
                  <Sparkles aria-hidden="true" className="h-6 w-6 text-white animate-spin" />
                  <span className="sr-only">Generating...</span>
                </div>
              )}
              
              <div className={cn(
                "h-10 w-10 rounded-xl mb-3 flex items-center justify-center bg-gradient-to-br shadow-lg",
                action.color
              )} aria-hidden="true">
                <action.icon className="h-5 w-5 text-white" />
              </div>
              <div className="font-bold text-white mb-1">{action.label}</div>
              <div className="text-xs text-gray-400 line-clamp-1">{action.desc}</div>
              
              {/* Ripple / Glow effect */}
              {action.active && (
                <div className={cn(
                  "absolute -bottom-10 -right-10 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity bg-gradient-to-br",
                  action.color
                )} aria-hidden="true" />
              )}
            </motion.button>
          ))}
        </div>
      </fieldset>
    </section>
  );
}
