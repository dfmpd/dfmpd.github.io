<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Linuxへインストールする

ここではソースから実行ファイルをビルドし、ローカルファイルを再生できるDaemonを作ります。
Navidromeの認証情報は後から対話登録します。テスト用の `.env` は使いません。

配布パッケージや一括インストーラーはまだありません。
以下は公開SDKへ依存を固定した変更後のソースツリーを対象にしています。
古いコミットには兄弟SDKへのreplaceが残っています。ビルド対象の `go.mod` が
公開SDK `v0.0.0-20261230133754-df96cfdf902a` を参照していることを確認してください。

## 必要なもの

Linuxのユーザーセッション、Go 1.27.2以降、mpvを用意してください。
Navidromeの登録にはSecret Service対応キーリングと `systemd-ask-password` を使います。
systemdの導入補助にはPython 3が必要です。yt-dlpとmpvpaperは、使う場合だけ別途導入します。
ディストリビューション別のパッケージ名は未整理です。

## 1. 実行ファイルをビルドする

[対応リポジトリ](../../dev/maintenance/sources)を `Core/`、`MPV/`、`Navidrome/`、`MPRIS/` として並べます。
その親ディレクトリから実行してください。公開SDKを使うため、ビルドに隣接SDKは不要です。

```sh
mkdir -p "$HOME/.local/bin"
GOWORK=off go -C Core build -o "$HOME/.local/bin/dfmpd" ./cmd/dfmpd
GOWORK=off go -C Core build -o "$HOME/.local/bin/dfmpc" ./cmd/dfmpc
GOWORK=off go -C Core build -o "$HOME/.local/bin/dfmpd-configlang-toml" ./cmd/dfmpd-configlang-toml
GOWORK=off go -C MPV build -o "$HOME/.local/bin/dfmpd-playback-mpv" ./cmd/dfmpd-playback-mpv
GOWORK=off go -C Navidrome build -o "$HOME/.local/bin/dfmpd-navidrome" ./cmd/dfmpd-navidrome
GOWORK=off go -C MPRIS build -o "$HOME/.local/bin/dfmpd-mpris" ./cmd/dfmpd-mpris
```

`$HOME/.local/bin` をシェルのPATHへ追加してください。
既存バイナリを更新する場合は、再生を終えてからサービスを再起動する計画を立てます。
ビルドだけでは稼働中のDaemonは置き換わりません。

## 2. 初期設定を作る

既存の `boot.toml` がある場合は上書きせず、[設定リファレンス](../../dev/reference/configuration)を参照してください。
新規導入では設定ディレクトリを作ります。

```sh
config_dir="${XDG_CONFIG_HOME:-$HOME/.config}/dfmpd"
install -d -m 700 "$config_dir"
```

この中へ次の3ファイルを作り、すべて権限0600にします。
実行ファイルの `/home/you` は自分の絶対パスへ置き換えてください。
設定内では `$HOME` や `~` は展開されません。

`boot.toml` は設定パーサーと残りのファイルを選びます。

```toml
version = 1
[configlang]
executable = "/home/you/.local/bin/dfmpd-configlang-toml"
[files]
plugins = "plugins.toml"
daemon = "dfmpd.toml"
```

`plugins.toml` はプラグイン実装を登録します。
`library` はアカウント登録で選ぶ実装名で、まだアカウントを起動する指定ではありません。

```toml
[implementations.mpv]
kind = "playback"
executable = "/home/you/.local/bin/dfmpd-playback-mpv"
expected_name = "dfmpd-playback-mpv"
[instances.output]
implementation = "mpv"
args = []

[implementations.library]
kind = "connector"
executable = "/home/you/.local/bin/dfmpd-navidrome"
expected_name = "dfmpd-navidrome"
[implementations.library.categories]
source = 1
metadata = 1
```

`dfmpd.toml` は、起動するインスタンスとキューの保存方針を選びます。
Local Sourceは組み込みなので `connectors` への追加は不要です。

```toml
connectors = []
[playback]
instance = "output"
[queue]
persist = true
```

```sh
chmod 600 "$config_dir/boot.toml" "$config_dir/plugins.toml" "$config_dir/dfmpd.toml"
dfmpd -check
```

`-check` が成功しても、音声出力やサーバーへの接続を試したわけではありません。

## 3. 起動する

最初は端末で起動して確認できます。

```sh
dfmpd
```

別の端末で `dfmpc doctor` を実行します。
`XDG_RUNTIME_DIR` はログインセッションが用意する、本人所有・0700の実ディレクトリが必要です。
共有 `/tmp` へ無条件に置き換えないでください。

常駐させる場合は手動DaemonをCtrl-Cで止め、共通ルートから導入補助を実行します。
このコマンドはユーザーサービスを登録し、その場で起動します。

```sh
python3 Core/contrib/development/install-user-service.py   --boot "$config_dir/boot.toml" --bin-dir "$HOME/.local/bin" --enable
systemctl --user status dfmpd.service
dfmpc doctor
```

既存unitと内容が異なる場合、導入補助は上書きしません。
ここまで通ったら[最初の一曲](../tutorials/first-playback)、続いて[アカウント登録](accounts)へ進みます。
MPRISは[デスクトップ連携](desktop)で追加します。
