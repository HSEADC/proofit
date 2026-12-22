import '../stylesheets/media.css'
import './reading.js'
import '../stylesheets/styleguide.css'

const toggle = document.querySelector('.grid-toggle')
const layouts = document.querySelector('#layouts')
toggle.hidden = false
toggle.addEventListener('click', () => {
  const visible = layouts.classList.toggle('with-grid')
  toggle.setAttribute('aria-pressed', visible)
})
