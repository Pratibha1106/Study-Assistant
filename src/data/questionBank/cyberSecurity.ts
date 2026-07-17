import { QuizQuestion } from "@/types/study";

export const cyberSecurityQuestions: Omit<QuizQuestion, "id">[] = [
  {
    question: "What is SQL Injection?",
    options: [
      "Inserting malicious SQL commands into application inputs",
      "Encrypting a database",
      "Injecting JavaScript into a webpage",
      "A technique for optimizing SQL queries"
    ],
    correctAnswer: "Inserting malicious SQL commands into application inputs",
    difficulty: "easy",
    explanation: "SQL Injection is an attack where malicious SQL commands are inserted into application inputs to manipulate the database.",
    topic: "Cyber Security"
  },
  {
    question: "What is encryption?",
    options: [
      "Converting plaintext into ciphertext",
      "Converting ciphertext into plaintext",
      "Hashing a password",
      "Hiding data inside an image"
    ],
    correctAnswer: "Converting plaintext into ciphertext",
    difficulty: "easy",
    explanation: "Encryption converts plaintext into ciphertext to protect data from unauthorized access.",
    topic: "Cyber Security"
  },
  {
    question: "What is Phishing?",
    options: [
      "Fraudulent communication designed to trick victims into revealing sensitive information",
      "A type of malware that encrypts files",
      "A network monitoring tool",
      "A firewall rule"
    ],
    correctAnswer: "Fraudulent communication designed to trick victims into revealing sensitive information",
    difficulty: "easy",
    explanation: "Phishing involves deceiving users into providing sensitive data by impersonating a trustworthy entity.",
    topic: "Cyber Security"
  }
];
