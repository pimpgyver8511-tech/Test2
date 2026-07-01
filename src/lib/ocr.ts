import { createWorker, type Worker } from "tesseract.js";

let workerPromise: Promise<Worker> | null = null;

function getWorker(): Promise<Worker> {
  if (!workerPromise) {
    workerPromise = createWorker("eng");
  }
  return workerPromise;
}

const NOISE_PREFIXES = /^(HP|BASIC|STAGE|LV\.?|POK[EÉ]MON|ITEM|TRAINER|ENERGY)\b/i;

function guessCardName(text: string): string {
  const lines = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const candidate = lines.find((line) => {
    const letters = line.replace(/[^a-zA-ZÀ-ÿ]/g, "");
    if (letters.length < 3) return false;
    if (letters.length / line.length < 0.55) return false;
    if (NOISE_PREFIXES.test(line)) return false;
    return true;
  });

  if (!candidate) return "";

  return candidate
    .replace(/[^a-zA-ZÀ-ÿ0-9' -]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export interface OcrResult {
  raw: string;
  guess: string;
}

/** Erkennt Text auf dem fotografierten Kartenausschnitt und leitet daraus einen wahrscheinlichen Kartennamen ab. */
export async function recognizeCardName(imageDataUrl: string): Promise<OcrResult> {
  const worker = await getWorker();
  const { data } = await worker.recognize(imageDataUrl);
  const raw = data.text ?? "";
  return { raw, guess: guessCardName(raw) };
}

export async function terminateOcrWorker(): Promise<void> {
  if (!workerPromise) return;
  const worker = await workerPromise;
  workerPromise = null;
  await worker.terminate();
}
