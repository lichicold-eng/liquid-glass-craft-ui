import { useState } from 'react'
import {
  useFloating,
  autoUpdate,
  offset,
  flip,
  shift,
  useClick,
  useDismiss,
  useInteractions,
} from '@floating-ui/react'
import { Sparkles, Check } from 'lucide-react'
import { LiquidGlass } from './LiquidGlass'
import { SegmentedControl } from './SegmentedControl'

export type GlassDensity = 'crystal' | 'balanced' | 'frosted'

export interface WallpaperOption {
  id: string
  name: string
  swatch: string
}

interface ControlCenterProps {
  wallpapers: WallpaperOption[]
  wallpaperId: string
  onWallpaperChange: (id: string) => void
  density: GlassDensity
  onDensityChange: (density: GlassDensity) => void
  refractEnabled: boolean
  onRefractToggle: () => void
}

const DENSITIES: { value: GlassDensity; label: string }[] = [
  { value: 'crystal', label: '高透' },
  { value: 'balanced', label: '标准' },
  { value: 'frosted', label: '磨砂' },
]

export function ControlCenter({
  wallpapers,
  wallpaperId,
  onWallpaperChange,
  density,
  onDensityChange,
  refractEnabled,
  onRefractToggle,
}: ControlCenterProps) {
  const [open, setOpen] = useState(false)

  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange: setOpen,
    placement: 'bottom-end',
    whileElementsMounted: autoUpdate,
    middleware: [offset(8), flip(), shift({ padding: 12 })],
  })

  const click = useClick(context)
  const dismiss = useDismiss(context)
  const { getReferenceProps, getFloatingProps } = useInteractions([
    click,
    dismiss,
  ])

  return (
    <>
      {/* Authentic frameless macOS Control Center double-toggle glyph */}
      <button
        ref={refs.setReference}
        {...getReferenceProps()}
        type="button"
        aria-label="打开控制中心"
        title="控制中心"
        className={`flex h-6 w-7 items-center justify-center rounded-md transition ${
          open ? 'bg-white/25 text-white' : 'text-white/90 hover:bg-white/15'
        }`}
      >
        <svg viewBox="0 0 20 18" className="h-3.5 w-4 fill-current">
          <rect x="1" y="1.5" width="18" height="6" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="14.5" cy="4.5" r="2.1" />
          <rect x="1" y="10.5" width="18" height="6" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="5.5" cy="13.5" r="2.1" />
        </svg>
      </button>

      {open && (
        <div
          ref={refs.setFloating}
          style={floatingStyles}
          {...getFloatingProps()}
          className="z-50 w-72"
        >
          <LiquidGlass
            variant="panel"
            interactive={false}
            className="apple-popover-in origin-top-right rounded-[24px] !bg-zinc-950/82 p-4 text-white !backdrop-blur-3xl"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold tracking-tight text-white">
                控制中心
              </span>
              <span className="text-[10px] text-white/55">Liquid Glass</span>
            </div>

            {/* Wallpaper Grid */}
            <div className="mb-3 rounded-3xl bg-white/[0.06] p-3 ring-1 ring-white/12">
              <div className="mb-2 text-[11px] font-medium text-white/70">
                动态光影壁纸
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {wallpapers.map((w) => {
                  const selected = w.id === wallpaperId
                  return (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => onWallpaperChange(w.id)}
                      className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-left text-[11px] font-medium transition ${
                        selected
                          ? 'bg-[#0a84ff] text-white shadow-sm'
                          : 'bg-white/[0.06] text-white/85 hover:bg-white/12'
                      }`}
                    >
                      <span
                        className={`h-3.5 w-3.5 shrink-0 rounded-full bg-gradient-to-br ${w.swatch} ring-1 ring-white/30`}
                      />
                      <span className="truncate">{w.name}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Glass Density Switcher with Sliding Pill */}
            <div className="mb-3 rounded-3xl bg-white/[0.06] p-3 ring-1 ring-white/12">
              <div className="mb-2 text-[11px] font-medium text-white/70">
                玻璃通透度
              </div>
              <SegmentedControl
                options={DENSITIES}
                value={density}
                onChange={onDensityChange}
                className="w-full"
              />
            </div>

            {/* SVG Refraction Toggle */}
            <button
              type="button"
              onClick={onRefractToggle}
              className="flex w-full items-center justify-between rounded-2xl bg-white/[0.06] px-3 py-2.5 text-xs ring-1 ring-white/12 transition hover:bg-white/10"
            >
              <span className="flex items-center gap-2 font-medium text-white">
                <Sparkles className="h-3.5 w-3.5 text-sky-400" />
                Dock 边缘光学折射
              </span>
              <span
                className={`flex h-5 w-9 items-center rounded-full p-0.5 transition-colors ${
                  refractEnabled ? 'bg-[#30d158]' : 'bg-white/25'
                }`}
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full bg-white text-zinc-900 shadow-sm transition-transform ${
                    refractEnabled ? 'translate-x-4' : 'translate-x-0'
                  }`}
                >
                  {refractEnabled && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                </span>
              </span>
            </button>
          </LiquidGlass>
        </div>
      )}
    </>
  )
}
