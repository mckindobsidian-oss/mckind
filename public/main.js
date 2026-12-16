const select = selector => document.querySelector(selector)
const theme = select('#theme')
const root = document.documentElement
const base = '/mckind'
for (const element of document.querySelectorAll('a[href^="/"], img[src^="/"], link[href^="/"], use[href^="/"]')) {
  for (const attribute of ['href', 'src']) {
    const value = element.getAttribute(attribute)
    if (value?.startsWith('/') && !value.startsWith(base + '/')) element.setAttribute(attribute, base + value)
  }
}
theme.setAttribute('aria-pressed', root.dataset.theme === 'dark')
theme.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  theme.setAttribute('aria-pressed', root.dataset.theme === 'dark')
  try { localStorage.theme = root.dataset.theme } catch {}
}

const menu = select('#menu')
const toggle = select('#toggle')
function setMenu(open) {
  menu.classList.toggle('open', open)
  toggle.setAttribute('aria-expanded', open)
}
toggle.onclick = () => {
  setMenu(!menu.classList.contains('open'))
  if (menu.classList.contains('open')) menu.querySelector('a').focus()
}
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false)
    toggle.focus()
  }
})
select('header').addEventListener('focusout', event => {
  if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false)
})

const dialog = select('dialog')
if (dialog) {
  const items = [...document.querySelectorAll('[data-category]')]
  const filters = [...document.querySelectorAll('.filters button')]
  filters.forEach((button,i) => {
    button.onclick = () => {
      filters.forEach(filter => filter.setAttribute('aria-pressed', filter === button))
      items.forEach(item => item.hidden = i > 0 && item.dataset.category !== button.textContent)
    }
  })

  const [close, prev, next] = dialog.querySelectorAll('button')
  const image = dialog.querySelector('img')
  let current
  function show(item) {
    current = item
    image.src = item.href
    image.alt = item.querySelector('strong').textContent
    dialog.querySelector('p').textContent = image.alt + ' · ' + item.querySelector('span').textContent
  }
  function move(step) {
    const visible = items.filter(item => !item.hidden)
    show(visible[(visible.indexOf(current) + step + visible.length) % visible.length])
  }
  for (const item of items) {
    item.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return
      event.preventDefault()
      show(item)
      dialog.showModal()
    }
  }
  close.onclick = () => dialog.close()
  prev.onclick = () => move(-1)
  next.onclick = () => move(1)
  dialog.onclick = event => { if (event.target === dialog) dialog.close() }
  dialog.onkeydown = event => {
    if (event.key === 'ArrowLeft') move(-1)
    if (event.key === 'ArrowRight') move(1)
  }
  let startX
  image.ontouchstart = event => startX = event.touches[0].clientX
  image.ontouchend = event => {
    const delta = event.changedTouches[0].clientX - startX
    if (Math.abs(delta) > 55) move(Math.sign(delta))
  }
}

for (const img of document.querySelectorAll('.shorts img')) {
  img.onerror = () => img.hidden = true
  if (img.complete && !img.naturalWidth) img.hidden = true
}

const form = select('form')
if (form) {
  select('.email button').onclick = async () => {
    try {
      await navigator.clipboard.writeText(select('.email a').textContent)
      select('small').textContent = 'Email address copied.'
    } catch {
      select('small').textContent = 'Select the address above to copy it.'
    }
  }
  const submit = form.querySelector('button')
  const status = form.querySelector('p')
  form.onsubmit = async event => {
    event.preventDefault()
    if (submit.disabled) return
    const data = new FormData(form)
    if (!data.get('message').trim()) {
      status.textContent = 'Please enter a message.'
      form.elements.message.focus()
      return
    }
    data.set('from_name', data.get('name').trim())
    submit.disabled = true
    status.textContent = 'Sending…'
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 15000)
    try {
      const response = await fetch(form.action, { method: 'POST', body: data, signal: controller.signal })
      if (!response.ok || !(await response.json()).success) throw new Error()
      form.reset()
      status.textContent = 'Message sent. Thanks for reaching out!'
    } catch {
      status.textContent = 'Couldn’t confirm delivery. Please try again or email me directly.'
    } finally {
      clearTimeout(timer)
      submit.disabled = false
    }
  }
}
