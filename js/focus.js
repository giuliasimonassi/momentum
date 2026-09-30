import { KEYS, load, save } from './storage.js';

// Shows either the input form or the saved focus. The saved value is kept
// until the user changes it (no automatic daily reset in V1).
export async function initFocus() {
  const form = document.getElementById('focus-form');
  const input = document.getElementById('focus-input');
  const cancel = document.getElementById('focus-cancel');
  const error = document.getElementById('focus-error');
  const display = document.getElementById('focus-display');
  const text = document.getElementById('focus-text');
  const edit = document.getElementById('focus-edit');

  let current = await load(KEYS.focus, '');
  if (typeof current !== 'string') current = '';

  function showDisplay() {
    text.textContent = current;
    error.textContent = '';
    form.hidden = true;
    display.hidden = false;
  }

  function showForm() {
    input.value = current;
    cancel.hidden = current === '';
    display.hidden = true;
    form.hidden = false;
    input.focus();
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const value = input.value.trim();
    if (!value) {
      error.textContent = 'Please enter a focus before saving.';
      input.focus();
      return;
    }
    await save(KEYS.focus, value);
    current = value;
    showDisplay();
    edit.focus();
  });

  input.addEventListener('input', () => { error.textContent = ''; });

  edit.addEventListener('click', showForm);

  cancel.addEventListener('click', () => {
    showDisplay();
    edit.focus();
  });

  form.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && current) {
      showDisplay();
      edit.focus();
    }
  });

  if (current) {
    showDisplay();
  } else {
    form.hidden = false;
    display.hidden = true;
  }
}
