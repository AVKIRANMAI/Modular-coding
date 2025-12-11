// scripts/signup.js
import { createNavbar } from '../components/navbar.js';
import { createFooter } from '../components/footer.js';


// render navbar & footer
const navPlaceholder = document.getElementById('nav-placeholder');
if (navPlaceholder) navPlaceholder.appendChild(createNavbar());
const footPlaceholder = document.getElementById('foot-placeholder');
if (footPlaceholder) footPlaceholder.appendChild(createFooter());


const form = document.getElementById('signup-form');
if (form) {
form.addEventListener('submit', (e) => {
e.preventDefault();
const name = form.elements['name'].value.trim();
const email = form.elements['email'].value.trim().toLowerCase();
const password = form.elements['password'].value;


if (!name || !email || !password) {
alert('Please fill all fields');
return;
}


const users = JSON.parse(localStorage.getItem('users') || '[]');
const exists = users.some(u => u.email === email);
if (exists) {
alert('Email already registered. Please login.');
window.location.href = '../pages/login.html';
return;
}


users.push({ name, email, password });
localStorage.setItem('users', JSON.stringify(users));


alert('Signup successful! Please login.');
window.location.href = '../pages/login.html';
});
}