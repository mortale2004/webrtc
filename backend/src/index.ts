import { WebSocket, WebSocketServer } from "ws";

let receiver: WebSocket;
let sender: WebSocket;

const wss = new WebSocketServer({
  port: 8080,
});

wss.on("connection", (ws) => {
  ws.on("message", (raw: any) => {
    const message = JSON.parse(raw);
    if (message.type === "sender") {
      console.log("sender");
      sender = ws;
    } else if (message.type === "receiver") {
      console.log("receiver");
      receiver = ws;
    } else if (message.type === "createOffer") {
      console.log("create offer");
      if (!receiver) return;
      receiver.send(
        JSON.stringify({
          type: "createOffer",
          sdp: message.sdp,
        })
      );
    } else if (message.type === "createAnswer") {
      console.log("create answer");
      if (!sender) return;
      receiver.send(
        JSON.stringify({
          type: "createAnswer",
          sdp: message.sdp,
        })
      );
    } else if (message.type === "iceCandidate") {
      console.log("iceCandidate");

      if (ws === sender) {
        receiver?.send(JSON.stringify({ type: "iceCandidate", candidate: message.candidate }));
      } else {
        sender?.send(JSON.stringify({ type: "iceCandidate", candidate: message.candidate }));
      }
    }
  });
});
