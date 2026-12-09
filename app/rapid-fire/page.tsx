'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { scenarioTransition, timerPressure } from '@/lib/animations';
import Card from '@/components/Card';
import Button from '@/components/Button';
import ModernLoader from '@/components/ModernLoader';
import { RapidFireQuestion } from '@/lib/rapidFireQuestions';
import { apiHelpers } from '@/lib/api';

export default function RapidFirePage() {
  const router = useRouter();
  const [isUnlocked, setIsUnlocked] = useState<boolean | null>(null);
  const [dsaScore, setDsaScore] = useState<number | null>(null);
  const [questions, setQuestions] = useState<RapidFireQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<{ question_id: string; answer: string; time_taken_seconds: number }[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(15);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    // Check if rapid round is unlocked
    checkUnlockStatus();
  }, []);

  // ... (keep checkUnlockStatus, useEffect timer, handleNextQuestion same) ...

  const checkUnlockStatus = async () => {
    try {
      const status = await apiHelpers.getCodingStatus();
      const unlocked = status.rapid_unlocked === true;
      setIsUnlocked(unlocked);
      setDsaScore(status.dsa_raw_score);

      if (unlocked) {
        const selectedQuestions = await apiHelpers.getRapidFireQuestions();
        setQuestions(selectedQuestions);
        setQuestionStartTime(Date.now());
      }
    } catch (error) {
      console.error('Failed to check unlock status:', error);
      setIsUnlocked(false);
    }
  };

  useEffect(() => {
    if (timeLeft <= 0) {
      handleNextQuestion();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, currentIndex]);

  const handleNextQuestion = () => {
    if (questions.length === 0) return;
    const timeTaken = Math.floor((Date.now() - questionStartTime) / 1000);
    const currentQuestion = questions[currentIndex];
    const newAnswer = {
      question_id: currentQuestion.id,
      answer: currentAnswer.trim() || '(No answer provided)',
      time_taken_seconds: timeTaken
    };
    const updatedAnswers = [...answers, newAnswer];
    setAnswers(updatedAnswers);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setCurrentAnswer('');
      setTimeLeft(15);
      setQuestionStartTime(Date.now());
    } else {
      submitAssessment(updatedAnswers);
    }
  };

  const submitAssessment = async (finalAnswers: typeof answers) => {
    setIsSubmitting(true);
    try {
      const sessionId = localStorage.getItem('session_id');
      if (!sessionId) throw new Error('Session not found.');

      await apiHelpers.submitRapidFire({
        session_id: sessionId,
        answers: finalAnswers
      });

      // Show transition loader
      setIsTransitioning(true);

      // Wait 2s for aesthetic purpose
      setTimeout(() => {
        router.push('/behavioral-assessment');
      }, 2000);

    } catch (error) {
      console.error('Submission error:', error);
      alert('Failed to submit answers. Please try again.');
      setIsSubmitting(false);
    }
  };

  if (isTransitioning) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center">
        <ModernLoader size="lg" text="Analyzing Technical Responses..." />
      </div>
    );
  }

  if (isUnlocked === null) {
    // ... existing loading ...
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center">
        <ModernLoader size="md" />
      </div>
    );
  }


  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-layered flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl w-full"
        >
          <Card variant="elevated" className="p-12 text-center">
            {/* Lock Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-warning/20 flex items-center justify-center">
                <svg className="w-10 h-10 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
            </div>

            <h1 className="text-3xl font-display font-bold text-text-primary mb-4">
              Assessment Not Passed
            </h1>

            <p className="text-text-secondary text-lg mb-6">
              We appreciate your effort in completing the technical assessment. Unfortunately, the minimum
              score threshold of 75% was not met for this role.
            </p>

            {dsaScore !== null && (
              <div className="mb-8">
                <div className="inline-block px-6 py-3 bg-surface rounded-lg border border-border">
                  <span className="text-text-tertiary text-sm">Your Technical Score:</span>
                  <div className="text-3xl font-bold text-warning mt-1">
                    {dsaScore.toFixed(1)}%
                  </div>
                  <span className="text-text-tertiary text-xs">Minimum required: 75%</span>
                </div>
              </div>
            )}

            <p className="text-text-tertiary mb-8">
              We encourage you to continue developing your skills and consider reapplying in the future.
            </p>

            <Button
              variant="primary"
              size="lg"
              onClick={() => router.push('/assessment-outcome')}
            >
              View Full Feedback →
            </Button>
          </Card>
        </motion.div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-text-primary">Loading questions...</div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const getTimerVariant = () => {
    if (timeLeft > 10) return 'normal';
    if (timeLeft > 5) return 'warning';
    return 'critical';
  };

  return (
    <div className="min-h-screen bg-layered flex items-center justify-center p-4">
      <div className="max-w-3xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-display font-bold text-text-primary mb-2">
            Rapid-Fire Questions
          </h1>
          <p className="text-text-secondary">
            Answer quickly and concisely. Each question has a 15-second time limit.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-sm text-text-secondary mb-2">
            <span>Question {currentIndex + 1} of {questions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className="h-2 bg-surface rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-primary"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            variants={scenarioTransition}
            initial="enter"
            animate="center"
            exit="exit"
          >
            <Card variant="elevated" className="p-8">
              {/* Timer */}
              <div className="flex justify-center mb-6">
                <motion.div
                  variants={timerPressure}
                  animate={getTimerVariant()}
                  className="flex items-center gap-3 px-6 py-3 rounded-lg bg-surface border-2 border-border"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="font-mono text-2xl font-bold">
                    {timeLeft}s
                  </span>
                </motion.div>
              </div>

              {/* Category Badge */}
              <div className="flex justify-center mb-4">
                <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">
                  {currentQuestion.category.replace('-', ' ').toUpperCase()}
                </span>
              </div>

              {/* Question */}
              <h2 className="text-2xl font-display font-bold text-text-primary text-center mb-8">
                {currentQuestion.question}
              </h2>

              {/* Answer Input */}
              <textarea
                value={currentAnswer}
                onChange={(e) => setCurrentAnswer(e.target.value)}
                placeholder="Type your answer here..."
                className="w-full h-32 bg-surface border border-border rounded-lg p-4 text-text-primary placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                autoFocus
                disabled={isSubmitting}
              />

              {/* Submit Button */}
              <div className="mt-6 flex gap-3">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => {
                    // Demo Auto-Answer
                    const topic = currentQuestion.category;
                    let ans = "";
                    if (topic.includes("complexity")) ans = "The time complexity is O(N) because I iterate through the list once. Space complexity is O(N) for the hash map.";
                    else if (topic.includes("optimization")) ans = "I optimized using a two-pointer approach to reduce nested loops.";
                    else if (topic.includes("edge")) ans = "I handled empty inputs and null checks at the start of the function.";
                    else ans = `For ${topic}, I ensured my code was modular and readable, adhering to PEP8 standards.`;

                    setCurrentAnswer(ans);
                  }}
                  title="Demo Mode: Auto-Answer"
                  className="px-4 text-warning border-warning hover:bg-warning/10"
                >
                  ⚡
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleNextQuestion}
                  disabled={isSubmitting}
                  className="flex-1"
                >
                  {currentIndex < questions.length - 1 ? 'Next Question →' : 'Complete Assessment'}
                </Button>
              </div>

              <p className="text-text-tertiary text-xs text-center mt-4">
                Press Enter to submit or wait for auto-advance
              </p>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
