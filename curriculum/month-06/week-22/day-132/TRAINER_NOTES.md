# Trainer Notes — Day 132: Sprint 2 Demo & Peer Code Review

**Schedule:** Month 6 • Week 22 • Day 132 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Demonstrate the end-to-end Capstone Sprint 2 UI + API workflows, conduct structured peer code reviews (readability, duplication, security, edge cases), and log Sprint 3 backlog.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Demo real user journeys end-to-end rather than showing static code files.
- Review PRs for security gaps, duplicated logic, missing loading/error states, and naming clarity.
- Convert any discovered bugs into prioritized Sprint 3 tasks.
- Keep feedback constructive, specific, and actionable.

## Live Demo Code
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
