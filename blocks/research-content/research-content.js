// eslint-disable-next-line import/no-cycle
import { decorateMain } from '../../scripts/scripts.js';
import { loadSections } from '../../scripts/aem.js';

const FIXTURE_ID = /^(article|product|category)\/(p0-control|p1-single|p2-multiple|p3-nested)$/;

function showError(block, message) {
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  status.textContent = message;
  block.replaceChildren(status);
}

export default async function decorate(block) {
  const fixtureId = block.querySelector(':scope > div > div')?.textContent.trim();
  if (!FIXTURE_ID.test(fixtureId)) {
    showError(block, 'Enter a valid research fixture ID in the Research Content block.');
    return;
  }

  const section = block.closest('.section');
  const wrapper = block.closest('.research-content-wrapper');
  if (wrapper?.parentElement !== section || section.children.length !== 1) {
    showError(block, 'Place the Research Content block in its own section.');
    return;
  }

  const url = new URL(`./fixtures/${fixtureId}.html`, import.meta.url);
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Fixture returned HTTP ${response.status}`);
    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    const main = page.querySelector('main');
    if (!main?.firstElementChild?.hasAttribute('data-test-id')) {
      throw new Error('Fixture has no research sections');
    }

    decorateMain(main);
    await loadSections(main);
    section.replaceWith(...main.children);
  } catch {
    showError(block, 'The research fixture could not be loaded.');
  }
}
