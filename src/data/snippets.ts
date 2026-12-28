export const COMPONENT_SNIPPETS: Record<string, string> = {
  sonner: `import { Toaster, toast } from 'sonner'

// 1. 挂载一次即可全局使用
<Toaster theme="dark" position="top-center" />

// 2. 丝滑异步 Promise 状态
toast.promise(saveConfig(), {
  loading: '正在同步配置...',
  success: '同步完成',
  error: '同步失败',
})`,

  cmdk: `import { Command } from 'cmdk'

<Command label="快捷搜索">
  <Command.Input placeholder="搜索组件或命令..." />
  <Command.List>
    <Command.Empty>无匹配结果</Command.Empty>
    <Command.Group heading="快捷跳转">
      <Command.Item onSelect={onJump}>日历组件</Command.Item>
    </Command.Group>
  </Command.List>
</Command>`,

  'input-otp': `import { OTPInput } from 'input-otp'

<OTPInput
  maxLength={6}
  value={code}
  onChange={setCode}
  render={({ slots }) => (
    <div className="flex gap-2">
      {slots.map((slot, i) => <Slot key={i} {...slot} />)}
    </div>
  )}
/>`,

  embla: `import useEmblaCarousel from 'embla-carousel-react'

const [emblaRef, emblaApi] = useEmblaCarousel({
  loop: true,
  align: 'center',
})

<div ref={emblaRef} className="overflow-hidden">
  <div className="flex">{slides.map(renderSlide)}</div>
</div>`,

  'dnd-kit': `import { DndContext, closestCenter } from '@dnd-kit/core'
import { SortableContext, arrayMove } from '@dnd-kit/sortable'

<DndContext collisionDetection={closestCenter} onDragEnd={onDragEnd}>
  <SortableContext items={ids}>
    {items.map((item) => <SortableRow key={item.id} item={item} />)}
  </SortableContext>
</DndContext>`,

  'day-picker': `import { DayPicker } from 'react-day-picker'
import { zhCN } from 'date-fns/locale'

<DayPicker
  mode="range"
  selected={range}
  onSelect={setRange}
  locale={zhCN}
/>`,

  dropzone: `import { useDropzone } from 'react-dropzone'

const { getRootProps, getInputProps, isDragActive } = useDropzone({
  onDrop: (files) => setQueue(files),
  maxFiles: 6,
})

<div {...getRootProps()}>
  <input {...getInputProps()} />
  {isDragActive ? '松开放入文件' : '拖拽或点击上传'}
</div>`,

  'tanstack-table': `import { useReactTable, getSortedRowModel } from '@tanstack/react-table'

const table = useReactTable({
  data,
  columns,
  state: { sorting, globalFilter },
  getCoreRowModel: getCoreRowModel(),
  getSortedRowModel: getSortedRowModel(),
  getFilteredRowModel: getFilteredRowModel(),
})`,

  'floating-ui': `import { useFloating, offset, flip, shift, autoUpdate } from '@floating-ui/react'

const { refs, floatingStyles } = useFloating({
  open,
  onOpenChange: setOpen,
  placement: 'top',
  whileElementsMounted: autoUpdate,
  middleware: [offset(12), flip(), shift({ padding: 12 })],
})`,
}
