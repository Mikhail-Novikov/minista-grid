import '@/styles'
import { Head } from 'minista'
import Header from '@/layouts/Header'
import Content from '@/layouts/Content'

export default (props) => {
  const {
    children,
    title,
    url,
    isHeaderFixed,
    ogType='website | article | landing | profile | product | video | music | book',
    urlSite='https://www.site.ru',
    appName='site name',
    appNameMobile='app name mobile',
    description='site description',
    ogSiteName='site name',
  } = props

  return (
    <>
      <Head htmlAttributes={{ lang: 'ru' }}>
        <title>{title || 'site'}</title>
        <meta name="theme-color" content="#000" />
        <meta name="msapplication-navbutton-color" content="#000" />
        <meta name="apple-mobile-web-app-status-bar-style" content="#000" />
        <meta name="application-name" content={appName} />
        <meta name="apple-mobile-web-app-title" content={appNameMobile} />

        <meta property="og:title" content={title} />
        <meta property="og:locale" content="ru" />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={urlSite} />
        <meta property="og:site_name" content={ogSiteName} />
        <meta property="og:type" content={ogType} />
        <meta property="og:image" content={urlSite + '/img/cover.jpg'} />

        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" type="image/png" sizes="128x128" href="/favicon-192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/favicon-512.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="preload" as="font" href="/fonts/Manrope-Regular.woff2" type="font/woff2" crossorigin="anonymous" />
        <link rel="preload" as="font" href="/fonts/Manrope-Bold.woff2" type="font/woff2" crossorigin="anonymous" />
        <link rel="manifest" crossorigin="use-credentials" href="/manifest.json" />
        <link rel="canonical" href={urlSite} />

        {/* todo перенести в конец body */}
        <script src="/src/main.js" type="module" />
      </Head>
      <Header url={url} isFixed={isHeaderFixed} />
      <Content isResetPaddingTop={isHeaderFixed}>
        {children}
      </Content>
    </>
  )
}
