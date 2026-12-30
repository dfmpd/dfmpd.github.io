// SPDX-FileCopyrightText: 2026 dot-1245
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { DefaultTheme } from 'vitepress'

export function sidebar(english: boolean): DefaultTheme.SidebarMulti {
  const prefix = english ? '/en' : ''
  return {
    [prefix + '/users/']: [
      {
        text: 'Get Started',
        items: [
          { text: english ? 'Overview' : '読み始める', link: prefix + '/users/' },
        ]
      },
      {
        text: english ? 'Tutorials' : 'チュートリアル',
        items: [
          { text: english ? 'Your first track' : '最初の一曲', link: prefix + '/users/tutorials/first-playback' },
        ]
      },
      {
        text: english ? 'How-to guides' : '目的別の手順',
        items: [
          { text: english ? 'Installation' : 'インストール', link: prefix + '/users/how-to/install' },
          { text: english ? 'Accounts' : 'アカウント', link: prefix + '/users/how-to/accounts' },
          { text: english ? 'Tracks, albums and URLs' : '曲・アルバム・URL', link: prefix + '/users/how-to/library' },
          { text: english ? 'Desktop integration' : 'デスクトップ連携', link: prefix + '/users/how-to/desktop' },
          { text: english ? 'Troubleshooting' : 'トラブルシューティング', link: prefix + '/users/how-to/troubleshooting' },
        ]
      },
      {
        text: english ? 'Reference' : 'リファレンス',
        items: [
          { text: 'CLI', link: prefix + '/users/reference/commands' },
        ]
      },
      {
        text: english ? 'Explanation' : '解説',
        items: [
          { text: english ? 'Playback and queue' : '再生とキュー', link: prefix + '/users/explanation/playback' },
        ]
      },
    ],
    [prefix + '/dev/']: [
      {
        text: 'Start Development',
        items: [
          { text: english ? 'Overview' : '読み始める', link: prefix + '/dev/' },
        ]
      },
      {
        text: english ? 'Explanation' : '解説',
        items: [
          { text: english ? 'Architecture' : 'アーキテクチャ', link: prefix + '/dev/explanation/architecture' },
        ]
      },
      {
        text: english ? 'How-to guides' : '開発の手順',
        items: [
          { text: english ? 'Add a plugin' : 'プラグインを追加する', link: prefix + '/dev/how-to/plugins' },
          { text: english ? 'Connect a Player' : 'Playerを接続する', link: prefix + '/dev/how-to/clients' },
          { text: english ? 'Validate changes' : '変更を検証する', link: prefix + '/dev/how-to/testing' },
        ]
      },
      {
        text: english ? 'Reference' : 'リファレンス',
        items: [
          { text: english ? 'Configuration' : '設定', link: prefix + '/dev/reference/configuration' },
          { text: english ? 'Client API' : 'クライアントAPI', link: prefix + '/dev/reference/client-api' },
          { text: english ? 'Plugin protocol' : 'プラグイン通信', link: prefix + '/dev/reference/plugin-protocol' },
          { text: 'Metadata', link: prefix + '/dev/reference/metadata' },
          { text: english ? 'Compatibility' : '対応範囲', link: prefix + '/dev/reference/compatibility' },
        ]
      },
      {
        text: english ? 'Documentation' : '文書の保守',
        items: [
          { text: english ? 'Writing policy' : '執筆方針', link: prefix + '/dev/maintenance/writing' },
          { text: english ? 'Source register' : '資料台帳', link: prefix + '/dev/maintenance/sources' },
          { text: english ? 'Audit and gaps' : '監査・未確定事項', link: prefix + '/dev/maintenance/audit' },
        ]
      },
    ],
    [prefix + '/ai/']: [
      {
        text: 'For Agents',
        items: [
          { text: english ? 'Task map' : '調査と検証の索引', link: prefix + '/ai/' },
        ]
      },
    ],
  }
}
