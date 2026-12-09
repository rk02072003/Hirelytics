'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';
import Card from '@/components/Card';
import Button from '@/components/Button';
import { SkeletonCard } from '@/components/SkeletonLoader';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';

interface Candidate {
  candidate_id: string;
  name: string;
  email: string;
  assessment_date: string;
  capability_score: number;
  high_potential: boolean;
  attrition_risk: 'low' | 'medium' | 'high';
  recommendation: 'hire' | 'review' | 'reject';
  confidence: number;
}

export default function HRDashboardPage() {
  const router = useRouter();
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('date_desc');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    loadCandidates();
  }, [filter, sort, page]);

  const loadCandidates = async () => {
    setIsLoading(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        router.push('/login');
        return;
      }

      const response = await fetch(
        `http://localhost:8000/api/dashboard/hr/candidates?filter=${filter}&sort=${sort}&page=${page}&limit=10`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token}`
          }
        }
      );
      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          router.push('/login');
          return;
        }
        throw new Error(data.detail || 'Failed to fetch candidates');
      }

      setCandidates(data.candidates || []);
      setTotalPages(data.pages || 1);
    } catch (error) {
      console.error('Failed to load candidates:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-success bg-success/20';
      case 'medium': return 'text-warning bg-warning/20';
      case 'high': return 'text-error bg-error/20';
      default: return 'text-text-secondary bg-surface';
    }
  };

  const getRecommendationColor = (rec: string) => {
    switch (rec) {
      case 'hire': return 'text-success bg-success/20';
      case 'review': return 'text-warning bg-warning/20';
      case 'reject': return 'text-error bg-error/20';
      default: return 'text-text-secondary bg-surface';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-display font-bold text-text-primary mb-2">
            HR Dashboard
          </h1>
          <p className="text-text-secondary">
            Review candidate assessments and make hiring decisions
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Filters and Sort */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mb-6"
        >
          <Card variant="elevated" className="p-4">
            <div className="flex flex-wrap gap-4 items-center justify-between">
              <div className="flex gap-2">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-4 py-2 rounded-lg font-medium transition-smooth ${filter === 'all'
                    ? 'bg-primary text-white'
                    : 'bg-surface text-text-secondary hover:bg-surface-elevated'
                    }`}
                >
                  All Candidates
                </button>
                <button
                  onClick={() => setFilter('high_potential')}
                  className={`px-4 py-2 rounded-lg font-medium transition-smooth ${filter === 'high_potential'
                    ? 'bg-primary text-white'
                    : 'bg-surface text-text-secondary hover:bg-surface-elevated'
                    }`}
                >
                  ⭐ High Potential
                </button>
                <button
                  onClick={() => setFilter('review_needed')}
                  className={`px-4 py-2 rounded-lg font-medium transition-smooth ${filter === 'review_needed'
                    ? 'bg-primary text-white'
                    : 'bg-surface text-text-secondary hover:bg-surface-elevated'
                    }`}
                >
                  🔍 Review Needed
                </button>
              </div>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="px-4 py-2 bg-surface border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="date_desc">Latest First</option>
                <option value="score_desc">Highest Score</option>
                <option value="score_asc">Lowest Score</option>
              </select>
            </div>
          </Card>
        </motion.div>

        {/* Candidates List */}
        <motion.div
          key={isLoading ? 'loading' : 'content'}
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))
          ) : candidates.length === 0 ? (
            <Card variant="elevated" className="p-12 text-center">
              <p className="text-text-secondary text-lg">No candidates found</p>
            </Card>
          ) : (
            candidates.map((candidate) => (
              <motion.div
                key={candidate.candidate_id}
                variants={staggerItem}
                initial="hidden"
                animate="visible"
              >
                <Link href={`/hr-dashboard/${candidate.candidate_id}`}>
                  <Card variant="interactive" className="p-6 cursor-pointer">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-display font-bold text-text-primary">
                            {candidate.name}
                          </h3>
                          {candidate.high_potential && (
                            <span className="px-2 py-1 bg-accent/20 text-accent rounded text-xs font-bold">
                              ⭐ HIGH POTENTIAL
                            </span>
                          )}
                        </div>
                        <p className="text-text-secondary mb-4">{candidate.email}</p>

                        <div className="flex flex-wrap gap-3">
                          <div className="flex items-center gap-2">
                            <span className="text-text-tertiary text-sm">Score:</span>
                            <span className="font-mono font-bold text-primary text-lg">
                              {candidate.capability_score.toFixed(1)}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-text-tertiary text-sm">Risk:</span>
                            <span className={`px-2 py-1 rounded text-xs font-bold ${getRiskColor(candidate.attrition_risk)}`}>
                              {candidate.attrition_risk.toUpperCase()}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-text-tertiary text-sm">Recommendation:</span>
                            <span className={`px-2 py-1 rounded text-xs font-bold ${getRecommendationColor(candidate.recommendation)}`}>
                              {candidate.recommendation.toUpperCase()}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-text-tertiary text-sm">Confidence:</span>
                            <span className="font-mono text-text-primary text-sm">
                              {(candidate.confidence * 100).toFixed(0)}%
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-text-tertiary text-sm">
                          {new Date(candidate.assessment_date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))
          )}
        </motion.div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-6 flex justify-center gap-2">
            <Button
              variant="secondary"
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Previous
            </Button>
            <span className="px-4 py-2 text-text-primary">
              Page {page} of {totalPages}
            </span>
            <Button
              variant="secondary"
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
