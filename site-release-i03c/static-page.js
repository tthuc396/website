import { initPublicMenu, initCountertopControls } from './page-controls.js';
import './landed-cost.js';

initPublicMenu();
initCountertopControls();

const savedPanel = document.querySelector('#saved-panel');
const savedButton = document.querySelector('#saved-open');
const storageKey = 'asina-lab-selections';
const readSaved = () => {
  try {
    const selections = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(selections) ? selections : [];
  } catch { return []; }
};
let saved = readSaved();
const countSelections = () => {
  for (const count of document.querySelectorAll('[data-saved-count]')) count.textContent = saved.length;
};

function makeElement(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function closeSavedPanel() {
  savedPanel.hidden = true;
  savedButton.focus();
}

function renderSavedPanel() {
  const heading = makeElement('h2', 'Saved for consultation');
  heading.id = 'saved-title';
  const close = makeElement('button', 'Close ×');
  close.setAttribute('aria-label', 'Close saved selections');
  close.addEventListener('click', closeSavedPanel);
  const header = makeElement('div', '', 'panel-head');
  header.append(heading, close);
  const note = makeElement('p', 'Independent review candidates. Final suitability is confirmed during project review.');
  savedPanel.replaceChildren(header, note);

  if (saved.length) {
    const list = makeElement('ul', '', 'saved-list');
    for (const selection of saved) {
      const details = makeElement('div');
      details.append(
        makeElement('small', selection.kind),
        makeElement('h3', selection.name),
        makeElement('p', selection.code || 'Product reference'),
      );
      const remove = makeElement('button', 'Remove ×');
      remove.setAttribute('aria-label', `Remove ${selection.name}`);
      remove.addEventListener('click', () => {
        saved = saved.filter(item => item.key !== selection.key);
        try { localStorage.setItem(storageKey, JSON.stringify(saved)); } catch {}
        countSelections();
        renderSavedPanel();
        savedPanel.querySelector('button').focus();
      });
      const item = makeElement('li');
      item.append(details, remove);
      list.append(item);
    }
    const download = makeElement('button', 'Download selection brief ↗', 'btn');
    download.addEventListener('click', () => {
      const payload = JSON.stringify({
        purpose: 'Independent selections for project review',
        compatibility: 'Confirm during project review',
        selections: saved,
      }, null, 2);
      const link = makeElement('a');
      link.href = URL.createObjectURL(new Blob([payload], { type: 'application/json' }));
      link.download = 'asina-consultation-selections.json';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    });
    savedPanel.append(list, download);
  } else {
    savedPanel.append(makeElement('div', 'Your selection brief is empty. Browse a profile, finish or configuration and choose “Save for review”.', 'empty-state'));
  }

  const next = makeElement('a', 'Continue to consultation ↗', 'outline-btn');
  next.href = '/project-review/';
  savedPanel.append(next);
}

if (savedPanel && savedButton) {
  countSelections();
  savedButton.addEventListener('click', () => {
    renderSavedPanel();
    savedPanel.hidden = false;
    savedPanel.querySelector('button').focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !savedPanel.hidden) closeSavedPanel();
  });
}
