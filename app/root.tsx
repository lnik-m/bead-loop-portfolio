import type { PropsWithChildren } from 'react'
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteError,
  type LinksFunction,
  type MetaFunction
} from 'react-router'
import {
  ColorSchemeScript,
  localStorageColorSchemeManager,
  MantineProvider,
  mantineHtmlProps
} from '@mantine/core'
import { I18nProvider, ThemeProvider, ToastProvider } from 'app/providers'
import { useI18n } from 'features/i18n'
import { useTheme } from 'features/theme'
import { ErrorBoundary as ErrorBoundaryComponent } from 'shared/ui'
import { DashboardSkeleton } from './routes/dashboard/loading'
import './globals.css'

const THEME_KEY = 'theme'

const colorSchemeManager = localStorageColorSchemeManager({ key: THEME_KEY })

// Applies the saved theme before the first paint, so that the prerendered
// light markup does not flash for users with the dark theme
const themeClassScript = `try {
  if (localStorage.getItem('${THEME_KEY}') === 'dark')
    document.documentElement.classList.replace('light', 'dark')
} catch (e) {}`

export const links: LinksFunction = () => [
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  {
    rel: 'preconnect',
    href: 'https://fonts.gstatic.com',
    crossOrigin: 'anonymous'
  },
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap'
  }
]

export const meta: MetaFunction = () => {
  const title = 'Bead Loop'
  const description = 'Platform for creating and editing beading patterns'
  const url = 'https://bead-loop.netlify.app/'
  const image = 'https://bead-loop.netlify.app/preview.png'

  return [
    { title },
    { name: 'description', content: description },

    { property: 'og:type', content: 'website' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:image', content: image },
    { property: 'og:url', content: url },

    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: image }
  ]
}

const Document = ({ children }: PropsWithChildren) => {
  const { locale } = useI18n()
  const { theme } = useTheme()
  return (
    // mantineHtmlProps has suppressHydrationWarning: it covers only the
    // attributes of <html>, which the scripts below change before hydration
    <html lang={locale} className={theme} {...mantineHtmlProps}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <ColorSchemeScript localStorageKey={THEME_KEY} />
        <script dangerouslySetInnerHTML={{ __html: themeClassScript }} />
        <Meta />
        <Links />
      </head>
      <body>
        <ToastProvider>
          <div className="bg-bead-loop-light-70 dark:bg-bead-loop-dark-20">
            <MantineProvider
              forceColorScheme={theme}
              colorSchemeManager={colorSchemeManager}
            >
              {children}
            </MantineProvider>
          </div>
        </ToastProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export function Layout({ children }: PropsWithChildren) {
  return (
    <I18nProvider>
      <ThemeProvider>
        <Document>{children}</Document>
      </ThemeProvider>
    </I18nProvider>
  )
}

// Rendered into __spa-fallback.html, which is served for every url except "/"
export function HydrateFallback() {
  return <DashboardSkeleton />
}

export default function App() {
  return <Outlet />
}

export function ErrorBoundary() {
  const error = useRouteError()
  return <ErrorBoundaryComponent error={error} />
}
