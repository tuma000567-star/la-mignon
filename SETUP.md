# ラ・ミニョン LP — Claude Codeセットアップ手順

## 📁 プロジェクト構成

```
salon-lp/
├── src/
│   ├── components/
│   │   ├── Header.jsx / .css      ← スクロール追従ヘッダー
│   │   ├── BottomBar.jsx          ← 常時表示ボトムバー（電話・LINE・予約）
│   │   ├── LineFloat.css          ← BottomBarのCSS
│   │   └── ReservationForm.jsx/.css ← 予約フォーム（Supabase保存）
│   ├── pages/
│   │   ├── LandingPage.jsx/.css   ← メインLP（全セクション）
│   ├── lib/
│   │   └── supabase.js            ← Supabaseクライアント
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── .env.example
└── supabase_migration.sql
```

---

## 🚀 ステップ1: 依存インストール

```bash
cd salon-lp
npm install
```

---

## 🗄️ ステップ2: Supabaseテーブル作成

Supabase Dashboard → SQL Editor で `supabase_migration.sql` を実行：

```sql
-- reservationsテーブル
create table if not exists public.reservations (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now(),
  name text not null,
  email text not null,
  phone text,
  date1 date,
  time1 text,
  date2 date,
  time2 text,
  message text,
  status text default 'pending' check (status in ('pending', 'confirmed', 'cancelled'))
);

alter table public.reservations enable row level security;

create policy "anon can insert" on public.reservations
  for insert to anon with check (true);

create policy "auth full access" on public.reservations
  for all to authenticated using (true) with check (true);
```

---

## ⚙️ ステップ3: 環境変数設定

`.env.example` をコピーして `.env` を作成：

```bash
cp .env.example .env
```

`.env` を編集：

```
VITE_SUPABASE_URL=https://txibrlmohcfbiwqwemit.supabase.co   ← 既存プロジェクトURL
VITE_SUPABASE_ANON_KEY=eyJhbGc...                            ← Anon Key
VITE_LINE_URL=https://page.line.me/986reqmw
VITE_PHONE=043-377-0286
```

> Supabase URL/Anon Key: Dashboard → Settings → API

---

## 🔧 ステップ4: ローカル確認

```bash
npm run dev
```

http://localhost:5173 で確認。

---

## ☁️ ステップ5: Vercelデプロイ

```bash
npm run build
```

または Vercel CLIで：

```bash
npm i -g vercel
vercel
```

Vercelの環境変数に `.env` と同じ値を設定：
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_LINE_URL`
- `VITE_PHONE`

### vercel.json（SPAルーティング用）
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## 📸 画像差し替え

LandingPage.jsx の `staff-photo-placeholder` は現在テキスト表示。
実際の写真に変える場合：

```jsx
// src/pages/LandingPage.jsx のスタッフセクションを変更
<div className="staff-photo-box">
  <img src="/staff.jpg" alt="種村 和代" className="staff-photo" />
</div>
```

CSS:
```css
.staff-photo {
  width: 200px;
  height: 260px;
  object-fit: cover;
}
```

---

## 🛠️ カスタマイズポイント

`src/pages/LandingPage.jsx` の先頭にある `SALON` オブジェクトを編集するだけでOK：

- サロン名・キャッチコピー
- お悩みリスト
- 成功実例（人数・内容）
- キャンペーン内容・価格
- スタッフ情報
- 店舗情報・地図座標

---

## 📊 予約管理

Supabase Dashboard → Table Editor → `reservations` テーブルで全予約を確認・管理できます。

`status` カラム：
- `pending` ← 新規申込
- `confirmed` ← 確認済み
- `cancelled` ← キャンセル

---

## 📌 注意事項

- LINE URLは `.env` の `VITE_LINE_URL` で管理
- BottomBarは全ページで常時表示（`position: fixed; bottom: 0`）
- ページコンテンツはボトムバー分（56px）下に余白あり
