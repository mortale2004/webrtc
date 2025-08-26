import { useEffect } from "react";

const Receiver = () => {
  useEffect(() => {
    const socket = new WebSocket("http://localhost:8080");
    socket.onopen = () => {
      socket.send(JSON.stringify({ type: "receiver" }));

      const pc = new RTCPeerConnection();

      pc.onicecandidate = async (event) => {
        socket.send(JSON.stringify({ type: "iceCandidate", candidate: event.candidate }));
      };

      socket.onmessage = (message: any) => {
        const data = JSON.parse(message);
        if (data.type === "createOffer") {
          pc.setRemoteDescription(data.sdp);
        } else if (data.type) {
        }
      };
    };
  }, []);

  return <>Receiver</>;
};
export default Receiver;
