"use client";

import { useState } from "react";
import { Clock, ExternalLink, ArrowLeft, Trash2 } from "lucide-react";
import { useHistory, HistoryItem } from "@/hooks/useHistory";
import { FlashcardDeck } from "@/components/flashcards/FlashcardDeck";
import { QuizRunner } from "@/components/quiz/QuizRunner";
import { 
  SummaryViewer, RevisionNotesViewer, CheatSheetViewer, 
  MindMapViewer, QuestionsViewer, ConceptsViewer 
} from "@/components/study-modes/StudyModeViewers";

export default function HistoryPage() {
  const { history, clearHistory } = useHistory();
  const [selected, setSelected] = useState<HistoryItem | null>(null);

  if (selected) {
    const d = selected.data;
    return (
      <main aria-labelledby="history-heading" className="max-w-5xl mx-auto animate-fade-up">
        <button 
          onClick={() => setSelected(null)}
          className="focus-ring flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to History
        </button>
        {d.mode === "flashcards" && <FlashcardDeck set={d} />}
        {d.mode === "quiz" && <QuizRunner set={d} />}
        {d.mode === "summary" && <SummaryViewer set={d} />}
        {d.mode === "revision" && <RevisionNotesViewer set={d} />}
        {d.mode === "cheatsheet" && <CheatSheetViewer set={d} />}
        {d.mode === "mindmap" && <MindMapViewer set={d} />}
        {d.mode === "questions" && <QuestionsViewer set={d} />}
        {d.mode === "concepts" && <ConceptsViewer set={d} />}
      </main>
    );
  }

  return (
    <main aria-labelledby="history-heading" className="max-w-5xl mx-auto animate-fade-up space-y-8">
      <div className="flex justify-between items-end flex-wrap gap-4">
        <div>
          <h1 id="history-heading" className="text-3xl font-extrabold text-white font-display mb-2">Study History</h1>
          <p className="text-gray-400">Review your past generated sets and study sessions.</p>
        </div>
        {history.length > 0 && (
          <button 
            onClick={clearHistory}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
          >
            <Trash2 className="h-4 w-4" /> Clear History
          </button>
        )}
      </div>

      <section aria-labelledby="recent-activity-heading" className="glass rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-white/10 flex justify-between items-center">
          <h2 id="recent-activity-heading" className="text-lg font-bold text-white">Recent Activity</h2>
        </div>
        
        {history.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            No history yet. Generate a study set to see it here!
          </div>
        ) : (
          <ul className="divide-y divide-white/10">
            {history.map((item) => (
              <li key={item.id}>
                <button 
                  aria-label={`View ${item.title}`} 
                  onClick={() => setSelected(item)}
                  className="focus-ring w-full text-left p-6 hover:bg-white/5 transition-colors flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-white/10 text-gray-300 group-hover:bg-blue-500/20 group-hover:text-blue-400 transition-colors" aria-hidden="true">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-400 capitalize">{item.mode} • {new Date(item.date).toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-right">
                    <ExternalLink aria-hidden="true" className="h-4 w-4 text-gray-500 group-hover:text-white transition-colors" />
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
