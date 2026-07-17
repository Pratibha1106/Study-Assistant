"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";

const TIPS = [
  "Space your study sessions over time for better retention.",
  "Test yourself before you feel ready.",
  "Try explaining the concept to someone else.",
  "Sleep is when memory consolidation happens.",
];

export function PremiumLoading({ mode }: { mode: string }) {
  const [tipIndex, setTipIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const tipInterval = setInterval(() => {
      setTipIndex((i) => (i + 1) % TIPS.length);
    }, 4000);
    return () => clearInterval(tipInterval);
  }, []);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((p) => {
        if (p >= 90) return p;
        return p + Math.random() * 10;
      });
    }, 500);
    return () => clearInterval(progressInterval);
  }, []);

  return (
    <div className="glass rounded-3xl p-12 flex flex-col items-center justify-center text-center min-h-[400px]">
      <motion.div
        animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        className="mb-8 p-4 rounded-full bg-blue-500/10 text-blue-400"
      >
        <Sparkles className="h-10 w-10" />
      </motion.div>
      
      <h3 className="text-xl font-bold text-white mb-2 font-display" aria-live="polite">
        AI is thinking...
      </h3>
      <p className="text-gray-400 mb-8 max-w-sm">
        {mode === "flashcards" && "Creating interactive flashcards from your notes..."}
        {mode === "quiz" && "Generating a multiple-choice quiz..."}
        {mode === "summary" && "Condensing your notes into a comprehensive summary..."}
        {mode === "revision" && "Extracting key bullet points for quick revision..."}
        {mode === "cheatsheet" && "Formatting a one-page cheat sheet..."}
        {mode === "mindmap" && "Structuring a visual mind map of concepts..."}
        {mode === "questions" && "Predicting likely exam questions..."}
        {mode === "concepts" && "Extracting key terms and definitions..."}
        {!mode && "Analyzing your notes..."}
        <br/><span className="text-sm mt-2 inline-block text-gray-500">This usually takes 5-10 seconds.</span>
      </p>

      {/* Progress Bar */}
      <div 
        role="progressbar" 
        aria-valuemin={0} 
        aria-valuemax={100} 
        aria-valuenow={Math.round(progress)}
        className="w-full max-w-md h-2 bg-white/5 rounded-full overflow-hidden mb-12"
      >
        <motion.div 
          className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
          transition={{ ease: "easeOut" }}
        />
      </div>

      {/* Rotating Tips */}
      <div className="h-12 flex items-center justify-center overflow-hidden">
        <motion.p
          key={tipIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="text-sm text-purple-400 font-medium flex items-center gap-2"
        >
          <span className="bg-purple-500/20 px-2 py-1 rounded text-xs uppercase tracking-wider">Tip</span>
          {TIPS[tipIndex]}
        </motion.p>
      </div>
    </div>
  );
}
