export type EventImportance = 'normal' | 'important' | 'mega' | 'negative';

export interface EventTemplate {
  emoji: string;
  title: string;
  description: string;
  importance: EventImportance;
}

// === 大成功ログテンプレート ===
const SUCCESS_LOGS: EventTemplate[] = [
  { emoji: '⚔️', title: '村人Aに『鑑定』スキルを付与。見事に成り上がりました！', description: 'Lv.1の農民がLv.99の英雄に覚醒', importance: 'normal' },
  { emoji: '👑', title: '魔王軍が予定通り勇者に敗北。神界の視聴率トップです！', description: '台本通りのシナリオが大好評', importance: 'important' },
  { emoji: '🌀', title: '並行世界の魔力濃度が限界突破！次元が歪み始めました！', description: '新たな並行世界が副産物として誕生', importance: 'mega' },
  { emoji: '🛡️', title: '勇者が魔王城を攻略！しかし裏で糸を引いていたのは…', description: '全ては仮面の創造神の計画通り', importance: 'important' },
  { emoji: '🔮', title: '異世界の魔法体系を再構築。チート魔法が10倍に増幅！', description: '従来の魔法理論が完全に書き換わった', importance: 'important' },
  { emoji: '🏰', title: '新たな都市が建設され、住民が10万人を突破！', description: '英雄たちの統治力が向上中', importance: 'normal' },
  { emoji: '📜', title: '古代の禁呪を解読。チート能力の新体系が発見された！', description: '魔導書ライブラリに追加完了', importance: 'important' },
  { emoji: '⭐', title: '転生者Bが覚醒イベントを完了！SSRスキルを3つ取得！', description: '英雄パーティの戦力が飛躍的に向上', importance: 'normal' },
  { emoji: '🐉', title: '竜王が忠誠を誓いました！空軍戦力が桁違いに！', description: '並行世界の制空権を完全掌握', importance: 'mega' },
  { emoji: '💀', title: '冥界の門を開放。不死軍団が無限リソースとして参戦！', description: '兵站コストがゼロに低下', importance: 'important' },
  { emoji: '🌟', title: '聖剣エクスカリバーをチート強化！攻撃力が無限大に！', description: '勇者の手にはオーバースペックすぎる武器', importance: 'important' },
  { emoji: '🧙', title: '魔導院の大賢者が全面降伏。知識がすべて手に入った！', description: '異世界の学術情報を完全掌握', importance: 'normal' },
  { emoji: '🎭', title: '仮面の力で新たな英雄を10名同時に転生させました！', description: '並行世界のチート英雄密度が上昇中', importance: 'important' },
  { emoji: '⚡', title: '雷神の権能を模倣したチート魔法を開発！全世界に展開！', description: '天候操作が自由自在に', importance: 'normal' },
  { emoji: '🌺', title: 'エルフの森が覚醒。世界樹の魔力がチート魔力に変換開始！', description: '自然エネルギーの永久機関が完成', importance: 'normal' },
  { emoji: '👁️', title: '千里眼スキルを全英雄に配布。索敵範囲が無限に拡大！', description: '情報戦で圧倒的優位を確立', importance: 'normal' },
  { emoji: '🗡️', title: '伝説の鍛冶師を転生させた。最強武器が量産体制に！', description: '装備品の品質がSSR以上で安定', importance: 'normal' },
  { emoji: '🌙', title: '月の女神が祝福を付与。全英雄のステータスが2倍に！', description: '神界からのバフは規格外', importance: 'important' },
  { emoji: '🏆', title: '武闘大会で我が英雄が優勝！並行世界の注目度が急上昇！', description: '盲信度ボーナスが発生', importance: 'normal' },
  { emoji: '🔥', title: '不死鳥が復活！炎の軍勢が新たな戦力として加入！', description: '火力面での不足が完全に解消', importance: 'important' },
  { emoji: '💎', title: 'ミスリル鉱脈を発見！経済力が一気に跳ね上がった！', description: '希少資源の独占に成功', importance: 'important' },
  { emoji: '🌐', title: '隣接する並行世界との通商条約を締結！影響力が拡大中！', description: '多次元経済圏の構築が進行', importance: 'normal' },
  { emoji: '🎪', title: '英雄祭りを開催！住民の盲信度が最高潮に！', description: '街中がお祭り騒ぎ', importance: 'normal' },
  { emoji: '👼', title: '天使軍団が援軍として参戦！聖なる加護が全土に展開！', description: '味方全体に自動回復バフ付与', importance: 'mega' },
  { emoji: '🗺️', title: '未踏の大陸を発見！新たな並行世界の統治権を獲得！', description: '支配領域が飛躍的に拡大', importance: 'mega' },
  { emoji: '🧪', title: 'チート級の回復薬を錬金術で量産成功！不死の軍勢誕生！', description: '戦闘での実質損失がゼロに', importance: 'normal' },
  { emoji: '🏯', title: '浮遊城の建設が完了！空中要塞として運用開始！', description: '難攻不落の拠点が完成', importance: 'important' },
  { emoji: '🌈', title: '虹の架け橋で並行世界同士を直結！移動コストがゼロに！', description: '物流革命が発生', importance: 'normal' },
  { emoji: '🎶', title: 'セイレーンの歌を軍事利用！敵軍が無力化されました！', description: '非殺傷兵器として大活躍', importance: 'normal' },
  { emoji: '💫', title: '星屑の魔法で新大陸を創造！支配可能領域が無限に！', description: '空間そのものを生み出すチート', importance: 'mega' },
  // === 追加30種 ===
  { emoji: '🦊', title: '九尾の狐が契約を結んだ！幻術戦力が圧倒的に！', description: '敵軍の指揮系統が完全に混乱', importance: 'important' },
  { emoji: '🏔️', title: '霊峰に封印された古代兵器を起動！大陸ごと制圧可能に！', description: '戦略級兵器の運用が開始', importance: 'mega' },
  { emoji: '🧊', title: '氷結魔法で海を凍らせ、新たな陸路を創出！', description: '大陸間の行軍が自由自在', importance: 'normal' },
  { emoji: '🎯', title: '英雄Cのスキル「必中」がLv.MAXに到達！命中率∞！', description: '外す概念そのものが消滅した', importance: 'normal' },
  { emoji: '🕸️', title: '蜘蛛の女王アラクネが情報網を構築！全並行世界を監視中！', description: '諜報能力が次元を超越', importance: 'important' },
  { emoji: '⛩️', title: '異世界に神殿を建立！信仰パワーが盲信度に直結！', description: '参拝者が毎日100万人を突破', importance: 'normal' },
  { emoji: '🌋', title: '火山を魔力炉に改造！チート魔力の自然生成が開始！', description: '地熱エネルギーの魔力変換効率100%', importance: 'important' },
  { emoji: '🐺', title: '銀狼の群れが偵察部隊として志願！索敵範囲が3倍に！', description: '野生の忠誠心は裏切らない', importance: 'normal' },
  { emoji: '📿', title: '聖遺物コレクションが100個を突破！全属性耐性が999に！', description: 'もはやダメージという概念が無意味', importance: 'important' },
  { emoji: '🌊', title: '海神の三叉槍を複製！海洋支配が完了しました！', description: '全ての海路が我が手中に', importance: 'mega' },
  { emoji: '🎩', title: '空間収納スキルを全英雄に付与！兵站問題が完全解決！', description: '無限の荷物を持ち運び可能に', importance: 'normal' },
  { emoji: '🦅', title: '伝説の巨鳥ロックが空輸部隊に！物資輸送が光速に！', description: '補給線が寸断されることは二度とない', importance: 'normal' },
  { emoji: '⚗️', title: '賢者の石の量産に成功！あらゆる物質を金に変換可能！', description: '経済面でのチートが完全に確立', importance: 'mega' },
  { emoji: '🗝️', title: 'ダンジョン100層を攻略！伝説の秘宝を獲得しました！', description: '秘宝の力で英雄全員のレベルが+50', importance: 'important' },
  { emoji: '🦁', title: '獅子王が騎士団を率いて参戦！地上戦力が倍増！', description: '最強の機動部隊が完成', importance: 'normal' },
  { emoji: '🌸', title: '桜の精霊が祝福を付与！全英雄にHP自動回復を永続付与！', description: '戦場が常に春のように暖かい', importance: 'normal' },
  { emoji: '🎲', title: '運命操作スキルを開発！全ての判定が大成功になるチート！', description: 'クリティカル率が100%に固定', importance: 'important' },
  { emoji: '🐙', title: 'クラーケンを使役して海底資源を独占！深海の覇者に！', description: '未踏の海底文明の技術も獲得', importance: 'important' },
  { emoji: '🏹', title: '弓の達人を1000人同時転生！遠距離戦力が壊滅的に強化！', description: '矢の雨が戦場を覆い尽くす', importance: 'normal' },
  { emoji: '💠', title: '時空結晶を精製！過去の戦闘をやり直し可能に！', description: '敗北という概念が存在しなくなった', importance: 'mega' },
  { emoji: '🐲', title: 'ドラゴンゾンビを創造！最強かつ不死の空軍が誕生！', description: '生と死の境界を超えた究極兵器', importance: 'important' },
  { emoji: '🎪', title: '異世界コロシアムを開催！観客動員数が1億人突破！', description: '娯楽が盲信度を爆上げ中', importance: 'normal' },
  { emoji: '🕯️', title: '暗黒魔法を浄化して白魔法に変換！全属性を完全制覇！', description: '魔法体系の統一理論が完成', importance: 'important' },
  { emoji: '🦈', title: '深海のリヴァイアサンが屈服！海の支配が磐石に！', description: '海底から天空まで、死角なし', importance: 'important' },
  { emoji: '🧲', title: '磁力操作スキルで敵の鉄製武器を全回収！戦わずして勝利！', description: '武装解除が一瞬で完了するチート', importance: 'normal' },
  { emoji: '🌕', title: '月面に前哨基地を建設！宇宙レベルの支配が開始！', description: '次元を超えて宇宙にまで影響力が', importance: 'mega' },
  { emoji: '🎻', title: '魔曲を作曲！聞いた者全員が味方に寝返る禁断の旋律！', description: '音楽による洗脳チートが完成', importance: 'normal' },
  { emoji: '🐋', title: '空飛ぶクジラに都市を建設！移動する空中国家が誕生！', description: '固定拠点を狙われるリスクがゼロに', importance: 'important' },
  { emoji: '⏳', title: '時間遡行スキルで歴史を書き換え！最初から勝利確定の世界に！', description: '過去・現在・未来すべてが支配下', importance: 'mega' },
  { emoji: '🦠', title: '進化促進の胞子を散布！全英雄が毎秒レベルアップ！', description: '成長速度が文字通り無限大に', importance: 'normal' },
];

