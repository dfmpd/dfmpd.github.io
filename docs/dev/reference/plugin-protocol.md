<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# プラグイン通信リファレンス

Playback v1とConnector v2は共存する別契約です。
Connector v2はPlaybackを自動的に置き換える上位版ではありません。
Playerは公開クライアントIPC、ConfigLangは一回限りの設定変換契約を使います。

## 共通のワイヤ形式

子プロセスのstdin/stdoutを使い、UTF-8 JSONをLFで区切ります。
フレーム上限はLF込み65536バイト。バッチ・通知・イベントはありません。
要求は `jsonrpc`、一意な正の十進文字列ID、`method`、objectの `params`、
`deadline_unix_ms` を持ちます。応答はIDを返し、resultかerrorの片方だけを持ちます。

同じ版の追加フィールドは許容しますが、必須値の欠落・null・不正な型や値は拒否します。
期限は同一ホストの時計を使う契約です。別ホスト間の時計同期を定めたものではありません。

## Playback v1

初期化は `plugin.initialize {protocol_version:1}`。
期待する実装名、kind、操作、入力方式をホストが確認します。
必須操作はplay/pause/resume/stop/seek/status、必須入力はlocal-fileです。
HTTP、音量、一時停止状態での読み込みは任意能力です。

呼び出しは直列化し、送信後の期限切れ・キャンセルはセッションを終了させます。
遅延応答を別要求へ割り当てず、自動再送もしません。
初期化は5秒、操作は最大3秒、正常shutdown要求は最大3秒を基本とします。
正確なDTOは[SDK Playback](https://github.com/dfmpd/dfmpd-sdk/tree/main/playback)が定義します。

## Connector v2

初期化は `plugin.initialize {protocol_version:2,settings:{...}}`。
一セッションが複数カテゴリを宣言し、それぞれの操作を扱います。
settingsは私有で、能力・公開状態・エラー・引数へ転記しません。

並行ハンドラー・ホスト受付は各8、操作は最大10秒、初期化5秒、shutdownとCloseは各3秒です。
要求IDで順不同応答を対応付けます。
協調的に終了するプロバイダーエラーは要求単位で、EOFや不正応答はセッション障害です。

明示キャンセルメッセージはありません。ローカルでキャンセルしても相手の元の期限は残り、
ホストの応答猶予2秒を超えるとセッション全体が終了する場合があります。
同じプロセスの別カテゴリへの影響を、要求だけの取り消しとして説明しないでください。

フォームを提供する場合、`plugin.describe_setup {version:1}` は初期化前の単発交換です。
バックエンド生成・認証・Playback起動を行わず、宣言済みフォームだけを返します。

## 終了と保証範囲

正常終了ではplugin.shutdown後に実際の子プロセス終了を確認します。
障害時はLinuxの専用プロセスグループへTERM/KILLを送り、直接の子を回収します。
孤児の孫プロセスをDaemonが直接Waitできるわけではありません。
DaemonへのSIGKILL、グループ脱出、権限変更、停止しないカーネル処理は保証外です。

公開済みSDK版は `v0.0.0-20261230133754-df96cfdf902a`。
契約は実験段階で、[Connectorの正確な制限](https://github.com/dfmpd/dfmpd-sdk/blob/main/protocol/README.md)と
[ホスト回収の詳細](https://github.com/dfmpd/dfmpd/blob/main/docs/playback-plugin.md)を併せて参照してください。
