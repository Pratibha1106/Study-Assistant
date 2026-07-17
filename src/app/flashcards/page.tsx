"use client";

import Link from "next/link";
import { Layers, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function FlashcardsPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center animate-fade-up">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass p-8 rounded-full mb-8 bg-blue-500/10 border-blue-500/20 shadow-xl shadow-blue-500/10"
      >
        <Layers className="h-16 w-16 text-blue-400" />
      </motion.div>
      <h1 className="text-4xl font-extrabold text-white font-display mb-4">Your Flashcard Decks</h1>
      <p className="text-xl text-gray-400 max-w-lg mb-10">
        You haven't generated any flashcards in this session yet. Since we don't save your data to a server, head back to the dashboard to generate a new set!
      </p>
      <Link href="/" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold text-lg shadow-lg shadow-blue-500/20 hover:scale-105 transition-transform">
        Go to Dashboard <ArrowRight size={20} />
      </Link>
    </div>
  );
}
