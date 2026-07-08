import nextra from 'nextra'

const isGithubActions = process.env.GITHUB_ACTIONS === 'true'
let assetPrefix = ''
let basePath = ''

if (isGithubActions) {
  const repo = process.env.GITHUB_REPOSITORY.replace(/.*\//, '')
  assetPrefix = `/${repo}/`
  basePath = `/${repo}`
}

const withNextra = nextra({
  theme: 'nextra-theme-docs',
  themeConfig: './theme.config.tsx'
})

export default withNextra({
  output: 'export',
  images: { unoptimized: true },
  basePath,
  assetPrefix,
  trailingSlash: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
})
