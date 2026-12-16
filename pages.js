import { email, formKey, profiles, worldChess, projects, videos, photos, achievements } from './content.js'

const site = 'https://mckindobsidian-oss.github.io/mckind'
const base = '/mckind'
const icon = name => `<svg aria-hidden="true" class="icon-tabler-${name}"><use href="${base}/tabler.svg#${name}"/></svg>`
const arrow = icon('arrow-up-right')
const dot = '<span class="dot">.</span>'
const external = 'target="_blank" rel="noopener noreferrer"'
const profile = ([name, url, mark]) => `<a href="${url}" ${url.startsWith('http') ? external : ''}>${icon(mark)}${name}${arrow}</a>`
const heading = (title, intro) => `<h1>${title}${dot}</h1><p class="lead">${intro}</p>`

const home = `
  <section class="hero">
    <div>
      <p class="kicker">Arena FIDE Master</p>
      <h1>Lakshya<br>Gupta${dot}</h1>
      <p class="lead">I play competitive chess, build apps, and make Minecraft videos on Blockwise.</p>
      <div class="actions">
        <a class="btn" href="${base}/about/">More about me ${icon('arrow-right')}</a>
        <a class="btn secondary" href="${base}/creations/">My creations</a>
      </div>
    </div>
    <img src="${base}/images/knight.webp" width="1254" height="1254" fetchpriority="high" alt="A black knight on a chessboard against an orange sun">
  </section>
  <nav class="profiles" aria-label="Profiles and email">${profiles.map(profile).join('')}</nav>`

function viewer(items, gallery = false) {
  return `<div class="${gallery ? 'gallery' : 'records'}">
    ${items.map(([image, title, detail, category]) => `
      <a href="${base}/images/${image}.webp" data-category="${category || ''}">
        ${gallery ? `<img src="${base}/images/${image}.webp" alt="" loading="lazy">` : ''}
        <strong>${title}</strong><span>${detail}</span>${gallery ? '' : arrow}
      </a>`).join('')}
    </div>
    <dialog aria-label="Image viewer">
      <button aria-label="Close" autofocus>${icon('x')}</button>
      <img alt="">
      <div class="controls">
        <button aria-label="Previous image">${icon('arrow-left')}</button>
        <p aria-live="polite"></p>
        <button aria-label="Next image">${icon('arrow-right')}</button>
      </div>
    </dialog>`
}

const about = `
  <section class="split">
    <div>
      ${heading('About me', 'I’m Lakshya, a student, Arena FIDE Master, and self-taught developer. I’ve been playing tournaments since 2023. My goal is to earn the International Master title.')}
      <p class="lead">Between games I work on <a href="${base}/creations/">Mob</a>, write about space, and share Minecraft videos on <a href="${base}/youtube/">Blockwise</a>.</p>
      <div class="inline-links" id="chess-pathway">
        ${[...profiles.slice(0,3), ['World Chess', worldChess]].map(([name,url]) => `<a href="${url}" ${external}>${name} ${arrow}</a>`).join('')}
      </div>
    </div>
    <img class="portrait" src="${base}/images/lake-selfie.webp" alt="Lakshya Gupta at Brahma Sarovar">
  </section>
  <dl>${[['Rated tournaments','30+'],['Chess.com rating','1550'],['Lichess rating','1500'],['World Chess rating','1500'],['Peak rated win','1800']].map(([stat,n])=>`<div><dt>${stat}</dt><dd>${n}</dd></div>`).join('')}</dl>
  <h2>Selected achievements</h2>${viewer(achievements)}`

const creations = `
  ${heading('Creations', 'A tool I built for focus and a book I wrote about space.')}
  <div class="projects">
    ${projects.map(([name, description, image, action, url]) => `
      <article>
        <img src="${base}/images/${image}.webp" alt="${name}">
        <h2>${name}</h2><p>${description}</p>
        <a class="btn" href="${url}" ${external}>${action} ${arrow}</a>
      </article>`).join('')}
  </div>`

const gallery = `
  ${heading('Gallery', 'Photos from my travels through Jaipur and Kurukshetra.')}
  <div class="filters" role="group" aria-label="Filter photos">
    ${['All photos', ...new Set(photos.map(item => item[3]))].map((name,i) => `<button aria-pressed="${!i}">${name}</button>`).join('')}
  </div>
  ${viewer(photos,true)}`

const youtube = `
  ${heading('Blockwise', 'My YouTube channel for Minecraft PvP, game mechanics, and mod showcases.')}
  <a class="btn" href="${profiles[3][1]}" ${external}>${icon('brand-youtube')} Visit channel ${arrow}</a>
  <div class="shorts">
    ${videos.map(([id,title]) => `<a href="https://www.youtube.com/shorts/${id}" ${external}>
      <div><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="">${icon('player-play')}</div>
      <span>${title}</span> ${arrow}
    </a>`).join('')}
  </div>`

