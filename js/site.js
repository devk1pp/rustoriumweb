import { text } from './settings.js'
import { animate } from '../vendor/anime.js'

const byId = id => document.getElementById(id)
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const compact = matchMedia('(max-width: 880px)')
const links = byId('sections')
const toggle = byId('menu-toggle')
const config = window.Rustorium || {}

function url(value) {
  try {
    const target = new URL(value)
    if (target.protocol === 'https:' && !target.username && !target.password) return target.href
  } catch {}
  return ''
}

function connect(link, href, unavailable) {
  if (href) {
    link.href = href
    link.removeAttribute('aria-disabled')
  } else {
    link.title = unavailable
    link.setAttribute('aria-description', unavailable)
  }
}

function configure() {
  const ready = config.status === 'published' && typeof config.version === 'string' && config.version.trim()
  const installer = ready && url(config.installerUrl)
  const portable = ready && url(config.portableUrl)
  const download = installer || portable
  const pending = text('Not available yet', 'Пока недоступно')
  for (const link of document.querySelectorAll('[data-link]')) {
    connect(link, url(config[link.dataset.link]), pending)
  }
  connect(byId('download'), download, pending)
  connect(document.querySelector('.nav-release'), download, pending)
  if (installer && portable && installer !== portable) {
    byId('portable').href = portable
    byId('portable').hidden = false
  }
  byId('hero-status').textContent = 'Windows x64 · ' + (download
    ? text('Version ', 'Версия ') + config.version.trim() + (installer ? '' : text(' · Portable', ' · Портативная'))
    : text('In development', 'В разработке'))
}
configure()

function menu(open) {
  toggle.setAttribute('aria-expanded', String(open))
  links.inert = compact.matches && !open
  toggle.querySelector('path').setAttribute('d', open ? 'M5 5l14 14M5 19 19 5' : 'M3 8h18M3 16h18')
}
toggle.hidden = false
menu(false)
const isOpen = () => toggle.getAttribute('aria-expanded') === 'true'
toggle.addEventListener('click', () => menu(!isOpen()))
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && isOpen()) {
    menu(false)
    toggle.focus()
  }
})
for (const event of ['click','focusin']) document.addEventListener(event, e => {
  if (isOpen() && !toggle.contains(e.target) && !links.contains(e.target)) menu(false)
})

const line = byId('nav-line')
const ink = { left:0, right:0 }
let slide
function draw() {
  line.style.transform = 'translateX(' + ink.left + 'px)'
  line.style.width = Math.max(0, ink.right - ink.left) + 'px'
}
function indicate(link) {
  if (compact.matches || !link) {
    line.style.opacity = '0'
    return
  }
  const left = link.offsetLeft
  const right = left + link.offsetWidth
  const forward = left > ink.left
  slide?.cancel()
  if (motion.matches || !ink.right) {
    Object.assign(ink, { left, right })
    draw()
  } else {
    slide = animate(ink, {
      left: { to:left, delay:forward ? 85 : 0 },
      right: { to:right, delay:forward ? 0 : 85 },
      duration:310, ease:'inOut(2)', onUpdate:draw
    })
  }
  line.style.opacity = '1'
}
for (const link of links.querySelectorAll('a')) {
  link.addEventListener('pointerenter', () => indicate(link))
  link.addEventListener('focus', () => indicate(link))
}
links.addEventListener('pointerleave', () => indicate(links.querySelector(':focus-visible')))
links.addEventListener('focusout', () => indicate(null))
compact.addEventListener('change', () => {
  menu(false)
  indicate(null)
})
document.addEventListener('sitelanguagechange', () => {
  configure()
  indicate(null)
  if (!motion.matches) document.querySelector('.intro').animate(
    [{ opacity:.78, translate:'0 2px' }, { opacity:1, translate:'none' }], {duration:210,easing:'ease-out'})
})

const fine = matchMedia('(hover: hover) and (pointer: fine)')
let frame, x, y
function move() {
  frame = 0
  document.body.style.setProperty('--shift-x', x + 'px')
  document.body.style.setProperty('--shift-y', y + 'px')
}
function point(e) {
  if (e.pointerType === 'touch') return
  x = (e.clientX / innerWidth - .5) * 12
  y = (e.clientY / innerHeight - .5) * 8
  if (!frame) frame = requestAnimationFrame(move)
}
function center() {
  cancelAnimationFrame(frame)
  x = y = 0
  move()
}
function parallax() {
  if (fine.matches && !motion.matches && !document.hidden) {
    document.addEventListener('pointermove', point, {passive:true})
  } else {
    document.removeEventListener('pointermove', point)
    center()
  }
}
parallax()
document.documentElement.addEventListener('pointerleave', center)
document.addEventListener('visibilitychange', parallax)
fine.addEventListener('change', parallax)
motion.addEventListener('change', parallax)
if (!motion.matches && !document.hidden) {
  const sweep = animate('.spark', { strokeDashoffset:[10,-102], duration:1500, delay:(_,i)=>i*135, ease:'inOut(2)' })
  motion.addEventListener('change', () => sweep.complete(), {once:true})
}
