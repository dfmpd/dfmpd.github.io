<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# 資料台帳

コードを持つ7リポジトリの追跡済みMarkdown全31件と、共通ルートの3件を対象にしました。
既存サイトはREADMEと日英の各入口ページで、入口を残して内容を再編しています。
ライセンス本文は改変せず保持し、操作説明とは分けます。

元文書へのリンクは編集前のコミットに固定しています。
この基点の上に今回の依存更新・文書修正を加えています。
対応先は本文を書き直した場所、または詳細を参照する場所です。
元文書の全記述が現行仕様である、将来目標も実装済みである、という意味ではありません。

## リポジトリの資料

| 元文書 | 再編先・扱い |
| --- | --- |
| [Core/AGENTS/TODO.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/AGENTS/TODO.md) | [対応範囲・監査](/dev/maintenance/audit)。作業履歴は元文書に残す |
| [Core/README.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/README.md) | [Get Started](/users/) |
| [Core/cmd/dfmpc/README.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/cmd/dfmpc/README.md) | [CLIリファレンス](/users/reference/commands) |
| [Core/cmd/dfmpd/README.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/cmd/dfmpd/README.md) | [クライアントAPIリファレンス](/dev/reference/client-api) |
| [Core/docs/configuration.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/configuration.md) | [設定リファレンス](/dev/reference/configuration) |
| [Core/docs/connector.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/connector.md) | [検索から再生までの責務](/dev/explanation/architecture) |
| [Core/docs/credentials.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/credentials.md) | [Navidromeを登録・切り替える](/users/how-to/accounts) |
| [Core/docs/daily-use-validation.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/daily-use-validation.md) | [対応範囲と検証の読み方](/dev/reference/compatibility) |
| [Core/docs/daily-use.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/daily-use.md) | [対応範囲と検証の読み方](/dev/reference/compatibility) |
| [Core/docs/development-setup.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/development-setup.md) | [Linuxへインストールする](/users/how-to/install) |
| [Core/docs/metadata.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/metadata.md) | [Metadata・Artwork・Lyrics・Chapters](/dev/reference/metadata) |
| [Core/docs/playback-plugin.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/playback-plugin.md) | [プラグイン通信リファレンス](/dev/reference/plugin-protocol) |
| [Core/docs/player-api.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/player-api.md) | [クライアントAPIリファレンス](/dev/reference/client-api) |
| [Core/docs/queue.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/queue.md) | [再生とキューの考え方](/users/explanation/playback) |
| [Core/docs/quickshell-client.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/quickshell-client.md) | [Playerクライアントを接続する](/dev/how-to/clients) |
| [Core/docs/setup-flow.md](https://github.com/dfmpd/dfmpd/blob/49b3eb57628820f2eb56e0c5e692503aef373339/docs/setup-flow.md) | [Navidromeを登録・切り替える](/users/how-to/accounts) |
| [SDK/README.md](https://github.com/dfmpd/dfmpd-sdk/blob/df96cfdf902a2850624124b770d18ec00b2d4c6c/README.md) | [プラグインを追加する](/dev/how-to/plugins) |
| [SDK/TODO.md](https://github.com/dfmpd/dfmpd-sdk/blob/df96cfdf902a2850624124b770d18ec00b2d4c6c/TODO.md) | [対応範囲・監査](/dev/maintenance/audit)。作業履歴は元文書に残す |
| [SDK/protocol/README.md](https://github.com/dfmpd/dfmpd-sdk/blob/df96cfdf902a2850624124b770d18ec00b2d4c6c/protocol/README.md) | [プラグイン通信リファレンス](/dev/reference/plugin-protocol) |
| [MPV/README.md](https://github.com/dfmpd/dfmpd-playback-mpv/blob/b607f29ae9067adaabcc00cc110568b52deace91/README.md) | [設定リファレンス](/dev/reference/configuration) |
| [MPV/TODO.md](https://github.com/dfmpd/dfmpd-playback-mpv/blob/b607f29ae9067adaabcc00cc110568b52deace91/TODO.md) | [対応範囲・監査](/dev/maintenance/audit)。作業履歴は元文書に残す |
| [MPV/cmd/mpv-probe/README.md](https://github.com/dfmpd/dfmpd-playback-mpv/blob/b607f29ae9067adaabcc00cc110568b52deace91/cmd/mpv-probe/README.md) | [変更を検証する](/dev/how-to/testing) |
| [Navidrome/README.md](https://github.com/dfmpd/dfmpd-navidrome/blob/e62f18e21b648a2f15043eed852906252c5824fc/README.md) | [曲・アルバム・URLから再生する](/users/how-to/library) |
| [Navidrome/TODO.md](https://github.com/dfmpd/dfmpd-navidrome/blob/e62f18e21b648a2f15043eed852906252c5824fc/TODO.md) | [対応範囲・監査](/dev/maintenance/audit)。作業履歴は元文書に残す |
| [MPRIS/README.md](https://github.com/dfmpd/dfmpd-mpris/blob/d419fac08909f44df32292245cdf4c521ed226ab/README.md) | [デスクトップのメディア操作を使う](/users/how-to/desktop) |
| [MPRIS/TODO.md](https://github.com/dfmpd/dfmpd-mpris/blob/d419fac08909f44df32292245cdf4c521ed226ab/TODO.md) | [対応範囲・監査](/dev/maintenance/audit)。作業履歴は元文書に残す |
| [MPRIS/contrib/music-presence/README.md](https://github.com/dfmpd/dfmpd-mpris/blob/d419fac08909f44df32292245cdf4c521ed226ab/contrib/music-presence/README.md) | [デスクトップのメディア操作を使う](/users/how-to/desktop) |
| [YTDLP/README.md](https://github.com/dfmpd/dfmpd-source-ytdlp/blob/00c21f669bbd5499805389b97f840d212378b95a/README.md) | [曲・アルバム・URLから再生する](/users/how-to/library) |
| [YTDLP/TODO.md](https://github.com/dfmpd/dfmpd-source-ytdlp/blob/00c21f669bbd5499805389b97f840d212378b95a/TODO.md) | [対応範囲・監査](/dev/maintenance/audit)。作業履歴は元文書に残す |
| [FileMetadata/README.md](https://github.com/dfmpd/dfmpd-metadata-file/blob/033f8a9dc2e81039947cc5328d27e465c5ffdfa0/README.md) | [Metadata・Artwork・Lyrics・Chapters](/dev/reference/metadata) |
| [FileMetadata/TODO.md](https://github.com/dfmpd/dfmpd-metadata-file/blob/033f8a9dc2e81039947cc5328d27e465c5ffdfa0/TODO.md) | [対応範囲・監査](/dev/maintenance/audit)。作業履歴は元文書に残す |

## 共通ルート（非公開のローカル文書）

| 文書 | 扱い |
| --- | --- |
| `PLAN.md` | 合意した設計をアーキテクチャ解説へ反映。提案は現行仕様と分ける |
| `SETUP.md` | 通常利用の導入と、開発fixture・個人環境の履歴を分ける |
| `PENDING.md` | 利用者固有の承認・受け入れは公開手順へ混入させない |

これらはGit管理外です。ローカルのアカウント情報、`.env`、設置済み設定、秘密値はサイトへ取り込んでいません。

## 正本の分担

人向けガイドと解説はサイト、厳密なDTOとワイヤ契約はSDK・実装側を参照します。
TODOと日時付き検証記録は開発履歴として保持します。
矛盾と欠落は[監査](audit)、新しい文書の配置は[執筆方針](writing)を参照してください。
