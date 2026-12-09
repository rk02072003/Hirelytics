/**
 * DSA Problems Library for SmartHire
 * Organized by difficulty: Easy, Medium, Hard
 */

export interface DSAProblem {
  id: string;
  difficulty: 'easy' | 'medium' | 'hard';
  title: string;
  description: string;
  examples: Array<{
    input: string;
    output: string;
    explanation?: string;
  }>;
  constraints: string[];
  timeLimit: number; // seconds
  hints?: string[];
}

// ============================================================================
// EASY PROBLEMS
// ============================================================================

export const easyProblems: DSAProblem[] = [
  {
    id: 'easy_two_sum',
    difficulty: 'easy',
    title: 'Two Sum',
    description: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.`,
    examples: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].'
      },
      {
        input: 'nums = [3,2,4], target = 6',
        output: '[1,2]'
      },
      {
        input: 'nums = [3,3], target = 6',
        output: '[0,1]'
      }
    ],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
      'Only one valid answer exists'
    ],
    timeLimit: 1200, // 20 minutes
    hints: [
      'Try using a hash map to store values you\'ve seen',
      'For each number, check if target - number exists in the map'
    ]
  },
  {
    id: 'easy_valid_parentheses',
    difficulty: 'easy',
    title: 'Valid Parentheses',
    description: `Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.`,
    examples: [
      {
        input: 's = "()"',
        output: 'true'
      },
      {
        input: 's = "()[]{}"',
        output: 'true'
      },
      {
        input: 's = "(]"',
        output: 'false'
      },
      {
        input: 's = "([)]"',
        output: 'false'
      }
    ],
    constraints: [
      '1 <= s.length <= 10^4',
      's consists of parentheses only \'()[]{}\'.'
    ],
    timeLimit: 1200,
    hints: [
      'Use a stack data structure',
      'Push opening brackets, pop and match closing brackets'
    ]
  },
  {
    id: 'easy_merge_sorted_arrays',
    difficulty: 'easy',
    title: 'Merge Two Sorted Arrays',
    description: `You are given two integer arrays nums1 and nums2, sorted in non-decreasing order, and two integers m and n, representing the number of elements in nums1 and nums2 respectively.

Merge nums1 and nums2 into a single array sorted in non-decreasing order.

The final sorted array should not be returned by the function, but instead be stored inside the array nums1. To accommodate this, nums1 has a length of m + n, where the first m elements denote the elements that should be merged, and the last n elements are set to 0 and should be ignored. nums2 has a length of n.`,
    examples: [
      {
        input: 'nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3',
        output: '[1,2,2,3,5,6]',
        explanation: 'The arrays we are merging are [1,2,3] and [2,5,6].'
      },
      {
        input: 'nums1 = [1], m = 1, nums2 = [], n = 0',
        output: '[1]'
      }
    ],
    constraints: [
      'nums1.length == m + n',
      'nums2.length == n',
      '0 <= m, n <= 200',
      '1 <= m + n <= 200',
      '-10^9 <= nums1[i], nums2[j] <= 10^9'
    ],
    timeLimit: 1200,
    hints: [
      'Start from the end of both arrays',
      'Compare and place the larger element at the end of nums1'
    ]
  }
];

// ============================================================================
// MEDIUM PROBLEMS
// ============================================================================

export const mediumProblems: DSAProblem[] = [
  {
    id: 'medium_longest_substring',
    difficulty: 'medium',
    title: 'Longest Substring Without Repeating Characters',
    description: `Given a string s, find the length of the longest substring without repeating characters.`,
    examples: [
      {
        input: 's = "abcabcbb"',
        output: '3',
        explanation: 'The answer is "abc", with the length of 3.'
      },
      {
        input: 's = "bbbbb"',
        output: '1',
        explanation: 'The answer is "b", with the length of 1.'
      },
      {
        input: 's = "pwwkew"',
        output: '3',
        explanation: 'The answer is "wke", with the length of 3.'
      }
    ],
    constraints: [
      '0 <= s.length <= 5 * 10^4',
      's consists of English letters, digits, symbols and spaces.'
    ],
    timeLimit: 1800, // 30 minutes
    hints: [
      'Use sliding window technique',
      'Keep track of characters in current window using a set or map',
      'Move the window when you find a duplicate'
    ]
  },
  {
    id: 'medium_group_anagrams',
    difficulty: 'medium',
    title: 'Group Anagrams',
    description: `Given an array of strings strs, group the anagrams together. You can return the answer in any order.

An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.`,
    examples: [
      {
        input: 'strs = ["eat","tea","tan","ate","nat","bat"]',
        output: '[["bat"],["nat","tan"],["ate","eat","tea"]]'
      },
      {
        input: 'strs = [""]',
        output: '[[""]]'
      },
      {
        input: 'strs = ["a"]',
        output: '[["a"]]'
      }
    ],
    constraints: [
      '1 <= strs.length <= 10^4',
      '0 <= strs[i].length <= 100',
      'strs[i] consists of lowercase English letters.'
    ],
    timeLimit: 1800,
    hints: [
      'Anagrams have the same characters when sorted',
      'Use sorted string as a key in a hash map',
      'Group strings with the same sorted key'
    ]
  },
  {
    id: 'medium_container_water',
    difficulty: 'medium',
    title: 'Container With Most Water',
    description: `You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]).

