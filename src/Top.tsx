const patterns = [
  {
    id: 'a',
    name: 'A',
    label: '提案',
    color: '#000F41',
    points: ['「公演」と「グッズ」の2軸に整理', 'AIの取り込みで入力を減らす', '白と濃紺に推し色を差す'],
  },
  {
    id: 'b',
    name: 'B',
    label: '先方イメージ',
    color: '#D6336A',
    points: ['事業計画書 p.12〜13 の画面どおり', '6機能をタイルで並べる', 'ピンク基調のかわいい見た目'],
  },
  {
    id: 'c',
    name: 'C',
    label: 'Bをもとに着せ替え',
    color: '#6B4FC8',
    points: ['配色・背景の柄を自由に変えられる', 'ホームは色つきタブ＋ギャラリー＋タイムライン', 'AIが集めた公式情報をカレンダーへ'],
  },
  {
    id: 'd',
    name: 'D',
    label: 'Cをもとに画像フィード',
    color: '#187A65',
    points: ['Instagramのような画像が主役の1カラム', '画像をタップで関連情報が下から出る', 'いろいろな人の投稿にいいね'],
  },
]

/** 最初の画面。各パターンのカードだけを置く */
export function Top() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-[#F4F4F6] px-5 py-12 font-sans text-[#1F1F24]">
      <h1 className="text-[22px] font-extrabold">推し活アプリ モック</h1>
      <div className="mt-8 grid w-full max-w-[720px] gap-4 sm:grid-cols-2 lg:max-w-[1040px] lg:grid-cols-2 xl:max-w-[1360px] xl:grid-cols-4">
        {patterns.map((p) => (
          <a
            key={p.id}
            href={`#/${p.id}`}
            className="group flex flex-col rounded-[22px] bg-white p-6 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-2xl text-[24px] font-extrabold text-white" style={{ background: p.color }}>
                {p.name}
              </span>
              <span className="text-[17px] font-extrabold">{p.label}</span>
            </div>
            <ul className="mt-5 flex-1 space-y-2 text-[15px]">
              {p.points.map((t) => (
                <li key={t} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full" style={{ background: p.color }} />
                  {t}
                </li>
              ))}
            </ul>
            <span className="mt-6 text-[14px] font-bold" style={{ color: p.color }}>
              開く <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </span>
          </a>
        ))}
      </div>
    </main>
  )
}
