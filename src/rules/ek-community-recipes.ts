import type { RuleBlock, RuleGame } from '.'

// 英文名 -> [中文, 法文]。基础卡的法文名取自法文版说明书（manuals.plus），其余为参考译名。
const C: Record<string, [string, string]> = {
  'Exploding Kitten': ['爆炸猫', 'Chaton explosif'],
  Defuse: ['拆除', 'Désamorçage'],
  'Imploding Kitten': ['内爆猫', 'Chaton Implosant'],
  'Streaking Kitten': ['连环猫', 'Chaton Strié'],
  'Barking Kitten': ['吠叫猫', 'Chaton qui aboie'],
  'Feral Cat': ['野猫', 'Chat sauvage'],
  'See the Future 3x': ['预见未来（3x）', 'Voir le futur (3x)'],
  'See the Future 5x': ['预见未来（5x）', 'Voir le futur (5x)'],
  'Alter the Future 3x': ['改变未来（3x）', 'Modifier le futur (3x)'],
  'Alter the Future 3x NOW': ['改变未来（3x）立即', 'Modifier le futur (3x) MAINTENANT'],
  'Alter the Future 5x': ['改变未来（5x）', 'Modifier le futur (5x)'],
  'Share the Future 3x': ['分享未来（3x）', 'Partager le futur (3x)'],
  'Reveal the Future 3x': ['揭示未来（3x）', 'Révéler l’avenir (3x)'],
  Mark: ['标记', 'Marquer'],
  Nope: ['拒绝', 'Nope'],
  'Personal Attack 3x': ['自我攻击（3x）', 'Attaque personnelle (3x)'],
  'Targeted Attack 2x': ['指定攻击（2x）', 'Attaque ciblée (2x)'],
  'Attack 2x': ['攻击（2x）', 'Attaque (2x)'],
  Skip: ['跳过', 'Sauter'],
  'Super Skip': ['超级跳过', 'Super Skip'],
  Reverse: ['反转', 'Inverse'],
  Shuffle: ['洗牌', 'Mélanger'],
  'Shuffle Now': ['立即洗牌', 'Mélange immédiat'],
  'Garbage Collection': ['垃圾回收', 'Collecte des déchets'],
  'Swap Top and Bottom': ['交换首尾', 'Échanger les cartes du haut et du bas'],
  'Draw From The Bottom': ['从底部摸牌', 'Tirer du bas'],
  'Catomic Bomb': ['猫原子弹', 'Bombe catomique'],
  Bury: ['埋葬', 'Enterrer'],
  'I’ll Take That': ['我要了', 'Je prends ça'],
  Tacocat: ['塔可猫', 'Tacocat'],
  'Rainbow Ralphing Cat': ['彩虹呕吐猫', 'Chat arc-en-ciel vomisseur'],
  'Beard Cat': ['胡子猫', 'Chat barbu'],
  'Zombie Cat': ['僵尸猫', 'Chat zombie'],
  'Bikini Cat': ['比基尼猫', 'Chat bikini'],
  'Cat-o-Lantern': ['南瓜灯猫', 'Chat-citrouille'],
  'Cat’s Schrödinger': ['薛定谔猫', 'Chat de Schrödinger'],
  Cattermelon: ['西瓜猫', 'Chat-pastèque'],
  'Momma Cat': ['猫妈妈', 'Maman chat'],
  'Potato Cat': ['土豆猫', 'Chat patate'],
  'Shy Bladder Cat': ['羞涩猫', 'Chat à vessie timide'],
  'Attack of the Dead': ['亡者来袭', 'Attaque des morts'],
  'Cat Butt': ['猫屁股', 'Fesses de chat'],
  'Clairvoyance Now': ['立即千里眼', 'Clairvoyance immédiate'],
  Clone: ['克隆', 'Clone'],
  'Dig Deeper': ['深挖', 'Creuser plus profond'],
  Favor: ['帮忙', 'Faveur'],
  'Feed the Dead Now': ['立即喂养亡者', 'Nourrir les morts maintenant'],
  'Grave Robber': ['盗墓者', 'Pilleur de tombes'],
  Potluck: ['百乐餐', 'Auberge espagnole'],
  'Tower of Power': ['权力之塔', 'Tour de pouvoir'],
  'Devil Cat': ['恶魔猫', 'Chat diable'],
  'God Cat': ['神猫', 'Chat dieu'],
  Armageddon: ['末日决战', 'Armageddon'],
  'Raising Heck': ['大闹一场', 'Faire un tapage d’enfer'],
}

