'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Card from '@/components/Card';
import Button from '@/components/Button';
import ModernLoader from '@/components/ModernLoader';

export default function AssessmentOutcomePage() {
    const router = useRouter();
    const [feedback, setFeedback] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [candidateName, setCandidateName] = useState<string>('');

    useEffect(() => {
        const loadData = async () => {
            const candidateId = localStorage.getItem('candidate_id');
            const storedName = localStorage.getItem('candidate_name') || 'Candidate';

            setCandidateName(storedName);

            if (!candidateId) {
                setIsLoading(false);
                return;
            }

            try {
                const response = await fetch(`http://localhost:8000/api/dashboard/candidate/${candidateId}`);
                if (response.ok) {
                    const data = await response.json();
                    setFeedback(data);
                } else {
                    console.warn("Feedback endpoint returned non-200:", response.status);
                }
            } catch (error) {
                console.error("Failed to fetch feedback", error);
            } finally {
                setIsLoading(false);
            }
        };

        loadData();
    }, []);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-bg-base flex items-center justify-center">
                <ModernLoader size="lg" />
            </div>
        );
    }

    // Default/Fallback View
    if (!feedback) {
        return (
            <div className="min-h-screen bg-bg-subtle flex items-center justify-center p-6">
                <Card variant="default" className="p-12 text-center max-w-lg">
                    <h1 className="text-2xl font-display font-bold text-text-primary mb-4">
                        Assessment Submission Received
                    </h1>
                    <p className="text-text-secondary mb-8 text-balance">
                        Your assessment responses have been securely recorded. Our team will review your profile and contact you regarding next steps.
                    </p>
                    <Button variant="secondary" onClick={() => router.push('/')}>Return Home</Button>
                </Card>
            </div>
        );
    }

    const isHired = feedback.outcome === 'hired';

    return (
        <div className="min-h-screen bg-bg-subtle flex items-center justify-center p-4 font-sans">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="max-w-3xl w-full py-8"
            >
                <Card variant="elevated" className="p-8 md:p-12 overflow-hidden relative">
                    {/* Top Accent Line */}
                    <div className={`absolute top-0 left-0 right-0 h-1 ${isHired ? 'bg-success' : 'bg-primary'}`} />

                    <div className="text-center mb-10">
                        {/* Status Icon */}
                        <div className="flex justify-center mb-6">
                            <div className={`w-20 h-20 rounded-full flex items-center justify-center border-4 ${isHired ? 'bg-success/5 border-success/20 text-success' : 'bg-primary/5 border-primary/20 text-primary'}`}>
                                {isHired ? (
                                    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                ) : (
                                    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                )}
                            </div>
                        </div>

                        <h1 className="text-3xl md:text-4xl font-display font-bold text-text-primary mb-4">
                            {isHired ? "Assessment Successful" : "Evaluation Complete"}
                        </h1>

                        <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
                            Congratulations on completing the assessment! Your responses have been successfully recorded and are now being analyzed by our AI system. Our hiring team will review your detailed profile and reach out regarding the next steps.
                        </p>
                    </div>

                    <div className="space-y-8">
                        {/* Strengths Section */}
                        {feedback.strengths && feedback.strengths.length > 0 && (
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-wider text-text-tertiary mb-4 border-b border-border-subtle pb-2">
                                    Identified Strengths
                                </h3>
                                <div className="grid md:grid-cols-2 gap-4">
                                    {feedback.strengths.map((str: string, i: number) => (
                                        <div key={i} className="flex items-start gap-3 p-3 bg-bg-subtle rounded-lg border border-border-subtle">
                                            <svg className="w-5 h-5 text-success mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <span className="text-sm text-text-primary font-medium">{str}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Hired Insights */}
                        {isHired && feedback.alignment_insights && (
                            <div className="bg-accent/5 rounded-xl p-6 border border-accent/10">
                                <h3 className="text-lg font-display font-bold text-primary mb-4">Role Fit Analysis</h3>
                                <div className="grid md:grid-cols-3 gap-6">
                                    <div>
                                        <p className="text-xs text-text-tertiary uppercase mb-1">Role Match</p>
                                        <p className="text-sm font-medium text-text-primary">{feedback.alignment_insights.role_match}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-text-tertiary uppercase mb-1">Cultural Fit</p>
                                        <p className="text-sm font-medium text-text-primary">{feedback.alignment_insights.cultural_fit}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-text-tertiary uppercase mb-1">Potential</p>
                                        <p className="text-sm font-medium text-text-primary">{feedback.alignment_insights.growth_potential}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Improvement Areas (For non-hired) */}
                        {!isHired && feedback.constructive_feedback && (
                            <div className="grid md:grid-cols-2 gap-6">
                                {/* Technical Gaps */}
                                {feedback.constructive_feedback.technical_gaps?.length > 0 && (
                                    <div className="bg-warning/5 rounded-xl p-6 border border-warning/10">
                                        <h3 className="text-sm font-bold text-warning mb-4 flex items-center gap-2">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                            Technical Focus Areas
                                        </h3>
                                        <ul className="space-y-3">
                                            {feedback.constructive_feedback.technical_gaps.map((gap: string, i: number) => (
                                                <li key={i} className="text-sm text-text-secondary flex gap-2">
                                                    <span className="text-warning/50">•</span> {gap}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {/* Resources */}
                                {feedback.constructive_feedback.recommended_resources?.length > 0 && (
                                    <div className="bg-info/5 rounded-xl p-6 border border-info/10">
                                        <h3 className="text-sm font-bold text-info mb-4 flex items-center gap-2">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                                            Recommended Resources
                                        </h3>
                                        <ul className="space-y-3">
                                            {feedback.constructive_feedback.recommended_resources.map((res: string, i: number) => (
                                                <li key={i} className="text-sm text-text-secondary flex gap-2">
                                                    <span className="text-info/50">→</span> {res}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="mt-12 text-center">
                        <Button
                            variant={isHired ? "accent" : "secondary"}
                            size="lg"
                            onClick={() => router.push('/')}
                            className="w-full md:w-auto px-10 py-3"
                        >
                            {isHired ? "Access Onboarding Portal" : "Return to Home"}
                        </Button>
                        {!isHired && (
                            <p className="mt-4 text-xs text-text-tertiary">
                                We welcome re-applications after 6 months of skill development.
                            </p>
                        )}
                    </div>

                </Card>
            </motion.div>
        </div>
    );
}