const NEGATIVE_LOGS: EventTemplate[] = [
  { emoji: '😈', title: '魔王が復活してしまった…が、想定内です！', description: '台本通りの展開。次の勇者をすでに転生済み', importance: 'negative' },
  { emoji: '💥', title: '並行世界で小規模な反乱が発生…即鎮圧しました！', description: '盲信度がわずかに低下するも、すぐに回復の見込み', importance: 'negative' },
  { emoji: '🌑', title: '闇の波動で一部の都市が壊滅…復興チート発動！', description: '被害は軽微。むしろ復興特需でブースト', importance: 'negative' },
  { emoji: '⚠️', title: '次元の裂け目が不安定に…チート魔力で補修中！', description: '多少のチート魔力を消費するが問題なし', importance: 'negative' },
  { emoji: '🐍', title: '裏切り者が出現！しかし予知スキルで事前に察知済み！', description: '全ての反逆は想定の範囲内', importance: 'negative' },
];

// === 広告用テンプレート ===
export const AD_LOG: EventTemplate = {
  emoji: '📦',
  title: '[PR] 異世界の兵站維持のため、無限の活力を生む完全栄養食を大量導入しました！',
  description: 'Amazonで「自然栽培 熟成玄米 30kg」を検索',
  importance: 'normal',
};

export interface GeneratedEvent {
  emoji: string;
  title: string;
  description: string;
  importance: EventImportance;
  isNegative: boolean;
}

/**
 * ランダムにイベントを生成
 */
export function generateEvent(): GeneratedEvent {
  const isNegative = Math.random() < 0.08; // 8%の確率でネガティブ

  if (isNegative) {
    const template = NEGATIVE_LOGS[Math.floor(Math.random() * NEGATIVE_LOGS.length)];
    return { ...template, isNegative: true };
  }

  const template = SUCCESS_LOGS[Math.floor(Math.random() * SUCCESS_LOGS.length)];
  return { ...template, isNegative: false };
}
