import { useEffect, useState } from 'react'
import {
  Search,
  ExternalLink,
  Copy,
  Check,
  Bell,
  Command as CommandIcon,
  KeyRound,
  GalleryHorizontalEnd,
  GripVertical,
  CalendarDays,
  UploadCloud,
  Table2,
  MessageSquareMore,
  Wifi,
  BatteryCharging,
  ChevronLeft,
  ChevronRight,
  Code2,
  Eye,
  ArrowUpRight,
} from 'lucide-react'
import { LiquidGlass, LiquidGlassFilters } from './components/LiquidGlass'
import { MacosDock, type DockItem } from './components/MacosDock'
import { AppleAppIcon } from './components/AppleAppIcons'
import { SegmentedControl } from './components/SegmentedControl'
import { COMPONENT_SNIPPETS } from './data/snippets'
import {
  ControlCenter,
  type GlassDensity,
  type WallpaperOption,
} from './components/ControlCenter'
import { SonnerDemo } from './components/demos/SonnerDemo'
import {
  CmdkDemo,
  GlobalCommandDialog,
  type CommandTarget,
} from './components/demos/CmdkDemo'
import { OtpDemo } from './components/demos/OtpDemo'
import { EmblaDemo } from './components/demos/EmblaDemo'
import { DndDemo } from './components/demos/DndDemo'
import { DayPickerDemo } from './components/demos/DayPickerDemo'
import { DropzoneDemo } from './components/demos/DropzoneDemo'
import { TableDemo } from './components/demos/TableDemo'
import { FloatingDemo } from './components/demos/FloatingDemo'

interface ShowcaseItem extends CommandTarget, DockItem {
  repo: string
  installCmd: string
  tagline: string
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'sonner',
    index: '01',
    name: 'Sonner',
    label: '消息弹窗',
    repo: 'emilkowalski/sonner',
    installCmd: 'npm i sonner',
    tagline: '苹果级堆叠 Toast 通知，内置 Promise 异步状态与撤销按钮。',
    keywords: 'toast notification alert 通知 弹窗',
    icon: Bell,
    dockColor: 'from-rose-400 to-red-500',
  },
  {
    id: 'cmdk',
    index: '02',
    name: 'cmdk',
    label: '搜索面板',
    repo: 'pacocoursey/cmdk',
    installCmd: 'npm i cmdk',
    tagline: 'Spotlight / Raycast 同款无头命令面板，模糊检索与全键盘导航。',
    keywords: 'command palette search spotlight 快捷 搜索',
    icon: CommandIcon,
    dockColor: 'from-zinc-600 to-zinc-800',
  },
  {
    id: 'input-otp',
    index: '03',
    name: 'input-otp',
    label: '验证码',
    repo: 'guilhermerodz/input-otp',
    installCmd: 'npm i input-otp',
    tagline: '专为 Apple 账户双重认证打造的验证码输入，支持整段粘贴与光标动效。',
    keywords: 'otp code verify 验证码 输入',
    icon: KeyRound,
    dockColor: 'from-emerald-400 to-teal-600',
  },
  {
    id: 'embla',
    index: '04',
    name: 'Embla Carousel',
    label: '轮播图',
    repo: 'davidjerleke/embla-carousel',
    installCmd: 'npm i embla-carousel-react',
    tagline: '零依赖物理惯性轮播内核，构建 App Store 级视差液态玻璃画廊。',
    keywords: 'carousel slider swipe 轮播 滑动',
    icon: GalleryHorizontalEnd,
    dockColor: 'from-sky-400 to-blue-600',
  },
  {
    id: 'dnd-kit',
    index: '05',
    name: 'dnd-kit',
    label: '拖拽排序',
    repo: 'clauderic/dnd-kit',
    installCmd: 'npm i @dnd-kit/core @dnd-kit/sortable',
    tagline: '现代 React 拖拽排序框架，丝滑兼容鼠标、触屏与键盘无障碍操作。',
    keywords: 'drag drop sort 拖拽 排序',
    icon: GripVertical,
    dockColor: 'from-indigo-400 to-violet-600',
  },
  {
    id: 'day-picker',
    index: '06',
    name: 'React DayPicker',
    label: '日历',
    repo: 'gpbl/react-day-picker',
    installCmd: 'npm i react-day-picker date-fns',
    tagline: '高可定制日期选择器，支持区间选择、中文本地化与价格联动。',
    keywords: 'calendar date range 日历 日期 预订',
    icon: CalendarDays,
    dockColor: 'from-red-400 to-pink-600',
  },
  {
    id: 'dropzone',
    index: '07',
    name: 'react-dropzone',
    label: '上传文件',
    repo: 'react-dropzone/react-dropzone',
    installCmd: 'npm i react-dropzone',
    tagline: 'HTML5 拖拽上传 Hook，开箱实现文件过滤与图片本地缩略图预览。',
    keywords: 'upload file drag 上传 文件',
    icon: UploadCloud,
    dockColor: 'from-cyan-400 to-sky-600',
  },
  {
    id: 'tanstack-table',
    index: '08',
    name: 'TanStack Table',
    label: '表格',
    repo: 'TanStack/table',
    installCmd: 'npm i @tanstack/react-table',
    tagline: '工业级无头表格引擎，轻松驾驭多列排序、分类筛选与分页。',
    keywords: 'table grid sort filter 表格 数据',
    icon: Table2,
    dockColor: 'from-emerald-500 to-green-600',
  },
  {
    id: 'floating-ui',
    index: '09',
    name: 'Floating UI',
    label: '气泡提示',
    repo: 'floating-ui/floating-ui',
    installCmd: 'npm i @floating-ui/react',
    tagline: '底层浮层定位引擎，精准处理 Tooltip/Popover 的防溢出翻转与箭头对齐。',
    keywords: 'tooltip popover floating 气泡 提示',
    icon: MessageSquareMore,
    dockColor: 'from-fuchsia-400 to-purple-600',
  },
]

