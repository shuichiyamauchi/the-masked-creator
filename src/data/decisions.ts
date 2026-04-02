export interface DecisionTemplate {
  question: string;
  optionA: {
    label: string;
    description: string;
  };
  optionB: {
    label: string;
    description: string;
  };
}

export const DECISIONS: DecisionTemplate[] = [
  {
    question: '次のチート能力は？',
    optionA: {
      label: '💰 無限の経済支配力',
      description: '全世界の通貨を支配し、経済をチートで操る',
    },
    optionB: {
      label: '💥 究極の破壊魔法',
      description: '星すら砕くチート級の破壊力を手に入れる',
    },
  },
  {
    question: '新たな英雄にどのチートを与える？',
    optionA: {
      label: '🛡️ 絶対防御の加護',
      description: 'あらゆる攻撃を無効化する不滅の盾',
    },
    optionB: {
      label: '⚡ 全属性魔法マスター',
      description: '火・水・風・土・光・闇の全魔法を極限まで習得',
    },
  },
  {
    question: '並行世界の統治方針は？',
    optionA: {
      label: '👑 神聖王政を布く',
      description: '仮面の創造神として直接統治する',
    },
    optionB: {
      label: '🎭 影の支配者として暗躍',
      description: '表には出ず、裏から全てを操る',
    },
  },
  {
    question: '次元の裂け目から何を召喚する？',
    optionA: {
      label: '🐉 古代竜の大群',
      description: '制空権を完全に掌握する最強の空軍',
    },
    optionB: {
      label: '💀 不死の軍団',
      description: '倒しても倒しても蘇る無限の地上戦力',
    },
  },
  {
    question: 'チート強化の方向性は？',
    optionA: {
      label: '🔮 時間操作能力',
      description: '時を止める、巻き戻す、加速する',
    },
    optionB: {
      label: '🌀 空間支配能力',
      description: 'テレポート、異空間創造、重力操作',
    },
  },
  {
    question: '世界樹の力をどう使う？',
    optionA: {
      label: '🌿 無限回復フィールド展開',
      description: '味方全員にオートヒールを永続付与',
    },
    optionB: {
      label: '⚡ 魔力変換炉として活用',
      description: 'チート魔力の生成速度を100倍に加速',
    },
  },
  {
    question: '新たな並行世界をどう創る？',
    optionA: {
      label: '🏰 剣と魔法のファンタジー世界',
      description: '古典的だが最も盲信度が上がりやすい世界',
    },
    optionB: {
      label: '🔬 魔導科学の近未来世界',
      description: '魔法と科学が融合した高効率世界',
    },
  },
  {
    question: '英雄たちの覚醒方法は？',
    optionA: {
      label: '🌟 限界突破（リミットブレイク）',
      description: 'レベル上限を999に引き上げる',
    },
    optionB: {
      label: '🔄 二次転生（リインカーネーション）',
      description: 'レベル1に戻るが全ステータスが10倍に',
    },
  },
  {
    question: '魔王討伐後の世界をどうする？',
    optionA: {
      label: '😈 新たな魔王を配置',
      description: '英雄たちのモチベーション維持のため',
    },
    optionB: {
      label: '🌍 世界統合を進める',
      description: '複数の並行世界を一つに融合して効率化',
    },
  },
  {
    question: '禁呪を解放するか？',
    optionA: {
      label: '📖 全禁呪を一斉解放',
      description: 'リスクは高いが爆発的なパワーアップ',
    },
    optionB: {
      label: '🔒 封印を維持して安定運用',
      description: '着実に、しかし確実にチート魔力を蓄積',
    },
  },
  {
    question: '神界からの干渉にどう対処する？',
    optionA: {
      label: '🤝 神々と同盟を結ぶ',
      description: '味方にすれば最強の後ろ盾',
    },
    optionB: {
      label: '⚔️ 神々すら超越する',
      description: 'チート魔力で神の領域に到達する',
    },
  },
  {
    question: '究極の選択の時がきた！',
    optionA: {
      label: '🌌 多元宇宙の支配者になる',
      description: '全並行世界を統一帝国として支配',
    },
    optionB: {
      label: '🎭 永遠の仮面の観察者でいる',
      description: '無限の世界を永遠に見守り続ける至福',
    },
  },
];
