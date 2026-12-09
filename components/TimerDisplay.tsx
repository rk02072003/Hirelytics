'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface TimerDisplayProps {
  initialSeconds: number;
  onExpire: () => void;
  isActive?: boolean;
}

export default function TimerDisplay({
  initialSeconds,
  onExpire,
  isActive = true
}: TimerDisplayProps) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    if (!isActive) return;

    if (secondsLeft <= 0) {
      onExpire();
      return;
    }

    const interval = setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          onExpire();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [secondsLeft, isActive, onExpire]);

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimerColor = (): string => {
    const percentLeft = (secondsLeft / initialSeconds) * 100;
    if (percentLeft > 50) return 'text-success';
    if (percentLeft > 20) return 'text-warning';
    return 'text-error';
  };

  const getTimerVariant = () => {
    const percentLeft = (secondsLeft / initialSeconds) * 100;
    if (percentLeft > 20) return 'normal';
    if (percentLeft > 10) return 'warning';
    return 'critical';
  };

  return (
    <motion.div
      className={`flex items-center gap-3 px-4 py-2 rounded-lg bg-surface border border-border ${getTimerColor()}`}
      animate={getTimerVariant()}
      variants={{
        normal: { scale: 1 },
        warning: { scale: [1, 1.05, 1], transition: { duration: 0.5, repeat: Infinity } },
        critical: { scale: [1, 1.1, 1], transition: { duration: 0.3, repeat: Infinity } }
      }}
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <span className="font-mono text-lg font-bold">
        {formatTime(secondsLeft)}
      </span>
    </motion.div>
  );
}