const contact = `
  <div class="split">
    <div>
      ${heading('Get in touch', 'Want to play a game, work together, or ask a question? Send me a message.')}
      <div class="email"><a href="mailto:${email}">${email}</a><button aria-label="Copy email address">${icon('copy')}</button></div>
      <small role="status"></small>
      <div class="inline-links">${[profiles[0],profiles[1],profiles[3]].map(profile).join('')}</div>
    </div>
    <form method="post" action="https://api.web3forms.com/submit">
      <input type="hidden" name="access_key" value="${formKey}">
      <input type="hidden" name="subject" value="Portfolio message for Lakshya Gupta">
      <input type="checkbox" name="botcheck" hidden tabindex="-1" autocomplete="off">
      <label>Your name<input name="name" required autocomplete="name" maxlength="100" pattern=".*\\S.*"></label>
      <label>Email address<input type="email" name="email" required autocomplete="email" maxlength="254"></label>
      <label>Message<textarea required name="message" rows="5" maxlength="5000"></textarea></label>
      <button class="btn">Send message ${icon('send')}</button>
      <p role="status"></p>
    </form>
  </div>`

const routes = [
  ['/', 'Home', home, 'Lakshya Gupta, Arena FIDE Master, app developer, author and creator of Blockwise.'],
  ['/about/', 'About', about, 'My chess journey, ratings and tournament results.'],
  ['/creations/', 'Creations', creations, 'Explore my productivity app Mob and my book Life Beyond Earth.'],
  ['/gallery/', 'Gallery', gallery, 'My photographs from Jaipur and Kurukshetra.'],
  ['/youtube/', 'YouTube', youtube, 'Watch Minecraft shorts on my YouTube channel Blockwise.'],
  ['/contact/', 'Contact', contact, 'Contact Lakshya Gupta for chess games, collaborations and questions.'],
]

function layout([path, label, content, description]) {
  const title = path === '/' ? 'Lakshya Gupta | Chess, Code & Blockwise' : label + ' | Lakshya Gupta'
const nav = ([url,name]) => `<a href="${base}${url}" ${path === url ? 'aria-current="page"' : ''}>${name}</a>`
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${site + path}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${site + path}">
  <meta property="og:image" content="${site}/images/knight.webp">
  <meta name="twitter:card" content="summary">
  <link rel="icon" href="${base}/images/logo.webp">
  <link rel="preload" as="font" type="font/woff2" href="${base}/dm-sans.woff2" crossorigin>
  <link rel="stylesheet" href="${base}/style.css">
  <script>
    if (/^#\\/(about|contact|gallery|youtube|creations)\\/?$/.test(location.hash)) location.replace('${base}' + location.hash.slice(1))
    try { document.documentElement.dataset.theme = localStorage.theme || 'light' } catch {}
  </script>
  <script src="${base}/main.js" defer></script>
  <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Person', name:'Lakshya Gupta', url:site, sameAs:[...profiles.slice(0,4).map(p=>p[1]),worldChess]})}</script>
</head>
<body id="top">
  <a class="skip" href="#main">Skip to content</a>
  <header>
    <a class="brand" href="${base}/"><img width="54" height="54" src="${base}/images/logo.webp" alt="">Lakshya Gupta</a>
    <nav id="menu" aria-label="Main">${routes.slice(0,5).map(nav).join('')}</nav>
    <div class="tools">
      <button id="theme" aria-label="Dark mode">${icon('moon')}${icon('sun')}</button>
      <a class="btn" href="${base}/contact/">Contact ${arrow}</a>
      <button id="toggle" aria-controls="menu" aria-expanded="false" aria-label="Navigation menu">${icon('menu-2')}${icon('x')}</button>
    </div>
  </header>
  <main id="main" class="${path === '/' ? 'home' : 'page'}">${content}</main>
  ${path === '/' ? '' : `<footer>© ${new Date().getFullYear()} Lakshya Gupta<a href="#top">Back to top ${icon('arrow-up')}</a></footer>`}
</body>
</html>`
}

export const pages = Object.fromEntries(routes.map(route => [route[0],layout(route)]))
pages['/404.html'] = layout(['/404.html','Page not found',`${heading('404', 'This page doesn’t exist.')}<a href="${base}/" class="btn">Back home ${icon('arrow-right')}</a>`,'Page not found'])
export const sitemap = `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(([path])=>`<url><loc>${site + base + path}</loc></url>`).join('')}</urlset>`
