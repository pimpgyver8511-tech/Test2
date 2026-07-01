import { Pokeball } from "./Pokeball";

export function Header() {
  return (
    <header className="flex items-center justify-center gap-3 py-6">
      <Pokeball className="h-9 w-9 drop-shadow-md" />
      <h1 className="font-display text-outline text-3xl text-poke-yellow sm:text-4xl">
        PokéValue Scanner
      </h1>
    </header>
  );
}
