<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Playerクライアントを接続する

QuickshellやGUIは、Daemonの共有状態を読む独立Playerとして接続します。
Sourceへ直接ログインしたり、mpv IPCを操作したりすると、Coreと別の状態を持つことになります。
UIの表示・テーマはクライアントで扱い、再生とキューの判断はCoreへ送ります。

## 接続と最初の状態を取得する

既定の接続先は `$XDG_RUNTIME_DIR/dfmpd/control.sock` です。
通常要求と購読は別の接続にしてください。GoではSDKの `control.Call` と `control.Watch` を使えます。
他言語では改行までを一フレームとして集め、64 KiBの上限と応答IDを検証します。

最初に `daemon.info` で版と能力を確認し、専用接続で `player.subscribe` を送ります。
受付応答の後に初期Snapshotが届き、同じ経路で後続通知が続きます。
別に取得した状態と購読の間を、欠落のない一つの履歴だと仮定しないでください。

## 操作を送る

Play/Pauseの切り替えは `player.toggle` を使います。
状態取得後にUIでPauseかResumeを決めると、その間に他のクライアントが状態を変えられます。

シークには、表示していたSnapshotの `boot_id` と `generation` を付けます。
古い曲への要求が拒否された場合に、新しい曲へ同じシークを送り直さないでください。
一覧編集にはQueue revisionを使います。[APIリファレンス](../reference/client-api)に要求例を載せています。

## 切断と遅延結果を扱う

切断中は操作可能状態を無効にします。上限付きバックオフで再接続し、初期Snapshotから同期し直します。
切断は再生停止の通知ではないので、再接続時にPlayを送り直してはいけません。
読み取りの再取得と、変更要求の再送を分けます。

Metadataや画像・歌詞は、要求対象と現在表示中の曲を比較してから採用します。
古い応答を捨てるため、UI自身の要求世代も持つと整理できます。
歌詞のcueはUTF-8バイト範囲です。QMLやJavaScriptの文字列添字と同じではありません。

## UI側で確認する

古い世代へのシーク、購読切断、遅い購読者、重複曲、ページ途中のQueue変更を試します。
長さや画像が不明な場合も、0や別曲の画像で埋めずに表示できるようにしてください。
詳細な試験項目と既存契約は[Quickshell引き渡し資料](https://github.com/dfmpd/dfmpd/blob/main/docs/quickshell-client.md)に残しています。
同資料の追記前の「未実装」記述は[文書監査](../maintenance/audit)も確認してください。
