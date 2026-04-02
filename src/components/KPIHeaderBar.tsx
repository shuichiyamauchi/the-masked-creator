'use client';

import { useGameStore } from '@/stores/gameStore';
import AnimatedCounter from './AnimatedCounter';
import { formatJapaneseNumber } from '@/lib/formatters';
import { motion, AnimatePresence } from 'motion/react';
import {
  Globe,
  Heart,
  Flame,
  TrendingUp,
  TrendingDown,
  RotateCcw,
} from 'lucide-react';

export default function KPIHeaderBar() {
  const parallelWorlds = useGameStore(s => s.parallelWorlds);
  const heroFaith = useGameStore(s => s.heroFaith);
  const cheatMana = useGameStore(s => s.cheatMana);
  const lastGainWorlds = useGameStore(s => s.lastGainWorlds);
  const lastGainFaith = useGameStore(s => s.lastGainFaith);
  const lastGainMana = useGameStore(s => s.lastGainMana);
  const rebirthCount = useGameStore(s => s.rebirthCount);
  const rebirthMultiplier = useGameStore(s => s.rebirthMultiplier);

  const kpis = [
    {
      key: 'worlds',
      label: '支配済み並行世界',
      icon: Globe,
      value: parallelWorlds,
      gain: lastGainWorlds,
      formatter: (n: number) => formatJapaneseNumber(n),
    },
    {
      key: 'faith',
      label: '英雄たちの盲信度',
      icon: Heart,
      value: heroFaith,
      gain: lastGainFaith,
      formatter: (n: number) => formatJapaneseNumber(n),
    },
    {
      key: 'mana',
      label: '蓄積チート魔力',
      icon: Flame,
      value: cheatMana,
      gain: lastGainMana,
      formatter: (n: number) => formatJapaneseNumber(n),
    },
  ];

  function formatGain(n: number): string {
    const abs = formatJapaneseNumber(Math.abs(Math.floor(n)));
    return n >= 0 ? `+${abs}` : `-${abs}`;
  }

  /* デスクトップ用カード */
  function KPICard({ kpi, index }: { kpi: typeof kpis[number]; index: number }) {
    const Icon = kpi.icon;
    return (
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1, type: 'spring', stiffness: 300 }}
        className="kpi-card-glow flex-1 min-w-[160px] flex items-center gap-3 px-4 py-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-highlight)] transition-all"
      >
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
          style={{
            background: `linear-gradient(135deg, hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.2), hsla(var(--accent-h), var(--accent-s), var(--accent-l), 0.1))`,
          }}
        >
          <Icon className="w-4 h-4" style={{ color: 'var(--color-primary)' }} />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-[10px] font-medium text-[var(--text-tertiary)] uppercase tracking-wider">
            {kpi.label}
          </span>
          <AnimatedCounter
            value={kpi.value}
            formatter={kpi.formatter}
            className="text-sm font-bold text-[var(--text-primary)] whitespace-nowrap"
          />
          <AnimatePresence mode="wait">
            {kpi.gain !== 0 && (
              <motion.div
                key={Math.floor(kpi.gain / 100)}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-1 mt-0.5"
              >
                {kpi.gain >= 0 ? (
                  <TrendingUp className="w-2.5 h-2.5 text-emerald-400" />
                ) : (
                  <TrendingDown className="w-2.5 h-2.5 text-red-400" />
                )}
                <span className={`text-[9px] font-semibold ${kpi.gain >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {formatGain(kpi.gain)}/tick
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    );
  }

  /* モバイル用コンパクトカード */
  function KPICardCompact({ kpi, index }: { kpi: typeof kpis[number]; index: number }) {
    const Icon = kpi.icon;
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: index * 0.05 }}
        className="flex flex-col gap-0.5 px-2.5 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)]"
      >
        <div className="flex items-center gap-1.5">
          <Icon className="w-3 h-3" style={{ color: 'var(--color-primary)' }} />
          <span className="text-[9px] font-medium text-[var(--text-tertiary)] uppercase tracking-wider truncate">
            {kpi.label}
          </span>
        </div>
        <AnimatedCounter
          value={kpi.value}
          formatter={kpi.formatter}
          className="text-xs font-bold text-[var(--text-primary)] whitespace-nowrap"
        />
        {kpi.gain !== 0 && (
          <span className={`text-[8px] font-semibold ${kpi.gain >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            {kpi.gain >= 0 ? '↑' : '↓'} {formatGain(kpi.gain).replace(/^[+-]/, '')}
          </span>
        )}
      </motion.div>
    );
  }

  return (
    <div className="w-full border-b border-white/5 bg-[var(--bg-surface)]/80 backdrop-blur-xl z-30 relative">
      {/* デスクトップ: KPI + 転生回数 */}
      <div className="hidden md:flex items-center gap-2 px-4 py-3 overflow-x-auto">
        {kpis.map((kpi, index) => (
          <KPICard key={kpi.key} kpi={kpi} index={index} />
        ))}

        {/* 転生回数カード */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 300 }}
          className="kpi-card-glow rebirth-card flex-1 min-w-[160px] flex items-center gap-3 px-4 py-3 rounded-xl border border-[var(--accent-border)] transition-all"
        >
          <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 bg-[var(--accent-bg)]">
            <RotateCcw className="w-4 h-4" style={{ color: 'var(--color-accent)' }} />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] font-medium text-[var(--color-accent)] uppercase tracking-wider">
              転生回数
            </span>
            <span className="text-sm font-bold gradient-text whitespace-nowrap">
              {rebirthCount}回
            </span>
            <span className="text-[9px] font-semibold text-[var(--color-accent)]">
              ×{rebirthMultiplier.toLocaleString()} 次元倍率
            </span>
          </div>
        </motion.div>
      </div>

      {/* モバイル: 2行グリッド */}
      <div className="grid grid-cols-3 gap-1.5 px-2 py-2 md:hidden">
        {kpis.map((kpi, index) => (
          <KPICardCompact key={kpi.key} kpi={kpi} index={index} />
        ))}
      </div>
      {/* モバイル: 転生回数バー */}
      <div className="flex items-center gap-2 px-2 pb-2 md:hidden">
        <div className="flex-1 flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--accent-border)]">
          <RotateCcw className="w-3 h-3" style={{ color: 'var(--color-accent)' }} />
          <span className="text-[9px] font-semibold text-[var(--color-accent)]">
            転生 {rebirthCount}回 / ×{rebirthMultiplier.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}
