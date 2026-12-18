import type { ReactNode } from 'react'

const REPO = 'https://github.com/tkrnkym/yamano-oshiapp/blob/main'

type Pattern = {
  id: string
  name: string
  basis: string
  concept: string
  design: { swatches: string[]; font: string; note: string }
  home: string
  features: string
  input: string
  trade: string
  doc?: { label: string; href: string }
}

const patterns: Pattern[] = [
  {
    id: 'a',
    name: 'A',
    basis: '提案（企画・仕様方針書）',
    concept: '撮る・貼るだけで推し活が整理され、手持ちのグッズからそのまま交換に出せる',
    design: {
      swatches: ['#000F41', '#F2FF82', '#204CE5', '#F4F4F4'],
      font: 'DM Sans',
      note: '白と濃紺の中立な器。アクセントは推し色に切り替わる',
    },
    home: '次の公演までの日数、やること（締切）、グッズ数・コンプ率・交換中',
    features: '「公演」と「グッズ」の2軸。収支・遠征・会場は公演ページの中',
    input: 'AIの取り込み（スクリーンショット・写真から予定・締切・グッズを作成）',
    trade: '同じ公演の相手を提示し、会場手渡しを中心にする',
  },
  {
    id: 'b',
    name: 'B',
    basis: '先方イメージ（事業計画書 p.12〜13）',
    concept: '推し活に必要なこと、まるっと管理！ 6機能を1つのアプリに',
    design: {
      swatches: ['#F26A92', '#FDF6F8', '#7B7FE0', '#3A2E3F'],
      font: 'M PLUS Rounded 1c',
      note: 'ピンク基調。資料の画面イメージの配色とタイルを再現',
    },
    home: 'カウントダウンのバナー、6機能のタイル、直近の予定',
    features: 'カレンダー、グッズ管理、キャパ情報、収支管理、セトリ・記録、コーデ管理を並列に配置',
    input: '手入力のフォーム。交換の投稿ではタグを自動付与',
    trade: 'おすすめ・新着・条件検索・マイ交換の4タブ。チェックして投稿、マッチで自動的に取引中',
    doc: { label: '仕様書', href: `${REPO}/docs/pattern-b-spec.md` },
  },
]

const rows: { label: string; render: (p: Pattern) => ReactNode }[] = [
  { label: '前提', render: (p) => p.basis },
  { label: 'コンセプト', render: (p) => p.concept },
  {
    label: 'デザイン',
    render: (p) => (
      <div className="flex flex-col gap-2">
        <div className="flex gap-1.5">
          {p.design.swatches.map((c) => (
            <span
              key={c}
              title={c}
              className="size-6 rounded-full ring-1 ring-black/10"
              style={{ background: c }}
            />
          ))}
        </div>
        <span className="text-xs text-[#55555E]">書体：{p.design.font}</span>
        <span>{p.design.note}</span>
      </div>
    ),
  },
  { label: 'ホーム', render: (p) => p.home },
  { label: '機能の並べ方', render: (p) => p.features },
  { label: '入力', render: (p) => p.input },
  { label: '交換', render: (p) => p.trade },
]

export function Top() {
  return (
    <div className="min-h-dvh bg-[#F6F6F8] px-5 py-10 text-[#1F1F24] sm:px-10">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-bold tracking-[0.08em] text-[#55555E] uppercase">
          Oshikatsu app ・ Mock
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.01em]">推し活アプリ モック パターン一覧</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#55555E]">
          同じ事業計画をもとにした2つの方向性です。各パターンはスマホ画面のモックとして操作できます。データはすべてダミーで、保存や通信は行いません。
        </p>

        <div className="mt-8 overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-black/10">
                <th scope="col" className="w-36 p-4 text-xs font-bold text-[#55555E]">
                  パターン
                </th>
                {patterns.map((p) => (
                  <th key={p.id} scope="col" className="p-4 align-top">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-2xl font-extrabold">パターン{p.name}</span>
                      <a
                        href={`#/${p.id}`}
                        className="rounded-full bg-[#1F1F24] px-4 py-2 text-sm font-bold text-white hover:bg-black"
                      >
                        開く →
                      </a>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="border-b border-black/5 last:border-0">
                  <th scope="row" className="p-4 align-top text-xs font-bold text-[#55555E]">
                    {r.label}
                  </th>
                  {patterns.map((p) => (
                    <td key={p.id} className="p-4 align-top leading-relaxed">
                      {r.render(p)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <th scope="row" className="p-4 align-top text-xs font-bold text-[#55555E]">
                  資料
                </th>
                {patterns.map((p) => (
                  <td key={p.id} className="p-4 align-top">
                    {p.doc ? (
                      <a href={p.doc.href} target="_blank" rel="noreferrer" className="font-bold text-[#204CE5] underline underline-offset-4">
                        {p.doc.label}
                      </a>
                    ) : (
                      <span className="text-[#55555E]">企画・仕様方針書（別資料）</span>
                    )}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
