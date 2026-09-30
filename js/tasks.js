import { KEYS, load, save } from './storage.js';

// Task shape: { id: string, text: string, done: boolean }

function isValidTask(task) {
  return task && typeof task.id === 'string' && typeof task.text === 'string'
    && typeof task.done === 'boolean';
}

function makeId() {
  return crypto.randomUUID();
}

export async function initTasks() {
  const form = document.getElementById('task-form');
  const input = document.getElementById('task-input');
  const error = document.getElementById('task-error');
  const list = document.getElementById('task-list');
  const empty = document.getElementById('task-empty');

  const stored = await load(KEYS.tasks, []);
  let tasks = Array.isArray(stored) ? stored.filter(isValidTask) : [];

  async function update(nextTasks) {
    tasks = nextTasks;
    render();
    await save(KEYS.tasks, tasks);
  }

  // All user text is inserted with textContent, never innerHTML.
  function renderTask(task) {
    const item = document.createElement('li');
    item.className = 'task' + (task.done ? ' is-done' : '');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = `task-${task.id}`;
    checkbox.checked = task.done;
    checkbox.addEventListener('change', () => {
      const done = checkbox.checked;
      update(tasks.map((t) => (t.id === task.id ? { ...t, done } : t)));
      // The list was re-rendered, so move focus to the new checkbox.
      document.getElementById(checkbox.id)?.focus();
    });

    const label = document.createElement('label');
    label.htmlFor = checkbox.id;
    label.className = 'task-text';
    label.textContent = task.text;

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'task-delete';
    remove.textContent = '×';
    remove.setAttribute('aria-label', `Delete task: ${task.text}`);
    remove.addEventListener('click', () => {
      const index = tasks.findIndex((t) => t.id === task.id);
      update(tasks.filter((t) => t.id !== task.id)).then(() => {
        // Keep keyboard focus in the list after deleting.
        const buttons = list.querySelectorAll('.task-delete');
        (buttons[Math.min(index, buttons.length - 1)] ?? input).focus();
      });
    });

    item.append(checkbox, label, remove);
    return item;
  }

  function render() {
    list.replaceChildren(...tasks.map(renderTask));
    empty.hidden = tasks.length > 0;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) {
      error.textContent = 'Please enter a task before adding it.';
      input.focus();
      return;
    }
    error.textContent = '';
    input.value = '';
    await update([...tasks, { id: makeId(), text, done: false }]);
  });

  input.addEventListener('input', () => { error.textContent = ''; });

  render();
}
