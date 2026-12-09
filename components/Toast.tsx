'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { toastSlideIn } from '@/lib/animations';
import { useEffect } from 'react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  isVisible: boolean;
  onClose: () => void;
  duration?: number;
}

export default function Toast({
  message,
  type = 'info',
  isVisible,
  onClose,
  duration = 3000
}: ToastProps) {
  useEffect(() => {
    if (isVisible && duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      
      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onClose]);
  
  const typeStyles = {
    success: 'bg-success text-white',
    error: 'bg-error text-white',
    warning: 'bg-warning text-white',
    info: 'bg-info text-white'
  };
  
  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  };
  
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          variants={toastSlideIn}
          initial="hidden"
          animate="visible"
          exit="exit"
          className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-elevated ${typeStyles[type]} flex items-center gap-3 min-w-[300px]`}
        >
          <span className="text-xl font-bold">{icons[type]}</span>
          <span className="flex-1 font-sans">{message}</span>
          <button
            onClick={onClose}
            className="text-white hover:opacity-80 transition-fast ml-2"
          >
            ✕
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
