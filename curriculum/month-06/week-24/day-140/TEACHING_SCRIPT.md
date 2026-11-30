# Teaching Script — Day 140: Technical Resume, Client Communication, Requirement Gathering & Estimation

## Opening Hook (5 min)
"Today on Day 140, we master **Technical Resume, Client Communication, Requirement Gathering & Estimation** — Craft an ATS-friendly 1-page technical resume using XYZ impact bullets, and master freelance/client engineering skills: requirement gathering, scope clarity, and realistic task estimation."

## Concept Walkthrough
- Keep technical resumes to 1 clean single-column page for ATS readability.
- Write action-oriented project bullets highlighting architecture, stack, and measurable outcomes.
- In client projects, document scope, milestones, and acceptance criteria before quoting timelines.
- Include a 20% buffer in estimates for testing, bug fixes, and deployment.

## Live Coding Walkthrough
### Program 1: XYZ Impact Resume Bullet Template
```markdown
- Engineered a multi-service MERN & PostgreSQL Learning Portal with JWT refresh rotation, RBAC, and automated PDF/PPTX generation, deployed on Vercel with CI checks.
```
- **Expected Output:** `Strong, specific engineering bullet point.`
- **Explanation:** Highlights concrete technical depth.

### Program 2: Milestone Estimation with 20% QA Buffer
```javascript
const devHours = 40;
const totalEstimate = Math.ceil(devHours * 1.2);
console.log('Quoted Hours (incl. 20% QA/Deploy buffer):', totalEstimate);
```
- **Expected Output:** `Quoted Hours (incl. 20% QA/Deploy buffer): 48`
- **Explanation:** Prevents underestimating testing and deployment time.
