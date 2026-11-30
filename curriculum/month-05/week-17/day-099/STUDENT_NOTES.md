# Day 99: Real-Time Web with Socket.io (Rooms, Events, Chat/Alerts)

**Schedule:** Month 5 • Week 17 • Day 99 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Enable bi-directional real-time communication with Socket.io: connection lifecycle, emit/on events, rooms (socket.join(roomId)), broadcasting, and JWT socket handshake auth.

## 2. Key Takeaways
- Socket.io provides persistent bidirectional events with automatic reconnection and fallbacks.
- Use socket.join(room) and io.to(room).emit(...) to scope messages to specific chats/courses.
- Authenticate Socket.io connections via io.use() handshake token verification.
- Clean up socket listeners on React component unmount (return () => socket.off(...)).

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Real-Time Web with Socket.io
- **HTTP vs WebSockets:** HTTP-இல் Client கேட்டால் மட்டுமே Server பதில் தரும். WebSocket/Socket.io-இல் Server நேரடியாக Client-க்கு live updates (Chat, Notifications) அனுப்பும்!
- **Rooms:** `socket.join('course-101')` மற்றும் `io.to('course-101').emit('new_doubt', data)` மூலம் குறிப்பிட்ட குழுவிற்கு மட்டும் அனுப்பலாம்.
