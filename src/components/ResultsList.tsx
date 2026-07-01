import type { PokemonCard } from "../lib/types";

interface ResultsListProps {
  cards: PokemonCard[];
  onSelect: (card: PokemonCard) => void;
  onBack: () => void;
}

export function ResultsList({ cards, onSelect, onBack }: ResultsListProps) {
  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-5">
      <h2 className="font-display text-outline text-2xl text-poke-yellow">
        Welche Karte ist es?
      </h2>
      <p className="text-sm text-white/85">{cards.length} Treffer gefunden – tippe deine Karte an</p>

      <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <button
            key={card.id}
            type="button"
            onClick={() => onSelect(card)}
            className="flex flex-col items-center gap-2 rounded-2xl bg-white/95 p-3 text-center shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
          >
            <img
              src={card.images.small}
              alt={card.name}
              className="h-40 w-auto rounded-lg"
              loading="lazy"
            />
            <span className="text-sm font-bold text-poke-blue-dark">{card.name}</span>
            <span className="text-xs text-gray-500">
              {card.set.name} · #{card.number}
            </span>
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onBack}
        className="mt-2 rounded-full bg-white/90 px-6 py-2 font-bold text-poke-blue-dark shadow-md transition hover:bg-white"
      >
        Neue Suche
      </button>
    </div>
  );
}
