interface SegmentOption<T extends string> {
  value: T
  label: string
}

interface SegmentedControlProps<T extends string> {
  options: SegmentOption<T>[]
  value: T
  onChange: (value: T) => void
  size?: 'sm' | 'md'
  className?: string
}

/**
 * Authentic iOS-style Segmented Control with a GPU-accelerated sliding thumb.
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  size = 'sm',
  className = '',
}: SegmentedControlProps<T>) {
  const activeIndex = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  )
  const count = options.length

  return (
    <div
      role="tablist"
      className={`relative inline-grid items-center rounded-full bg-black/28 p-1 ring-1 ring-white/14 select-none ${className}`}
      style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
    >
      {/* Smooth sliding glass thumb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1 left-1 top-1 rounded-full bg-white/22 shadow-[inset_0_0.5px_0_rgba(255,255,255,0.45),0_2px_8px_rgba(0,0,0,0.25)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          width: `calc((100% - 8px) / ${count})`,
          transform: `translate3d(${activeIndex * 100}%, 0, 0)`,
          willChange: 'transform',
        }}
      />

      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={`relative z-10 whitespace-nowrap rounded-full text-center font-medium transition-colors duration-200 ${
              size === 'sm' ? 'px-3 py-1 text-[11px]' : 'px-3.5 py-1.5 text-xs'
            } ${active ? 'text-white' : 'text-white/60 hover:text-white/85'}`}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
