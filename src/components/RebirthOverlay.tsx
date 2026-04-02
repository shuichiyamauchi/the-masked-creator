'use client';

import { useGameStore } from '@/stores/gameStore';
import { motion, AnimatePresence } from 'motion/react';

export default function RebirthOverlay() {
  const isRebirthing = useGameStore(s => s.isRebirthing);
  const rebirthMessage = useGameStore(s => s.rebirthMessage);

  return (
    <AnimatePresence>
      {isRebirthing && (
        <motion.div
          key="rebirth-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.95) 0%, rgba(200,180,255,0.9) 50%, rgba(100,50,200,0.8) 100%)',
          }}
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 200, damping: 20 }}
            className="text-center max-w-lg px-8"
          >
            {/* 仮面アイコン */}
            <motion.div
              animate={{
                rotate: [0, -10, 10, -5, 5, 0],
                scale: [1, 1.2, 1.1, 1.15, 1],
              }}
              transition={{ duration: 2, ease: 'easeInOut' }}
              className="text-6xl md:text-8xl mb-6"
            >
              🎭
            </motion.div>

            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-2xl md:text-4xl font-black mb-4"
              style={{
                background: 'linear-gradient(135deg, #4a0080, #9333ea, #c084fc)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              仮面転生プロトコル
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="text-sm md:text-base font-medium text-purple-900/80 leading-relaxed"
            >
              {rebirthMessage}
            </motion.p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.2, duration: 1.5, ease: 'easeInOut' }}
              className="mt-6 h-1 bg-gradient-to-r from-purple-500 via-amber-400 to-purple-500 rounded-full origin-left"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
