import { createServer } from "http";
import { Server } from "socket.io";
import type { ClientToServerEvents, ServerToClientEvents } from "@/types/socket";

const PORT = parseInt(process.env.SOCKET_PORT ?? "3001", 10);

const httpServer = createServer();
const io = new Server<ClientToServerEvents, ServerToClientEvents>(httpServer, {
  cors: {
    origin: process.env.NEXTAUTH_URL ?? "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true,
  },
  transports: ["websocket", "polling"],
});

io.use(async (socket, next) => {
  const token = socket.handshake.auth?.token;
  if (!token) {
    return next(new Error("Authentication required"));
  }
  // JWT validation will be wired in Sprint 3
  socket.data.userId = "pending";
  next();
});

io.on("connection", (socket) => {
  console.log(`Socket connected: ${socket.id}`);

  socket.on("queue:join", (payload) => {
    console.log("Queue join:", payload);
    socket.emit("queue:status", {
      position: 1,
      estimatedWait: 15,
      exerciseType: payload.exerciseType,
    });
  });

  socket.on("queue:leave", () => {
    console.log("Queue leave:", socket.id);
  });

  socket.on("disconnect", () => {
    console.log(`Socket disconnected: ${socket.id}`);
  });
});

httpServer.listen(PORT, () => {
  console.log(`FitArena Socket.io server running on port ${PORT}`);
});
