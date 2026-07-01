import { useEffect, useRef, useState } from "react";

interface CameraScannerProps {
  onCapture: (dataUrl: string) => void;
  onCancel: () => void;
}

export function CameraScanner({ onCapture, onCancel }: CameraScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function start() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: "environment" },
            width: { ideal: 1280 },
            height: { ideal: 1280 },
          },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
        setReady(true);
      } catch (err) {
        setError(
          err instanceof Error
            ? `Kamerazugriff nicht möglich: ${err.message}`
            : "Kamerazugriff nicht möglich."
        );
      }
    }

    start();

    return () => {
      cancelled = true;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
  }, []);

  function capture() {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    onCapture(canvas.toDataURL("image/jpeg", 0.92));
  }

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative w-full max-w-sm overflow-hidden rounded-3xl border-[6px] border-poke-yellow bg-black shadow-2xl">
        <div className="aspect-[3/4] w-full">
          <video
            ref={videoRef}
            playsInline
            muted
            className="h-full w-full object-cover"
          />
        </div>

        {/* Viewfinder frame overlay, shaped like a trading card */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6">
          <div className="aspect-[63/88] h-[85%] rounded-xl border-4 border-dashed border-poke-yellow/90" />
        </div>

        {!ready && !error && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-poke-yellow">
            <span className="pokeball-spin text-4xl">⚪</span>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/85 px-6 text-center text-white">
            <p className="font-display text-lg text-poke-yellow">Kein Kamerazugriff</p>
            <p className="text-sm text-white/90">{error}</p>
          </div>
        )}
      </div>

      <div className="flex items-center gap-6">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full bg-white/90 px-5 py-2 font-bold text-poke-blue-dark shadow-md transition hover:bg-white"
        >
          Abbrechen
        </button>

        <button
          type="button"
          onClick={capture}
          disabled={!ready}
          aria-label="Foto aufnehmen"
          className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-poke-blue-dark bg-poke-red shadow-xl transition disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
        >
          <span className="h-14 w-14 rounded-full border-4 border-white bg-poke-red" />
        </button>

        <div className="w-[76px]" aria-hidden />
      </div>

      <p className="max-w-xs text-center text-sm text-white/85">
        Positioniere die Karte im gestrichelten Rahmen und halte sie ruhig und gut beleuchtet.
      </p>
    </div>
  );
}
