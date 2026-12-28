import { useState } from 'react'
import { OTPInput, type SlotProps } from 'input-otp'
import { Lock, CheckCircle2, RotateCcw, Wand2 } from 'lucide-react'
import { LiquidGlass } from '../LiquidGlass'

function Slot(props: SlotProps & { verified?: boolean }) {
  return (
    <div
      className={`relative flex h-14 w-11 items-center justify-center rounded-[18px] border text-xl font-semibold tabular-nums transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        props.verified
          ? 'border-[#30d158]/75 bg-[#30d158]/15 text-white shadow-[0_0_16px_rgba(48,209,88,0.22)]'
          : props.isActive
            ? 'scale-105 border-[#0a84ff] bg-[#0a84ff]/15 text-white shadow-lg ring-4 ring-[#0a84ff]/25'
            : props.char !== null
              ? 'border-white/40 bg-white/12 text-white'
              : 'border-white/18 bg-black/25 text-white'
      }`}
    >
      {props.char !== null && <span>{props.char}</span>}
      {props.hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-6 w-[2px] animate-pulse rounded-full bg-white" />
        </div>
      )}
    </div>
  )
}

export function OtpDemo() {
  const [value, setValue] = useState('')
  const [verified, setVerified] = useState(false)

  const handleChange = (val: string) => {
    setValue(val)
    setVerified(val.length === 6)
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <LiquidGlass variant="card" interactive={false} className="rounded-[30px] p-7 text-center">
        <div
          className={`mx-auto mb-4 flex h-13 w-13 items-center justify-center rounded-full transition-all duration-300 ${
            verified
              ? 'scale-105 bg-[#30d158] text-zinc-950 shadow-lg shadow-emerald-400/35'
              : 'bg-white/16 text-white ring-1 ring-white/25'
          }`}
        >
          {verified ? (
            <CheckCircle2 className="h-6 w-6" />
          ) : (
            <Lock className="h-5 w-5" />
          )}
        </div>

        <h3 className="text-base font-semibold tracking-tight text-white">
          {verified ? 'Apple 账户认证通过' : '双重认证安全码'}
        </h3>
        <p className="mt-1 text-xs text-white/65">
          验证码已推送至你的受信任 iPhone，支持整段粘贴 6 位数字
        </p>

        <div className="my-6 flex justify-center">
          <OTPInput
            maxLength={6}
            value={value}
            onChange={handleChange}
            containerClassName="flex items-center gap-2.5"
            render={({ slots }) => (
              <>
                <div className="flex gap-1.5">
                  {slots.slice(0, 3).map((slot, idx) => (
                    <Slot key={idx} {...slot} verified={verified} />
                  ))}
                </div>
                <div className="h-0.5 w-2.5 rounded-full bg-white/35" />
                <div className="flex gap-1.5">
                  {slots.slice(3).map((slot, idx) => (
                    <Slot key={idx + 3} {...slot} verified={verified} />
                  ))}
                </div>
              </>
            )}
          />
        </div>

        <div className="flex items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => handleChange('520816')}
            className="apple-primary-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
          >
            <Wand2 className="h-3.5 w-3.5" />
            自动填充 520816
          </button>
          <button
            type="button"
            onClick={() => {
              setValue('')
              setVerified(false)
            }}
            className="apple-glass-btn inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            重置
          </button>
        </div>
      </LiquidGlass>
    </div>
  )
}
