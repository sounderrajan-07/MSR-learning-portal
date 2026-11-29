# TEACHING SCRIPT — Day 8: The CSS Box Model, Display & Positioning

## 1. Opening & Day 7 Revision (00–15 min)
- Review Day 7 Specificity (`Inline > ID > Class > Element`).
- Ask: *"Yesterday our Portfolio cards had text pressed right against the border. How do we add cushion inside and space outside?"*

## 2. Concept Delivery (15–55 min)
- **Analogy:** Framed Painting (Content = art, Padding = mat, Border = frame, Margin = wall space between frames).
- Show why `box-sizing: border-box` is mandatory at the top of every CSS file.
- Contrast `block`, `inline`, `inline-block`, and `relative`/`absolute`/`sticky`/`fixed`.

## 3. Live Coding & DevTools Box Model (55–105 min)
- Demo 1: Show `content-box` vs `border-box` in DevTools **Computed** tab.
- Demo 2: Sticky navbar + `relative` card with `absolute` `"NEW"` badge (show what happens if `relative` is removed from parent!).
- Demo 3: Upgrade Portfolio v1 → v2 with `.container` (`max-width: 960px; margin: 0 auto`), padded cards, and sticky header.

## 4. Practice & Closing (105–165 min)
- Guide `EXERCISES.md`, run `QUIZ.md`, and assign `HOMEWORK.md`.
