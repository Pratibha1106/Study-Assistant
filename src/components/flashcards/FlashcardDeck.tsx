"use client";

import { useMemo, useState } from "react";
import { Shuffle, Filter, PlayCircle } from "lucide-react";
import { FlashcardSet } from "@/types/study";
import { Flashcard } from "@/components/flashcards/Flashcard";
import { motion, AnimatePresence } from "framer-motion";

type CardStatus = "known" | "learning";

export function FlashcardDeck({ set }: { set: FlashcardSet }) {
  const [statuses, setStatuses] = useState<Record<string, CardStatus>>({});
  const [order, setOrder] = useState(() => set.cards.map((c) => c.id));
  const [reviewOnly, setReviewOnly] = useState(false);

  const cardsById = useMemo(() => Object.fromEntries(set.cards.map((c) => [c.id, c])), [set.cards]);
  const visibleIds = reviewOnly ? order.filter((id) => statuses[id] !== "known") : order;

  const knownCount = Object.values(statuses).filter((s) => s === "known").length;
  const learningCount = Object.values(statuses).filter((s) => s === "learning").length;
  const total = set.cards.length;
  const progressPercent = Math.round((knownCount / total) * 100) || 0;

  function shuffle() {
    setOrder((prev) => {
      const next = [...prev];
      for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
      }
      return next;
    });
  }

  return (
    <section aria-labelledby="deck-heading" className="space-y-8">
      {/* Deck Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl p-6 flex flex-col sm:flex-row justify-between gap-6"
      >
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h2 id="deck-heading" className="text-2xl font-bold text-white font-display">{set.title}</h2>
            <span className="px-2 py-1 rounded-md bg-blue-500/20 text-blue-400 text-xs font-bold uppercase">
              {total} Cards
            </span>
          </div>
          
          <div className="flex flex-wrap items-center gap-4 text-sm font-medium" role="group" aria-label="Deck Progress">
            <span className="text-emerald-400 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true"/> {knownCount} Mastered</span>
            <span className="text-amber-400 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400" aria-hidden="true"/> {learningCount} Learning</span>
          </div>

          <div className="mt-4 flex items-center gap-4" aria-hidden="true">
            <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-blue-500 to-emerald-400"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <span className="text-white font-bold text-sm">{progressPercent}%</span>
          </div>
        </div>

        <div className="flex flex-row sm:flex-col justify-center gap-2">
          <button 
            onClick={shuffle}
            aria-label="Shuffle Deck"
            className="focus-ring flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-colors text-sm font-semibold"
          >
            <Shuffle aria-hidden="true" size={16} /> Shuffle Deck
          </button>
          <button
            onClick={() => setReviewOnly((v) => !v)}
            disabled={learningCount === 0 && !reviewOnly}
            aria-label={reviewOnly ? "Stop reviewing weak cards" : "Review weak cards only"}
            className={`focus-ring flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-xl transition-colors text-sm font-semibold ${
              reviewOnly 
                ? "bg-amber-500 text-white shadow-lg shadow-amber-500/20" 
                : "bg-white/5 hover:bg-white/10 text-white"
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <Filter aria-hidden="true" size={16} /> {reviewOnly ? "Reviewing Weak" : "Filter Weak"}
          </button>
        </div>
      </motion.div>

      {/* Grid */}
      <AnimatePresence mode="popLayout">
        {visibleIds.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="glass rounded-3xl p-16 text-center flex flex-col items-center justify-center"
            role="status"
            aria-live="polite"
          >
            <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-6" aria-hidden="true">
              <PlayCircle className="h-10 w-10" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">You're all caught up!</h3>
            <p className="text-gray-400 max-w-sm">
              You've mastered all the cards in this set. Take a break or start a new topic.
            </p>
          </motion.div>
        ) : (
          <motion.div layout className="grid grid-cols-1 gap-x-10 gap-y-12 pt-4 sm:grid-cols-2 lg:grid-cols-3" role="list">
            {visibleIds.map((id, i) => (
              <motion.div
                key={id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: i * 0.05 }}
                role="listitem"
              >
                <div className="sr-only" aria-live="polite">Card {i + 1} of {visibleIds.length}</div>
                <Flashcard
                  card={cardsById[id]}
                  index={i}
                  status={statuses[id]}
                  onMark={(status) => setStatuses((prev) => ({ ...prev, [id]: status }))}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
