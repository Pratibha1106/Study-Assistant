"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, RotateCcw, X, Bookmark, Share2, Maximize2 } from "lucide-react";
import { Flashcard as FlashcardType } from "@/types/study";
import { cn } from "@/lib/utils";

export function Flashcard({
  card,
  index,
  status,
  onMark,
}: {
  card: FlashcardType;
  index: number;
  status?: "known" | "learning";
  onMark: (status: "known" | "learning") => void;
}) {
  const [flipped, setFlipped] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setFlipped(!flipped);
    }
  };

  return (
    <article aria-label={`Flashcard ${index + 1}`} className="relative min-h-[16rem] h-auto perspective-1000 w-full group mb-12">
      <div className="sr-only" aria-live="polite">
        {flipped ? `Back of card: ${card.back}` : `Front of card: ${card.front}`}
      </div>
      <motion.div
        role="button"
        tabIndex={0}
        aria-expanded={flipped}
        onKeyDown={handleKeyDown}
        className="focus-ring relative w-full h-full preserve-3d cursor-pointer rounded-3xl grid"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        onClick={() => setFlipped(!flipped)}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragEnd={(e, { offset, velocity }) => {
          if (offset.x > 100) onMark("known");
          else if (offset.x < -100) onMark("learning");
        }}
      >
        {/* Front */}
        <div className="[grid-area:1/1] w-full backface-hidden glass rounded-3xl p-6 md:p-8 flex flex-col justify-between border-t border-white/20 shadow-xl group-hover:shadow-blue-500/20 transition-all" aria-hidden={flipped}>
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-50 rounded-t-3xl" />
          
          <div className="flex justify-between items-start">
            <span className="px-3 py-1 bg-white/10 text-blue-400 text-xs font-bold uppercase tracking-wider rounded-full backdrop-blur-md">
              {card.topic}
            </span>
            <div className="flex gap-2">
              <button 
                onClick={(e) => { e.stopPropagation(); setBookmarked(!bookmarked); }}
                aria-label={bookmarked ? "Remove bookmark" : "Add bookmark"}
                className={cn("focus-ring p-1.5 rounded-lg transition-colors", bookmarked ? "text-amber-400 bg-amber-400/10" : "text-gray-400 hover:text-white hover:bg-white/10")}
              >
                <Bookmark aria-hidden="true" className="h-4 w-4" fill={bookmarked ? "currentColor" : "none"} />
              </button>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center my-10">
            <h3 className="text-2xl md:text-3xl font-bold text-center text-white leading-tight px-4 font-display">
              {card.front}
            </h3>
          </div>

          <div className="flex justify-between items-center text-gray-500 text-xs uppercase tracking-widest font-semibold" aria-hidden="true">
            <span>Swipe for action</span>
            <span className="flex items-center gap-1 animate-pulse text-blue-400"><RotateCcw size={12}/> Tap to flip</span>
          </div>
        </div>

        {/* Back */}
        <div className="[grid-area:1/1] w-full backface-hidden rotate-y-180 glass rounded-3xl p-6 md:p-8 flex flex-col justify-between border-t border-emerald-500/30 shadow-xl shadow-emerald-500/10 bg-emerald-500/5" aria-hidden={!flipped}>
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 opacity-80 rounded-t-3xl" />
          
          <div className="flex justify-between items-start mb-6">
            <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider rounded-full">
              Answer
            </span>
            <div className="flex gap-2">
              <button onClick={(e) => e.stopPropagation()} aria-label="Share card" className="focus-ring p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10">
                <Share2 aria-hidden="true" className="h-4 w-4" />
              </button>
              <button onClick={(e) => e.stopPropagation()} aria-label="Expand card" className="focus-ring p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10">
                <Maximize2 aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-center my-2">
            <p className="text-lg md:text-xl font-medium text-white text-left leading-relaxed break-words whitespace-pre-wrap">
              {card.back}
            </p>
          </div>

          <div className="flex justify-between items-center text-gray-500 text-xs uppercase tracking-widest font-semibold mt-8" aria-hidden="true">
            <span>Score yourself</span>
          </div>
        </div>
      </motion.div>

      {/* Floating Action Buttons */}
      <AnimatePresence>
        {flipped && (
          <motion.div 
            className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 z-10"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            <button
              onClick={() => onMark("learning")}
              aria-label="Mark as still learning"
              className={cn(
                "focus-ring flex items-center gap-2 px-4 py-2 rounded-full font-bold shadow-lg transition-transform hover:scale-105",
                status === "learning" ? "bg-amber-500 text-white shadow-amber-500/40" : "bg-[#0B1220] border border-white/10 text-gray-300 hover:text-amber-500"
              )}
            >
              <X aria-hidden="true" size={16} /> Again
            </button>
            <button
              onClick={() => onMark("known")}
              aria-label="Mark as known"
              className={cn(
                "focus-ring flex items-center gap-2 px-4 py-2 rounded-full font-bold shadow-lg transition-transform hover:scale-105",
                status === "known" ? "bg-emerald-500 text-white shadow-emerald-500/40" : "bg-[#0B1220] border border-white/10 text-gray-300 hover:text-emerald-500"
              )}
            >
              <Check aria-hidden="true" size={16} /> Got it
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
