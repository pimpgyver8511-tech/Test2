import { Pokeball } from "./Pokeball";

interface LoaderProps {
  label: string;
}

export function Loader({ label }: LoaderProps) {
  return (
    <div className="flex flex-col items-center gap-4 py-10">
      <Pokeball className="h-14 w-14" spinning />
      <p className="font-display text-lg text-poke-yellow">{label}</p>
    </div>
  );
}
