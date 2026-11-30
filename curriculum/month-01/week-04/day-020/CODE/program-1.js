const btn = document.querySelector('#theme-btn');
btn?.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark-theme');
  btn.textContent = isDark ? 'Light Mode' : 'Dark Mode';
});
