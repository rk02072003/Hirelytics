'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '@/components/Button';
import Card from '@/components/Card';
import { supabase } from '@/lib/supabaseClient';

export default function LoginPage() {
    const [role, setRole] = useState<'candidate' | 'hr'>('candidate');
    const [isLoading, setIsLoading] = useState(false); // Changed from 'loading' to 'isLoading'
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isSignUp, setIsSignUp] = useState(false);
    const router = useRouter();


    const handleCandidateAccess = () => {
        // Candidates are redirected to landing page directly
        router.push('/');
    };

    const handleHrAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true); // Changed from setLoading to setIsLoading
        setError(null);

        try {
            let result;
            if (isSignUp) {
                result = await supabase.auth.signUp({
                    email,
                    password,
                });
            } else {
                result = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
            }

            const { data, error: authError } = result;

            if (authError) throw authError;

            if (data.session) {
                // Sync user with backend
                try {
                    const token = data.session.access_token;
                    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

                    // We'll optimistically try to sync, but even if it fails here (network),
                    // subsequent API calls should probably handle it or retry.
                    // For now, fire and await.
                    const syncRes = await fetch(`${apiUrl}/api/auth/sync`, {
                        method: 'POST',
                        headers: {
                            'Authorization': `Bearer ${token}`
                        }
                    });

                    if (!syncRes.ok) {
                        console.warn("User sync might have failed or user already exists");
                    }
                } catch (syncErr) {
                    console.error("Failed to call sync endpoint", syncErr);
                }

                router.push('/hr-dashboard');
            } else if (isSignUp && !data.session) {
                // Email confirmation case
                alert('Registration successful! Please check your email used to sign up.');
                setIsSignUp(false);
            }
        } catch (err: any) {
            setError(err.message || 'Authentication failed');
        } finally {
            setIsLoading(false); // Changed from setLoading to setIsLoading
        }
    };

    return (
        <div className="min-h-screen bg-hero flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-700" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md z-10"
            >
                <Card variant="glass" className="p-8 backdrop-blur-xl border border-white/10 shadow-2xl">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-display font-bold text-text-primary mb-2">Welcome to FairHire</h1>
                        <p className="text-text-secondary">Choose your portal to continue</p>
                    </div>

                    <div className="flex bg-white/5 p-1 rounded-xl mb-8 relative">
                        <div className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg shadow-lg transition-transform duration-300 ease-in-out"
                            style={{ transform: role === 'candidate' ? 'translateX(0)' : 'translateX(100%)' }} />

                        <button
                            onClick={() => setRole('candidate')}
                            className={`flex-1 relative z-10 py-2.5 text-sm font-medium transition-colors duration-200 ${role === 'candidate' ? 'text-white' : 'text-text-secondary hover:text-text-primary'
                                }`}
                        >
                            Candidate
                        </button>
                        <button
                            onClick={() => setRole('hr')}
                            className={`flex-1 relative z-10 py-2.5 text-sm font-medium transition-colors duration-200 ${role === 'hr' ? 'text-white' : 'text-text-secondary hover:text-text-primary'
                                }`}
                        >
                            Recruiter / HR
                        </button>
                    </div>

                    <AnimatePresence mode="wait">
                        {role === 'candidate' ? (
                            <motion.div
                                key="candidate"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="text-center py-4"
                            >
                                <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-400">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold text-text-primary mb-2">Candidate Portal</h3>
                                <p className="text-text-secondary mb-8">
                                    Access your assessment dashboard and track your application status.
                                </p>
                                <Button variant="accent" className="w-full" onClick={handleCandidateAccess}>
                                    Enter Candidate Portal
                                </Button>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="hr"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <div className="w-16 h-16 bg-indigo-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-indigo-400">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                </div>
                                <form onSubmit={handleHrAuth} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-1">Email Address</label>
                                        <input
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full px-4 py-2.5 bg-background-elevated border border-border-subtle rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary text-text-primary placeholder-text-tertiary transition-all"
                                            placeholder="name@company.com"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-1">Password</label>
                                        <input
                                            type="password"
                                            required
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="w-full px-4 py-2.5 bg-background-elevated border border-border-subtle rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary text-text-primary placeholder-text-tertiary transition-all"
                                            placeholder="••••••••"
                                            minLength={6}
                                        />
                                    </div>

                                    {error && (
                                        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
                                            {error}
                                        </div>
                                    )}

                                    <div className="space-y-3 pt-2">
                                        <Button
                                            type="submit"
                                            variant="primary"
                                            className="w-full"
                                            isLoading={isLoading} // Changed from loading to isLoading
                                        >
                                            {isLoading ? 'Processing...' : (isSignUp ? 'Create Account' : 'Sign In')}
                                        </Button>

                                        <div className="text-center">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setIsSignUp(!isSignUp);
                                                    setError(null);
                                                }}
                                                className="text-sm text-text-secondary hover:text-primary transition-colors"
                                            >
                                                {isSignUp
                                                    ? 'Already have an account? Sign In'
                                                    : "Don't have an account? Create one"}
                                            </button>
                                        </div>
                                    </div>
                                </form>

                            </motion.div>
                        )}
                    </AnimatePresence>
                </Card>
            </motion.div>
        </div>
    );
}
