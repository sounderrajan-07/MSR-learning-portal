# Trainer Notes — Day 101: Testing React Components with React Testing Library

**Schedule:** Month 5 • Week 17 • Day 101 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Test React UI behavior from the user perspective with React Testing Library (render, screen.getByRole, userEvent, waitFor), avoiding brittle implementation-detail tests.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Query elements the way users find them: getByRole, getByLabelText, getByText.
- Use @testing-library/user-event to simulate realistic typing and clicking.
- Use findBy* or waitFor() when asserting async UI updates after mocked API calls.
- Mock network calls at the boundary (MSW or vi.mock) rather than testing real external APIs.

## Live Demo Code
### Program 1: RTL Button Click Test
```jsx
// render(<Counter />);
// await userEvent.click(screen.getByRole('button', { name: /clicks/i }));
// expect(screen.getByText(/clicks: 1/i)).toBeInTheDocument();
```
- **Expected Output:** `Verifies rendered text updates after simulated user click.`
- **Explanation:** Tests observable behavior rather than internal state.

### Program 2: Async Loading -> Data Assertion
```jsx
// expect(await screen.findByText('MERN Stack')).toBeInTheDocument();
```
- **Expected Output:** `Waits for async course title to appear in DOM.`
- **Explanation:** findBy* combines getBy* with waitFor automatically.
