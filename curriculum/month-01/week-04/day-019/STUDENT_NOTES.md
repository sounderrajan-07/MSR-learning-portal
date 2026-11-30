# Day 19: Understanding the DOM Tree & Selecting Elements

**Schedule:** Month 1 • Week 4 • Day 19 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Explore how browsers parse HTML into the Document Object Model (DOM) tree and select single or multiple elements reliably with querySelector, querySelectorAll, and getElementById.

## 2. Key Takeaways
- The DOM is a live tree of element, text, and attribute nodes created from HTML.
- querySelector() returns the first matching Element or null; querySelectorAll() returns a NodeList.
- Always use <script defer> in <head> (or place <script> before </body>) so DOM nodes exist.
- Check for null before reading properties on a selected DOM element.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. DOM Tree & Element Selection
- **DOM என்றால் என்ன?** Browser HTML-ஐப் படித்து உருவாக்கும் **Object Tree** தான் DOM (Document Object Model). JS மூலம் HTML-ஐ மாற்ற DOM பாலமாக உள்ளது.
- **Modern Selectors:**
  - `document.querySelector('.card')` — முதல் பொருந்தும் element-ஐத் தரும்.
  - `document.querySelectorAll('.card')` — அனைத்துப் பொருந்தும் elements-ஐயும் **NodeList**-ஆகத் தரும்.
  - `document.getElementById('hero-title')` — ID மூலம் வேகமாகத் தேட.
- **Script Placement:** `<script defer src="app.js"></script>` பயன்படுத்தினால் HTML முழுவதும் parse ஆன பிறகே JS இயங்கும்.
