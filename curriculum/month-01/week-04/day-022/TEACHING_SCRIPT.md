# Teaching Script — Day 22: Event Bubbling, Delegation & Dynamic UI Lists

## Opening Hook (5 min)
"Today on Day 22, we master **Event Bubbling, Delegation & Dynamic UI Lists** — Understand event propagation (capturing, target, bubbling), stopPropagation(), and implement Event Delegation with closest() to handle dynamically added list items efficiently."

## Concept Walkthrough
- Events bubble upward from the target element through ancestors unless stopPropagation() is called.
- Event delegation attaches one listener to a stable parent container instead of many child nodes.
- Use e.target.closest(selector) so clicks on nested icons inside buttons still match reliably.
- Delegation automatically works for dynamically created DOM elements.

## Live Coding Walkthrough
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
