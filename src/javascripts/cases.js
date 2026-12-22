const filters = document.querySelectorAll('[data-filter]')
const cards = Array.from(document.querySelectorAll('.catalog .card'))
const more = document.querySelector('.catalog__more')
const status = document.querySelector('.catalog__status')
const search = document.querySelector('.catalog__search')
const query = new URLSearchParams(location.search).get('q')?.trim() || ''
const words = normalize(query).split(' ')
const pageSize = 6
const searchText = cards.map((card) => {
  const topics = card.dataset.topics.split(' ')
  const labels = Array.from(filters)
    .filter((button) => topics.includes(button.dataset.filter))
    .map((button) => button.textContent)
  const cover = card.querySelector('img')?.alt || ''
  return normalize([card.innerText, cover, ...labels].join(' '))
})

let topic = 'all'
let limit = pageSize

if (query) {
  search.hidden = false
  search.querySelector('span').textContent = 'Поиск по запросу «' + query + '»'
  document.querySelector('#query').value = query
}

function normalize(text) {
  return text.toLowerCase().replaceAll('ё', 'е').replace(/\s+/g, ' ')
}

function showCards() {
  let count = 0

  cards.forEach((card, index) => {
    const topics = card.dataset.topics.split(' ')
    const matchesTopic = topic === 'all' || topics.includes(topic)
    const matchesSearch = words.every((word) => searchText[index].includes(word))
    const matches = matchesTopic && matchesSearch

    if (matches) count++
    card.hidden = !matches || count > limit
  })

  status.textContent = count ? '' : 'Кейсов не найдено. Попробуйте другую тему или запрос.'
  more.hidden = count <= limit && (count < pageSize || limit > pageSize)
}

filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((item) => item.setAttribute('aria-pressed', item === button))
    topic = button.dataset.filter
    limit = pageSize
    showCards()
  })
})

more.addEventListener('click', () => {
  const previous = document.querySelectorAll('.catalog .card:not([hidden])').length
  limit += pageSize
  showCards()

  const visible = document.querySelectorAll('.catalog .card:not([hidden])')
  if (visible.length === previous) status.textContent = 'Вы посмотрели все кейсы.'
  else visible[previous].querySelector('.card__link').focus()
})

showCards()
