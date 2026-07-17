import { QuizQuestion } from "@/types/study";

import { pythonQuestions } from "./python";
import { javaQuestions } from "./java";
import { cQuestions } from "./c";
import { cppQuestions } from "./cpp";
import { arraysQuestions } from "./arrays";
import { linkedListsQuestions } from "./linkedLists";
import { stacksQuestions } from "./stacks";
import { queuesQuestions } from "./queues";
import { treesQuestions } from "./trees";
import { binarySearchTreesQuestions } from "./binarySearchTrees";
import { heapsQuestions } from "./heaps";
import { graphsQuestions } from "./graphs";
import { hashTablesQuestions } from "./hashTables";
import { searchingQuestions } from "./searching";
import { sortingQuestions } from "./sorting";
import { dynamicProgrammingQuestions } from "./dynamicProgramming";
import { greedyAlgorithmsQuestions } from "./greedyAlgorithms";
import { backtrackingQuestions } from "./backtracking";
import { introductionToDbmsQuestions } from "./introductionToDbms";
import { erModelQuestions } from "./erModel";
import { keysQuestions } from "./keys";
import { sqlQuestions } from "./sql";
import { joinsQuestions } from "./joins";
import { normalizationQuestions } from "./normalization";
import { transactionsQuestions } from "./transactions";
import { indexingQuestions } from "./indexing";
import { acidPropertiesQuestions } from "./acidProperties";
import { processesQuestions } from "./processes";
import { threadsQuestions } from "./threads";
import { cpuSchedulingQuestions } from "./cpuScheduling";
import { deadlockQuestions } from "./deadlock";
import { memoryManagementQuestions } from "./memoryManagement";
import { pagingQuestions } from "./paging";
import { segmentationQuestions } from "./segmentation";
import { virtualMemoryQuestions } from "./virtualMemory";
import { synchronizationQuestions } from "./synchronization";
import { osiModelQuestions } from "./osiModel";
import { tcpIpQuestions } from "./tcpIp";
import { ipAddressingQuestions } from "./ipAddressing";
import { routingQuestions } from "./routing";
import { switchingQuestions } from "./switching";
import { dnsQuestions } from "./dns";
import { httpQuestions } from "./http";
import { httpsQuestions } from "./https";
import { tcpQuestions } from "./tcp";
import { udpQuestions } from "./udp";
import { classesQuestions } from "./classes";
import { objectsQuestions } from "./objects";
import { encapsulationQuestions } from "./encapsulation";
import { inheritanceQuestions } from "./inheritance";
import { polymorphismQuestions } from "./polymorphism";
import { abstractionQuestions } from "./abstraction";
import { sdlcQuestions } from "./sdlc";
import { agileQuestions } from "./agile";
import { scrumQuestions } from "./scrum";
import { waterfallQuestions } from "./waterfall";
import { umlQuestions } from "./uml";
import { requirementEngineeringQuestions } from "./requirementEngineering";
import { testingQuestions } from "./testing";
import { htmlQuestions } from "./html";
import { cssQuestions } from "./css";
import { javascriptQuestions } from "./javascript";
import { reactQuestions } from "./react";
import { nodeJsQuestions } from "./nodeJs";
import { expressJsQuestions } from "./expressJs";
import { restApisQuestions } from "./restApis";
import { awsQuestions } from "./aws";
import { azureQuestions } from "./azure";
import { dockerQuestions } from "./docker";
import { kubernetesQuestions } from "./kubernetes";
import { machineLearningQuestions } from "./machineLearning";
import { deepLearningQuestions } from "./deepLearning";
import { neuralNetworksQuestions } from "./neuralNetworks";
import { nlpQuestions } from "./nlp";
import { computerVisionQuestions } from "./computerVision";
import { cryptographyQuestions } from "./cryptography";
import { authenticationQuestions } from "./authentication";
import { authorizationQuestions } from "./authorization";
import { sqlInjectionQuestions } from "./sqlInjection";
import { xssQuestions } from "./xss";
import { firewallsQuestions } from "./firewalls";
import { malwareQuestions } from "./malware";
import { lexicalAnalysisQuestions } from "./lexicalAnalysis";
import { parsingQuestions } from "./parsing";
import { syntaxTreeQuestions } from "./syntaxTree";
import { codeGenerationQuestions } from "./codeGeneration";
import { dfaQuestions } from "./dfa";
import { nfaQuestions } from "./nfa";
import { pdaQuestions } from "./pda";
import { turingMachineQuestions } from "./turingMachine";
import { cpuQuestions } from "./cpu";
import { memoryQuestions } from "./memory";
import { cacheQuestions } from "./cache";
import { pipeliningQuestions } from "./pipelining";
import { instructionCycleQuestions } from "./instructionCycle";
import { setsQuestions } from "./sets";
import { relationsQuestions } from "./relations";
import { graphTheoryQuestions } from "./graphTheory";
import { booleanAlgebraQuestions } from "./booleanAlgebra";
import { combinatoricsQuestions } from "./combinatorics";
import { operatingSystemsQuestions } from "./operatingSystems";
import { dbmsQuestions } from "./dbms";
import { computerNetworksQuestions } from "./computerNetworks";

