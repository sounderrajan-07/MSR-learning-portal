function canAccessResource(user, resourceOwnerId) {
  return user.role === 'admin' || String(user._id) === String(resourceOwnerId);
}
console.log(canAccessResource({ _id: 'u1', role: 'student' }, 'u2'));
