import React from 'react'
import { DocsThemeConfig } from 'nextra-theme-docs'
import { Logo } from './components/logo'

const config: DocsThemeConfig = {
  logo: <Logo />,
  logoLink: '/',
  color: {
    hue: 207,
    saturation: 93,
    lightness: {
      light: 42,
      dark: 58,
    },
  },
  backgroundColor: {
    light: '247,250,252',
    dark: '17,17,17',
  },
  project: {
    link: 'https://github.com/elias-tawqi3i/app-docs',
  },
  docsRepositoryBase: 'https://github.com/elias-tawqi3i/app-docs',
  footer: {
    content: 'Tawqi3i Mobile Team',
  },
}

export default config
