"use client";

import { useState } from "react";
import { HeroSection } from "@/components/dashboard/HeroSection";
import { EnhancedInputPanel } from "@/components/dashboard/EnhancedInputPanel";
import { PremiumLoading } from "@/components/ui/PremiumLoading";
import { ErrorState } from "@/components/ui/ErrorState";
import { FlashcardDeck } from "@/components/flashcards/FlashcardDeck";
import { QuizRunner } from "@/components/quiz/QuizRunner";
import { useGenerate } from "@/hooks/useGenerate";
import { StudyMode } from "@/types/study";
import { motion } from "framer-motion";

import { 
  SummaryViewer, RevisionNotesViewer, CheatSheetViewer, 
  MindMapViewer, QuestionsViewer, ConceptsViewer 
} from "@/components/study-modes/StudyModeViewers";

export default function Home() {
  const [mode, setMode] = useState<StudyMode>("flashcards");
  const [lastInput, setLastInput] = useState("");
  const { status, data, error, generate } = useGenerate();

  function handleGenerate(text: string, currentMode: StudyMode) {
    setLastInput(text);
    generate(text, currentMode);
  }

  function handleModeChange(next: StudyMode) {
    setMode(next);
  }

  function retry() {
    if (lastInput) generate(lastInput, mode);
  }

  return (
    <div className="mx-auto max-w-5xl">
      <HeroSection />

      <motion.section 
        className="mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <EnhancedInputPanel 
          mode={mode} 
          onModeChange={handleModeChange} 
          onGenerate={handleGenerate} 
          loading={status === "loading"} 
        />
      </motion.section>

      <section>
        {status === "loading" && <PremiumLoading mode={mode} />}
        {status === "error" && error && (
          <div className="glass p-8 rounded-3xl">
            <ErrorState error={error} onRetry={lastInput ? retry : undefined} />
          </div>
        )}
        {status === "success" && data?.mode === "flashcards" && <FlashcardDeck set={data} />}
        {status === "success" && data?.mode === "quiz" && <QuizRunner set={data} />}
        {status === "success" && data?.mode === "summary" && <SummaryViewer set={data} />}
        {status === "success" && data?.mode === "revision" && <RevisionNotesViewer set={data} />}
        {status === "success" && data?.mode === "cheatsheet" && <CheatSheetViewer set={data} />}
        {status === "success" && data?.mode === "mindmap" && <MindMapViewer set={data} />}
        {status === "success" && data?.mode === "questions" && <QuestionsViewer set={data} />}
        {status === "success" && data?.mode === "concepts" && <ConceptsViewer set={data} />}
      </section>
    </div>
  );
}
