import { useEffect, useState } from 'react'
import { Command } from 'cmdk'
import {
  Search,
  ArrowRight,
  CornerDownLeft,
  Sparkles,
  Copy,
  Check,
} from 'lucide-react'
import { LiquidGlass } from '../LiquidGlass'

export interface CommandTarget {
  id: string
  index: string
  name: string
  label: string
  keywords: string
}

interface CmdkDemoProps {
  items: CommandTarget[]
  onSelectComponent: (id: string) => void
  onOpenGlobal: () => void
}

export function CmdkDemo({
  items,
  onSelectComponent,
  onOpenGlobal,
}: CmdkDemoProps) {
  const [search, setSearch] = useState('')
  const [copied, setCopied] = useState(false)

  const copyInstall = () => {
    navigator.clipboard?.writeText('npm install cmdk')
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="mx-auto w-full max-w-lg">
      <LiquidGlass variant="card" interactive={false} className="rounded-[24px]">
        <Command label="Spotlight 液态玻璃搜索面板">
          <div className="flex items-center border-b border-white/15 px-4">
            <Search className="mr-3 h-4 w-4 shrink-0 text-white/65" />
            <Command.Input
              value={search}
              onValueChange={setSearch}
              placeholder="Spotlight 搜索组件、中文场景或动作..."
              className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-white/50"
            />
            {search ? (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="rounded-full px-2.5 py-1 text-xs text-white/65 hover:bg-white/15 hover:text-white"
              >
                清除
              </button>
            ) : (
              <kbd className="rounded-lg border border-white/25 bg-white/10 px-2 py-0.5 font-mono text-[10px] text-white/80">
                ⌘K
              </kbd>
            )}
          </div>

          <Command.List className="max-h-[290px] overflow-y-auto p-2">
            <Command.Empty className="py-10 text-center text-xs text-white/60">
              未找到匹配结果，试试搜索 “灵动岛” 或 “日历”
            </Command.Empty>

            <Command.Group
              heading="快捷动作"
              className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-white/50"
            >
              <Command.Item
                value="复制安装命令 copy install npm cmdk"
                onSelect={copyInstall}
                className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-xs text-white/90 transition-colors aria-selected:bg-[#0a84ff] aria-selected:text-white"
              >
                <span className="flex items-center gap-2.5 font-medium">
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 opacity-70" />
                  )}
                  复制安装命令 (npm install cmdk)
                </span>
                <span className="font-mono text-[10px] opacity-60">Action</span>
              </Command.Item>

              <Command.Item
                value="打开全局悬浮面板 global modal spotlight"
                onSelect={onOpenGlobal}
                className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-xs text-white/90 transition-colors aria-selected:bg-[#0a84ff] aria-selected:text-white"
              >
                <span className="flex items-center gap-2.5 font-medium">
                  <Sparkles className="h-3.5 w-3.5 opacity-70" />
                  唤起全局 Spotlight 悬浮窗
                </span>
                <span className="font-mono text-[10px] opacity-60">Ctrl+K</span>
              </Command.Item>
            </Command.Group>

            <Command.Separator className="my-1.5 h-px bg-white/15" />

            <Command.Group
              heading="切换液态玻璃组件"
              className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-white/50"
            >
              {items.map((item) => (
                <Command.Item
                  key={item.id}
                  value={`${item.name} ${item.label} ${item.keywords}`}
                  onSelect={() => onSelectComponent(item.id)}
                  className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-xs text-white/90 transition-colors aria-selected:bg-[#0a84ff] aria-selected:text-white"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[10px] opacity-55">
                      {item.index}
                    </span>
                    <span className="font-medium">{item.name}</span>
                    <span className="opacity-65">{item.label}</span>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 opacity-50" />
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>

          <div className="flex items-center justify-between border-t border-white/15 bg-black/15 px-4 py-2 text-[11px] text-white/60">
            <span className="inline-flex items-center gap-1">
              <CornerDownLeft className="h-3 w-3" /> 回车执行
            </span>
            <span>↑ ↓ 方向键浏览 · 实时模糊过滤</span>
          </div>
        </Command>
      </LiquidGlass>
    </div>
  )
}

interface GlobalCommandDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  items: CommandTarget[]
  onSelectComponent: (id: string) => void
}

export function GlobalCommandDialog({
  open,
  onOpenChange,
  items,
  onSelectComponent,
}: GlobalCommandDialogProps) {
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        onOpenChange(!open)
      }
      if (e.key === 'Escape' && open) {
        onOpenChange(false)
      }
    }
    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [open, onOpenChange])

  if (!open) return null

  return (
    <div
      className="apple-backdrop-in fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-[15vh] backdrop-blur-md"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="apple-modal-in w-full max-w-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <LiquidGlass
          variant="panel"
          interactive={false}
          className="rounded-[24px] !bg-zinc-950/82 !backdrop-blur-3xl"
        >
          <Command label="macOS Spotlight 搜索">
            <div className="flex items-center border-b border-white/15 px-4">
              <Search className="mr-3 h-4 w-4 text-white/70" />
              <Command.Input
                autoFocus
                placeholder="Spotlight 搜索 9 个组件..."
                className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-white/50"
              />
              <kbd className="rounded-lg border border-white/25 bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-white/80">
                ESC
              </kbd>
            </div>
            <Command.List className="max-h-72 overflow-y-auto p-2">
              <Command.Empty className="py-8 text-center text-xs text-white/60">
                没有找到相关组件
              </Command.Empty>
              <Command.Group
                heading="全部 9 个开源组件"
                className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:text-white/50"
              >
                {items.map((item) => (
                  <Command.Item
                    key={item.id}
                    value={`${item.name} ${item.label} ${item.keywords}`}
                    onSelect={() => {
                      onSelectComponent(item.id)
                      onOpenChange(false)
                    }}
                    className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm text-white/95 transition-colors aria-selected:bg-[#0a84ff] aria-selected:text-white"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs opacity-55">
                        {item.index}
                      </span>
                      <span className="font-medium">{item.name}</span>
                      <span className="text-xs opacity-65">{item.label}</span>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 opacity-50" />
                  </Command.Item>
                ))}
              </Command.Group>
            </Command.List>
          </Command>
        </LiquidGlass>
      </div>
    </div>
  )
}
