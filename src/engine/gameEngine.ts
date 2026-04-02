'use client';

import { useEffect, useRef } from 'react';
import { useGameStore } from '@/stores/gameStore';

/**
 * ゲームエンジン Hook
 * setInterval/setTimeout で各種ループを管理する
 */
export function useGameEngine() {
  const tick = useGameStore(s => s.tick);
  const addTimelineEvent = useGameStore(s => s.addTimelineEvent);
  const addAdEvent = useGameStore(s => s.addAdEvent);
  const showDecision = useGameStore(s => s.showDecision);
  const tickDecisionTimer = useGameStore(s => s.tickDecisionTimer);
  const triggerRebirth = useGameStore(s => s.triggerRebirth);
  const activeDecision = useGameStore(s => s.activeDecision);
  const cheatMana = useGameStore(s => s.cheatMana);
  const isRebirthing = useGameStore(s => s.isRebirthing);

  const adCounter = useRef(0);
  const adThreshold = useRef(7 + Math.floor(Math.random() * 4)); // 7〜10回に1回

  // === KPI更新ループ (1.2秒) ===
  useEffect(() => {
    const interval = setInterval(() => {
      tick();
    }, 1200);
    return () => clearInterval(interval);
  }, [tick]);

  // === タイムラインイベント追加ループ (2〜3秒ランダム) + 広告投下 ===
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const scheduleNext = () => {
      const delay = 2000 + Math.random() * 1000;
      timeoutId = setTimeout(() => {
        addTimelineEvent();

        // 広告カウンター
        adCounter.current++;
        if (adCounter.current >= adThreshold.current) {
          addAdEvent();
          adCounter.current = 0;
          adThreshold.current = 7 + Math.floor(Math.random() * 4);
        }

        scheduleNext();
      }, delay);
    };

    // 初回は1秒後
    timeoutId = setTimeout(() => {
      addTimelineEvent();
      adCounter.current++;
      scheduleNext();
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [addTimelineEvent, addAdEvent]);

  // === Decision Card表示ループ (30〜50秒) ===
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const scheduleDecision = (initialDelay?: number) => {
      const delay = initialDelay ?? (30000 + Math.random() * 20000);
      timeoutId = setTimeout(() => {
        showDecision();
        scheduleDecision();
      }, delay);
    };

    // 最初のDecisionは8秒後
    scheduleDecision(8000);

    return () => clearTimeout(timeoutId);
  }, [showDecision]);

  // === Decision Timer カウントダウン (100ms) ===
  useEffect(() => {
    if (!activeDecision) return;

    const interval = setInterval(() => {
      tickDecisionTimer();
    }, 100);

    return () => clearInterval(interval);
  }, [activeDecision, tickDecisionTimer]);

  // === 転覆イベント判定 (5秒ごと) ===
  useEffect(() => {
    const interval = setInterval(() => {
      const state = useGameStore.getState();
      if (state.isRebirthing) return;
      if (state.activeDecision) return;

      // チート魔力が閾値を超えたら転覆判定
      const threshold = 50000 * Math.pow(10, state.rebirthCount);
      if (state.cheatMana > threshold) {
        // 閾値超過時は50%の確率で発動
        if (Math.random() < 0.5) {
          triggerRebirth();
        }
      }
      // 閾値未満でも低確率（2%）で発動
      else if (Math.random() < 0.02) {
        if (state.tickCount > 20) { // 最初の20tickは除外
          triggerRebirth();
        }
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [triggerRebirth]);
}
