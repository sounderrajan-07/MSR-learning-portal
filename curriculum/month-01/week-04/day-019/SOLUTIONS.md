# Solutions — Day 19: Understanding the DOM Tree & Selecting Elements

### Program 1: Selecting & Iterating DOM Cards
```javascript
const heading = document.querySelector('h1');
const cards = document.querySelectorAll('.course-card');
if (heading) console.log('Heading:', heading.textContent);
console.log('Total cards:', cards.length);
```
- **Expected Output:** `Logs heading text and count of .course-card elements in the page.`
- **Explanation:** Uses null-safe querySelector and NodeList length inspection.

### Program 2: Traversing Parent & Sibling Nodes
```javascript
const activeItem = document.querySelector('.nav-item.active');
if (activeItem) {
  console.log('Parent:', activeItem.parentElement?.tagName);
  console.log('Next:', activeItem.nextElementSibling?.textContent);
}
```
- **Expected Output:** `Logs parent tag name and next sibling item text.`
- **Explanation:** Demonstrates element-only traversal properties parentElement and nextElementSibling.
