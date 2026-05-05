// ================================
// TASK 2 — JAVASCRIPT
// Form Validation + To-Do List
// ================================


// ---- PART 1: FORM VALIDATION ----

function validateForm() {
  let isValid = true;

  // Get all values
  const name    = document.getElementById('name');
  const email   = document.getElementById('email');
  const phone   = document.getElementById('phone');
  const subject = document.getElementById('subject');
  const message = document.getElementById('message');

  // Reset all first
  clearErrors();

  // Validate Name — must not be empty
  if (name.value.trim() === '') {
    showError('name', 'nameError');
    isValid = false;
  } else {
    showValid('name');
  }

  // Validate Email — must match email format
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value.trim())) {
    showError('email', 'emailError');
    isValid = false;
  } else {
    showValid('email');
  }

  // Validate Phone — must be 10 digits
  const phonePattern = /^[0-9]{10}$/;
  if (!phonePattern.test(phone.value.trim())) {
    showError('phone', 'phoneError');
    isValid = false;
  } else {
    showValid('phone');
  }

  // Validate Subject — must not be empty
  if (subject.value.trim() === '') {
    showError('subject', 'subjectError');
    isValid = false;
  } else {
    showValid('subject');
  }

  // Validate Message — must be at least 10 characters
  if (message.value.trim().length < 10) {
    showError('message', 'messageError');
    isValid = false;
  } else {
    showValid('message');
  }

  // If all valid, show success
  if (isValid) {
    document.getElementById('successMsg').style.display = 'block';
    document.getElementById('contactForm').reset();
    setTimeout(() => {
      document.getElementById('successMsg').style.display = 'none';
    }, 4000);
  }
}

function showError(fieldId, errorId) {
  document.getElementById(fieldId).classList.add('invalid');
  document.getElementById(fieldId).classList.remove('valid');
  document.getElementById(errorId).classList.add('show');
}

function showValid(fieldId) {
  document.getElementById(fieldId).classList.add('valid');
  document.getElementById(fieldId).classList.remove('invalid');
}

function clearErrors() {
  const fields = ['name', 'email', 'phone', 'subject', 'message'];
  fields.forEach(id => {
    const el = document.getElementById(id);
    el.classList.remove('invalid', 'valid');
  });
  document.querySelectorAll('.error-msg').forEach(e => e.classList.remove('show'));
  document.getElementById('successMsg').style.display = 'none';
}


// ---- PART 2: TO-DO LIST ----

let tasks = [];     // array to store all task objects
let currentFilter = 'all';

function addTask() {
  const input = document.getElementById('todoInput');
  const text = input.value.trim();

  if (text === '') {
    input.focus();
    return;
  }

  // Create task object
  const task = {
    id: Date.now(),       // unique id using timestamp
    text: text,
    completed: false
  };

  tasks.push(task);       // add to array
  input.value = '';       // clear input
  input.focus();

  renderTasks();          // update the display
}

// Press Enter to add task
function handleEnter(event) {
  if (event.key === 'Enter') {
    addTask();
  }
}

function toggleTask(id) {
  // Find the task by id and flip its completed status
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  renderTasks();
}

function deleteTask(id) {
  // Remove task with this id from array
  tasks = tasks.filter(task => task.id !== id);
  renderTasks();
}

function clearCompleted() {
  tasks = tasks.filter(task => !task.completed);
  renderTasks();
}

function filterTasks(filter, btn) {
  currentFilter = filter;

  // Update active button
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  renderTasks();
}

function renderTasks() {
  const list = document.getElementById('todoList');
  list.innerHTML = '';  // clear current list

  // Filter tasks based on current filter
  let filtered = tasks;
  if (currentFilter === 'active')    filtered = tasks.filter(t => !t.completed);
  if (currentFilter === 'completed') filtered = tasks.filter(t => t.completed);

  // If no tasks to show
  if (filtered.length === 0) {
    list.innerHTML = '<p style="color:#64748b; font-size:0.9rem; padding: 1rem 0;">No tasks here.</p>';
  }

  // Build each task item
  filtered.forEach(task => {
    const li = document.createElement('li');
    li.className = 'todo-item' + (task.completed ? ' completed' : '');

    li.innerHTML = `
      <input type="checkbox" class="todo-checkbox" ${task.completed ? 'checked' : ''}
        onchange="toggleTask(${task.id})">
      <span class="task-text">${task.text}</span>
      <button class="btn-delete" onclick="deleteTask(${task.id})">✕</button>
    `;

    list.appendChild(li);
  });

  // Update count — only count active (not completed) tasks
  const remaining = tasks.filter(t => !t.completed).length;
  document.getElementById('taskCount').textContent =
    remaining + (remaining === 1 ? ' task remaining' : ' tasks remaining');
}