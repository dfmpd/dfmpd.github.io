<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# クライアントAPIリファレンス

対象はローカルUnixソケット上のDFMPD API version 1です。
プラグインstdio RPCやmpv JSON IPCとは別の契約です。
接続の実装手順は[Playerクライアント](../how-to/clients)を参照してください。

## フレームと要求

UTF-8 JSON-RPC 2.0の制限付きプロファイルで、一行が一フレームです。
改行込み64 KiB、同時接続16、要求パラメーターは名前付きobjectです。
バッチ配列は全体を拒否し、一件も実行しません。要求IDは相関用で、操作の重複排除には使いません。
通常のIDなし通知は応答を返しません。Setup操作は要求として送り、結果を受け取ります。

次の各行は独立した要求です。

```json
{"jsonrpc":"2.0","id":"info-1","method":"daemon.info","params":{}}
{"jsonrpc":"2.0","id":"state-1","method":"player.state","params":{}}
{"jsonrpc":"2.0","id":"queue-1","method":"queue.list","params":{"offset":0,"limit":20}}
```

## 操作群

| メソッド群 | 用途 |
| --- | --- |
| `player.start` / `player.toggle` | 選択曲の開始・再開／原子的なPlayPause |
| `playback.pause` / `resume` / `stop` | 再生の一時停止・再開・停止 |
| `player.seek_relative` / `player.set_position` | 相対／絶対シーク。`seconds` と任意の世代ガード |
| `playback.volume` | `percent`（0〜100） |
| `queue.*` | キュー追加・一覧・編集・モード・選択再生 |
| `source.list` / `connector.list` | 設定済みSource／全コネクタと能力 |
| `source.search` / `browse` / `children` / `import` | 検索・階層一覧・単曲URL参照 |
| `media.metadata` / `artwork` / `lyrics` / `chapters` | 現在曲または明示subjectの情報 |
| `setup.status` / `describe` / `add` | 保存済み構成・フォーム・新規登録 |
| `credentials.status` / `write` / `delete` | 秘密の状態・保存・削除。readは存在しない |
| `player.instances` / `player.restart` | Core管理Playerの状態・明示再起動 |
| `daemon.reload` / `source.select` | コネクタ再読込／共通の検索先選択 |

既存の直接ローカル再生 `playback.play {location}` と `playback.status` は維持されています。
新しいクライアントが現在曲を扱う場合は `player.*` と情報APIを使います。

## Snapshotと購読

`player.state` は `boot_id`、`revision`、`generation`、`state`、`outcome`、`controls`、
観測時刻などを返します。任意の位置・長さ・現在曲は不明なら省略します。0で代用しません。
`session_active` は選択の有無ではなく再生セッションの寿命を表します。
情報更新の `information_revision` とコネクタの `source_revision` は、再生世代とは別です。

```json
{"jsonrpc":"2.0","id":"watch-1","method":"player.subscribe","params":{}}
```

受付結果 `{subscribed:true}` の後、同じ接続に `player.changed` 通知が届きます。
paramsは初期Snapshotと後続の更新です。購読接続へ通常要求を多重化しません。
購読バッファは16件で、遅い読者は切断します。履歴の再送はありません。

シーク要求では、表示に使った実際のSnapshot値を指定します。

```json
{"jsonrpc":"2.0","id":"seek-1","method":"player.set_position","params":{"seconds":42,"boot_id":"実際の起動ID","generation":123}}
```

## キューと版

Identityは `{source_id,item_id}`、Entryは固有 `entry_id` とIdentityを持ちます。
上限1024件、一覧の既定20／最大100件です。
追加・編集の `expected_revision` は不一致なら変更前に拒否します。
ページングでも同じ版を指定し、異なる一覧の混在を検出できます。

`queue.add_collection {subject,expected_revision?}` はalbum／playlistを全ページ検証してから追加します。
追加と再生は別操作で、再生失敗が追加を取り消すことはありません。
現在曲の削除・clearは再生継続、結果不明の試行中項目は削除拒否です。

## エラーと上限

標準JSON-RPCエラーに加え、`error.data.kind` を使います。
メッセージ文字列で分岐せず、未知kindにも安全な表示を用意してください。
タイムアウトや切断は未実行を意味しません。変更操作を自動再送しません。

通常クライアントは15秒、Reload／コレクション展開は35秒、Setupは65秒です。
購読開始の待機は5秒、その後の寿命は呼び出し元が管理します。
同一ユーザーのソケット接続者を信頼するモデルで、リモート公開や権限分離のAPIではありません。

詳細なパラメーターは[Player契約](https://github.com/dfmpd/dfmpd/blob/main/docs/player-api.md)、
[Queue契約](https://github.com/dfmpd/dfmpd/blob/main/docs/queue.md)、
[Setup契約](https://github.com/dfmpd/dfmpd/blob/main/docs/setup-flow.md)を参照してください。
