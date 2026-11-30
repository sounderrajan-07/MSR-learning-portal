const rubric = { architecture: 20, security: 20, functionality: 25, uiux: 15, testingDocs: 20 };
const maxScore = Object.values(rubric).reduce((a, b) => a + b, 0);
console.log('Total Rubric Points:', maxScore);
