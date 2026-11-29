import { useState, useEffect, useRef } from 'react'
import Modal from './Modal'
import { WorkSvgSm } from '../lib/svgs'

function todayStr() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export default function DiaryForm({ open, editingEntry, works, imageUsage, onSave, onClose }) {
  const [entryDate, setEntryDate] = useState(todayStr())
  const [comment, setComment] = useState('')
  const [workId, setWorkId] = useState(null)
  const [imgFile, setImgFile] = useState(null)
  const [imgPreview, setImgPreview] = useState(null)
  const [saving, setSaving] = useState(false)
  const imgInputRef = useRef()

  useEffect(() => {
    if (!open) return
    if (editingEntry) {
      setEntryDate(editingEntry.entry_date || todayStr())
      setComment(editingEntry.comment || '')
      setWorkId(editingEntry.work_id || null)
      setImgFile(null)
      setImgPreview(editingEntry.img_url || null)
    } else {
      setEntryDate(todayStr())
      setComment('')
      setWorkId(null)
      setImgFile(null)
      setImgPreview(null)
    }
  }, [open, editingEntry])

  function handleImgChange(e) {
    const file = e.target.files[0]
    if (!file) return
    setImgFile(file)
    const reader = new FileReader()
    reader.onload = (ev) => setImgPreview(ev.target.result)
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  async function handleSave() {
    setSaving(true)
    try {
      const data = { entry_date: entryDate, comment, work_id: workId, img_url: imgPreview || '' }
      if (editingEntry) data.id = editingEntry.id
      await onSave(data, imgFile)
      onClose()
    } finally {
      setSaving(false)
    }
  }

  const sortedWorks = [...(works || [])].sort((a, b) => new Date(b.created_at) - new Date(a.created_at))

  return (
    <Modal open={open} onClose={onClose}>
      <div className="modal-title">{editingEntry ? '日記を編集' : '今日の記録'}</div>

      <div className="field">
        <label>日付</label>
        <input type="date" value={entryDate} onChange={(e) => setEntryDate(e.target.value)} />
      </div>

      <div className="img-preview" onClick={() => imgInputRef.current?.click()}>
        {imgPreview ? <img src={imgPreview} alt="" /> : <div className="img-placeholder-text">タップして写真を選択</div>}
      </div>
      <input ref={imgInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImgChange} />
      {imageUsage && (
        <div style={{ fontSize: '11px', color: imageUsage.used >= imageUsage.limit ? 'var(--danger, #c0392b)' : 'var(--text-tertiary)', marginTop: '-8px', marginBottom: '14px' }}>
          画像 {imageUsage.used}/{imageUsage.limit}枚（無料プラン）
        </div>
      )}

      <div className="field"><label>今日のこと</label><textarea value={comment} placeholder="今日やったこと・感じたことなど" rows={5} onChange={(e) => setComment(e.target.value)} /></div>

      <div className="field">
        <label>作品と紐づける（任意）</label>
        <div className="yarn-select-list">
          {sortedWorks.length === 0 ? (
            <div style={{ fontSize: '13px', color: 'var(--text-tertiary)', padding: '8px' }}>先に作品を登録してね</div>
          ) : sortedWorks.map((w) => (
            <div key={w.id} className={`yarn-select-item${workId === w.id ? ' selected' : ''}`}
              onClick={() => setWorkId(workId === w.id ? null : w.id)}>
              <div className="yarn-select-thumb">{w.img_url ? <img src={w.img_url} alt="" /> : <WorkSvgSm />}</div>
              <span>{w.name || '名前なし'}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="modal-actions">
        <button className="btn" onClick={onClose}>キャンセル</button>
        <button className="btn primary" disabled={saving} onClick={handleSave}>{saving ? '保存中…' : '保存する'}</button>
      </div>
    </Modal>
  )
}
