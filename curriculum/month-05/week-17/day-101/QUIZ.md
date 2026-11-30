# Quiz — Day 101: Testing React Components with React Testing Library

**Q1.** Which RTL query is most accessible and recommended first?
   A) getByTestId
   B) getByRole
   C) container.querySelector
   D) getByClass

**Q2.** Which RTL query variant waits asynchronously for an element to appear?
   A) getByText
   B) queryByText
   C) findByText
   D) allByText

**Q3.** Which query returns null instead of throwing when asserting an element is NOT present?
   A) getByText
   B) queryByText
   C) findByText
   D) expectByText

**Q4.** Why prefer userEvent.click() over fireEvent.click()?
   A) Simulates full real browser focus/pointer/keyboard interactions
   B) Shorter import
   C) Runs on DB
   D) Avoids JSX

**Q5.** What should React component tests avoid testing?
   A) User-visible text and interactions
   B) Private internal state variable names
   C) Form validation errors
   D) Disabled buttons

---
## Answer Key
- **Q1:** B (getByRole)
- **Q2:** C (findByText)
- **Q3:** B (queryByText)
- **Q4:** A (Simulates full real browser focus/pointer/keyboard interactions)
- **Q5:** B (Private internal state variable names)
