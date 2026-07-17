import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export const connectSocket = (
  userId: number
): Socket => {

  // Reuse existing connection
  if (socket && socket.connected) {
    return socket;
  }

  socket = io(
    process.env.NEXT_PUBLIC_SOCKET_URL ||
      "http://localhost:5000",
    {
      query: {
        userId: String(userId),
      },
      transports: ["websocket"],
      autoConnect: true,
    }
  );

  socket.on("connect", () => {
    console.log(
      "✅ Socket Connected:",
      socket?.id
    );
  });

  socket.on("disconnect", () => {
    console.log(
      "❌ Socket Disconnected"
    );
  });

  socket.on("connect_error", (error) => {
    console.error(
      "Socket Error:",
      error
    );
  });

  return socket;
};

export const getSocket = (): Socket | null => {
  return socket;
};

export const disconnectSocket = (): void => {

  if (socket) {

    socket.disconnect();

    socket = null;

  }

};