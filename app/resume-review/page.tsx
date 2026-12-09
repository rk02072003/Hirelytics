'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';
import Card from '@/components/Card';
import Button from '@/components/Button';
import LoadingSpinner from '@/components/LoadingSpinner';

interface Education {
  degree: string;
  institution: string;
  year: number;
}

interface WorkHistory {
  company: string;
  role: string;
  duration: string;
  description: string;
}

interface ParsedData {
  name: string;
  email: string;
  phone?: string;
  experience_years: number;
  skills: string[];
  education: Education[];
  work_history: WorkHistory[];
}

export default function ResumeReviewPage() {
  const [parsedData, setParsedData] = useState<ParsedData | null>(null);
  const [baselineScore, setBaselineScore] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Load parsed data from localStorage (set during upload)
    const loadData = () => {
      try {
        const sessionData = localStorage.getItem('parsed_resume_data');
        const score = localStorage.getItem('baseline_score');
        
        if (sessionData) {
          setParsedData(JSON.parse(sessionData));
          setBaselineScore(score ? parseFloat(score) : 0);
        } else {
          // If no data in localStorage, redirect back to upload
          window.location.href = '/resume-upload';
        }
      } catch (err) {
        setError('Failed to load resume data');
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const handleProceed = () => {
    // Navigate to assessment onboarding
    window.location.href = '/assessment-onboarding';
  };

  const handleReupload = () => {
    // Clear session data and go back to upload
    localStorage.removeItem('parsed_resume_data');
    localStorage.removeItem('baseline_score');
    localStorage.removeItem('session_id');
    localStorage.removeItem('candidate_id');
    window.location.href = '/resume-upload';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !parsedData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card variant="elevated" className="max-w-md w-full p-8 text-center">
          <p className="text-error mb-4">{error || 'No data found'}</p>
          <Button onClick={handleReupload}>Back to Upload</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-layered py-12 px-4">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={staggerItem} className="text-center mb-8">
          <h1 className="text-4xl font-display font-bold text-text-primary mb-2">
            Review Your Information
          </h1>
          <p className="text-lg text-text-secondary">
            Please verify that we extracted your information correctly
          </p>
        </motion.div>

        {/* Baseline Score Card */}
        <motion.div variants={staggerItem} className="mb-6">
          <Card variant="glass" className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary mb-1">Baseline Score</p>
                <p className="text-3xl font-display font-bold text-text-primary">
                  {baselineScore}/100
                </p>
              </div>
              <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-2xl">📊</span>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Personal Information */}
        <motion.div variants={staggerItem} className="mb-6">
          <Card variant="elevated" className="p-6">
            <h2 className="text-xl font-display font-bold text-text-primary mb-4 flex items-center gap-2">
              <span>👤</span> Personal Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-text-secondary mb-1">Name</p>
                <p className="text-text-primary font-medium">{parsedData.name}</p>
              </div>
              <div>
                <p className="text-sm text-text-secondary mb-1">Email</p>
                <p className="text-text-primary font-medium">{parsedData.email}</p>
              </div>
              {parsedData.phone && (
                <div>
                  <p className="text-sm text-text-secondary mb-1">Phone</p>
                  <p className="text-text-primary font-medium">{parsedData.phone}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-text-secondary mb-1">Experience</p>
                <p className="text-text-primary font-medium">
                  {parsedData.experience_years} years
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Skills */}
        <motion.div variants={staggerItem} className="mb-6">
          <Card variant="elevated" className="p-6">
            <h2 className="text-xl font-display font-bold text-text-primary mb-4 flex items-center gap-2">
              <span>💡</span> Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {parsedData.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Education */}
        <motion.div variants={staggerItem} className="mb-6">
          <Card variant="elevated" className="p-6">
            <h2 className="text-xl font-display font-bold text-text-primary mb-4 flex items-center gap-2">
              <span>🎓</span> Education
            </h2>
            <div className="space-y-4">
              {parsedData.education.map((edu, index) => (
                <div key={index} className="border-l-2 border-primary pl-4">
                  <p className="text-text-primary font-medium">{edu.degree}</p>
                  <p className="text-text-secondary text-sm">{edu.institution}</p>
                  <p className="text-text-tertiary text-sm">{edu.year}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Work History */}
        <motion.div variants={staggerItem} className="mb-8">
          <Card variant="elevated" className="p-6">
            <h2 className="text-xl font-display font-bold text-text-primary mb-4 flex items-center gap-2">
              <span>💼</span> Work History
            </h2>
            <div className="space-y-6">
              {parsedData.work_history.map((work, index) => (
                <div key={index} className="border-l-2 border-accent pl-4">
                  <p className="text-text-primary font-medium text-lg">{work.role}</p>
                  <p className="text-accent text-sm font-medium mb-2">{work.company}</p>
                  <p className="text-text-tertiary text-sm mb-2">{work.duration}</p>
                  <p className="text-text-secondary text-sm">{work.description}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Action Buttons */}
        <motion.div variants={staggerItem} className="flex gap-4 justify-center">
          <Button
            variant="ghost"
            size="lg"
            onClick={handleReupload}
          >
            Re-upload Resume
          </Button>
          <Button
            variant="primary"
            size="lg"
            onClick={handleProceed}
            className="min-w-[200px]"
          >
            Looks Good, Continue →
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
