import { cpSync, mkdirSync, writeFileSync } from 'node:fs'
import { pages, sitemap } from './pages.js'

cpSync('public', 'dist', { recursive: true })
for (const [path, html] of Object.entries(pages)) {
  if (path.endsWith('/')) mkdirSync('dist' + path, { recursive: true })
  writeFileSync('dist' + path + (path.endsWith('/') ? 'index.html' : ''), html)
}
writeFileSync('dist/sitemap.xml', sitemap)
console.log('Built static site in dist/')
