const sliders = document.querySelectorAll('.slider')
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

sliders.forEach((slider) => {
  const track = slider.querySelector('.slider__track')
  const [prev, next] = slider.querySelectorAll('.slider__controls button')
  const slides = Array.from(track.children)
  const loop = slider.classList.contains('slider--cases')

  function position(index) {
    return track.children[index].offsetLeft - track.firstElementChild.offsetLeft
  }

  if (loop) {
    slides.slice(0, 3).forEach((slide) => {
      const copy = slide.cloneNode(true)
      copy.setAttribute('aria-hidden', 'true')
      copy.querySelector('.card__link').tabIndex = -1
      track.append(copy)
    })

    track.addEventListener('scrollend', () => {
      const length = position(slides.length)
      if (track.scrollLeft >= length - 2) {
        track.scrollLeft = Math.max(0, track.scrollLeft - length)
      }
    })
  }

  function move(direction) {
    const end = track.scrollWidth - track.clientWidth
    let left = track.scrollLeft + position(1) * direction

    if (loop) {
      const index = Math.round(track.scrollLeft / position(1)) % slides.length
      if (index === 0 && direction < 0) {
        track.scrollLeft = position(slides.length)
        left = position(slides.length - 1)
      } else {
        if (index === 0) track.scrollLeft = 0
        left = position(index + direction)
      }
    } else {
      if (direction === 1 && track.scrollLeft >= end - 2) left = 0
      if (direction === -1 && track.scrollLeft <= 2) left = end
    }

    track.scrollTo({ left, behavior: reduceMotion.matches ? 'instant' : 'smooth' })
  }

  prev.addEventListener('click', () => move(-1))
  next.addEventListener('click', () => move(1))
})
