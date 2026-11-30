# Week 8 Assessment Quiz (Days 43–48)

**Q1. (Day 43)** Why use <Link to="/login"> instead of <a href="/login"> in React?
   A) Avoids full page reload and preserves SPA state
   B) Faster CSS
   C) Required for SEO
   D) Works without JS

**Q2. (Day 43)** Which component highlights the currently active route automatically?
   A) Link
   B) NavLink
   C) Route
   D) Outlet

**Q3. (Day 43)** Which path matches unmatched URLs for a 404 page?
   A) /404
   B) /*
   C) *
   D) /error

**Q4. (Day 44)** Which hook extracts :id from /users/:id?
   A) useLocation
   B) useParams
   C) useNavigate
   D) useSearchParams

**Q5. (Day 44)** Which component renders the matched child route inside a parent layout?
   A) Slot
   B) Outlet
   C) Yield
   D) Portal

**Q6. (Day 44)** What does navigate("/dashboard", { replace: true }) do?
   A) Opens new tab
   B) Replaces current history entry so Back skips previous page
   C) Reloads browser
   D) Clears cookies

**Q7. (Day 45)** Does updating ref.current cause a React re-render?
   A) Yes
   B) No
   C) Only in StrictMode
   D) Only with numbers

**Q8. (Day 45)** Which hook caches the result of an expensive calculation?
   A) useRef
   B) useMemo
   C) useState
   D) useId

**Q9. (Day 45)** Which hook caches a function reference between renders?
   A) useCallback
   B) useMemo
   C) useEffect
   D) useContext

**Q10. (Day 46)** What naming convention is mandatory for custom React hooks?
   A) Starts with get
   B) Starts with use
   C) Starts with hook_
   D) All caps

**Q11. (Day 46)** Do two components using useToggle() share the same state?
   A) Yes
   B) No, each gets its own isolated state
   C) Only if props match
   D) Only in production

**Q12. (Day 46)** What problem does useDebounce solve for search inputs?
   A) Avoids firing an API request on every keystroke
   B) Encrypts text
   C) Adds CSS
   D) Fixes 404s

**Q13. (Day 47)** What problem does React Context solve?
   A) Slow CSS
   B) Prop drilling through intermediate components
   C) SQL queries
   D) Image compression

**Q14. (Day 47)** Which hook reads a Context value inside a component?
   A) useProvider
   B) useContext
   C) useGlobal
   D) useStore

**Q15. (Day 47)** Why wrap useContext in a custom hook like useAuth()?
   A) Cleaner imports and throws clear error if Provider is missing
   B) Required by Babel
   C) Makes it async
   D) Avoids JSX

**Q16. (Day 48)** Which hook prevents firing an API search on every single keystroke?
   A) useDebounce
   B) useRef
   C) useId
   D) useMemo

**Q17. (Day 48)** How should Favorites be shared between SearchPage and DetailPage?
   A) Context + localStorage
   B) URL query only
   C) window.favs
   D) Separate unlinked states

**Q18. (Day 48)** Which route pattern opens a specific movie or recipe detail?
   A) /item
   B) /item/:id
   C) /item/*
   D) /detail?

