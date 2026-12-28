import { useState } from 'react'
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Undo2,
  Trash2,
  X,
} from 'lucide-react'
import { LiquidGlass } from '../LiquidGlass'

type CardStatus = 'success' | 'error' | 'loading' | 'undo'

interface StackCard {
  id: number
  title: string
  subtitle: string
  status: CardStatus
  undone?: boolean
}

export function SonnerDemo() {
  const [cards, setCards] = useState<StackCard[]>([
    {
      id: 1,
      title: '云端配置已同步',
      subtitle: '全部 10 个组件状态已实时保存',
      status: 'success',
    },
    {
      id: 2,
      title: '已归档 2 个设计文件',
      subtitle: '可在 30 天内随时恢复',
      status: 'undo',
    },
  ])
  const [expanded, setExpanded] = useState(false)

  const addSuccess = () => {
    setCards((prev) =>
      [
        {
          id: Date.now(),
          title: '保存成功',
          subtitle: '液态玻璃样式与布局已更新',
          status: 'success' as const,
        },
        ...prev,
      ].slice(0, 4),
    )
  }

  const addError = () => {
    setCards((prev) =>
      [
        {
          id: Date.now(),
          title: '同步冲突',
          subtitle: '检测到远程存在更新版本，请先拉取',
          status: 'error' as const,
        },
        ...prev,
      ].slice(0, 4),
    )
  }

  const addPromise = () => {
    const id = Date.now()
    setCards((prev) =>
      [
        {
          id,
          title: '正在构建生产包...',
          subtitle: 'Promise 异步状态演示中',
          status: 'loading' as const,
        },
        ...prev,
      ].slice(0, 4),
    )
    setTimeout(() => {
      setCards((prev) =>
        prev.map((c) =>
          c.id === id
            ? {
                ...c,
                title: '构建并发布完成',
                subtitle: 'v2.9.0 · 耗时 380ms',
                status: 'success',
              }
            : c,
        ),
      )
    }, 1300)
  }

  const addUndo = () => {
    setCards((prev) =>
      [
        {
          id: Date.now(),
          title: '已移除 3 条历史草稿',
          subtitle: '点击右侧按钮可立即撤销操作',
          status: 'undo' as const,
        },
        ...prev,
      ].slice(0, 4),
    )
  }

  const handleUndo = (id: number) => {
    setCards((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              title: '已撤销操作',
              subtitle: '草稿已完整恢复至原位置',
              status: 'success',
              undone: true,
            }
          : c,
      ),
    )
  }

  const removeCard = (id: number) => {
    setCards((prev) => prev.filter((c) => c.id !== id))
  }

  return (
    <div className="mx-auto w-full max-w-lg">
      <LiquidGlass variant="card" interactive={false} className="rounded-[30px] p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-white">
              内嵌消息堆栈
            </h3>
            <p className="text-xs text-white/60">
              悬停展开堆叠 · 支持 Promise 异步与撤销（零外弹遮挡）
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="apple-glass-btn rounded-full px-3 py-1 text-[11px] font-medium text-white/90"
            >
              {expanded ? '收起' : '展开'}
            </button>
            {cards.length > 0 && (
              <button
                type="button"
                onClick={() => setCards([])}
                aria-label="一键清空"
                className="apple-glass-btn flex h-7 w-7 items-center justify-center rounded-full text-white/70 hover:text-white"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Inline Interactive Stack */}
        <div
          onMouseEnter={() => setExpanded(true)}
          onMouseLeave={() => setExpanded(false)}
          className="relative mb-5 min-h-[156px]"
        >
          {cards.length === 0 ? (
            <div className="flex h-[144px] items-center justify-center rounded-[24px] bg-black/15 text-xs text-white/50 ring-1 ring-white/10">
              堆栈已清空，点击下方按钮体验不同状态卡片
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              {cards.map((card, idx) => {
                const stackedStyle = !expanded
                  ? {
                      transform: `translate3d(0, ${idx * -46}px, 0) scale(${1 - idx * 0.055})`,
                      opacity: Math.max(0.25, 1 - idx * 0.28),
                      zIndex: cards.length - idx,
                    }
                  : {
                      transform: 'translate3d(0, 0, 0) scale(1)',
                      opacity: 1,
                      zIndex: cards.length - idx,
                    }

                return (
                  <div
                    key={card.id}
                    style={stackedStyle}
                    className="stage-slide-next flex items-center justify-between gap-3 rounded-[24px] border border-white/16 bg-white/12 p-3.5 shadow-lg backdrop-blur-xl transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                          card.status === 'success'
                            ? 'bg-[#30d158]/20 text-[#30d158]'
                            : card.status === 'error'
                              ? 'bg-rose-500/20 text-rose-300'
                              : card.status === 'loading'
                                ? 'bg-[#0a84ff]/20 text-sky-300'
                                : 'bg-amber-400/20 text-amber-200'
                        }`}
                      >
                        {card.status === 'success' && (
                          <CheckCircle2 className="h-4 w-4" />
                        )}
                        {card.status === 'error' && (
                          <AlertCircle className="h-4 w-4" />
                        )}
                        {card.status === 'loading' && (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        )}
                        {card.status === 'undo' && (
                          <Undo2 className="h-4 w-4" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-semibold text-white">
                          {card.title}
                        </div>
                        <p className="truncate text-[11px] text-white/65">
                          {card.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      {card.status === 'undo' && (
                        <button
                          type="button"
                          onClick={() => handleUndo(card.id)}
                          className="apple-primary-btn rounded-full px-2.5 py-1 text-[11px] font-semibold"
                        >
                          撤销
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => removeCard(card.id)}
                        aria-label="关闭"
                        className="flex h-7 w-7 items-center justify-center rounded-full text-white/50 transition hover:bg-white/15 hover:text-white"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Full Feature Trigger Pills */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <button
            type="button"
            onClick={addSuccess}
            className="apple-glass-btn rounded-full py-2 text-xs font-medium text-emerald-300"
          >
            成功通知
          </button>
          <button
            type="button"
            onClick={addError}
            className="apple-glass-btn rounded-full py-2 text-xs font-medium text-rose-300"
          >
            错误提示
          </button>
          <button
            type="button"
            onClick={addPromise}
            className="apple-primary-btn rounded-full py-2 text-xs font-semibold"
          >
            Promise 异步
          </button>
          <button
            type="button"
            onClick={addUndo}
            className="apple-glass-btn rounded-full py-2 text-xs font-medium text-amber-200"
          >
            带撤销按钮
          </button>
        </div>
      </LiquidGlass>
    </div>
  )
}
