-- 日記に毛糸・書籍・道具を紐づけるマイグレーション
-- Supabase SQL Editor で実行してください

ALTER TABLE diary_entries ADD COLUMN IF NOT EXISTS yarn_ids UUID[] DEFAULT '{}';
ALTER TABLE diary_entries ADD COLUMN IF NOT EXISTS book_ids UUID[] DEFAULT '{}';
ALTER TABLE diary_entries ADD COLUMN IF NOT EXISTS tool_ids UUID[] DEFAULT '{}';
