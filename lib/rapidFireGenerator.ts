/**
 * Rapid Fire Questions Generator
 * Generates context-aware questions based on DSA problems attempted
 */

import { DSAProblem } from './dsaProblems';

export interface RapidFireQuestion {
  id: string;
  question: string;
  category: 'concept' | 'complexity' | 'edge-case' | 'optimization' | 'tradeoff';
  relatedProblem: string; // problem_id
  timeLimit: number; // seconds
}

// ============================================================================
// QUESTION TEMPLATES BY PROBLEM
// ============================================================================

const questionTemplates = {
  // Two Sum Questions
  easy_two_sum: [
    {
      category: 'complexity' as const,
      question: 'What is the time complexity of the optimal hash map solution for Two Sum?',
      timeLimit: 12
    },
    {
      category: 'concept' as const,
      question: 'Why is a hash map more efficient than nested loops for the Two Sum problem?',
      timeLimit: 15
    },
    {
      category: 'edge-case' as const,
      question: 'What edge case must you handle when the same element appears twice in the array?',
      timeLimit: 12
    },
    {
      category: 'optimization' as const,
      question: 'Can you solve Two Sum in a single pass through the array? How?',
      timeLimit: 15
    }
  ],
  
  // Valid Parentheses Questions
  easy_valid_parentheses: [
    {
      category: 'concept' as const,
      question: 'Why is a stack the ideal data structure for validating parentheses?',
      timeLimit: 12
    },
    {
      category: 'complexity' as const,
      question: 'What is the space complexity of the stack-based parentheses validation?',
      timeLimit: 10
    },
    {
      category: 'edge-case' as const,
      question: 'What happens if you encounter a closing bracket with an empty stack?',
      timeLimit: 12
    },
    {
      category: 'tradeoff' as const,
      question: 'Could you use a counter instead of a stack? What would you lose?',
      timeLimit: 15
    }
  ],
  
  // Merge Sorted Arrays Questions
  easy_merge_sorted_arrays: [
    {
      category: 'optimization' as const,
      question: 'Why should you merge from the end of the array rather than the beginning?',
      timeLimit: 15
    },
    {
      category: 'complexity' as const,
      question: 'What is the time complexity of merging two sorted arrays of size m and n?',
      timeLimit: 10
    },
    {
      category: 'edge-case' as const,
      question: 'How do you handle the case when one array is completely processed before the other?',
      timeLimit: 12
    },
    {
      category: 'concept' as const,
      question: 'What property of sorted arrays makes the merge operation efficient?',
      timeLimit: 12
    }
  ],
  
  // Longest Substring Questions
  medium_longest_substring: [
    {
      category: 'concept' as const,
      question: 'Explain the sliding window technique used in this problem.',
      timeLimit: 15
    },
    {
      category: 'complexity' as const,
      question: 'What is the time complexity of the sliding window solution?',
      timeLimit: 10
    },
    {
      category: 'optimization' as const,
      question: 'How does using a hash map improve the solution compared to nested loops?',
      timeLimit: 15
    },
    {
      category: 'edge-case' as const,
      question: 'What happens when the entire string has no repeating characters?',
      timeLimit: 12
    }
  ],
  
  // Group Anagrams Questions
  medium_group_anagrams: [
    {
      category: 'concept' as const,
      question: 'Why is sorting each string a valid approach to identify anagrams?',
      timeLimit: 12
    },
    {
      category: 'complexity' as const,
      question: 'What is the time complexity when sorting is used as the key?',
      timeLimit: 12
    },
    {
      category: 'optimization' as const,
      question: 'Can you group anagrams without sorting? What alternative exists?',
      timeLimit: 15
    },
    {
      category: 'tradeoff' as const,
      question: 'What is the space-time tradeoff when using a hash map for grouping?',
      timeLimit: 15
    }
  ],
  
  // Container With Most Water Questions
  medium_container_water: [
    {
      category: 'concept' as const,
      question: 'Why does the two-pointer approach work for this problem?',
      timeLimit: 15
    },
    {
      category: 'optimization' as const,
      question: 'Why do we move the pointer with the smaller height?',
      timeLimit: 15
    },
    {
      category: 'complexity' as const,
      question: 'What is the time complexity of the two-pointer solution?',
      timeLimit: 10
    },
    {
      category: 'tradeoff' as const,
      question: 'Could you use a brute force approach? What would be the complexity?',
      timeLimit: 12
    }
  ],
  
  // Median of Two Sorted Arrays Questions
  hard_median_sorted_arrays: [
    {
      category: 'concept' as const,
      question: 'Why is binary search necessary to achieve O(log(m+n)) complexity?',
      timeLimit: 15
    },
    {
      category: 'complexity' as const,
      question: 'What would be the complexity if you merged the arrays first?',
      timeLimit: 12
    },
    {
      category: 'optimization' as const,
      question: 'Why should you perform binary search on the smaller array?',
      timeLimit: 15
    },
    {
      category: 'edge-case' as const,
      question: 'How do you handle the case when one array is empty?',
      timeLimit: 12
    }
  ],
  
  // Trapping Rain Water Questions
  hard_trapping_rain_water: [
    {
      category: 'concept' as const,
      question: 'Explain how water level at each position is determined.',
      timeLimit: 15
    },
    {
      category: 'optimization' as const,
      question: 'How does the two-pointer approach avoid using extra space?',
      timeLimit: 15
    },
    {
      category: 'complexity' as const,
      question: 'What is the time and space complexity of the optimal solution?',
      timeLimit: 12
    },
    {
      category: 'tradeoff' as const,
      question: 'What is the tradeoff between the DP approach and two-pointer approach?',
      timeLimit: 15
    }
  ],
  
  // Word Ladder Questions
  hard_word_ladder: [
    {
      category: 'concept' as const,
      question: 'Why is BFS preferred over DFS for finding the shortest transformation?',
      timeLimit: 15
    },
    {
      category: 'complexity' as const,
      question: 'What is the time complexity in terms of word length and dictionary size?',
      timeLimit: 15
    },
    {
      category: 'optimization' as const,
      question: 'How does using a set improve the word lookup performance?',
      timeLimit: 12
    },
    {
      category: 'edge-case' as const,
      question: 'What happens if the end word is not in the dictionary?',
      timeLimit: 10
    }
  ]
};

