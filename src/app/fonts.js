import localFont from 'next/font/local'

export const amsi = localFont({
  src: [
    { path: '../../public/fonts/AmsiPro-Regular.woff2', weight: '400' },
    { path: '../../public/fonts/AmsiPro-SemiBold.woff2', weight: '600' },
    { path: '../../public/fonts/AmsiPro-Bold.woff2', weight: '700' },
    { path: '../../public/fonts/AmsiPro-Black.woff2', weight: '900' },
  ],
  display: 'swap',
})

export const editorial = localFont({
  src: '../../public/fonts/pp-editorial-new-ultrabold-italic.otf',
  style: 'italic',
  weight: '900',
  variable: '--editorial',
})
