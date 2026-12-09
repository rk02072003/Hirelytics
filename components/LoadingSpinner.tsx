'use client';

import { motion } from 'framer-motion';
import { spinnerRotate } from '@/lib/animations';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'accent' | 'white';
  className?: string;
}

export default function LoadingSpinner({
  size = 'md',
  variant = 'primary',
  className = ''
}: LoadingSpinnerProps) {
  const sizeStyles = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4'
  };
  
  const variantStyles = {
    primary: 'border-primary border-t-transparent',
    accent: 'border-accent border-t-transparent',
    white: 'border-white border-t-transparent'
  };
  
  return (
    <motion.div
      className={`rounded-full ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      variants={spinnerRotate}
      animate="animate"
    />
  );
}
