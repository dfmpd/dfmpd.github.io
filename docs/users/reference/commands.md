<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# CLIリファレンス

`dfmpc` は動作中のDaemonへ接続します。起動・終了管理はsystemdなどで行います。
グローバルフラグはコマンドより前に指定します。

```sh
dfmpc --lang ja status
dfmpc --json queue list
dfmpc --socket /absolute/private/control.sock state
```

## 操作の一覧

| コマンド | 意味 |
| --- | --- |
| `play [FILE\|URL]` | 引数なしは選択曲の開始／再開。引数ありは指定入力を再生 |
| `pause` / `resume` / `stop` | 一時停止／一時停止の解除／停止 |
| `toggle` | 再生と一時停止をCore内で切り替える |
| `seek SECONDS` | 0以上の絶対位置（秒）へ移動 |
| `volume PERCENT` | 0〜100%の音量 |
| `next` / `previous` | 再生状態を保って隣のキュー項目へ移動 |
| `queue [list]` | キュー一覧。既定20件、最大100件 |
| `queue add FILE` / `queue add INSTANCE ITEM_ID` | ファイル／Sourceの曲を追加 |
| `queue play [ENTRY_ID]` | ID指定はその項目、省略時はキュー先頭から再生 |
| `queue remove ENTRY_ID` / `queue clear` | 項目削除／全項目削除。現在曲の停止とは別 |
| `queue move ENTRY_ID [BEFORE_ID]` | 指定項目の前へ移動。省略時は末尾 |
| `repeat off\|track\|queue` / `shuffle on\|off` | 再生モードを設定 |
| `search [INSTANCE] QUERY` | 曲検索。既定20件、最大50件 |
| `albums` / `artists` / `playlists` | 一覧取得。任意のSource IDとページ指定を受け付ける |
| `state` / `status` / `watch` | 現在曲を含む状態／Playback観測／継続的な状態表示 |
| `metadata` / `lyrics` / `artwork` / `chapters` | 現在曲の情報取得 |
| `chapter NUMBER` | 1始まりのチャプター番号へ移動 |
| `sources` / `instances` / `players` | Source／全コネクタ／管理Playerの状態 |
| `setup` / `setup status` | アカウント対話登録／保存済み設定 |
| `use INSTANCE` / `reload` | 一時的な検索先選択／コネクタ設定の再読込 |
| `doctor` | 接続と稼働状態の診断 |

アルバム・Playlist操作は[目的別手順](../how-to/library)を参照してください。
全オプションは `dfmpc COMMAND --help` で確認できます。ヘルプにはDaemon接続は不要です。

## 人向け表示とJSON

通常出力は表や項目名を使った表示です。パイプに渡しても自動でJSONには変わりません。
スクリプトでは `--json` を付けてください。`--json watch` は1行1スナップショットです。
エラーはstderrへ出力し、非ゼロで終了します。人向けの文字列は解析用の安定した契約ではありません。

## 時間切れとページング

通常操作のクライアント待機は15秒です。Reloadやコレクション展開は35秒、Setupは65秒です。
失敗応答やタイムアウト後に変更を自動再送しません。

検索・一覧では、応答サイズに合わせて指定件数より少なくなる場合があります。
次ページは返された `next_offset`（人向け表示では次ページの案内）を使います。
