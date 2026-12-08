export function initPublicMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (!toggle || !nav) return;
  const setOpen = open => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false);
  });
}

export function initCountertopControls(updateImages) {
  const dialog = document.querySelector('#detail-drawer');
  if (!dialog) return;
  dialog.addEventListener('close', () => dialog.classList.remove('countertop-image-detail'));
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.closest('.close-detail')) dialog.close();
  });

  const collectionField = document.querySelector('#countertop-collection');
  const searchField = document.querySelector('#countertop-search');
  const cards = [...document.querySelectorAll('#countertop-surface-grid .countertop-catalog-item')];
  const resultCount = document.querySelector('#countertop-result-count');
  const emptyState = document.querySelector('#countertop-no-results');
  const filter = () => {
    const collection = collectionField?.value || 'All';
    const query = searchField?.value.trim().toLowerCase() || '';
    let count = 0;
    for (const card of cards) {
      card.hidden = (collection !== 'All' && card.dataset.surfaceCollection !== collection)
        || !card.dataset.surfaceSearch.includes(query);
      if (!card.hidden) count++;
    }
    if (resultCount) {
      const plural = count === 1 ? '' : 's';
      const suffix = collection === 'All' ? '' : ` · ${collection}`;
      resultCount.textContent = `${count} quartz surface reference${plural}${suffix}`;
    }
    if (emptyState) emptyState.hidden = count > 0;
  };
  collectionField?.addEventListener('change', filter);
  searchField?.addEventListener('input', filter);

  const materialButtons = document.querySelectorAll('[data-surface-material]');
  const panels = document.querySelectorAll('[data-surface-panel]');
  for (const material of materialButtons) {
    material.addEventListener('click', () => {
      for (const button of materialButtons) {
        button.classList.toggle('is-active', button === material);
        button.setAttribute('aria-pressed', String(button === material));
      }
      for (const panel of panels) panel.hidden = panel.dataset.surfacePanel !== material.dataset.surfaceMaterial;
    });
  }

  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-countertop-image]');
    if (!trigger) return;
    const { countertopCode: code, countertopImage: src, countertopKind } = trigger.dataset;
    const isEdge = countertopKind === 'edge';
    const kind = isEdge ? 'edge profile' : 'surface sample';
    const close = document.createElement('button');
    close.className = 'close-detail';
    close.setAttribute('aria-label', `Close ${kind} detail`);
    close.textContent = 'Close ×';
    const figure = document.createElement('figure');
    const image = document.createElement('img');
    if (isEdge) image.className = 'countertop-edge-detail-image';
    image.src = new URL(src, location.origin).href;
    image.alt = `${code} ${isEdge ? 'edge profile' : 'countertop surface'} shown enlarged`;
    const caption = document.createElement('figcaption');
    caption.textContent = `${code} · ${isEdge ? 'Edge profile reference' : 'Surface sample reference'}`;
    figure.append(image, caption);
    const note = document.createElement('p');
    note.textContent = isEdge
      ? 'Edge profile imagery is a visual reference. Confirm the selected edge treatment during project review.'
      : 'Sample imagery is a visual reference. Confirm the selected surface and project suitability during project review.';
    dialog.classList.add('countertop-image-detail');
    dialog.replaceChildren(close, figure, note);
    updateImages?.(dialog);
    dialog.showModal();
  });
}
