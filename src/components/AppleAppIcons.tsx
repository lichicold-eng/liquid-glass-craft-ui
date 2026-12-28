/**
 * 10 handcrafted Apple macOS / iOS HIG-inspired multi-layer App Icons
 * for each component in the Dock.
 */
export function AppleAppIcon({ id }: { id: string }) {
  switch (id) {
    // 01 Sonner — Apple Notifications / Messages style
    case 'sonner':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full">
          <defs>
            <linearGradient id="ic-sonner-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff5e7e" />
              <stop offset="100%" stopColor="#e11d48" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="15" fill="url(#ic-sonner-bg)" />
          <rect
            x="11"
            y="18"
            width="42"
            height="16"
            rx="6"
            fill="#ffffff"
            fillOpacity="0.95"
          />
          <circle cx="19" cy="26" r="3.5" fill="#fb7185" />
          <rect x="26" y="23.5" width="20" height="2.4" rx="1.2" fill="#27272a" />
          <rect x="26" y="27.5" width="13" height="2" rx="1" fill="#a1a1aa" />
          <rect
            x="15"
            y="38"
            width="34"
            height="11"
            rx="4.5"
            fill="#ffffff"
            fillOpacity="0.45"
          />
        </svg>
      )

    // 02 cmdk — Apple Spotlight style
    case 'cmdk':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full">
          <defs>
            <linearGradient id="ic-cmdk-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="55%" stopColor="#1d4ed8" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="15" fill="url(#ic-cmdk-bg)" />
          <circle
            cx="29"
            cy="29"
            r="12"
            fill="#ffffff"
            fillOpacity="0.16"
            stroke="#ffffff"
            strokeWidth="4.2"
          />
          <line
            x1="38.5"
            y1="38.5"
            x2="48"
            y2="48"
            stroke="#ffffff"
            strokeWidth="4.8"
            strokeLinecap="round"
          />
        </svg>
      )

    // 03 input-otp — Apple Passwords / Keychain style
    case 'input-otp':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full">
          <defs>
            <linearGradient id="ic-otp-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <linearGradient id="ic-otp-key" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#0d9488" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="15" fill="url(#ic-otp-bg)" />
          <circle
            cx="24"
            cy="32"
            r="10"
            fill="none"
            stroke="url(#ic-otp-key)"
            strokeWidth="5"
          />
          <path
            d="M34 32 H51 M44 32 V39 M50 32 V37"
            stroke="url(#ic-otp-key)"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </svg>
      )

    // 04 NumberFlow — Apple Stocks / Calculator style
    case 'number-flow':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full">
          <defs>
            <linearGradient id="ic-nf-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#27272a" />
              <stop offset="100%" stopColor="#09090b" />
            </linearGradient>
            <linearGradient id="ic-nf-accent" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="15" fill="url(#ic-nf-bg)" />
          <path
            d="M12 43 L24 33 L34 38 L51 19"
            fill="none"
            stroke="url(#ic-nf-accent)"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="51" cy="19" r="3.8" fill="#fde68a" />
          <rect x="13" y="48" width="14" height="3.5" rx="1.75" fill="#ffffff" fillOpacity="0.3" />
          <rect x="31" y="48" width="20" height="3.5" rx="1.75" fill="#fb923c" fillOpacity="0.85" />
        </svg>
      )

    // 05 Embla Carousel — Apple Photos colorful overlapping petals style
    case 'embla':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full">
          <defs>
            <linearGradient id="ic-embla-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f1f5f9" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="15" fill="url(#ic-embla-bg)" />
          <rect x="27" y="10" width="10" height="20" rx="5" fill="#fb923c" opacity="0.9" />
          <rect x="27" y="34" width="10" height="20" rx="5" fill="#38bdf8" opacity="0.9" />
          <rect x="10" y="27" width="20" height="10" rx="5" fill="#a855f7" opacity="0.88" />
          <rect x="34" y="27" width="20" height="10" rx="5" fill="#4ade80" opacity="0.88" />
          <rect
            x="27"
            y="10"
            width="10"
            height="20"
            rx="5"
            fill="#f43f5e"
            opacity="0.78"
            transform="rotate(45 32 32)"
          />
          <rect
            x="27"
            y="10"
            width="10"
            height="20"
            rx="5"
            fill="#facc15"
            opacity="0.78"
            transform="rotate(135 32 32)"
          />
        </svg>
      )

    // 06 dnd-kit — Apple Reminders classic white card with colorful bullets
    case 'dnd-kit':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full">
          <defs>
            <linearGradient id="ic-dnd-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f4f4f5" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="15" fill="url(#ic-dnd-bg)" />
          <circle cx="17" cy="20" r="4.2" fill="#3b82f6" />
          <rect x="26" y="18" width="25" height="4" rx="2" fill="#d4d4d8" />
          <circle cx="17" cy="32" r="4.2" fill="#f97316" />
          <rect x="26" y="30" width="25" height="4" rx="2" fill="#d4d4d8" />
          <circle cx="17" cy="44" r="4.2" fill="#ef4444" />
          <rect x="26" y="42" width="18" height="4" rx="2" fill="#d4d4d8" />
        </svg>
      )

    // 07 React DayPicker — Apple Calendar classic red header + crisp "28"
    case 'day-picker':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full">
          <rect width="64" height="64" rx="15" fill="#ffffff" />
          <path d="M0 15C0 6.716 6.716 0 15 0H49C57.284 0 64 6.716 64 15V21H0V15Z" fill="#ef4444" />
          <text
            x="32"
            y="14.5"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="-apple-system, BlinkMacSystemFont, sans-serif"
            letterSpacing="0.8"
          >
            DEC
          </text>
          <text
            x="32"
            y="49"
            textAnchor="middle"
            fill="#18181b"
            fontSize="27"
            fontWeight="700"
            fontFamily="-apple-system, BlinkMacSystemFont, sans-serif"
          >
            28
          </text>
        </svg>
      )

    // 08 react-dropzone — Apple iCloud Drive style
    case 'dropzone':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full">
          <defs>
            <linearGradient id="ic-cloud-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="15" fill="url(#ic-cloud-bg)" />
          <path
            d="M21 44H44C48.97 44 53 39.97 53 35C53 30.39 49.54 26.59 45.07 26.06C43.62 20.84 38.84 17 33.15 17C26.35 17 20.85 22.5 20.85 29.3C20.85 29.6 20.86 29.9 20.89 30.2C16.95 30.78 14 34.16 14 38.2C14 41.4 17.13 44 21 44Z"
            fill="#ffffff"
            fillOpacity="0.96"
          />
          <path
            d="M32 39V28M32 28L27.5 32.5M32 28L36.5 32.5"
            stroke="#2563eb"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    // 09 TanStack Table — Apple Numbers green gradient + crisp white bars
    case 'tanstack-table':
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full">
          <defs>
            <linearGradient id="ic-table-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#16a34a" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="15" fill="url(#ic-table-bg)" />
          <rect x="13" y="34" width="8" height="16" rx="2.5" fill="#ffffff" fillOpacity="0.88" />
          <rect x="24" y="24" width="8" height="26" rx="2.5" fill="#ffffff" fillOpacity="0.96" />
          <rect x="35" y="15" width="8" height="35" rx="2.5" fill="#ffffff" />
          <rect x="46" y="28" width="6" height="22" rx="2.5" fill="#ffffff" fillOpacity="0.82" />
        </svg>
      )

    // 10 Floating UI — Apple Notes / Popover bubble style
    case 'floating-ui':
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full">
          <defs>
            <linearGradient id="ic-float-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="15" fill="url(#ic-float-bg)" />
          <path
            d="M14 23C14 18.58 17.58 15 22 15H42C46.42 15 50 18.58 50 23V35C50 39.42 46.42 43 42 43H35L32 48L29 43H22C17.58 43 14 39.42 14 35V23Z"
            fill="#ffffff"
            fillOpacity="0.96"
          />
          <circle cx="24.5" cy="29" r="2.6" fill="#7c3aed" />
          <circle cx="32" cy="29" r="2.6" fill="#7c3aed" />
          <circle cx="39.5" cy="29" r="2.6" fill="#7c3aed" />
        </svg>
      )
  }
}
