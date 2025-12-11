// components/footer.js
export function createFooter() {
const footer = document.createElement('footer');
footer.className = 'footer';
footer.innerHTML = `
<div class="footer-inner">
<p>&copy; ${new Date().getFullYear()} Modular Todo App</p>
</div>
`;
return footer;
}