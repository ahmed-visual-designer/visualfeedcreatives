import React from 'react'

interface IconProps {
  className?: string
  size?: number
  color?: string
}

export function VisualFeedLogo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      {/* Visual Feed Geometric Symbol */}
      <rect x="6" y="6" width="36" height="36" rx="10" fill="#001F60" />
      <path
        d="M16 16L24 32L32 16"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="24" r="4" fill="#FF4D00" />
    </svg>
  )
}

export const VuraLogo = VisualFeedLogo

export function YandexIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" fill={color} />
      {/* Yandex 'Я' Cyrillic letter */}
      <path
        d="M13.8 6.5H11.2C9.4 6.5 8.2 7.7 8.2 9.5C8.2 11 9 12 10.2 12.6L7.8 17.5H9.8L12.1 12.8H13.8V17.5H15.6V6.5H13.8ZM13.8 11.2H11.3C10.3 11.2 9.8 10.5 9.8 9.6C9.8 8.6 10.4 8 11.3 8H13.8V11.2Z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

export function BehanceIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M22 7H16V8.5H22V7ZM7.5 12.5C8.8 12.5 9.8 11.6 9.8 10.3C9.8 9.2 9 8.5 7.8 8.5H3V16.5H8C9.3 16.5 10.3 15.5 10.3 14.1C10.3 13.2 9.7 12.6 8.7 12.5C9.7 12.4 10.3 11.8 10.3 10.8C10.3 9.4 9.1 8.5 7.5 8.5H4.8V11.2H7.5C8 11.2 8.3 11.5 8.3 11.9C8.3 12.3 8 12.5 7.5 12.5ZM4.8 10.1V9.7H7.4C7.8 9.7 8.1 9.9 8.1 10.3C8.1 10.7 7.8 10.9 7.4 10.9H4.8V10.1ZM4.8 15.3V13.7H7.7C8.2 13.7 8.6 14 8.6 14.5C8.6 15 8.2 15.3 7.7 15.3H4.8ZM18.8 10.5C16.4 10.5 14.6 12.1 14.6 14.5C14.6 16.9 16.4 18.5 18.9 18.5C20.7 18.5 22 17.5 22.5 16.1H20.7C20.4 16.8 19.7 17.2 18.9 17.2C17.6 17.2 16.6 16.2 16.4 14.9H22.7C22.8 14.7 22.8 14.5 22.8 14.3C22.8 12.1 21.1 10.5 18.8 10.5ZM16.4 13.6C16.7 12.4 17.6 11.7 18.8 11.7C19.9 11.7 20.8 12.4 21 13.6H16.4Z"
        fill={color}
      />
    </svg>
  )
}

export function PinterestIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2C6.48 2 2 6.48 2 12C2 16.24 4.64 19.86 8.38 21.28C8.29 20.49 8.22 19.26 8.42 18.39C8.6 17.6 9.58 13.46 9.58 13.46C9.58 13.46 9.28 12.86 9.28 11.97C9.28 10.58 10.09 9.54 11.1 9.54C11.96 9.54 12.37 10.18 12.37 10.96C12.37 11.82 11.82 13.12 11.53 14.33C11.29 15.34 12.04 16.16 13.03 16.16C14.82 16.16 16.2 14.27 16.2 11.55C16.2 9.14 14.47 7.45 12.01 7.45C9.15 7.45 7.49 9.59 7.49 11.75C7.49 12.61 7.82 13.54 8.23 14.04C8.31 14.14 8.32 14.22 8.3 14.32C8.22 14.64 8.04 15.39 8 15.54C7.94 15.74 7.81 15.79 7.6 15.69C6.23 15.05 5.34 13.05 5.34 11.71C5.34 8.57 7.62 5.72 12.24 5.72C15.95 5.72 18.84 8.36 18.84 11.83C18.84 15.51 16.52 18.47 13.3 18.47C12.22 18.47 11.2 17.91 10.85 17.25L10.18 19.82C9.93 20.76 9.26 21.94 8.81 22.67C9.84 22.89 10.91 23 12 23C17.52 23 22 18.52 22 13C22 7.48 17.52 2 12 2Z"
        fill={color}
      />
    </svg>
  )
}

export function DribbbleIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 3.8C14.07 3.8 15.97 4.54 17.47 5.78C16.89 7.22 15.39 9.87 12.39 10.96C11.11 8.28 9.61 5.99 8.88 4.97C9.83 4.23 10.87 3.8 12 3.8ZM7.44 5.86C8.2 6.94 9.69 9.24 10.93 11.95C7.39 13.06 4.19 13.04 3.84 13.04C4.1 9.87 5.51 7.12 7.44 5.86ZM3.8 14.84C4.46 14.84 8.1 14.82 11.91 13.51C12.72 15.65 13.38 17.84 13.8 19.78C13.22 19.92 12.62 20 12 20C8.17 20 4.95 17.82 3.8 14.84ZM15.42 19.08C15.02 17.3 14.41 15.27 13.65 13.27C16.88 12.11 19.64 13.68 20.08 13.97C19.29 16.32 17.6 18.23 15.42 19.08ZM20.17 12.18C19.53 11.75 16.37 9.87 13.03 11.13C16.14 9.94 17.75 7.22 18.23 6.35C19.46 7.82 20.2 9.69 20.17 12.18Z"
        fill={color}
      />
    </svg>
  )
}

