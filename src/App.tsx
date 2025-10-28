import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Dictaphone from "./components/Dictaphone";

function App() {
  const [TTS, setTTS] = useState(false);

  return (
    <>
      <div id="container">
        {!TTS && <Dictaphone></Dictaphone>}
        {TTS && <textarea id="stt-area">Enter Text Here</textarea>}
        <div className="card">
          <button className={TTS ? "" : "active"} onClick={() => setTTS(false)}>
            Speech to Text
          </button>
          <button className={TTS ? "active" : ""} onClick={() => setTTS(true)}>
            Text to speech
          </button>
          <p>TTS/SST Demo</p>
        </div>
        <p className="read-the-docs">
          Click on the Vite and React logos to learn more
        </p>
      </div>
    </>
  );
}

export default App;
