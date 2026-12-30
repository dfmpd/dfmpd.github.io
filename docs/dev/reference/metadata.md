<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Metadata・Artwork・Lyrics・Chapters

情報の取得対象は `{instance_id,kind,id}` のSubjectです。
同じ曲IDでも、インスタンスが違えば別の対象です。
Sourceの私有Descriptorや、録音を照合する外部IDとは役割が違います。

## 能力と採用

新しい公式コネクタではArtworkとLyricsをMetadataの任意操作として宣言します。
GoのDTOパッケージや既存の公開APIは維持しています。古いカテゴリ宣言との互換は明示的に確認します。

CoreはSourceの情報を優先し、設定されたMetadataプロバイダーで不足を補います。
基本情報は不足フィールドを補完しますが、Artist/Creditの一覧やチャプター集合は単位ごと採用します。
異なる時間軸の断片を混ぜたり、似た曲名から同じ録音と決めたりしません。
出典は `field_providers`、取得結果の版は `information_id` で確認できます。

## 元FLACの検査

Navidromeの `source.inspect` は再生Resolveとは別に元ファイルを参照します。
Coreは一回GET・要求寿命内・先頭16 MiBだけのリソースをInspectorへ渡し、
元URLや認証ヘッダーは渡しません。FileMetadataはFLACヘッダーとVorbisコメントを解析します。
mpvのチャプター抽出には依存しません。

現在はFLACの基本情報・Credits・CHAPTERタグを扱います。
CUESHEET、埋め込み画像、追加形式、自動指紋照合は未実装です。
組み込みLocal Sourceはこの外部inspection契約にまだ対応していません。

## 取得上限

| 対象 | 上限／規則 |
| --- | --- |
| Metadata採用結果 | フレーム化前48 KiB。16 Subject、5分のキャッシュ |
| Artwork | 1画像16 MiB、1チャンク32768バイト。PNG/JPEG |
| Lyrics | 1文書2 MiB、1チャンク32768バイト |
| Chapters | 最大128。開始位置は有限・非負・昇順。終了位置は重複しない |
| Credits | 最大64 |

画像IDと歌詞document_idは不変な表現を指します。キャッシュから失効した場合は再取得します。
分割取得ではSubject・ID・offset・totalを検証し、別文書のチャンクを結合しません。

## 歌詞と時刻

main、pronunciation、translationは独立レイヤーです。
行数、言語、時間が一対一に揃うとは限りません。歌唱担当Agentも保持します。
正の `offset_ms` は早く表示する指定です。
cueの `byte_start` / `byte_end` は、元のCueLine.valueのUTF-8バイトに対する両端を含む範囲です。
文字列の正規化後へ元の位置を当てたり、JavaScriptのUTF-16添字として使ったりしません。
Navidrome APIが提供しない翻訳・読み・元TTMLの情報を復元するものではありません。

## 現在曲と更新

情報採用はIdentity・再生generation・Source registry revisionが一致するときだけ行います。
情報の更新は `information_revision` を進め、曲の再生generationは変えません。
`refresh` は再取得であり、再生・再読み込み・シークは行いません。

Chaptersの結果は `value` / `empty` / `unsupported` / `unavailable` を区別します。
チャプター移動は、取得時のboot_idとgenerationを付けたSetPositionを使います。
詳細なフィールドは[元のMetadata契約](https://github.com/dfmpd/dfmpd/blob/main/docs/metadata.md)を参照してください。
