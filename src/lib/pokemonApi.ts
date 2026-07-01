import type { PokemonCard } from "./types";

const API_BASE = "https://api.pokemontcg.io/v2";

interface CardsResponse {
  data: PokemonCard[];
}

function escapeLucene(value: string): string {
  return value.replace(/["\\]/g, "");
}

async function fetchCards(query: string, pageSize = 20): Promise<PokemonCard[]> {
  const url = `${API_BASE}/cards?q=${encodeURIComponent(query)}&orderBy=-set.releaseDate&pageSize=${pageSize}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Pokémon TCG API antwortete mit Status ${res.status}`);
  }
  const json = (await res.json()) as CardsResponse;
  return json.data ?? [];
}

/**
 * Sucht Karten anhand eines (ggf. unscharfen) Namens, z.B. aus OCR-Text.
 * Versucht zuerst eine Prefix-Suche, danach eine Wildcard-Suche als Fallback.
 */
export async function searchCardsByName(rawName: string): Promise<PokemonCard[]> {
  const name = escapeLucene(rawName.trim());
  if (!name) return [];

  const prefixResults = await fetchCards(`name:"${name}*"`);
  if (prefixResults.length > 0) return prefixResults;

  const wildcardResults = await fetchCards(`name:*${name}*`);
  return wildcardResults;
}

export async function getCardById(id: string): Promise<PokemonCard | null> {
  const res = await fetch(`${API_BASE}/cards/${encodeURIComponent(id)}`);
  if (!res.ok) return null;
  const json = (await res.json()) as { data: PokemonCard };
  return json.data ?? null;
}