interface Wallpaper extends WallpaperOption {
  bgStyle: string
  wave1: string
  wave2: string
}

const WALLPAPERS: Wallpaper[] = [
  {
    id: 'sequoia',
    name: 'Sequoia 蓝',
    swatch: 'from-sky-400 via-blue-600 to-teal-400',
    bgStyle:
      'radial-gradient(120% 100% at 15% 10%, #1d4ed8 0%, #0b2247 45%, #061326 100%)',
    wave1: 'bg-cyan-400/25',
    wave2: 'bg-indigo-500/30',
  },
  {
    id: 'sunset',
    name: 'iOS 日落',
    swatch: 'from-indigo-500 via-fuchsia-500 to-amber-400',
    bgStyle:
      'radial-gradient(120% 100% at 85% 90%, #d97757 0%, #5b245b 48%, #120d26 100%)',
    wave1: 'bg-amber-300/25',
    wave2: 'bg-fuchsia-500/25',
  },
  {
    id: 'vision',
    name: 'VisionOS',
    swatch: 'from-violet-400 via-pink-400 to-cyan-300',
    bgStyle:
      'radial-gradient(120% 100% at 20% 85%, #2b5876 0%, #4e4376 50%, #141226 100%)',
    wave1: 'bg-sky-300/22',
    wave2: 'bg-pink-400/22',
  },
  {
    id: 'midnight',
    name: '午夜石墨',
    swatch: 'from-slate-600 via-zinc-800 to-slate-950',
    bgStyle:
      'radial-gradient(110% 95% at 50% 0%, #262c3a 0%, #12151d 55%, #090a0f 100%)',
    wave1: 'bg-slate-400/15',
    wave2: 'bg-blue-400/12',
  },
]

const VIEW_OPTIONS: { value: 'stage' | 'overview'; label: string }[] = [
  { value: 'stage', label: '舞台' },
  { value: 'overview', label: '总览' },
]

