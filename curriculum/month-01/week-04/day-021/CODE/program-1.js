const form = document.querySelector('#signup-form');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = form.elements.email.value.trim();
  if (!email.includes('@')) return console.log('Invalid email');
  console.log('Submitted:', email);
});
