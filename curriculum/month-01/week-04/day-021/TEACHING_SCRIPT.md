# Teaching Script — Day 21: Event Listeners, Event Object & Form Handling

## Opening Hook (5 min)
"Today on Day 21, we master **Event Listeners, Event Object & Form Handling** — Respond to user clicks, keyboard input, and form submissions with addEventListener, inspect event.target and event.key, and call event.preventDefault() on forms."

## Concept Walkthrough
- Always use addEventListener() instead of inline HTML onclick attributes.
- Call event.preventDefault() inside form submit handlers to stop full-page reloads.
- Use FormData(form) or input.value.trim() to read and validate form fields.
- event.target identifies the element that triggered the event; event.key identifies pressed keys.

## Live Coding Walkthrough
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
