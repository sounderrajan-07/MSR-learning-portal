const toPublicUser = ({ id, name, email, role }) => ({ id, name, email, role });
console.log(toPublicUser({ id: '1', name: 'Asha', email: 'a@x.com', role: 'student', passwordHash: 'secret' }));
