import { useState } from 'react'
import { DayPicker, type DateRange } from 'react-day-picker'
import { addDays, differenceInCalendarDays, format } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import 'react-day-picker/style.css'
import { CalendarDays, Sparkles, Check } from 'lucide-react'
import { LiquidGlass } from '../LiquidGlass'
import { SegmentedControl } from '../SegmentedControl'

const NIGHTLY_RATE = 680

const MODE_OPTIONS: { value: 'range' | 'single'; label: string }[] = [
  { value: 'range', label: '日期区间' },
  { value: 'single', label: '单日选择' },
]

export function DayPickerDemo() {
  const today = new Date()
  const [mode, setMode] = useState<'range' | 'single'>('range')
  const [booked, setBooked] = useState(false)
  const [range, setRange] = useState<DateRange | undefined>({
    from: today,
    to: addDays(today, 3),
  })
  const [single, setSingle] = useState<Date | undefined>(today)

  const nights =
    mode === 'range'
      ? range?.from && range?.to
        ? Math.max(1, differenceInCalendarDays(range.to, range.from))
        : 0
      : single
        ? 1
        : 0

  const total = nights * NIGHTLY_RATE

  return (
    <div className="mx-auto grid w-full max-w-2xl grid-cols-1 items-center gap-5 md:grid-cols-12">
      <LiquidGlass
        variant="card"
        interactive={false}
        className="flex flex-col items-center rounded-[30px] p-5 md:col-span-7"
      >
        <div className="mb-3 flex w-full items-center justify-center">
          <SegmentedControl
            options={MODE_OPTIONS}
            value={mode}
            onChange={(m) => {
              setMode(m)
              setBooked(false)
            }}
          />
        </div>

        <div className="flex justify-center">
          {mode === 'range' ? (
            <DayPicker
              mode="range"
              selected={range}
              onSelect={(v) => {
                setRange(v)
                setBooked(false)
              }}
              locale={zhCN}
              className="rdp-apple"
            />
          ) : (
            <DayPicker
              mode="single"
              selected={single}
              onSelect={(v) => {
                setSingle(v)
                setBooked(false)
              }}
              locale={zhCN}
              className="rdp-apple"
            />
          )}
        </div>
      </LiquidGlass>

      <LiquidGlass
        variant="card"
        interactive={false}
        className="rounded-[30px] p-5 md:col-span-5"
      >
        <div className="flex h-full flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-white/75">
              <CalendarDays className="h-3.5 w-3.5 text-white" />
              加州海景玻璃屋 · 行程试算
            </div>

            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-2xl font-bold tracking-tight text-white">
                ¥{NIGHTLY_RATE}
              </span>
              <span className="text-xs text-white/60">/ 晚</span>
            </div>

            {mode === 'range' ? (
              <>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <div className="rounded-3xl bg-black/20 px-3.5 py-2.5 ring-1 ring-white/15">
                    <div className="text-[10px] font-medium text-white/55">
                      入住
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-white">
                      {range?.from ? format(range.from, 'MM月dd日') : '待选择'}
                    </div>
                  </div>
                  <div className="rounded-3xl bg-black/20 px-3.5 py-2.5 ring-1 ring-white/15">
                    <div className="text-[10px] font-medium text-white/55">
                      退房
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-white">
                      {range?.to ? format(range.to, 'MM月dd日') : '待选择'}
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex gap-2">
                  {[
                    { label: '近 3 天', days: 2 },
                    { label: '近 7 天', days: 6 },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setRange({
                          from: today,
                          to: addDays(today, preset.days),
                        })
                        setBooked(false)
                      }}
                      className="apple-glass-btn flex-1 rounded-full py-1.5 text-[11px] font-medium text-white"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="mt-4 rounded-3xl bg-black/20 px-4 py-3 ring-1 ring-white/15">
                <div className="text-[10px] font-medium text-white/55">
                  已选入住日期
                </div>
                <div className="mt-1 text-xs font-semibold text-white">
                  {single
                    ? format(single, 'yyyy年MM月dd日 EEEE', { locale: zhCN })
                    : '请在左侧选择一天'}
                </div>
              </div>
            )}
          </div>

          <div className="mt-5 border-t border-white/15 pt-4">
            <div className="flex items-center justify-between text-xs text-white/75">
              <span>共入住 {nights} 晚</span>
              <span className="text-base font-bold text-white tabular-nums">
                ¥{total.toLocaleString('zh-CN')}
              </span>
            </div>

            <button
              type="button"
              disabled={nights === 0}
              onClick={() => {
                setBooked(true)
                setTimeout(() => setBooked(false), 2200)
              }}
              className={`mt-3 flex w-full items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-semibold transition-all duration-200 active:scale-[0.97] disabled:opacity-40 ${
                booked
                  ? 'bg-[#30d158] text-zinc-950 shadow-[0_4px_14px_rgba(48,209,88,0.4)]'
                  : 'apple-primary-btn'
              }`}
            >
              {booked ? (
                <>
                  <Check className="h-3.5 w-3.5 stroke-[2.8]" />
                  已锁定行程
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  确认预订
                </>
              )}
            </button>
          </div>
        </div>
      </LiquidGlass>
    </div>
  )
}
