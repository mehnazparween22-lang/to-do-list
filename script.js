document.getElementById('taskForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const taskText = document.getElementById('taskInput').value;
  const taskDateTime = document.getElementById('taskDateTime').value;

  if (!taskText || !taskDateTime) return;

  const li = document.createElement('li');
  li.innerHTML = `
    <span><strong>${taskText}</strong><br><small>${taskDateTime}</small></span>
    <div class="actions">
      <button onclick="markComplete(this)">✔️</button>
      <button onclick="editTask(this)">✏️</button>
      <button onclick="deleteTask(this)">🗑️</button>
    </div>
  `;
  document.getElementById('taskList').appendChild(li);

  document.getElementById('taskForm').reset();
});

function markComplete(button) {
  const li = button.closest('li');
  li.classList.toggle('completed');
}

function deleteTask(button) {
  const li = button.closest('li');
  li.remove();
}

function editTask(button) {
  const li = button.closest('li');
  const taskText = li.querySelector('strong').innerText;
  const taskDateTime = li.querySelector('small').innerText;

  document.getElementById('taskInput').value = taskText;
  document.getElementById('taskDateTime').value = taskDateTime;

  li.remove();
}
