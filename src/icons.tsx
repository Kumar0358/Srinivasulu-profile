/* Drawn icon set — single stroke weight, 24px grid, currentColor.
   Replaces emoji so the page keeps one drawn voice across platforms. */

export type IconName =
  | 'user'
  | 'shield'
  | 'pin'
  | 'calendar'
  | 'cap'
  | 'building'
  | 'rupee'
  | 'speech'
  | 'home'
  | 'phone'
  | 'mail'
  | 'sun'
  | 'moon'
  | 'menu'
  | 'close'
  | 'arrow'
  | 'sprout'
  | 'eye'
  | 'scales'
  | 'hands'
  | 'book'
  | 'knot'
  | 'leaf'
  | 'target'

const paths: Record<IconName, JSX.Element> = {
  user: (
    <>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M5 20c.9-3.6 3.6-5.4 7-5.4s6.1 1.8 7 5.4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.2 19 6v5.6c0 4-2.8 7.5-7 9.2-4.2-1.7-7-5.2-7-9.2V6z" />
      <path d="m9.2 11.8 2 2 3.6-3.8" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21c4-4.4 6-7.6 6-10a6 6 0 1 0-12 0c0 2.4 2 5.6 6 10Z" />
      <circle cx="12" cy="11" r="2.3" />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="5.5" width="16" height="15" rx="2" />
      <path d="M4 10h16M9 3.5v4M15 3.5v4" />
    </>
  ),
  cap: (
    <>
      <path d="M2.5 9.5 12 5l9.5 4.5L12 14z" />
      <path d="M6.5 11.5v4.8c0 1.5 2.5 2.7 5.5 2.7s5.5-1.2 5.5-2.7v-4.8M21.5 9.5v5" />
    </>
  ),
  /* A columned hall — reads as an institution, not a second house. */
  building: (
    <>
      <path d="M2.8 9.2 12 4.2l9.2 5" />
      <path d="M4.5 9.2v10M8 9.2v10M12 9.2v10M16 9.2v10M19.5 9.2v10" />
      <path d="M2.5 19.2h19" />
    </>
  ),
  rupee: (
    <>
      <path d="M8 5h8M8 9.2h8M14.8 5c0 2.8-2 4.2-4.6 4.2H8l7 9.8" />
    </>
  ),
  speech: (
    <>
      <path d="M20 14.5a2.5 2.5 0 0 1-2.5 2.5H9l-4.5 3.5V6.5A2.5 2.5 0 0 1 7 4h10.5A2.5 2.5 0 0 1 20 6.5z" />
      <path d="M8.5 10.5h7" />
    </>
  ),
  home: (
    <>
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
      <path d="M9.5 21v-6h5v6" />
    </>
  ),
  phone: (
    <path d="M7.5 3.5h-2A2.5 2.5 0 0 0 3 6.2C3 13.9 10.1 21 17.8 21a2.5 2.5 0 0 0 2.7-2.5v-2l-4.2-1.8-2 2.4a15 15 0 0 1-5.4-5.4l2.4-2z" />
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="m3.8 6.8 8.2 6 8.2-6" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.8v2.4M12 18.8v2.4M4.5 4.5l1.7 1.7M17.8 17.8l1.7 1.7M2.8 12h2.4M18.8 12h2.4M4.5 19.5l1.7-1.7M17.8 6.2l1.7-1.7" />
    </>
  ),
  moon: <path d="M20 14.5A8.4 8.4 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  arrow: <path d="M4 12h15m-5.5-5.5L19.5 12l-6 5.5" />,
  sprout: (
    <>
      <path d="M12 21v-7.5" />
      <path d="M12 13.5C12 10 9.5 7.5 5.5 7.5c0 3.5 2.5 6 6.5 6Z" />
      <path d="M12 13.5c0-3.5 2.5-6 6.5-6 0 3.5-2.5 6-6.5 6Z" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  scales: (
    <>
      <path d="M12 5.4v14.6M7.6 20h8.8M4.6 8.4h14.8" />
      <path d="M4.6 8.4 2 13.9h5.2zM19.4 8.4l-2.6 5.5H22z" />
    </>
  ),
  hands: (
    <>
      <path d="M12 20.5s-7-4-7-9.2A3.8 3.8 0 0 1 12 8.8a3.8 3.8 0 0 1 7 2.5c0 5.2-7 9.2-7 9.2Z" />
    </>
  ),
  book: (
    <>
      <path d="M4 4.5h5.5A2.5 2.5 0 0 1 12 7v13a2 2 0 0 0-2-2H4z" />
      <path d="M20 4.5h-5.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h6z" />
    </>
  ),
  knot: (
    <>
      <circle cx="8.5" cy="12" r="4.5" />
      <circle cx="15.5" cy="12" r="4.5" />
    </>
  ),
  leaf: (
    <>
      <path d="M4.5 19.5C3 14 6.5 5.5 19.5 4.5c1 13-7.5 16.5-13 15Z" />
      <path d="M4.5 19.5 13 11" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3.5" />
    </>
  ),
}

export function Icon({
  name,
  size = 20,
  className,
}: {
  name: IconName
  size?: number
  className?: string
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  )
}

/* Block-print rule — the kalamkari border motif, redrawn as a repeating
   hairline with diamond nodes. Used to separate sections. */
export function BlockRule({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 240 8" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 4h240" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
      <g fill="currentColor">
        <path d="M116 1.2 118.8 4 116 6.8 113.2 4z" />
        <path d="M124 1.2 126.8 4 124 6.8 121.2 4z" opacity="0.45" />
        <path d="M108 1.2 110.8 4 108 6.8 105.2 4z" opacity="0.45" />
      </g>
    </svg>
  )
}
