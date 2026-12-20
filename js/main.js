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
