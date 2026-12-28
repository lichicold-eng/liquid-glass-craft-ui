import {
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'

/**
 * Generates a convex-bezel radial displacement map as a PNG data URL.
 * Red channel = X displacement, Green channel = Y displacement (128 = neutral).
 */
function createConvexDisplacementMap(size = 256): string {
  if (typeof document === 'undefined') return ''
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  const img = ctx.createImageData(size, size)
  const data = img.data
  const half = size / 2

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (x - half) / half
      const ny = (y - half) / half
      const dist = Math.pow(
        Math.pow(Math.abs(nx), 4) + Math.pow(Math.abs(ny), 4),
        0.25,
      )

      let dx = 0
      let dy = 0
      if (dist > 0.72 && dist <= 1.0) {
        const t = (dist - 0.72) / 0.28
        const bend = Math.sin(t * Math.PI * 0.5) * t
        const len = Math.hypot(nx, ny) || 1
        dx = -(nx / len) * bend
        dy = -(ny / len) * bend
      }

      const idx = (y * size + x) * 4
      data[idx] = Math.round(128 + dx * 115)
      data[idx + 1] = Math.round(128 + dy * 115)
      data[idx + 2] = 128
      data[idx + 3] = 255
    }
  }

  ctx.putImageData(img, 0, 0)
  return canvas.toDataURL('image/png')
}

export function LiquidGlassFilters() {
  const [mapUrl, setMapUrl] = useState('')

  useEffect(() => {
    setMapUrl(createConvexDisplacementMap(256))
  }, [])

  if (!mapUrl) return null

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed h-0 w-0 overflow-hidden"
    >
      <defs>
        <filter
          id="apple-liquid-refract"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={mapUrl}
            x="0"
            y="0"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="dispMap"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="dispMap"
            scale="18"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        <filter
          id="apple-liquid-pill"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={mapUrl}
            x="0"
            y="0"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="dispMap"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="dispMap"
            scale="13"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  )
}

interface LiquidGlassProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  variant?: 'panel' | 'pill' | 'card'
  interactive?: boolean
  /** Allow child popovers / Dock tooltips to overflow outside the glass edge */
  allowOverflow?: boolean
}

export function LiquidGlass({
  children,
  variant = 'panel',
  interactive = true,
  allowOverflow = false,
  className = '',
  onMouseMove,
  onMouseLeave,
  ...rest
}: LiquidGlassProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [rim, setRim] = useState({ x: 50, y: 0, opacity: 0 })

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (interactive && ref.current) {
      const rect = ref.current.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      setRim({ x, y, opacity: 1 })
    }
    onMouseMove?.(e)
  }

  const handleLeave = (e: MouseEvent<HTMLDivElement>) => {
    if (interactive) {
      setRim((prev) => ({ ...prev, opacity: 0 }))
    }
    onMouseLeave?.(e)
  }

  const variantClass =
    variant === 'pill'
      ? 'liquid-glass-pill'
      : variant === 'card'
        ? 'liquid-glass-card'
        : 'liquid-glass-panel'

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative ${allowOverflow ? 'overflow-visible' : 'overflow-hidden'} ${variantClass} ${className}`}
      {...rest}
    >
      {/* Clipped inner specular rim — strictly border-only (no big cursor spotlight!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]"
      >
        <div className="liquid-rim-sheen absolute inset-0 rounded-[inherit]" />
        {interactive && (
          <div
            className="absolute inset-0 rounded-[inherit] p-[1.5px] transition-opacity duration-300"
            style={{
              opacity: rim.opacity,
              background: `radial-gradient(220px circle at ${rim.x}% ${rim.y}%, rgba(255,255,255,0.75), transparent 70%)`,
              WebkitMask:
                'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          />
        )}
      </div>
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  )
}
