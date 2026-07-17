"use client";

import { Check, X, Tag, Zap } from "lucide-react";
import { QuizQuestion as QuizQuestionType } from "@/types/study";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function QuizQuestionCard({
  question,
  index,
  selected,
  revealed,
  onSelect,
}: {
  question: QuizQuestionType;
  index: number;
  selected: number | null;
  revealed: boolean;
  onSelect: (optionIndex: number) => void;
}) {
  const isWrongAnswer = revealed && selected !== null && question.options[selected] !== question.correctAnswer;

  return (
    <motion.div 
      className="glass rounded-3xl p-6 border-l-4 border-l-blue-500/50 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={isWrongAnswer ? { x: [-10, 10, -10, 10, 0] } : { opacity: 1, y: 0 }}
      transition={{ duration: isWrongAnswer ? 0.4 : 0.5 }}
      role="group"
      aria-labelledby={`question-${index}-heading`}
    >
      <div className="absolute top-4 right-4 flex gap-2">
        <div className="flex items-center gap-1 px-2 py-1 rounded bg-white/5 text-gray-400 text-xs font-medium border border-white/5">
          <Tag size={12} /> {question.topic}
        </div>
        <div className={cn(
          "flex items-center gap-1 px-2 py-1 rounded text-xs font-medium border uppercase tracking-wider",
          question.difficulty === "easy" && "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
          question.difficulty === "medium" && "bg-amber-500/10 text-amber-400 border-amber-500/20",
          question.difficulty === "hard" && "bg-red-500/10 text-red-400 border-red-500/20"
        )}>
          <Zap size={12} /> {question.difficulty}
        </div>
      </div>

      <div className="sr-only" aria-live="polite">
        {revealed && (isWrongAnswer ? "Incorrect answer." : "Correct answer!")}
      </div>
      <div className="mb-4 flex items-start gap-4 pr-32">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-500/20 text-blue-400 font-bold font-mono shadow-inner shadow-blue-500/20" aria-hidden="true">
          {index + 1}
        </span>
        <h3 id={`question-${index}-heading`} className="font-display text-lg font-medium text-white leading-relaxed">{question.question}</h3>
      </div>

      <div className="ml-12 space-y-3" role="radiogroup" aria-labelledby={`question-${index}-heading`}>
        {question.options.map((option, i) => {
          const isSelected = selected === i;
          const isCorrect = option === question.correctAnswer;
          const showState = revealed;

          return (
            <motion.button
              key={i}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={revealed}
              onClick={() => onSelect(i)}
              whileHover={!revealed ? { scale: 1.01, x: 4 } : {}}
              whileTap={!revealed ? { scale: 0.99 } : {}}
              className={cn(
                "focus-ring w-full flex items-center justify-between rounded-2xl border px-5 py-3 text-left transition-all duration-300",
                !showState && isSelected && "border-blue-500 bg-blue-500/20 text-white shadow-lg shadow-blue-500/10",
                !showState && !isSelected && "border-white/10 bg-white/5 text-gray-300 hover:border-white/20 hover:bg-white/10",
                showState && isCorrect && "border-emerald-500 bg-emerald-500/20 text-white shadow-lg shadow-emerald-500/20",
                showState && isSelected && !isCorrect && "border-red-500 bg-red-500/20 text-white shadow-lg shadow-red-500/20",
                showState && !isSelected && !isCorrect && "border-white/5 bg-black/20 text-gray-500 opacity-50",
              )}
            >
              <span className="text-[15px] font-medium">{option}</span>
              {showState && isCorrect && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="bg-emerald-500/20 p-1 rounded-full shrink-0 ml-4">
                  <Check size={16} className="text-emerald-400" />
                </motion.div>
              )}
              {showState && isSelected && !isCorrect && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="bg-red-500/20 p-1 rounded-full shrink-0 ml-4">
                  <X size={16} className="text-red-400" />
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>

      {revealed && question.explanation && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="ml-12 mt-4 p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20"
        >
          <p className="text-sm text-blue-200 leading-relaxed font-medium">
            <span className="font-bold text-blue-400 uppercase tracking-wider text-xs mr-2">Explanation:</span>
            {question.explanation}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}
