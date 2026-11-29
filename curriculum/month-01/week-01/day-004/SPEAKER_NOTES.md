# SPEAKER NOTES — Day 4: HTML5 Forms, Inputs, Labels & Native Validation

### Slide 1–3: Title, Objectives & Agenda
- **What to say:** "Until today, our websites only *showed* information. Today we let users *send* information back to us using HTML5 forms."

### Slide 4–7: Revision, Intro & Paper Form Analogy
- **How to explain:** Use the Paper Job Application Form analogy—without `name="email"`, the receiver gets a list of answers with no labels!

### Slide 8–12: `GET` vs `POST`, Labels, Input Types & Security
- **Live Trick:** Temporarily change Demo 1 to `method="get"` and submit a dummy password so students see `?password=secret` in the URL bar—they will never forget why `POST` is mandatory!
- **Security Note:** Open DevTools Elements tab, delete `required` from an input, and submit—proving client validation is UX, not security.

### Slide 13–15: Live Demos 1, 2 & 3
- **What to demonstrate:** Remove `name` from an input to show it disappears from submission; then build the Registration and Portfolio Contact forms.

### Slide 16–18: Mistakes, Best Practices & Hands-On
- **Roaming Check:** Verify students' radio buttons share one `name` and every `<label for>` matches an `id`.

### Slide 19–20: Quiz, Summary & Homework
- **Transition:** "Tomorrow we add SEO meta tags, Open Graph social cards, multimedia, and run Chrome DevTools Lighthouse!"
