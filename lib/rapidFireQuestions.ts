/**
 * Rapid-fire technical questions
 * Quick conceptual questions to test knowledge and thinking speed
 */

export interface RapidFireQuestion {
  id: string;
  question: string;
  category: 'algorithms' | 'data-structures' | 'system-design' | 'programming' | 'databases';
  timeLimit: number; // in seconds
}

export const rapidFireQuestions: RapidFireQuestion[] = [
  {
    id: 'rf-001',
    question: 'What is the time complexity of binary search in a sorted array?',
    category: 'algorithms',
    timeLimit: 15
  },
  {
    id: 'rf-002',
    question: 'Explain the difference between a stack and a queue.',
    category: 'data-structures',
    timeLimit: 15
  },
  {
    id: 'rf-003',
    question: 'What is the purpose of an index in a database?',
    category: 'databases',
    timeLimit: 15
  },
  {
    id: 'rf-004',
    question: 'What is the difference between synchronous and asynchronous programming?',
    category: 'programming',
    timeLimit: 15
  },
  {
    id: 'rf-005',
    question: 'Explain what a hash table is and its average time complexity for lookups.',
    category: 'data-structures',
    timeLimit: 15
  },
  {
    id: 'rf-006',
    question: 'What is the difference between horizontal and vertical scaling?',
    category: 'system-design',
    timeLimit: 15
  },
  {
    id: 'rf-007',
    question: 'What is a deadlock in concurrent programming?',
    category: 'programming',
    timeLimit: 15
  },
  {
    id: 'rf-008',
    question: 'Explain the concept of Big O notation.',
    category: 'algorithms',
    timeLimit: 15
  },
  {
    id: 'rf-009',
    question: 'What is the difference between SQL and NoSQL databases?',
    category: 'databases',
    timeLimit: 15
  },
  {
    id: 'rf-010',
    question: 'What is a RESTful API and what are its key principles?',
    category: 'system-design',
    timeLimit: 15
  },
  {
    id: 'rf-011',
    question: 'Explain the difference between a linked list and an array.',
    category: 'data-structures',
    timeLimit: 15
  },
  {
    id: 'rf-012',
    question: 'What is recursion and when would you use it?',
    category: 'algorithms',
    timeLimit: 15
  },
  {
    id: 'rf-013',
    question: 'What is the purpose of caching in system design?',
    category: 'system-design',
    timeLimit: 15
  },
  {
    id: 'rf-014',
    question: 'Explain what a transaction is in database systems.',
    category: 'databases',
    timeLimit: 15
  },
  {
    id: 'rf-015',
    question: 'What is the difference between a class and an object in OOP?',
    category: 'programming',
    timeLimit: 15
  }
];

// Get random questions for assessment
export function getRandomQuestions(count: number = 8): RapidFireQuestion[] {
  const shuffled = [...rapidFireQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// Get question by ID
export function getQuestionById(id: string): RapidFireQuestion | undefined {
  return rapidFireQuestions.find(q => q.id === id);
}
