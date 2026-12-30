<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# 設定リファレンス

初めて設定を作る手順は[インストール](../../users/how-to/install)、
アカウント登録は[目的別手順](../../users/how-to/accounts)を使います。
このページは、ファイルの役割・適用条件・変更時の挙動を調べるための資料です。

## ファイルとパス

| 対象 | 既定／規則 |
| --- | --- |
| Bootstrap | `$XDG_CONFIG_HOME/dfmpd/boot.toml`。未設定時は `$HOME/.config/dfmpd/boot.toml` |
| クライアントソケット | `$XDG_RUNTIME_DIR/dfmpd/control.sock` |
| キュー状態 | 永続化有効時、`$XDG_STATE_HOME/dfmpd/queue.json`。未設定時は `$HOME/.local/state/dfmpd/queue.json` |
| boot内の参照 | bootファイルの場所から相対解決 |
| 登録実行ファイル・固有設定 | 登録ファイルの場所から相対解決 |
| CLIの実行ファイル指定 | コマンド実行時の作業ディレクトリから相対解決 |

非空のXDGパスは絶対パスが必要です。引数配列はリテラルで、シェル・環境変数・`~` の展開はしません。
任意の引数をパスとして推測しません。

`boot.toml` だけが固定TOMLです。残りは選択したConfigLangが解析し、拡張子から構文を推測しません。
公式ConfigLangはTOMLを扱います。ファイル・要求・応答の上限は各64 KiBです。

## 登録と有効化

実装は `kind`、`executable`、`expected_name`、必要カテゴリ版を持ちます。
インスタンスは実装参照と固有引数・設定・資格情報参照を持ちます。

| 設定 | 意味／上限 |
| --- | --- |
| `[playback] instance` | 一つのPlaybackインスタンスを選択 |
| `connectors` | 起動するコネクタID。最大16、組み込みの `local` は指定不可 |
| `players` | Coreが起動・回収するPlayer ID。最大8 |
| `source_instance` | 保存する既定Source。`use` の一時選択とは別 |
| `metadata_providers` | 補完用Metadataインスタンスの順序。最大8 |
| `allow_unavailable_connectors` | 起動時に接続不能な設定済みコネクタを残す。既存設定では既定false |
| `[queue] persist` | Identity・選択・モード等の保存。有効化していない設定では既定false |
| `[queue] state_file` | 保存先の明示指定。Daemon設定ファイルからの相対指定も可 |

登録だけでは起動しません。一つのコネクタインスタンスが複数能力を持つときは、同じプロセスを共有します。
PlaybackとPlayerは現行契約では固有settings転送を受けず、リテラルの `args` を使います。

## yt-dlp、動画、追加Metadata

yt-dlpの登録では `kind="connector"`、期待名 `dfmpd-source-ytdlp`、
必要カテゴリ `source=1` と `metadata=1` を指定します。
インスタンスの0600設定ファイルは `executable="yt-dlp"`、任意の `allowed_hosts` と `cookie_file` を持てます。
詳細は[プラグインREADME](https://github.com/dfmpd/dfmpd-source-ytdlp/blob/main/README.md)を参照してください。

mpv Playbackインスタンスの `args` は、音声のみなら `[]`、通常の映像窓なら `["-video"]`、
壁紙なら `["-backend", "mpvpaper", "-output", "DP-1"]` などです。
出力名は環境に合わせます。mpvpaperは別途導入し、音声と動画を同じPlaybackで扱います。
変更にはDaemon再起動が必要です。

FileMetadataは `metadata=1` のコネクタとして登録・有効化し、
そのインスタンスを `metadata_providers` へ指定します。[情報契約](metadata)に対応範囲があります。

## 資格情報と保存

コネクタ固有設定は通常ファイル0600が必要です。
`[instances.ID.credentials]` の `password="login"` のような値は秘密そのものではなく、
`(instance_id, ref)` に対応するキーリング参照です。同じフィールドの平文値との併用は拒否します。
LinuxはSecret Serviceを使い、秘密を読み出す公開APIはありません。

Setupは私有 `.managed/setup-*/` を生成し、bootの参照先を原子的に切り替えます。
現行パスは `dfmpc setup status` で確認します。保存・反映は別結果で、
既存ファイルのコメントや整形をそのまま保つ保存方式ではありません。
詳細な復旧条件は[元の契約](https://github.com/dfmpd/dfmpd/blob/main/docs/setup-flow.md#persistence-and-recovery)を参照してください。

## 再読込と上書き

`reload` は元のbootと明示CLI上書きを再利用します。新規・変更・不健康なコネクタを準備してから反映し、
失敗時は旧レジストリを維持します。キューや現在曲が参照するインスタンスは置換・削除できません。
Playback・Player登録、キュー保存先、接続不能許容方針の変更は再起動が必要です。

CLIは明示指定した項目だけを上書きします。
`-playback-plugin-arg=value` の反復は引数配列全体を置換し、`-playback-plugin-args-clear` は空にします。
有効な設定の読み込みを飛ばすフラグではありません。
