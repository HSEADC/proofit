import '../stylesheets/media.css'
import '../stylesheets/not-found.css'

const back = document.querySelector('#back')
const home = new URL(back.href)
const root = new URL('./', home)
const previous = window.navigation?.entries().find(entry => entry.index === navigation.currentEntry.index - 1)
const source = previous?.url || document.referrer

if (source) {
  const page = new URL(source)
  const inside = page.origin === root.origin && (
    page.pathname === root.pathname ||
    page.pathname === home.pathname ||
    page.pathname.startsWith(root.pathname + 'pages/')
  )

  if (inside && page.pathname !== location.pathname) {
    back.href = page.href
    if (previous?.url) {
      back.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        history.back()
      })
    }
  }
}
