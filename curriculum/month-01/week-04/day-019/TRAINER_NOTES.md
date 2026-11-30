# Trainer Notes — Day 19: Understanding the DOM Tree & Selecting Elements

**Schedule:** Month 1 • Week 4 • Day 19 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Explore how browsers parse HTML into the Document Object Model (DOM) tree and select single or multiple elements reliably with querySelector, querySelectorAll, and getElementById.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- The DOM is a live tree of element, text, and attribute nodes created from HTML.
- querySelector() returns the first matching Element or null; querySelectorAll() returns a NodeList.
- Always use <script defer> in <head> (or place <script> before </body>) so DOM nodes exist.
- Check for null before reading properties on a selected DOM element.

## Live Demo Code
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
