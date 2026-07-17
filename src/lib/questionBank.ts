import { QuizQuestion } from "@/types/study";

// We store questions by an internal category key
export const questionBank: Record<string, Omit<QuizQuestion, "id">[]> = {
  python: [
    {
      question: "Which keyword is used to define a function in Python?",
      options: ["def", "function", "define", "lambda"],
      correctAnswer: "def",
      difficulty: "easy",
      topic: "Python",
      explanation: "The 'def' keyword is the standard way to declare a function in Python."
    },
    {
      question: "What is the correct file extension for Python files?",
      options: [".py", ".python", ".pyt", ".pt"],
      correctAnswer: ".py",
      difficulty: "easy",
      topic: "Python",
      explanation: "Python source files end with the .py extension."
    },
    {
      question: "Which of the following is mutable in Python?",
      options: ["List", "Tuple", "String", "Integer"],
      correctAnswer: "List",
      difficulty: "easy",
      topic: "Python",
      explanation: "Lists are mutable sequences, meaning their contents can be modified after creation. Tuples and Strings are immutable."
    },
    {
      question: "How do you insert comments in Python code?",
      options: ["# This is a comment", "// This is a comment", "/* This is a comment */", "<!-- This is a comment -->"],
      correctAnswer: "# This is a comment",
      difficulty: "easy",
      topic: "Python",
      explanation: "Python uses the hash character (#) for single-line comments."
    },
    {
      question: "What does the `len()` function do?",
      options: ["Returns the number of items in an object", "Returns the memory size of an object", "Returns the string representation", "Returns the largest element"],
      correctAnswer: "Returns the number of items in an object",
      difficulty: "easy",
      topic: "Python",
      explanation: "`len()` is a built-in function that returns the length (the number of items) of an object like a list or string."
    },
    {
      question: "What will be the output of `print(2 ** 3)`?",
      options: ["8", "6", "9", "Error"],
      correctAnswer: "8",
      difficulty: "medium",
      topic: "Python",
      explanation: "The `**` operator acts as the exponentiation operator. 2 to the power of 3 is 8."
    },
    {
      question: "Which collection does not allow duplicate members?",
      options: ["Set", "List", "Tuple", "Dictionary"],
      correctAnswer: "Set",
      difficulty: "medium",
      topic: "Python",
      explanation: "Sets are unordered collections of unique elements. They automatically remove duplicate values."
    },
    {
      question: "What is the result of `type({})`?",
      options: ["<class 'dict'>", "<class 'set'>", "<class 'tuple'>", "<class 'object'>"],
      correctAnswer: "<class 'dict'>",
      difficulty: "medium",
      topic: "Python",
      explanation: "An empty pair of curly braces `{}` initializes an empty dictionary, not a set."
    },
    {
      question: "How can you handle exceptions in Python?",
      options: ["try...except", "try...catch", "do...except", "catch...finally"],
      correctAnswer: "try...except",
      difficulty: "medium",
      topic: "Python",
      explanation: "Python uses `try` and `except` blocks to handle exceptions gracefully, unlike Java's try/catch."
    },
    {
      question: "What does the `yield` keyword do?",
      options: ["Returns a generator object", "Exits a function", "Yields thread execution", "Throws an exception"],
      correctAnswer: "Returns a generator object",
      difficulty: "medium",
      topic: "Python",
      explanation: "The `yield` keyword pauses function execution, saves its state, and returns a generator iterator."
    },
    {
      question: "What is a decorator in Python?",
      options: ["A function that modifies the behavior of another function", "A class for styling UI elements", "A syntax for defining variables", "An error handling mechanism"],
      correctAnswer: "A function that modifies the behavior of another function",
      difficulty: "medium",
      topic: "Python",
      explanation: "Decorators are a very powerful and useful tool in Python that allows programmers to modify the behavior of a function or class using the `@` syntax."
    },
    {
      question: "Which of the following is true regarding the Global Interpreter Lock (GIL)?",
      options: ["It prevents multiple native threads from executing Python bytecodes at once", "It improves multi-core processing performance", "It guarantees thread-safety for all data structures", "It is only present in PyPy"],
      correctAnswer: "It prevents multiple native threads from executing Python bytecodes at once",
      difficulty: "hard",
      topic: "Python",
      explanation: "In CPython, the GIL is a mutex that protects access to Python objects, preventing multiple threads from executing Python bytecodes concurrently."
    },
    {
      question: "What is the time complexity of searching for a value in a Python set?",
      options: ["O(1) average case", "O(n) average case", "O(log n) average case", "O(n log n) average case"],
      correctAnswer: "O(1) average case",
      difficulty: "hard",
      topic: "Python",
      explanation: "Python sets are implemented using hash tables, so average case time complexity for search/insert/delete is O(1)."
    },
    {
      question: "What is the primary difference between `__new__` and `__init__`?",
      options: ["__new__ creates a new instance; __init__ initializes it", "__init__ creates a new instance; __new__ initializes it", "They are aliases for the same method", "__new__ is used for old-style classes only"],
      correctAnswer: "__new__ creates a new instance; __init__ initializes it",
      difficulty: "hard",
      topic: "Python",
      explanation: "`__new__` is a static method responsible for creating and returning the object instance, while `__init__` simply initializes the instance passed to it."
    }
  ],
  dbms: [
    {
      question: "What does DBMS stand for?",
      options: ["Database Management System", "Data Board Management System", "Database Main System", "Data Base Minimal System"],
      correctAnswer: "Database Management System",
      difficulty: "easy",
      topic: "DBMS",
      explanation: "DBMS stands for Database Management System, a software package designed to define, manipulate, retrieve and manage data in a database."
    },
    {
      question: "Which of the following is an example of an RDBMS?",
      options: ["MySQL", "MongoDB", "Redis", "Cassandra"],
      correctAnswer: "MySQL",
      difficulty: "easy",
      topic: "DBMS",
      explanation: "MySQL is a Relational Database Management System (RDBMS). The others are NoSQL databases."
    },
    {
      question: "What is a Primary Key?",
      options: ["A column that uniquely identifies each row in a table", "A column that links two tables together", "A key used to encrypt the database", "The first column in a table"],
      correctAnswer: "A column that uniquely identifies each row in a table",
      difficulty: "easy",
      topic: "DBMS",
      explanation: "A primary key is a specific choice of a minimal set of attributes (columns) that uniquely specify a tuple (row) in a relation (table)."
    },
    {
      question: "What does SQL stand for?",
      options: ["Structured Query Language", "Sequential Query Language", "Standard Query Language", "Structured Question Language"],
      correctAnswer: "Structured Query Language",
      difficulty: "easy",
      topic: "SQL",
      explanation: "SQL stands for Structured Query Language, the standard language for relational database management systems."
    },
    {
      question: "What does the 'A' in ACID properties stand for?",
      options: ["Atomicity", "Accuracy", "Availability", "Authentication"],
      correctAnswer: "Atomicity",
      difficulty: "easy",
      topic: "DBMS",
      explanation: "In database systems, ACID refers to Atomicity, Consistency, Isolation, and Durability."
    },
    {
      question: "Which normal form removes partial dependencies?",
      options: ["2NF", "1NF", "3NF", "BCNF"],
      correctAnswer: "2NF",
      difficulty: "medium",
      topic: "DBMS",
      explanation: "Second Normal Form (2NF) ensures that all non-key attributes are fully functionally dependent on the primary key, removing partial dependencies."
    },
    {
      question: "What is a Foreign Key?",
      options: ["An attribute that refers to the primary key of another table", "A key that is automatically generated", "A key used for indexing only", "An alternate key"],
      correctAnswer: "An attribute that refers to the primary key of another table",
      difficulty: "medium",
      topic: "DBMS",
      explanation: "A foreign key is a field (or collection of fields) in one table, that refers to the primary key in another table."
    },
    {
      question: "Which SQL statement is used to remove all records from a table without removing the table structure?",
      options: ["TRUNCATE", "DROP", "DELETE *", "REMOVE"],
      correctAnswer: "TRUNCATE",
      difficulty: "medium",
      topic: "SQL",
      explanation: "The TRUNCATE statement deletes all rows from a table and frees the space, but the table structure remains."
    },
    {
      question: "What is the difference between a clustered and non-clustered index?",
      options: ["Clustered determines physical order; non-clustered does not", "Non-clustered is faster for writes", "Clustered allows duplicates; non-clustered does not", "There is no difference"],
      correctAnswer: "Clustered determines physical order; non-clustered does not",
      difficulty: "medium",
      topic: "DBMS",
      explanation: "A clustered index alters the physical order of the rows in the table. A table can only have one clustered index."
    },
    {
      question: "Which SQL clause is used to filter the results of a GROUP BY?",
      options: ["HAVING", "WHERE", "FILTER", "ORDER BY"],
      correctAnswer: "HAVING",
      difficulty: "medium",
      topic: "SQL",
      explanation: "The HAVING clause was added to SQL because the WHERE keyword cannot be used with aggregate functions."
    },
    {
      question: "What is a Dirty Read in database transactions?",
      options: ["Reading uncommitted data from another transaction", "Reading data that has been deleted", "Reading corrupted data blocks", "Reading the same row twice with different results"],
      correctAnswer: "Reading uncommitted data from another transaction",
      difficulty: "hard",
      topic: "DBMS",
      explanation: "A dirty read occurs when a transaction is allowed to read data from a row that has been modified by another running transaction and not yet committed."
    },
    {
      question: "Which normal form deals with multi-valued dependencies?",
      options: ["4NF", "3NF", "BCNF", "5NF"],
      correctAnswer: "4NF",
      difficulty: "hard",
      topic: "DBMS",
      explanation: "Fourth Normal Form (4NF) is the next level of normalization after BCNF, concerned with eliminating independent multi-valued dependencies."
    },
    {
      question: "In the context of transaction isolation levels, which level prevents Phantom Reads?",
      options: ["Serializable", "Read Uncommitted", "Read Committed", "Repeatable Read"],
      correctAnswer: "Serializable",
      difficulty: "hard",
      topic: "DBMS",
      explanation: "Serializable is the highest isolation level. It prevents dirty reads, non-repeatable reads, and phantom reads."
    }
  ],
  os: [
    {
      question: "What is the core of the operating system called?",
      options: ["Kernel", "Shell", "GUI", "Command Prompt"],
      correctAnswer: "Kernel",
      difficulty: "easy",
      topic: "Operating System",
      explanation: "The kernel is the core component of an operating system. It manages the system's resources and the communication between hardware and software components."
    },
    {
      question: "Which scheduling algorithm assigns the CPU to the process with the shortest execution time?",
      options: ["SJF", "FCFS", "Round Robin", "Priority"],
      correctAnswer: "SJF",
      difficulty: "easy",
      topic: "Operating System",
      explanation: "Shortest Job First (SJF) selects for execution the waiting process with the smallest execution time."
    },
    {
      question: "What does GUI stand for?",
      options: ["Graphical User Interface", "General User Interface", "Global User Interaction", "Graphical Unit Interface"],
      correctAnswer: "Graphical User Interface",
      difficulty: "easy",
      topic: "Operating System",
      explanation: "A Graphical User Interface (GUI) is a form of user interface that allows users to interact with electronic devices through graphical icons."
    },
    {
      question: "What is a Process?",
      options: ["A program in execution", "A hardware component", "A text file containing code", "An interrupt signal"],
      correctAnswer: "A program in execution",
      difficulty: "easy",
      topic: "Operating System",
      explanation: "A process is simply a program in execution, including the current values of the program counter, registers, and variables."
    },
    {
      question: "What is a thread?",
      options: ["A lightweight process", "A physical wire", "A network connection", "A type of memory segment"],
      correctAnswer: "A lightweight process",
      difficulty: "medium",
      topic: "Operating System",
      explanation: "A thread is the smallest sequence of programmed instructions that can be managed independently by a scheduler. Threads within the same process share memory."
    },
    {
      question: "What is a deadlock?",
      options: ["A state where a set of processes are blocked because each process is holding a resource and waiting for another resource acquired by some other process", "When the CPU halts due to overheating", "When a process runs in an infinite loop", "When memory is full"],
      correctAnswer: "A state where a set of processes are blocked because each process is holding a resource and waiting for another resource acquired by some other process",
      difficulty: "medium",
      topic: "Operating System",
      explanation: "Deadlock is a specific scenario where processes are mutually waiting for resources held by each other, causing all of them to stall indefinitely."
    },
    {
      question: "What is virtual memory?",
      options: ["A memory management technique that creates an illusion of a large main memory", "Memory located on a remote server", "Cache memory built into the CPU", "Memory allocated only to the kernel"],
      correctAnswer: "A memory management technique that creates an illusion of a large main memory",
      difficulty: "medium",
      topic: "Operating System",
      explanation: "Virtual memory allows the OS to use disk space as an extension of RAM, allowing processes to be larger than the physical memory."
    },
    {
      question: "What is Context Switching?",
      options: ["Saving the state of a process and loading the state of another process", "Changing the OS theme", "Switching from user mode to kernel mode", "Shutting down the CPU"],
      correctAnswer: "Saving the state of a process and loading the state of another process",
      difficulty: "medium",
      topic: "Operating System",
      explanation: "Context switching enables multiple processes to share a single CPU, and is an essential feature of a multitasking operating system."
    },
    {
      question: "What is a semaphore?",
      options: ["A synchronization tool used to control access to shared resources", "A hardware component for memory", "A type of network protocol", "An encryption standard"],
      correctAnswer: "A synchronization tool used to control access to shared resources",
      difficulty: "medium",
      topic: "Operating System",
      explanation: "A semaphore is an integer variable that, apart from initialization, is accessed only through two standard atomic operations: wait() and signal()."
    },
    {
      question: "What is the phenomenon called when a system spends more time paging than executing processes?",
      options: ["Thrashing", "Deadlock", "Starvation", "Aging"],
      correctAnswer: "Thrashing",
      difficulty: "hard",
      topic: "Operating System",
      explanation: "Thrashing occurs when a computer's virtual memory subsystem is in a constant state of paging, rapidly exchanging data in memory for data on disk, to the exclusion of most application-level processing."
    },
    {
      question: "Which of the following is NOT a necessary condition for deadlock?",
      options: ["Preemption", "Mutual Exclusion", "Hold and Wait", "Circular Wait"],
      correctAnswer: "Preemption",
      difficulty: "hard",
      topic: "Operating System",
      explanation: "The four Coffman conditions for deadlock are: Mutual Exclusion, Hold and Wait, NO Preemption, and Circular Wait."
    },
    {
      question: "What is the Belady's Anomaly?",
      options: ["Increasing the number of page frames results in an increase in the number of page faults", "The CPU gets slower over time", "A process executes faster on fewer cores", "Deadlock occurs even with infinite resources"],
      correctAnswer: "Increasing the number of page frames results in an increase in the number of page faults",
      difficulty: "hard",
      topic: "Operating System",
      explanation: "Belady's anomaly is the phenomenon in which increasing the number of page frames results in an increase in the number of page faults for certain memory access patterns, typically observed with FIFO page replacement."
    }
  ],
  networks: [
    {
      question: "What does IP stand for in TCP/IP?",
      options: ["Internet Protocol", "Internal Protocol", "Internet Provider", "International Protocol"],
      correctAnswer: "Internet Protocol",
      difficulty: "easy",
      topic: "Computer Networks",
      explanation: "IP stands for Internet Protocol, which is the principal set of rules for routing and addressing packets of data so they can travel across networks."
    },
    {
      question: "How many layers are in the OSI model?",
      options: ["7", "4", "5", "6"],
      correctAnswer: "7",
      difficulty: "easy",
      topic: "Computer Networks",
      explanation: "The OSI model consists of 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, and Application."
    },
    {
      question: "Which protocol is used to browse the web?",
      options: ["HTTP/HTTPS", "FTP", "SMTP", "SSH"],
      correctAnswer: "HTTP/HTTPS",
      difficulty: "easy",
      topic: "Computer Networks",
      explanation: "Hypertext Transfer Protocol (HTTP) and its secure version (HTTPS) are the foundation of data communication for the World Wide Web."
    },
    {
      question: "What is a MAC address?",
      options: ["A unique physical address assigned to a network interface", "An IP address for Macintosh computers", "A routing protocol", "A memory allocation address"],
      correctAnswer: "A unique physical address assigned to a network interface",
      difficulty: "medium",
      topic: "Computer Networks",
      explanation: "A Media Access Control (MAC) address is a unique identifier assigned to a network interface controller (NIC) for use as a network address in communications within a network segment."
    },
    {
      question: "What does DNS do?",
      options: ["Translates domain names to IP addresses", "Assigns IP addresses to devices", "Encrypts web traffic", "Routes packets between networks"],
      correctAnswer: "Translates domain names to IP addresses",
      difficulty: "medium",
      topic: "Computer Networks",
      explanation: "The Domain Name System (DNS) translates human-readable domain names (e.g., www.example.com) to machine-readable IP addresses (e.g., 192.0.2.1)."
    },
    {
      question: "Which of the following is a connection-oriented protocol?",
      options: ["TCP", "UDP", "IP", "ICMP"],
      correctAnswer: "TCP",
      difficulty: "medium",
      topic: "Computer Networks",
      explanation: "Transmission Control Protocol (TCP) is connection-oriented, meaning a connection must be established before data can be sent. It provides reliable, ordered, and error-checked delivery."
    },
    {
      question: "What is the purpose of the ARP protocol?",
      options: ["To map IP network addresses to MAC hardware addresses", "To assign IP addresses to hosts", "To route packets over the internet", "To resolve domain names"],
      correctAnswer: "To map IP network addresses to MAC hardware addresses",
      difficulty: "medium",
      topic: "Computer Networks",
      explanation: "Address Resolution Protocol (ARP) is used to resolve a known IPv4 address to its corresponding MAC address."
    },
    {
      question: "Which port is used by default for HTTPS traffic?",
      options: ["443", "80", "22", "21"],
      correctAnswer: "443",
      difficulty: "medium",
      topic: "Computer Networks",
      explanation: "Port 443 is the default port used for secure web browser communication (HTTPS). Port 80 is used for unencrypted HTTP."
    },
    {
      question: "What is the size of an IPv6 address?",
      options: ["128 bits", "32 bits", "64 bits", "256 bits"],
      correctAnswer: "128 bits",
      difficulty: "hard",
      topic: "Computer Networks",
      explanation: "IPv6 addresses are 128 bits long, allowing for vastly more unique addresses than the 32-bit IPv4 standard."
    },
    {
      question: "What is a subnet mask used for?",
      options: ["To distinguish the network portion from the host portion of an IP address", "To hide the IP address from external networks", "To encrypt packet headers", "To speed up routing"],
      correctAnswer: "To distinguish the network portion from the host portion of an IP address",
      difficulty: "hard",
      topic: "Computer Networks",
      explanation: "A subnet mask is a 32-bit number that masks an IP address, dividing the IP address into network address and host address."
    },
    {
      question: "Which protocol operates at the Data Link layer of the OSI model?",
      options: ["Ethernet", "IP", "TCP", "HTTP"],
      correctAnswer: "Ethernet",
      difficulty: "hard",
      topic: "Computer Networks",
      explanation: "Ethernet operates primarily at the Physical layer (Layer 1) and the Data Link layer (Layer 2) of the OSI model."
    }
  ],
  dsa: [
    {
      question: "What is a data structure?",
      options: ["A specialized format for organizing, processing, retrieving and storing data", "A type of variable", "A programming language paradigm", "A hardware component"],
      correctAnswer: "A specialized format for organizing, processing, retrieving and storing data",
      difficulty: "easy",
      topic: "Data Structures",
      explanation: "A data structure is a way of organizing and storing data in a computer so that it can be accessed and modified efficiently."
    },
    {
      question: "Which data structure operates on a Last In First Out (LIFO) principle?",
      options: ["Stack", "Queue", "Array", "Linked List"],
      correctAnswer: "Stack",
      difficulty: "easy",
      topic: "Data Structures",
      explanation: "A stack is a linear data structure that follows the LIFO principle, where the last element added is the first one removed."
    },
    {
      question: "What is the worst-case time complexity of searching for an element in an unsorted array?",
      options: ["O(n)", "O(1)", "O(log n)", "O(n^2)"],
      correctAnswer: "O(n)",
      difficulty: "easy",
      topic: "Data Structures",
      explanation: "In the worst case, you might have to check every element in the array, resulting in a linear time complexity of O(n)."
    },
    {
      question: "Which algorithm uses the divide-and-conquer strategy?",
      options: ["Merge Sort", "Bubble Sort", "Insertion Sort", "Selection Sort"],
      correctAnswer: "Merge Sort",
      difficulty: "medium",
      topic: "Algorithms",
      explanation: "Merge Sort recursively divides the array into halves until each subarray contains a single element, then merges them back in sorted order."
    },
    {
      question: "What is the primary advantage of a Linked List over an Array?",
      options: ["Dynamic size and efficient insertions/deletions", "O(1) random access time", "Requires less memory", "Better cache locality"],
      correctAnswer: "Dynamic size and efficient insertions/deletions",
      difficulty: "medium",
      topic: "Data Structures",
      explanation: "Linked lists can easily grow and shrink in size, and inserting or deleting a node does not require shifting elements, unlike in an array."
    },
    {
      question: "What is the average time complexity of Quick Sort?",
      options: ["O(n log n)", "O(n^2)", "O(n)", "O(log n)"],
      correctAnswer: "O(n log n)",
      difficulty: "medium",
      topic: "Algorithms",
      explanation: "Quick sort has an average time complexity of O(n log n), although its worst-case is O(n^2)."
    },
    {
      question: "Which data structure is ideal for implementing a priority queue?",
      options: ["Heap", "Stack", "Linked List", "Array"],
      correctAnswer: "Heap",
      difficulty: "medium",
      topic: "Data Structures",
      explanation: "A binary heap is commonly used to implement a priority queue because it allows efficient extraction of the maximum or minimum element."
    },
    {
      question: "What is a Binary Search Tree (BST)?",
      options: ["A tree where the left child is smaller and right child is greater than the parent", "A tree with at most two leaf nodes", "A tree used only for binary data", "A tree that must be perfectly balanced"],
      correctAnswer: "A tree where the left child is smaller and right child is greater than the parent",
      difficulty: "medium",
      topic: "Data Structures",
      explanation: "In a BST, for any given node, all values in its left subtree are smaller, and all values in its right subtree are larger."
    },
    {
      question: "What is the time complexity of searching in a perfectly balanced BST?",
      options: ["O(log n)", "O(n)", "O(1)", "O(n log n)"],
      correctAnswer: "O(log n)",
      difficulty: "hard",
      topic: "Data Structures",
      explanation: "In a perfectly balanced BST, the height is log(n). Since a search traverses from root to leaf, it takes O(log n) time."
    },
    {
      question: "What problem does Dijkstra's Algorithm solve?",
      options: ["Single-source shortest path", "All-pairs shortest path", "Minimum spanning tree", "Maximum flow"],
      correctAnswer: "Single-source shortest path",
      difficulty: "hard",
      topic: "Algorithms",
      explanation: "Dijkstra's algorithm finds the shortest paths between a single source node and all other nodes in a graph with non-negative edge weights."
    },
    {
      question: "In Dynamic Programming, what does 'memoization' refer to?",
      options: ["Caching the results of expensive function calls", "Writing comments in the code", "Allocating memory at runtime", "Optimizing the compiler"],
      correctAnswer: "Caching the results of expensive function calls",
      difficulty: "hard",
      topic: "Algorithms",
      explanation: "Memoization is a top-down approach where the results of expensive, recurring subproblem function calls are cached (stored) to avoid redundant computation."
    }
  ]
};
