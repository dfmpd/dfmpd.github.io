<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# デスクトップのメディア操作を使う

MPRIS Playerを有効にすると、デスクトップのメディアキーや `playerctl` から
Daemonの再生を操作できます。MPRISは独立したクライアントで、Daemonそのものではありません。
ここではCoreに起動・終了を管理させます。

## MPRIS Playerを登録する

[初期導入](install)で `dfmpd-mpris` をビルド済みであることを確認します。
`dfmpc setup status` で現在有効な設定ファイルを調べ、その `plugins` ファイルへ登録します。
パスは実際の絶対パスへ置き換えてください。

```toml
[implementations.mpris]
kind = "player"
executable = "/home/you/.local/bin/dfmpd-mpris"
expected_name = "dfmpd-mpris"
[instances.desktop]
implementation = "mpris"
args = []
```

Daemon設定のトップレベル（`[playback]` などのテーブルより前）へ次を追加します。

```toml
players = ["desktop"]
```

Player登録の変更はDaemon再起動が必要です。再生が止まってよい時点で行います。

```sh
dfmpd -check
systemctl --user restart dfmpd.service
dfmpc players
```

別の `dfmpd-mpris.service` も有効にしている場合は、Core管理へ切り替える前に停止・無効化します。
同じ再生を二つのMPRISで公開しないでください。

## 曲を再生して確認する

```sh
dfmpc play
playerctl -p dfmpd status
playerctl -p dfmpd play-pause
```

選択曲がなければ、先に[曲を追加して再生](../tutorials/first-playback)します。
MPRIS名は再生セッション中だけ公開されます。一時停止中は残り、Stop、最終曲の終了、
障害、Daemon切断では消えます。これは異常終了ではありません。
公開されていない状態から再生を始めるにはCLIや別のDFMPDクライアントを使います。

音量は `playerctl` では0〜1、`dfmpc` では0〜100です。
MPRISはLoopStatusとShuffleに対応しますが、TrackList、OpenUri、Raise、Quitは未対応です。

## Music Presenceへ渡す

Music Presenceを同じデスクトップセッションで起動し、DFMPDの再生を始めてから
プレイヤー一覧でDFMPDを選びます。Discordへ共有するかどうかはMusic Presence側で決めてください。
DFMPDは画像アップロードや共有を自動で有効にしません。

MPRISの動作確認だけでは、Music Presenceの認識やDiscord上の表示までは確認できません。
認識されない場合は[元の連携手順](https://github.com/dfmpd/dfmpd-mpris/blob/main/contrib/music-presence/README.md)を参照してください。
