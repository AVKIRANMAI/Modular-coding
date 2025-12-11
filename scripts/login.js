// scripts/login.js
import { createNavbar } from '../components/navbar.js';
import { createFooter } from '../components/footer.js';


const navPlaceholder = document.getElementById('nav-placeholder');
if (navPlaceholder) navPlaceholder.appendChild(createNavbar());
const footPlaceholder = document.getElementById('foot-placeholder');
if (footPlaceholder) footPlaceholder.appendChild(createFooter());


const form = document.getElementById('login-form');
if (form) {
form.addEventListener('submit', (e) => {
e.preventDefault();
const email = form.elements['email'].value.trim().toLowerCase();
const password = form.elements['password'].value;


const users = JSON.parse(localStorage.getItem('users') || '[]');
const user = users.find(u => u.email === email && u.password === password);
if (!user) {
alert('Invalid credentials.');
return;
}


localStorage.setItem('loggedInUser', JSON.stringify({ name: user.name, email: user.email }));
// Redirect to todos page
window.location.href = '../pages/todos.html';
});
}