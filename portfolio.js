const drawing = document.querySelector('#drawing');
const knotButtons = document.querySelectorAll('[data-knot]');
const drawings = {
  trefoil: ['Trefoil knot', 'Copper wire mesh tracing a three-crossing trefoil knot'],
  cinquefoil: ['Cinquefoil knot', 'Copper wire mesh tracing a five-crossing cinquefoil knot']
};
document.querySelector('.drawing-controls').hidden = false;
for (const button of knotButtons) {
  button.addEventListener('click', () => {
    const knot = button.dataset.knot;
    drawing.src = 'assets/' + knot + '.webp';
    drawing.alt = drawings[knot][1];
    document.querySelector('#drawing-title').textContent = drawings[knot][0];
    for (const option of knotButtons) option.setAttribute('aria-pressed', String(option === button));
  });
}

const filters = document.querySelectorAll('[data-filter]');
const search = document.querySelector('input[type=search]');
const projects = document.querySelectorAll('[data-category]');
let category = 'all';
function filterProjects() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  for (const project of projects) {
    project.hidden = !(category === 'all' || project.dataset.category === category)
      || !project.textContent.toLowerCase().includes(query);
    if (!project.hidden) count++;
  }
  document.querySelector('#results').textContent = count
    ? count + (count === 1 ? ' project shown' : ' projects shown')
    : 'No matching projects. Try another category or search term.';
}
document.querySelector('.tools').hidden = false;
search.addEventListener('input', filterProjects);
for (const filter of filters) {
  filter.addEventListener('click', () => {
    category = filter.dataset.filter;
    for (const option of filters) option.setAttribute('aria-pressed', String(option === filter));
    filterProjects();
  });
}

const copy = document.querySelector('#copy');
if (navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const status = document.querySelector('#copy-status');
    try {
      await navigator.clipboard.writeText('varshithreddy5623@gmail.com');
      status.textContent = 'Email copied.';
    } catch {
      status.textContent = 'Select the email address to copy it.';
    }
  });
}

const desks = document.querySelector('.desks');
const capacity = document.querySelector('#capacity');
const seats = Array.from(desks.children);
function updateHall() {
  const count = Number(capacity.value);
  seats.forEach((seat, index) => seat.classList.toggle('filled', index < count));
  document.querySelector('#occupied').textContent = count + ' / 16 seats';
}
document.querySelector('.slider').hidden = false;
capacity.addEventListener('input', updateHall);
updateHall();
