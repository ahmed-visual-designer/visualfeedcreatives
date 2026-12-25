'use client'

import React, { useState, useEffect } from 'react'
import {
  getSyncEmail,
  setSyncEmail,
  clearSyncEmail,
  syncBoardsWithServer,
  normalizeSyncEmail,
} from '@/lib/boardStore'

interface SyncSpaceWidgetProps {
  onSynced?: () => void
  compact?: boolean
}

export default function SyncSpaceWidget({ onSynced, compact = false }: SyncSpaceWidgetProps) {
  const [emailInput, setEmailInput] = useState('')
  const [activeEmail, setActiveEmail] = useState('')
  const [syncing, setSyncing] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')
  const [statusTone, setStatusTone] = useState<'success' | 'info' | 'warn'>('info')

  useEffect(() => {
    let mounted = true
    Promise.resolve().then(() => {
      if (!mounted) return
      const saved = getSyncEmail()
      if (saved) {
        setActiveEmail(saved)
        setEmailInput(saved)
        syncBoardsWithServer(saved).then((res) => {
          if (mounted && res.synced) {
            onSynced?.()
          }
        })
      }
    })
    return () => {
      mounted = false
    }
  }, [onSynced])

  async function handleSyncSubmit(e: React.FormEvent) {
    e.preventDefault()
    const clean = normalizeSyncEmail(emailInput)
    if (!clean) return

    setSyncing(true)
    setStatusMessage('')
    setSyncEmail(clean)
    setActiveEmail(clean)

    const res = await syncBoardsWithServer(clean)
    setSyncing(false)

    if (res.error) {
      setStatusTone('warn')
      setStatusMessage(`Local mode active (${res.error})`)
    } else if (!res.configured) {
      setStatusTone('info')
      setStatusMessage(`Space "${clean}" saved locally. Add Supabase keys + SQL migration to sync across Mac & Mobile.`)
    } else if (res.synced) {
      setStatusTone('success')
      setStatusMessage(`Synced ${res.boards.length} board(s) for ${clean}`)
      onSynced?.()
    }
  }

  function handleDisconnect() {
    clearSyncEmail()
    setActiveEmail('')
    setEmailInput('')
    setStatusMessage('Disconnected cloud sync handle (local boards kept safe).')
    setStatusTone('info')
  }

  if (compact) {
    return (
      <div
        className="liquid-pill"
        style={{
          padding: '6px 14px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '12px',
          fontWeight: 600,
          color: '#0B1B4D',
        }}
      >
        <span
          style={{
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            background: activeEmail ? '#10B981' : '#FD4900',
          }}
        />
        <span>{activeEmail ? `Synced: ${activeEmail}` : 'Local Space (Sync available on Dashboard)'}</span>
      </div>
    )
  }

  return (
    <div
      className="glass-card"
      style={{
        padding: '20px 24px',
        marginBottom: '26px',
        background: 'rgba(255, 255, 255, 0.72)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
        }}
      >
        <div style={{ flex: '1 1 280px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
            <span style={{ fontSize: '15px', fontWeight: 800, color: '#0B1B4D' }}>
              ☁️ Sync Moodboards Across Devices
            </span>
            {activeEmail && (
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  color: '#047857',
                  background: 'rgba(16, 185, 129, 0.12)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  padding: '2px 10px',
                  borderRadius: 'var(--radius-full)',
                }}
              >
                ✓ Connected: {activeEmail}
              </span>
            )}
          </div>
          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            Use your Gmail or any unique handle you remember — no password required. Enter the same one on your phone or Mac to sync your boards.
          </p>
        </div>

        <form
          onSubmit={handleSyncSubmit}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            flexWrap: 'wrap',
            flex: '1 1 360px',
            justifyContent: 'flex-end',
          }}
        >
          <input
            type="text"
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            placeholder="Enter your Gmail or any custom ID — no password needed"
            className="input-glass"
            style={{ flex: 1, minWidth: '230px', padding: '10px 14px', fontSize: '13px' }}
          />
          <button
            type="submit"
            disabled={syncing || !emailInput.trim()}
            className="btn-primary"
            style={{ padding: '10px 18px', fontSize: '13px' }}
          >
            {syncing ? 'Syncing...' : 'Sync Space'}
          </button>
          {activeEmail && (
            <button
              type="button"
              onClick={handleDisconnect}
              className="btn-ghost"
              style={{ fontSize: '12px', padding: '8px 10px' }}
              title="Disconnect this sync ID"
            >
              Switch
            </button>
          )}
        </form>
      </div>

      {statusMessage && (
        <div
          style={{
            marginTop: '10px',
            fontSize: '12px',
            fontWeight: 600,
            color:
              statusTone === 'success'
                ? '#047857'
                : statusTone === 'warn'
                  ? '#b45309'
                  : '#0B1B4D',
          }}
        >
          {statusMessage}
        </div>
      )}
    </div>
  )
}
