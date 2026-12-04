import { eternalDecks } from './eternal-decks'
import { explodingKittens } from './exploding-kittens'
import { ekCommunityRecipes } from './ek-community-recipes'
import { saboteur2 } from './saboteur2'

export type RuleBlock =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'image'; src: string; caption?: string }
  | { type: 'note'; text: string }

export interface RuleGame {
  id: string
  name: string
  emoji: string
  players?: string
  time?: string
  summary: string
  links?: { label: string; to: string }[]
  blocks: RuleBlock[]
}

/**
 * 规则数据：提供官方规则后，在此追加一项即可。
 * 图片放在 public/rules/<id>/ 下，src 写 "/rules/<id>/xxx.webp"。
 */
export const RULES: RuleGame[] = [
  eternalDecks,
  explodingKittens,
  ekCommunityRecipes,
  saboteur2,
  {
    id: 'sample',
    name: '示例游戏（格式演示）',
    emoji: '🎲',
    players: '2–4 人',
    time: '20 分钟',
    summary: '用于演示规则页面的排版，等你提供规则后会替换为真实内容。',
    blocks: [
      { type: 'h2', text: '游戏目标' },
      { type: 'p', text: '这里是游戏目标的中文说明，保持与官方规则一致的章节顺序。' },
      { type: 'h2', text: '游戏配件' },
      { type: 'list', items: ['卡牌 100 张', '计分板 1 块', '标记物若干'] },
      { type: 'h2', text: '游戏流程' },
      {
        type: 'list',
        ordered: true,
        items: ['洗牌并发牌', '按顺时针轮流行动', '所有人行动完毕后结算本轮'],
      },
      { type: 'note', text: '提示：官方规则中的重点提示、例外情况会用这种样式突出显示。' },
    ],
  },
]
