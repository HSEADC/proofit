const episodes = document.querySelectorAll('.podcast')
const filters = document.querySelectorAll('.podcasts [data-filter]')
let current

function selectEpisode(episode) {
  if (current !== episode) {
    current?.querySelector('audio').pause()
    current?.classList.remove('is-current')
    current = episode
  }
  current?.classList.add('is-current')
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60)
  return minutes + ':' + String(Math.floor(seconds % 60)).padStart(2, '0')
}

episodes.forEach((episode) => {
  const button = episode.querySelector('button')
  const audio = episode.querySelector('audio')
  const progress = episode.querySelector('input')
  const time = episode.querySelector('.podcast__time')
  const title = button.textContent.trim().replace(/\s+/g, ' ')
  progress.setAttribute('aria-label', 'Перемотка «' + title + '»')

  function updateButton() {
    episode.classList.toggle('is-playing', !audio.paused)
    button.setAttribute('aria-label', (audio.paused ? 'Слушать' : 'Пауза') + ' «' + title + '»')
  }

  function updateTime() {
    if (!Number.isFinite(audio.duration)) return
    progress.max = audio.duration
    progress.value = audio.currentTime
    progress.style.setProperty('--played', (audio.currentTime / audio.duration) * 100 + '%')
    time.textContent = formatTime(audio.currentTime) + ' / ' + formatTime(audio.duration)
    progress.setAttribute('aria-valuetext', time.textContent)
  }

  button.addEventListener('click', async () => {
    selectEpisode(episode)
    if (!audio.paused) {
      audio.pause()
      return
    }

    try {
      await audio.play()
    } catch (error) {
      if (error.name !== 'AbortError') time.textContent = 'Не удалось включить выпуск'
    }
  })

  progress.addEventListener('input', () => {
    audio.currentTime = progress.valueAsNumber
    updateTime()
  })

  audio.addEventListener('play', updateButton)
  audio.addEventListener('pause', updateButton)
  audio.addEventListener('durationchange', updateTime)
  audio.addEventListener('timeupdate', updateTime)
  audio.addEventListener('ended', () => {
    audio.currentTime = 0
  })

  updateButton()
  updateTime()
})

filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((item) => item.setAttribute('aria-pressed', item === button))
    const topic = button.dataset.filter
    episodes.forEach((episode) => {
      episode.hidden = topic !== 'all' && episode.dataset.topic !== topic
      if (episode.hidden && episode === current) selectEpisode(null)
    })
  })
})
