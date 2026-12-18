// パターンBのダミーデータ。件数は事業計画書 p.13 の画面イメージに合わせている

export const TODAY = new Date(2026, 11, 18)

export const GROUP = 'LUMINA'
export const MY_OSHI = 'ハル'

export const MEMBERS = [
  { name: 'ハル', color: '#F48FB1' },
  { name: 'ミナト', color: '#7FB8F0' },
  { name: 'ソラ', color: '#F2C14E' },
  { name: GROUP, color: '#A99BEA' },
]

export function memberColor(name: string) {
  return MEMBERS.find((m) => m.name === name)?.color ?? '#F48FB1'
}

export type Kind = 'アクスタ' | 'ぬいぐるみ' | 'トレカ' | 'うちわ' | 'ペンライト' | '缶バッジ'

/** 並びと単位は資料のグッズ管理画面に合わせる */
export const KINDS: { kind: Kind; label: string; unit: string }[] = [
  { kind: 'アクスタ', label: 'アクリルスタンド', unit: '個' },
  { kind: 'ぬいぐるみ', label: 'ぬいぐるみ', unit: '個' },
  { kind: 'トレカ', label: 'トレカ', unit: '枚' },
  { kind: 'うちわ', label: 'うちわ', unit: '個' },
  { kind: 'ペンライト', label: 'ペンライト', unit: '個' },
  { kind: '缶バッジ', label: '缶バッジ', unit: '個' },
]

export type Item = { kind: Kind; oshi: string; name: string }

export type GoodsStatus = 'own' | 'listed' | 'trading'
export type Goods = Item & { id: string; series: string; count: number; status: GoodsStatus }

export type Method = '会場手渡し' | '郵送'

export type Listing = {
  id: string
  user: string
  ago: number // 分
  rating: number
  deals: number
  verified: boolean
  give: Item
  want: Item
  method: Method
  boost?: boolean // 激求PR
  mine?: boolean
  goodsId?: string
  matched?: boolean
}

export const TRADE_STEPS = ['マッチ', '日時確定', '受け渡し', '評価']

export type Trade = {
  id: string
  partner: string
  give: Item // 自分が出すもの
  want: Item // 受け取るもの
  method: Method
  when: string
  where: string
  step: number // 完了したステップ数
  goodsId?: string
}

export type EventType = 'ライブ' | 'イベント' | '遠征'
export type OshiEvent = {
  id: string
  date: string // YYYY-MM-DD
  title: string
  place: string
  time: string
  type: EventType
  venueId?: string
  plan?: { move: string; stay: string; memo: string }
  shared?: string[]
}

export type ExpenseCat = 'チケット' | 'グッズ' | '遠征' | '飲食' | 'その他'
export const EXPENSE_CATS: ExpenseCat[] = ['チケット', 'グッズ', '遠征', '飲食', 'その他']
export type Expense = { id: string; date: string; cat: ExpenseCat; title: string; amount: number; oshi: string }

export type Scope = '自分のみ' | 'フォロワー' | '全体'
export type Report = {
  id: string
  author: string
  mine: boolean
  date: string
  title: string
  venue: string
  setlist: string[]
  text: string
  scope: Scope
  likes: number
  coordId?: string
}

export type Coord = {
  id: string
  date: string
  title: string
  items: { part: '服' | 'ヘア' | 'ネイル'; text: string; colors: string[] }[]
}

export type Venue = {
  id: string
  name: string
  area: string
  capacity: string
  access: { line: string; walk: string }[]
  nearby: { kind: string; name: string; note: string; pr?: boolean }[]
}

export const VENUES: Venue[] = [
  {
    id: 'tokyo-dome',
    name: '東京ドーム',
    area: '東京都文京区',
    capacity: '約55,000人',
    access: [
      { line: '水道橋駅（JR）', walk: '徒歩 約5分' },
      { line: '後楽園駅（東京メトロ）', walk: '徒歩 約3分' },
      { line: '春日駅（都営地下鉄）', walk: '徒歩 約3分' },
    ],
    nearby: [
      { kind: 'ロッカー', name: '駅周辺のコインロッカー', note: '公演日は昼過ぎに埋まりやすい' },
      { kind: 'カフェ', name: 'パンケーキカフェ ミモザ', note: '会場から徒歩4分 ・ 推し活プランあり', pr: true },
      { kind: 'コンビニ', name: '会場周辺のコンビニ', note: '徒歩2分圏内に3店舗' },
      { kind: '宿', name: 'ホテル スターライト水道橋', note: '公演日の推し活プラン ¥9,800〜', pr: true },
    ],
  },
  {
    id: 'kyocera',
    name: '京セラドーム大阪',
    area: '大阪府大阪市',
    capacity: '約50,000人',
    access: [
      { line: 'ドーム前千代崎駅（大阪メトロ）', walk: '徒歩 約1分' },
      { line: '大阪ドーム前駅（阪神）', walk: '徒歩 約3分' },
    ],
    nearby: [
      { kind: 'ロッカー', name: '駅構内のコインロッカー', note: 'なんば駅で預けるのも手' },
      { kind: 'カフェ', name: '喫茶 ルミエール', note: '会場から徒歩6分 ・ コラボメニューあり', pr: true },
      { kind: '宿', name: 'なんばステイホテル', note: '遠征2泊プラン ¥15,600〜', pr: true },
    ],
  },
]

