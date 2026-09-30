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

  // Order in the array is the priority order shown on screen.
  function move(id, toIndex) {
    const from = tasks.findIndex((t) => t.id === id);
    if (from === -1 || from === toIndex) return;
    const next = [...tasks];
    const [moved] = next.splice(from, 1);
    next.splice(toIndex, 0, moved);
    update(next);
  }

  function makeMoveButton(task, index, step) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'task-move';
    button.dataset.step = String(step);
    button.textContent = step < 0 ? '↑' : '↓';
    button.setAttribute('aria-label', `Move ${step < 0 ? 'up' : 'down'}: ${task.text}`);
    button.disabled = index + step < 0 || index + step >= tasks.length;
    button.addEventListener('click', () => {
      move(task.id, index + step);
      // Keep keyboard focus on the moved task's arrow (or the other one at the ends).
      const row = document.getElementById(`task-${task.id}`)?.closest('.task');
      const same = row?.querySelector(`.task-move[data-step="${step}"]`);
      const other = row?.querySelector(`.task-move[data-step="${-step}"]`);
      (same && !same.disabled ? same : other)?.focus();
    });
    return button;
  }

  // All user text is inserted with textContent, never innerHTML.
  function renderTask(task, index) {
    const item = document.createElement('li');
    item.className = 'task' + (task.done ? ' is-done' : '');
    item.dataset.id = task.id;
    item.draggable = true;
    item.title = 'Drag to reorder';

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

    item.append(checkbox, label, makeMoveButton(task, index, -1), makeMoveButton(task, index, 1), remove);
    return item;
  }

  function render() {
    list.replaceChildren(...tasks.map(renderTask));
    empty.hidden = tasks.length > 0;
  }

  // ---- Drag and drop reordering (mouse). The arrow buttons do the same by keyboard.
  let draggedId = null;

  function dropIndexAt(clientY) {
    const rows = [...list.querySelectorAll('.task')];
    const index = rows.findIndex((row) => {
      const box = row.getBoundingClientRect();
      return clientY < box.top + box.height / 2;
    });
    return index === -1 ? rows.length : index;
  }

  function clearDropMarkers() {
    list.querySelectorAll('.drop-before, .drop-after')
      .forEach((row) => row.classList.remove('drop-before', 'drop-after'));
  }

  list.addEventListener('dragstart', (event) => {
    const row = event.target.closest?.('.task');
    if (!row) return;
    draggedId = row.dataset.id;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', draggedId);
    row.classList.add('is-dragging');
  });

  list.addEventListener('dragover', (event) => {
    if (!draggedId) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    clearDropMarkers();
    const rows = list.querySelectorAll('.task');
    const index = dropIndexAt(event.clientY);
    if (index < rows.length) rows[index].classList.add('drop-before');
    else rows[rows.length - 1]?.classList.add('drop-after');
  });

  list.addEventListener('drop', (event) => {
    if (!draggedId) return;
    event.preventDefault();
    const from = tasks.findIndex((t) => t.id === draggedId);
    let to = dropIndexAt(event.clientY);
    if (from < to) to -= 1;
    move(draggedId, to);
  });

  list.addEventListener('dragend', () => {
    draggedId = null;
    clearDropMarkers();
    list.querySelector('.is-dragging')?.classList.remove('is-dragging');
  });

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
