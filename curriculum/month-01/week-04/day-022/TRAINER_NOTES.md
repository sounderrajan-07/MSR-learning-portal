# Trainer Notes — Day 22: Event Bubbling, Delegation & Dynamic UI Lists

**Schedule:** Month 1 • Week 4 • Day 22 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Understand event propagation (capturing, target, bubbling), stopPropagation(), and implement Event Delegation with closest() to handle dynamically added list items efficiently.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Events bubble upward from the target element through ancestors unless stopPropagation() is called.
- Event delegation attaches one listener to a stable parent container instead of many child nodes.
- Use e.target.closest(selector) so clicks on nested icons inside buttons still match reliably.
- Delegation automatically works for dynamically created DOM elements.

## Live Demo Code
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