export type Data = {
  goods: Goods[]
  wants: Item[]
  listings: Listing[]
  trades: Trade[]
  events: OshiEvent[]
  expenses: Expense[]
  reports: Report[]
  coords: Coord[]
  likes: string[]
}

const goods: Goods[] = [
  { id: 'g1', kind: 'アクスタ', oshi: 'ハル', name: 'アクスタ TOUR 2027', series: 'TOUR 2027', count: 2, status: 'own' },
  { id: 'g2', kind: 'アクスタ', oshi: 'ミナト', name: 'アクスタ TOUR 2027', series: 'TOUR 2027', count: 1, status: 'own' },
  { id: 'g3', kind: 'アクスタ', oshi: 'ハル', name: 'アクスタ 春ver.', series: '2026 SPRING', count: 1, status: 'own' },
  { id: 'g4', kind: 'アクスタ', oshi: 'ソラ', name: 'アクスタ TOUR 2027', series: 'TOUR 2027', count: 1, status: 'own' },
  { id: 'g5', kind: 'ぬいぐるみ', oshi: 'ハル', name: 'ぬいぐるみ', series: 'LUMINA FRIENDS', count: 1, status: 'own' },
  { id: 'g6', kind: 'トレカ', oshi: 'ハル', name: 'トレカ A', series: 'TOUR 2027', count: 3, status: 'own' },
  { id: 'g7', kind: 'トレカ', oshi: 'ハル', name: 'トレカ B', series: 'TOUR 2027', count: 2, status: 'own' },
  { id: 'g8', kind: 'トレカ', oshi: 'ミナト', name: 'トレカ A', series: 'TOUR 2027', count: 2, status: 'own' },
  { id: 'g9', kind: 'トレカ', oshi: 'ミナト', name: 'トレカ B', series: 'TOUR 2027', count: 1, status: 'own' },
  { id: 'g10', kind: 'トレカ', oshi: 'ソラ', name: 'トレカ A', series: 'TOUR 2027', count: 2, status: 'own' },
  { id: 'g11', kind: 'トレカ', oshi: 'ソラ', name: 'トレカ B', series: 'TOUR 2027', count: 2, status: 'own' },
  { id: 'g12', kind: 'うちわ', oshi: 'ハル', name: 'うちわ 2027', series: 'TOUR 2027', count: 2, status: 'own' },
  { id: 'g13', kind: 'うちわ', oshi: 'ミナト', name: 'うちわ 2027', series: 'TOUR 2027', count: 1, status: 'own' },
  { id: 'g14', kind: 'ペンライト', oshi: GROUP, name: '公式ペンライト', series: 'OFFICIAL', count: 2, status: 'own' },
  { id: 'g15', kind: '缶バッジ', oshi: 'ハル', name: '缶バッジ 秋ver.', series: '2026 AUTUMN', count: 3, status: 'own' },
  { id: 'g16', kind: '缶バッジ', oshi: 'ミナト', name: '缶バッジ 秋ver.', series: '2026 AUTUMN', count: 2, status: 'own' },
  { id: 'g17', kind: '缶バッジ', oshi: 'ソラ', name: '缶バッジ 秋ver.', series: '2026 AUTUMN', count: 3, status: 'trading' },
]

const wants: Item[] = [
  { kind: 'トレカ', oshi: 'ハル', name: 'トレカ C' },
  { kind: '缶バッジ', oshi: 'ハル', name: '缶バッジ 冬ver.' },
  { kind: 'アクスタ', oshi: 'ハル', name: 'アクスタ 冬ver.' },
]

