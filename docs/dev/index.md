<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Start Development

拡張を作る前に、変更したい振る舞いがどのプロセスの責務かを確認します。
Coreはキューと共有状態を持ち、サービス接続や再生エンジンは別の実装が担当します。
Goの基本と、CLIから再生できる環境を前提にしています。

## 仕組みを理解する

[アーキテクチャ](explanation/architecture)では、検索結果がキューに入り、
再生用の入力へ解決されるまでを一曲の流れで説明します。
[再生とキュー](../users/explanation/playback)は利用者から見た操作の意味です。

## 作る・検証する

- [プラグインを追加する](how-to/plugins)：Playbackと複合コネクタの境界を選ぶ
- [Playerクライアントを接続する](how-to/clients)：初期状態、購読、古い要求の扱い
- [変更を検証する](how-to/testing)：通常テストと実環境の受け入れを分ける

## 正確な値を調べる

[設定](reference/configuration)、[クライアントAPI](reference/client-api)、
[プラグイン通信](reference/plugin-protocol)、[Metadata](reference/metadata)に
契約と上限をまとめています。[対応範囲](reference/compatibility)で現在と将来構想を区別できます。

文書を更新するときは[執筆方針](maintenance/writing)へ。
既存資料の所在と矛盾の確認結果は[資料台帳](maintenance/sources)と[文書監査](maintenance/audit)に残しています。
