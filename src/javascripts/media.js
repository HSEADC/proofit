import '../stylesheets/media.css'
import './menu.js'
import { initForm } from '@formspree/ajax/dist/index.mjs'

const page = window.location.pathname
document.querySelectorAll('.site-menu a').forEach((link) => {
  if (link.pathname === page) {
    link.setAttribute('aria-current', 'page')
  } else if (page.startsWith(link.pathname.replace(/\.html$/, '/'))) {
    link.setAttribute('aria-current', 'location')
  }
})

const search = document.querySelector('#search')

const query = search.querySelector('input')
const searchButton = search.querySelector('button')

function toggleSearch(open) {
  query.hidden = !open
  searchButton.setAttribute('aria-expanded', open)
  search.classList.toggle('is-open', open)
  if (open) query.focus()
}

search.addEventListener('submit', (event) => {
  if (!query.hidden && query.value.trim()) return

  event.preventDefault()
  document.querySelector('.menu-open .menu-button')?.click()
  toggleSearch(query.hidden)
})

search.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return
  event.preventDefault()
  toggleSearch(false)
  searchButton.focus()
})

document.addEventListener('pointerdown', (event) => {
  if (!query.hidden && !search.contains(event.target)) toggleSearch(false)
})

search.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !search.contains(event.relatedTarget)) toggleSearch(false)
})

initForm({
  formElement: '.newsletter__form',
  formId: 'xljglvnd',
  useDefaultStyles: false
})
