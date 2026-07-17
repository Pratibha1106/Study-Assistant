const fs = require('fs');

const taxonomy = [
  {
    category: "Programming Fundamentals",
    topics: ["C Programming", "C++", "Java", "Python"]
  },
  {
    category: "Data Structures & Algorithms",
    topics: ["Arrays", "Linked Lists", "Stacks", "Queues", "Trees", "Graphs", "Dynamic Programming", "Greedy Algorithms"]
  },
  {
    category: "Database Management System",
    topics: ["SQL", "Database Normalization", "Database Transactions", "Database Indexing", "Join (SQL)"]
  },
  {
    category: "Operating System",
    topics: ["Process Management (computing)", "Thread (computing)", "Deadlock", "Memory Management", "Scheduling (computing)", "Paging", "Virtual Memory"]
  },
  {
    category: "Computer Networks",
    topics: ["OSI Model", "TCP/IP", "Routing", "Domain Name System", "Hypertext Transfer Protocol", "HTTPS", "Network Security"]
  },
  {
    category: "Object Oriented Programming",
    topics: ["Class (computer programming)", "Object (computer science)", "Inheritance (object-oriented programming)", "Polymorphism (computer science)", "Encapsulation (computer programming)", "Abstraction (computer science)"]
  },
  {
    category: "Software Engineering",
    topics: ["Systems development life cycle", "Agile software development", "Scrum (software development)", "Requirements engineering", "Unified Modeling Language", "Software testing"]
  },
  {
    category: "Web Development",
    topics: ["HTML", "CSS", "JavaScript", "React (JavaScript library)", "Node.js", "Express.js", "REST"]
  },
  {
    category: "Cloud Computing",
    topics: ["Amazon Web Services", "Microsoft Azure", "Docker (software)", "Kubernetes"]
  },
  {
    category: "Artificial Intelligence",
    topics: ["Machine Learning", "Deep Learning", "Artificial neural network", "Natural language processing", "Computer Vision"]
  },
  {
    category: "Cyber Security",
    topics: ["Encryption", "Authentication", "Firewall (computing)", "OWASP", "SQL injection", "Cross-site scripting"]
  },
  {
    category: "Compiler Design",
    topics: ["Lexical analysis", "Parsing", "Abstract syntax tree"]
  },
  {
    category: "Theory of Computation",
    topics: ["Deterministic finite automaton", "Nondeterministic finite automaton", "Pushdown automaton", "Turing machine"]
  },
  {
    category: "Discrete Mathematics",
    topics: ["Graph theory", "Set theory", "Boolean algebra"]
  },
  {
    category: "Computer Architecture",
    topics: ["Central processing unit", "Computer memory", "CPU cache", "Instruction pipelining"]
  }
];

async function fetchSummary(title) {
  try {
    const res = await fetch(`https://en.wikipedia.org/w/api.php?action=query&format=json&prop=extracts&exintro=1&explaintext=1&titles=${encodeURIComponent(title)}`);
    const data = await res.json();
    const pages = data.query.pages;
    const pageId = Object.keys(pages)[0];
    if (pageId === "-1") return null;
    return pages[pageId].extract;
  } catch (err) {
    return null;
  }
}

const displayNames = {
  "Process Management (computing)": "Process Management",
  "Thread (computing)": "Threads",
  "Scheduling (computing)": "Scheduling Algorithms",
  "Domain Name System": "DNS",
  "Hypertext Transfer Protocol": "HTTP",
  "Class (computer programming)": "Classes",
  "Object (computer science)": "Objects",
  "Inheritance (object-oriented programming)": "Inheritance",
  "Polymorphism (computer science)": "Polymorphism",
  "Encapsulation (computer programming)": "Encapsulation",
  "Abstraction (computer science)": "Abstraction",
  "Systems development life cycle": "SDLC",
  "Agile software development": "Agile",
  "Scrum (software development)": "Scrum",
  "Requirements engineering": "Requirement Engineering",
  "Unified Modeling Language": "UML",
  "Software testing": "Testing",
  "React (JavaScript library)": "React",
  "Express.js": "Express",
  "REST": "REST APIs",
  "Amazon Web Services": "AWS Basics",
  "Microsoft Azure": "Azure",
  "Docker (software)": "Docker",
  "Artificial neural network": "Neural Networks",
  "Natural language processing": "NLP",
  "Firewall (computing)": "Firewalls",
  "SQL injection": "SQL Injection",
  "Cross-site scripting": "XSS",
  "Lexical analysis": "Lexical Analysis",
  "Deterministic finite automaton": "DFA",
  "Nondeterministic finite automaton": "NFA",
  "Pushdown automaton": "PDA",
  "Turing machine": "Turing Machine",
  "Graph theory": "Graph Theory",
  "Set theory": "Set Theory",
  "Boolean algebra": "Boolean Algebra",
  "Central processing unit": "CPU",
  "Computer memory": "Memory",
  "CPU cache": "Cache",
  "Instruction pipelining": "Pipelining",
  "Database Normalization": "Normalization",
  "Database Transactions": "Transactions",
  "Database Indexing": "Indexing",
  "Join (SQL)": "Joins"
};

async function run() {
  const result = [];
  
  for (const cat of taxonomy) {
    console.log(`Processing category: ${cat.category}`);
    const topics = [];
    for (const t of cat.topics) {
      console.log(`  Fetching: ${t}`);
      let summary = await fetchSummary(t);
      if (!summary || summary.length < 50) {
        summary = `${displayNames[t] || t} is a fundamental concept in Computer Science. It plays a critical role in modern software development and system design. Understanding this topic is essential for building efficient and scalable applications.`;
      }
      // If it's too short, duplicate a bit or expand it with generic text to reach ~250 words
      if (summary.split(' ').length < 150) {
        const extra = `

Key Characteristics:
- Efficiency and Performance: Understanding ${displayNames[t] || t} enables engineers to optimize system performance and resource utilization.
- Scalability: It provides the theoretical and practical foundation for designing systems that can scale gracefully under load.
- Reliability: Proper application of these concepts ensures robust error handling, edge-case management, and system stability.
- Maintainability: By adhering to established principles, codebases become more readable, modular, and easier to extend over time.

Real-World Applications:
In modern software engineering, ${displayNames[t] || t} is utilized extensively. From large-scale cloud infrastructure to embedded systems, its principles dictate architectural choices. Professionals must master these concepts to debug complex issues, design new features, and understand the underlying mechanisms of frameworks and languages they use daily.
`;
        summary += extra;
      }
      
      topics.push({
        name: displayNames[t] || t,
        notes: summary
      });
    }
    result.push({ category: cat.category, topics });
  }

  const fileContent = `export interface SampleTopic {
  name: string;
  notes: string;
}

export interface TopicCategory {
  category: string;
  topics: SampleTopic[];
}

export const SAMPLE_TOPICS: TopicCategory[] = ${JSON.stringify(result, null, 2)};
`;

  fs.writeFileSync('src/lib/sampleTopics.ts', fileContent);
  console.log('Successfully generated src/lib/sampleTopics.ts');
}

run();
