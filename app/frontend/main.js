// Talks to the backend routes: GET /health, GET /items

async function loadHealth() {
  const badge = document.getElementById('health');
  const db = document.getElementById('db');
  try {
    const res = await fetch('/health');
    const data = await res.json();
    badge.textContent = data.status;
    badge.className = 'badge ' + (data.status === 'ok' ? 'ok' : 'error');
    db.textContent = 'Database: ' + data.db;
  } catch {
    badge.textContent = 'unreachable';
    badge.className = 'badge error';
    db.textContent = '';
  }
}

async function loadItems() {
  const list = document.getElementById('items');
  const status = document.getElementById('items-status');
  list.replaceChildren();
  status.textContent = 'Loading…';
  try {
    const res = await fetch('/items');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const items = await res.json();
    for (const item of items) {
      const li = document.createElement('li');
      li.textContent = item.name; // textContent avoids HTML injection
      list.appendChild(li);
      const btn = document.createElement('button');
      btn.textContent = 'Remove';
      btn.addEventListener('click', () => removeItem(item._id));
      li.appendChild(btn);
    }
    status.textContent = items.length === 0 ? 'No items yet.' : items.length + ' item(s)';
  } catch (err) {
    status.textContent = 'Failed to load items: ' + err.message;
  }
}

async function addItem(name) {
  await fetch('/items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });
  loadItems();  
}

async function removeItem(id) {
  await fetch('/items/' + id, {
    method: 'DELETE',
  });
  loadItems();
}

document.getElementById('add-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = document.getElementById('new-item');
  addItem(input.value.trim());
  input.value = '';
});

document.getElementById('refresh').addEventListener('click', () => {
  loadHealth();
  loadItems();
});

loadHealth();
loadItems();
