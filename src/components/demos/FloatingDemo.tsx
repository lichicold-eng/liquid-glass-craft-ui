import { useRef, useState } from 'react'
import {
  useFloating,
  autoUpdate,
  offset,
  flip,
  shift,
  arrow,
  FloatingArrow,
  useHover,
  useClick,
  useDismiss,
  useInteractions,
  type Placement,
} from '@floating-ui/react'
import { Bold, Italic, Link2, Share2, Sparkles, Check } from 'lucide-react'
import { LiquidGlass } from '../LiquidGlass'
import { SegmentedControl } from '../SegmentedControl'

const PLACEMENTS: { value: Placement; label: string }[] = [
  { value: 'top', label: '上方' },
  { value: 'right', label: '右侧' },
  { value: 'bottom', label: '下方' },
  { value: 'left', label: '左侧' },
]

export function FloatingDemo() {
  const [placement, setPlacement] = useState<Placement>('top')
  const [tipOpen, setTipOpen] = useState(false)
  const [popOpen, setPopOpen] = useState(false)
  const [bold, setBold] = useState(true)
  const [italic, setItalic] = useState(false)
  const [linked, setLinked] = useState(false)
  const [copied, setCopied] = useState(false)
  const arrowRef = useRef<SVGSVGElement | null>(null)

  const tip = useFloating({
    open: tipOpen,
    onOpenChange: setTipOpen,
    placement,
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(12),
      flip({ fallbackAxisSideDirection: 'start' }),
      shift({ padding: 12 }),
      arrow({ element: arrowRef }),
    ],
  })

  const hover = useHover(tip.context, { move: false })
  const tipDismiss = useDismiss(tip.context)
  const tipInteractions = useInteractions([hover, tipDismiss])

  const pop = useFloating({
    open: popOpen,
    onOpenChange: setPopOpen,
    placement: 'bottom-end',
    whileElementsMounted: autoUpdate,
    middleware: [offset(10), flip(), shift({ padding: 12 })],
  })

  const click = useClick(pop.context)
  const popDismiss = useDismiss(pop.context)
  const popInteractions = useInteractions([click, popDismiss])

  return (
    <div className="mx-auto w-full max-w-lg">
      <LiquidGlass variant="card" interactive={false} className="rounded-[30px] p-6">
        <div className="mb-5 flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-white/75">
            气泡首选方位（触边自动翻转）
          </span>
          <SegmentedControl
            options={PLACEMENTS}
            value={placement}
            onChange={(p) => {
              setPlacement(p)
              setTipOpen(true)
            }}
          />
        </div>

        {/* Floating Apple Liquid Glass Toolbar + Live Text Preview */}
        <div className="flex min-h-[200px] flex-col items-center justify-center gap-6 rounded-[24px] bg-black/20 p-6 ring-1 ring-white/10">
          <div className="liquid-glass-pill flex items-center gap-1 rounded-full p-1.5">
            <button
              type="button"
              onClick={() => setBold((v) => !v)}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                bold
                  ? 'bg-white text-zinc-900 shadow-xs'
                  : 'text-white/80 hover:bg-white/15 hover:text-white'
              }`}
              aria-label="加粗"
            >
              <Bold className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setItalic((v) => !v)}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                italic
                  ? 'bg-white text-zinc-900 shadow-xs'
                  : 'text-white/80 hover:bg-white/15 hover:text-white'
              }`}
              aria-label="斜体"
            >
              <Italic className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setLinked((v) => !v)}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                linked
                  ? 'bg-[#0a84ff] text-white shadow-xs'
                  : 'text-white/80 hover:bg-white/15 hover:text-white'
              }`}
              aria-label="超链接"
            >
              <Link2 className="h-3.5 w-3.5" />
            </button>

            <div className="mx-1 h-4 w-px bg-white/20" />

            <button
              ref={tip.refs.setReference}
              {...tipInteractions.getReferenceProps()}
              type="button"
              onClick={() => setTipOpen((v) => !v)}
              className="apple-primary-btn inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold"
            >
              <Sparkles className="h-3.5 w-3.5" />
              写作工具
            </button>

            {tipOpen && (
              <div
                ref={tip.refs.setFloating}
                style={tip.floatingStyles}
                {...tipInteractions.getFloatingProps()}
                className="apple-popover-in z-40 rounded-full border border-white/20 bg-zinc-950/90 px-3 py-1.5 text-[11px] font-medium text-white shadow-xl backdrop-blur-2xl"
              >
                <FloatingArrow
                  ref={arrowRef}
                  context={tip.context}
                  className="fill-zinc-950/90"
                />
                当前方位：{placement} · 碰撞自动翻转
              </div>
            )}

            <button
              ref={pop.refs.setReference}
              {...popInteractions.getReferenceProps()}
              type="button"
              className="apple-glass-btn inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium text-white"
            >
              <Share2 className="h-3.5 w-3.5" />
              分享
            </button>

            {popOpen && (
              <div
                ref={pop.refs.setFloating}
                style={pop.floatingStyles}
                {...popInteractions.getFloatingProps()}
                className="apple-popover-in liquid-glass-panel z-40 w-64 rounded-2xl !bg-zinc-950/88 p-4 text-left text-xs text-white !backdrop-blur-3xl"
              >
                <div className="font-semibold text-white">分享当前样板</div>
                <p className="mt-1 text-[11px] leading-relaxed text-white/65">
                  点击外部或按 ESC 自动收起，支持滚动跟随与边界翻转。
                </p>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href)
                    setCopied(true)
                    setTimeout(() => {
                      setCopied(false)
                      setPopOpen(false)
                    }, 900)
                  }}
                  className={`mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl py-2 font-semibold transition ${
                    copied
                      ? 'bg-[#30d158] text-zinc-950'
                      : 'apple-primary-btn'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                  {copied ? '已复制链接' : '复制公开链接'}
                </button>
              </div>
            )}
          </div>

          <p
            className={`text-sm transition-all duration-200 ${
              bold ? 'font-semibold' : 'font-normal'
            } ${italic ? 'italic' : ''} ${
              linked ? 'text-[#4da3ff] underline underline-offset-4' : 'text-white/85'
            }`}
          >
            Designed with Apple Liquid Glass.
          </p>
        </div>
      </LiquidGlass>
    </div>
  )
}
