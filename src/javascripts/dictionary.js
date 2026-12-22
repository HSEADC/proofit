const filters = document.querySelectorAll('[data-filter]')
const terms = document.querySelectorAll('.catalog .term')
const more = document.querySelector('.catalog__more')
const status = document.querySelector('.catalog__status')
const pageSize = 8
let limit = pageSize
let category = 'all'

function showTerms() {
  let count = 0

  terms.forEach((term) => {
    const matches = category === 'all' || term.dataset.type === category
    if (matches) count++
    term.hidden = !matches || count > limit
  })

  more.hidden = count < pageSize || (limit > pageSize && count <= limit)
  status.textContent = limit > pageSize && count <= limit - pageSize
    ? 'Вы посмотрели все термины.'
    : ''
}

filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((item) => item.setAttribute('aria-pressed', item === button))
    category = button.dataset.filter
    limit = pageSize
    showTerms()
  })
})

more.addEventListener('click', () => {
  limit += pageSize
  showTerms()
})

showTerms()
