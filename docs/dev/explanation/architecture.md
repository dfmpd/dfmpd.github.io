<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# 検索から再生までの責務

たとえばNavidromeで見つけた曲を、mpvで再生するとします。
曲を見つける処理と、音を出す処理は別物です。DFMPDはこの二つをSourceとPlaybackへ分け、
間にあるキューと再生状態をCoreが管理します。

## 一曲が再生されるまで

CLIが検索を依頼すると、Core側のコネクタ経路が対象のSourceへ問い合わせます。
結果に含まれるのはインスタンス付きの曲参照と表示情報です。
その時点で、公開された再生用URLをクライアントへ渡す必要はありません。

利用者が追加した曲は、CoreのキューへMedia Identityとして入ります。
再生指示が来て初めてSourceがDescriptorへ解決します。
Descriptorは場所や認証ヘッダーを含み得る私有の配送情報で、キューのIdentityとは寿命が違います。
HTTPの場合はCoreのループバックRelayを経由してPlaybackへ渡します。

Playbackは入力を読み、デコードと出力を行います。mpvプラグインなら、その内側でmpv JSON IPCを使います。
クライアントはmpvへ直接接続せず、Coreの操作と共有状態を使います。

```mermaid
flowchart LR
    accTitle: 検索から再生までの接続先
    accDescr: PlayerがCoreへ操作を送り、CoreがSourceとMetadataへ問い合わせ、Playbackへ入力を渡す。
    player[Player: CLI・MPRIS・UI] -->|クライアントIPC| core[Core: Queue・状態・調停]
    core -->|Connector v2| source[Source]
    core -->|Connector v2| metadata[Metadata]
    core -->|Playback v1| playback[Playback]
    playback -->|mpv JSON IPC| mpv[mpv / mpvpaper]
```

## 同じサービスを能力ごとに重複起動しない

NavidromeはSourceとMetadataの両方を提供します。
画像や歌詞も同じサービスから取れるため、一つのコネクタセッションを能力別の代理が共有します。
カテゴリの数とプロセスの数は同じではありません。

一方、アカウントが違えばインスタンスも分けます。
同じ実行ファイルでも `home` と `office` は認証、キャッシュ、サービス内IDの名前空間が異なります。
`use office` は検索先を変えるだけで、既存キューの `home` を書き換えません。

## 情報を得ることと、現在曲へ採用すること

Metadataの結果は観測です。Coreが出典と対象を確認し、現在曲に採用します。
遅い応答が次の曲を上書きしないよう、Identityだけでなく再生世代とSource registryの版も確認します。
画像や歌詞の全文は状態通知へ詰めず、別の情報APIで取得します。

別プロバイダーによる補完は、同じ元ファイルを検査する経路が実装されています。
曲名が似ているだけの別サービスの音源を、自動的に同じ録音として扱う機能ではありません。

## 障害をキューの消失へ広げない

外部プラグインのクラッシュと、Coreが持つキューの寿命を分けます。
待機要求は有限時間で解放し、変更要求を自動再送しません。
返事を失った操作は未実行とは限らないので、「結果不明」を成功や停止へ置き換えません。

[プラグイン通信](../reference/plugin-protocol)には、期限とプロセス回収の具体的な契約があります。
