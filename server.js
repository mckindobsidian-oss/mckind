import express from 'express'
import { pages, sitemap } from './pages.js'

const app = express()
app.use(express.static('public'))
app.get('/sitemap.xml', (req, res) => res.type('xml').send(sitemap))
for (const [path, html] of Object.entries(pages)) {
  app.get(path, (req, res) => res.send(html))
}
app.use((req, res) => res.status(404).send(pages['/404.html']))

const port = process.env.PORT || 3000
app.listen(port, () => console.log(`Portfolio at http://localhost:${port}`))
