<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# 最初の一曲を再生する

ローカルの音声ファイルを一つキューへ追加し、再生・一時停止・停止を試します。
この手順ではアカウント登録や設定変更は行いません。

`dfmpc` がPATHにあり、DaemonとPlaybackが起動していることが前提です。
未導入なら[インストール](../how-to/install)を先に済ませてください。
使う音声ファイルは自分で用意します。

## 1. Daemonへ接続する

```sh
dfmpc doctor
```

診断が接続エラーになったら、[接続の確認](../how-to/troubleshooting#connection)へ進んでください。
`dfmpc` 自身はDaemonを起動しません。

## 2. ファイルをキューへ追加する

次のパスを手元の音声ファイルへ置き換えて実行します。
空白を含むパスも引用符で囲めば渡せます。

```sh
dfmpc queue add "$HOME/Music/example.flac"
dfmpc queue
```

一覧に追加した曲とEntry IDが表示されます。追加だけでは再生は始まりません。
同じ曲がすでに入っていても、今回追加した項目には別のIDが付きます。

## 3. 追加した項目を再生する

`ENTRY_ID` を、直前に表示された項目のIDへ置き換えます。

```sh
dfmpc queue play ENTRY_ID
dfmpc state
```

状態が `playing` になり、再生位置が進むことを確認してください。
受付の返事だけでは音が出た証明にはならないため、手元でも出力を確認します。
再生できない場合は[音が出ないとき](../how-to/troubleshooting#no-audio)を参照してください。

## 4. 一時停止と再開を試す

```sh
dfmpc pause
dfmpc state
dfmpc resume
```

一時停止では位置を保持し、Resumeで続きを再生します。

## 5. 停止する

```sh
dfmpc stop
dfmpc state
```

キューの項目は残ります。停止後の `resume` は再生を始めません。
同じ曲を先頭から再生するには `dfmpc play` を使います。

ここまでで、曲を登録する操作と再生する操作を分けて試しました。
続けて[ライブラリから曲を選ぶ](../how-to/library)か、
[Navidromeを登録する](../how-to/accounts)へ進めます。
