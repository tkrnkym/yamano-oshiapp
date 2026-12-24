const patterns = [
  {
    id: 'a',
    color: '#000F41',
    tint: '#E6EBFF',
    points: ['「公演」と「グッズ」の2軸に整理', 'AIの取り込みで入力を減らす', '白と濃紺に推し色を差す'],
  },
  {
    id: 'b',
    color: '#D6336A',
    tint: '#FCE3EA',
    points: ['事業計画書 p.12〜13 の画面どおり', '6機能をタイルで並べる', 'ピンク基調のかわいい見た目'],
  },
  {
    id: 'c',
    color: '#6B4FC8',
    tint: '#ECE6FB',
    points: ['B案に着せ替えを追加', 'ホームは色つきタブ＋タイムライン', 'AIが集めた公式情報をカレンダーへ'],
  },
  {
    id: 'd',
    color: '#187A65',
    tint: '#DDF2EB',
    points: ['C案のホームを画像フィードに', '画像をタップで関連情報', 'いろいろな人の投稿にいいね'],
  },
]

/** 最初の画面。各案のサムネイルつきカードを並べる */
export function Top() {
  return (
    <main className="min-h-dvh bg-[#F4F4F6] px-5 py-12 font-sans text-[#1F1F24] sm:py-16">
      <div className="mx-auto w-full max-w-[1280px]">
        <header className="text-center">
          <h1 className="text-[26px] font-extrabold sm:text-[32px]">推し活アプリ モック</h1>
          <p className="mt-2 text-[15px] text-[#5B5B66]">カードを押すと、実際に操作できるモックが開きます</p>
        </header>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {patterns.map((p) => {
            const name = `${p.id.toUpperCase()}案`
            return (
              <li key={p.id}>
                <a
                  href={`#/${p.id}`}
                  aria-label={`${name}を開く`}
                  className="group flex h-full flex-col overflow-hidden rounded-[26px] bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline-3 focus-visible:outline-offset-2"
                  style={{ outlineColor: p.color }}
                >
                  {/* サムネイル：スマホの上半分を見せる */}
                  <div className="relative h-[300px] overflow-hidden px-10 pt-8" style={{ background: p.tint }}>
                    <div className="relative mx-auto w-full max-w-[220px] rounded-t-[30px] bg-[#1F1F24] p-[7px] pb-0 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:-translate-y-2">
                      <img
                        src={`thumbs/${p.id}.webp`}
                        alt=""
                        width={520}
                        height={1125}
                        loading="lazy"
                        className="block w-full rounded-t-[24px]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[24px] font-extrabold" style={{ color: p.color }}>
                      {name}
                    </p>
                    <ul className="mt-3 flex-1 space-y-1.5 text-[14px] leading-relaxed">
                      {p.points.map((t) => (
                        <li key={t} className="flex gap-2">
                          <span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 rounded-full" style={{ background: p.color }} />
                          {t}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-5 flex items-center justify-between rounded-full px-5 py-3 text-[14px] font-bold text-white" style={{ background: p.color }}>
                      モックを開く
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </div>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </main>
  )
}
