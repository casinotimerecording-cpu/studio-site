// Build the record wall from RECORDS (defined in js/records.js).
function renderCovers() {
  const grid = document.getElementById('cover-grid');
  if (!grid || typeof RECORDS === 'undefined') return;

  for (const rec of RECORDS) {
    const li = document.createElement('li');
    // Real link -> <a> opening in a new tab; no link yet -> plain <div>.
    const tile = document.createElement(rec.link ? 'a' : 'div');
    tile.className = 'cover';
    if (rec.link) {
      tile.href = rec.link;
      tile.target = '_blank';
      tile.rel = 'noopener';
    }

    if (rec.cover) {
      const img = document.createElement('img');
      img.src = rec.cover;
      img.alt = `${rec.title} by ${rec.artist}`;
      img.loading = 'lazy';
      tile.append(img);
    } else {
      const ph = document.createElement('span');
      ph.className = 'cover-placeholder';
      ph.setAttribute('aria-hidden', 'true');
      tile.append(ph);
    }

    const info = document.createElement('span');
    info.className = 'cover-info';
    info.innerHTML = '<strong></strong><span></span><em></em>';
    info.children[0].textContent = rec.title;
    info.children[1].textContent = rec.artist;
    info.children[2].textContent = rec.role || '';
    tile.append(info);

    li.append(tile);
    grid.append(li);
  }
}

renderCovers();

// Keep the footer copyright year current.
document.getElementById('year').textContent = new Date().getFullYear();

// Contact form: submit to Formspree in the background and show the result inline.
const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (form.action.includes('YOUR_FORM_ID')) {
      statusEl.textContent = 'The contact form isn\u2019t connected yet. Please reach out on Instagram for now.';
      return;
    }

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    statusEl.textContent = 'Sending\u2026';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      form.reset();
      form.classList.add('sent');
      statusEl.textContent = 'Thanks! Your message is on its way. I\u2019ll get back to you soon.';
    } catch (err) {
      statusEl.textContent = 'Something went wrong sending that. Please try again, or reach out on Instagram.';
    } finally {
      button.disabled = false;
    }
  });
}
