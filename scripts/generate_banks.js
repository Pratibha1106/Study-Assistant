const fs = require('fs');
const path = require('path');

const topics = [
  "python", "java", "c", "cpp", "arrays", "linkedLists", "stacks", "queues", 
  "trees", "binarySearchTrees", "heaps", "graphs", "hashTables", "searching", 
  "sorting", "dynamicProgramming", "greedyAlgorithms", "backtracking", 
  "introductionToDbms", "erModel", "keys", "sql", "joins", "normalization", 
  "transactions", "indexing", "acidProperties", "processes", "threads", 
  "cpuScheduling", "deadlock", "memoryManagement", "paging", "segmentation", 
  "virtualMemory", "synchronization", "osiModel", "tcpIp", "ipAddressing", 
  "routing", "switching", "dns", "http", "https", "tcp", "udp", "classes", 
  "objects", "encapsulation", "inheritance", "polymorphism", "abstraction", 
  "sdlc", "agile", "scrum", "waterfall", "uml", "requirementEngineering", 
  "testing", "html", "css", "javascript", "react", "nodeJs", "expressJs", 
  "restApis", "aws", "azure", "docker", "kubernetes", "machineLearning", 
  "deepLearning", "neuralNetworks", "nlp", "computerVision", "cryptography", 
  "authentication", "authorization", "sqlInjection", "xss", "firewalls", 
  "malware", "lexicalAnalysis", "parsing", "syntaxTree", "codeGeneration", 
  "dfa", "nfa", "pda", "turingMachine", "cpu", "memory", "cache", 
  "pipelining", "instructionCycle", "sets", "relations", "graphTheory", 
  "booleanAlgebra", "combinatorics", "operatingSystems", "dbms", "computerNetworks"
];

const bankDir = path.join(__dirname, '..', 'src', 'data', 'questionBank');

if (!fs.existsSync(bankDir)) {
  fs.mkdirSync(bankDir, { recursive: true });
}

let indexContent = `import { QuizQuestion } from "@/types/study";\n\n`;
let exportMap = `export const questionBank: Record<string, Omit<QuizQuestion, "id">[]> = {\n`;

topics.forEach(topic => {
  const filePath = path.join(bankDir, `${topic}.ts`);
  const content = `import { QuizQuestion } from "@/types/study";

export const ${topic}Questions: Omit<QuizQuestion, "id">[] = [];
`;
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, content, 'utf8');
  }

  indexContent += `import { ${topic}Questions } from "./${topic}";\n`;
  exportMap += `  "${topic}": ${topic}Questions,\n`;
});

exportMap += `};\n`;

fs.writeFileSync(path.join(bankDir, 'index.ts'), indexContent + '\n' + exportMap, 'utf8');

console.log(`Successfully generated ${topics.length} question bank files and index.ts`);
