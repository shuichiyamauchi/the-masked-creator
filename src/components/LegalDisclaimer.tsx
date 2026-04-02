'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Info, X } from 'lucide-react';

export default function LegalDisclaimer() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* 左下の固定ボタン */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-3 left-3 z-40 flex items-center gap-1 px-2 py-1 
                   bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20
                   rounded text-[10px] text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]
                   transition-all duration-300 backdrop-blur-sm cursor-pointer"
        aria-label="Legal information"
        id="legal-disclaimer-button"
      >
        <Info className="w-3 h-3" />
        <span className="font-mono tracking-wide">Legal</span>
      </button>

      {/* モーダル */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* オーバーレイ */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />

            {/* モーダル本体 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="fixed z-50 bottom-12 left-3 w-[340px] max-w-[calc(100vw-24px)]
                         bg-[var(--bg-surface)] border border-white/10 rounded-xl
                         shadow-2xl shadow-black/50 overflow-hidden"
            >
              {/* ヘッダー */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-purple-500/10 flex items-center justify-center">
                    <Info className="w-3 h-3 text-purple-400" />
                  </div>
                  <h3 className="text-xs font-semibold text-[var(--text-primary)] font-mono tracking-wide">
                    LEGAL NOTICE
                  </h3>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-3.5 h-3.5 text-[var(--text-tertiary)]" />
                </button>
              </div>

              {/* コンテンツ */}
              <div className="px-4 py-4 space-y-3">
                <div className="flex items-start gap-2">
                  <span className="text-purple-400/60 text-[10px] font-mono mt-0.5 shrink-0">▸</span>
                  <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                    本サイトはフィクションであり、実在する人物・団体・並行世界とは一切関係ありません。
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-purple-400/60 text-[10px] font-mono mt-0.5 shrink-0">▸</span>
                  <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                    Amazonのアソシエイトとして、適格販売により収入を得ています。
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-purple-400/60 text-[10px] font-mono mt-0.5 shrink-0">▸</span>
                  <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                    As an Amazon Associate, we earn from qualifying purchases.
                  </p>
                </div>
              </div>

              {/* フッター */}
              <div className="px-4 py-2 border-t border-white/5 bg-white/[0.02]">
                <p className="text-[9px] text-[var(--text-tertiary)] font-mono">
                  SYS://compliance/masked-creator-v1
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
