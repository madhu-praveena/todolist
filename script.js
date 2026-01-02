const btn = document.querySelector('#btn');
const ul = document.querySelector('.todolist');
const input = document.querySelector('#inside');

btn.addEventListener('click', addTask);

function addTask() {
  const task = input.value.trim();
  if (!task) return;

  const li = document.createElement('li');
  li.textContent = task;

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'X';
  deleteBtn.classList.add('delete');

  li.appendChild(deleteBtn);
  ul.appendChild(li);

  input.value = '';
  input.focus();

  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    li.remove();
  });

  li.addEventListener('click', () => {
    li.classList.toggle('complete');
  });
}
