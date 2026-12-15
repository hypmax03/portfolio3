import React from 'react'

function LogoGraphic({ id, colored, monoColor, isDark = true }) {
  const m1 = isDark ? monoColor || '#B5B5B5' : '#4A4742'
  const m2 = isDark ? '#8A8A8A' : '#77736D'
  const m3 = isDark ? '#E5E5E5' : '#20201E'
  const monoFill = isDark ? '#151515' : '#EFECE5'
  const inkStrong = isDark ? '#FFFFFF' : '#20201E'

  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill={colored ? '#61DAFB' : m1} />
          <g stroke={colored ? '#61DAFB' : m1} strokeWidth="1.6">
            <ellipse cx="16" cy="16" rx="12.2" ry="4.8" />
            <ellipse cx="16" cy="16" rx="12.2" ry="4.8" transform="rotate(60 16 16)" />
            <ellipse cx="16" cy="16" rx="12.2" ry="4.8" transform="rotate(120 16 16)" />
          </g>
        </svg>
      )

    case 'nextjs':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <circle
            cx="16"
            cy="16"
            r="12"
            fill={colored ? '#141414' : isDark ? '#0A0A0A' : '#EFECE5'}
            stroke={colored ? '#FFFFFF' : m1}
            strokeWidth="1.6"
          />
          <path
            d="M11.6 22V10.5L22.8 24.4"
            stroke={colored ? '#FFFFFF' : m1}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20.4 10.5V16.8"
            stroke={colored ? '#FFFFFF' : m1}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'javascript':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="24"
            height="24"
            rx="4.5"
            fill={colored ? '#F7DF1E' : m1}
          />
          <path
            d="M15.2 14.8V21.7C15.2 23.4 14.2 24.3 12.6 24.3C11.6 24.3 10.8 23.8 10.3 23.1"
            stroke="#111111"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M23.2 16.1C22.7 15.3 21.8 14.9 20.7 14.9C19.3 14.9 18.4 15.6 18.4 16.7C18.4 17.8 19.3 18.2 20.8 18.7C22.4 19.2 23.4 19.8 23.4 21.3C23.4 23 22 24.1 20.1 24.1C18.6 24.1 17.5 23.5 16.9 22.5"
            stroke="#111111"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'tailwind':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <path
            d="M16 8.5C12.2 8.5 9.9 10.4 9 14.1C10.4 12.3 12 11.6 13.8 12C14.8 12.3 15.6 13 16.4 13.8C17.8 15.2 19.3 16.8 22.8 16.8C26.6 16.8 28.9 14.9 29.8 11.2C28.4 13 26.8 13.7 25 13.3C24 13 23.2 12.3 22.4 11.5C21 10.1 19.5 8.5 16 8.5ZM9.2 16.8C5.4 16.8 3.1 18.7 2.2 22.4C3.6 20.6 5.2 19.9 7 20.3C8 20.6 8.8 21.3 9.6 22.1C11 23.5 12.5 25.1 16 25.1C19.8 25.1 22.1 23.2 23 19.5C21.6 21.3 20 22 18.2 21.6C17.2 21.3 16.4 20.6 15.6 19.8C14.2 18.4 12.7 16.8 9.2 16.8Z"
            fill={colored ? '#38BDF8' : m1}
          />
        </svg>
      )

    case 'redux':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <path
            d="M21.2 19.8C22.4 19.7 23.4 20.6 23.5 21.8C23.5 23 22.6 24 21.4 24C20.2 24 19.3 23.1 19.3 21.9C19.3 21.8 19.3 21.6 19.3 21.5C17.2 22.4 14.9 22.4 12.7 21.4C10.3 20.3 8.8 18.2 8.4 15.7C8 13.1 9.1 10.4 11.2 8.8"
            stroke={colored ? '#764ABC' : m1}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M11.6 18.8C10.5 19.5 9.1 19.2 8.4 18.1C7.7 17 8.1 15.6 9.2 14.9C10.3 14.2 11.7 14.6 12.4 15.7C12.5 15.9 12.5 16 12.6 16.2C13 13.9 14.2 11.9 16.1 10.6C18.3 9.1 21 8.8 23.4 9.7C25.5 10.5 27.1 12.3 27.6 14.6"
            stroke={colored ? '#8B5CF6' : m1}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M17.3 9.4C17.2 8.1 18.2 7 19.5 7C20.8 7 21.8 8 21.8 9.3C21.8 10.5 20.8 11.6 19.5 11.6H19.1C21 12.9 22.4 14.8 22.8 17.2C23.3 20.1 22 23 19.5 24.7C17.4 26.2 14.6 26.4 12.2 25.3"
            stroke={colored ? '#A78BFA' : m2}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <circle cx="19.5" cy="9.3" r="1.9" fill={colored ? '#A78BFA' : m1} />
          <circle cx="10.4" cy="16.9" r="1.9" fill={colored ? '#8B5CF6' : m1} />
          <circle cx="21.4" cy="21.9" r="1.9" fill={colored ? '#764ABC' : m1} />
        </svg>
      )

    case 'framer-motion':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <path d="M8 5H24V13H16L8 5Z" fill={colored ? '#67E8F9' : m3} />
          <path d="M8 13H16L24 21H8V13Z" fill={colored ? '#0099FF' : m1} />
          <path d="M8 21H16V29L8 21Z" fill={colored ? '#0055FF' : m2} />
        </svg>
      )

    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <path
            d="M16 3.5L26.8 9.75V22.25L16 28.5L5.2 22.25V9.75L16 3.5Z"
            fill={colored ? '#43853D' : monoFill}
            stroke={colored ? '#8CC84B' : m1}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M11.8 20.3V11.8L20.2 20.3V11.8"
            stroke={colored ? '#FFFFFF' : m3}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'expressjs':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <path
            d="M5.5 16.5C5.5 13 7.8 10.6 11.1 10.6C14.1 10.6 16.1 12.7 16.1 15.8V16.6H7.6C7.8 19.1 9.5 20.6 11.7 20.6C13.3 20.6 14.5 20 15.3 19"
            stroke={colored ? inkStrong : m1}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18.6 11.2L26.2 21.4M26.2 11.2L18.6 21.4"
            stroke={colored ? (isDark ? '#D4D4D4' : '#4A4742') : m2}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'rest-apis':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <path
            d="M9.5 8C7.6 8 6.8 9 6.8 10.8V13.4C6.8 14.7 6 15.5 4.8 16C6 16.5 6.8 17.3 6.8 18.6V21.2C6.8 23 7.6 24 9.5 24"
            stroke={colored ? inkStrong : m3}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22.5 8C24.4 8 25.2 9 25.2 10.8V13.4C25.2 14.7 26 15.5 27.2 16C26 16.5 25.2 17.3 25.2 18.6V21.2C25.2 23 24.4 24 22.5 24"
            stroke={colored ? inkStrong : m3}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12.2 13.5H19.8M17.3 11L19.8 13.5L17.3 16"
            stroke={colored ? '#38BDF8' : m1}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19.8 18.7H12.2M14.7 16.2L12.2 18.7L14.7 21.2"
            stroke={colored ? '#38BDF8' : m2}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'jwt':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <path d="M16 4V11.2" stroke={colored ? inkStrong : m3} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M16 20.8V28" stroke={colored ? inkStrong : m3} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M23.1 6.3L18.8 12.1" stroke={colored ? '#FB015B' : m1} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M13.2 19.9L8.9 25.7" stroke={colored ? '#FB015B' : m1} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M27.4 12.3L20.6 14.5" stroke={colored ? '#D63AFF' : m2} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M11.4 17.5L4.6 19.7" stroke={colored ? '#D63AFF' : m2} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M27.4 19.7L20.6 17.5" stroke={colored ? '#00B9F1' : m1} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M11.4 14.5L4.6 12.3" stroke={colored ? '#00B9F1' : m1} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M23.1 25.7L18.8 19.9" stroke={colored ? '#00F2E6' : m2} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M13.2 12.1L8.9 6.3" stroke={colored ? '#00F2E6' : m2} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      )

    case 'mongodb':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <path
            d="M16 3.8C16 3.8 9.2 10.6 9.2 18C9.2 22.9 12.7 26.2 15.4 27.3L16 24.5V3.8Z"
            fill={colored ? '#58C456' : m3}
          />
          <path
            d="M16 3.8C16 3.8 22.8 10.6 22.8 18C22.8 22.9 19.3 26.2 16.6 27.3L16 24.5V3.8Z"
            fill={colored ? '#3F8D40' : m2}
          />
          <path
            d="M16 24.2V29.2"
            stroke={colored ? '#C8B99E' : m1}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'cloudinary':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <path
            d="M9.5 22.8H22.8C25.9 22.8 28.2 20.5 28.2 17.6C28.2 15 26.3 12.9 23.7 12.5C22.8 8.9 19.5 6.5 15.8 6.5C11.6 6.5 8.1 9.6 7.7 13.7C5.4 14.3 3.8 16.3 3.8 18.6C3.8 21 6.1 22.8 9.5 22.8Z"
            fill={colored ? '#3448C5' : monoFill}
            stroke={colored ? '#5C7CFA' : m1}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M16 20.2V12.2M13.5 14.7L16 12.2L18.5 14.7"
            stroke={colored ? '#F4B400' : m3}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11.3 20.2V15.4M20.7 20.2V15.4"
            stroke={colored ? '#FFFFFF' : m2}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'git-github':
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full" aria-hidden="true">
          <rect
            x="6.4"
            y="6.4"
            width="19.2"
            height="19.2"
            rx="3.2"
            transform="rotate(45 16 16)"
            fill={colored ? '#F05032' : monoFill}
            stroke={colored ? '#F05032' : m1}
            strokeWidth="1.5"
          />
          <path
            d="M12.5 8.2L15.4 11.1M15.4 11.1V20.2M15.4 13.6L20.1 18.3"
            stroke={colored ? '#FFFFFF' : m3}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <circle cx="15.4" cy="11.8" r="2.1" fill={colored ? '#FFFFFF' : m3} />
          <circle cx="15.4" cy="20.4" r="2.1" fill={colored ? '#FFFFFF' : m3} />
          <circle cx="20.2" cy="18.4" r="2.1" fill={colored ? '#FFFFFF' : m3} />
        </svg>
      )

    default:
      return null
  }
}

export function TechLogo({ tech, active = false, isDark = true, className = 'w-10 h-10' }) {
  return (
    <span className={`relative inline-flex items-center justify-center select-none ${className}`}>
      <span
        className={`absolute inset-0 transition-opacity duration-300 ease-out ${
          active ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <LogoGraphic id={tech.id} colored={false} monoColor={tech.monoColor} isDark={isDark} />
      </span>
      <span
        className={`absolute inset-0 transition-opacity duration-300 ease-out ${
          active ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <LogoGraphic id={tech.id} colored={true} monoColor={tech.monoColor} isDark={isDark} />
      </span>
    </span>
  )
}
