'use client';

import { useGameStore, ToastMessage } from '@/stores/gameStore';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

function Toast({ toast }: { toast: ToastMessage }) {
  const removeToast = useGameStore(s => s.removeToast);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 100, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 100, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className="toast-glow bg-[var(--bg-surface)] border border-[var(--border-highlight)] rounded-xl p-4 max-w-sm relative"
    >
      <button
        onClick={() => removeToast(toast.id)}
        className="absolute top-2 right-2 text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] transition-colors cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
      <div className="flex items-start gap-3 pr-4">
        <span className="text-xl shrink-0">{toast.emoji}</span>
        <div>
          <h4 className="text-sm font-bold text-[var(--text-primary)]">{toast.title}</h4>
          <p className="text-xs text-[var(--text-secondary)] mt-1">{toast.description}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function ToastNotification() {
  const toasts = useGameStore(s => s.toasts);

  return (
    <div className="fixed top-20 right-4 z-40 flex flex-col gap-3" id="toast-container">
      <AnimatePresence mode="popLayout">
        {toasts.map(toast => (
          <Toast key={toast.id} toast={toast} />
        ))}
      </AnimatePresence>
    </div>
  );
}
