import { useState, useEffect } from 'react'
import { NOTICES } from '../lib/notices'
import { PersonSvg } from '../lib/svgs'

const STORAGE_KEY = 'notices_last_read'

export default function Header({ profile, onOpenMyPage, onOpenSettings, onSignOut, followNotifications = [], onMarkNotificationsRead, onOpenProfile, onGoHome }) {
  const [open, setOpen] = useState(false)
  const [hasUnread, setHasUnread] = useState(false)

  const unreadFollows = followNotifications.filter((n) => !n.read).length

  useEffect(() => {
    const lastRead = localStorage.getItem(STORAGE_KEY) || ''
    const latest = NOTICES[0]?.date || ''
    setHasUnread(latest > lastRead || unreadFollows > 0)
  }, [unreadFollows])

  function openNotices() {
    setOpen(true)
    const latest = NOTICES[0]?.date || ''
    localStorage.setItem(STORAGE_KEY, latest)
    setHasUnread(false)
    if (onMarkNotificationsRead) onMarkNotificationsRead()
  }

  return (
    <>
      <header className="app-header">
        <div className="header-left">
          <span className="header-eyebrow">A Notebook for Makers</span>
          <div className="app-title">Yarn<b>&amp;</b></div>
        </div>
        <div className="header-btns">
          {/* 日記（ホーム） */}
          {onGoHome && (
            <button
              onClick={onGoHome}
              title="日記"
              style={{
                width: '34px', height: '34px', borderRadius: '50%',
                border: '1.5px solid var(--border)', background: 'var(--accent-light)',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round">
                <path d="M4 4h12l4 4v12H4z"/>
                <path d="M16 4v4h4"/>
                <path d="M8 11h8"/>
                <path d="M8 15h5"/>
              </svg>
            </button>
          )}

          {/* お知らせベル */}
          <button
            onClick={openNotices}
            title="お知らせ"
            style={{
              position: 'relative', width: '34px', height: '34px', borderRadius: '50%',
              border: '1.5px solid var(--border)', background: 'var(--accent-light)',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            {(hasUnread || unreadFollows > 0) && (
              <span style={{
                position: 'absolute', top: '-3px', right: '-3px',
                minWidth: '16px', height: '16px', borderRadius: '99px',
                background: '#E05A5A', border: '1.5px solid var(--bg)',
                fontSize: '9px', color: '#fff', fontWeight: 700,
                display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 3px',
              }}>{unreadFollows > 0 ? unreadFollows : ''}</span>
            )}
          </button>

          {/* マイページ */}
          <button
            onClick={onOpenMyPage}
            title="マイページ"
            style={{
              width: '34px', height: '34px', borderRadius: '50%',
              border: '1.5px solid var(--border)',
              background: profile?.avatar_url ? 'transparent' : 'var(--accent-light)',
              cursor: 'pointer', overflow: 'hidden', padding: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}
          >
            {profile?.avatar_url
              ? <img src={profile.avatar_url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="" />
              : <span style={{ fontFamily: 'var(--font-serif)', fontSize: '15px', fontWeight: 500, color: 'var(--text-secondary)' }}>
                  {profile?.username?.[0]?.toUpperCase() || 'K'}
                </span>
            }
          </button>

          {/* ログアウト */}
          <button className="btn" onClick={onSignOut} title="ログアウト" style={{ padding: '7px 10px' }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
          </button>
        </div>
      </header>

      {/* お知らせシート */}
      {open && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', flexDirection: 'column' }}>
          <div style={{ flex: 1, background: 'rgba(0,0,0,0.35)' }} onClick={() => setOpen(false)} />
          <div style={{ background: 'var(--bg)', borderRadius: '20px 20px 0 0', padding: '0 0 env(safe-area-inset-bottom)', maxHeight: '70vh', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px 12px' }}>
              <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)' }}>お知らせ</span>
              <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', fontSize: '20px', color: 'var(--text-tertiary)', cursor: 'pointer', lineHeight: 1, padding: '4px' }}>×</button>
            </div>
            <div style={{ overflowY: 'auto', flex: 1, paddingBottom: '16px' }}>
              {followNotifications.length > 0 && (
                <>
                  <div style={{ padding: '10px 20px 6px', fontSize: '11px', color: 'var(--text-tertiary)', letterSpacing: '0.06em' }}>フォロー通知</div>
                  {followNotifications.map((n) => (
                    <div key={n.id}
                      onClick={() => { if (n.from_profile && onOpenProfile) { onOpenProfile(n.from_profile); setOpen(false) } }}
                      style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 20px', borderBottom: '1px solid var(--border-light)', cursor: n.from_profile ? 'pointer' : 'default', background: n.read ? 'transparent' : 'var(--accent-light)' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', overflow: 'hidden', background: 'var(--accent-light)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1.5px solid var(--border)' }}>
                        {n.from_profile?.avatar_url ? <img src={n.from_profile.avatar_url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="" /> : <PersonSvg />}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <span style={{ fontSize: '13px', color: 'var(--text-primary)', fontWeight: 500 }}>{n.from_profile?.username || 'ユーザー'}</span>
                        <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}> さんがフォローしました</span>
                        <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', marginTop: '2px' }}>{new Date(n.created_at).toLocaleDateString('ja-JP')}</div>
                      </div>
                    </div>
                  ))}
                  {NOTICES.length > 0 && <div style={{ padding: '10px 20px 6px', fontSize: '11px', color: 'var(--text-tertiary)', letterSpacing: '0.06em' }}>アップデート情報</div>}
                </>
              )}
              {NOTICES.length === 0 && followNotifications.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '32px', fontSize: '13px', color: 'var(--text-tertiary)' }}>お知らせはありません</div>
              ) : NOTICES.map((n, i) => (
                <div key={i} style={{ padding: '14px 20px', borderBottom: '1px solid var(--border-light)' }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', marginBottom: '5px', letterSpacing: '0.04em' }}>{n.date}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-primary)', lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>{n.content}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
