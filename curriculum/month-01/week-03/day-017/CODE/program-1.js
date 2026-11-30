const student = { name: 'Priya', xp: 250, skills: ['HTML', 'CSS'] };
student.skills.push('JavaScript');
console.log(student.name, 'Skills:', student.skills.join(', '));
console.log('Keys:', Object.keys(student));
