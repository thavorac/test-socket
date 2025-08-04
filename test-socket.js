const { io } = require("socket.io-client");

const socket = io("http://api.codera.club", {
  path: "/notification_service/socket.io",
  transports: ["websocket"],
});

socket.on("connect", () => {
  console.log("✅ Connected to server with ID:", socket.id);
});

socket.on("connect_error", (err) => {
  console.error("❌ Connection error:", err.message);
});

socket.on("disconnect", () => {
  console.log("❌ Disconnected from server");
});

// Optionally, listen to custom events
socket.on("message", (msg) => {
  console.log("📨 Message from server:", msg);
});
