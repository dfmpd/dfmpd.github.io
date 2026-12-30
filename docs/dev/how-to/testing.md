<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# 変更を検証する

まず変更した責務をテストし、その後にプロセスをまたぐ境界を確認します。
HTTP fixtureや一時ソケットの成功と、実機で音が聞こえることは別の検証です。

## 通常のチェック

各Go Moduleで次を実行します。

```sh
GOWORK=off go test ./...
GOWORK=off go test -race ./...
GOWORK=off go vet ./...
GOWORK=off go build ./...
git diff --check
```

外部ソフトウェアがないテストはskipになる場合があります。
skipを、mpvや実サービスとの互換性確認済みとして記録しないでください。
公開SDK依存の検証では、SDKが隣接しない一時ディレクトリへモジュールをコピーし、同じチェックを行います。

## 外部Playbackの結合テスト

独立したプラグインをビルドし、Coreのテストへ明示指定します。
実mpv・FFmpegが必要で、音声はnull出力です。

```sh
GOWORK=off go -C MPV build -o /tmp/dfmpd-playback-test ./cmd/dfmpd-playback-mpv
cd Core
GOWORK=off DFMPD_TEST_PLAYBACK_PLUGIN=/tmp/dfmpd-playback-test   go test -race ./cmd/dfmpd ./internal/playback/plugin   -run 'TestDaemonLifecycle|TestRealFLACQueue|TestRealMPVFailureRecovery' -count=1 -v
```

クラッシュや応答停止時に、Daemonとキューが残り、子プロセスの回収が終わることを見ます。

## 実Navidromeとデスクトップ

[開発用E2E](https://github.com/dfmpd/dfmpd/tree/main/contrib/development)は、
共通ルートの0600 `.env` を使います。テスト用に明示されたアカウントだけを使用してください。
通常のアカウント登録には[対話セットアップ](../../users/how-to/accounts)を使い、このファイルを配布しません。

```sh
python3 Core/contrib/development/navidrome-e2e.py --race --managed-player --file-metadata
python3 Core/contrib/development/setup-e2e.py
```

既定の音声はnullです。`--audio` や壁紙出力の指定は、音や表示を変えてよい場合だけ行います。
E2Eの成功を、通常のログイン・キーリング解除・聴感・Discord表示の成功と同一視しません。

## サイト文書

Website内で `npm run docs:build` と `reuse --no-multiprocessing lint` を実行します。
Mermaidを変更したら `npm run docs:dev` でも描画と日英切り替えを確認してください。
本番ビルドだけでは開発時のCommonJS変換エラーを検出できません。
