# Week 22 Assessment Quiz (Days 127–132)

**Q1. (Day 127)** How do you wrap multiple authenticated pages in one shared Sidebar layout?
   A) Parent Route with ProtectedRoute + AppShell + <Outlet />
   B) Copy-paste Sidebar into 10 files
   C) Use iframe
   D) Reload page

**Q2. (Day 127)** Why call /auth/me when AuthProvider mounts?
   A) Restores authenticated user state on browser refresh
   B) Logs user out
   C) Clears localStorage
   D) Fetches CSS

**Q3. (Day 127)** What happens if authLoading is ignored in ProtectedRoute?
   A) Logged-in users flash/redirect to /login on refresh
   B) Faster load
   C) Better SEO
   D) Nothing

**Q4. (Day 128)** How do you populate React Hook Form fields when opening an Edit modal?
   A) Call reset(itemData) in useEffect
   B) Reload page
   C) Mutate DOM input.value directly
   D) Use var

**Q5. (Day 128)** Why disable the Save button while isSubmitting is true?
   A) Prevents accidental double-creation on slow networks
   B) Changes font
   C) Clears form
   D) Skips validation

**Q6. (Day 128)** What should happen if an optimistic delete API call fails?
   A) Leave item deleted in UI
   B) Restore previous items array and show error toast
   C) Crash app
   D) Log out

**Q7. (Day 129)** When should Prev button in Pagination be disabled?
   A) page <= 1
   B) page === totalPages
   C) Never
   D) Always

**Q8. (Day 129)** Why clamp progress bar percentages between 0 and 100?
   A) Prevents visual width overflow bugs
   B) Required by SQL
   C) Faster JS
   D) Adds auth

**Q9. (Day 129)** What should render when totalPages <= 1?
   A) Nothing (return null) to keep UI clean
   B) Disabled 10 buttons
   C) 404 error
   D) Alert

**Q10. (Day 130)** Why add a timeout (e.g. AbortSignal.timeout(8000)) to external API calls?
   A) Prevents slow third-party APIs from hanging your server/lambda
   B) Makes CSS faster
   C) Compresses JSON
   D) Skips auth

**Q11. (Day 130)** Why include a mock/dev fallback for email or payment gateways?
   A) Allows safe local development and testing without charging real cards
   B) Disables security in prod
   C) Avoids Git
   D) Replaces DB

**Q12. (Day 130)** Where must Stripe/Razorpay/Gemini secret keys be used?
   A) Backend server only
   B) React components
   C) HTML meta tags
   D) URL query

**Q13. (Day 131)** What attribute is essential on an icon-only <button> for screen readers?
   A) title only
   B) aria-label
   C) data-icon
   D) placeholder

**Q14. (Day 131)** How do you prevent a wide data table from breaking mobile 375px layout?
   A) Wrap table in overflow-x-auto container
   B) Hide table on all screens
   C) Use font-size: 2px
   D) Remove headers

**Q15. (Day 131)** Why use skeleton loaders instead of blank screens while fetching?
   A) Reduces perceived wait time and prevents layout shift
   B) Skips API call
   C) Improves SQL
   D) Hashes JWT

**Q16. (Day 132)** What should a Sprint 2 Demo focus on?
   A) Working end-to-end user workflows in the live app
   B) Reading package.json line by line
   C) Showing empty folders
   D) Scrolling CSS

**Q17. (Day 132)** What is a key thing to check during peer code review?
   A) Security guards, error handling, code clarity, and no duplicated logic
   B) Only variable length
   C) Comment font
   D) Desktop wallpaper

**Q18. (Day 132)** What should happen to bugs found during Sprint 2 Demo?
   A) Ignore them
   B) Log and prioritize them into Sprint 3 backlog
   C) Delete the repo
   D) Blame CSS

