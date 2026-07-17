import { z } from "zod";

/**
 * Structured-output contract between the LLM and the UI.
 * The model MUST return JSON matching this shape. Anything else
 * (prose, markdown fences, partial JSON, wrong field names) is
 * treated as a failure by the validator in `lib/validateResponse.ts`.
 */

export const FlashcardSchema = z.object({
  id: z.string(),
  front: z.string().min(1),
  back: z.string().min(1),
  topic: z.string().optional().default("General"),
  difficulty: z.enum(["easy", "medium", "hard"]).optional(),
  category: z.string().optional(),
  explanation: z.string().optional(),
});

export const QuizOptionSchema = z.string().min(1);

export const QuizQuestionSchema = z.object({
  id: z.string(),
  question: z.string().min(1),
  options: z.array(QuizOptionSchema).min(2).max(6),
  correctAnswer: z.string().min(1),
  difficulty: z.enum(["easy", "medium", "hard"]),
  explanation: z.string().min(1),
  topic: z.string().min(1),
});

export const FlashcardSetSchema = z.object({
  mode: z.literal("flashcards"),
  title: z.string().min(1),
  cards: z.array(FlashcardSchema).min(1),
});

export const QuizSetSchema = z.object({
  mode: z.literal("quiz"),
  title: z.string().min(1),
  questions: z.array(QuizQuestionSchema).min(1),
});

export const SummarySetSchema = z.object({
  mode: z.literal("summary"),
  title: z.string().min(1),
  content: z.string().min(1),
});

export const RevisionNotesSetSchema = z.object({
  mode: z.literal("revision"),
  title: z.string().min(1),
  notes: z.array(z.string()).min(1),
});

export const CheatSheetSetSchema = z.object({
  mode: z.literal("cheatsheet"),
  title: z.string().min(1),
  sections: z.array(z.object({
    heading: z.string().min(1),
    items: z.array(z.string()).min(1)
  })).min(1),
});

export const MindMapSetSchema = z.object({
  mode: z.literal("mindmap"),
  title: z.string().min(1),
  root: z.string().min(1),
  nodes: z.array(z.object({
    label: z.string().min(1),
    children: z.array(z.string())
  })).min(1),
});

export const ImportantQsSetSchema = z.object({
  mode: z.literal("questions"),
  title: z.string().min(1),
  questions: z.array(z.object({
    q: z.string().min(1),
    a: z.string().min(1)
  })).min(1),
});

export const KeyConceptsSetSchema = z.object({
  mode: z.literal("concepts"),
  title: z.string().min(1),
  concepts: z.array(z.object({
    term: z.string().min(1),
    definition: z.string().min(1)
  })).min(1),
});

export const StudySetSchema = z.discriminatedUnion("mode", [
  FlashcardSetSchema,
  QuizSetSchema,
  SummarySetSchema,
  RevisionNotesSetSchema,
  CheatSheetSetSchema,
  MindMapSetSchema,
  ImportantQsSetSchema,
  KeyConceptsSetSchema
]);

export type Flashcard = z.infer<typeof FlashcardSchema>;
export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;
export type FlashcardSet = z.infer<typeof FlashcardSetSchema>;
export type QuizSet = z.infer<typeof QuizSetSchema>;
export type SummarySet = z.infer<typeof SummarySetSchema>;
export type RevisionNotesSet = z.infer<typeof RevisionNotesSetSchema>;
export type CheatSheetSet = z.infer<typeof CheatSheetSetSchema>;
export type MindMapSet = z.infer<typeof MindMapSetSchema>;
export type ImportantQsSet = z.infer<typeof ImportantQsSetSchema>;
export type KeyConceptsSet = z.infer<typeof KeyConceptsSetSchema>;
export type StudySet = z.infer<typeof StudySetSchema>;

export type StudyMode = "flashcards" | "quiz" | "summary" | "revision" | "cheatsheet" | "mindmap" | "questions" | "concepts";

export type GenerateStatus = "idle" | "loading" | "error" | "success";

export interface GenerateError {
  kind: "network" | "timeout" | "bad_json" | "bad_shape" | "empty" | "server" | "aborted";
  message: string;
  raw?: string;
}
