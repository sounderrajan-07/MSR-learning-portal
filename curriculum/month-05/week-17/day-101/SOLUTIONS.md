# Solutions — Day 101: Testing React Components with React Testing Library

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
