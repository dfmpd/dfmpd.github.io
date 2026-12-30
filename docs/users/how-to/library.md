<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# 曲・アルバム・URLから再生する

Navidromeを使う場合は[アカウント登録](accounts)を先に済ませてください。
ここではインスタンスを `home` として説明します。実際のIDは `dfmpc sources` で確認できます。

## 検索した曲を追加する

```sh
dfmpc search home "曲名"
dfmpc queue add home ITEM_ID
dfmpc queue
```

`ITEM_ID` は検索結果の曲IDです。追加後に付く `ENTRY_ID` はキュー内の項目IDで、
曲IDとは別です。再生には `dfmpc queue play ENTRY_ID` を使います。
同じ曲を二度追加したときも、片方だけを選択・削除できます。

## アルバムやPlaylistを再生する

```sh
dfmpc albums home
dfmpc playlists home
dfmpc play album home ALBUM_ID
dfmpc play playlist home PLAYLIST_ID
```

一覧のIDを指定すると、内容をキューへ追加し、今回追加した最初の曲を再生します。
今の曲を止めずに後へ追加したい場合は `play` の代わりに `queue` を使います。

```sh
dfmpc queue album home ALBUM_ID
dfmpc queue playlist home PLAYLIST_ID
```

Playlistは読み取り対応です。Navidrome側のPlaylistを作成・編集するコマンドではありません。
一覧に次ページの案内がある場合は、表示された `--offset` を使います。

## キューを編集し、再生順を変える

```sh
dfmpc queue move ENTRY_ID BEFORE_ENTRY_ID
dfmpc queue remove ENTRY_ID
dfmpc repeat queue
dfmpc shuffle on
```

Shuffleは登録順を変えず、再生の巡回順を変えます。
`repeat track` は曲の自然終了時に同じ曲を繰り返し、Nextでは隣へ進みます。
`queue clear` はキューを消しますが現在の再生を止めません。止めるときは `stop` を使います。

## YouTubeのURLを渡す

設定済みのyt-dlp Sourceが必要です。登録方法は[設定リファレンス](../../dev/reference/configuration)を参照してください。

```sh
dfmpc play-url videos 'https://www.youtube.com/watch?v=VIDEO_ID'
```

`videos` とURLを自分の値へ置き換えます。対応するSourceが一つだけなら `dfmpc play URL` でも選べます。
複数ある場合は上のようにインスタンスを指定してください。

現在は明示した単一URLの再生が中心です。yt-dlp側の文字列検索やPlaylist一括展開は未対応です。
ブラウザのcookieを自動で取り込むこともありません。

## 曲の情報を確認する

```sh
dfmpc metadata
dfmpc lyrics
dfmpc artwork save /tmp/dfmpd-cover.png
dfmpc chapters
dfmpc chapter 2
```

画像は新しいファイルへ保存し、既存ファイルは上書きしません。
Chaptersが提供される場合、番号は1から始まります。情報を再取得するには
`dfmpc metadata --refresh` を使います。再取得のために曲を読み直すことはありません。
