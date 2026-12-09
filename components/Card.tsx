'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  variant?: 'default' | 'elevated' | 'glass' | 'interactive';
  className?: string;
  onClick?: () => void;
}

export default function Card({
  children,
  variant = 'default',
  className = '',
  onClick
}: CardProps) {
  const baseStyles = 'transition-smooth';
  
  const variantStyles = {
    default: 'card',
    elevated: 'card-elevated',
    glass: 'glass rounded-xl',
    interactive: 'card-interactive'
  };
  
  const isInteractive = variant === 'interactive' || onClick;
  
  return (
    <motion.div
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      onClick={onClick}
      whileHover={isInteractive ? { scale: 1.01 } : undefined}
      whileTap={isInteractive ? { scale: 0.99 } : undefined}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  );
}
