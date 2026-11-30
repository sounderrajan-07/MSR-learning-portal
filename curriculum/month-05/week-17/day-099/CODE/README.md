# Day 99 Code Demos — Real-Time Web with Socket.io (Rooms, Events, Chat/Alerts)

### Program 1: Socket.io Room Join & Broadcast
```javascript
// io.on('connection', (socket) => {
//   socket.on('join_course', (courseId) => socket.join(`course:${courseId}`));
//   socket.on('send_msg', ({ courseId, text }) => {
//     io.to(`course:${courseId}`).emit('new_msg', { text, at: Date.now() });
//   });
// });
console.log('Socket.io room broadcast pattern');
```
- **Expected Output:** `Socket.io room broadcast pattern`
- **Explanation:** Scopes real-time chat messages to specific course rooms.

### Program 2: React Socket Listener Cleanup
```jsx
// useEffect(() => {
//   const onNotify = (n) => setAlerts(prev => [n, ...prev]);
//   socket.on('notification', onNotify);
//   return () => socket.off('notification', onNotify);
// }, []);
```
- **Expected Output:** `Prevents duplicate event listeners across React re-renders.`
- **Explanation:** Always pair socket.on with socket.off in useEffect cleanup.
