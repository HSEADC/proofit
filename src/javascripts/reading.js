import '../stylesheets/reading.css'

const links = [...document.querySelectorAll('.contents a')]
const sections = links.map((link) => document.querySelector(link.hash))

let previous = links.find(link => link.hasAttribute('aria-current'))

function updateContents() {
  const active = sections.findLastIndex((section) => section.getBoundingClientRect().top <= 90)
  const current = links[Math.max(0, active)]
  if (current === previous) return
  previous?.removeAttribute('aria-current')
  current.setAttribute('aria-current', 'location')
  previous = current

  const nav = current.parentElement
  if (nav.scrollWidth > nav.clientWidth) {
    nav.scrollLeft = current.offsetLeft - (nav.clientWidth - current.offsetWidth) / 2
  }
}

if (links.length) {
  updateContents()
  window.addEventListener('scroll', updateContents, { passive: true })
}