type Recipe = {
  title: string
  meta: string
  url: string
  note?: string
  cards: [string, number][]
}

const line = ([en, n]: [string, number]) => {
  const [zh, fr] = C[en] ?? [en, en]
  return `${zh} / ${en} / ${fr} × ${n}`
}

const total = (r: Recipe) => r.cards.reduce((s, [, n]) => s + n, 0)

const BASE = 'https://www.explodingkittens.biz/community/recipesfordisaster/'

const recipes: Recipe[] = [
  {
    title: '十周年纪念版 10th Anniversary Edition',
    meta: '作者 TheEKfan · 2–7 人 · 约 20 分钟 · 起始：每人 7 张手牌 + 1 张拆除',
    url: BASE + '2025/02/05/exploding-kittens-10th-anniversary-edition/',
    cards: [
      ['Exploding Kitten', 7], ['Defuse', 10], ['Alter the Future 3x NOW', 2], ['Barking Kitten', 2],
      ['Feral Cat', 6], ['Garbage Collection', 2], ['I’ll Take That', 2], ['Imploding Kitten', 2],
      ['Nope', 6], ['Personal Attack 3x', 4], ['Rainbow Ralphing Cat', 4], ['Reverse', 3],
      ['Share the Future 3x', 3], ['Streaking Kitten', 1], ['Tacocat', 4],
    ],
  },
  {
    title: '派对模式 Recipes For Disaster Party Mode',
    meta: '作者 The Newbie One · 6–8 人 · 约 15 分钟 · 起始：每人 7 张手牌 + 1 张拆除',
    url: BASE + '2025/08/02/recipes-for-disaster-party-mode/',
    note: '适合已有《食谱篇》并想多人游玩的组合。爆炸猫 = 玩家数 − 2。',
    cards: [
      ['Exploding Kitten', 5], ['Defuse', 8], ['Alter the Future 3x', 3], ['Attack 2x', 5],
      ['Beard Cat', 4], ['Bury', 2], ['Draw From The Bottom', 3], ['Feral Cat', 6],
      ['Garbage Collection', 2], ['Imploding Kitten', 1], ['Nope', 8], ['Rainbow Ralphing Cat', 4],
      ['Reverse', 5], ['See the Future 3x', 6], ['Share the Future 3x', 3], ['Shuffle', 5],
      ['Skip', 5], ['Swap Top and Bottom', 3], ['Tacocat', 4], ['Targeted Attack 2x', 4],
      ['Zombie Cat', 4],
    ],
  },
  {
    title: '汗流浃背的猫 Sweating Kittens',
    meta: '作者 myk · 3–10 人 · 约 15 分钟 · 起始：每人 8 张手牌 + 1 张拆除',
    url: BASE + '2024/07/04/sweating-kittens/',
    note: '爆炸猫 = 玩家数 − 1，拆除 = 玩家数 − 2。',
    cards: [
      ['Exploding Kitten', 6], ['Defuse', 5], ['Alter the Future 3x', 2], ['Attack 2x', 5],
      ['Beard Cat', 3], ['Bury', 1], ['Draw From The Bottom', 1], ['Feral Cat', 3],
      ['Garbage Collection', 2], ['Mark', 2], ['Nope', 6], ['Personal Attack 3x', 2],
      ['Rainbow Ralphing Cat', 2], ['Reverse', 2], ['Share the Future 3x', 2], ['Shuffle', 4],
      ['Skip', 4], ['Streaking Kitten', 3], ['Tacocat', 3], ['Targeted Attack 2x', 2],
      ['Zombie Cat', 3],
    ],
  },
  {
    title: '末日决战 Armageddon',
    meta: '作者 darkflame182 · 3–10 人 · 约 30 分钟 · 起始：每人 7 张手牌 + 1 张拆除',
    url: BASE + '2026/03/12/armageddon/',
    note: '社区评分最高的“超大牌库”，数量固定，不随人数变化。含大量其他扩展的卡牌，需要备齐多盒。',
    cards: [
      ['Exploding Kitten', 9], ['Defuse', 5], ['Alter the Future 3x', 6], ['Alter the Future 3x NOW', 3],
      ['Alter the Future 5x', 3], ['Attack 2x', 10], ['Attack of the Dead', 4], ['Barking Kitten', 4],
      ['Beard Cat', 12], ['Bikini Cat', 12], ['Bury', 5], ['Cat Butt', 4], ['Cat-o-Lantern', 12],
      ['Cat’s Schrödinger', 12], ['Catomic Bomb', 4], ['Cattermelon', 12], ['Clairvoyance Now', 5],
      ['Clone', 6], ['Dig Deeper', 6], ['Draw From The Bottom', 8], ['Favor', 10],
      ['Feed the Dead Now', 6], ['Feral Cat', 6], ['Garbage Collection', 6], ['Grave Robber', 6],
      ['I’ll Take That', 6], ['Imploding Kitten', 4], ['Mark', 6], ['Momma Cat', 12], ['Nope', 10],
      ['Personal Attack 3x', 6], ['Potato Cat', 12], ['Potluck', 6], ['Rainbow Ralphing Cat', 12],
      ['Reverse', 10], ['See the Future 3x', 10], ['See the Future 5x', 6], ['Share the Future 3x', 6],
      ['Shuffle', 10], ['Shuffle Now', 6], ['Shy Bladder Cat', 12], ['Skip', 10],
      ['Streaking Kitten', 2], ['Super Skip', 6], ['Swap Top and Bottom', 6], ['Tacocat', 12],
      ['Targeted Attack 2x', 6], ['Tower of Power', 6], ['Zombie Cat', 12], ['Devil Cat', 4],
      ['God Cat', 4], ['Reveal the Future 3x', 6], ['Armageddon', 4], ['Raising Heck', 6],
    ],
  },
  {
    title: '奶奶食谱 Recipes for Grannies',
    meta: '作者 LionelDaGamer · 2–8 人 · 约 30 分钟 · 起始：每人 4 张手牌 + 1 张拆除',
    url: BASE + '2024/06/18/recipes-for-grannies/',
    note: '为和奶奶一起玩而设计：对子可以用不同的猫牌组成。爆炸猫 = 拆除 = 玩家数 − 1。',
    cards: [
      ['Exploding Kitten', 6], ['Defuse', 6], ['Alter the Future 3x', 2], ['Attack 2x', 4],
      ['Beard Cat', 4], ['Catomic Bomb', 1], ['Cattermelon', 4], ['Draw From The Bottom', 2],
      ['Nope', 4], ['Reverse', 4], ['See the Future 3x', 4], ['Shuffle', 4], ['Skip', 4],
      ['Streaking Kitten', 1], ['Super Skip', 1], ['Tacocat', 4],
    ],
  },
]

