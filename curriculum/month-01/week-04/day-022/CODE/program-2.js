modalBox?.addEventListener('click', (e) => {
  e.stopPropagation();
});
backdrop?.addEventListener('click', () => closeModal());
