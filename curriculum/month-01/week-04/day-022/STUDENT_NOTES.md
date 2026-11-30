# Day 22: Event Bubbling, Delegation & Dynamic UI Lists

**Schedule:** Month 1 • Week 4 • Day 22 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Understand event propagation (capturing, target, bubbling), stopPropagation(), and implement Event Delegation with closest() to handle dynamically added list items efficiently.

## 2. Key Takeaways
- Events bubble upward from the target element through ancestors unless stopPropagation() is called.
- Event delegation attaches one listener to a stable parent container instead of many child nodes.
- Use e.target.closest(selector) so clicks on nested icons inside buttons still match reliably.
- Delegation automatically works for dynamically created DOM elements.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Event Bubbling & Event Delegation
- **Event Bubbling:** ஒரு child button-ஐ click செய்தால், அந்த event அதன் parent -> grandparent -> `document` வரை மேலே செல்லும் (bubbles up).
- **Event Delegation:** 100 list items-க்குத் தனித்தனியாக 100 listeners போடுவதற்குப் பதிலாக, அதன் **parent `<ul>`-க்கு ஒரே ஒரு listener** போட்டு `e.target.closest('button')` மூலம் எது click ஆனது எனக் கண்டறியலாம்!
- **நன்மை:** புதிதாக JS மூலம் சேர்க்கப்படும் dynamic items-க்கும் தானாகவே click வேலை செய்யும்.
