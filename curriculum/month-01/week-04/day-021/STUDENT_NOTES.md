# Day 21: Event Listeners, Event Object & Form Handling

**Schedule:** Month 1 • Week 4 • Day 21 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Respond to user clicks, keyboard input, and form submissions with addEventListener, inspect event.target and event.key, and call event.preventDefault() on forms.

## 2. Key Takeaways
- Always use addEventListener() instead of inline HTML onclick attributes.
- Call event.preventDefault() inside form submit handlers to stop full-page reloads.
- Use FormData(form) or input.value.trim() to read and validate form fields.
- event.target identifies the element that triggered the event; event.key identifies pressed keys.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Event Listeners & Form Handling
- **`addEventListener('click', handler)`:** HTML-இல் `onclick=""` எழுதாமல் JS-இல் `addEventListener` பயன்படுத்துங்கள்.
- **Event Object (`e`):** `e.target` (எந்த element click ஆனது), `e.key` (எந்த key அழுத்தப்பட்டது), `e.currentTarget`.
- **Form Submit & `e.preventDefault()`:** `<form>` submit ஆகும்போது page refresh ஆகாமல் தடுக்க **`e.preventDefault()`** அவசியம்.
- **Live Input Validation:** `input` event மூலம் user type செய்யும்போதே feedback காட்டலாம்.
