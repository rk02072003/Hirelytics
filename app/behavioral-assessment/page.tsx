'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { scenarioTransition } from '@/lib/animations';
import Card from '@/components/Card';
import Button from '@/components/Button';
import ModernLoader from '@/components/ModernLoader';
import { getAssessmentScenarios, BehavioralScenario } from '@/lib/behavioralScenarios';
import { apiHelpers } from '@/lib/api';

export default function BehavioralAssessmentPage() {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);
  const [scenarios, setScenarios] = useState<BehavioralScenario[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState<{
    scenario_id: string;
    dimension: string;
    response: string;
    time_taken_seconds: number;
  }[]>([]);
  const [currentResponse, setCurrentResponse] = useState('');
  const [scenarioStartTime, setScenarioStartTime] = useState(Date.now());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [totalTime, setTotalTime] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // ... (useEffects kept same) ...
  useEffect(() => {
    // Check if candidate is authorized to access behavioral assessment
    // Only candidates who passed the coding assessment (rapid_unlocked = true) can proceed
    const checkAccess = async () => {
      try {
        const status = await apiHelpers.getCodingStatus();
        console.log('[Behavioral] Checking access:', status);
        if (status.all_completed && status.rapid_unlocked === true) {
          setIsAuthorized(true);
          const selectedScenarios = getAssessmentScenarios();
          setScenarios(selectedScenarios);
          setScenarioStartTime(Date.now());
        } else {
          setIsAuthorized(false);
          router.push('/assessment-outcome');
        }
      } catch (error) {
        setIsAuthorized(false);
        router.push('/assessment-outcome');
      }
    };
    checkAccess();
  }, [router]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTotalTime(Math.floor((Date.now() - scenarioStartTime) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [scenarioStartTime]);

  const handleNext = () => {
    if (scenarios.length === 0) return;
    const timeTaken = Math.floor((Date.now() - scenarioStartTime) / 1000);
    const currentScenario = scenarios[currentIndex];
    const newResponse = {
      scenario_id: currentScenario.id,
      dimension: currentScenario.dimension,
      response: currentResponse.trim(),
      time_taken_seconds: timeTaken
    };
    const updatedResponses = [...responses, newResponse];
    setResponses(updatedResponses);

    if (currentIndex < scenarios.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setCurrentResponse('');
      setScenarioStartTime(Date.now());
    } else {
      submitAssessment(updatedResponses);
    }
  };

  const submitAssessment = async (finalResponses: typeof responses) => {
    setIsSubmitting(true);
    try {
      const sessionId = localStorage.getItem('session_id');
      if (!sessionId) throw new Error('Session not found.');

      const data = await apiHelpers.submitBehavioral({
        session_id: sessionId,
        responses: finalResponses
      });

      localStorage.setItem('assessment_task_id', data.task_id);

      // Start transition
      setIsTransitioning(true);

      // 2s Aesthetic delay
      setTimeout(() => {
        router.push('/assessment-outcome');
      }, 2000);

    } catch (error) {
      console.error('Submission error:', error);
      alert('Failed to submit assessment. Please try again.');
      setIsSubmitting(false);
    }
  };

  // Transition View
  if (isTransitioning) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center">
        <ModernLoader size="lg" text="Analyzing 6-Dimensional Behavioral Profile..." />
      </div>
    );
  }

  // Show loading while checking authorization
  if (isAuthorized === null) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center">
        <ModernLoader size="md" />
      </div>
    );
  }

  // If not authorized, this will redirect (handled in useEffect)
  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center">
        <div className="text-text-primary">Redirecting...</div>
      </div>
    );
  }

  if (scenarios.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-text-primary">Loading scenarios...</div>
      </div>
    );
  }

  const currentScenario = scenarios[currentIndex];
  const progress = ((currentIndex + 1) / scenarios.length) * 100;

  const dimensionLabels: Record<string, string> = {
    stress_tolerance: 'Stress Tolerance',
    ambiguity_tolerance: 'Ambiguity Tolerance',
    work_pace: 'Work Pace Preference',
    ownership: 'Ownership & Responsibility',
    team_collaboration: 'Team Collaboration',
    learning_mindset: 'Learning & Growth Mindset'
  };

  const dimensionEmojis: Record<string, string> = {
    stress_tolerance: '⚡',
    ambiguity_tolerance: '🤔',
    work_pace: '⏱️',
    ownership: '🎯',
    team_collaboration: '🤝',
    learning_mindset: '📚'
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-layered py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-display font-bold text-text-primary mb-2">
            Behavioral Assessment
          </h1>
          <p className="text-text-secondary">
            Respond authentically to workplace scenarios. Take your time to think through each situation.
          </p>
        </div>

        {/* Progress and Timer */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-sm text-text-secondary mb-2">
            <span>Scenario {currentIndex + 1} of {scenarios.length}</span>
            <span>Time: {formatTime(totalTime)}</span>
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

        {/* Scenario Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            variants={scenarioTransition}
            initial="enter"
            animate="center"
            exit="exit"
          >
            <Card variant="elevated" className="p-8">
              {/* Dimension Badge */}
              <div className="flex justify-center mb-6">
                <div className="flex items-center gap-2 px-4 py-2 bg-primary/20 text-primary rounded-full">
                  <span className="text-xl">{dimensionEmojis[currentScenario.dimension]}</span>
                  <span className="font-medium">
                    {dimensionLabels[currentScenario.dimension]}
                  </span>
                </div>
              </div>

              {/* Scenario */}
              <div className="mb-6">
                <h2 className="text-2xl font-display font-bold text-text-primary mb-4">
                  Scenario
                </h2>
                <p className="text-lg text-text-primary mb-4">
                  {currentScenario.scenario}
                </p>
                <div className="bg-surface rounded-lg p-4">
                  <p className="text-sm text-text-secondary italic">
                    {currentScenario.context}
                  </p>
                </div>
              </div>

              {/* Response Area */}
              <div className="mb-6">
                <label className="block text-lg font-display font-bold text-text-primary mb-3">
                  Your Response
                </label>
                <textarea
                  value={currentResponse}
                  onChange={(e) => setCurrentResponse(e.target.value)}
                  placeholder="Describe how you would handle this situation. Be specific and authentic..."
                  className="w-full h-48 bg-surface border border-border rounded-lg p-4 text-text-primary placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  autoFocus
                  disabled={isSubmitting}
                />
                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-text-tertiary">
                    {currentResponse.length} characters • {currentResponse.split(/\s+/).filter(w => w).length} words
                  </p>
                  {currentResponse.length < 20 && (
                    <p className="text-xs text-warning">
                      Please provide a more detailed response
                    </p>
                  )}
                </div>
              </div>

              {/* Navigation */}
              <div className="flex gap-3">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => {
                    const dim = scenarios[currentIndex]?.dimension;
                    const answers: Record<string, string> = {
                      stress_tolerance: "I remain calm under pressure by prioritizing tasks. For example, during a system outage, I focused on communication and rollback procedures.",
                      ambiguity_tolerance: "I clarify requirements by prototyping. If specs are vague, I build a minimum viable version to get feedback early.",
                      work_pace: "I enjoy a fast-paced environment where we ship daily. I use automation to maintain quality while moving quickly.",
                      ownership: "I take full responsibility for my code. If a bug reaches production, I lead the fix and write a post-mortem.",
                      team_collaboration: "I actively mentor juniors and review PRs. I believe in open communication and sharing knowledge via tech talks.",
                      learning_mindset: "I dedicate time to learning new tech. Recently, I learned Rust to better understand memory safety."
                    };
                    setCurrentResponse(answers[dim] || "I am a dedicated professional determined to deliver high quality results.");
                  }}
                  title="Demo Mode: Auto-fill answer"
                  className="px-4 text-warning border-warning hover:bg-warning/10"
                >
                  ⚡
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleNext}
                  disabled={isSubmitting || currentResponse.length < 20}
                  className="flex-1"
                  isLoading={isSubmitting}
                >
                  {currentIndex < scenarios.length - 1 ? 'Next Scenario →' : 'Complete Assessment'}
                </Button>
              </div>

              {/* Info */}
              <div className="mt-6 p-4 bg-info/10 border border-info/30 rounded-lg">
                <p className="text-sm text-text-secondary">
                  <strong className="text-info">💡 Tip:</strong> Be honest and specific. Describe your thought process and actions. There are no "right" answers - we're assessing your approach and mindset.
                </p>
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>

        {/* Anti-Plagiarism Notice */}
        <div className="mt-6 text-center">
          <p className="text-xs text-text-tertiary">
            ⚠️ Responses are analyzed for authenticity. AI-generated or copied answers will be flagged.
          </p>
        </div>
      </div>
    </div>
  );
}