export function CosmosIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.5" fill={color} />
      <path d="M12 3V7M12 17V21M3 12H7M17 12H21" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function LapaIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="3" y="4" width="18" height="16" rx="4" stroke={color} strokeWidth="1.8" />
      <path d="M7 10H17M7 14H13" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="16.5" cy="14" r="1.5" fill={color} />
    </svg>
  )
}

export function ShutterstockIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" stroke={color} strokeWidth="1.8" />
      <path
        d="M8.5 7.5H12V10.5H9.5C8.95 10.5 8.5 10.95 8.5 11.5V13H6.5V11C6.5 9.07 8.07 7.5 10 7.5H12V9.5M15.5 16.5H12V13.5H14.5C15.05 13.5 15.5 13.05 15.5 12.5V11H17.5V13C17.5 14.93 15.93 16.5 14 16.5H12V14.5"
        fill={color}
      />
    </svg>
  )
}

export function FilmGrabIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke={color} strokeWidth="1.8" />
      <path d="M7 5V19M17 5V19M3 9H7M17 9H21M3 15H7M17 15H21" stroke={color} strokeWidth="1.8" />
      <polygon points="10,9.5 15,12 10,14.5" fill={color} />
    </svg>
  )
}

export function FramesetIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M4 8V5H7M17 5H20V8M20 16V19H17M7 19H4V16" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="8" y="8" width="8" height="8" rx="1.5" stroke={color} strokeWidth="1.6" />
    </svg>
  )
}

export function SaveeIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" />
      <path
        d="M15.5 9.5C15.5 8.4 14.6 7.5 13.5 7.5H10.5C9.4 7.5 8.5 8.4 8.5 9.5C8.5 10.6 9.4 11.5 10.5 11.5H13.5C14.6 11.5 15.5 12.4 15.5 13.5C15.5 14.6 14.6 15.5 13.5 15.5H10.5C9.4 15.5 8.5 14.6 8.5 13.5"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function AdsOfTheWorldIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" />
      <ellipse cx="12" cy="12" rx="4" ry="9" stroke={color} strokeWidth="1.5" />
      <path d="M3 12H21M4.5 7H19.5M4.5 17H19.5" stroke={color} strokeWidth="1.5" />
    </svg>
  )
}

export function TheInspirationIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2L14.4 7.6L20 8.4L16 12.4L17 18L12 15.2L7 18L8 12.4L4 8.4L9.6 7.6L12 2Z"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  )
}

export function GraphisIcon({ size = 24, color = 'currentColor' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="4" stroke={color} strokeWidth="1.8" />
      <path
        d="M16 9C15.2 7.8 13.8 7 12 7C9.2 7 7 9.2 7 12C7 14.8 9.2 17 12 17C14.5 17 16.5 15.2 16.8 13H12V11H19V12C19 15.9 15.9 19 12 19C8.1 19 5 15.9 5 12C5 8.1 8.1 5 12 5C14.5 5 16.7 6.3 18 8.2L16 9Z"
        fill={color}
      />
    </svg>
  )
}

export function getPlatformIcon(id: string, size = 24, color?: string) {
  switch (id) {
    case 'yandex':
      return <YandexIcon size={size} color={color || '#FC3F1D'} />
    case 'behance':
      return <BehanceIcon size={size} color={color || '#1769FF'} />
    case 'pinterest':
      return <PinterestIcon size={size} color={color || '#E60023'} />
    case 'dribbble':
      return <DribbbleIcon size={size} color={color || '#EA4C89'} />
    case 'cosmos':
      return <CosmosIcon size={size} color={color || '#9333EA'} />
    case 'lapa':
      return <LapaIcon size={size} color={color || '#FF6B35'} />
    case 'shutterstock':
      return <ShutterstockIcon size={size} color={color || '#EE2222'} />
    case 'filmgrab':
      return <FilmGrabIcon size={size} color={color || '#F59E0B'} />
    case 'frameset':
      return <FramesetIcon size={size} color={color || '#10B981'} />
    case 'savee':
      return <SaveeIcon size={size} color={color || '#3B82F6'} />
    case 'adsoftheworld':
      return <AdsOfTheWorldIcon size={size} color={color || '#F97316'} />
    case 'theinspiration':
      return <TheInspirationIcon size={size} color={color || '#EC4899'} />
    case 'graphis':
      return <GraphisIcon size={size} color={color || '#6366F1'} />
    default:
      return <span style={{ fontSize: `${size * 0.75}px` }}>✦</span>
  }
}
