// SPDX-FileCopyrightText: 2026 dot-1245
// SPDX-License-Identifier: AGPL-3.0-or-later

import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'
import { sidebar } from './navigation'

const footer = {
  message: '<a href="https://github.com/dfmpd/dfmpd.github.io/blob/main/LICENSES/CC-BY-SA-4.0.txt" aria-label="Documentation: Creative Commons Attribution-ShareAlike 4.0">CC BY-SA 4.0</a> / <a href="https://github.com/dfmpd/dfmpd.github.io/blob/main/LICENSE" aria-label="Site code: GNU Affero General Public License version 3 or later">AGPL 3.0+</a> · Copyright © 2026 dot-1245'
}

export default withMermaid(defineConfig({
  title: 'DFMPD',
  description: 'A modular music daemon from FLOSS hell.',
  base: '/',
  cleanUrls: false,
  locales: {
    root: {
      label: '日本語',
      lang: 'ja-JP',
      themeConfig: {
        nav: [
          { text: 'Get Started', link: '/users/' },
          { text: 'Start Development', link: '/dev/' },
          { text: 'For Agents', link: '/ai/' }
        ],
        sidebar: sidebar(false),
        outline: { label: 'このページの内容', level: [2, 3] },
        docFooter: { prev: '前のページ', next: '次のページ' },
        returnToTopLabel: 'ページ上部へ戻る',
        sidebarMenuLabel: 'メニュー',
        darkModeSwitchLabel: '表示テーマ',
        langMenuLabel: '言語',
        skipToContentLabel: '本文へ移動',
        footer
      }
    },
    en: {
      label: 'English',
      lang: 'en',
      themeConfig: {
        nav: [
          { text: 'Get Started', link: '/en/users/' },
          { text: 'Start Development', link: '/en/dev/' },
          { text: 'For Agents', link: '/en/ai/' }
        ],
        sidebar: sidebar(true),
        outline: { label: 'On this page', level: [2, 3] },
        docFooter: { prev: 'Previous page', next: 'Next page' },
        returnToTopLabel: 'Return to top',
        sidebarMenuLabel: 'Menu',
        darkModeSwitchLabel: 'Appearance',
        langMenuLabel: 'Language',
        skipToContentLabel: 'Skip to content',
        footer
      }
    }
  },
  vite: {
    optimizeDeps: {
      // Mermaid's dynamic imports hide these CommonJS modules from Vite's scan.
      include: ['fastdom', 'fastdom/extensions/fastdom-promised.js']
    }
  },
  mermaid: {
    securityLevel: 'strict',
    startOnLoad: false,
    flowchart: { htmlLabels: false }
  },
  themeConfig: {
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '検索', buttonAriaLabel: '文書を検索' },
              modal: {
                displayDetails: '詳細を表示',
                resetButtonTitle: '検索をクリア',
                backButtonTitle: '戻る',
                noResultsText: '検索結果がありません',
                footer: { selectText: '選択', navigateText: '移動', closeText: '閉じる' }
              }
            }
          }
        }
      }
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/dfmpd' }]
  }
}))