const blocks: RuleBlock[] = [
  { type: 'h2', text: '说明' },
  {
    type: 'p',
    text: '以下是来自官方社区网站 explodingkittens.biz 的 5 个玩家自制食谱，已按 7 人局算好数量（随人数变化的项目已代入 7）。每张卡按“中文 / English / Français × 数量”列出。',
  },
  {
    type: 'note',
    text: '基础卡法文名取自法文版说明书，扩展卡（如 Armageddon 专属牌）为参考译名，请以实物为准。卡牌效果见《爆炸猫 食谱篇》的“卡牌一览”；Armageddon 中的特殊卡（如亡者来袭、盗墓者等）效果请看原食谱页。',
  },
]

for (const r of recipes) {
  blocks.push({ type: 'h2', text: r.title })
  blocks.push({ type: 'p', text: `${r.meta}（7 人局牌库共 ${total(r)} 张，含爆炸猫与拆除）` })
  if (r.note) blocks.push({ type: 'note', text: r.note })
  blocks.push({ type: 'list', items: r.cards.map(line) })
  blocks.push({ type: 'p', text: `来源：${r.url}` })
}

export const ekCommunityRecipes: RuleGame = {
  id: 'exploding-kittens-community-recipes',
  name: '爆炸猫 社区食谱（7 人）',
  emoji: '🍲',
  players: '7 人',
  time: '15–30 分钟',
  summary: '5 个社区食谱的 7 人牌库清单：十周年版、派对模式、Sweating Kittens、Armageddon、奶奶食谱。中/英/法三语卡名。',
  links: [{ label: '🍳 查找更多食谱', to: '/recipes' }],
  blocks,
}
