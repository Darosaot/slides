const searchInput = document.querySelector('#search');
const items = [...document.querySelectorAll('.presentation-item')];
const sections = [...document.querySelectorAll('.archive-section')];
const resultCount = document.querySelector('#result-count');
const emptyState = document.querySelector('#empty-state');
const clearButton = document.querySelector('#clear-filters');

function normalise(value) {
  return value.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function applyFilter() {
  const query = normalise(searchInput.value.trim());
  let visible = 0;

  items.forEach((item) => {
    const show = !query || normalise(item.dataset.search).includes(query);
    item.hidden = !show;
    if (show) visible += 1;
  });
  sections.forEach((section) => {
    section.hidden = !section.querySelector('.presentation-item:not([hidden])');
  });

  resultCount.textContent = `${visible} presentation${visible === 1 ? '' : 's'}`;
  emptyState.hidden = visible !== 0;
}

searchInput.addEventListener('input', applyFilter);
clearButton.addEventListener('click', () => {
  searchInput.value = '';
  applyFilter();
  searchInput.focus();
});
