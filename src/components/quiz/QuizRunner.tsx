"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import { RotateCcw, CheckCircle2, Clock, Star, Heart } from "lucide-react";
import { QuizSet, QuizQuestion } from "@/types/study";
import { QuizQuestionCard } from "@/components/quiz/QuizQuestionCard";
import { GradeStamp } from "@/components/quiz/GradeStamp";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

type Phase = "answering" | "results";

export function QuizRunner({ set }: { set: QuizSet }) {
  const [round, setRound] = useState(1);
  const resultsRef = useRef<HTMLHeadingElement>(null);
  const [pool, setPool] = useState<QuizQuestion[]>(set.questions);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [phase, setPhase] = useState<Phase>("answering");
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (phase === "answering") {
      interval = setInterval(() => setTimer(t => t + 1), 1000);
    } else if (phase === "results" && resultsRef.current) {
      resultsRef.current.focus();
    }
    return () => clearInterval(interval);
  }, [phase]);

  const answeredCount = pool.filter((q) => answers[q.id] !== undefined).length;
  const allAnswered = answeredCount === pool.length;
  const progressPercent = Math.round((answeredCount / pool.length) * 100) || 0;

  const { correctCount, wrongQuestions } = useMemo(() => {
    let correct = 0;
    const wrong: QuizQuestion[] = [];
    for (const q of pool) {
      if (answers[q.id] !== undefined && q.options[answers[q.id]] === q.correctAnswer) {
        correct++;
      } else {
        wrong.push(q);
      }
    }
    return { correctCount: correct, wrongQuestions: wrong };
  }, [pool, answers]);

  const score = Math.round((correctCount / pool.length) * 100);
  const xpEarned = correctCount * 10;

  function submit() {
    setPhase("results");
    if (score >= 80) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#3B82F6', '#10B981', '#8B5CF6']
      });
    }
  }

  function retestWrong() {
    setPool(wrongQuestions);
    setAnswers({});
    setPhase("answering");
    setRound((r) => r + 1);
    setTimer(0);
  }

  function retestAll() {
    setPool(set.questions);
    setAnswers({});
    setPhase("answering");
    setRound(1);
    setTimer(0);
  }

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-8 animate-fade-up">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl p-6 flex flex-col sm:flex-row justify-between gap-6 sticky top-20 z-30 backdrop-blur-xl bg-[#0B1220]/80"
      >
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-2xl font-bold text-white font-display">{set.title}</h2>
            {round > 1 && (
              <span className="px-2 py-1 rounded-md bg-amber-500/20 text-amber-400 text-xs font-bold uppercase" aria-label={`Round ${round}`}>
                Round {round}
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-4 mt-4">
            <div className="flex-1 h-3 bg-white/10 rounded-full overflow-hidden shadow-inner">
              <motion.div 
                className="h-full bg-gradient-to-r from-blue-500 to-emerald-400"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <span className="text-white font-bold font-mono text-sm">{answeredCount}/{pool.length}</span>
          </div>
        </div>

        <div className="flex flex-row sm:flex-col justify-end gap-3 items-end">
          <div className="flex items-center gap-4 glass px-4 py-2 rounded-xl">
            <div className="flex items-center gap-1.5 text-blue-400 font-mono font-bold" aria-label={`Time elapsed: ${formatTime(timer)}`}>
              <Clock aria-hidden="true" size={16} /> {formatTime(timer)}
            </div>
            <div className="w-px h-4 bg-white/20" aria-hidden="true" />
            <div className="flex items-center gap-1.5 text-purple-400 font-mono font-bold" aria-live="polite" aria-atomic="true">
              <Star aria-hidden="true" size={16} /> XP {xpEarned}
            </div>
          </div>
          {phase === "results" && (
            <button 
              onClick={retestAll}
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors"
            >
              <RotateCcw size={16} /> Start over
            </button>
          )}
        </div>
      </motion.div>

      {/* Results Banner */}
      <AnimatePresence>
        {phase === "results" && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="glass rounded-3xl p-8 flex flex-col sm:flex-row items-center gap-8 bg-gradient-to-br from-blue-500/5 to-purple-500/5 border-blue-500/20"
          >
            <GradeStamp correct={correctCount} total={pool.length} />
            <div className="flex-1 text-center sm:text-left">
              <h3 
                ref={resultsRef} 
                tabIndex={-1} 
                className="text-3xl font-extrabold text-white mb-2 focus:outline-none"
              >
                {score >= 80 ? "Amazing Job!" : score >= 50 ? "Good Effort!" : "Keep Practicing!"}
              </h3>
              <p className="text-lg text-gray-300 mb-6">
                You scored <span className="font-bold text-white">{correctCount}</span> out of {pool.length} questions correctly. 
                {wrongQuestions.length === 0 ? " Perfect round!" : " Let's review the ones you missed."}
              </p>
              {wrongQuestions.length > 0 && (
                <button 
                  onClick={retestWrong}
                  className="focus-ring inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold shadow-lg shadow-blue-500/20 hover:scale-105 transition-transform"
                >
                  <CheckCircle2 aria-hidden="true" size={18} /> Retest {wrongQuestions.length} Wrong {wrongQuestions.length === 1 ? 'Answer' : 'Answers'}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Questions */}
      <div className="space-y-6">
        {pool.map((q, i) => (
          <QuizQuestionCard
            key={q.id}
            question={q}
            index={i}
            selected={answers[q.id] ?? null}
            revealed={phase === "results"}
            onSelect={(optionIndex) =>
              phase === "answering" && setAnswers((prev) => ({ ...prev, [q.id]: optionIndex }))
            }
          />
        ))}
      </div>

      {/* Submit Action */}
      {phase === "answering" && (
        <motion.div 
          className="flex justify-end pt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <button
            onClick={submit}
            disabled={!allAnswered}
            className={`px-8 py-4 rounded-full font-bold text-lg transition-all ${
              allAnswered 
                ? "bg-gradient-to-r from-emerald-400 to-emerald-600 text-white shadow-xl shadow-emerald-500/30 hover:scale-105" 
                : "bg-white/5 text-gray-500 cursor-not-allowed"
            }`}
          >
            Submit Answers
          </button>
        </motion.div>
      )}
    </div>
  );
}
