export function PaperTexture() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 paper-grain opacity-75 mix-blend-multiply"
    />
  )
}

export function ScreentoneOverlay({
  className = '',
  light = false,
}: {
  className?: string
  light?: boolean
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none ${light ? 'halftone-dots-light' : 'halftone-dots'} ${className}`}
    />
  )
}

export function GraphicRegistrationMark({
  className = '',
  light = false,
}: {
  className?: string
  light?: boolean
}) {
  const stroke = light ? '#F2EFE6' : '#101010'
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="10" cy="10" r="5.5" stroke={stroke} strokeOpacity="0.45" strokeWidth="1" />
      <line x1="10" y1="0" x2="10" y2="20" stroke={stroke} strokeOpacity="0.45" strokeWidth="1" />
      <line x1="0" y1="10" x2="20" y2="10" stroke={stroke} strokeOpacity="0.45" strokeWidth="1" />
    </svg>
  )
}

export function ChapterLabel({
  index,
  label,
  jp,
  dark = false,
}: {
  index: string
  label: string
  jp?: string
  dark?: boolean
}) {
  return (
    <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase">
      <span className="inline-block h-[7px] w-[7px] bg-crimson" aria-hidden="true" />
      <span className={dark ? 'text-paper' : 'text-ink'}>
        {index} // {label}
      </span>
      {jp && (
        <>
          <span className={dark ? 'text-paper/30' : 'text-ink/25'} aria-hidden="true">
            /
          </span>
          <span className={dark ? 'text-paper/60' : 'text-muted'}>{jp}</span>
        </>
      )}
    </div>
  )
}

export function EditorialDivider({ dark = false }: { dark?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`w-full border-t ${dark ? 'border-paper/15' : 'border-ink/15'}`}
    />
  )
}
