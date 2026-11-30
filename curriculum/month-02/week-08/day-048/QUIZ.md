# Quiz — Day 48: Month 2 Major Lab: React Movie / Recipe Browser

**Q1.** Which hook prevents firing an API search on every single keystroke?
   A) useDebounce
   B) useRef
   C) useId
   D) useMemo

**Q2.** How should Favorites be shared between SearchPage and DetailPage?
   A) Context + localStorage
   B) URL query only
   C) window.favs
   D) Separate unlinked states

**Q3.** Which route pattern opens a specific movie or recipe detail?
   A) /item
   B) /item/:id
   C) /item/*
   D) /detail?

**Q4.** What should render while API data is loading?
   A) Blank screen
   B) Loading spinner or skeleton
   C) 404 error
   D) Alert popup

**Q5.** How do you check if an item is already in favorites?
   A) favs.some(f => f.id === item.id)
   B) favs.indexOf(item)
   C) favs == item
   D) favs.join()

---
## Answer Key
- **Q1:** A (useDebounce)
- **Q2:** A (Context + localStorage)
- **Q3:** B (/item/:id)
- **Q4:** B (Loading spinner or skeleton)
- **Q5:** A (favs.some(f => f.id === item.id))
