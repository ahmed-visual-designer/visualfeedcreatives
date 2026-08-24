import Link from 'next/link'
import { PLATFORMS } from '@/lib/constants'
import { getPlatformIcon } from '@/components/PlatformIcons'
import Footer from '@/components/Footer'

export default function HomePage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <main
        style={{
          flex: 1,
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px 24px 60px',
        }}
      >
        <div style={{ textAlign: 'center', maxWidth: '780px', animation: 'fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}>
          {/* Brand Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 16px',
              background: 'rgba(255, 77, 0, 0.12)',
              border: '1px solid rgba(255, 77, 0, 0.3)',
              borderRadius: 'var(--radius-full)',
              fontSize: '12px',
              fontWeight: 700,
              color: '#ff6b2b',
              marginBottom: '28px',
              boxShadow: '0 4px 20px rgba(255, 77, 0, 0.2)',
            }}
          >
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ff4d00', boxShadow: '0 0 8px #ff4d00' }} />
            VISUAL FEED CREATIVE RESEARCH SUITE
          </div>

          {/* Headline */}
          <h1
            style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 'clamp(38px, 6vw, 68px)',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              marginBottom: '24px',
            }}
          >
            Next-Gen Visual Research,{' '}
            <span className="gradient-orange">Accelerated.</span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(16px, 2vw, 19px)',
              color: 'var(--text-secondary)',
              lineHeight: 1.65,
              marginBottom: '40px',
              maxWidth: '660px',
              margin: '0 auto 40px',
            }}
          >
            Generate precision design keywords, explore 12 world-class visual engines instantly without sign-in barriers, and assemble curated mood boards in one seamless space.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '60px' }}>
            <Link href="/search" className="btn-primary" style={{ padding: '14px 34px', fontSize: '15px' }}>
              ✦ Launch AI Search
            </Link>
            <Link href="/dashboard" className="btn-secondary" style={{ padding: '14px 30px', fontSize: '15px' }}>
              Open Mood Boards
            </Link>
          </div>

          {/* 12 Platforms Glass Strip */}
          <div
            className="glass-card"
            style={{
              padding: '20px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '12px',
              maxWidth: '740px',
              margin: '0 auto',
            }}
          >
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginRight: '4px' }}>
              Supported Platforms:
            </span>
            {PLATFORMS.map((p) => (
              <div
                key={p.id}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '5px 12px',
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '12px',
                  fontWeight: 500,
                  color: 'var(--text-secondary)',
                }}
              >
                {getPlatformIcon(p.id, 14, p.color)}
                <span>{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
