import { useEffect, useState } from "react";

const Sender = () => {
  const [socket, setSocket] = useState<WebSocket>();

  useEffect(() => {
    const socket = new WebSocket("http://172.20.10.4:8080");
    socket.onopen = () => {
      socket.send(JSON.stringify({ type: "sender" }));
      setSocket(socket);
    };
  }, []);

  const onStartVideo = async () => {
    if (!socket) return;
    const ps = new RTCPeerConnection();

    ps.onnegotiationneeded = async () => {
      console.log("negotiation needed");
      const offer = await ps.createOffer();
      ps.setLocalDescription(offer);
      socket.send(JSON.stringify({ type: "createOffer", data: offer.sdp }));
    };

    ps.onicecandidate = async (event) => {
      socket.send(JSON.stringify({ type: "iceCandidate", candidate: event.candidate }));
    };

    socket.onmessage = (message: any) => {
      const data: any = JSON.parse(message);
      if (message.type === "createAnswer") {
        ps.setRemoteDescription(data.sdp);
      }
    };

    try {
      const track = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: true,
      });
      ps.addTrack(track.getTracks()[0]);
    } catch (error) {
      alert(error);
    }
  };

  return (
    <>
      <button onClick={onStartVideo}>Start Video</button>
    </>
  );
};
export default Sender;
