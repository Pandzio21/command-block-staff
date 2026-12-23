const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
const root = document.documentElement, base = document.body.dataset.base

$('.daynight').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  localStorage.setItem('theme', root.dataset.theme)
}

const menu = $('.menu')
if (!$('.side')) menu.hidden = true
menu.onclick = () => menu.setAttribute('aria-expanded', $('.side').classList.toggle('open'))

$$('.try').forEach(el => {
  const bar = Object.assign(document.createElement('div'), { className: 'bar' })
  bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Abilities')
  bar.append(...['beam', 'electrify', 'placement', 'projectile', 'shield', 'commands'].map((id, i) => {
    const b = Object.assign(document.createElement('button'), { type: 'button', className: 'box' })
    b.setAttribute('aria-label', id); b.setAttribute('aria-pressed', i === 0)
    b.append(...[0, 1].map(on => Object.assign(new Image(180, 120), { src: `${base}/img/box_${id}_${on}.png`, alt: '' })))
    return b
  }))
  el.append(bar)
})
let z = false
addEventListener('keydown', e => { if (e.code === 'KeyZ' && !e.ctrlKey && !e.metaKey) z = true })
addEventListener('keyup', e => { if (e.code === 'KeyZ') z = false })
addEventListener('blur', () => { z = false })
$$('.bar').forEach(bar => {
  const boxes = $$('.box', bar)
  let at = 0
  const pick = i => {
    at = (i + boxes.length) % boxes.length
    boxes.forEach((b, n) => {
      b.setAttribute('aria-pressed', n === at)
      if (b.dataset.id) $('#scene-' + b.dataset.id).hidden = $('#text-' + b.dataset.id).hidden = n !== at
    })
  }
  boxes.forEach((b, i) => { b.onclick = () => pick(i) })
  const area = bar.closest('.home') ? $('.home') : bar
  area.addEventListener('wheel', e => { if (z && e.deltaY) { e.preventDefault(); pick(at + Math.sign(e.deltaY)) } }, { passive: false })
})

const ARGS = ['aqua', 'yellow', 'green', 'pink', 'gold']
$$('pre code').forEach(code => {
  const lines = code.textContent.replace(/\n$/, '').split('\n')
  code.replaceChildren(...lines.flatMap((line, n) => {
    const out = n ? ['\n'] : []
    if (line.trimStart().startsWith('#')) return [...out, paint(line, 'note')]
    let word = 0
    for (const part of line.match(/\s+|<[^>]*>|\[[^\]]*\]|\S+/g) || [])
      out.push(/^\s/.test(part) ? part : word++ ? paint(part, ARGS[(word - 2) % ARGS.length]) : part)
    return out
  }))
  const copy = Object.assign(document.createElement('button'), { type: 'button', className: 'copy', textContent: 'Copy' })
  copy.onclick = () => navigator.clipboard.writeText(lines.join('\n')).then(() => { copy.textContent = 'Copied'; setTimeout(() => { copy.textContent = 'Copy' }, 1500) })
  code.parentElement.append(copy)
})
function paint(text, name) { return Object.assign(document.createElement('span'), { className: 'mc-' + name, textContent: text }) }

const spots = new Map($$('.toc a').map(a => [document.getElementById(decodeURIComponent(a.hash.slice(1))), a]))
if (spots.size) {
  const mark = () => {
    let now = null
    for (const [h, a] of spots) if (h && h.getBoundingClientRect().top < 120) now = a
    for (const a of spots.values()) a.toggleAttribute('data-here', a === now)
  }
  addEventListener('scroll', mark, { passive: true }); mark()
}

const box = $('.search'), input = $('.search input'), list = $('.search ol'), note = $('.search p')
let docs
async function open() {
  box.showModal(); input.select()
  try {
    docs ??= (await (await fetch(base + '/search/search_index.json')).json()).docs.map(d => ({ ...d, title: plain(d.title), text: plain(d.text).replace(plain(d.title) + ' ' + plain(d.title), plain(d.title)) }))
    look()
  } catch { note.textContent = 'The search index did not load. Check your connection and reload the page.' }
}
function plain(html) { return new DOMParser().parseFromString(html, 'text/html').body.textContent.replace(/¶/g, '').replace(/\s+/g, ' ').trim() }
function find(all, query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return []
  return all.map(d => {
    const title = d.title.toLowerCase(), text = d.text.toLowerCase()
    if (!words.every(w => title.includes(w) || text.includes(w))) return null
    const score = words.reduce((n, w) => n + (title === w ? 12 : title.startsWith(w) ? 8 : title.includes(w) ? 5 : 1), d.location.includes('#') ? 0 : 1)
    return { d, score, at: Math.max(0, text.indexOf(words.find(w => text.includes(w)) || '')) }
  }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 12)
}
function look() {
  const hits = find(docs || [], input.value)
  list.replaceChildren(...hits.map(({ d, at }) => {
    const li = document.createElement('li'), a = document.createElement('a'), from = Math.max(0, at - 40)
    a.href = base + '/' + d.location
    const page = docs.find(p => p.location === d.location.split('#')[0])
    a.append(Object.assign(document.createElement('b'), { textContent: page && page !== d ? `${page.title}: ${d.title}` : d.title }), (from ? '…' : '') + d.text.slice(from, from + 130) + (d.text.length > from + 130 ? '…' : ''))
    li.append(a); return li
  }))
  note.textContent = !input.value.trim() ? 'Type an ability, a setting or a key.' : hits.length ? '' : `Nothing about "${input.value.trim()}". Try a shorter word.`
}
input.oninput = look
list.onclick = e => { if (e.target.closest('a')) box.close() }
$('.search form').onsubmit = e => { e.preventDefault(); const a = $('a', list); if (a) { location.href = a.href; box.close() } }
$('.search form button').onclick = () => box.close()
box.onclick = e => { if (e.target === box) box.close() }
$('.find').onclick = open
addEventListener('keydown', e => {
  if (e.key === '/' && !box.open && !e.target.closest('input, textarea')) { e.preventDefault(); open() }
})
