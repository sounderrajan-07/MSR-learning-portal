const role = 'mentor';
const bonus = 0 ?? 50;
switch (role) {
  case 'admin': console.log('Full Access'); break;
  case 'mentor': console.log('Review Access, Bonus:', bonus); break;
  default: console.log('Student Access');
}
