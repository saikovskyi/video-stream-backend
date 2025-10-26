import React, { useRef } from "react";
import "./styles.css";
import { useCamera } from "./hooks/useCamera";
import { useWebSocket } from "./hooks/useWebSocket";
import { sendFrame } from "./utils/sendFrame";
import { drawFaces } from "./utils/drawFaces";

function App() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useCamera(videoRef);

  const ws = useWebSocket("ws://localhost:8000/ws", (faces) => {
    drawFaces(canvasRef, faces);
  });

  return (
    <div className="App">
      <div className="video-container">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          width="640"
          height="480"
          onPlay={() => setInterval(() => sendFrame(videoRef, ws), 200)}
        />
        <canvas
          ref={canvasRef}
          width="640"
          height="480"
        />
      </div>
    </div>
  );
}

export default App;
