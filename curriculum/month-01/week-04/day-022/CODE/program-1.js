const list = document.querySelector('#todo-list');
list?.addEventListener('click', (e) => {
  const delBtn = e.target.closest('[data-action="delete"]');
  if (!delBtn) return;
  delBtn.closest('li')?.remove();
});