Find two lines that together with the x-axis form a container, such that the container contains the most water.

Return the maximum amount of water a container can store.

Notice that you may not slant the container.`,
    examples: [
      {
        input: 'height = [1,8,6,2,5,4,8,3,7]',
        output: '49',
        explanation: 'The vertical lines are at indices 1 and 8, with heights 8 and 7. Area = min(8,7) * (8-1) = 49'
      },
      {
        input: 'height = [1,1]',
        output: '1'
      }
    ],
    constraints: [
      'n == height.length',
      '2 <= n <= 10^5',
      '0 <= height[i] <= 10^4'
    ],
    timeLimit: 1800,
    hints: [
      'Use two pointers, one at each end',
      'Move the pointer with smaller height inward',
      'Track maximum area seen so far'
    ]
  }
];

// ============================================================================
// HARD PROBLEMS
// ============================================================================

export const hardProblems: DSAProblem[] = [
  {
    id: 'hard_median_sorted_arrays',
    difficulty: 'hard',
    title: 'Median of Two Sorted Arrays',
    description: `Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays.

The overall run time complexity should be O(log (m+n)).`,
    examples: [
      {
        input: 'nums1 = [1,3], nums2 = [2]',
        output: '2.00000',
        explanation: 'merged array = [1,2,3] and median is 2.'
      },
      {
        input: 'nums1 = [1,2], nums2 = [3,4]',
        output: '2.50000',
        explanation: 'merged array = [1,2,3,4] and median is (2 + 3) / 2 = 2.5.'
      }
    ],
    constraints: [
      'nums1.length == m',
      'nums2.length == n',
      '0 <= m <= 1000',
      '0 <= n <= 1000',
      '1 <= m + n <= 2000',
      '-10^6 <= nums1[i], nums2[i] <= 10^6'
    ],
    timeLimit: 2400, // 40 minutes
    hints: [
      'Use binary search on the smaller array',
      'Find the partition point that divides both arrays',
      'Ensure left partition elements <= right partition elements'
    ]
  },
  {
    id: 'hard_trapping_rain_water',
    difficulty: 'hard',
    title: 'Trapping Rain Water',
    description: `Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.`,
    examples: [
      {
        input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]',
        output: '6',
        explanation: 'The elevation map traps 6 units of rain water.'
      },
      {
        input: 'height = [4,2,0,3,2,5]',
        output: '9'
      }
    ],
    constraints: [
      'n == height.length',
      '1 <= n <= 2 * 10^4',
      '0 <= height[i] <= 10^5'
    ],
    timeLimit: 2400,
    hints: [
      'Water level at each position is min(max_left, max_right)',
      'Use two pointers from both ends',
      'Track max height seen from left and right'
    ]
  },
  {
    id: 'hard_word_ladder',
    difficulty: 'hard',
    title: 'Word Ladder',
    description: `A transformation sequence from word beginWord to word endWord using a dictionary wordList is a sequence of words beginWord -> s1 -> s2 -> ... -> sk such that:

- Every adjacent pair of words differs by a single letter.
- Every si for 1 <= i <= k is in wordList. Note that beginWord does not need to be in wordList.
- sk == endWord

Given two words, beginWord and endWord, and a dictionary wordList, return the number of words in the shortest transformation sequence from beginWord to endWord, or 0 if no such sequence exists.`,
    examples: [
      {
        input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]',
        output: '5',
        explanation: 'One shortest transformation sequence is "hit" -> "hot" -> "dot" -> "dog" -> "cog", which is 5 words long.'
      },
      {
        input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]',
        output: '0',
        explanation: 'The endWord "cog" is not in wordList, therefore there is no valid transformation sequence.'
      }
    ],
    constraints: [
      '1 <= beginWord.length <= 10',
      'endWord.length == beginWord.length',
      '1 <= wordList.length <= 5000',
      'wordList[i].length == beginWord.length',
      'beginWord, endWord, and wordList[i] consist of lowercase English letters.',
      'beginWord != endWord',
      'All the words in wordList are unique.'
    ],
    timeLimit: 2400,
    hints: [
      'Use BFS to find shortest path',
      'Treat each word as a node in a graph',
      'Two words are connected if they differ by one letter',
      'Use a set for O(1) word lookup'
    ]
  }
];

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

export function getRandomProblem(difficulty: 'easy' | 'medium' | 'hard'): DSAProblem {
  const problems = {
    easy: easyProblems,
    medium: mediumProblems,
    hard: hardProblems
  };
  
  const pool = problems[difficulty];
  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
}

export function getProblemById(id: string): DSAProblem | undefined {
  const allProblems = [...easyProblems, ...mediumProblems, ...hardProblems];
  return allProblems.find(p => p.id === id);
}

export function getAllProblems(): { easy: DSAProblem[]; medium: DSAProblem[]; hard: DSAProblem[] } {
  return {
    easy: easyProblems,
    medium: mediumProblems,
    hard: hardProblems
  };
}
