# Quiz — Day 127: Frontend Shell, Routing & Auth Integration

**Q1.** How do you wrap multiple authenticated pages in one shared Sidebar layout?
   A) Parent Route with ProtectedRoute + AppShell + <Outlet />
   B) Copy-paste Sidebar into 10 files
   C) Use iframe
   D) Reload page

**Q2.** Why call /auth/me when AuthProvider mounts?
   A) Restores authenticated user state on browser refresh
   B) Logs user out
   C) Clears localStorage
   D) Fetches CSS

**Q3.** What happens if authLoading is ignored in ProtectedRoute?
   A) Logged-in users flash/redirect to /login on refresh
   B) Faster load
   C) Better SEO
   D) Nothing

**Q4.** Which library provides lightweight toast notifications in React?
   A) react-hot-toast
   B) morgan
   C) helmet
   D) prisma

**Q5.** How should the Sidebar behave on 375px mobile screens?
   A) Overflow horizontally
   B) Collapse into a toggleable drawer/menu
   C) Hide permanently
   D) Cover entire screen forever

---
## Answer Key
- **Q1:** A (Parent Route with ProtectedRoute + AppShell + <Outlet />)
- **Q2:** A (Restores authenticated user state on browser refresh)
- **Q3:** A (Logged-in users flash/redirect to /login on refresh)
- **Q4:** A (react-hot-toast)
- **Q5:** B (Collapse into a toggleable drawer/menu)
