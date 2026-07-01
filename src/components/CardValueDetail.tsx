import type { PokemonCard } from "../lib/types";

interface CardValueDetailProps {
  card: PokemonCard;
  onBack: () => void;
}

function formatEUR(value: number | undefined): string {
  if (value === undefined || value === null || Number.isNaN(value)) return "–";
  return new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(value);
}

export function CardValueDetail({ card, onBack }: CardValueDetailProps) {
  const prices = card.cardmarket?.prices;
  const heroValue = prices?.trendPrice ?? prices?.averageSellPrice ?? prices?.lowPrice;
  const hasReverseHolo = !!prices?.reverseHoloTrend;

  return (
    <div className="flex w-full max-w-3xl flex-col items-center gap-6">
      <div className="grid w-full gap-6 sm:grid-cols-[220px_1fr]">
        <div className="card-shine mx-auto overflow-hidden rounded-2xl border-4 border-poke-gold shadow-2xl">
          <img src={card.images.large ?? card.images.small} alt={card.name} className="w-full" />
        </div>

        <div className="flex flex-col gap-4 rounded-2xl bg-white/95 p-5 shadow-xl">
          <div>
            <h2 className="font-display text-poke-blue-dark text-2xl">{card.name}</h2>
            <p className="text-sm text-gray-600">
              {card.set.name} · #{card.number} {card.rarity ? `· ${card.rarity}` : ""}
            </p>
          </div>

          <div className="rounded-xl bg-poke-yellow/25 p-4 text-center">
            <p className="text-xs font-bold uppercase tracking-wide text-poke-blue-dark">
              Geschätzter Marktwert
            </p>
            <p className="font-display text-4xl text-poke-red-dark">{formatEUR(heroValue)}</p>
            <p className="text-[11px] text-gray-500">
              Quelle: Cardmarket
              {card.cardmarket?.updatedAt ? ` · Stand ${card.cardmarket.updatedAt}` : ""}
            </p>
          </div>

          {prices ? (
            <div className="grid grid-cols-2 gap-3 text-sm">
              <PriceStat label="Niedrigster Preis" value={formatEUR(prices.lowPrice)} />
              <PriceStat label="Ø Verkaufspreis" value={formatEUR(prices.averageSellPrice)} />
              <PriceStat label="Ø letzte 7 Tage" value={formatEUR(prices.avg7)} />
              <PriceStat label="Ø letzte 30 Tage" value={formatEUR(prices.avg30)} />
              {hasReverseHolo && (
                <PriceStat label="Reverse Holo Trend" value={formatEUR(prices.reverseHoloTrend)} />
              )}
            </div>
          ) : (
            <p className="text-sm text-gray-500">
              Für diese Karte liegen aktuell keine Cardmarket-Preisdaten vor.
            </p>
          )}

          {card.cardmarket?.url && (
            <a
              href={card.cardmarket.url}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-1 rounded-full bg-poke-blue px-4 py-2 text-center font-bold text-white shadow-md transition hover:bg-poke-blue-dark"
            >
              Auf Cardmarket ansehen ↗
            </a>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={onBack}
        className="rounded-full bg-white/90 px-6 py-2 font-bold text-poke-blue-dark shadow-md transition hover:bg-white"
      >
        Nächste Karte scannen
      </button>
    </div>
  );
}

function PriceStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-gray-50 p-2 text-center">
      <p className="text-[11px] uppercase tracking-wide text-gray-500">{label}</p>
      <p className="font-bold text-poke-blue-dark">{value}</p>
    </div>
  );
}
