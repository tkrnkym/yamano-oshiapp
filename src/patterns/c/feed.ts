import type { EventType } from '../b/data'
import type { ScreenName } from '../b/store'

// パターンCのタイムライン。公式情報はAIが集めた想定のダミー。団体・曲・番組・雑誌名は架空

export const TABS = [
  { id: 'すべて', color: 'var(--color-bp-strong)' },
  { id: 'ハル', color: '#C2407A' },
  { id: 'ミナト', color: '#2F74C0' },
  { id: 'ソラ', color: '#8F6400' },
  { id: 'ライブ', color: '#6B4FC8' },
  { id: 'グッズ', color: '#187A65' },
  { id: '記録', color: '#B4541A' },
] as const

export type TabId = (typeof TABS)[number]['id']

export type ArtKind = 'news' | 'stage' | 'goods' | 'hotel' | 'magazine' | 'radio' | 'memory' | 'outfit' | 'cafe'

export type FeedItem = {
  id: string
  kind: '公式' | 'AIまとめ' | 'みんなの記録' | 'あなたの記録' | '広告'
  tags: string[]
  title: string
  source: string
  time: string
  art: { kind: ArtKind; color: string; label: string }
  likes?: number
  summary?: string[]
  event?: { date: string; title: string; place: string; time: string; type: EventType }
  to?: { name: ScreenName; param?: string }
}

export const FEED: FeedItem[] = [
  {
    id: 'f1',
    kind: 'AIまとめ',
    tags: ['ハル', 'ミナト', 'ソラ', 'ライブ'],
    title: 'LUMINA 名古屋公演の追加が決定 2/14 バンテリンドーム ナゴヤ 一般発売は1/10から',
    source: 'Oshi AIまとめ ・ 公式サイトと公式X',
    time: '30分前',
    art: { kind: 'news', color: '#6B4FC8', label: 'TOUR 2027 追加公演' },
    summary: ['2/14（日）バンテリンドーム ナゴヤで追加公演', 'FC先行は12/20〜12/27、一般発売は1/10 10:00〜', '公式サイトと公式Xの2件の投稿をまとめました'],
    event: { date: '2027-02-14', title: 'LUMINA LIVE TOUR 2027 名古屋 追加公演', place: 'バンテリンドーム ナゴヤ', time: '開場 15:00 / 開演 17:00', type: 'ライブ' },
  },
  {
    id: 'f2',
    kind: '公式',
    tags: ['ハル'],
    title: 'ハル 1/5 ラジオ「LUMINA NIGHT」にゲスト出演 リクエスト受付中',
    source: 'LUMINA公式X',
    time: '2時間前',
    art: { kind: 'radio', color: '#C2407A', label: 'ON AIR 1/5' },
    summary: ['1/5（火）22:00〜 ラジオ「LUMINA NIGHT」', 'リクエストは番組サイトで1/3まで'],
    event: { date: '2027-01-05', title: 'ハル ラジオ「LUMINA NIGHT」出演', place: 'ラジオ', time: '22:00〜', type: 'イベント' },
  },
  {
    id: 'f3',
    kind: 'みんなの記録',
    tags: ['記録', 'ライブ'],
    title: '横浜公演 2階スタンドからの見え方 双眼鏡は8倍でちょうどいい',
    source: 'みゆ',
    time: '1日前',
    likes: 86,
    art: { kind: 'stage', color: '#2F74C0', label: 'YOKOHAMA' },
    to: { name: 'record', param: 'others' },
  },
  {
    id: 'f4',
    kind: '広告',
    tags: ['ライブ'],
    title: '大阪遠征の日程に合う宿 なんば駅から徒歩3分 推し活2泊プラン ¥15,600〜',
    source: '広告 ・ なんばステイホテル',
    time: '',
    art: { kind: 'hotel', color: '#B4541A', label: '1/23〜 2泊' },
    to: { name: 'venue', param: 'kyocera' },
  },
  {
    id: 'f5',
    kind: '公式',
    tags: ['グッズ', 'ハル', 'ミナト', 'ソラ'],
    title: 'TOUR 2027 グッズのラインナップ公開 ランダムアクスタは全6種',
    source: 'LUMINA公式サイト',
    time: '3時間前',
    art: { kind: 'goods', color: '#187A65', label: 'GOODS' },
    summary: ['ランダムアクスタ全6種、ペンライトは新デザイン', '会場販売は各公演の11:00から', 'ランダム商品は交換が増えそうです'],
    to: { name: 'goods' },
  },
  {
    id: 'f6',
    kind: 'みんなの記録',
    tags: ['記録'],
    title: '大阪遠征レポ 前乗りしてなんばで推しカフェ、終演後はホテルで開封会',
    source: 'あやか',
    time: '2日前',
    likes: 128,
    art: { kind: 'stage', color: '#C2407A', label: 'OSAKA' },
    to: { name: 'record', param: 'others' },
  },
  {
    id: 'f7',
    kind: 'AIまとめ',
    tags: ['ミナト'],
    title: 'ミナトが雑誌「STAR VOICE」2月号の表紙に 1/23発売 予約特典あり',
    source: 'Oshi AIまとめ ・ 出版社サイトと公式X',
    time: '5時間前',
    art: { kind: 'magazine', color: '#2F74C0', label: 'STAR VOICE' },
    summary: ['1/23（土）発売、表紙とインタビュー12ページ', '一部書店で予約特典のポストカード'],
    event: { date: '2027-01-23', title: 'ミナト 表紙号「STAR VOICE」発売', place: '書店・通販', time: '終日', type: 'イベント' },
  },
  {
    id: 'f8',
    kind: '公式',
    tags: ['ソラ', 'グッズ'],
    title: 'ソラ 誕生日記念グッズの受注は12/25まで 缶バッジとアクスタのセット',
    source: 'LUMINA公式ショップ',
    time: '6時間前',
    art: { kind: 'goods', color: '#8F6400', label: 'HAPPY BIRTHDAY' },
    summary: ['受注期間は12/25（金）23:59まで', '発送は2月下旬の予定'],
    event: { date: '2026-12-25', title: 'ソラ 誕生日グッズ 受注締切', place: '公式ショップ', time: '23:59 まで', type: 'イベント' },
  },
  {
    id: 'f9',
    kind: 'あなたの記録',
    tags: ['記録', 'ハル'],
    title: '1年前の今日、LUMINA LIVE 2025 WINTER に参戦していました',
    source: 'あなたの記録',
    time: '1年前',
    art: { kind: 'memory', color: '#C2407A', label: '2025.12.18' },
    to: { name: 'record' },
  },
]
