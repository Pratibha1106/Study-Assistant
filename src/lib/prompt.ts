import { StudyMode } from "@/types/study";

const JSON_CONTRACT_FLASHCARDS = `Return ONLY valid JSON (no markdown fences, no commentary, no prose before or after) matching exactly this TypeScript shape:

{
  "mode": "flashcards",
  "title": string,               // short title for this study set, derived from the input
  "cards": [
    {
      "id": string,               // short unique id, e.g. "c1"
      "front": string,            // the question / prompt side
      "back": string,             // the answer side
      "difficulty": "easy" | "medium" | "hard",
      "topic": string,            // the specific sub-topic this flashcard belongs to
      "category": string,         // overarching category (e.g. "Operating System")
      "explanation": string       // detailed explanation (optional)
    }
  ]
}

FLASHCARD GENERATION RULES:

Step 1: Detect the selected topic from the student's input (e.g., Python, DBMS, Operating Systems, Computer Networks).

Step 2: Extract 10-15 important concepts from that topic. (For example, if the topic is Operating Systems, extract concepts like Process, Thread, Deadlock, CPU Scheduling, Paging, Virtual Memory). Each concept MUST become ONE flashcard.

Step 3: For EVERY concept, create a Question, Unique Answer, Difficulty, and Topic. 
- Every question MUST have its own uniquely written answer.
- Every answer MUST directly explain its own question.
- Every answer MUST belong strictly to the selected topic.
- Every answer MUST be concise (between 30 and 80 words) and use 2-4 short sentences. Do NOT generate long paragraphs.
- NEVER copy another flashcard's answer.
- NEVER use the same sentence twice.
- NEVER use generic answers or placeholder text.
- NEVER mix concepts from different subjects.

VALIDATION - Before returning the JSON, verify:
1. Does every answer match its question?
2. Are any answers duplicated or nearly identical?
3. Does every flashcard belong to the selected topic?
4. Does every flashcard explain a different concept?
If any answer is repeated or generic, regenerate the flashcards.

The final flashcards should look like they were written by a university Computer Science professor. No two flashcards should ever have the same answer unless the questions are identical, which should never happen. Generate between 10 and 15 flashcards.`;

const JSON_CONTRACT_QUIZ = `Return ONLY valid JSON (no markdown fences, no commentary) matching exactly this TypeScript shape:

{
  "mode": "quiz",
  "title": string,                // short title for this quiz
  "questions": [
    {
      "id": string,               // short unique id, e.g. "q1"
      "question": string,         // context-aware, exam-style question
      "options": string[],        // exactly 4 options. Must not repeat, must be believable.
      "correctAnswer": string,    // the exact string of the correct option
      "difficulty": "easy" | "medium" | "hard",
      "explanation": string,      // detailed explanation of why it is correct and others are incorrect
      "topic": string             // the specific sub-topic this question belongs to
    }
  ]
}

QUIZ GENERATION RULES:
1. Generate intelligent, context-aware, professional university-level MCQs. Do NOT generate generic placeholder questions (e.g. "What does this describe?").
2. The AI MUST FIRST identify the subject from the provided notes (e.g., Python, DBMS, OS, Computer Networks) and generate ONLY questions belonging strictly to that subject. Never mix subjects.
3. Use a mix of question types: Concept, Definition, Application, Scenario-Based, Code Output, Fill in the Blank, Assertion-Reason, Debugging, SQL Query, Algorithm Analysis.
4. For programming subjects, include code snippets, output prediction, and debugging. For DBMS, include Normalization, Transactions, Joins, ACID. For OS, include Scheduling, Deadlock, Memory Management. For Networks, include OSI, TCP/IP, Routing. For DSA, include Arrays, Trees, Dynamic Programming.
5. Generate 1 Correct Answer and 3 High-Quality Distractors. Distractors must belong to the same subject, be logically possible, confuse students with partial knowledge, NEVER repeat, NEVER copy the question, and NEVER contain placeholder text.
6. Randomize question order and correct answer position within the options array. NEVER keep the correct answer always first.
7. Difficulty Distribution: ~30% easy, ~50% medium, ~20% hard.
8. Every question must include a detailed explanation explaining why the correct answer is correct AND why the other options are incorrect.
9. NO DUPLICATES. Never repeat questions, options, or explanations.
10. The quiz should look like it was prepared for a university semester examination, GATE, placement test, or technical interview. Generate between 5 and 10 questions.`;

