'use client';

import { useGameStore } from '@/stores/gameStore';
import { motion } from 'motion/react';
import { Skull, History, Gauge, Sparkles } from 'lucide-react';
import { formatJapaneseNumber } from '@/lib/formatters';

export default function WorldSidebar() {
  const decisionHistory = useGameStore(s => s.decisionHistory);
  const rebirthMultiplier = useGameStore(s => s.rebirthMultiplier);
  const rebirthCount = useGameStore(s => s.rebirthCount);
  const cheatMana = useGameStore(s => s.cheatMana);

  // 転覆までの進捗
  const threshold = 50000 * Math.pow(10, rebirthCount);
  const rebirthProgress = Math.min((cheatMana / threshold) * 100, 100);

  return (
    <motion.aside
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
      className="w-72 border-l border-white/5 bg-[var(--bg-surface)]/60 backdrop-blur-xl overflow-y-auto p-5 flex flex-col gap-5 shrink-0 hidden lg:flex"
      id="world-sidebar"
    >
      {/* 仮面の創造神 */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Skull className="w-5 h-5" style={{ color: 'var(--color-primary)' }} />
          <h2 className="text-base font-bold text-[var(--text-primary)]">仮面の創造神</h2>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
          style={{
            background: `hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.15)`,
            color: 'var(--color-primary)',
            border: '1px solid hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.3)',
          }}
        >
          <span>🎭</span>
          <span>多元宇宙の支配者</span>
        </motion.div>
      </div>

      {/* 次元倍率 */}
      <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-subtle)] p-4">
        <div className="flex items-center gap-2 mb-2">
          <Gauge className="w-4 h-4" style={{ color: 'var(--color-accent)' }} />
          <span className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wider">
            次元倍率（Rebirth）
          </span>
        </div>
        <div className="text-2xl font-black gradient-text">
          ×{rebirthMultiplier.toLocaleString()}
        </div>
        <p className="text-[10px] text-[var(--text-tertiary)] mt-1">
          転生ごとに10倍ずつ加速
        </p>
      </div>

      {/* 転覆ゲージ */}
      <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-subtle)] p-4">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4" style={{ color: 'var(--color-primary)' }} />
          <span className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wider">
            次元崩壊ゲージ
          </span>
        </div>
        <div className="h-2 bg-white/5 rounded-full overflow-hidden mb-2">
          <motion.div
            className="h-full rounded-full"
            style={{
              width: `${rebirthProgress}%`,
              background: `linear-gradient(90deg, var(--color-primary), var(--color-accent))`,
            }}
            animate={
              rebirthProgress > 80
                ? { opacity: [1, 0.6, 1] }
                : { opacity: 1 }
            }
            transition={
              rebirthProgress > 80
                ? { repeat: Infinity, duration: 0.8 }
                : {}
            }
          />
        </div>
        <div className="flex justify-between text-[10px] text-[var(--text-tertiary)]">
          <span>{formatJapaneseNumber(cheatMana)}</span>
          <span>{formatJapaneseNumber(threshold)}</span>
        </div>
        <p className="text-[9px] text-[var(--text-tertiary)] mt-1">
          チート魔力が閾値を超えると仮面転生プロトコルが発動
        </p>
      </div>

      {/* 裁定履歴 */}
      <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-subtle)] p-4">
        <div className="flex items-center gap-2 mb-3">
          <History className="w-4 h-4" style={{ color: 'var(--color-primary)' }} />
          <span className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wider">
            裁定履歴
          </span>
        </div>
        {decisionHistory.length === 0 ? (
          <p className="text-xs text-[var(--text-tertiary)]">まだ裁定がありません</p>
        ) : (
          <div className="space-y-2">
            {decisionHistory.slice(0, 5).map((d, i) => (
              <motion.div
                key={d.timestamp}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-2 text-xs"
              >
                <span className="shrink-0 mt-0.5">
                  {d.wasAutomatic ? '🤖' : '🎭'}
                </span>
                <div className="min-w-0">
                  <span className="text-[var(--text-primary)] font-medium block truncate">
                    {d.chosen}
                  </span>
                  <span className="text-[var(--text-tertiary)]">
                    {d.wasAutomatic ? '英雄の判断' : '創造神の裁定'}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* フッター */}
      <div className="mt-auto pt-4 border-t border-white/5">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[10px] text-[var(--text-tertiary)] text-center"
        >
          🎭 The Masked Creator
        </motion.p>
      </div>
    </motion.aside>
  );
}
