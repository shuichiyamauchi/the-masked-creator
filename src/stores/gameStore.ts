import { create } from 'zustand';
import { generateEvent, type EventImportance } from '@/data/events';
import { generateAdLog } from '@/data/adCatalog';
import { DECISIONS, type DecisionTemplate } from '@/data/decisions';
import { randomPick } from '@/lib/utils';

// === Types ===
export interface TimelineEvent {
  id: string;
  emoji: string;
  title: string;
  description: string;
  importance: EventImportance;
  timestamp: number;
  isAd?: boolean;
  adHtml?: string;
}

export interface DecisionResult {
  question: string;
  chosen: string;
  wasAutomatic: boolean;
  timestamp: number;
}

export interface ActiveDecision {
  template: DecisionTemplate;
  timeRemaining: number; // 0-10秒
  startTime: number;
}

export interface ToastMessage {
  id: string;
  emoji: string;
  title: string;
  description: string;
  timestamp: number;
}

export interface GameState {
  // === KPI ===
  parallelWorlds: number;      // 支配済み並行世界数
  heroFaith: number;           // 英雄たちの盲信度
  cheatMana: number;           // 蓄積チート魔力
  prevParallelWorlds: number;
  prevHeroFaith: number;
  prevCheatMana: number;

  // === 直近の増加量 ===
  lastGainWorlds: number;
  lastGainFaith: number;
  lastGainMana: number;

  // === Rebirth ===
  rebirthCount: number;        // 転生回数
  rebirthMultiplier: number;   // マルチプライヤー (1, 10, 100, 1000...)
  isRebirthing: boolean;       // 転覆イベント演出中フラグ
  rebirthMessage: string;      // 転覆ログメッセージ

  // === Timeline ===
  timelineEvents: TimelineEvent[];

  // === Decision ===
  activeDecision: ActiveDecision | null;
  decisionHistory: DecisionResult[];
  decisionsUsedIndices: number[];

  // === Toast ===
  toasts: ToastMessage[];

  // === Engine ===
  tickCount: number;

  // === Actions ===
  tick: () => void;
  addTimelineEvent: () => void;
  addAdEvent: () => void;
  showDecision: () => void;
  makeDecision: (choice: 'A' | 'B') => void;
  autoDecide: () => void;
  tickDecisionTimer: () => void;
  triggerRebirth: () => void;
  clearRebirth: () => void;
  addToast: (toast: ToastMessage) => void;
  removeToast: (id: string) => void;
}

let eventIdCounter = 0;
let toastIdCounter = 0;

function generateEventId(): string {
  return `evt_${++eventIdCounter}_${Date.now()}`;
}

function generateToastId(): string {
  return `toast_${++toastIdCounter}_${Date.now()}`;
}

// === 転覆イベントの閾値 ===
const REBIRTH_MANA_THRESHOLD = 50000; // チート魔力がこの値を超えると転覆判定

