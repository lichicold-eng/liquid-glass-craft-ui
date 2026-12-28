import { useRef, useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import { LiquidGlass } from './LiquidGlass'
import { AppleAppIcon } from './AppleAppIcons'

export interface DockItem {
  id: string
  index: string
  name: string
  label: string
  icon: LucideIcon
  dockColor: string
}

interface MacosDockProps {
  items: DockItem[]
  activeId: string
  onSelect: (id: string) => void
}

export function MacosDock({ items, activeId, onSelect }: MacosDockProps) {
  const [mouseX, setMouseX] = useState<number | null>(null)
  const [bouncingId, setBouncingId] = useState<string | null>(null)
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([])

  const handleClick = (id: string) => {
    setBouncingId(id)
    onSelect(id)
    setTimeout(() => {
      setBouncingId((prev) => (prev === id ? null : prev))
    }, 480)
  }

  const getFactor = (idx: number) => {
    if (mouseX === null) return 0
    const el = itemRefs.current[idx]
    if (!el) return 0
    const rect = el.getBoundingClientRect()
    const center = rect.left + rect.width / 2
    const dist = Math.abs(mouseX - center)
    const maxDist = 145
    if (dist > maxDist) return 0
    return Math.cos((dist / maxDist) * (Math.PI / 2))
  }

  return (
    <footer className="relative z-30 flex justify-center px-3 pb-4 pt-1">
      <LiquidGlass
        variant="pill"
        allowOverflow
        interactive={false}
        onMouseMove={(e) => setMouseX(e.clientX)}
        onMouseLeave={() => setMouseX(null)}
        className="rounded-full px-4 py-2"
      >
        <nav
          aria-label="组件切换 Dock"
          className="flex h-[54px] items-end gap-1.5"
        >
          {items.map((item, idx) => {
            const active = item.id === activeId
            const factor = getFactor(idx)
            const scale = 1 + factor * 0.32
            const lift = factor * 10
            const sidePad = factor * 7

            return (
              <button
                key={item.id}
                ref={(el) => {
                  itemRefs.current[idx] = el
                }}
                type="button"
                onClick={() => handleClick(item.id)}
                aria-label={`${item.name} · ${item.label}`}
                style={{
                  marginLeft: `${sidePad.toFixed(1)}px`,
                  marginRight: `${sidePad.toFixed(1)}px`,
                }}
                className={`group relative flex flex-col items-center justify-end transition-[margin] duration-150 ease-out focus:outline-none ${
                  bouncingId === item.id ? 'dock-bounce' : ''
                }`}
              >
                {/* Floating Curved Label */}
                <span className="pointer-events-none absolute -top-11 z-40 whitespace-nowrap rounded-full border border-white/20 bg-zinc-900/88 px-3 py-1 text-[11px] font-medium text-white opacity-0 shadow-xl backdrop-blur-xl transition-all duration-180 group-hover:-translate-y-0.5 group-hover:opacity-100">
                  {item.label}
                </span>

                {/* GPU-accelerated Squircle Icon */}
                <div
                  style={{
                    transform: `translate3d(0, ${(-lift).toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
                    transformOrigin: 'bottom center',
                    willChange: 'transform',
                  }}
                  className="relative h-[46px] w-[46px] overflow-hidden rounded-[24%] shadow-[0_10px_22px_-6px_rgba(0,0,0,0.5)] transition-transform duration-150 ease-out active:brightness-90"
                >
                  <AppleAppIcon id={item.id} />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.55),inset_0_-1px_1px_rgba(0,0,0,0.18)]"
                  />
                </div>

                {/* Subtle Active Dot */}
                <span
                  className={`mt-1 h-[4px] w-[4px] rounded-full transition-all duration-200 ${
                    active
                      ? 'scale-100 bg-white/95 shadow-[0_0_6px_rgba(255,255,255,0.8)]'
                      : 'scale-0 bg-transparent'
                  }`}
                />
              </button>
            )
          })}
        </nav>
      </LiquidGlass>
    </footer>
  )
}
