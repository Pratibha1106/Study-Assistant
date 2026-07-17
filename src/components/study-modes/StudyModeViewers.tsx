"use client";

import { motion } from "framer-motion";
import { 
  SummarySet, RevisionNotesSet, CheatSheetSet, 
  MindMapSet, ImportantQsSet, KeyConceptsSet 
} from "@/types/study";
import { FileText, FileEdit, FileKey, Map, AlertCircle, Lightbulb } from "lucide-react";

export function SummaryViewer({ set }: { set: SummarySet }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      className="glass p-8 rounded-3xl"
      aria-label="Summary"
      role="region"
    >
      <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
        <FileText className="text-purple-400 h-8 w-8" aria-hidden="true" />
        <h2 className="text-2xl font-bold text-white">{set.title}</h2>
      </div>
      <div className="prose prose-invert max-w-none prose-p:text-gray-300 prose-p:leading-relaxed text-lg">
        {set.content.split('\n').map((paragraph, i) => (
          <p key={i} className="mb-4">{paragraph}</p>
        ))}
      </div>
    </motion.div>
  );
}

export function RevisionNotesViewer({ set }: { set: RevisionNotesSet }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      className="glass p-8 rounded-3xl"
      aria-label="Revision Notes"
      role="region"
    >
      <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
        <FileEdit className="text-amber-400 h-8 w-8" aria-hidden="true" />
        <h2 className="text-2xl font-bold text-white">{set.title}</h2>
      </div>
      <ul className="space-y-4" role="list">
        {set.notes.map((note, i) => (
          <motion.li 
            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
            key={i} 
            className="flex items-start gap-3 text-gray-300 bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors"
          >
            <span className="text-amber-500 font-bold mt-0.5" aria-hidden="true">•</span>
            <span className="text-lg">{note}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

export function CheatSheetViewer({ set }: { set: CheatSheetSet }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      className="glass p-8 rounded-3xl"
      aria-label="Cheat Sheet"
      role="region"
    >
      <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
        <FileKey className="text-cyan-400 h-8 w-8" aria-hidden="true" />
        <h2 className="text-2xl font-bold text-white">{set.title}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {set.sections.map((section, i) => (
          <div key={i} className="bg-black/20 p-5 rounded-2xl border border-white/5">
            <h3 className="text-cyan-400 font-bold mb-3 border-b border-white/10 pb-2">{section.heading}</h3>
            <ul className="space-y-2" role="list">
              {section.items.map((item, j) => (
                <li key={j} className="text-sm text-gray-300 flex items-start gap-2">
                  <span className="text-cyan-600 mt-1 block" aria-hidden="true">▸</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function MindMapViewer({ set }: { set: MindMapSet }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      className="glass p-8 rounded-3xl overflow-hidden"
      aria-label="Mind Map"
      role="region"
    >
      <div className="flex items-center gap-3 mb-8 border-b border-white/10 pb-4">
        <Map className="text-pink-400 h-8 w-8" aria-hidden="true" />
        <h2 className="text-2xl font-bold text-white">{set.title}</h2>
      </div>
      
      <div className="flex flex-col items-center py-10 overflow-x-auto">
        <div className="bg-gradient-to-br from-pink-500 to-rose-600 text-white px-8 py-4 rounded-2xl font-bold text-xl shadow-xl shadow-pink-500/20 mb-8 border border-white/20">
          {set.root}
        </div>
        
        <div className="flex flex-wrap justify-center gap-6 relative w-full px-4">
          <div className="absolute top-0 left-[10%] right-[10%] h-px bg-pink-500/30 hidden md:block" aria-hidden="true" />
          
          {set.nodes.map((node, i) => (
            <div key={i} className="flex flex-col items-center relative pt-6 md:pt-8 flex-1 min-w-[250px] max-w-[300px]">
              <div className="absolute top-0 left-1/2 w-px h-6 md:h-8 bg-pink-500/30 -translate-x-1/2" aria-hidden="true" />
              <div className="bg-[#131B2C] border border-pink-500/30 text-pink-300 px-5 py-3 rounded-xl font-semibold mb-4 w-full text-center">
                {node.label}
              </div>
              <ul className="w-full space-y-2">
                {node.children.map((child, j) => (
                  <li key={j} className="bg-white/5 border border-white/5 text-gray-300 text-sm px-4 py-2 rounded-lg">
                    {child}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function QuestionsViewer({ set }: { set: ImportantQsSet }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      className="glass p-8 rounded-3xl"
      aria-label="Important Questions"
      role="region"
    >
      <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
        <AlertCircle className="text-red-400 h-8 w-8" aria-hidden="true" />
        <h2 className="text-2xl font-bold text-white">{set.title}</h2>
      </div>
      <div className="space-y-6">
        {set.questions.map((item, i) => (
          <details key={i} className="group bg-white/5 border border-white/5 rounded-2xl overflow-hidden [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex items-center justify-between p-5 cursor-pointer hover:bg-white/5 transition-colors focus-ring">
              <h3 className="text-lg font-medium text-white flex gap-3">
                <span className="text-red-400 font-bold">Q{i + 1}.</span> {item.q}
              </h3>
              <span className="text-gray-500 group-open:rotate-180 transition-transform duration-300">▼</span>
            </summary>
            <div className="p-5 pt-0 border-t border-white/5 mt-2 bg-black/10">
              <p className="text-gray-300 mt-4 leading-relaxed"><span className="text-emerald-400 font-bold mr-2">A.</span>{item.a}</p>
            </div>
          </details>
        ))}
      </div>
    </motion.div>
  );
}

export function ConceptsViewer({ set }: { set: KeyConceptsSet }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      className="glass p-8 rounded-3xl"
      aria-label="Key Concepts"
      role="region"
    >
      <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
        <Lightbulb className="text-indigo-400 h-8 w-8" aria-hidden="true" />
        <h2 className="text-2xl font-bold text-white">{set.title}</h2>
      </div>
      <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {set.concepts.map((concept, i) => (
          <div key={i} className="bg-white/5 border border-white/5 rounded-xl p-5 hover:bg-white/10 transition-colors">
            <dt className="text-indigo-400 font-bold text-lg mb-2">{concept.term}</dt>
            <dd className="text-gray-300 leading-relaxed text-sm">{concept.definition}</dd>
          </div>
        ))}
      </dl>
    </motion.div>
  );
}