// ============================================================================
// GENERATOR FUNCTIONS
// ============================================================================

export function generateRapidQuestions(
  attemptedProblems: DSAProblem[]
): RapidFireQuestion[] {
  const questions: RapidFireQuestion[] = [];
  
  // Generate 2-3 questions per problem attempted
  attemptedProblems.forEach((problem, index) => {
    const templates = questionTemplates[problem.id as keyof typeof questionTemplates];
    
    if (templates) {
      // Randomly select 2-3 questions for this problem
      const numQuestions = Math.min(3, templates.length);
      const shuffled = [...templates].sort(() => Math.random() - 0.5);
      const selected = shuffled.slice(0, numQuestions);
      
      selected.forEach((template, qIndex) => {
        questions.push({
          id: `rapid_${problem.id}_${qIndex}`,
          question: template.question,
          category: template.category,
          relatedProblem: problem.id,
          timeLimit: template.timeLimit
        });
      });
    }
  });
  
  // Shuffle all questions
  return questions.sort(() => Math.random() - 0.5).slice(0, 8); // Return 8 questions
}

export function generateGenericRapidQuestions(): RapidFireQuestion[] {
  // Fallback generic questions if no problems attempted
  return [
    {
      id: 'rapid_generic_1',
      question: 'What is the difference between O(n) and O(n²) time complexity in practical terms?',
      category: 'complexity',
      relatedProblem: 'generic',
      timeLimit: 15
    },
    {
      id: 'rapid_generic_2',
      question: 'When would you choose a hash map over an array?',
      category: 'tradeoff',
      relatedProblem: 'generic',
      timeLimit: 12
    },
    {
      id: 'rapid_generic_3',
      question: 'What is the purpose of the two-pointer technique?',
      category: 'concept',
      relatedProblem: 'generic',
      timeLimit: 12
    },
    {
      id: 'rapid_generic_4',
      question: 'Why is binary search O(log n) instead of O(n)?',
      category: 'complexity',
      relatedProblem: 'generic',
      timeLimit: 12
    },
    {
      id: 'rapid_generic_5',
      question: 'What edge cases should you always consider in array problems?',
      category: 'edge-case',
      relatedProblem: 'generic',
      timeLimit: 15
    },
    {
      id: 'rapid_generic_6',
      question: 'When is recursion preferred over iteration?',
      category: 'tradeoff',
      relatedProblem: 'generic',
      timeLimit: 15
    },
    {
      id: 'rapid_generic_7',
      question: 'What is the space-time tradeoff in dynamic programming?',
      category: 'tradeoff',
      relatedProblem: 'generic',
      timeLimit: 15
    },
    {
      id: 'rapid_generic_8',
      question: 'How do you optimize a solution from O(n²) to O(n)?',
      category: 'optimization',
      relatedProblem: 'generic',
      timeLimit: 15
    }
  ];
}

// ============================================================================
// CATEGORY HELPERS
// ============================================================================

export function getCategoryLabel(category: RapidFireQuestion['category']): string {
  const labels = {
    concept: 'Concept Understanding',
    complexity: 'Time Complexity',
    'edge-case': 'Edge Cases',
    optimization: 'Optimization',
    tradeoff: 'Trade-offs'
  };
  return labels[category];
}

export function getCategoryColor(category: RapidFireQuestion['category']): string {
  const colors = {
    concept: 'text-blue-400',
    complexity: 'text-purple-400',
    'edge-case': 'text-yellow-400',
    optimization: 'text-green-400',
    tradeoff: 'text-orange-400'
  };
  return colors[category];
}
