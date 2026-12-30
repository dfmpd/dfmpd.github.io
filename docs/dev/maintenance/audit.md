<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# 文書監査

確認期間: 2026-12-30〜31。対象の元文書は[資料台帳](sources)で追跡します。
このページは差分と未解決事項の記録で、利用手順ではありません。

## 確認した矛盾

| 元の記述 | 確認結果と根拠 | 再編先 |
| --- | --- | --- |
| SETUP・初期Daemon資料ではキュー永続化が未実装 | 現行 `queue.md` と `internal/core/persistence_test.go` は任意保存と停止状態の復元を扱う | 再生とキュー、設定リファレンス |
| CLI初期説明ではNext/PreviousはPlayingのみ | `queue.prepare` と `TestPausedAndStoppedNavigation` はPaused/Stoppedを状態保持で扱う | 再生とキュー |
| MPRIS README前半ではLoop/Shuffle未対応 | `bridge.go` と `modes_test.go` は変更・観測反映を実装 | デスクトップ連携 |
| development-setupでは登録ウィザード未実装 | `setup-flow.md`、CLIヘルプ、Setupテストは対話・インライン登録を扱う | アカウント登録 |
| SDKや利用側READMEでは新SDK未公開 | GitHubにSDK `df96cfdf902a` が存在。今回6利用側を正式pseudo-versionへ固定しreplaceを削除 | 導入・プラグイン開発 |
| Quickshell資料前半ではChapters・資格情報更新APIがない | 同資料後半、`metadata.md`、`credentials.md` と各IPCハンドラーに実装あり | API・Metadataリファレンス |
| Source IDをキューだけが保持する説明 | 現在曲はQueue削除後もIdentityを保持する。`queue.md` と編集テストを確認 | キュー解説・設定変更条件 |
| FileMetadataのGitHubリポジトリ未作成 | 現在はPublicの `dfmpd-metadata-file` が存在 | 資料台帳 |

古いM2/M3や受け入れ記録は、当時の時点を示す履歴です。
現在の状態と混ぜて保証しません。今回のサイト本文は新しく書き、元文書は削除していません。

## 重複の整理

再生の意味は利用者向け解説へ、CLIの一覧はリファレンスへ分けました。
アカウントの実操作は目的別手順、保存トランザクションと復旧条件は元の厳密なSetup契約へリンクします。
各READMEは個別ビルドと入口、TODOは進捗、検証記録は日時と条件の証拠として残します。
サイトへ既存Markdownをそのまま取り込んだものではありません。

## まだ確定できない点

| 項目 | 今の扱い |
| --- | --- |
| 配布版からの一括導入、ディストリ別パッケージ | 配布・更新方式の仕様がない。手順は変更後ソースツリー向けと明記 |
| 互換なCore/SDK/プラグインのリリース組み合わせ | 今回のSDK版は固定したが、安定版の互換ポリシーは未策定 |
| 最低Navidrome版とLyrics拡張の網羅表 | API v1/v2の検出は実装済み。最低対応サーバー版は既存資料で確定できない |
| アカウント編集・削除、スナップショット自動回収 | 未実装。独自の削除手順を推測して追加しない |
| 自動録音照合・優先スコア、別版の同期情報統合 | 将来構想。現行の元ファイル検査とは分ける |
| MA/HA、CD、他OS・モバイル | 構想・未実装を対応済みとして掲載しない |

## 今回の検証

SDK利用側6モジュールを、兄弟SDKのない一時ディレクトリへコピーしました。
すべて `GOWORK=off` の通常テスト・race・vet・buildが成功し、`go list -m` は
公開SDKのModule cacheを指しました。SDK本体の内容は変更していません。

導入ページのTOML3ブロックをそのまま抽出し、実行ファイルパスだけを一時領域へ置き換えて
`dfmpd -check` に成功しました。専用Daemon・私有ソケット・生成した無音WAVと実mpv null出力で、
チュートリアルの追加／選択再生／Pause／Resume／Stop／停止後Startを確認し、終了時のソケット削除も確認しました。
通常の個人Daemon・アカウント・systemd unitは変更していません。

日本語24ページ・英語24ページについて、生成HTMLの言語、内部リンク、見出しアンカー、翻訳先の対応を検査しました。
開発・本番のブラウザでMermaid、テーマ切替、言語切替と320〜1440pxのホーム表示を確認しました。
ビルドと全8リポジトリのREUSE lintが成功しています。Mermaid由来の大きなJSチャンク警告は残ります。

以前の実サーバー・聴感・長期運転を今回の検証へ流用していません。
アカウントの実登録、通常のsystemd導入、別OS、配布版からの新規インストールは今回の再検証に含めていません。
