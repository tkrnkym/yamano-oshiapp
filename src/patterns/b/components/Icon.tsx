// 線のアイコン。資料の丸みのある線画に合わせて round で描く
const PATHS = {
  home: 'M4 11.5 12 5l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5H15v-5h-6v5H5.5A1.5 1.5 0 0 1 4 19z',
  calendar: 'M5 6.5h14a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7.5a1 1 0 0 1 1-1zM4 10.5h16M8.5 4v4M15.5 4v4',
  plus: 'M12 5v14M5 12h14',
  bell: 'M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 2h-14zM10 20.5a2 2 0 0 0 4 0',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5',
  bag: 'M5.5 8h13l-1 12h-11zM9 8V6.5a3 3 0 0 1 6 0V8',
  venue: 'M3.5 19.5h17M5 19.5v-8l7-5 7 5v8M9.5 19.5v-4.5h5v4.5',
  wallet: 'M4.5 7.5h14a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18V6a1.5 1.5 0 0 1 1.5-1.5H16M16 13.5h.01',
  note: 'M7 4.5h10a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1zM9 9h6M9 12.5h6M9 16h3.5',
  shirt: 'M9 4.5 5 6.5l-2 4 3 1.5v8h12v-8l3-1.5-2-4-4-2a3 3 0 0 1-6 0z',
  back: 'M14.5 6 8.5 12l6 6',
  next: 'M9.5 6l6 6-6 6',
  heart: 'M12 19.5s-7-4.3-7-9.4A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.1c0 5.1-7 9.4-7 9.4z',
  check: 'M5.5 12.5 10 17l8.5-9',
  swap: 'M7 8h12l-3.5-3.5M17 16H5l3.5 3.5',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
  share: 'M12 15V4.5M8 8l4-4 4 4M6 12.5V19a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-6.5',
  pin: 'M12 21s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0c0 5 6.5 11 6.5 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  train: 'M7.5 4h9A2.5 2.5 0 0 1 19 6.5V15a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 15V6.5A2.5 2.5 0 0 1 7.5 4zM5 11h14M8.5 14.5h.01M15.5 14.5h.01M8 17.5 6 20.5M16 17.5l2 3',
  bed: 'M3.5 18.5v-11M3.5 14.5h17v4M20.5 14.5V12a2.5 2.5 0 0 0-2.5-2.5h-7v5M7 12.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
  clock: 'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM12 7.5V12l3 2',
  star: 'm12 4.5 2.3 4.7 5.2.8-3.8 3.6.9 5.1-4.6-2.4-4.6 2.4.9-5.1L4.5 10l5.2-.8z',
  close: 'M6.5 6.5l11 11M17.5 6.5l-11 11',
  shield: 'M12 3.5 19 6v5.5c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6zM9 12l2 2 4-4',
  ticket: 'M4 8V6.5h16V8a2.5 2.5 0 0 0 0 5v4.5H4V13a2.5 2.5 0 0 0 0-5zM14 6.5v11',
  sparkle: 'M12 4v4M12 16v4M4 12h4M16 12h4M7 7l2 2M15 15l2 2M17 7l-2 2M9 15l-2 2',
  memo: 'M14.5 5.5l4 4L9 19H5v-4zM12.5 7.5l4 4',
  photo: 'M4.5 6.5h15a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1zM3.5 16l5-4.5 4 3.5 3-2.5 5 4M15.5 10.5h.01',
  palette: 'M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.8 1.8-1.7 0-1.3-1.1-1.6-1.1-2.6 0-.9.7-1.5 1.7-1.5h2.1a4 4 0 0 0 4-4c0-4-3.8-7.2-8.5-7.2zM7.8 11.5h.01M10 7.8h.01M14.5 7.8h.01',
  list: 'M8.5 6.5h11M8.5 12h11M8.5 17.5h11M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01',
  grid: 'M4.5 4.5h6v6h-6zM13.5 4.5h6v6h-6zM4.5 13.5h6v6h-6zM13.5 13.5h6v6h-6z',
  more: 'M6 12h.01M12 12h.01M18 12h.01',
  bookmark: 'M7 4.5h10v15l-5-3.6-5 3.6z',
} as const

export type IconName = keyof typeof PATHS

export function Icon({ name, size = 22, className = '', stroke = 1.9 }: { name: IconName; size?: number; className?: string; stroke?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
