// script.js - single JS file for the whole project
// Uses localStorage key "todoTasks"

const form = document.getElementById('todo-form');
const taskInput = document.getElementById('task-input');
const dateInput = document.getElementById('date-input');
const todoBody = document.getElementById('todo-body');
const filterSelect = document.getElementById('filter-select');
const searchInput = document.getElementById('search-input');
const deleteAllBtn = document.getElementById('delete-all-btn');
const messageEl = document.getElementById('message');

const STORAGE_KEY = 'todoTasks';

let tasks = loadTasks();
renderTasks();

// Form submit -> add a task
form.addEventListener('submit', (e) => {
  e.preventDefault();
  addTask();
});

filterSelect.addEventListener('change', () => renderTasks());
searchInput.addEventListener('input', () => renderTasks());
deleteAllBtn.addEventListener('click', () => {
  if (!confirm('Delete ALL tasks?')) return;
  tasks = [];
  saveTasks();
  renderTasks();
  showMessage('All tasks deleted');
});

function addTask(){
  const text = taskInput.value.trim();
  const date = dateInput.value;

  if (!text) {
    showMessage('Task cannot be empty', true);
    return;
  }
  if (!date) {
    showMessage('Please choose a due date', true);
    return;
  }

  // create task object
  const task = {
    id: Date.now(),
    text,
    due: date,
    done: false
  };

  tasks.push(task);
  saveTasks();
  renderTasks();
  form.reset();
  taskInput.focus();
  showMessage('Task added');
}

function renderTasks(){
  const filter = filterSelect.value;
  const q = searchInput.value.trim().toLowerCase();
  todoBody.innerHTML = '';

  const filtered = tasks.filter(t => {
    if (filter === 'pending' && t.done) return false;
    if (filter === 'done' && !t.done) return false;
    if (q && !t.text.toLowerCase().includes(q)) return false;
    return true;
  });

  if (filtered.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 4;
    td.style.textAlign = 'center';
    td.style.opacity = '0.7';
    td.textContent = 'No task found';
    tr.appendChild(td);
    todoBody.appendChild(tr);
    return;
  }

  filtered.forEach((t, idx) => {
    const tr = document.createElement('tr');

    // Task text
    const tdTask = document.createElement('td');
    tdTask.textContent = t.text;
    if (t.done) tdTask.classList.add('status-done');
    tr.appendChild(tdTask);

    // Due date
    const tdDue = document.createElement('td');
    tdDue.textContent = formatDate(t.due);
    tr.appendChild(tdDue);

    // Status
    const tdStatus = document.createElement('td');
    tdStatus.textContent = t.done ? 'Done' : 'Pending';
    tdStatus.className = t.done ? 'status-done' : 'status-pending';
    tr.appendChild(tdStatus);

    // Actions
    const tdActions = document.createElement('td');
    tdActions.className = 'actions';

    const btnDone = document.createElement('button');
    btnDone.className = 'btn-small btn-done';
    btnDone.textContent = t.done ? 'Undo' : 'Done';
    btnDone.addEventListener('click', () => toggleDone(t.id));
    tdActions.appendChild(btnDone);

    const btnDelete = document.createElement('button');
    btnDelete.className = 'btn-small btn-delete';
    btnDelete.textContent = 'Delete';
    btnDelete.addEventListener('click', () => deleteTask(t.id));
    tdActions.appendChild(btnDelete);

    tr.appendChild(tdActions);
    todoBody.appendChild(tr);
  });
}

function toggleDone(id){
  const i = tasks.findIndex(t => t.id === id);
  if (i === -1) return;
  tasks[i].done = !tasks[i].done;
  saveTasks();
  renderTasks();
  showMessage(tasks[i].done ? 'Marked as done' : 'Marked as pending');
}

function deleteTask(id){
  if (!confirm('Delete this task?')) return;
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
  showMessage('Task deleted');
}

function saveTasks(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function loadTasks(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  }catch(e){
    console.error(e);
    return [];
  }
}

function formatDate(yymmdd){
  // input: 2025-10-01 -> return dd/mm/yyyy
  if (!yymmdd) return '';
  const parts = yymmdd.split('-');
  if (parts.length !== 3) return yymmdd;
  return parts[2] + '/' + parts[1] + '/' + parts[0];
}

let messageTimer = null;
function showMessage(msg, isError=false){
  messageEl.textContent = msg;
  messageEl.style.color = isError ? 'salmon' : '';
  if (messageTimer) clearTimeout(messageTimer);
  messageTimer = setTimeout(()=> messageEl.textContent = '', 3000);
}