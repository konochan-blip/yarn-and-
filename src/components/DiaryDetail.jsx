import { useState } from 'react'
import Modal from './Modal'
import { WorkSvgSm, YarnSvgSm, BookSvgSm, ToolSvgSm } from '../lib/svgs'

function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
}

export default function DiaryDetail({ entry, works, yarns, books, tools, onClose, onEdit, onDelete, onOpenWorkDetail, onOpenYarnDetail, onOpenBookDetail, onOpenToolDetail }) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)

  if (!entry) return null

  const linkedWork = works.find((w) => w.id === entry.work_id)
  const linkedYarns = yarns.filter((y) => (entry.yarn_ids || []).includes(y.id))
  const linkedBooks = books.filter((b) => (entry.book_ids || []).includes(b.id))
  const linkedTools = tools.filter((t) => (entry.tool_ids || []).includes(t.id))
  const commentHtml = entry.comment
    ? entry.comment.replace(/(https?:\/\/[^\s]+)/g, (url) => `<a href="${url}" target="_blank" rel="noreferrer" style="color:#8C6272;text-decoration:underline;">${url}</a>`)
    : null

  async function handleDelete() {
    setDeleting(true)
    await onDelete(entry.id)
    setDeleting(false)
    onClose()
  }

  function LinkedRow({ title, items, FallbackSvg, onOpen }) {
    if (items.length === 0) return null
    return (
      <div className="linked-section">
        <div className="linked-title">{title}</div>
        {items.map((item) => (
          <div key={item.id} className="linked-item" onClick={() => { onClose(); onOpen(item) }}>
            <div className="linked-thumb">
              {item.img_url ? <img src={item.img_url} alt="" /> : <FallbackSvg />}
            </div>
            <div>
              <div className="linked-name">{item.name || item.title || '名前なし'}</div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <Modal open={!!entry} onClose={onClose}>
      <div className="modal-title">{formatDate(entry.entry_date)}</div>

      {entry.img_url && (
        <div className="detail-thumb">
          <img src={entry.img_url} alt="" />
        </div>
      )}

      {commentHtml && (
        <div className="detail-row" style={{ flexDirection: 'column', gap: '4px' }}>
          <div style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: 1.8, whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}
            dangerouslySetInnerHTML={{ __html: commentHtml }} />
        </div>
      )}

      {linkedWork && (
        <div className="linked-section">
          <div className="linked-title">紐づけた作品</div>
          <div className="linked-item" onClick={() => { onClose(); onOpenWorkDetail(linkedWork) }}>
            <div className="linked-thumb">
              {linkedWork.img_url ? <img src={linkedWork.img_url} alt="" /> : <WorkSvgSm />}
            </div>
            <div>
              <div className="linked-name">{linkedWork.name || '名前なし'}</div>
            </div>
          </div>
        </div>
      )}

      <LinkedRow title="紐づけた毛糸" items={linkedYarns} FallbackSvg={YarnSvgSm} onOpen={onOpenYarnDetail} />
      <LinkedRow title="紐づけた書籍" items={linkedBooks} FallbackSvg={BookSvgSm} onOpen={onOpenBookDetail} />
      <LinkedRow title="紐づけた道具" items={linkedTools} FallbackSvg={ToolSvgSm} onOpen={onOpenToolDetail} />

      {onDelete && confirmDelete && (
        <div className="delete-confirm">
          <p>本当に削除する？</p>
          <div className="delete-confirm-btns">
            <button onClick={() => setConfirmDelete(false)} style={{ border: '1px solid #DCCDD4', background: '#FDF5F7' }}>やっぱりやめる</button>
            <button onClick={handleDelete} disabled={deleting} style={{ border: '1px solid #9B3A3A', background: '#9B3A3A', color: '#fff' }}>{deleting ? '削除中…' : '削除する'}</button>
          </div>
        </div>
      )}

      <div className="modal-actions">
        {onEdit && <button className="btn" onClick={() => { onClose(); onEdit(entry) }}>編集</button>}
        <button className="btn primary" onClick={onClose}>閉じる</button>
        {onDelete && <button className="btn danger" onClick={() => setConfirmDelete(true)}>削除</button>}
      </div>
    </Modal>
  )
}
