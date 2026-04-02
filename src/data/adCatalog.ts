// === Amazon アフィリエイト設定 ===
const AMAZON_TAG = process.env.NEXT_PUBLIC_AMAZON_TAG || 'upandtotherig-22';

export type AdCategory = 'food' | 'gadget' | 'book' | 'potion';

export interface AdProduct {
  id: string;
  name: string;
  category: AdCategory;
}

/**
 * 異世界兵站（という体裁の）商品カタログ（20件）
 */
export const AD_CATALOG: AdProduct[] = [
  // === Food（異世界の兵糧 = 現実の食品）===
  { id: 'ad_001', name: '自然栽培 熟成玄米 30kg', category: 'food' },
  { id: 'ad_002', name: 'BASE BREAD ベースブレッド', category: 'food' },
  { id: 'ad_003', name: 'カロリーメイト ブロック', category: 'food' },
  { id: 'ad_004', name: 'inゼリー エネルギー', category: 'food' },
  { id: 'ad_005', name: 'アルファ米 非常食セット', category: 'food' },

  // === Gadget（魔導具 = 現実のガジェット）===
  { id: 'ad_006', name: 'HHKB Professional HYBRID Type-S', category: 'gadget' },
  { id: 'ad_007', name: 'Sony WH-1000XM5', category: 'gadget' },
  { id: 'ad_008', name: 'Anker 737 Power Bank', category: 'gadget' },
  { id: 'ad_009', name: 'Apple Vision Pro', category: 'gadget' },
  { id: 'ad_010', name: 'Meta Quest 3', category: 'gadget' },

  // === Book（魔導書 = 現実の書籍）===
  { id: 'ad_011', name: '転生したらスライムだった件', category: 'book' },
  { id: 'ad_012', name: 'オーバーロード', category: 'book' },
  { id: 'ad_013', name: '無職転生 〜異世界行ったら本気だす〜', category: 'book' },
  { id: 'ad_014', name: '盾の勇者の成り上がり', category: 'book' },
  { id: 'ad_015', name: 'ゼロから作るDeep Learning', category: 'book' },

  // === Potion（回復薬 = 現実のドリンク）===
  { id: 'ad_016', name: 'レッドブル エナジードリンク', category: 'potion' },
  { id: 'ad_017', name: 'モンスターエナジー', category: 'potion' },
  { id: 'ad_018', name: 'ZONe エナジードリンク', category: 'potion' },
  { id: 'ad_019', name: 'ネスプレッソ ヴァーチュオ', category: 'potion' },
  { id: 'ad_020', name: 'サントリー 伊右衛門 特茶', category: 'potion' },
];

/**
 * Amazon検索URLを動的に生成
 */
export function generateAmazonSearchUrl(productName: string): string {
  return `https://www.amazon.co.jp/s?k=${encodeURIComponent(productName)}&tag=${AMAZON_TAG}`;
}

// === カテゴリ別 広告ログテンプレート ===
interface AdLogTemplate {
  emoji: string;
  templates: string[];
}

export const AD_LOG_TEMPLATES: Record<AdCategory, AdLogTemplate> = {
  food: {
    emoji: '🍖',
    templates: [
      '異世界の兵站維持のため、無限の活力を生む完全栄養食『{name}』を大量導入しました！',
      '英雄パーティの遠征用に『{name}』を10万食分調達！行軍速度が200%に！',
      '魔王軍との長期戦に備え『{name}』を全軍に配給。士気が最高潮！',
      '世界樹の恵みに匹敵する栄養価！『{name}』が異世界の主食に認定！',
      '冒険者ギルドの推薦食料に『{name}』が選ばれました。全ダンジョンで配布中！',
    ],
  },
  gadget: {
    emoji: '⚡',
    templates: [
      '魔導具研究室に最新の観測装置『{name}』を導入！異世界の魔力解析が加速！',
      '仮面の創造神の祭壇に『{name}』を奉納。次元間通信の品質が飛躍的に向上！',
      '転生者たちの連絡手段として『{name}』を支給。並行世界間の情報共有が瞬時に！',
      '魔導院の研究効率を高めるため『{name}』を全席に配備！',
      '英雄たちの装備品として『{name}』をチート強化して配布！',
    ],
  },
  book: {
    emoji: '📚',
    templates: [
      '魔導院の蔵書に『{name}』を追加。異世界の知識体系がアップデート！',
      '転生者たちの必読書『{name}』を全並行世界に配布。叡智が広がる！',
      '禁書庫に『{name}』を秘蔵。選ばれし英雄のみが閲覧可能！',
      '大賢者の推薦図書に『{name}』が選出。魔導院で大ブーム！',
      '全英雄への支給品に『{name}』を追加。戦略レベルが急上昇！',
    ],
  },
  potion: {
    emoji: '🧪',
    templates: [
      '高位回復薬の代替として『{name}』を大量生産！HP/MP全回復！',
      '魔力枯渇防止のため『{name}』を全英雄に常備させました。戦闘継続力∞！',
      '冒険者ギルド公認の回復薬に『{name}』が昇格！全ダンジョンで販売開始！',
      '深夜の魔導研究のお供に『{name}』が大人気。研究者たちの覚醒度MAX！',
      '魔王軍との決戦前に『{name}』で全軍のステータスをブースト！',
    ],
  },
};

/**
 * 広告ログを生成する
 */
export function generateAdLog(): {
  emoji: string;
  title: string;
  adHtml: string;
} {
  const product = AD_CATALOG[Math.floor(Math.random() * AD_CATALOG.length)];
  const templateSet = AD_LOG_TEMPLATES[product.category];
  const template = templateSet.templates[Math.floor(Math.random() * templateSet.templates.length)];

  const url = generateAmazonSearchUrl(product.name);
  const linkHtml = `<a href="${url}" target="_blank" rel="noopener noreferrer" class="ad-link">${product.name}</a>`;
  const adHtml = template.replace(/『\{name\}』/g, linkHtml).replace(/"\{name\}"/g, linkHtml);
  const title = template.replace(/\{name\}/g, product.name);

  return {
    emoji: templateSet.emoji,
    title,
    adHtml,
  };
}