const listings: Listing[] = [
  { id: 'l1', user: 'Aさん', ago: 2, rating: 4.9, deals: 23, verified: true, method: '会場手渡し',
    give: { kind: 'トレカ', oshi: 'ハル', name: 'トレカ C' }, want: { kind: 'トレカ', oshi: 'ソラ', name: 'トレカ A' } },
  { id: 'l2', user: 'Bさん', ago: 5, rating: 4.8, deals: 9, verified: true, method: '会場手渡し',
    give: { kind: '缶バッジ', oshi: 'ハル', name: '缶バッジ 冬ver.' }, want: { kind: '缶バッジ', oshi: 'ミナト', name: '缶バッジ 秋ver.' } },
  { id: 'l3', user: 'Cさん', ago: 10, rating: 4.7, deals: 15, verified: false, method: '郵送',
    give: { kind: 'トレカ', oshi: 'ハル', name: 'トレカ C' }, want: { kind: 'トレカ', oshi: 'ミナト', name: 'トレカ A' } },
  { id: 'l4', user: 'Dさん', ago: 12, rating: 5.0, deals: 4, verified: true, method: '会場手渡し',
    give: { kind: 'アクスタ', oshi: 'ハル', name: 'アクスタ 冬ver.' }, want: { kind: 'アクスタ', oshi: 'ソラ', name: 'アクスタ TOUR 2027' } },
  { id: 'l5', user: 'Eさん', ago: 18, rating: 4.6, deals: 31, verified: true, method: '郵送', boost: true,
    give: { kind: 'ぬいぐるみ', oshi: 'ミナト', name: 'ぬいぐるみ' }, want: { kind: 'ぬいぐるみ', oshi: 'ソラ', name: 'ぬいぐるみ' } },
  { id: 'l6', user: 'Fさん', ago: 25, rating: 4.9, deals: 12, verified: true, method: '会場手渡し',
    give: { kind: 'うちわ', oshi: 'ソラ', name: 'うちわ 2027' }, want: { kind: 'うちわ', oshi: 'ミナト', name: 'うちわ 2027' } },
  { id: 'l7', user: 'Gさん', ago: 40, rating: 4.5, deals: 6, verified: false, method: '会場手渡し',
    give: { kind: 'トレカ', oshi: 'ミナト', name: 'トレカ B' }, want: { kind: 'トレカ', oshi: 'ハル', name: 'トレカ A' } },
  { id: 'l8', user: 'Hさん', ago: 65, rating: 4.8, deals: 18, verified: true, method: '郵送',
    give: { kind: 'うちわ', oshi: 'ハル', name: 'うちわ 2026' }, want: { kind: '缶バッジ', oshi: 'ソラ', name: '缶バッジ 秋ver.' } },
]

const trades: Trade[] = [
  { id: 't1', partner: 'Kさん', method: '会場手渡し', step: 2, goodsId: 'g17',
    give: { kind: '缶バッジ', oshi: 'ソラ', name: '缶バッジ 秋ver.' },
    want: { kind: '缶バッジ', oshi: 'ハル', name: '缶バッジ 夏ver.' },
    when: '1/11（月・祝）開場前 15:00', where: '東京ドーム 22ゲート付近' },
]

const osakaPlan = {
  move: '東海道新幹線 のぞみ 東京 9:00 → 新大阪 11:27',
  stay: 'なんば駅周辺 2泊（1/23〜1/25）',
  memo: '1/24 の物販は朝9時から並ぶ。ペンライトの電池を忘れない',
}

const events: OshiEvent[] = [
  { id: 'ev1', date: '2026-12-26', title: 'LUMINA POP UP STORE', place: '渋谷エリア', time: '11:00〜20:00', type: 'イベント' },
  { id: 'ev2', date: '2027-01-11', title: 'LUMINA LIVE TOUR 2027 東京公演', place: '東京ドーム', time: '開場 16:00 / 開演 18:00', type: 'ライブ', venueId: 'tokyo-dome' },
  { id: 'ev3', date: '2027-01-17', title: '推しカフェ巡り', place: '表参道エリア', time: '13:00〜', type: '遠征' },
  { id: 'ev4', date: '2027-01-23', title: '大阪遠征（前乗り）', place: '新大阪', time: '東京 9:00 発', type: '遠征', plan: osakaPlan, shared: ['あやか', 'みゆ'] },
  { id: 'ev5', date: '2027-01-24', title: 'LUMINA LIVE TOUR 2027 大阪公演', place: '京セラドーム大阪', time: '開場 15:00 / 開演 17:00', type: 'ライブ', venueId: 'kyocera', plan: osakaPlan, shared: ['あやか', 'みゆ'] },
]

const expenses: Expense[] = [
  { id: 'x1', date: '12/02', cat: 'チケット', title: 'LIVE TOUR 2027 東京公演', amount: 12800, oshi: 'ハル' },
  { id: 'x2', date: '12/05', cat: 'グッズ', title: 'ランダム缶バッジ ×5', amount: 3000, oshi: 'ハル' },
  { id: 'x3', date: '12/10', cat: 'グッズ', title: 'アクリルスタンド', amount: 1800, oshi: 'ハル' },
  { id: 'x4', date: '12/12', cat: '遠征', title: '大阪公演 ホテル予約', amount: 9800, oshi: 'ハル' },
  { id: 'x5', date: '12/14', cat: '飲食', title: '推しカフェ', amount: 2400, oshi: 'ハル' },
  { id: 'x6', date: '12/15', cat: 'その他', title: 'うちわの材料', amount: 1200, oshi: 'ハル' },
  { id: 'x7', date: '12/16', cat: 'チケット', title: 'LIVE TOUR 2027 大阪公演', amount: 12800, oshi: 'ハル' },
  { id: 'x8', date: '12/17', cat: 'グッズ', title: 'ランダムトレカ ×10', amount: 3000, oshi: 'ミナト' },
]

