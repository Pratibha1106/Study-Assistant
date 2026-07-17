"use client";

import Link from "next/link";
import { CheckSquare, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function QuizPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center animate-fade-up">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass p-8 rounded-full mb-8 bg-emerald-500/10 border-emerald-500/20 shadow-xl shadow-emerald-500/10"
      >
        <CheckSquare className="h-16 w-16 text-emerald-400" />
      </motion.div>
      <h1 className="text-4xl font-extrabold text-white font-display mb-4">Your Quizzes</h1>
      <p className="text-xl text-gray-400 max-w-lg mb-10">
        You haven't generated any quizzes in this session yet. Let's create one on the dashboard!
      </p>
      <Link href="/" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 text-white font-bold text-lg shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform">
        Create a Quiz <ArrowRight size={20} />
      </Link>
    </div>
  );
}
