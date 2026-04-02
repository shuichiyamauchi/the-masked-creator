'use client';

import { useGameEngine } from '@/engine/gameEngine';
import KPIHeaderBar from '@/components/KPIHeaderBar';
import LogFeed from '@/components/LogFeed';
import DecisionCard from '@/components/DecisionCard';
import ToastNotification from '@/components/ToastNotification';
import WorldSidebar from '@/components/WorldSidebar';
import ParticleBackground from '@/components/ParticleBackground';
import RebirthOverlay from '@/components/RebirthOverlay';
import LegalDisclaimer from '@/components/LegalDisclaimer';

import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export default function Home() {
  // ゲームエンジン起動
  useGameEngine();

  return (
    <main className="h-[100dvh] flex flex-col overflow-hidden relative">
      {/* 背景パーティクル */}
      <ParticleBackground />

      {/* KPIヘッダー */}
      <KPIHeaderBar />

      {/* メインコンテンツ */}
      <div className="flex flex-1 overflow-hidden relative z-10">
        {/* タイムラインエリア */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* タイトルバー */}
          <div className="px-3 md:px-5 py-2 md:py-3 flex items-center gap-2 border-b border-white/5">
            <motion.div
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            >
              <Sparkles
                className="w-3.5 md:w-4 h-3.5 md:h-4"
                style={{ color: 'var(--color-primary)' }}
              />
            </motion.div>
            <h1 className="text-xs md:text-sm font-semibold text-[var(--text-secondary)]">
              大成功タイムライン
            </h1>

            <div className="flex items-center gap-1.5 md:ml-auto">
              <span className="w-1.5 md:w-2 h-1.5 md:h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[9px] md:text-[10px] text-emerald-400 font-medium">LIVE</span>
            </div>
          </div>

          {/* ログフィード */}
          <LogFeed />
        </div>

        {/* サイドバー（デスクトップのみ） */}
        <WorldSidebar />
      </div>

      {/* Decision Card オーバーレイ */}
      <DecisionCard />

      {/* 転覆イベント オーバーレイ */}
      <RebirthOverlay />

      {/* トースト通知 */}
      <ToastNotification />

      {/* Legal免責事項 */}
      <LegalDisclaimer />
    </main>
  );
}
