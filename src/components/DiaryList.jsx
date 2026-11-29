function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return `${d.getMonth() + 1}月${d.getDate()}日`
}

export default function DiaryList({ entries, works, onOpenDetail }) {
  const sorted = [...entries].sort((a, b) => {
    const dateDiff = new Date(b.entry_date) - new Date(a.entry_date)
    if (dateDiff !== 0) return dateDiff
    return new Date(b.created_at) - new Date(a.created_at)
  })

  if (entries.length === 0) {
    return (
      <div className="empty">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round">
          <path d="M4 4h12l4 4v12H4z"/>
          <path d="M16 4v4h4"/>
          <path d="M8 11h8"/>
          <path d="M8 15h5"/>
        </svg>
        まだ日記がないよ<br />「＋ 今日の記録」から書いてみてね
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {sorted.map((entry) => {
        const linkedWork = works.find((w) => w.id === entry.work_id)
        return (
          <div key={entry.id} onClick={() => onOpenDetail(entry)}
            style={{ display: 'flex', gap: '12px', padding: '12px', borderRadius: '14px', background: 'var(--surface)', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow)', cursor: 'pointer' }}>
            {entry.img_url && (
              <div style={{ width: '64px', height: '64px', borderRadius: '10px', overflow: 'hidden', flexShrink: 0, background: 'var(--surface-2)' }}>
                <img src={entry.img_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            )}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '12px', color: 'var(--text-tertiary)', marginBottom: '4px' }}>{formatDate(entry.entry_date)}</div>
              {entry.comment && (
                <div style={{ fontSize: '13.5px', color: 'var(--text-primary)', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {entry.comment}
                </div>
              )}
              {linkedWork && (
                <div style={{ marginTop: '6px' }}>
                  <span className="tag work">✦ {linkedWork.name || '作品'}</span>
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
