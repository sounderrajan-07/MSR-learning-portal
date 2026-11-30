const getHomeByRole = (role) => (role === 'admin' ? '/admin/dashboard' : '/student/dashboard');
console.log(getHomeByRole('admin'), getHomeByRole('student'));