export default function App() {
  const [activeId, setActiveId] = useState<string>('sonner')
  const [viewMode, setViewMode] = useState<'stage' | 'overview'>('stage')
  const [showCode, setShowCode] = useState(false)
  const [codeCopied, setCodeCopied] = useState(false)
  const [slideDir, setSlideDir] = useState<'next' | 'prev'>('next')
  const [wallpaperId, setWallpaperId] = useState<string>('sequoia')
  const [density, setDensity] = useState<GlassDensity>('balanced')
  const [refractEnabled, setRefractEnabled] = useState(true)
  const [cmdOpen, setCmdOpen] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [now, setNow] = useState(() => new Date())

  const selectComponent = (nextId: string) => {
    const oldIdx = SHOWCASE_ITEMS.findIndex((i) => i.id === activeId)
    const newIdx = SHOWCASE_ITEMS.findIndex((i) => i.id === nextId)
    setSlideDir(newIdx >= oldIdx ? 'next' : 'prev')
    setActiveId(nextId)
    setViewMode('stage')
    setShowCode(false)
  }

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (cmdOpen) return
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return

      const idx = SHOWCASE_ITEMS.findIndex((i) => i.id === activeId)
      if (e.key === 'ArrowRight') {
        setSlideDir('next')
        setActiveId(SHOWCASE_ITEMS[(idx + 1) % SHOWCASE_ITEMS.length].id)
      } else if (e.key === 'ArrowLeft') {
        setSlideDir('prev')
        setActiveId(
          SHOWCASE_ITEMS[
            (idx - 1 + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length
          ].id,
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeId, cmdOpen])

  const current =
    SHOWCASE_ITEMS.find((i) => i.id === activeId) ?? SHOWCASE_ITEMS[0]
  const wallpaper =
    WALLPAPERS.find((w) => w.id === wallpaperId) ?? WALLPAPERS[0]

  const cycleWallpaper = () => {
    const idx = WALLPAPERS.findIndex((w) => w.id === wallpaperId)
    const next = WALLPAPERS[(idx + 1) % WALLPAPERS.length]
    setWallpaperId(next.id)
  }

  const stepComponent = (delta: number) => {
    const idx = SHOWCASE_ITEMS.findIndex((i) => i.id === activeId)
    const nextIdx = (idx + delta + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length
    setSlideDir(delta > 0 ? 'next' : 'prev')
    setActiveId(SHOWCASE_ITEMS[nextIdx].id)
  }

  const copyCode = () => {
    const code = COMPONENT_SNIPPETS[current.id] ?? ''
    navigator.clipboard?.writeText(code)
    setCodeCopied(true)
    setTimeout(() => setCodeCopied(false), 1600)
  }

  const copyInstall = (item: ShowcaseItem) => {
    navigator.clipboard?.writeText(item.installCmd)
    setCopiedId(item.id)
    setTimeout(() => setCopiedId(null), 1600)
  }

  const renderStage = () => {
    switch (current.id) {
      case 'sonner':
        return <SonnerDemo />
      case 'cmdk':
        return (
          <CmdkDemo
            items={SHOWCASE_ITEMS}
            onSelectComponent={selectComponent}
            onOpenGlobal={() => setCmdOpen(true)}
          />
        )
      case 'input-otp':
        return <OtpDemo />
      case 'embla':
        return <EmblaDemo />
      case 'dnd-kit':
        return <DndDemo />
      case 'day-picker':
        return <DayPickerDemo />
      case 'dropzone':
        return <DropzoneDemo />
      case 'tanstack-table':
        return <TableDemo />
      case 'floating-ui':
        return <FloatingDemo />
      default:
        return null
    }
  }

  return (
    <div
      data-glass-density={density}
      data-refract={refractEnabled ? 'on' : 'off'}
      style={{ background: wallpaper.bgStyle }}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden transition-all duration-700"
    >
      <LiquidGlassFilters />

      {/* Organic Apple Silk Light Layers */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className={`silk-wave absolute -right-[15%] -top-[20%] h-[70vh] w-[70vw] rounded-full blur-[130px] transition-colors duration-700 ${wallpaper.wave1}`}
        />
        <div
          className={`silk-wave-alt absolute -bottom-[25%] -left-[15%] h-[72vh] w-[72vw] rounded-full blur-[140px] transition-colors duration-700 ${wallpaper.wave2}`}
        />
      </div>

      <GlobalCommandDialog
        open={cmdOpen}
        onOpenChange={setCmdOpen}
        items={SHOWCASE_ITEMS}
        onSelectComponent={selectComponent}
      />

      {/* Minimal Top Bar (no Apple logo) */}
      <header className="relative z-40 flex h-8 items-center justify-between bg-black/18 px-4 text-[12px] text-white/95 backdrop-blur-2xl select-none">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => selectComponent('sonner')}
            className="flex h-6 items-center rounded-full px-2.5 font-semibold tracking-tight text-white transition hover:bg-white/12"
          >
            Craft
          </button>
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            className="hidden h-6 items-center rounded-full px-2.5 text-white/80 transition hover:bg-white/12 hover:text-white sm:flex"
          >
            组件
          </button>
          <button
            type="button"
            onClick={cycleWallpaper}
            className="hidden h-6 items-center rounded-full px-2.5 text-white/80 transition hover:bg-white/12 hover:text-white sm:flex"
          >
            切换壁纸
          </button>
          <button
            type="button"
            onClick={() => copyInstall(current)}
            className="hidden h-6 items-center rounded-full px-2.5 text-white/80 transition hover:bg-white/12 hover:text-white md:flex"
          >
            {copiedId === current.id ? '已复制命令' : '复制安装命令'}
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <SegmentedControl
            options={VIEW_OPTIONS}
            value={viewMode}
            onChange={(m) => {
              setViewMode(m)
              if (m === 'overview') setShowCode(false)
            }}
            className="scale-90"
          />

          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            aria-label="Spotlight 搜索"
            title="搜索 (Ctrl+K)"
            className="flex h-6 w-7 items-center justify-center rounded-full text-white/90 transition hover:bg-white/15"
          >
            <Search className="h-3.5 w-3.5" />
          </button>

          <ControlCenter
            wallpapers={WALLPAPERS}
            wallpaperId={wallpaperId}
            onWallpaperChange={setWallpaperId}
            density={density}
            onDensityChange={setDensity}
            refractEnabled={refractEnabled}
            onRefractToggle={() => setRefractEnabled((v) => !v)}
          />

          <div className="hidden items-center gap-2 pl-1.5 text-white/90 sm:flex">
            <Wifi className="h-3.5 w-3.5" />
            <BatteryCharging className="h-4 w-4" />
            <span className="font-medium tabular-nums">
              12月28日 {String(now.getHours()).padStart(2, '0')}:
              {String(now.getMinutes()).padStart(2, '0')}
            </span>
          </div>
        </div>
      </header>

      {/* Center Clean Liquid Glass Window (Stage or 9-Card Overview) */}
      <main className="relative z-20 mx-auto flex w-full max-w-[1060px] flex-1 items-center justify-center gap-4 px-4 py-4 sm:px-6">
        {viewMode === 'stage' && (
          <button
            type="button"
            onClick={() => stepComponent(-1)}
            aria-label="上一个组件"
            className="apple-glass-btn hidden h-10 w-10 shrink-0 items-center justify-center rounded-full text-white/75 opacity-45 transition-all duration-200 hover:scale-105 hover:text-white hover:opacity-100 active:scale-95 lg:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div className="w-full max-w-[960px]">
          <LiquidGlass variant="panel" className="rounded-[32px]">
            {/* Minimal Curved Header */}
            <div className="relative flex items-center justify-between gap-3 border-b border-white/10 px-6 py-3.5">
              <div className="flex shrink-0 items-center">
                <span className="whitespace-nowrap rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white/75">
                  {viewMode === 'overview'
                    ? `全部 · ${SHOWCASE_ITEMS.length}`
                    : `${current.index} / ${SHOWCASE_ITEMS.length}`}
                </span>
              </div>

              <div className="pointer-events-none absolute left-1/2 hidden -translate-x-1/2 items-center justify-center gap-1.5 whitespace-nowrap md:flex">
                {viewMode === 'overview' ? (
                  <span className="text-[13px] font-semibold tracking-tight text-white">
                    组件库全景总览
                  </span>
                ) : (
                  <>
                    <span className="text-[13px] font-semibold tracking-tight text-white">
                      {current.name}
                    </span>
                    <span className="text-[12px] text-white/40">·</span>
                    <span className="text-[12px] text-white/70">
                      {current.label}
                    </span>
                  </>
                )}
              </div>

              <div className="flex shrink-0 items-center justify-end gap-1.5">
                {viewMode === 'stage' && (
                  <>
                    <button
                      type="button"
                      onClick={() => setShowCode((v) => !v)}
                      className={`flex h-7 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[11px] font-medium transition ${
                        showCode
                          ? 'bg-[#0a84ff] text-white shadow-sm'
                          : 'bg-white/10 text-white/80 hover:bg-white/18 hover:text-white'
                      }`}
                    >
                      {showCode ? (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          <span>预览</span>
                        </>
                      ) : (
                        <>
                          <Code2 className="h-3.5 w-3.5" />
                          <span>代码</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => copyInstall(current)}
                      title={current.installCmd}
                      className="hidden h-7 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 font-mono text-[11px] text-white/75 transition hover:bg-white/12 hover:text-white lg:flex"
                    >
                      {copiedId === current.id ? (
                        <Check className="h-3.5 w-3.5 text-[#30d158]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{current.installCmd}</span>
                    </button>

                    <a
                      href={`https://github.com/${current.repo}`}
                      target="_blank"
                      rel="noreferrer"
                      title={`github.com/${current.repo}`}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white/75 transition hover:bg-white/12 hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </>
                )}
              </div>
            </div>

            {/* Main Content: Overview Grid OR Interactive Stage / Code Inspector */}
            <div className="flex min-h-[450px] items-center justify-center px-5 py-7 sm:px-9">
              {viewMode === 'overview' ? (
                <div className="stage-slide-next grid w-full grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {SHOWCASE_ITEMS.map((item) => {
                    const isCurrent = item.id === activeId
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => selectComponent(item.id)}
                        className={`group flex flex-col justify-between rounded-[26px] border p-4 text-left transition-all duration-200 hover:-translate-y-1 hover:bg-white/[0.12] active:scale-[0.98] ${
                          isCurrent
                            ? 'border-[#0a84ff]/60 bg-[#0a84ff]/12'
                            : 'border-white/12 bg-white/[0.06]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="h-11 w-11 shrink-0 overflow-hidden rounded-[24%] shadow-md">
                              <AppleAppIcon id={item.id} />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-white">
                                {item.name}
                              </div>
                              <div className="text-[11px] text-white/60">
                                {item.index} · {item.label}
                              </div>
                            </div>
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-white/35 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                        </div>

                        <p className="mt-3 line-clamp-2 text-[11px] leading-relaxed text-white/70">
                          {item.tagline}
                        </p>
                      </button>
                    )
                  })}
                </div>
              ) : showCode ? (
                <div
                  key={`${current.id}-code`}
                  className="stage-slide-next mx-auto w-full max-w-2xl"
                >
                  <LiquidGlass
                    variant="card"
                    interactive={false}
                    className="rounded-[28px] p-5"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-[#0a84ff]/20 px-2.5 py-0.5 font-mono text-[11px] text-sky-300">
                          {current.installCmd}
                        </span>
                        <span className="text-xs text-white/55">核心用法</span>
                      </div>
                      <button
                        type="button"
                        onClick={copyCode}
                        className="apple-glass-btn inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-white"
                      >
                        {codeCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#30d158]" />
                            已复制
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            复制代码
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="overflow-x-auto rounded-[20px] bg-black/35 p-4 font-mono text-xs leading-relaxed text-sky-100 ring-1 ring-white/10">
                      <code>{COMPONENT_SNIPPETS[current.id]}</code>
                    </pre>
                  </LiquidGlass>
                </div>
              ) : (
                <div
                  key={current.id}
                  className={`w-full ${
                    slideDir === 'next' ? 'stage-slide-next' : 'stage-slide-prev'
                  }`}
                >
                  {renderStage()}
                </div>
              )}
            </div>

            {/* Subtle Footer */}
            <div className="flex items-center justify-between border-t border-white/10 bg-black/10 px-6 py-2.5 text-[11px] text-white/55">
              <span className="truncate">
                {viewMode === 'overview'
                  ? '点击任意组件卡片进入沉浸式交互舞台'
                  : current.tagline}
              </span>
              <span className="hidden shrink-0 pl-4 font-mono text-[10px] text-white/45 sm:inline">
                ← / → 切换 · ⌘K 搜索
              </span>
            </div>
          </LiquidGlass>
        </div>

        {viewMode === 'stage' && (
          <button
            type="button"
            onClick={() => stepComponent(1)}
            aria-label="下一个组件"
            className="apple-glass-btn hidden h-10 w-10 shrink-0 items-center justify-center rounded-full text-white/75 opacity-45 transition-all duration-200 hover:scale-105 hover:text-white hover:opacity-100 active:scale-95 lg:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </main>

      {/* Bottom Spacing-Aware macOS Dock */}
      <MacosDock
        items={SHOWCASE_ITEMS}
        activeId={activeId}
        onSelect={selectComponent}
      />
    </div>
  )
}
