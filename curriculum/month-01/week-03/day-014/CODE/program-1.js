function getGrade(score) {
  if (score >= 90) return 'A+';
  if (score >= 75) return 'A';
  if (score >= 60) return 'B';
  return 'Needs Practice';
}
console.log(getGrade(82), getGrade(55));