export const questionBank: Record<string, Omit<QuizQuestion, "id">[]> = {
  "python": pythonQuestions,
  "java": javaQuestions,
  "c": cQuestions,
  "cpp": cppQuestions,
  "arrays": arraysQuestions,
  "linkedLists": linkedListsQuestions,
  "stacks": stacksQuestions,
  "queues": queuesQuestions,
  "trees": treesQuestions,
  "binarySearchTrees": binarySearchTreesQuestions,
  "heaps": heapsQuestions,
  "graphs": graphsQuestions,
  "hashTables": hashTablesQuestions,
  "searching": searchingQuestions,
  "sorting": sortingQuestions,
  "dynamicProgramming": dynamicProgrammingQuestions,
  "greedyAlgorithms": greedyAlgorithmsQuestions,
  "backtracking": backtrackingQuestions,
  "introductionToDbms": introductionToDbmsQuestions,
  "erModel": erModelQuestions,
  "keys": keysQuestions,
  "sql": sqlQuestions,
  "joins": joinsQuestions,
  "normalization": normalizationQuestions,
  "transactions": transactionsQuestions,
  "indexing": indexingQuestions,
  "acidProperties": acidPropertiesQuestions,
  "processes": processesQuestions,
  "threads": threadsQuestions,
  "cpuScheduling": cpuSchedulingQuestions,
  "deadlock": deadlockQuestions,
  "memoryManagement": memoryManagementQuestions,
  "paging": pagingQuestions,
  "segmentation": segmentationQuestions,
  "virtualMemory": virtualMemoryQuestions,
  "synchronization": synchronizationQuestions,
  "osiModel": osiModelQuestions,
  "tcpIp": tcpIpQuestions,
  "ipAddressing": ipAddressingQuestions,
  "routing": routingQuestions,
  "switching": switchingQuestions,
  "dns": dnsQuestions,
  "http": httpQuestions,
  "https": httpsQuestions,
  "tcp": tcpQuestions,
  "udp": udpQuestions,
  "classes": classesQuestions,
  "objects": objectsQuestions,
  "encapsulation": encapsulationQuestions,
  "inheritance": inheritanceQuestions,
  "polymorphism": polymorphismQuestions,
  "abstraction": abstractionQuestions,
  "sdlc": sdlcQuestions,
  "agile": agileQuestions,
  "scrum": scrumQuestions,
  "waterfall": waterfallQuestions,
  "uml": umlQuestions,
  "requirementEngineering": requirementEngineeringQuestions,
  "testing": testingQuestions,
  "html": htmlQuestions,
  "css": cssQuestions,
  "javascript": javascriptQuestions,
  "react": reactQuestions,
  "nodeJs": nodeJsQuestions,
  "expressJs": expressJsQuestions,
  "restApis": restApisQuestions,
  "aws": awsQuestions,
  "azure": azureQuestions,
  "docker": dockerQuestions,
  "kubernetes": kubernetesQuestions,
  "machineLearning": machineLearningQuestions,
  "deepLearning": deepLearningQuestions,
  "neuralNetworks": neuralNetworksQuestions,
  "nlp": nlpQuestions,
  "computerVision": computerVisionQuestions,
  "cryptography": cryptographyQuestions,
  "authentication": authenticationQuestions,
  "authorization": authorizationQuestions,
  "sqlInjection": sqlInjectionQuestions,
  "xss": xssQuestions,
  "firewalls": firewallsQuestions,
  "malware": malwareQuestions,
  "lexicalAnalysis": lexicalAnalysisQuestions,
  "parsing": parsingQuestions,
  "syntaxTree": syntaxTreeQuestions,
  "codeGeneration": codeGenerationQuestions,
  "dfa": dfaQuestions,
  "nfa": nfaQuestions,
  "pda": pdaQuestions,
  "turingMachine": turingMachineQuestions,
  "cpu": cpuQuestions,
  "memory": memoryQuestions,
  "cache": cacheQuestions,
  "pipelining": pipeliningQuestions,
  "instructionCycle": instructionCycleQuestions,
  "sets": setsQuestions,
  "relations": relationsQuestions,
  "graphTheory": graphTheoryQuestions,
  "booleanAlgebra": booleanAlgebraQuestions,
  "combinatorics": combinatoricsQuestions,
  "operatingSystems": operatingSystemsQuestions,
  "dbms": dbmsQuestions,
  "computerNetworks": computerNetworksQuestions,
};
