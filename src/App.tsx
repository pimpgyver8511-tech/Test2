import { useState } from "react";
import { Header } from "./components/Header";
import { CameraScanner } from "./components/CameraScanner";
import { SearchForm } from "./components/SearchForm";
import { ResultsList } from "./components/ResultsList";
import { CardValueDetail } from "./components/CardValueDetail";
import { Loader } from "./components/Loader";
import { Pokeball } from "./components/Pokeball";
import { recognizeCardName } from "./lib/ocr";
import { searchCardsByName } from "./lib/pokemonApi";
import type { PokemonCard } from "./lib/types";

type Screen =
  | "home"
  | "camera"
  | "recognizing"
  | "confirm"
  | "searching"
  | "results"
  | "detail"
  | "not-found";

function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [ocrGuess, setOcrGuess] = useState("");
  const [searchResults, setSearchResults] = useState<PokemonCard[]>([]);
  const [selectedCard, setSelectedCard] = useState<PokemonCard | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastQuery, setLastQuery] = useState("");

  function resetToHome() {
    setScreen("home");
    setCapturedImage(null);
    setOcrGuess("");
    setSearchResults([]);
    setSelectedCard(null);
    setErrorMessage(null);
  }

  async function handleCapture(dataUrl: string) {
    setCapturedImage(dataUrl);
    setScreen("recognizing");
    try {
      const { guess } = await recognizeCardName(dataUrl);
      setOcrGuess(guess);
      setScreen("confirm");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Texterkennung ist fehlgeschlagen.");
      setOcrGuess("");
      setScreen("confirm");
    }
  }

  async function runSearch(query: string) {
    setLastQuery(query);
    setScreen("searching");
    setErrorMessage(null);
    try {
      const results = await searchCardsByName(query);
      if (results.length === 0) {
        setScreen("not-found");
      } else if (results.length === 1) {
        setSelectedCard(results[0]);
        setScreen("detail");
      } else {
        setSearchResults(results);
        setScreen("results");
      }
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Die Preissuche ist fehlgeschlagen.");
      setScreen("not-found");
    }
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-4xl flex-col items-center px-4 pb-10">
      <Header />

      <main className="flex w-full flex-1 flex-col items-center justify-center gap-6">
        {screen === "home" && (
          <div className="flex w-full max-w-sm flex-col items-center gap-5 rounded-2xl bg-white/10 p-6 text-center backdrop-blur-sm">
            <Pokeball className="h-16 w-16" />
            <p className="text-white/90">
              Scanne deine Pokémon-Karte oder suche manuell nach ihrem Namen, um den
              aktuellen Marktwert auf Basis von Cardmarket zu sehen.
            </p>
            <button
              type="button"
              onClick={() => setScreen("camera")}
              className="w-full rounded-full bg-poke-red px-6 py-3 font-display text-lg text-white shadow-lg transition hover:bg-poke-red-dark"
            >
              📷 Karte scannen
            </button>
            <span className="text-sm text-white/70">oder</span>
            <SearchForm title="Manuell suchen" submitLabel="Preis suchen" onSearch={runSearch} />
          </div>
        )}

        {screen === "camera" && <CameraScanner onCapture={handleCapture} onCancel={resetToHome} />}

        {screen === "recognizing" && (
          <div className="flex flex-col items-center gap-4">
            {capturedImage && (
              <img
                src={capturedImage}
                alt="Aufgenommene Karte"
                className="h-56 w-auto rounded-xl border-4 border-poke-yellow shadow-xl"
              />
            )}
            <Loader label="Karte wird erkannt..." />
          </div>
        )}

        {screen === "confirm" && (
          <SearchForm
            title="Kartennamen bestätigen"
            helperText={
              ocrGuess
                ? "So haben wir deine Karte erkannt. Passe den Namen bei Bedarf an."
                : "Wir konnten den Namen nicht sicher erkennen. Bitte gib ihn manuell ein."
            }
            initialValue={ocrGuess}
            submitLabel="Preis suchen"
            onSearch={runSearch}
            onCancel={resetToHome}
          />
        )}

        {screen === "searching" && <Loader label="Preise werden von Cardmarket geladen..." />}

        {screen === "results" && (
          <ResultsList
            cards={searchResults}
            onSelect={(card) => {
              setSelectedCard(card);
              setScreen("detail");
            }}
            onBack={resetToHome}
          />
        )}

        {screen === "detail" && selectedCard && (
          <CardValueDetail card={selectedCard} onBack={resetToHome} />
        )}

        {screen === "not-found" && (
          <div className="flex w-full max-w-sm flex-col items-center gap-4 rounded-2xl bg-white/95 p-6 text-center shadow-xl">
            <p className="font-display text-poke-blue-dark text-xl">Keine Karte gefunden</p>
            <p className="text-sm text-gray-600">
              {errorMessage ?? `Für "${lastQuery}" wurden keine Treffer gefunden.`}
            </p>
            <SearchForm title="Erneut versuchen" initialValue={lastQuery} onSearch={runSearch} onCancel={resetToHome} />
          </div>
        )}
      </main>

      <footer className="pt-6 text-center text-xs text-white/60">
        Preisdaten via Pokémon TCG API, Quelle Cardmarket.com. Kein offizielles Cardmarket-Produkt.
      </footer>
    </div>
  );
}

export default App;
