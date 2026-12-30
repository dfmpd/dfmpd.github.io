<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# For Agents

変更前に依頼の範囲、対象リポジトリのAGENTS、Git状態を確認します。
人向けの手順や契約をこのページへ複製せず、以下の資料を使ってください。

## 調査先

| 変更対象 | 読む文書 | 主な実装・テスト |
| --- | --- | --- |
| 再生・Queue | [操作の意味](../users/explanation/playback)、[API](../dev/reference/client-api) | Core `internal/core`、`internal/ipc` |
| アカウント・設定 | [設定](../dev/reference/configuration)、[登録手順](../users/how-to/accounts) | Core `internal/config`、`internal/setup`、`internal/keyring` |
| コネクタ・SDK | [通信](../dev/reference/plugin-protocol)、[開発手順](../dev/how-to/plugins) | SDK `protocol`、Core `internal/connector` |
| Metadata・歌詞 | [情報契約](../dev/reference/metadata) | SDK各DTO、Core `internal/library`、Navidrome、FileMetadata |
| Player・Quickshell | [接続手順](../dev/how-to/clients) | SDK `control`、Core `internal/ipc`、MPRIS |

## 書き換える前に

[資料台帳](../dev/maintenance/sources)には既存文書の対応先、
[監査](../dev/maintenance/audit)には矛盾と未確定の仕様があります。
古いTODOや初期マイルストーンの記述だけで実装済み／未実装を決めないでください。
共通ルートのPLANはGit管理外なので、利用できなければ報告します。

## 検証と引き継ぎ

[検証手順](../dev/how-to/testing)を使い、実行したコマンド・結果・skip・未検証を区別します。
今回のSDK利用側は公開版を参照します。隣接SDKへのreplaceを前提として再導入しないでください。
秘密値と非公開データをログ・ソースへ含めず、既存の変更を保持します。
commit・push・公開は依頼された範囲だけ行います。
