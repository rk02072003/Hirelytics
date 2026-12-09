'use client';

import { motion } from 'framer-motion';

interface ModernLoaderProps {
    size?: 'sm' | 'md' | 'lg';
    className?: string;
    text?: string;
}

export default function ModernLoader({ size = 'md', className = '', text = "Processing..." }: ModernLoaderProps) {
    const sizeMap = {
        sm: 32,
        md: 64,
        lg: 96
    };

    const dim = sizeMap[size];

    return (
        <div className={`flex flex-col items-center justify-center gap-6 ${className}`}>
            <div className="relative" style={{ width: dim, height: dim }}>
                {/* Outer Rotating Hexagon Ring */}
                <motion.svg
                    width="100%"
                    height="100%"
                    viewBox="0 0 100 100"
                    className="absolute top-0 left-0 text-primary opacity-20"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                >
                    <path
                        d="M50 5 L89 27.5 V72.5 L50 95 L11 72.5 V27.5 Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                    />
                </motion.svg>

                {/* Inner Drawing Hexagon */}
                <motion.svg
                    width="100%"
                    height="100%"
                    viewBox="0 0 100 100"
                    className="absolute top-0 left-0 text-accent"
                >
                    <motion.path
                        d="M50 15 L80.3 32.5 V67.5 L50 85 L19.7 67.5 V32.5 Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: [0, 1, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    />
                </motion.svg>

                {/* Central Pulse */}
                <motion.div
                    className="absolute top-1/2 left-1/2 w-3 h-3 bg-accent rounded-full"
                    style={{ marginLeft: '-6px', marginTop: '-6px' }}
                    animate={{
                        scale: [1, 2, 1],
                        opacity: [1, 0.2, 1]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                />
            </div>

            {/* Aesthetic Loading Text */}
            <div className="text-center">
                <p className="text-sm font-mono tracking-widest text-text-tertiary uppercase mb-1">
                    System Active
                </p>
                <div className="h-1 bg-border-medium rounded-full w-24 mx-auto overflow-hidden">
                    <motion.div
                        className="h-full bg-accent"
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    />
                </div>
            </div>
        </div>
    );
}
