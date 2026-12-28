import { useState } from 'react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Check, RotateCcw } from 'lucide-react'
import { LiquidGlass } from '../LiquidGlass'

interface TodoItem {
  id: string
  title: string
  meta: string
  priority: '高' | '中' | '低'
  done: boolean
}

const INITIAL_ITEMS: TodoItem[] = [
  { id: '1', title: '调整 Liquid Glass SVG 折射曲线', meta: '光学引擎', priority: '高', done: true },
  { id: '2', title: '接入 Spotlight 全局快捷键 ⌘K', meta: '交互系统', priority: '高', done: false },
  { id: '3', title: '打磨日历区间玻璃胶囊与价格联动', meta: '预订体验', priority: '中', done: false },
  { id: '4', title: '适配 macOS 悬浮 Dock 弹性放大', meta: '桌面动效', priority: '低', done: false },
]

function SortableTask({
  item,
  rank,
  onToggle,
}: {
  item: TodoItem
  rank: number
  onToggle: (id: string) => void
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const badgeColor =
    item.priority === '高'
      ? 'bg-rose-400/25 text-rose-100 ring-rose-300/40'
      : item.priority === '中'
        ? 'bg-amber-400/25 text-amber-100 ring-amber-300/40'
        : 'bg-white/15 text-white/80 ring-white/25'

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center justify-between gap-3 rounded-[22px] border px-3.5 py-3 transition-all duration-200 select-none ${
        isDragging
          ? 'z-30 scale-[1.02] border-white/50 bg-white/24 shadow-2xl backdrop-blur-xl'
          : 'border-white/14 bg-white/[0.08] hover:border-white/28 hover:bg-white/[0.13]'
      }`}
    >
      <div className="flex items-center gap-3">
        <button
          type="button"
          {...attributes}
          {...listeners}
          className="cursor-grab touch-none rounded-lg p-1 text-white/50 hover:bg-white/15 hover:text-white active:cursor-grabbing"
          aria-label="按住拖拽排序"
        >
          <GripVertical className="h-4 w-4" />
        </button>

        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-[10px] font-semibold text-white/75">
          #{rank}
        </span>

        <button
          type="button"
          onClick={() => onToggle(item.id)}
          className={`flex h-5 w-5 items-center justify-center rounded-full border transition ${
            item.done
              ? 'border-white bg-white text-zinc-900'
              : 'border-white/45 bg-transparent hover:border-white'
          }`}
          aria-label="切换完成状态"
        >
          {item.done && <Check className="h-3 w-3 stroke-[3]" />}
        </button>

        <div>
          <div
            className={`text-sm font-medium transition ${
              item.done ? 'text-white/45 line-through' : 'text-white'
            }`}
          >
            {item.title}
          </div>
          <div className="text-[11px] text-white/55">{item.meta}</div>
        </div>
      </div>

      <span
        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1 ring-inset ${badgeColor}`}
      >
        {item.priority}
      </span>
    </div>
  )
}

export function DndDemo() {
  const [items, setItems] = useState<TodoItem[]>(INITIAL_ITEMS)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (over && active.id !== over.id) {
      setItems((prev) => {
        const oldIndex = prev.findIndex((i) => i.id === active.id)
        const newIndex = prev.findIndex((i) => i.id === over.id)
        return arrayMove(prev, oldIndex, newIndex)
      })
    }
  }

  const toggleDone = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item,
      ),
    )
  }

  const doneCount = items.filter((i) => i.done).length

  return (
    <div className="mx-auto w-full max-w-lg">
      <LiquidGlass variant="card" interactive={false} className="rounded-[30px] p-5">
        <div className="mb-4 flex items-center justify-between px-1">
          <div className="flex items-center gap-2.5">
            <div>
              <h3 className="text-sm font-semibold text-white">提醒事项</h3>
              <p className="text-xs text-white/60">按住左侧手柄自由拖拽重排</p>
            </div>
            <span className="rounded-full bg-white/12 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white/85 tabular-nums">
              {doneCount} / {items.length}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setItems(INITIAL_ITEMS)}
            className="apple-glass-btn inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-white"
          >
            <RotateCcw className="h-3 w-3" />
            重置
          </button>
        </div>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={items.map((i) => i.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="flex flex-col gap-2.5">
              {items.map((item, idx) => (
                <SortableTask
                  key={item.id}
                  item={item}
                  rank={idx + 1}
                  onToggle={toggleDone}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </LiquidGlass>
    </div>
  )
}
