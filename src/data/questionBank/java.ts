import { QuizQuestion } from "@/types/study";

export const javaQuestions: Omit<QuizQuestion, "id">[] = [
  {
    question: "What is inheritance?",
    options: [
      "An OOP feature that allows one class to acquire properties of another",
      "The ability of an object to take many forms",
      "Hiding internal implementation details",
      "Binding data and methods together"
    ],
    correctAnswer: "An OOP feature that allows one class to acquire properties of another",
    difficulty: "easy",
    explanation: "Inheritance is an OOP feature that allows one class to acquire the properties and methods of another class.",
    topic: "Java"
  },
  {
    question: "What is the JVM?",
    options: [
      "Java Virtual Machine that executes bytecode",
      "Java Variable Manager",
      "A compiler that translates Java to C++",
      "A type of Java syntax"
    ],
    correctAnswer: "Java Virtual Machine that executes bytecode",
    difficulty: "easy",
    explanation: "The Java Virtual Machine executes Java bytecode and enables platform independence.",
    topic: "Java"
  },
  {
    question: "What is encapsulation?",
    options: [
      "Binding data and methods together into a single unit",
      "A class acquiring properties from another class",
      "Hiding internal implementation details",
      "The ability to take many forms"
    ],
    correctAnswer: "Binding data and methods together into a single unit",
    difficulty: "medium",
    explanation: "Encapsulation binds data and the methods that manipulate it into a single unit, typically a class.",
    topic: "Java"
  }
];
