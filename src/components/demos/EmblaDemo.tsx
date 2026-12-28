import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight, Sparkles, Play, Pause } from 'lucide-react'
import { LiquidGlass } from '../LiquidGlass'

const CARDS = [
  {
    eyebrow: 'LIQUID GLASS · 01',
    title: '空间光学折射',
    desc: 'SVG 凸面位移贴图叠加动态高光，赋予卡片真实玻璃透镜质感。',
    tint: 'from-sky-400/35 via-indigo-500/25 to-purple-500/30',
  },
  {
    eyebrow: 'LIQUID GLASS · 02',
    title: '丝滑惯性物理',
    desc: '零外部依赖、超轻量内核，支持鼠标与触控屏原生弹性拖拽。',
    tint: 'from-rose-400/35 via-orange-400/25 to-amber-400/30',
  },
  {
    eyebrow: 'LIQUID GLASS · 03',
    title: 'Apple 画廊窥视',
    desc: '居中对齐与邻卡缩放过渡，一眼即可感受到空间层次感。',
    tint: 'from-emerald-400/35 via-teal-500/25 to-cyan-400/30',
  },
  {
    eyebrow: 'LIQUID GLASS · 04',
    title: '通透自适应层次',
    desc: '切换任意桌面壁纸，玻璃卡片都会自动融合背景色彩。',
    tint: 'from-violet-400/35 via-fuchsia-500/25 to-pink-400/30',
  },
]

export function EmblaDemo() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'center',
  })
  const [selected, setSelected] = useState(0)
  const [autoPlay, setAutoPlay] = useState(false)

  useEffect(() => {
    if (!autoPlay || !emblaApi) return
    const timer = setInterval(() => {
      emblaApi.scrollNext()
    }, 2600)
    return () => clearInterval(timer)
  }, [autoPlay, emblaApi])

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelected(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on('select', onSelect)
    return () => {
      emblaApi.off('select', onSelect)
    }
  }, [emblaApi, onSelect])

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div
        ref={emblaRef}
        className="overflow-hidden py-3 cursor-grab active:cursor-grabbing"
      >
        <div className="-ml-4 flex">
          {CARDS.map((card, i) => (
            <div
              key={card.title}
              className="min-w-0 flex-[0_0_82%] pl-4 sm:flex-[0_0_72%]"
            >
              <LiquidGlass
                variant="card"
                className={`h-64 rounded-[30px] bg-gradient-to-br ${card.tint} p-6 text-white transition-all duration-300 select-none ${
                  selected === i
                    ? 'scale-100 opacity-100'
                    : 'scale-[0.93] opacity-65'
                }`}
              >
                <div className="flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-[10px] font-semibold tracking-wider text-white ring-1 ring-white/30">
                      <Sparkles className="h-3 w-3" />
                      {card.eyebrow}
                    </span>
                    <span className="font-mono text-xs text-white/75">
                      0{i + 1} / 0{CARDS.length}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-white">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-white/80">
                      {card.desc}
                    </p>
                  </div>
                </div>
              </LiquidGlass>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between px-4">
        <div className="flex items-center gap-1.5">
          {CARDS.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => emblaApi?.scrollTo(idx)}
              aria-label={`切换到第 ${idx + 1} 张`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                selected === idx
                  ? 'w-7 bg-white shadow-sm'
                  : 'w-1.5 bg-white/35 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoPlay((v) => !v)}
            className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition ${
              autoPlay
                ? 'apple-primary-btn'
                : 'apple-glass-btn text-white/85'
            }`}
          >
            {autoPlay ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                暂停
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                自动轮播
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            className="apple-glass-btn flex h-9 w-9 items-center justify-center rounded-full text-white"
            aria-label="上一张"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            className="apple-glass-btn flex h-9 w-9 items-center justify-center rounded-full text-white"
            aria-label="下一张"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
