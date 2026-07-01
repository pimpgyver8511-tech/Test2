interface PokeballProps {
  className?: string;
  spinning?: boolean;
}

export function Pokeball({ className = "", spinning = false }: PokeballProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={`${className} ${spinning ? "pokeball-spin" : ""}`}
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="46" fill="#fff" stroke="#1c1c1c" strokeWidth="4" />
      <path
        d="M4 50a46 46 0 0 1 92 0Z"
        fill="var(--color-poke-red, #ee1515)"
        stroke="#1c1c1c"
        strokeWidth="4"
      />
      <rect x="4" y="47" width="92" height="6" fill="#1c1c1c" />
      <circle cx="50" cy="50" r="15" fill="#fff" stroke="#1c1c1c" strokeWidth="4" />
      <circle cx="50" cy="50" r="7" fill="#fff" stroke="#1c1c1c" strokeWidth="3" />
    </svg>
  );
}
