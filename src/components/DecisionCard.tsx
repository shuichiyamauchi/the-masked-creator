'use client';

import { useGameStore } from '@/stores/gameStore';
import { motion, AnimatePresence } from 'motion/react';

export default function DecisionCard() {
  const activeDecision = useGameStore(s => s.activeDecision);
  const makeDecision = useGameStore(s => s.makeDecision);

  if (!activeDecision) return null;

  const { template, timeRemaining } = activeDecision;
  const progressPercent = (timeRemaining / 10) * 100;

  // 色の変化: 紫→黄→赤
  const progressColor =
    timeRemaining > 6
      ? 'hsl(275, 85%, 60%)' // ネオンパープル
      : timeRemaining > 3
        ? 'rgb(251, 191, 36)' // amber
        : 'rgb(248, 113, 113)'; // red

  return (
    <AnimatePresence>
      <motion.div
        key="decision-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="decision-overlay fixed inset-0 z-50 flex items-end md:items-center justify-center p-3 md:p-4"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: -20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="w-full max-w-lg glassmorphism-card rounded-2xl overflow-hidden shadow-2xl mb-safe"
          id="decision-card"
        >
          {/* ヘッダー */}
          <div className="px-4 md:px-6 pt-4 md:pt-6 pb-3 md:pb-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-base md:text-lg">🎭</span>
              <span className="text-[10px] md:text-xs font-medium text-[var(--color-accent)] uppercase tracking-wider">
                仮面の創造神の裁定
              </span>
            </div>
            <h2 className="text-base md:text-xl font-bold text-[var(--text-primary)]">
              創造神よ、{template.question}
            </h2>
          </div>

          {/* 選択肢 */}
          <div className="px-4 md:px-6 pb-3 md:pb-4 grid grid-cols-2 gap-2 md:gap-3">
            {/* A案 */}
            <motion.button
              whileHover={{ scale: 1.03, borderColor: 'var(--color-primary)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => makeDecision('A')}
              className="text-left p-3 md:p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:shadow-lg transition-shadow cursor-pointer"
              id="decision-option-a"
            >
              <div className="text-sm md:text-base font-bold text-[var(--text-primary)] mb-1.5 md:mb-2">
                {template.optionA.label}
              </div>
              <p className="text-[10px] md:text-xs text-[var(--text-secondary)]">
                {template.optionA.description}
              </p>
              <div className="mt-2 md:mt-3 text-[9px] md:text-[10px] font-medium text-[var(--color-accent)] uppercase">
                ← デフォルト
              </div>
            </motion.button>

            {/* B案 */}
            <motion.button
              whileHover={{ scale: 1.03, borderColor: 'var(--color-accent)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => makeDecision('B')}
              className="text-left p-3 md:p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:shadow-lg transition-shadow cursor-pointer"
              id="decision-option-b"
            >
              <div className="text-sm md:text-base font-bold text-[var(--text-primary)] mb-1.5 md:mb-2">
                {template.optionB.label}
              </div>
              <p className="text-[10px] md:text-xs text-[var(--text-secondary)]">
                {template.optionB.description}
              </p>
            </motion.button>
          </div>

          {/* プログレスバー */}
          <div className="px-4 md:px-6 pb-4 md:pb-5">
            <div className="flex items-center justify-between text-[10px] md:text-xs text-[var(--text-tertiary)] mb-1.5 md:mb-2">
              <span>放置しても大成功します</span>
              <span
                className="font-bold tabular-nums"
                style={{ color: progressColor }}
              >
                {Math.ceil(timeRemaining)}秒
              </span>
            </div>
            <div className="h-1 md:h-1.5 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full decision-progress"
                style={{
                  width: `${progressPercent}%`,
                  backgroundColor: progressColor,
                }}
                animate={
                  timeRemaining <= 3
                    ? { opacity: [1, 0.5, 1] }
                    : { opacity: 1 }
                }
                transition={
                  timeRemaining <= 3
                    ? { repeat: Infinity, duration: 0.5 }
                    : {}
                }
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
