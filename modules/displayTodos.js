// modules/displayTodos.js
// Exports: displayTodos(data)
// Finds element with id 'todos-list' and renders todos there.
export function displayTodos(data) {
const container = document.getElementById('todos-list');
if (!container) return;
container.innerHTML = '';


const list = document.createElement('ul');
list.className = 'todos-ul';


data.forEach(todo => {
const li = document.createElement('li');
li.className = 'todo-item';


const title = document.createElement('span');
title.textContent = todo.title;


const badge = document.createElement('span');
badge.className = 'todo-badge';
badge.textContent = todo.completed ? 'Done' : 'Pending';


if (todo.completed) {
li.classList.add('completed');
}


li.appendChild(title);
li.appendChild(badge);
list.appendChild(li);
});


container.appendChild(list);
}