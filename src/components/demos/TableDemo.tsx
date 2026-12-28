import { useMemo, useState } from 'react'
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  createColumnHelper,
  type SortingState,
} from '@tanstack/react-table'
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Search,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { LiquidGlass } from '../LiquidGlass'
import { SegmentedControl } from '../SegmentedControl'

const MODE_OPTIONS: { value: 'ALL' | 'Headless' | 'Styled'; label: string }[] = [
  { value: 'ALL', label: '全部' },
  { value: 'Headless', label: 'Headless' },
  { value: 'Styled', label: 'Styled' },
]

interface LibRow {
  index: number
  name: string
  category: string
  stars: number
  mode: 'Headless' | 'Styled'
}

const LIB_DATA: LibRow[] = [
  { index: 1, name: 'Sonner', category: '消息弹窗', stars: 10200, mode: 'Styled' },
  { index: 2, name: 'cmdk', category: '搜索面板', stars: 11500, mode: 'Headless' },
  { index: 3, name: 'input-otp', category: '验证码', stars: 3800, mode: 'Headless' },
  { index: 4, name: 'Embla Carousel', category: '轮播图', stars: 7100, mode: 'Headless' },
  { index: 5, name: 'dnd-kit', category: '拖拽排序', stars: 14200, mode: 'Headless' },
  { index: 6, name: 'React DayPicker', category: '日历', stars: 5900, mode: 'Styled' },
  { index: 7, name: 'react-dropzone', category: '上传文件', stars: 10800, mode: 'Headless' },
  { index: 8, name: 'TanStack Table', category: '表格', stars: 26300, mode: 'Headless' },
  { index: 9, name: 'Floating UI', category: '气泡提示', stars: 30900, mode: 'Headless' },
]

const columnHelper = createColumnHelper<LibRow>()

export function TableDemo() {
  const [sorting, setSorting] = useState<SortingState>([
    { id: 'stars', desc: true },
  ])
  const [globalFilter, setGlobalFilter] = useState('')
  const [modeFilter, setModeFilter] = useState<'ALL' | 'Headless' | 'Styled'>('ALL')

  const filteredData = useMemo(() => {
    if (modeFilter === 'ALL') return LIB_DATA
    return LIB_DATA.filter((d) => d.mode === modeFilter)
  }, [modeFilter])

  const columns = useMemo(
    () => [
      columnHelper.accessor('name', {
        header: '开源库',
        cell: (info) => (
          <span className="font-semibold text-white">{info.getValue()}</span>
        ),
      }),
      columnHelper.accessor('category', {
        header: '适用场景',
        cell: (info) => (
          <span className="text-white/75">{info.getValue()}</span>
        ),
      }),
      columnHelper.accessor('mode', {
        header: '架构模式',
        cell: (info) => (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
              info.getValue() === 'Headless'
                ? 'bg-[#0a84ff]/20 text-sky-200 ring-1 ring-[#0a84ff]/40'
                : 'bg-white/12 text-white/85 ring-1 ring-white/20'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                info.getValue() === 'Headless' ? 'bg-emerald-500' : 'bg-sky-300'
              }`}
            />
            {info.getValue()}
          </span>
        ),
      }),
      columnHelper.accessor('stars', {
        header: 'GitHub Stars',
        cell: (info) => (
          <span className="font-mono font-medium text-white/90 tabular-nums">
            {(info.getValue() / 1000).toFixed(1)}k
          </span>
        ),
      }),
    ],
    [],
  )

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 5 } },
  })

  return (
    <div className="mx-auto w-full max-w-2xl">
      <LiquidGlass variant="card" interactive={false} className="rounded-[30px] p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-1 items-center gap-2 rounded-full bg-black/25 px-4 ring-1 ring-white/15">
            <Search className="h-3.5 w-3.5 text-white/55" />
            <input
              value={globalFilter ?? ''}
              onChange={(e) => setGlobalFilter(e.target.value)}
              placeholder="筛选组件库名称或场景..."
              className="h-9 w-full bg-transparent text-xs text-white outline-none placeholder:text-white/60"
            />
          </div>

          <SegmentedControl
            options={MODE_OPTIONS}
            value={modeFilter}
            onChange={setModeFilter}
          />
        </div>

        <div className="overflow-x-auto rounded-[22px] bg-black/20 ring-1 ring-white/12">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/15 bg-white/10 text-[11px] text-white/85">
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id}>
                  {hg.headers.map((header) => (
                    <th key={header.id} className="px-4 py-3 font-medium">
                      <button
                        type="button"
                        onClick={header.column.getToggleSortingHandler()}
                        className={`inline-flex items-center gap-1 transition ${
                          header.column.getIsSorted()
                            ? 'text-[#4da3ff]'
                            : 'hover:text-white'
                        }`}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                        {header.column.getIsSorted() === 'asc' ? (
                          <ArrowUp className="h-3 w-3" />
                        ) : header.column.getIsSorted() === 'desc' ? (
                          <ArrowDown className="h-3 w-3" />
                        ) : (
                          <ArrowUpDown className="h-3 w-3 opacity-45" />
                        )}
                      </button>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-white/10">
              {table.getRowModel().rows.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-white/50">
                    无匹配数据
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    className="transition-colors hover:bg-white/10"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-4 py-3">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-white/65">
          <span>
            第 {table.getState().pagination.pageIndex + 1} /{' '}
            {Math.max(1, table.getPageCount())} 页 · 共{' '}
            {table.getFilteredRowModel().rows.length} 条记录
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="apple-glass-btn flex h-8 w-8 items-center justify-center rounded-full text-white disabled:opacity-35"
              aria-label="上一页"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="apple-glass-btn flex h-8 w-8 items-center justify-center rounded-full text-white disabled:opacity-35"
              aria-label="下一页"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </LiquidGlass>
    </div>
  )
}
