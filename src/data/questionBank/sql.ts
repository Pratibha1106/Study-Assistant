import { QuizQuestion } from "@/types/study";

export const sqlQuestions: Omit<QuizQuestion, "id">[] = [
  {
    question: "What is the SELECT statement?",
    options: [
      "Retrieves data from one or more tables",
      "Updates data in a table",
      "Deletes data from a table",
      "Creates a new table"
    ],
    correctAnswer: "Retrieves data from one or more tables",
    difficulty: "easy",
    explanation: "SELECT retrieves data from one or more tables in a database.",
    topic: "SQL"
  },
  {
    question: "What is GROUP BY?",
    options: [
      "Groups rows with the same values into summary rows",
      "Sorts the result set in ascending order",
      "Filters records based on a condition",
      "Joins two tables together"
    ],
    correctAnswer: "Groups rows with the same values into summary rows",
    difficulty: "easy",
    explanation: "GROUP BY groups rows with the same values into summary rows.",
    topic: "SQL"
  },
  {
    question: "What is a JOIN?",
    options: [
      "Combines rows from two or more tables based on a related column",
      "Deletes duplicate records from a table",
      "Modifies the structure of a table",
      "Sorts the data in a table"
    ],
    correctAnswer: "Combines rows from two or more tables based on a related column",
    difficulty: "medium",
    explanation: "A JOIN clause is used to combine rows from two or more tables, based on a related column between them.",
    topic: "SQL"
  }
];
