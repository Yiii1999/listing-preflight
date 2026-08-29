# product-demo.md — Listing Preflight

## 0. Stitchへの指示

中古・ヴィンテージファッションを海外販売する小規模Shopifyストア向けの、デスクトップWebアプリの高精細UIプロトタイプを作成してください。

- UI言語: 英語
- 画面サイズ: Desktop, 1440px幅を基準
- 画面数: 3画面のみ
- 3画面をクリック可能なプロトタイプとして接続する
- 実データ取得、ログイン、API、データベースは実装しない
- 下記のサンプルデータを最初から表示し、説明なしでもデモできる状態にする
- AIの提案は必ず人間が確認してからFindingに追加する
- 一般的なSaaS管理画面ではなく、品質検査証明書・ファッションの商品タグを連想させるデザインにする

---

## 1. プロダクト定義

**プロダクト名:** Listing Preflight

**一言で:** 中古ファッションの商品ページを公開前に点検し、画像・サイズ・コンディション・日英表記・価格の問題を見つけて、修正レポートを作るAI支援ツール。

**ターゲット:** 日本の中古・ヴィンテージ商品を海外販売する小規模Shopifyストアの運営者。

**Demoで見せる価値:**

1. 商品ページに潜む購入離脱・返品・クレームの原因を短時間で見つける
2. AIが候補を出し、人間が確認するため誤判定をそのまま顧客へ出さない
3. 修正すべき内容を、優先度付きの読みやすいレポートに変換する

**READ-ONLYの約束:** Shopifyへのログイン、アプリのインストール、商品データの変更は行わない。

---

## 2. Demoのコアフロー

`Sample auditを開く → 1商品を点検する → AI suggestionsを確認する → Findingを追加する → Reportを表示する`

Demoの所要時間は2分以内とする。

---

## 3. 画面構成

### Screen 1 — Audit Overview

**目的:** 誰の、何を、どこまで点検しているのかを一目で伝える。

**ヘッダー:**

- Logo: `LISTING PREFLIGHT`
- Subtitle: `Read-only storefront quality audit`
- Badge: `SAMPLE AUDIT`
- Seal: `READ-ONLY · NO STORE ACCESS`

**監査カード:**

- Store: `Archive Atelier Tokyo`
- Store type: `Vintage & pre-owned fashion`
- Market: `Japan → Global`
- Products checked: `3`
- Findings: `6`
- Severity: `2 High · 3 Medium · 1 Low`

**商品一覧:**

1. `1990s Burberry Trench Coat` — `3 findings` — `Needs attention`
2. `Chanel Classic Flap Medium` — `2 findings` — `Needs attention`
3. `Levi's 501 Made in USA` — `1 finding` — `Minor issue`

**主ボタン:** `Review first product`

クリックするとScreen 2へ移動する。

---

### Screen 2 — Product Review Workspace

**目的:** 人間の中古知識とAIの提案を組み合わせて、問題を確認する。

**レイアウト:**

- 左: 3商品のナビゲーション
- 中央: 選択商品の情報とチェックリスト
- 右: 進捗、重要度別件数、AI suggestion panel

**選択中の商品:**

- Product: `1990s Burberry Trench Coat`
- Price: `¥48,000`
- Market: `Global / English listing`
- Link: `View public product page ↗`
- Placeholder image: ベージュのヴィンテージトレンチコート

**固定チェック項目（8項目）:**

1. Product images match the selected variant
2. Visible flaws are shown in close-up photos
3. Condition grade has a clear definition
4. Measurements include shoulder, chest and length
5. JP size includes an international size reference
6. English copy includes every flaw disclosed in Japanese
7. Price and compare-at price are logically valid
8. Product title and image alt text are complete

各項目に `Pass / Issue / N/A` の3ボタンを表示する。

**AI suggestion panel:**

- Title: `AI-assisted review`
- Supporting text: `Suggestions require reviewer confirmation.`
- Button: `Analyze sample listing`

ボタンを押すと、次の3件を表示する。

1. **High** — `Japanese copy mentions 袖口スレ, but the English description does not disclose cuff wear.`
2. **Medium** — `The listing shows size 38, but no international size reference is provided.`
3. **Medium** — `Chest and length measurements are present; shoulder width is missing.`

各提案に `Confirm finding` と `Dismiss` を表示する。`Confirm finding` を押すと確認済み表示になり、右上のFinding件数を1件増やす。

**フッター操作:**

- Secondary: `Back to overview`
- Primary: `Generate report`

`Generate report` を押すとScreen 3へ移動する。

---

### Screen 3 — Preflight Report

**目的:** 店舗運営者が、そのまま修正に使える成果物を見せる。

**視覚:** 品質検査証明書のような一枚のレポート。白〜アイボリーの用紙、細い罫線、文書番号、日付、READ-ONLY印章を使用する。

**レポートヘッダー:**

- `LISTING PREFLIGHT REPORT`
- Store: `Archive Atelier Tokyo`
- Audit ID: `LP-2026-0829-001`
- Products reviewed: `3`
- Findings: `6`
- `2 High · 3 Medium · 1 Low`

**Executive summary:**

`Two issues may directly cause “not as described” complaints: a variant-image mismatch and a condition detail missing from the English description. Fix these before the next campaign.`

**Finding cardの構造:**

- Severity tag: High / Medium / Low
- Product name
- `What we observed`
- `Why it matters`
- `Suggested action`

**代表Finding:**

- High — English description omits cuff wear disclosed in Japanese
- High — Selected color variant does not match the first product image
- Medium — International size reference is missing
- Medium — Shoulder measurement is missing
- Medium — Condition grade has no definition link
- Low — Two product images have no alt text

**操作:**

- Secondary: `Return to audit`
- Primary: `Print / Save as PDF`

---

## 4. ビジュアルデザイン

- Tone: credible, editorial, calm, premium, inspection-oriented
- Background: warm ivory `#F4F0E8`
- Primary text: charcoal `#222222`
- Accent: deep forest green `#1F4A3D`
- High: muted red `#B5483A`
- Medium: amber `#C48728`
- Low: slate blue `#5A6D7C`
- Typography: editorial serif for report headings; clean sans-serif for controls and data
- Border radius: small, 4–8px; avoid overly rounded consumer-app cards
- Severity labels should resemble garment hang tags with a clipped corner
- Use thin rules, document numbers and inspection stamps
- Keep accessibility contrast and visible focus states

---

## 5. Demoで実装するもの

- 3画面のクリック遷移
- 3件の商品サンプル
- 8件の固定チェックルール
- Pass / Issue / N/Aの選択状態
- AI提案3件の表示とConfirm/Dismiss
- Finding件数の更新
- レポートプレビュー
- Print / Save as PDFボタンの見た目

## 6. Demoでは実装しないもの

- Shopifyへの接続
- URLからの自動取得・スクレイピング
- 本物のAI API呼び出し
- ログイン・課金・データベース
- ルール編集画面
- JSONのインポート/エクスポート
- 複数店舗管理
- 実際のPDF生成処理

---

## 7. Demo完成条件

1. 初見の人が10秒以内に「中古商品ページの品質検査ツール」だと理解できる
2. `Review first product → Analyze sample listing → Confirm finding → Generate report` をクリックして進められる
3. AIの出力が自動確定ではなく、人間の確認を必要とすることが画面上で分かる
4. 最終画面に修正可能な具体的Findingが6件表示される
5. 2分以内に一連のデモを完了できる

