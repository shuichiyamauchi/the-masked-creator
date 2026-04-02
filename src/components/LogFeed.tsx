'use client';

import { useGameStore, TimelineEvent as TEvent } from '@/stores/gameStore';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Zap, Trophy, TrendingDown, Radio } from 'lucide-react';

function TimelineEventCard({ event }: { event: TEvent }) {
  const isAd = event.isAd === true;

  const importanceClass = isAd
    ? 'event-card sponsored'
    : event.importance === 'negative'
      ? 'event-card negative'
      : event.importance === 'mega'
        ? 'event-card mega'
        : event.importance === 'important'
          ? 'event-card important'
          : 'event-card';

  const Icon = isAd
    ? Radio
    : event.importance === 'negative'
      ? TrendingDown
      : event.importance === 'mega'
        ? Trophy
        : event.importance === 'important'
          ? Zap
          : Sparkles;

  const iconColor = isAd
    ? '#22d3ee'
    : event.importance === 'negative'
      ? '#f87171'
      : event.importance === 'mega'
        ? 'var(--color-accent)'
        : 'var(--color-primary)';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 30,
        opacity: { duration: 0.3 },
      }}
      className={importanceClass}
    >
      <div className="flex items-start gap-2 md:gap-3">
        <span className="text-lg md:text-xl shrink-0 mt-0.5">{event.emoji}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 md:gap-2">
            {isAd ? (
              <Icon
                className="w-3 md:w-3.5 h-3 md:h-3.5 shrink-0"
                style={{ color: iconColor }}
              />
            ) : null}
            <h3
              className={`text-xs md:text-sm font-semibold ${
                event.importance === 'negative'
                  ? 'text-red-400'
                  : event.importance === 'mega'
                    ? 'gradient-text md:text-base'
                    : 'text-[var(--text-primary)]'
              }`}
            >
              {!isAd ? event.title : null}
            </h3>
            {!isAd && event.importance !== 'normal' && (
              <Icon
                className="w-3 md:w-3.5 h-3 md:h-3.5 shrink-0"
                style={{ color: iconColor }}
              />
            )}
          </div>

          {/* 広告ログ: adHtml をレンダリング */}
          {isAd && event.adHtml ? (
            <p
              className="text-[10px] md:text-xs mt-0.5 md:mt-1 text-[var(--text-secondary)] leading-relaxed"
              dangerouslySetInnerHTML={{ __html: event.adHtml }}
            />
          ) : (
            <p className={`text-[10px] md:text-xs mt-0.5 md:mt-1 ${
              event.importance === 'negative' ? 'text-red-400/70' : 'text-[var(--text-secondary)]'
            }`}>{event.description}</p>
          )}
        </div>

        {/* 右端: 時刻 + PRバッジ */}
        <div className="flex items-center gap-1.5 shrink-0">
          {isAd && (
            <span className="pr-badge">PR</span>
          )}
          <span className="text-[9px] md:text-[10px] text-[var(--text-tertiary)] tabular-nums hidden sm:block">
            {new Date(event.timestamp).toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function LogFeed() {
  const events = useGameStore(s => s.timelineEvents);

  return (
    <div className="flex-1 overflow-y-auto px-2 md:px-4 py-2 md:py-4 space-y-2 md:space-y-3" id="log-feed">
      <AnimatePresence mode="popLayout">
        {events.map(event => (
          <TimelineEventCard key={event.id} event={event} />
        ))}
      </AnimatePresence>

      {events.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center h-full text-[var(--text-tertiary)] text-center px-4"
        >
          <Sparkles className="w-6 md:w-8 h-6 md:h-8 mb-3" style={{ color: 'var(--color-primary)' }} />
          <p className="text-xs md:text-sm">英雄たちが覚醒を開始しています...</p>
        </motion.div>
      )}
    </div>
  );
}
