'use client';

import { motion } from 'framer-motion';
import Button from '@/components/Button';
import Card from '@/components/Card';

export default function LandingPage() {
  const handleStartAssessment = () => {
    window.location.href = '/resume-upload';
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }
    }
  };

  return (
    <div className="min-h-screen bg-hero">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto w-full"
        >
          {/* Main Heading */}
          <motion.div variants={itemVariants} className="text-center mb-6">
            <div className="inline-block mb-4">
              <span className="badge badge-info text-xs font-mono uppercase tracking-wider">
                Enterprise Hiring Intelligence
              </span>
            </div>
            <h1 className="font-display font-bold text-text-primary mb-6 text-balance">
              <span className="block text-5xl md:text-7xl lg:text-8xl mb-2">FairHire</span>
              <span className="block text-2xl md:text-3xl lg:text-4xl font-normal text-text-secondary">
                AI-Intelligent Talent Assessment Platform
              </span>
            </h1>
          </motion.div>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-center text-lg md:text-xl text-text-secondary mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Go beyond resumes with comprehensive technical, behavioral, and cognitive assessments.
            Make data-driven hiring decisions with explainable AI insights.
          </motion.p>

          {/* CTA Button */}
          <motion.div variants={itemVariants} className="text-center mb-24">
            <Button
              variant="accent"
              size="lg"
              onClick={handleStartAssessment}
              className="shadow-lg"
            >
              <span>Begin Assessment</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Button>
            <p className="mt-4 text-sm text-text-tertiary">
              Complete assessment in 45-60 minutes
            </p>
          </motion.div>
          x
          {/* Features Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24"
          >
            <motion.div variants={itemVariants}>
              <Card variant="elevated" className="p-8 h-full">
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <h3 className="text-xl font-display font-semibold text-text-primary mb-3">
                  Technical Excellence
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  Real-world coding challenges and rapid-fire technical questions to evaluate problem-solving capabilities and domain expertise.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card variant="elevated" className="p-8 h-full">
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-display font-semibold text-text-primary mb-3">
                  Behavioral Intelligence
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  Scenario-based evaluation across 6 key behavioral dimensions with AI-powered analysis and plagiarism detection.
                </p>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card variant="elevated" className="p-8 h-full">
                <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-display font-semibold text-text-primary mb-3">
                  Actionable Insights
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  Comprehensive hiring recommendations with explainable AI, risk analysis, and detailed performance breakdowns.
                </p>
              </Card>
            </motion.div>
          </motion.div>

          {/* Assessment Process */}
          <motion.div variants={itemVariants} className="mb-24">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-semibold text-text-primary mb-3">
                Assessment Journey
              </h2>
              <p className="text-text-secondary">
                A comprehensive evaluation process designed for accuracy and fairness
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {[
                { num: '01', title: 'Resume Upload', desc: 'Submit your resume for parsing' },
                { num: '02', title: 'Coding Challenge', desc: 'Solve real DSA problems' },
                { num: '03', title: 'Rapid-Fire Q&A', desc: '8 technical questions' },
                { num: '04', title: 'Behavioral Scenarios', desc: '18 workplace situations' },
                { num: '05', title: 'Results', desc: 'Comprehensive feedback' }
              ].map((step, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative"
                >
                  <Card variant="default" className="p-6 text-center h-full">
                    <div className="text-4xl font-display font-bold text-primary mb-2 opacity-20">
                      {step.num}
                    </div>
                    <h4 className="font-display font-semibold text-text-primary mb-2">
                      {step.title}
                    </h4>
                    <p className="text-sm text-text-tertiary">
                      {step.desc}
                    </p>
                  </Card>
                  {index < 4 && (
                    <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2 z-10">
                      <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div variants={itemVariants} className="text-center">
            <div className="inline-flex items-center gap-8 px-8 py-4 bg-subtle rounded-xl border border-border-subtle">
              <div className="flex items-center gap-2 text-text-secondary">
                <svg className="w-5 h-5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span className="text-sm font-medium">Secure & Confidential</span>
              </div>
              <div className="w-px h-6 bg-border-subtle" />
              <div className="flex items-center gap-2 text-text-secondary">
                <svg className="w-5 h-5 text-info" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm font-medium">Bias-Free Evaluation</span>
              </div>
              <div className="w-px h-6 bg-border-subtle" />
              <div className="flex items-center gap-2 text-text-secondary">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="text-sm font-medium">AI-Powered Insights</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