export const useGameStore = create<GameState>((set, get) => ({
  // === KPI初期値 ===
  parallelWorlds: 3,
  heroFaith: 100,
  cheatMana: 500,
  prevParallelWorlds: 3,
  prevHeroFaith: 100,
  prevCheatMana: 500,

  // === 直近の増加量 ===
  lastGainWorlds: 0,
  lastGainFaith: 0,
  lastGainMana: 0,

  // === Rebirth ===
  rebirthCount: 0,
  rebirthMultiplier: 1,
  isRebirthing: false,
  rebirthMessage: '',

  // === Timeline ===
  timelineEvents: [],

  // === Decision ===
  activeDecision: null,
  decisionHistory: [],
  decisionsUsedIndices: [],

  // === Toast ===
  toasts: [],

  // === Engine ===
  tickCount: 0,

  // === Actions ===
  tick: () => {
    const state = get();
    if (state.isRebirthing) return; // 転覆演出中は更新しない

    const m = state.rebirthMultiplier;

    // KPIを現在値の比率で増加（マルチプライヤーで指数関数的加速）
    const worldRate = (0.03 + Math.random() * 0.07) * m;
    const faithRate = (0.02 + Math.random() * 0.06) * m;
    const manaRate = (0.04 + Math.random() * 0.08) * m;

    const worldGain = Math.max(1, Math.floor(state.parallelWorlds * worldRate));
    const faithGain = Math.max(1, Math.floor(state.heroFaith * faithRate));
    const manaGain = Math.max(1, Math.floor(state.cheatMana * manaRate));

    set({
      parallelWorlds: state.parallelWorlds + worldGain,
      heroFaith: state.heroFaith + faithGain,
      cheatMana: state.cheatMana + manaGain,
      tickCount: state.tickCount + 1,
      lastGainWorlds: worldGain,
      lastGainFaith: faithGain,
      lastGainMana: manaGain,
      prevParallelWorlds: state.parallelWorlds,
      prevHeroFaith: state.heroFaith,
      prevCheatMana: state.cheatMana,
    });
  },

  addTimelineEvent: () => {
    const state = get();
    if (state.isRebirthing) return;

    const event = generateEvent();

    const newEvent: TimelineEvent = {
      id: generateEventId(),
      emoji: event.emoji,
      title: event.title,
      description: event.description,
      importance: event.importance,
      timestamp: Date.now(),
    };

    const existing = [...state.timelineEvents];
    existing.unshift(newEvent);
    if (existing.length > 50) existing.pop();

    // ネガティブイベント時のKPI微減
    if (event.isNegative) {
      const dropRate = 0.02 + Math.random() * 0.05;
      set({
        timelineEvents: existing,
        heroFaith: Math.max(10, Math.floor(state.heroFaith * (1 - dropRate))),
        lastGainFaith: -Math.floor(state.heroFaith * dropRate),
      });
      return;
    }

    set({ timelineEvents: existing });
  },

  addAdEvent: () => {
    const state = get();
    const ad = generateAdLog();

    const newEvent: TimelineEvent = {
      id: generateEventId(),
      emoji: ad.emoji,
      title: ad.title,
      description: '',
      importance: 'normal',
      timestamp: Date.now(),
      isAd: true,
      adHtml: ad.adHtml,
    };

    const existing = [...state.timelineEvents];
    existing.unshift(newEvent);
    if (existing.length > 50) existing.pop();

    set({ timelineEvents: existing });
  },

  showDecision: () => {
    const state = get();
    if (state.activeDecision) return;
    if (state.isRebirthing) return;

    let availableIndices = DECISIONS.map((_, i) => i)
      .filter(i => !state.decisionsUsedIndices.includes(i));

    if (availableIndices.length === 0) {
      availableIndices = DECISIONS.map((_, i) => i);
      set({ decisionsUsedIndices: [] });
    }

    const idx = randomPick(availableIndices);
    const template = DECISIONS[idx];

    set({
      activeDecision: {
        template,
        timeRemaining: 10,
        startTime: Date.now(),
      },
      decisionsUsedIndices: [...state.decisionsUsedIndices, idx],
    });
  },

  makeDecision: (choice: 'A' | 'B') => {
    const state = get();
    if (!state.activeDecision) return;

    const { template } = state.activeDecision;
    const option = choice === 'A' ? template.optionA : template.optionB;

    const result: DecisionResult = {
      question: template.question,
      chosen: option.label,
      wasAutomatic: false,
      timestamp: Date.now(),
    };

    const history = [result, ...state.decisionHistory].slice(0, 10);

    set({
      activeDecision: null,
      decisionHistory: history,
    });

    // 成功トースト
    get().addToast({
      id: generateToastId(),
      emoji: '🎉',
      title: '仮面の創造神の英断！',
      description: `「${option.label.replace(/^[^\s]+\s/, '')}」で全並行世界が歓喜に震えました！`,
      timestamp: Date.now(),
    });
  },

  autoDecide: () => {
    const state = get();
    if (!state.activeDecision) return;

    const { template } = state.activeDecision;
    const option = template.optionA; // デフォルトはA案

    const result: DecisionResult = {
      question: template.question,
      chosen: option.label,
      wasAutomatic: true,
      timestamp: Date.now(),
    };

    const history = [result, ...state.decisionHistory].slice(0, 10);

    set({
      activeDecision: null,
      decisionHistory: history,
    });

    // 放置時の全肯定トースト
    get().addToast({
      id: generateToastId(),
      emoji: '✨',
      title: 'デフォルトの選択肢で大成功しました！',
      description: `創造神がお忙しそうだったので、英雄たちの判断で「${option.label.replace(/^[^\s]+\s/, '')}」を進め、大成功！`,
      timestamp: Date.now(),
    });
  },

  tickDecisionTimer: () => {
    const state = get();
    if (!state.activeDecision) return;

    const newTime = state.activeDecision.timeRemaining - 0.1;

    if (newTime <= 0) {
      get().autoDecide();
    } else {
      set({
        activeDecision: {
          ...state.activeDecision,
          timeRemaining: newTime,
        },
      });
    }
  },

  triggerRebirth: () => {
    const state = get();
    const newRebirthCount = state.rebirthCount + 1;
    const newMultiplier = Math.pow(10, newRebirthCount);

    set({
      isRebirthing: true,
      rebirthMessage: `【仮面転生プロトコル】発動。旧世界を破棄し、圧倒的な新世界を創造しました。転生回数: ${newRebirthCount}回 / 次元倍率: ×${newMultiplier.toLocaleString()}`,
    });

    // 3秒後にKPIリセット＆ブースト適用
    setTimeout(() => {
      set({
        parallelWorlds: 3,
        heroFaith: 100,
        cheatMana: 500,
        prevParallelWorlds: 3,
        prevHeroFaith: 100,
        prevCheatMana: 500,
        lastGainWorlds: 0,
        lastGainFaith: 0,
        lastGainMana: 0,
        rebirthCount: newRebirthCount,
        rebirthMultiplier: newMultiplier,
        isRebirthing: false,
        rebirthMessage: '',
        timelineEvents: [],
        activeDecision: null,
      });

      // 転生完了トースト
      get().addToast({
        id: generateToastId(),
        emoji: '🎭',
        title: `第${newRebirthCount}次仮面転生プロトコル完了！`,
        description: `次元倍率が×${newMultiplier.toLocaleString()}に！全てが指数関数的に加速します！`,
        timestamp: Date.now(),
      });
    }, 3000);
  },

  clearRebirth: () => {
    set({ isRebirthing: false, rebirthMessage: '' });
  },

  addToast: (toast: ToastMessage) => {
    set(state => ({
      toasts: [...state.toasts, toast],
    }));

    setTimeout(() => {
      get().removeToast(toast.id);
    }, 5000);
  },

  removeToast: (id: string) => {
    set(state => ({
      toasts: state.toasts.filter(t => t.id !== id),
    }));
  },
}));
