-- 日記機能追加マイグレーション
-- Supabase SQL Editor で実行してください

CREATE TABLE diary_entries (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  entry_date DATE        NOT NULL DEFAULT CURRENT_DATE,
  img_url    TEXT        DEFAULT '',
  comment    TEXT        DEFAULT '',
  work_id    UUID        REFERENCES works(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE diary_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "own_diary_entries" ON diary_entries FOR ALL
  USING  (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
