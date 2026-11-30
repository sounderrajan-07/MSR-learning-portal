# Quiz — Day 22: Event Bubbling, Delegation & Dynamic UI Lists

**Q1.** In which phase do standard addEventListener handlers run by default?
   A) Capturing
   B) Bubbling
   C) Pre-render
   D) Idle

**Q2.** Why is event.target.closest(".del-btn") better than checking classList directly?
   A) Matches clicks on child icons inside the button
   B) Removes CSS
   C) Reloads page
   D) Prevents bubbling

**Q3.** What is the main benefit of Event Delegation?
   A) Fewer listeners and automatic support for dynamic elements
   B) Disables forms
   C) Encrypts DOM
   D) Avoids HTML

**Q4.** Which method stops an event from bubbling to parent elements?
   A) e.preventDefault()
   B) e.stopPropagation()
   C) e.cancel()
   D) e.halt()

**Q5.** Where should a delegated click listener be attached?
   A) window only
   B) Each child button
   C) A stable parent container
   D) document.head

---
## Answer Key
- **Q1:** B (Bubbling)
- **Q2:** A (Matches clicks on child icons inside the button)
- **Q3:** A (Fewer listeners and automatic support for dynamic elements)
- **Q4:** B (e.stopPropagation())
- **Q5:** C (A stable parent container)
