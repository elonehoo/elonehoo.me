import type { ReactNode } from 'react'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router'
import { AppShell } from '../components/AppShell'
import { siteConfig } from '../config'
import '../styles.css'
import 'virtual:uno.css'

const themeScript = `(() => {
  try {
    const saved = localStorage.getItem('color-mode')
    const dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
    document.documentElement.classList.toggle('dark', dark)
  } catch {}
})()`

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: siteConfig.title },
      { name: 'description', content: siteConfig.description },
    ],
    links: [
      { rel: 'icon', href: '/favicon.svg?v=ho-transparent', type: 'image/svg+xml', sizes: 'any' },
      { rel: 'apple-touch-icon', href: '/assets/me/favicon.png?v=ho-transparent', sizes: '180x180' },
    ],
  }),
  component: RootLayout,
  shellComponent: RootDocument,
  notFoundComponent: () => (
    <div className="prose-md">
      <h1>404</h1>
      <p>这个页面不存在。</p>
    </div>
  ),
})

function RootLayout() {
  return (
    <>
      <AppShell>
        <Outlet />
      </AppShell>
      <TanStackDevtools />
    </>
  )
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        {import.meta.env.DEV && (
          <>
            {/* React Scan's shadow DOM can miss Tailwind's @property defaults. */}
            <style>{`
              #react-scan-root {
                --tw-translate-x: 0;
                --tw-translate-y: 0;
                --tw-border-style: solid;
              }
            `}</style>
            <script
              crossOrigin="anonymous"
              src="/node_modules/react-scan/dist/auto.global.js"
            />
            {/* Leave 8px beside the 56px TanStack button and align their centers. */}
            <script>{'window.reactScan?.({ safeArea: { right: 72, bottom: 18 } })'}</script>
          </>
        )}
        <HeadContent />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
        <Scripts />
      </body>
    </html>
  )
}
