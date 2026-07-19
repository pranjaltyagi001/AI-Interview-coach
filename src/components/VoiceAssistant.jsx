import { useEffect, useState, useRef } from 'react';

function supportsRecognition() {
  return (typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition));
}

export default function VoiceAssistant({ onResult }) {
  const [listening, setListening] = useState(false);
  const [available, setAvailable] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setAvailable(false);
      return;
    }
    setAvailable(true);
    const r = new SR();
    r.lang = 'en-US';
    r.interimResults = false;
    r.maxAlternatives = 1;

    r.onresult = (ev) => {
      const text = Array.from(ev.results).map(r => r[0].transcript).join(' ');
      if (onResult) onResult(text);
    };

    r.onend = () => {
      setListening(false);
    };

    recognitionRef.current = r;
  }, [onResult]);

  function toggle() {
    const r = recognitionRef.current;
    if (!r) return;
    if (listening) {
      r.stop();
      setListening(false);
    } else {
      try {
        r.start();
        setListening(true);
      } catch (err) {
        console.warn('speech start error', err);
      }
    }
  }

  function speak(text) {
    if (!text || typeof window === 'undefined') return;
    const s = window.speechSynthesis;
    if (!s) return;
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 1;
    u.pitch = 1;
    s.cancel();
    s.speak(u);
  }

  if (!available) {
    return null;
  }

  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <button className={"login-btn"} onClick={toggle} aria-pressed={listening}>
        {listening ? '⏹ Stop' : '🎙️ Speak'}
      </button>
      <button className="login-btn" onClick={() => speak('Use the microphone to speak your answer.')}>
        🔈 Hear tip
      </button>
    </div>
  );
}
