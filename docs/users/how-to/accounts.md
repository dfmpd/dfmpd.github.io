<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Navidromeを登録・切り替える

一つのサーバーだけでなく、同じサーバーの別ユーザーや別サーバーも登録できます。
それぞれを別のインスタンスIDで登録すると、同じ曲IDがあっても取得元を取り違えません。

Daemonへ接続でき、Navidrome実装が `library` として登録済みであることが前提です。
LinuxのSecret Serviceキーリングをデスクトップ側で解除しておいてください。
[最小構成の導入](install)には実装の登録を含めています。

## 対話形式で登録する

```sh
dfmpc setup
```

実装、新しいインスタンスID、認証方式、接続先を順に選びます。
パスワードは非表示で入力し、Daemonがキーリングへ保存します。
秘密をコマンド引数へ書く必要はありません。

接続確認、保存、実行中設定への反映が終わったら、次を確認します。

```sh
dfmpc setup status
dfmpc instances
```

`setup status` は保存された設定、`instances` は現在の接続状態です。
アカウント登録のためにDaemonを再起動する必要はありません。

## 公開項目だけを一行で指定する

```sh
dfmpc setup add library --id home   --set server=https://music.example.invalid --set username=alice --default
```

URLとユーザー名は自分の値へ置き換えます。パスワードは別途非表示で聞かれます。
`--default` は今後の既定の検索先として保存する指定です。
自動処理では `--secret-stdin` を使います。詳細は `dfmpc setup add --help` で確認できます。

## 別のアカウントを追加して選ぶ

もう一度登録するときは `office` などの新しいIDを使ってください。
既存の `home` を別アカウントの意味へ変えると、キュー内の取得元が曖昧になります。

```sh
dfmpc use office
dfmpc search "曲名"
```

`use` は全クライアントで共有する一時的な検索先を変えます。
再生中の曲や既存キューのアカウントは変わりません。
一回だけ明示するなら `dfmpc search home "曲名"` と書けます。

## 保存されたのに反映されない場合

登録結果は保存と反映を分けて表示します。`saved=true, applied=false` なら
登録をやり直さず、接続先・キーリング・診断を確認してから `dfmpc reload` を実行します。
返事が途切れたときも、先に `setup status` と `instances` を見てください。
変更が実行済みの可能性があるためです。

現在は新規登録が中心で、アカウント編集・削除のウィザードはありません。
高度な変更と復旧は[設定リファレンス](../../dev/reference/configuration)と
[診断手順](troubleshooting)を参照してください。
