// Use the original English text as the fallback. Never replace a live control.
const root = document.documentElement
const language = document.getElementById('language')
const theme = document.getElementById('site-theme')
const system = matchMedia('(prefers-color-scheme: dark)')
const labels = [...document.querySelectorAll('[data-ru], [data-aria-ru]')].map(node => {
  const prop = node.hasAttribute('data-aria-ru') ? 'ariaLabel' : node.tagName === 'META' ? 'content' : 'textContent'
  return { node, prop, en: node[prop], ru: node.dataset.ariaRu || node.dataset.ru }
})

export const text = (en, ru) => root.lang === 'ru' ? ru : en
function save(key, value) {
  try { localStorage.setItem('rustorium-' + key, value) } catch {}
}

function updateTheme(value) {
  root.dataset.theme = value
  const dark = value === 'dark'
  theme.setAttribute('aria-pressed', String(dark))
  theme.title = dark ? text('Light site theme', 'Светлая тема сайта') : text('Dark site theme', 'Тёмная тема сайта')
}
function translate() {
  for (const label of labels) label.node[label.prop] = label[root.lang]
  language.textContent = text('RU', 'EN')
  language.title = text('Русский', 'English')
  language.setAttribute('aria-label', text('RU · Switch to Russian', 'EN · Переключить на английский'))
  updateTheme(root.dataset.theme)
}
translate()
language.hidden = theme.hidden = false
language.addEventListener('click', () => {
  root.lang = text('ru', 'en')
  save('language', root.lang)
  translate()
  document.dispatchEvent(new Event('sitelanguagechange'))
})
theme.addEventListener('click', () => {
  root.dataset.preference = root.dataset.theme === 'dark' ? 'light' : 'dark'
  updateTheme(root.dataset.preference)
  save('theme', root.dataset.preference)
})
system.addEventListener('change', e => {
  if (!root.dataset.preference) updateTheme(e.matches ? 'dark' : 'light')
})