const reports: Report[] = [
  { id: 'r1', author: 'あなた', mine: true, date: '2026-11-15', title: 'LUMINA LIVE 2026 AUTUMN 横浜公演', venue: '横浜○○アリーナ',
    setlist: ['Starlight Parade', 'ひかりの約束', 'Blue Moment', '春風メロディ', 'Dear My Light', 'Sunrise Road', 'Ever After', 'Twinkle Days（アンコール）'],
    text: 'ハルのソロパートで泣いた。アンコールのTwinkle Daysで客席を一周してくれて、ペンライトの海がきれいだった。', scope: 'フォロワー', likes: 12, coordId: 'c2' },
  { id: 'r2', author: 'あなた', mine: true, date: '2026-10-04', title: 'LUMINA FAN MEETING 2026', venue: '千葉○○ホール',
    setlist: ['ひかりの約束', 'Blue Moment', 'Sunrise Road'],
    text: 'トークコーナーでハルがうちわを読んでくれた。次は「指さして」で作る。', scope: '自分のみ', likes: 0 },
  { id: 'o1', author: 'あやか', mine: false, date: '2026-11-22', title: '大阪遠征レポ（AUTUMN 大阪公演）', venue: '大阪○○ホール',
    setlist: ['Starlight Parade', 'Blue Moment', 'Ever After'],
    text: '前乗りしてなんばで推しカフェ。終演後はホテルでグッズ開封会。新幹線は早めの予約が正解でした。', scope: '全体', likes: 128 },
  { id: 'o2', author: 'みゆ', mine: false, date: '2026-11-15', title: '横浜公演 2階スタンドからの見え方', venue: '横浜○○アリーナ',
    setlist: ['Starlight Parade', 'ひかりの約束'],
    text: '2階でもモニターがよく見えた。双眼鏡は8倍でちょうどいい。', scope: '全体', likes: 86 },
  { id: 'o3', author: 'りな', mine: false, date: '2026-10-04', title: 'ファンミ参戦コーデまとめ', venue: '千葉○○ホール',
    setlist: [], text: 'みんなの推し色コーデがかわいかったので写真つきでまとめました。', scope: '全体', likes: 54 },
]

const coords: Coord[] = [
  { id: 'c1', date: '2027-01-11', title: 'LIVE TOUR 2027 東京公演',
    items: [
      { part: '服', text: 'ピンクのフリルブラウス＋白のプリーツスカート', colors: ['#F48FB1', '#FFFFFF'] },
      { part: 'ヘア', text: 'ハーフツイン＋推し色のリボン', colors: ['#F48FB1'] },
      { part: 'ネイル', text: 'ピンク×シルバーのラメ、薬指にH', colors: ['#F48FB1', '#C9CDD6'] },
    ] },
  { id: 'c2', date: '2026-11-15', title: 'LUMINA LIVE 2026 AUTUMN 横浜公演',
    items: [
      { part: '服', text: '白ニット＋ピンクのカーディガン', colors: ['#FFFFFF', '#F7B6CC'] },
      { part: 'ヘア', text: 'ゆるめのポニーテール', colors: ['#8B6A55'] },
      { part: 'ネイル', text: 'ミルキーピンクのワンカラー', colors: ['#F9C9D8'] },
    ] },
]

export const INITIAL: Data = { goods, wants, listings, trades, events, expenses, reports, coords, likes: ['g6', 'l1'] }

// ---- 日付と表示の補助 ----

const WEEK = ['日', '月', '火', '水', '木', '金', '土']

export function parseDate(s: string) {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function md(s: string) {
  const d = parseDate(s)
  return `${d.getMonth() + 1}/${d.getDate()}`
}

export function mdw(s: string) {
  const d = parseDate(s)
  return `${d.getMonth() + 1}/${d.getDate()} (${WEEK[d.getDay()]})`
}

export function daysUntil(s: string) {
  return Math.round((parseDate(s).getTime() - TODAY.getTime()) / 86400000)
}

export function yen(n: number) {
  return `¥${n.toLocaleString('ja-JP')}`
}

export function itemLabel(i: Item) {
  return i.oshi === GROUP ? i.name : `${i.oshi} ${i.name}`
}

export function sameKind(a: Item, b: Item) {
  return a.kind === b.kind && a.oshi === b.oshi
}

export function ago(min: number) {
  if (min < 1) return 'たった今'
  if (min < 60) return `${min}分前`
  return `${Math.floor(min / 60)}時間前`
}
