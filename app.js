// Search
const searchInput = document.getElementById('search');
const cards = document.querySelectorAll('#patient-cards .card');

function filterCards() {
  const q = searchInput.value.toLowerCase().trim();
  let visible = 0;

  cards.forEach(card => {
    const text = card.textContent.toLowerCase();
    const match = !q || text.includes(q);
    card.classList.toggle('hidden', !match);
    if (match) visible++;
  });

  // Show/hide no-results message
  let noResults = document.querySelector('.no-results');
  if (visible === 0) {
    if (!noResults) {
      noResults = document.createElement('p');
      noResults.className = 'no-results';
      noResults.textContent = 'Inga dokument matchar din sökning.';
      document.getElementById('patient-cards').appendChild(noResults);
    }
  } else if (noResults) {
    noResults.remove();
  }
}

if (searchInput) {
  searchInput.addEventListener('input', filterCards);
}

// Filter tabs
const tabs = document.querySelectorAll('.tab');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.dataset.filter;

    cards.forEach(card => {
      if (filter === 'all') {
        card.classList.remove('hidden');
      } else {
        const cat = card.dataset.category || '';
        card.classList.toggle('hidden', !cat.includes(filter));
      }
    });

    // Also clear search
    if (searchInput) searchInput.value = '';

    // No-results cleanup
    const noResults = document.querySelector('.no-results');
    if (noResults) noResults.remove();
  });
});

// Smooth scroll offset for sticky header
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
