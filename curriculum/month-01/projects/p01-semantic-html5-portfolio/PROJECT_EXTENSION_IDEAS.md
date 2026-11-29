# PROJECT EXTENSION IDEAS (Bonus Features)

### Beginner Bonus Features (Week 1 Skills)
1. **4th Page (`pages/about.html`):** Add a dedicated *Education & Timeline* page with an `<ol>` of milestones and an `<aside>` of favorite learning resources.
2. **Audio Introduction:** Record a 20-second `.mp3` intro and embed it using `<audio controls preload="metadata">` inside `<figure>` + `<figcaption>`.
3. **Favicon:** Add `<link rel="icon" href="./assets/avatar.svg" type="image/svg+xml" />` in `<head>` so your custom icon appears on the browser tab.

### Intermediate Bonus Features (Unlocked in Month 1 Weeks 2–4)
1. **CSS3 & Tailwind Styling (`P01` Week 2):** Attach Tailwind CSS, add a responsive Flexbox/Grid project card layout, dark mode toggle, and hover transitions.
2. **Interactive Contact Confirmation (Week 4 DOM):** Intercept form submit with JavaScript to show an inline confirmation banner and save draft inquiries in `localStorage`.

### Advanced Bonus Features (Unlocked in Months 2–5)
1. **React Component Migration (Month 2):** Convert `Header`, `ProjectCard`, and `ContactForm` into reusable React components with React Router.
2. **Real Backend Contact API (Months 3–4):** Connect `pages/contact.html` (`POST /api/v1/contact`) to an Express + MongoDB + Nodemailer server so inquiries are stored in Atlas and emailed to you.
