'use client'

import React, { useState } from 'react'

interface IconProps {
  className?: string
  size?: number
  color?: string
}

export function VisualFeedLogo({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="vf-navy-grad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#061245" />
          <stop offset="100%" stopColor="#00227C" />
        </linearGradient>
        <linearGradient id="vf-orange-grad" x1="14" y1="14" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FD4900" />
          <stop offset="100%" stopColor="#FD6D1A" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="42" height="42" rx="13" fill="url(#vf-navy-grad)" />
      <rect
        x="3.75"
        y="3.75"
        width="40.5"
        height="40.5"
        rx="12.25"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1.5"
      />
      <circle cx="24" cy="24" r="11.5" stroke="rgba(255,255,255,0.22)" strokeWidth="1.6" />
      <path
        d="M14.5 18.5C17.2 14.2 22.8 12.6 27.6 14.6M33.5 29.5C30.8 33.8 25.2 35.4 20.4 33.4"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M15.5 28L24 24L32.5 20"
        stroke="url(#vf-orange-grad)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M24 17.5L25.8 22.2L30.5 24L25.8 25.8L24 30.5L22.2 25.8L17.5 24L22.2 22.2L24 17.5Z"
        fill="url(#vf-orange-grad)"
      />
      <circle cx="15.5" cy="28" r="2.3" fill="#FFFFFF" stroke="#FD4900" strokeWidth="1.2" />
      <circle cx="32.5" cy="20" r="2.3" fill="#FFFFFF" stroke="#FD4900" strokeWidth="1.2" />
    </svg>
  )
}

