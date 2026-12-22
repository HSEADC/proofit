import '../stylesheets/media.css'
import '../stylesheets/not-found.css'

const back = document.querySelector('#back')
if (document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1) {
  back.addEventListener('click', (event) => {
    event.preventDefault()
    history.back()
  })
}
