'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Card from '@/components/Card';
import Button from '@/components/Button';
import MonacoEditorWrapper, { languageConfig } from '@/components/MonacoEditorWrapper';
import TimerDisplay from '@/components/TimerDisplay';
import { getRandomProblem, type DSAProblem } from '@/lib/dsaProblems';
import { apiHelpers } from '@/lib/api';

type Language = 'python' | 'javascript' | 'java' | 'cpp';

export default function EasyProblemPage() {
  const router = useRouter();
  const [problem, setProblem] = useState<DSAProblem | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('python');
  const [code, setCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    // Load easy problem
    const selectedProblem = getRandomProblem('easy');
    setProblem(selectedProblem);
    setCode(languageConfig[selectedLanguage].defaultValue);
  }, []);

  useEffect(() => {
    // Update code template when language changes
    setCode(languageConfig[selectedLanguage].defaultValue);
  }, [selectedLanguage]);

  const handleTimerExpire = async () => {
    // Auto-submit when timer expires
    await handleSubmit(true);
  };

  const handleSubmit = async (autoSubmit = false) => {
    if (!problem) return;

    setIsSubmitting(true);

    try {
      const timeTaken = Math.floor((Date.now() - startTime) / 1000);
      const sessionId = localStorage.getItem('session_id');

      if (!sessionId) {
        throw new Error('Session not found. Please start from resume upload.');
      }

      const response = await apiHelpers.submitCoding({
        session_id: sessionId,
        difficulty: 'easy',
        problem_id: problem.id,
        language: selectedLanguage,
        code: code,
        time_taken_seconds: timeTaken
      });

      // Navigate to medium problem
      setTimeout(() => {
        router.push('/coding-assessment/medium');
      }, 500);

    } catch (error) {
      console.error('Submission error:', error);
      alert('Failed to submit code. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!problem) {
    return (
      <div className="min-h-screen bg-subtle flex items-center justify-center">
        <div className="text-text-primary">Loading problem...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-subtle">
      {/* Header */}
      <div className="bg-base border-b border-border-subtle px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center">
                <span className="text-success font-bold text-sm">1</span>
              </div>
              <div>
                <h1 className="text-xl font-display font-bold text-text-primary">
                  Easy Problem
                </h1>
                <p className="text-sm text-text-tertiary">Step 1 of 3</p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-success/10 text-success text-sm font-medium">
              EASY
            </span>
          </div>
          <TimerDisplay
            initialSeconds={problem.timeLimit}
            onExpire={handleTimerExpire}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Problem Statement */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <Card variant="elevated" className="p-6">
              <h2 className="text-2xl font-display font-bold text-text-primary mb-4">
                {problem.title}
              </h2>
              <div className="prose max-w-none">
                <p className="text-text-secondary whitespace-pre-line">
                  {problem.description}
                </p>
              </div>
            </Card>

            <Card variant="elevated" className="p-6">
              <h3 className="text-lg font-display font-bold text-text-primary mb-3">
                Examples
              </h3>
              <div className="space-y-4">
                {problem.examples.map((example, index) => (
                  <div key={index} className="bg-subtle rounded-lg p-4">
                    <div className="mb-2">
                      <span className="text-text-tertiary text-sm font-medium">Input:</span>
                      <pre className="text-text-primary font-mono text-sm mt-1 bg-elevated p-2 rounded">
                        {example.input}
                      </pre>
                    </div>
                    <div className="mb-2">
                      <span className="text-text-tertiary text-sm font-medium">Output:</span>
                      <pre className="text-text-primary font-mono text-sm mt-1 bg-elevated p-2 rounded">
                        {example.output}
                      </pre>
                    </div>
                    {example.explanation && (
                      <div>
                        <span className="text-text-tertiary text-sm font-medium">Explanation:</span>
                        <p className="text-text-secondary text-sm mt-1">
                          {example.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            <Card variant="elevated" className="p-6">
              <h3 className="text-lg font-display font-bold text-text-primary mb-3">
                Constraints
              </h3>
              <ul className="space-y-2">
                {problem.constraints.map((constraint, index) => (
                  <li key={index} className="text-text-secondary text-sm flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>{constraint}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>

          {/* Code Editor */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-4"
          >
            <Card variant="default" className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-display font-bold text-text-primary">
                  Your Solution
                </h3>
                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value as Language)}
                  className="bg-subtle border border-border-medium rounded-md px-3 py-2 text-text-primary font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-smooth"
                >
                  <option value="python">Python</option>
                  <option value="javascript">JavaScript</option>
                  <option value="java">Java</option>
                  <option value="cpp">C++</option>
                </select>
              </div>

              <MonacoEditorWrapper
                language={selectedLanguage}
                value={code}
                onChange={(value) => setCode(value || '')}
                height="600px"
              />

              <div className="mt-4 flex gap-3">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => {
                    if (selectedLanguage === 'python') {
                      setCode(`def solution(nums, target):
    # DEMO SOLUTION: Optimized Hash Map approach
    seen = {}
    for i, n in enumerate(nums):
        diff = target - n
        if diff in seen:
            return [seen[diff], i]
        seen[n] = i
    return []`);
                    } else {
                      alert("Demo Mode currently supports Python only.");
                    }
                  }}
                  title="Demo Mode: Auto-fill passing solution"
                  className="px-4 text-warning border-warning hover:bg-warning/10"
                >
                  ⚡
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => handleSubmit(false)}
                  disabled={isSubmitting || !code.trim()}
                  isLoading={isSubmitting}
                  className="flex-1"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit & Continue to Medium'}
                </Button>
              </div>

              <p className="text-text-tertiary text-xs mt-3 text-center">
                Your code will be auto-submitted when the timer expires
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
