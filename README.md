# remix3-app-basis

プロトタイプ用 Remix (v2.x/experimental) フロントエンドアプリケーションの骨組み。

## フォルダ構成

- `app/` – すべてのクライアント・サーバー共通ソースコード。
  - `routes/` – Remix のルーティングに対応したコンポーネント。
  - `components/` – 共有 UI コンポーネント。
  - `utils/` – 汎用のヘルパーやミドルウェア。`auth/` に認証関連ロジック。
  - `styles/` – CSS やスタイルシート。

- `public/` – 静的アセット (build 出力、画像、favicon など)。

- `msw/` – モックサービスワーカーの設定とハンドラ。

- `tests/` – Vitest を使ったユニット・統合テスト。

- `remix.config.js` – Remix ビルドの設定。
- `tsconfig.json` – TypeScript コンパイラ設定。
- `vitest.config.ts` – テストランナーの構成。

## セットアップ

依存関係は `package.json` に定義している。Remix は現在 2.x 系の安定版を利用しており、このプロトタイプではそれを採用している。インストール後は:

```bash
npm run dev      # 開発サーバー
npm run build    # ビルド
npm run start    # 本番サーバー
npm run test     # テスト実行
``` 

アクセストークンの処理や MSW のモックは `app/utils/auth` と `msw/` にある。

## 目的

- 別バックエンドへの移行を見据えた低依存構成。
- JWT でリンク経由の認証を扱うミドルウェアを実装。
- MSW でフロントエンド→API の流れを検証。
