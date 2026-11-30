// io.on('connection', (socket) => {
//   socket.on('join_course', (courseId) => socket.join(`course:${courseId}`));
//   socket.on('send_msg', ({ courseId, text }) => {
//     io.to(`course:${courseId}`).emit('new_msg', { text, at: Date.now() });
//   });
// });
console.log('Socket.io room broadcast pattern');
