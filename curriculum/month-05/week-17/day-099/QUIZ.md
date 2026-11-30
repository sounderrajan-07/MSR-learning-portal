# Quiz — Day 99: Real-Time Web with Socket.io (Rooms, Events, Chat/Alerts)

**Q1.** How do you send a Socket.io event only to users in room "batch-1"?
   A) io.emit()
   B) io.to("batch-1").emit()
   C) socket.broadcastAll()
   D) res.send()

**Q2.** Why call socket.off() in React useEffect cleanup?
   A) Prevents duplicate handlers and memory leaks on remount
   B) Closes MongoDB
   C) Clears cookies
   D) Stops Vite

**Q3.** Where should JWT verification happen for Socket.io connections?
   A) In CSS
   B) In io.use() handshake middleware
   C) In localStorage
   D) Never

**Q4.** What is the difference between socket.emit and io.emit?
   A) socket.emit sends to that single socket; io.emit broadcasts to all connected sockets
   B) No difference
   C) io.emit is client-only
   D) socket.emit is HTTP

**Q5.** What problem do WebSockets solve compared to HTTP polling?
   A) Eliminates repeated polling overhead with instant server push
   B) Replaces HTML
   C) Compresses PNGs
   D) Encrypts passwords

---
## Answer Key
- **Q1:** B (io.to("batch-1").emit())
- **Q2:** A (Prevents duplicate handlers and memory leaks on remount)
- **Q3:** B (In io.use() handshake middleware)
- **Q4:** A (socket.emit sends to that single socket; io.emit broadcasts to all connected sockets)
- **Q5:** A (Eliminates repeated polling overhead with instant server push)
