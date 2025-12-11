// components/navbar.js
export function createNavbar() {
const nav = document.createElement('nav');
nav.className = 'navbar';
nav.innerHTML = `
<div class="nav-inner">
<a href="../pages/index.html">Home</a>
<a href="../pages/signup.html">Signup</a>
<a href="../pages/login.html">Login</a>
<a href="../pages/todos.html">Todos</a>
</div>
`;
return nav;
}