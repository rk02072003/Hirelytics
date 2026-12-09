'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';
import Card from '@/components/Card';
import LoadingSpinner from '@/components/LoadingSpinner';

interface CandidateFeedback {
  outcome: 'hired' | 'rejected';
  message: string;
  strengths?: string[];
  alignment_insights?: {
    cultural_fit: string;
    role_match: string;
    growth_potential: string;
  };
  growth_path?: {
    immediate_focus: string[];
    six_month_goals: string[];
    development_resources: string[];
  };
  constructive_feedback?: {
    technical_gaps: string[];
    behavioral_improvements: string[];
    recommended_resources: string[];
  };
  next_steps?: string[];
}

export default function CandidateDashboardPage() {
  const [feedback, setFeedback] = useState<CandidateFeedback | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadFeedback();
  }, []);

  const loadFeedback = async () => {
    try {
      const candidateId = localStorage.getItem('candidate_id');
      if (!candidateId) {
        throw new Error('No candidate ID found');
      }

      const response = await fetch(
        `http://localhost:8000/api/dashboard/candidate/${candidateId}`
      );
      const data = await response.json();
      setFeedback(data);
    } catch (error) {
      console.error('Failed to load feedback:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!feedback) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card variant="elevated" className="p-8 text-center max-w-md">
          <p className="text-error mb-4">Unable to load your feedback</p>
          <p className="text-text-secondary text-sm">
            Please contact support if this issue persists.
          </p>
        </Card>
      </div>
    );
  }

  const isHired = feedback.outcome === 'hired';

  return (
    <div className="min-h-screen bg-layered py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Outcome Header */}
          <motion.div variants={staggerItem}>
            <Card 
              variant={isHired ? "glass" : "elevated"} 
              className="p-8 text-center"
            >
              <div className={`inline-block px-6 py-3 rounded-full mb-4 ${
                isHired 
                  ? 'bg-success/20 text-success' 
                  : 'bg-surface text-text-primary'
              }`}>
                {isHired ? '🎉 Congratulations!' : '📋 Assessment Complete'}
              </div>
              <p className="text-xl text-text-primary">
                {feedback.message}
              </p>
            </Card>
          </motion.div>

          {/* Hired Candidate View */}
          {isHired && feedback.strengths && feedback.alignment_insights && feedback.growth_path && (
            <>
              {/* Strengths Section */}
              <motion.div variants={staggerItem}>
                <Card variant="elevated" className="p-6">
                  <h2 className="text-2xl font-display font-bold text-text-primary mb-4 flex items-center gap-2">
                    <span className="text-success">✓</span>
                    Your Strengths
                  </h2>
                  <ul className="space-y-3">
                    {feedback.strengths.map((strength, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-success text-xl">•</span>
                        <span className="text-text-primary">{strength}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>

              {/* Alignment Insights */}
              <motion.div variants={staggerItem}>
                <Card variant="elevated" className="p-6">
                  <h2 className="text-2xl font-display font-bold text-text-primary mb-4">
                    Why You're a Great Fit
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-bold text-primary mb-2">Cultural Fit</h3>
                      <p className="text-text-secondary">
                        {feedback.alignment_insights.cultural_fit}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-bold text-primary mb-2">Role Match</h3>
                      <p className="text-text-secondary">
                        {feedback.alignment_insights.role_match}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-bold text-primary mb-2">Growth Potential</h3>
                      <p className="text-text-secondary">
                        {feedback.alignment_insights.growth_potential}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* Growth Path */}
              <motion.div variants={staggerItem}>
                <Card variant="elevated" className="p-6">
                  <h2 className="text-2xl font-display font-bold text-text-primary mb-4">
                    Your Growth Path
                  </h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-bold text-accent mb-3">Immediate Focus (First 30 Days)</h3>
                      <ul className="space-y-2">
                        {feedback.growth_path.immediate_focus.map((item, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-accent">→</span>
                            <span className="text-text-secondary">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-bold text-accent mb-3">6-Month Goals</h3>
                      <ul className="space-y-2">
                        {feedback.growth_path.six_month_goals.map((goal, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-accent">→</span>
                            <span className="text-text-secondary">{goal}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-bold text-accent mb-3">Development Resources</h3>
                      <ul className="space-y-2">
                        {feedback.growth_path.development_resources.map((resource, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-accent">→</span>
                            <span className="text-text-secondary">{resource}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </>
          )}

          {/* Rejected Candidate View */}
          {!isHired && feedback.constructive_feedback && feedback.next_steps && (
            <>
              {/* Constructive Feedback */}
              <motion.div variants={staggerItem}>
                <Card variant="elevated" className="p-6">
                  <h2 className="text-2xl font-display font-bold text-text-primary mb-4">
                    Areas for Growth
                  </h2>
                  
                  <div className="space-y-6">
                    {feedback.constructive_feedback.technical_gaps.length > 0 && (
                      <div>
                        <h3 className="font-bold text-primary mb-3">Technical Skills</h3>
                        <ul className="space-y-2">
                          {feedback.constructive_feedback.technical_gaps.map((gap, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <span className="text-primary">•</span>
                              <span className="text-text-secondary">{gap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {feedback.constructive_feedback.behavioral_improvements.length > 0 && (
                      <div>
                        <h3 className="font-bold text-primary mb-3">Behavioral Skills</h3>
                        <ul className="space-y-2">
                          {feedback.constructive_feedback.behavioral_improvements.map((improvement, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <span className="text-primary">•</span>
                              <span className="text-text-secondary">{improvement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </Card>
              </motion.div>

              {/* Recommended Resources */}
              <motion.div variants={staggerItem}>
                <Card variant="elevated" className="p-6">
                  <h2 className="text-2xl font-display font-bold text-text-primary mb-4">
                    Recommended Resources
                  </h2>
                  <ul className="space-y-2">
                    {feedback.constructive_feedback.recommended_resources.map((resource, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-accent">📚</span>
                        <span className="text-text-secondary">{resource}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>

              {/* Next Steps */}
              <motion.div variants={staggerItem}>
                <Card variant="elevated" className="p-6">
                  <h2 className="text-2xl font-display font-bold text-text-primary mb-4">
                    Next Steps
                  </h2>
                  <ul className="space-y-3">
                    {feedback.next_steps.map((step, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-primary text-xl">→</span>
                        <span className="text-text-primary">{step}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            </>
          )}

          {/* Closing Message */}
          <motion.div variants={staggerItem}>
            <Card variant="glass" className="p-6 text-center">
              <p className="text-text-primary">
                {isHired 
                  ? "We look forward to having you on the team! Someone from HR will reach out soon with next steps."
                  : "Thank you for taking the time to complete our assessment. We wish you the best in your career journey."}
              </p>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
