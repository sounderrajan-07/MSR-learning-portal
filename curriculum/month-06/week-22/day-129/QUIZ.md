# Quiz — Day 129: Role Dashboards, Analytics & Search/Filter UI

**Q1.** When should Prev button in Pagination be disabled?
   A) page <= 1
   B) page === totalPages
   C) Never
   D) Always

**Q2.** Why clamp progress bar percentages between 0 and 100?
   A) Prevents visual width overflow bugs
   B) Required by SQL
   C) Faster JS
   D) Adds auth

**Q3.** What should render when totalPages <= 1?
   A) Nothing (return null) to keep UI clean
   B) Disabled 10 buttons
   C) 404 error
   D) Alert

**Q4.** Which hook prevents excessive API calls while typing in a dashboard search bar?
   A) useDebounce
   B) useId
   C) useRef
   D) useContext

**Q5.** Why separate Admin analytics widgets from Student dashboard views?
   A) Each role sees only relevant KPIs and permitted actions
   B) Faster CSS
   C) Smaller HTML
   D) Avoids React Router

---
## Answer Key
- **Q1:** A (page <= 1)
- **Q2:** A (Prevents visual width overflow bugs)
- **Q3:** A (Nothing (return null) to keep UI clean)
- **Q4:** A (useDebounce)
- **Q5:** A (Each role sees only relevant KPIs and permitted actions)
