import type { IconName } from '../b/components/Icon'
import { FEED, type FeedItem } from '../c/feed'

// パターンDのフィード。Cの記事に、いろいろな人の投稿を足す。名前・店名はすべて架空

export type Post = FeedItem & { author: string; avatar: string; official?: boolean; caption: string }

const FILTER_LIST = [
  { id: 'すべて', color: 'var(--color-bp-strong)', icon: 'sparkle' },
  { id: 'ハル', color: '#C2407A' },
  { id: 'ミナト', color: '#2F74C0' },
  { id: 'ソラ', color: '#8F6400' },
  { id: 'ライブ', color: '#6B4FC8', icon: 'ticket' },
  { id: 'グッズ', color: '#187A65', icon: 'bag' },
  { id: '記録', color: '#B4541A', icon: 'note' },
] as const

export type FilterId = (typeof FILTER_LIST)[number]['id']

export const FILTERS: readonly { id: FilterId; color: string; icon?: IconName }[] = FILTER_LIST


const AUTHOR: Record<FeedItem['kind'], (f: FeedItem) => Pick<Post, 'author' | 'avatar' | 'official'>> = {
  公式: () => ({ author: 'LUMINA 公式', avatar: '#6B4FC8', official: true }),
  AIまとめ: () => ({ author: 'Oshi AIまとめ', avatar: 'var(--color-bp-strong)', official: true }),
  みんなの記録: (f) => ({ author: f.source, avatar: f.art.color }),
  あなたの記録: () => ({ author: 'ゆい（あなた）', avatar: 'var(--color-bp)' }),
  広告: () => ({ author: 'なんばステイホテル', avatar: '#B4541A' }),
}

const LIKES: Record<string, number> = { f1: 2140, f2: 864, f4: 12, f5: 1530, f7: 978, f8: 611, f9: 0 }

const fromFeed: Post[] = FEED.map((f) => ({
  ...f,
  ...AUTHOR[f.kind](f),
  likes: f.likes ?? LIKES[f.id] ?? 0,
  caption: f.title,
}))

const people: Post[] = [
  {
    id: 'p1',
    kind: 'みんなの記録',
    tags: ['グッズ', 'ハル'],
    author: 'りな',
    avatar: '#C2407A',
    title: 'ランダムアクスタ開封結果',
    caption: 'ランダムアクスタ10個開封！ハルが2個かぶったのでマイ交換に出しました。ミナト冬ver.を探しています',
    source: 'りな',
    time: '40分前',
    likes: 342,
    art: { kind: 'goods', color: '#C2407A', label: '開封結果 10個' },
    summary: ['ハル 3個、ミナト 2個、ソラ 3個、LUMINA 2個', 'かぶったグッズは交換マッチングに出品中'],
    to: { name: 'trade' },
  },
  {
    id: 'p2',
    kind: 'みんなの記録',
    tags: ['記録', 'ミナト', 'ライブ'],
    author: 'まい',
    avatar: '#2F74C0',
    title: '参戦コーデ ミナト色',
    caption: '横浜公演の参戦コーデ。ミナトの青に合わせてニットとリボンをそろえました',
    source: 'まい',
    time: '3時間前',
    likes: 517,
    art: { kind: 'outfit', color: '#2F74C0', label: 'OOTD BLUE' },
    summary: ['トップス：青のニット、小物：水色のリボン', 'うちわは「コーデ・うちわ」で作ったもの'],
    to: { name: 'coord' },
  },
  {
    id: 'p3',
    kind: 'みんなの記録',
    tags: ['ソラ', '記録'],
    author: 'ゆか',
    avatar: '#8F6400',
    title: 'ソラの誕生日カフェ',
    caption: 'ソラの誕生日カフェに行ってきました。黄色のラテがかわいい。コースターは全4種',
    source: 'ゆか',
    time: '1日前',
    likes: 403,
    art: { kind: 'cafe', color: '#8F6400', label: 'SORA BIRTHDAY CAFE' },
    summary: ['12/27まで、渋谷の推しカフェで開催（架空）', '注文1回につきコースター1枚（全4種ランダム）'],
    event: { date: '2026-12-27', title: 'ソラ 誕生日カフェ 最終日', place: '渋谷', time: '11:00〜20:00', type: 'イベント' },
  },
]

/** 新しい順に並べる。公式・AIまとめと、いろいろな人の投稿が交互に出る */
const ORDER = ['f1', 'p1', 'f2', 'p2', 'f5', 'f3', 'f4', 'p3', 'f7', 'f6', 'f8', 'f9']
const all = [...fromFeed, ...people]
export const POSTS: Post[] = ORDER.map((id) => all.find((p) => p.id === id)!)
