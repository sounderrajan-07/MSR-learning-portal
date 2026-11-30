# Solutions — Day 21: Event Listeners, Event Object & Form Handling

### Program 1: Prevent-Default Form Submit Handler
```javascript
const form = document.querySelector('#signup-form');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = form.elements.email.value.trim();
  if (!email.includes('@')) return console.log('Invalid email');
  console.log('Submitted:', email);
});
```
- **Expected Output:** `Validates email without reloading the page.`
- **Explanation:** Uses preventDefault() and form.elements for clean form handling.

### Program 2: Keyboard Shortcut Listener
```javascript
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    console.log('Close active modal');
  }
});
```
- **Expected Output:** `Logs modal close action whenever Escape key is pressed.`
- **Explanation:** Inspects event.key for accessible keyboard interactions.
