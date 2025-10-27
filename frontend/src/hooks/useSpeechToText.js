import { useEffect, useRef, useState } from "react";


export function useSpeechToText({ lang = "en-GB", interim = true } = {}) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [interimText, setInterimText] = useState("");
  const [finalText, setFinalText] = useState("");
  const recRef = useRef(null);

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    setSupported(true);

    const rec = new SR();
    recRef.current = rec;
    rec.continuous = false;
    rec.lang = lang;           // en-GB
    rec.interimResults = interim;
    rec.maxAlternatives = 1;

    rec.onresult = (e) => {
      let interimStr = "";
      let finalStr = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const txt = e.results[i][0].transcript;
        if (e.results[i].isFinal) finalStr += txt;
        else interimStr += txt;
      }
      if (interim) setInterimText(interimStr);
      if (finalStr) setFinalText(finalStr);
    };
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);

    return () => {
      try { rec.stop(); } catch {}
    };
  }, [lang, interim]);

  const start = () => {
    setInterimText("");
    setFinalText("");
    try { recRef.current?.start(); } catch {}
  };

  const stop = () => {
    try { recRef.current?.stop(); } catch {}
  };

  return { supported, listening, interimText, finalText, start, stop, setFinalText, setInterimText };
}