export function ShutterstockIcon({ size = 24, color = '#EE2222' }: IconProps) {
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

export function BehanceIcon({ size = 24, color = '#1769FF' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M22 7H16V8.5H22V7ZM7.5 12.5C8.8 12.5 9.8 11.6 9.8 10.3C9.8 9.2 9 8.5 7.8 8.5H3V16.5H8C9.3 16.5 10.3 15.5 10.3 14.1C10.3 13.2 9.7 12.6 8.7 12.5C9.7 12.4 10.3 11.8 10.3 10.8C10.3 9.4 9.1 8.5 7.5 8.5H4.8V11.2H7.5C8 11.2 8.3 11.5 8.3 11.9C8.3 12.3 8 12.5 7.5 12.5ZM4.8 10.1V9.7H7.4C7.8 9.7 8.1 9.9 8.1 10.3C8.1 10.7 7.8 10.9 7.4 10.9H4.8V10.1ZM4.8 15.3V13.7H7.7C8.2 13.7 8.6 14 8.6 14.5C8.6 15 8.2 15.3 7.7 15.3H4.8ZM18.8 10.5C16.4 10.5 14.6 12.1 14.6 14.5C14.6 16.9 16.4 18.5 18.9 18.5C20.7 18.5 22 17.5 22.5 16.1H20.7C20.4 16.8 19.7 17.2 18.9 17.2C17.6 17.2 16.6 16.2 16.4 14.9H22.7C22.8 14.7 22.8 14.5 22.8 14.3C22.8 12.1 21.1 10.5 18.8 10.5ZM16.4 13.6C16.7 12.4 17.6 11.7 18.8 11.7C19.9 11.7 20.8 12.4 21 13.6H16.4Z"
        fill={color}
      />
    </svg>
  )
}

export function PinterestIcon({ size = 24, color = '#E60023' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2C6.48 2 2 6.48 2 12C2 16.24 4.64 19.86 8.38 21.28C8.29 20.49 8.22 19.26 8.42 18.39C8.6 17.6 9.58 13.46 9.58 13.46C9.58 13.46 9.28 12.86 9.28 11.97C9.28 10.58 10.09 9.54 11.1 9.54C11.96 9.54 12.37 10.18 12.37 10.96C12.37 11.82 11.82 13.12 11.53 14.33C11.29 15.34 12.04 16.16 13.03 16.16C14.82 16.16 16.2 14.27 16.2 11.55C16.2 9.14 14.47 7.45 12.01 7.45C9.15 7.45 7.49 9.59 7.49 11.75C7.49 12.61 7.82 13.54 8.23 14.04C8.31 14.14 8.32 14.22 8.3 14.32C8.22 14.64 8.04 15.39 8 15.54C7.94 15.74 7.81 15.79 7.6 15.69C6.23 15.05 5.34 13.05 5.34 11.71C5.34 8.57 7.62 5.72 12.24 5.72C15.95 5.72 18.84 8.36 18.84 11.83C18.84 15.51 16.52 18.47 13.3 18.47C12.22 18.47 11.2 17.91 10.85 17.25L10.18 19.82C9.93 20.76 9.26 21.94 8.81 22.67C9.84 22.89 10.91 23 12 23C17.52 23 22 18.52 22 13C22 7.48 17.52 2 12 2Z"
        fill={color}
      />
    </svg>
  )
}

export function DribbbleIcon({ size = 24, color = '#EA4C89' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 3.8C14.07 3.8 15.97 4.54 17.47 5.78C16.89 7.22 15.39 9.87 12.39 10.96C11.11 8.28 9.61 5.99 8.88 4.97C9.83 4.23 10.87 3.8 12 3.8ZM7.44 5.86C8.2 6.94 9.69 9.24 10.93 11.95C7.39 13.06 4.19 13.04 3.84 13.04C4.1 9.87 5.51 7.12 7.44 5.86ZM3.8 14.84C4.46 14.84 8.1 14.82 11.91 13.51C12.72 15.65 13.38 17.84 13.8 19.78C13.22 19.92 12.62 20 12 20C8.17 20 4.95 17.82 3.8 14.84ZM15.42 19.08C15.02 17.3 14.41 15.27 13.65 13.27C16.88 12.11 19.64 13.68 20.08 13.97C19.29 16.32 17.6 18.23 15.42 19.08ZM20.17 12.18C19.53 11.75 16.37 9.87 13.03 11.13C16.14 9.94 17.75 7.22 18.23 6.35C19.46 7.82 20.2 9.69 20.17 12.18Z"
        fill={color}
      />
    </svg>
  )
}

export function YandexIcon({ size = 24, color = '#FC3F1D' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" fill={color} />
      <path
        d="M13.8 6.5H11.2C9.4 6.5 8.2 7.7 8.2 9.5C8.2 11 9 12 10.2 12.6L7.8 17.5H9.8L12.1 12.8H13.8V17.5H15.6V6.5H13.8ZM13.8 11.2H11.3C10.3 11.2 9.8 10.5 9.8 9.6C9.8 8.6 10.4 8 11.3 8H13.8V11.2Z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

function MonogramFallback({ name, color = '#061245', size = 22 }: { name: string; color?: string; size?: number }) {
  const letters = name
    .replace(/\(.*?\)/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('')

  return (
    <span
      style={{
        fontFamily: 'Space Grotesk, sans-serif',
        fontSize: `${Math.max(10, Math.round(size * 0.56))}px`,
        fontWeight: 800,
        letterSpacing: '-0.03em',
        color,
        lineHeight: 1,
      }}
    >
      {letters || '✦'}
    </span>
  )
}

function getDomainFromUrl(rawUrl?: string): string {
  if (!rawUrl) return ''
  try {
    return new URL(rawUrl).hostname.replace(/^www\./, '')
  } catch {
    return rawUrl.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0] || ''
  }
}

export function PlatformLogo({
  id,
  name,
  domain,
  homeUrl,
  size = 24,
  color = '#061245',
}: {
  id: string
  name: string
  domain?: string
  homeUrl?: string
  size?: number
  color?: string
}) {
  const [imgFailed, setImgFailed] = useState(false)
  const resolvedDomain = domain || getDomainFromUrl(homeUrl)

  if (!imgFailed && resolvedDomain) {
    const faviconSrc = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(resolvedDomain)}&sz=64`
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={faviconSrc}
        alt={`${name} logo`}
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        style={{
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: '6px',
          objectFit: 'contain',
          display: 'block',
        }}
      />
    )
  }

  switch (id) {
    case 'behance':
      return <BehanceIcon size={size} color={color} />
    case 'pinterest':
      return <PinterestIcon size={size} color={color} />
    case 'dribbble':
      return <DribbbleIcon size={size} color={color} />
    case 'yandex':
      return <YandexIcon size={size} color={color} />
    case 'shutterstock':
      return <ShutterstockIcon size={size} color={color} />
    default:
      return <MonogramFallback name={name} color={color} size={size} />
  }
}

export function getPlatformIcon(id: string, size = 22, color?: string) {
  return <PlatformLogo id={id} name={id} size={size} color={color} />
}
