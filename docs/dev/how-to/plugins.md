<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# プラグインを追加する

まず[責務の説明](../explanation/architecture)で、追加機能の境界を決めます。
デコード・出力を変えるならPlayback、サービスから音源や情報を取得するならコネクタです。
CLIやMPRISのような操作窓口はPlayerで、コネクタの初期化RPCには接続しません。

## SDKを依存へ追加する

独立Go Moduleで公開SDKの対応版を指定します。
今回の利用側で検証した版は次のとおりです。

```sh
go get github.com/dfmpd/dfmpd-sdk@v0.0.0-20261230133754-df96cfdf902a
```

Daemonの `internal/...` をimportしないでください。
SDKにホストのプロセス監督やサービス固有のHTTP処理を持ち込む必要もありません。

## 通信の入口を選ぶ

Playbackは `playback.Backend` を実装し、`playback.Serve` に渡します。
任意のHTTP入力・音量・一時停止読み込みは、対応インターフェースと能力宣言で追加します。
既存例は[mpvのエントリーポイント](https://github.com/dfmpd/dfmpd-playback-mpv/blob/main/cmd/dfmpd-playback-mpv/main.go)です。

コネクタは `protocol.Backend` に能力とハンドラーを登録し、`protocol.Serve` を使います。
[Navidrome](https://github.com/dfmpd/dfmpd-navidrome/blob/main/cmd/dfmpd-navidrome/main.go)は
セットアップフォームも持つため `ServeDescribed` を使っています。
実装していない能力を名前から推測させず、操作名と版で宣言してください。

## 設定と終了処理を実装する

コネクタはConfigLangが正規化した私有settingsを受け取り、固有の意味を検証します。
プラグイン自身がDaemonのTOMLやキーリングを直接読む契約ではありません。
stdoutはRPC専用にし、秘密を含み得るHTTPエラーをそのままstderrへ出さないでください。

ハンドラーはcontextの期限に従い、Closeを冪等にします。
初期化用contextをインスタンス全体の寿命と誤解しないでください。
`Serve` が戻ったら実行ファイルも終了し、残した子プロセスを自分の終了処理で回収します。

## 登録してテストする

実行ファイルと期待する実装名を[設定](../reference/configuration)へ明示登録します。
自動探索やインストールはありません。初期化の成功だけでなく、
EOF、不正応答、期限切れ、遅延応答、終了中の要求も[検証](testing)してください。
正確なフィールドと上限は[プラグイン通信](../reference/plugin-protocol)を参照します。
