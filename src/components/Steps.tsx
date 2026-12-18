export function Steps({ labels, done }: { labels: string[]; done: number }) {
  return (
    <ol className="mt-2.5 flex gap-1.5">
      {labels.map((l, i) => (
        <li
          key={l}
          className={`flex-1 rounded-full py-2 text-center text-xs font-bold ${
            i < done ? 'bg-navy text-white' : 'bg-white text-muted'
          }`}
        >
          {l}
        </li>
      ))}
    </ol>
  )
}
