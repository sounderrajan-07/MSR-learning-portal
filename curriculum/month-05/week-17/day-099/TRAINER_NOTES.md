# Trainer Notes — Day 99: Real-Time Web with Socket.io (Rooms, Events, Chat/Alerts)

**Schedule:** Month 5 • Week 17 • Day 99 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Enable bi-directional real-time communication with Socket.io: connection lifecycle, emit/on events, rooms (socket.join(roomId)), broadcasting, and JWT socket handshake auth.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Socket.io provides persistent bidirectional events with automatic reconnection and fallbacks.
- Use socket.join(room) and io.to(room).emit(...) to scope messages to specific chats/courses.
- Authenticate Socket.io connections via io.use() handshake token verification.
- Clean up socket listeners on React component unmount (return () => socket.off(...)).

## Live Demo Code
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
