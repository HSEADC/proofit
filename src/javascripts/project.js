const links = document.querySelectorAll('.filters a')

function updateNavigation() {
  const section = location.hash || '#media'
  links.forEach((link) => {
    if (link.hash === section) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}

window.addEventListener('hashchange', updateNavigation)
updateNavigation()
