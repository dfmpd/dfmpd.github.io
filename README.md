<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# DFMPD docs

VitePress製の文書サイト。使い方はGet Started、開発資料はStart Development、エージェント向けの手順はFor Agentsに置く。

## 開発

Node.js 22以上とnpmが必要。

```sh
npm ci
npm run docs:dev
```

開発サーバーは `127.0.0.1` で待ち受ける。

```sh
npm run docs:build
npm run docs:preview
reuse --no-multiprocessing lint
```

## 構成

- `docs/users/`: 最初の再生チュートリアル、導入・登録・日常操作、CLI参照、再生の解説
- `docs/dev/`: アーキテクチャ解説、開発の手順、契約リファレンス、資料台帳・監査
- `docs/ai/`: 変更対象別の調査・検証先への索引
- `docs/.vitepress/config.mts`: サイト設定

日本語は `/`、英語は `/en/`。ナビと検索は言語別に設定する。
翻訳は同じ相対パスに置き、言語切り替え先を揃える。
人向け本文はDiátaxisとMDNの執筆指針に沿って再編する。
詳しい編集ルールは `docs/dev/maintenance/writing.md`、出典と確認済み差分は同じディレクトリの `sources.md` / `audit.md` を参照。
厳密な型・ワイヤ契約・開発履歴は各リポジトリへ残す。
出力先は `docs/.vitepress/dist/`。配信先は `dfmpd.github.io` のルートを想定する。
自動デプロイは未設定。

## Mermaid

Markdownの `mermaid` コードブロックで図を書く。日本語・英語の開発ページに構成図を掲載している。
図には `accTitle` と `accDescr` を付け、要点を本文にも書く。
ブラウザで描画するため、確認にはプレビューを使う。HTMLとクリック操作は無効にしている。

## ライセンス

- サイト実装・コード例: [AGPL-3.0-or-later](LICENSES/AGPL-3.0-or-later.txt)
- 文書（このREADME、`docs/`・`content/` の文章）: [CC BY-SA 4.0](LICENSES/CC-BY-SA-4.0.txt)
- 第三者のコード・素材: 個別のライセンスに従う。

実装コードにはAGPLのSPDX表示を付ける。ファイルごとの適用範囲は `REUSE.toml` を参照。
