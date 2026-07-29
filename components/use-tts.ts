"use client";

// Hook TTS compartido: OpenAI (/api/tts) primero, voz del navegador de respaldo.
// Lo consumen el asistente principal y el "escuchar artículo" del blog:
// reescribir este hook migra a todos a la vez. Pasa el locale para elegir voz/idioma.
import { useCallback, useEffect, useRef, useState } from "react";

type Lang = "es" | "en";

// Trocea por frase para soportar textos largos bajo el límite del endpoint.
function chunkText(text: string, max: number): string[] {
  const sentences = text.match(/[^.!?\n]+[.!?]*\s*/g) || [text];
  const out: string[] = [];
  let cur = "";
  for (const s of sentences) {
    if (cur && (cur + s).length > max) {
      out.push(cur.trim());
      cur = s;
    } else {
      cur += s;
    }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function playUrl(audio: HTMLAudioElement, url: string): Promise<void> {
  return new Promise((resolve) => {
    audio.src = url;
    audio.onended = () => resolve();
    audio.onerror = () => resolve();
    audio.onpause = () => resolve();
    audio.play().catch(() => resolve());
  });
}

export function useTTS(lang: Lang = "es") {
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const tokenRef = useRef(0);
  const browserVoiceRef = useRef<SpeechSynthesisVoice | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setSupported(true);
    if (!("speechSynthesis" in window)) return;
    const pick = () => {
      const voices = window.speechSynthesis.getVoices();
      if (!voices.length) return;
      const want =
        lang === "en"
          ? ["en-us", "en-gb", "en"]
          : ["es-co", "es-mx", "es-us", "es-419", "es-es", "es"];
      const inLang = voices.filter((v) =>
        want.some((code) => v.lang.toLowerCase().includes(code))
      );
      browserVoiceRef.current = inLang[0] || null;
    };
    pick();
    window.speechSynthesis.addEventListener("voiceschanged", pick);
    return () =>
      window.speechSynthesis.removeEventListener("voiceschanged", pick);
  }, [lang]);

  const stop = useCallback(() => {
    tokenRef.current++;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window)
      window.speechSynthesis.cancel();
    setSpeaking(false);
  }, []);

  const speakBrowser = useCallback(
    (text: string, token: number) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        if (token === tokenRef.current) setSpeaking(false);
        return;
      }
      const synth = window.speechSynthesis;
      const chunks = text.match(/[^.!?\n]+[.!?]?/g) || [text];
      let i = 0;
      const next = () => {
        if (token !== tokenRef.current) return;
        if (i >= chunks.length) {
          setSpeaking(false);
          return;
        }
        const u = new SpeechSynthesisUtterance(chunks[i].trim());
        if (browserVoiceRef.current) u.voice = browserVoiceRef.current;
        u.lang =
          browserVoiceRef.current?.lang || (lang === "en" ? "en-US" : "es-ES");
        u.rate = 1.02;
        u.onend = () => {
          i++;
          next();
        };
        u.onerror = () => setSpeaking(false);
        synth.speak(u);
      };
      next();
    },
    [lang]
  );

  const speak = useCallback(
    async (raw: string) => {
      const text = raw.replace(/\*\*/g, "").trim();
      if (!text) return;
      stop();
      const token = ++tokenRef.current;
      setSpeaking(true);
      const chunks = chunkText(text, 600);
      const audio = new Audio();
      audioRef.current = audio;
      try {
        for (let idx = 0; idx < chunks.length; idx++) {
          if (token !== tokenRef.current) return;
          let res: Response;
          try {
            res = await fetch("/api/tts", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ text: chunks[idx], lang }),
            });
          } catch {
            if (idx === 0) return speakBrowser(text, token);
            break;
          }
          if (token !== tokenRef.current) return;
          if (res.status !== 200) {
            if (idx === 0) return speakBrowser(text, token);
            break;
          }
          const url = URL.createObjectURL(await res.blob());
          if (token !== tokenRef.current) {
            URL.revokeObjectURL(url);
            return;
          }
          await playUrl(audio, url);
          URL.revokeObjectURL(url);
        }
        if (token === tokenRef.current) setSpeaking(false);
      } catch {
        if (token === tokenRef.current) speakBrowser(text, token);
      }
    },
    [lang, stop, speakBrowser]
  );

  return { supported, speaking, speak, stop };
}
