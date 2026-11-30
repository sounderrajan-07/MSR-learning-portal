# Teaching Script — Day 132: Sprint 2 Demo & Peer Code Review

## Opening Hook (5 min)
"Today on Day 132, we master **Sprint 2 Demo & Peer Code Review** — Demonstrate the end-to-end Capstone Sprint 2 UI + API workflows, conduct structured peer code reviews (readability, duplication, security, edge cases), and log Sprint 3 backlog."

## Concept Walkthrough
- Demo real user journeys end-to-end rather than showing static code files.
- Review PRs for security gaps, duplicated logic, missing loading/error states, and naming clarity.
- Convert any discovered bugs into prioritized Sprint 3 tasks.
- Keep feedback constructive, specific, and actionable.

## Live Coding Walkthrough
### Program 1: PR Code Review Checklist
```markdown
- [ ] Zero secrets or hardcoded localhost URLs
- [ ] Input validation on both client & server
- [ ] Loading, Error, and Empty states handled
- [ ] Mobile 375px & Keyboard navigation verified
```
- **Expected Output:** `Actionable peer review checklist.`
- **Explanation:** Ensures consistent engineering quality across the team.

### Program 2: Demo Script Timing
```javascript
const demo = { intro: '30s', userFlow: '90s', adminFlow: '45s', architecture: '30s' };
console.log('Total Demo ~3 min:', demo);
```
- **Expected Output:** `Structured 3-minute sprint demo outline.`
- **Explanation:** Keeps presentations crisp and engaging.
