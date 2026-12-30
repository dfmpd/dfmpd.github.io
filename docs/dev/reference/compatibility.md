<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# 対応範囲と検証の読み方

このページは、現在使える機能と構想を区別するための参照表です。
過去のTODOにある未完了チェックだけで、現在の対応可否を判断しないでください。

| 項目 | 現在の範囲 |
| --- | --- |
| OS | Linux。ほかのOSのプロセス監督・資格情報バックエンドは未実装 |
| Source | 組み込みLocal、Navidrome、明示URLのyt-dlp |
| Playback | 独立mpvプラグイン。音声・通常動画・選択式mpvpaper |
| Queue | 編集・重複登録・Loop/Shuffle・自然終了送り・任意の永続化 |
| Navidrome | 複数インスタンス、検索、階層閲覧、Playlist読み取り、情報取得 |
| Metadata | Source優先と元FLAC検査による補完。自動的な録音照合ではない |
| Player | CLI、MPRIS。Quickshell用の契約はあるがUIはこのプロジェクトでは未実装 |
| 設定 | TOML Bootstrap、独立ConfigLang、アカウント新規登録、明示Reload |
| 未実装 | 汎用プラグイン自動探索・インストール・ホットリロード、GUI設定管理、MA/HA、CD Source |

SDKは `v0.0.0-20261230133754-df96cfdf902a` を公開依存として使います。
これは安定APIを保証するタグではありません。利用側のgo.modもこの版に固定しています。
古い利用側コミットには兄弟SDKへのreplaceが残っています。

## 実行済み記録と今回の検証を分ける

[従来の検証記録](https://github.com/dfmpd/dfmpd/blob/main/docs/daily-use-validation.md)には、
実Navidrome・mpv・元FLACチャプター・実YouTube・Secret Serviceの専用項目・
一時systemd unitなどの実行結果があります。今回の文書編集でそれらすべてを再実行した意味ではありません。

null出力、private D-Bus、fixture、通常デスクトップでの聴取・ログイン・Discord表示は別の確認です。
一つの実アカウントを複数インスタンスにした試験を、異なる実サーバー・アカウントの確認済みとは扱いません。
最新の確認範囲は[文書監査](../maintenance/audit)に記録します。
