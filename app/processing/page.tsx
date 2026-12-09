'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { cinematicLoader, pulseAnimation } from '@/lib/animations';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function ProcessingPage() {
  const [progress, setProgress] = useState(0);
  const [currentStage, setCurrentStage] = useState('Initializing...');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const taskId = localStorage.getItem('assessment_task_id');
    if (!taskId) {
      window.location.href = '/resume-upload';
      return;
    }

    // Poll for status
    const pollInterval = setInterval(async () => {
      try {
        const response = await fetch(`http://localhost:8000/api/assessment/status/${taskId}`);
        const data = await response.json();

        if (data.status === 'complete') {
          setProgress(100);
          setCurrentStage('Complete!');
          setIsComplete(true);
          clearInterval(pollInterval);
          
          // Redirect to candidate dashboard
          setTimeout(() => {
            window.location.href = data.redirect_url || '/candidate-dashboard';
          }, 2000);
        } else if (data.status === 'failed') {
          setCurrentStage('Processing failed');
          clearInterval(pollInterval);
          alert('Assessment processing failed. Please contact support.');
        } else {
          setProgress(data.progress_percentage || 0);
          setCurrentStage(getStageLabel(data.current_stage));
        }
      } catch (error) {
        console.error('Status check failed:', error);
      }
    }, 2000);

    return () => clearInterval(pollInterval);
  }, []);

  const getStageLabel = (stage: string): string => {
    const labels: Record<string, string> = {
      'plagiarism_detection': 'Analyzing Response Authenticity...',
      'behavioral_scoring': 'Evaluating Behavioral Dimensions...',
      'generating_results': 'Generating Your Profile...',
      'complete': 'Analysis Complete!'
    };
    return labels[stage] || 'Processing...';
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-layered">
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(99, 102, 241, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(99, 102, 241, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 50% 80%, rgba(99, 102, 241, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(99, 102, 241, 0.15) 0%, transparent 50%)'
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      {/* Content */}
      <motion.div
        variants={cinematicLoader}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-2xl w-full text-center"
      >
        {/* Main Icon */}
        <motion.div
          variants={pulseAnimation}
          animate="animate"
          className="w-32 h-32 mx-auto mb-8 bg-gradient-primary rounded-full flex items-center justify-center shadow-elevated"
        >
          {isComplete ? (
            <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <LoadingSpinner size="lg" variant="white" />
          )}
        </motion.div>

        {/* Title */}
        <h1 className="text-4xl font-display font-bold text-text-primary mb-4">
          {isComplete ? 'Assessment Complete!' : 'Behavioral Analysis in Progress'}
        </h1>

        {/* Description */}
        <p className="text-xl text-text-secondary mb-8">
          {isComplete 
            ? 'Preparing your results...'
            : 'Our AI is analyzing your responses across multiple dimensions'
          }
        </p>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="h-3 bg-surface rounded-full overflow-hidden mb-2">
            <motion.div
              className="h-full bg-gradient-primary"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">{currentStage}</span>
            <span className="text-primary font-bold">{progress}%</span>
          </div>
        </div>

        {/* Processing Steps */}
        {!isComplete && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
            <motion.div
              className="bg-surface-elevated rounded-lg p-4"
              animate={{ opacity: progress >= 30 ? 1 : 0.5 }}
            >
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🔍</span>
              </div>
              <h3 className="font-display font-bold text-text-primary mb-1">
                Authenticity Check
              </h3>
              <p className="text-sm text-text-secondary">
                Verifying response originality
              </p>
            </motion.div>

            <motion.div
              className="bg-surface-elevated rounded-lg p-4"
              animate={{ opacity: progress >= 60 ? 1 : 0.5 }}
            >
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🧠</span>
              </div>
              <h3 className="font-display font-bold text-text-primary mb-1">
                AI Scoring
              </h3>
              <p className="text-sm text-text-secondary">
                Evaluating 6 behavioral dimensions
              </p>
            </motion.div>

            <motion.div
              className="bg-surface-elevated rounded-lg p-4"
              animate={{ opacity: progress >= 90 ? 1 : 0.5 }}
            >
              <div className="w-12 h-12 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="font-display font-bold text-text-primary mb-1">
                Profile Generation
              </h3>
              <p className="text-sm text-text-secondary">
                Creating your assessment report
              </p>
            </motion.div>
          </div>
        )}

        {/* Fun Fact */}
        {!isComplete && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2 }}
            className="mt-12 p-4 bg-info/10 border border-info/30 rounded-lg"
          >
            <p className="text-sm text-text-secondary">
              <strong className="text-info">💡 Did you know?</strong> Our AI analyzes over 50 factors in your responses to provide accurate behavioral insights.
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
