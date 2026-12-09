'use client';

import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';
import Button from '@/components/Button';
import Card from '@/components/Card';

export default function AssessmentOnboardingPage() {
  const handleBeginAssessment = () => {
    window.location.href = '/coding-assessment';
  };

  return (
    <div className="min-h-screen bg-layered py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Header */}
          <motion.div variants={staggerItem} className="text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-text-primary mb-4">
              Ready to Begin?
            </h1>
            <p className="text-xl text-text-secondary">
              Your assessment consists of three parts. Take your time and do your best!
            </p>
          </motion.div>

          {/* Assessment Stages */}
          <motion.div variants={staggerItem}>
            <Card variant="elevated" className="p-8">
              <h2 className="text-2xl font-display font-bold text-text-primary mb-6">
                What to Expect
              </h2>
              
              <div className="space-y-6">
                {/* Stage 1 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-primary/20 text-primary flex items-center justify-center text-xl font-bold">
                      1
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-text-primary mb-2">
                      Coding Assessment (30 minutes)
                    </h3>
                    <p className="text-text-secondary text-sm mb-2">
                      Solve a data structures and algorithms problem in your preferred language.
                    </p>
                    <ul className="text-text-tertiary text-sm space-y-1">
                      <li>• Choose from Python, JavaScript, Java, or C++</li>
                      <li>• Use the built-in code editor with syntax highlighting</li>
                      <li>• Timer will auto-submit when time expires</li>
                    </ul>
                  </div>
                </div>

                <div className="border-t border-border" />

                {/* Stage 2 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-accent/20 text-accent flex items-center justify-center text-xl font-bold">
                      2
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-text-primary mb-2">
                      Rapid-Fire Questions (5-10 minutes)
                    </h3>
                    <p className="text-text-secondary text-sm mb-2">
                      Answer technical questions quickly to demonstrate your knowledge.
                    </p>
                    <ul className="text-text-tertiary text-sm space-y-1">
                      <li>• 8 questions covering algorithms, data structures, and system design</li>
                      <li>• 15 seconds per question</li>
                      <li>• Auto-advances when time expires</li>
                    </ul>
                  </div>
                </div>

                <div className="border-t border-border" />

                {/* Stage 3 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-success/20 text-success flex items-center justify-center text-xl font-bold">
                      3
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-text-primary mb-2">
                      Behavioral Assessment (10-15 minutes)
                    </h3>
                    <p className="text-text-secondary text-sm mb-2">
                      Respond to realistic workplace scenarios to showcase your soft skills.
                    </p>
                    <ul className="text-text-tertiary text-sm space-y-1">
                      <li>• 6 scenario-based questions</li>
                      <li>• No time limit per question</li>
                      <li>• Be authentic and specific in your responses</li>
                    </ul>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Important Notes */}
          <motion.div variants={staggerItem}>
            <Card variant="elevated" className="p-6 bg-info/10 border border-info/30">
              <h3 className="text-lg font-bold text-info mb-3 flex items-center gap-2">
                <span>💡</span>
                Important Notes
              </h3>
              <ul className="space-y-2 text-text-secondary text-sm">
                <li>• Complete all sections in one sitting - you cannot save and return later</li>
                <li>• Make sure you have a stable internet connection</li>
                <li>• Find a quiet place where you won't be interrupted</li>
                <li>• Have a notepad ready if you want to work through problems</li>
                <li>• Be honest in your behavioral responses - there are no "right" answers</li>
              </ul>
            </Card>
          </motion.div>

          {/* CTA */}
          <motion.div variants={staggerItem} className="flex justify-center pt-4">
            <Button
              variant="primary"
              size="lg"
              onClick={handleBeginAssessment}
              className="px-12"
            >
              Begin Assessment →
            </Button>
          </motion.div>

          {/* Time Estimate */}
          <motion.div variants={staggerItem} className="text-center text-text-tertiary text-sm">
            <p>⏱️ Total estimated time: 45-60 minutes</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
