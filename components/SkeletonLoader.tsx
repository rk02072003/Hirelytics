'use client';

import { motion } from 'framer-motion';
import { skeletonPulse } from '@/lib/animations';

interface SkeletonLoaderProps {
  variant?: 'text' | 'card' | 'circle' | 'rect';
  width?: string;
  height?: string;
  className?: string;
}

export default function SkeletonLoader({
  variant = 'text',
  width,
  height,
  className = ''
}: SkeletonLoaderProps) {
  const variantStyles = {
    text: 'h-4 rounded',
    card: 'h-32 rounded-lg',
    circle: 'rounded-full',
    rect: 'rounded'
  };
  
  const style = {
    width: width || (variant === 'circle' ? '48px' : '100%'),
    height: height || (variant === 'circle' ? '48px' : undefined)
  };
  
  return (
    <motion.div
      variants={skeletonPulse}
      animate="animate"
      className={`bg-surface-elevated ${variantStyles[variant]} ${className}`}
      style={style}
    />
  );
}

// Skeleton Group Components for common patterns
export function SkeletonText({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <SkeletonLoader
          key={i}
          variant="text"
          width={i === lines - 1 ? '70%' : '100%'}
        />
      ))}
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="bg-surface border border-border rounded-lg p-6 space-y-4">
      <div className="flex items-center gap-4">
        <SkeletonLoader variant="circle" width="48px" height="48px" />
        <div className="flex-1 space-y-2">
          <SkeletonLoader variant="text" width="60%" />
          <SkeletonLoader variant="text" width="40%" />
        </div>
      </div>
      <SkeletonText lines={3} />
    </div>
  );
}

export function SkeletonDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <SkeletonLoader key={i} variant="card" />
        ))}
      </div>
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </div>
  );
}
