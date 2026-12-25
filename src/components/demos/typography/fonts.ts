import { useEffect } from 'react'

const FONT_STYLESHEETS = [
  {
    id: 'typo-google-fonts',
    href: 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;500&family=Geist:wght@400;500;600&family=Halant:wght@400;500&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@300..700&family=Lora:wght@400;500&family=Newsreader:opsz,wght@6..72,400;6..72,500&family=Noto+Sans+SC:wght@300..700&family=Noto+Serif+SC:wght@500;600&family=ZCOOL+XiaoWei&display=swap',
  },
  {
    id: 'typo-lxgw-wenkai',
    href: 'https://cdn.jsdelivr.net/npm/lxgw-wenkai-screen-webfont@1.7.0/lxgwwenkaiscreen.css',
  },
  {
    id: 'typo-ia-writer-mono',
    href: 'https://cdn.jsdelivr.net/npm/@fontsource/ia-writer-mono@5/400.css',
  },
  {
    id: 'typo-ia-writer-duo',
    href: 'https://cdn.jsdelivr.net/npm/@fontsource/ia-writer-duo@5/400.css',
  },
  {
    id: 'typo-ia-writer-quattro',
    href: 'https://cdn.jsdelivr.net/npm/@fontsource/ia-writer-quattro@5/400.css',
  },
] as const

let injected = false

export function useTypographyFonts() {
  useEffect(() => {
    if (injected || typeof document === 'undefined')
      return
    injected = true

    for (const sheet of FONT_STYLESHEETS) {
      if (document.getElementById(sheet.id))
        continue
      const link = document.createElement('link')
      link.id = sheet.id
      link.rel = 'stylesheet'
      link.href = sheet.href
      document.head.append(link)
    }
  }, [])
}

export const FONT_STACKS = {
  inter: '\'Inter\', -apple-system, BlinkMacSystemFont, \'Segoe UI\', sans-serif',
  geist: '\'Geist\', \'Inter\', -apple-system, sans-serif',
  halant: '\'Halant\', Georgia, \'Times New Roman\', serif',
  lora: '\'Lora\', Georgia, \'Times New Roman\', serif',
  newsreader: '\'Newsreader\', Georgia, \'Times New Roman\', serif',
  georgia: 'Georgia, Charter, \'Times New Roman\', serif',
  atkinson: '\'Atkinson Hyperlegible Next\', \'Inter\', sans-serif',
  mono: '\'IBM Plex Mono\', ui-monospace, SFMono-Regular, Menlo, monospace',
  iaMono: '\'iA Writer Mono\', \'IBM Plex Mono\', ui-monospace, monospace',
  iaDuo: '\'iA Writer Duo\', \'IBM Plex Mono\', ui-monospace, monospace',
  iaQuattro: '\'iA Writer Quattro\', \'IBM Plex Mono\', ui-monospace, monospace',
  cjkSans: '\'Noto Sans SC\', \'PingFang SC\', \'Hiragino Sans GB\', \'Microsoft YaHei\', sans-serif',
  cjkSerif: '\'Noto Serif SC\', \'Songti SC\', \'STSong\', Georgia, serif',
  cjkKai: '\'LXGW WenKai Screen\', \'Kaiti SC\', \'STKaiti\', serif',
  cjkXiaoWei: '\'ZCOOL XiaoWei\', \'Songti SC\', serif',
} as const
