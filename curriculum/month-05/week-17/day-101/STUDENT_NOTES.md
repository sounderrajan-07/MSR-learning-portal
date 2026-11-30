# Day 101: Testing React Components with React Testing Library

**Schedule:** Month 5 • Week 17 • Day 101 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Test React UI behavior from the user perspective with React Testing Library (render, screen.getByRole, userEvent, waitFor), avoiding brittle implementation-detail tests.

## 2. Key Takeaways
- Query elements the way users find them: getByRole, getByLabelText, getByText.
- Use @testing-library/user-event to simulate realistic typing and clicking.
- Use findBy* or waitFor() when asserting async UI updates after mocked API calls.
- Mock network calls at the boundary (MSW or vi.mock) rather than testing real external APIs.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. React Testing Library (RTL)
- **User-Centric Testing:** Internal state names-ஐச் சோதிக்காமல், user பார்க்கும் text, button role (`screen.getByRole('button', { name: /sign in/i })`) மற்றும் click behavior-ஐச் சோதியுங்கள்!
