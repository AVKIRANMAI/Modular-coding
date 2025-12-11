import { createNavbar } from '../components/navbar.js';
import { createFooter } from '../components/footer.js';
import { displayTodos } from '../modules/displayTodos.js';


// render navbar & footer
const navPlaceholder = document.getElementById('nav-placeholder');
if (navPlaceholder) navPlaceholder.appendChild(createNavbar());
const footPlaceholder = document.getElementById('foot-placeholder');
if (footPlaceholder) footPlaceholder.appendChild(createFooter());


// protect page: only logged-in users
const logged = JSON.parse(localStorage.getItem('loggedInUser') || 'null');
if (!logged) {
alert('You must login first');
window.location.href = '../pages/login.html';
}


// fetch todos and display
async function loadTodos() {
try {
const res = await fetch('https://jsonplaceholder.typicode.com/todos');
if (!res.ok) throw new Error('Failed to fetch');
const data = await res.json();
// optionally limit to first 50
displayTodos(data.slice(0, 50));
} catch (err) {
console.error(err);
const container = document.getElementById('todos-list');
if (container) container.textContent = 'Could not load todos.';
}
}


loadTodos();


// Logout
const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
logoutBtn.addEventListener('click', () => {
localStorage.removeItem('loggedInUser');
window.location.href = '../pages/login.html';
});
}