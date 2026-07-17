import { QuizQuestion } from "@/types/study";

export const machineLearningQuestions: Omit<QuizQuestion, "id">[] = [
  {
    question: "What is supervised learning?",
    options: [
      "Training a model using labeled data",
      "Training a model using unlabeled data",
      "Training a model to act in an environment via rewards",
      "Clustering data points into groups"
    ],
    correctAnswer: "Training a model using labeled data",
    difficulty: "easy",
    explanation: "Supervised learning trains a model using labeled data to make predictions.",
    topic: "Machine Learning"
  },
  {
    question: "What is overfitting?",
    options: [
      "When a model memorizes training data instead of learning patterns",
      "When a model performs too well on test data",
      "When a model is too simple to capture patterns",
      "When a model is trained on a small dataset"
    ],
    correctAnswer: "When a model memorizes training data instead of learning patterns",
    difficulty: "easy",
    explanation: "Overfitting occurs when a model memorizes training data instead of learning general patterns.",
    topic: "Machine Learning"
  },
  {
    question: "What is unsupervised learning?",
    options: [
      "Training a model using unlabeled data",
      "Training a model using labeled data",
      "Training a model with rewards",
      "A combination of supervised and reinforcement learning"
    ],
    correctAnswer: "Training a model using unlabeled data",
    difficulty: "medium",
    explanation: "Unsupervised learning identifies hidden patterns in unlabeled data.",
    topic: "Machine Learning"
  }
];