const JSON_CONTRACT_SUMMARY = `Return ONLY valid JSON matching exactly this TypeScript shape:
{
  "mode": "summary",
  "title": string,
  "content": string // 3-4 paragraphs summarizing the main points
}`;

const JSON_CONTRACT_REVISION = `Return ONLY valid JSON matching exactly this TypeScript shape:
{
  "mode": "revision",
  "title": string,
  "notes": string[] // 10-15 concise bullet points
}`;

const JSON_CONTRACT_CHEATSHEET = `Return ONLY valid JSON matching exactly this TypeScript shape:
{
  "mode": "cheatsheet",
  "title": string,
  "sections": [
    {
      "heading": string,
      "items": string[] // 3-5 quick reference items
    }
  ]
}
Generate 3-5 sections for a one-page reference.`;

const JSON_CONTRACT_MINDMAP = `Return ONLY valid JSON matching exactly this TypeScript shape:
{
  "mode": "mindmap",
  "title": string,
  "root": string, // Central concept
  "nodes": [
    {
      "label": string, // Sub-concept
      "children": string[] // Details or examples
    }
  ]
}
Generate 4-6 main nodes.`;

const JSON_CONTRACT_QUESTIONS = `Return ONLY valid JSON matching exactly this TypeScript shape:
{
  "mode": "questions",
  "title": string,
  "questions": [
    {
      "q": string,
      "a": string
    }
  ]
}
Generate 5-8 likely exam questions and detailed answers.`;

const JSON_CONTRACT_CONCEPTS = `Return ONLY valid JSON matching exactly this TypeScript shape:
{
  "mode": "concepts",
  "title": string,
  "concepts": [
    {
      "term": string,
      "definition": string
    }
  ]
}
Extract 8-12 key terms and define them.`;

export function buildPrompt(input: string, mode: StudyMode): string {
  let contract = "";
  let roleDesc = "";
  
  switch(mode) {
    case "flashcards":
      contract = JSON_CONTRACT_FLASHCARDS;
      roleDesc = "flashcards that test understanding";
      break;
    case "quiz":
      contract = JSON_CONTRACT_QUIZ;
      roleDesc = "a multiple-choice quiz";
      break;
    case "summary":
      contract = JSON_CONTRACT_SUMMARY;
      roleDesc = "a comprehensive summary";
      break;
    case "revision":
      contract = JSON_CONTRACT_REVISION;
      roleDesc = "concise revision notes (bullet points)";
      break;
    case "cheatsheet":
      contract = JSON_CONTRACT_CHEATSHEET;
      roleDesc = "a quick-reference cheat sheet categorized by topic";
      break;
    case "mindmap":
      contract = JSON_CONTRACT_MINDMAP;
      roleDesc = "a hierarchical mind map of concepts";
      break;
    case "questions":
      contract = JSON_CONTRACT_QUESTIONS;
      roleDesc = "a list of likely exam questions and answers";
      break;
    case "concepts":
      contract = JSON_CONTRACT_CONCEPTS;
      roleDesc = "a glossary of key concepts and terms";
      break;
  }

  return `You are a study-material generator. A student gives you notes, a topic, or a block of text. You turn it into ${roleDesc} based on the material.

Student's input:
"""
${input}
"""

${contract}

Rules:
- Base every item strictly on the student's input. Do not invent unrelated facts.
- If the input is too short or vague to build good material from, still do your best to produce a minimal, honest set (e.g. fewer, simpler items) rather than refusing.
- Output must be a single JSON object and nothing else. No leading/trailing text, no code fences.`;
}
