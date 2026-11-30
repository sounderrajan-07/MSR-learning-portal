# Teaching Script — Day 101: Testing React Components with React Testing Library

## Opening Hook (5 min)
"Today on Day 101, we master **Testing React Components with React Testing Library** — Test React UI behavior from the user perspective with React Testing Library (render, screen.getByRole, userEvent, waitFor), avoiding brittle implementation-detail tests."

## Concept Walkthrough
- Query elements the way users find them: getByRole, getByLabelText, getByText.
- Use @testing-library/user-event to simulate realistic typing and clicking.
- Use findBy* or waitFor() when asserting async UI updates after mocked API calls.
- Mock network calls at the boundary (MSW or vi.mock) rather than testing real external APIs.

## Live Coding Walkthrough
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
