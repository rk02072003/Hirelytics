'use client';

import { useState, useEffect, use } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';
import Card from '@/components/Card';
import Button from '@/components/Button';
import ModernLoader from '@/components/ModernLoader';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
  PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';

export default function CandidateDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [candidate, setCandidate] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter(); // Initialize router

  useEffect(() => {
    loadCandidate();
  }, []);

  const loadCandidate = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        router.push('/login');
        return;
      }

      const response = await fetch(
        `http://localhost:8000/api/dashboard/hr/candidate/${resolvedParams.id}`,
        {
          headers: {
            'Authorization': `Bearer ${session.access_token}`
          }
        }
      );
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      setCandidate(data);
    } catch (error) {
      console.error('Failed to load candidate:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center">
        <ModernLoader size="lg" />
      </div>
    );
  }

  if (!candidate) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center">
        <Card variant="elevated" className="p-12 text-center max-w-md">
          <h3 className="text-xl font-display font-bold text-text-primary mb-2">Candidate Not Found</h3>
          <p className="text-text-secondary mb-6">The requested candidate profile determines incomplete or invalid.</p>
          <Link href="/hr-dashboard">
            <Button variant="secondary">Return to Dashboard</Button>
          </Link>
        </Card>
      </div>
    );
  }

  const riskColor = candidate.attrition_risk.level === 'high' ? 'text-error bg-error-light' :
    candidate.attrition_risk.level === 'medium' ? 'text-warning bg-warning-light' :
      'text-success bg-success-light';

  return (
    <div className="min-h-screen bg-bg-subtle font-sans text-text-secondary">
      {/* Navigation Header */}
      <header className="bg-bg-base border-b border-border-subtle sticky top-0 z-10 backdrop-blur-md bg-opacity-90">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/hr-dashboard" className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors">
            <span className="text-lg">←</span>
            <span className="font-medium">Back to Candidates</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono uppercase tracking-wider text-text-tertiary">ID: {candidate.candidate_id.slice(0, 8)}</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Candidate Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4"
        >
          <div>
            <h1 className="text-4xl font-display font-bold text-text-primary mb-1">{candidate.name}</h1>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-text-tertiary">{candidate.email}</span>
              {candidate.high_potential && (
                <span className="px-2 py-0.5 rounded-full bg-accent/10 text-accent font-semibold text-xs border border-accent/20">
                  HIDDEN GEM
                </span>
              )}
            </div>
          </div>
          <div className="flex gap-3">
            <div className={`px-4 py-2 rounded-lg font-bold text-center border ${candidate.recommendation.decision === 'hire' ? 'bg-success/10 border-success text-success' : candidate.recommendation.decision === 'reject' ? 'bg-error/10 border-error text-error' : 'bg-warning/10 border-warning text-warning'}`}>
              {candidate.recommendation.decision.toUpperCase()}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT COLUMN: METRICS & SCORECARD */}
          <div className="space-y-6">
            <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">
              {/* Final Score */}
              <Card variant="elevated" className="p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z" /></svg>
                </div>
                <p className="text-sm font-medium text-text-tertiary uppercase tracking-wider mb-2">Capability Score</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-6xl font-display font-bold text-primary">{Math.round(candidate.capability_score)}</span>
                  <span className="text-lg text-text-tertiary">/ 100</span>
                </div>
                <p className="text-sm text-text-secondary mt-2 border-t border-border-subtle pt-2">
                  Confidence: <span className="font-mono font-bold text-text-primary">{(candidate.recommendation.confidence * 100).toFixed(0)}%</span>
                </p>
              </Card>

              {/* Breakdown (Pie Chart) */}
              <Card className="p-6">
                <h3 className="text-lg font-display font-semibold mb-4 text-text-primary">Performance Breakdown</h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Coding', value: parseFloat(candidate.assessment_details.coding_score.toFixed(1)) },
                          { name: 'Technical', value: parseFloat(candidate.assessment_details.rapid_fire_score.toFixed(1)) },
                          { name: 'Behavioral', value: parseFloat(candidate.assessment_details.behavioral_score.toFixed(1)) },
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        <Cell key="coding" fill="#60A5FA" />
                        <Cell key="technical" fill="#A78BFA" />
                        <Cell key="behavioral" fill="#34D399" />
                      </Pie>
                      <Tooltip
                        contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '8px', color: '#F1F5F9' }}
                        itemStyle={{ color: '#F1F5F9' }}
                      />
                      <Legend verticalAlign="bottom" height={36} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              {/* Behavioral Radar (Spider Chart) */}
              <Card className="p-6">
                <h3 className="text-lg font-display font-semibold mb-2 text-text-primary">Behavioral Profile</h3>
                <div className="h-64 w-full -ml-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={Object.entries(candidate.behavioral_dimensions).map(([key, val]) => ({
                      subject: key.replace('_', ' '),
                      A: val,
                      fullMark: 100,
                    }))}>
                      <PolarGrid stroke="#334155" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#94A3B8', fontSize: 10 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                      <Radar
                        name="Candidate"
                        dataKey="A"
                        stroke="#818CF8"
                        strokeWidth={2}
                        fill="#818CF8"
                        fillOpacity={0.4}
                      />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '8px', color: '#F1F5F9' }}
                        itemStyle={{ color: '#818CF8' }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: DEEP DIVE & ANALYSIS */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-6">

              {/* AI Executive Summary */}
              <motion.div variants={staggerItem}>
                <Card variant="glass" className="p-8 border-l-4 border-l-primary">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xl">✨</span>
                    <h2 className="text-xl font-display font-bold text-text-primary">Executive Summary</h2>
                  </div>
                  <p className="text-text-primary text-lg leading-relaxed text-balance">
                    {candidate.recommendation.explanation}
                  </p>
                  {candidate.bias_explanation && (
                    <div className="mt-4 pt-4 border-t border-border-subtle">
                      <h3 className="text-sm font-bold text-text-tertiary uppercase tracking-wider mb-2">Bias & Talent Context</h3>
                      <p className="text-text-secondary leading-relaxed">{candidate.bias_explanation}</p>
                    </div>
                  )}
                </Card>
              </motion.div>

              {/* Business Insights (New) */}
              {candidate.business_insights && (
                <motion.div variants={staggerItem}>
                  <Card variant="elevated" className="p-8 bg-gradient-to-br from-surface to-bg-subtle/50">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xl">💼</span>
                      <h2 className="text-xl font-display font-bold text-text-primary">Business Value & ROI</h2>
                    </div>
                    <div className="prose prose-sm max-w-none text-text-secondary">
                      <p className="whitespace-pre-wrap leading-relaxed">{candidate.business_insights}</p>
                    </div>
                  </Card>
                </motion.div>
              )}

              {/* Attrition & Retention Analysis */}
              <motion.div variants={staggerItem}>
                <Card variant="elevated" className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-display font-bold text-text-primary">Retention Risk Analysis</h2>
                    <div className={`px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wide ${riskColor}`}>
                      {candidate.attrition_risk.level} Risk
                    </div>
                  </div>

                  {/* Attrition Explanation Text */}
                  {candidate.ai_explanation && (
                    <div className="mb-6 p-4 bg-bg-subtle rounded-lg border border-border-subtle">
                      <p className="text-text-secondary italic">"{candidate.ai_explanation}"</p>
                    </div>
                  )}

                  {/* Feature Contributions (SHAP) */}
                  <div className="grid md:grid-cols-2 gap-8">

                    {/* Contributing Factors (Risks) */}
                    <div>
                      <h4 className="text-sm font-bold text-text-tertiary uppercase tracking-wider mb-4 border-b border-border-subtle pb-2">
                        Risk Factors (Why?)
                      </h4>
                      <ul className="space-y-3">
                        {candidate.attrition_risk.factors.length > 0 ? (
                          candidate.attrition_risk.factors.map((factor: string, i: number) => (
                            <li key={i} className="flex items-start gap-3 text-sm text-text-secondary">
                              <span className="text-error mt-0.5">•</span>
                              <span>{factor}</span>
                            </li>
                          ))
                        ) : (
                          <p className="text-sm text-text-muted italic">No significant risk factors detected.</p>
                        )}
                      </ul>
                    </div>

                    {/* Protective Factors (Strengths) */}
                    <div>
                      <h4 className="text-sm font-bold text-text-tertiary uppercase tracking-wider mb-4 border-b border-border-subtle pb-2">
                        Protective Factors (Stability)
                      </h4>
                      <ul className="space-y-3">
                        {candidate.attrition_risk.strengths.length > 0 ? (
                          candidate.attrition_risk.strengths.map((factor: string, i: number) => (
                            <li key={i} className="flex items-start gap-3 text-sm text-text-secondary">
                              <span className="text-success mt-0.5">•</span>
                              <span>{factor}</span>
                            </li>
                          ))
                        ) : (
                          <p className="text-sm text-text-muted italic">No specific protective factors highlighted.</p>
                        )}
                      </ul>
                    </div>
                  </div>

                  {/* Quantitative Breakdown (Visual) */}
                  <div className="mt-8 pt-6 border-t border-border-subtle">
                    <h4 className="text-sm font-bold text-text-tertiary uppercase tracking-wider mb-4">Detailed Feature Contributions</h4>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          layout="vertical"
                          data={candidate.feature_contributions.map((fc: any) => {
                            // Normalize impact logic: 
                            // If value <= 1, it's a ratio (0.2 -> 20%). Multiply by 100.
                            // If value > 1, it's likely already a percentage or large coefficient. Keep as is.
                            const raw = Math.abs(fc.impact);
                            const val = raw <= 1 ? raw * 100 : raw;

                            return {
                              name: fc.feature,
                              impact: fc.direction === 'positive' ? val : -val,
                              fill: fc.direction === 'positive' ? '#EF4444' : '#10B981'
                            };
                          })}
                          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" />
                          <XAxis type="number" hide domain={[-50, 50]} />
                          <YAxis dataKey="name" type="category" width={100} tick={{ fill: '#94A3B8', fontSize: 10 }} interval={0} />
                          <Tooltip
                            cursor={{ fill: 'transparent' }}
                            content={({ active, payload }) => {
                              if (active && payload && payload.length) {
                                const data = payload[0].payload;
                                return (
                                  <div className="bg-slate-800 border border-slate-700 p-2 rounded shadow-lg text-xs text-white">
                                    <p className="font-bold">{data.name}</p>
                                    <p>{data.impact > 0 ? `Risk Factor: +${Math.abs(data.impact).toFixed(1)}%` : `Protective: ${Math.abs(data.impact).toFixed(1)}%`}</p>
                                  </div>
                                );
                              }
                              return null;
                            }}
                          />
                          <Bar dataKey="impact" radius={[0, 4, 4, 0]}>
                            {
                              candidate.feature_contributions.map((fc: any, index: number) => (
                                <Cell key={`cell-${index}`} fill={fc.direction === 'positive' ? '#EF4444' : '#10B981'} />
                              ))
                            }
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex justify-center gap-8 mt-2 text-xs text-text-muted">
                      <span className="flex items-center gap-1"><div className="w-2 h-2 bg-success rounded-full"></div> Protective (Reduces Risk)</span>
                      <span className="flex items-center gap-1"><div className="w-2 h-2 bg-error rounded-full"></div> Contributor (Increases Risk)</span>
                    </div>
                  </div>

                </Card>
              </motion.div>

            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
