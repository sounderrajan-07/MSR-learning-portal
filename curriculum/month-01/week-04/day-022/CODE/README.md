# Day 22 Code Demos — Event Bubbling, Delegation & Dynamic UI Lists

### Program 1: Delegated Delete & Toggle on Todo List
```javascript
const list = document.querySelector('#todo-list');
list?.addEventListener('click', (e) => {
  const delBtn = e.target.closest('[data-action="delete"]');
  if (!delBtn) return;
  delBtn.closest('li')?.remove();
});
```
- **Expected Output:** `Removes the clicked todo <li> even for newly added items.`
- **Explanation:** Single parent listener handles all current and future delete buttons.

### Program 2: Stopping Modal Backdrop Bubbling
```javascript
modalBox?.addEventListener('click', (e) => {
  e.stopPropagation();
});
backdrop?.addEventListener('click', () => closeModal());
```
- **Expected Output:** `Clicking inside modalBox keeps it open; clicking backdrop closes it.`
- **Explanation:** Demonstrates stopPropagation() to prevent clicks inside a dialog from closing it.
