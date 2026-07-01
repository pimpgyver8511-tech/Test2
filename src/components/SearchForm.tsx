import { useState, type FormEvent } from "react";

interface SearchFormProps {
  initialValue?: string;
  title: string;
  helperText?: string;
  submitLabel?: string;
  onSearch: (query: string) => void;
  onCancel?: () => void;
}

export function SearchForm({
  initialValue = "",
  title,
  helperText,
  submitLabel = "Preis ermitteln",
  onSearch,
  onCancel,
}: SearchFormProps) {
  const [value, setValue] = useState(initialValue);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = value.trim();
    if (trimmed) onSearch(trimmed);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-sm flex-col items-center gap-3 rounded-2xl bg-white/95 p-6 shadow-xl"
    >
      <h2 className="font-display text-poke-blue-dark text-xl">{title}</h2>
      {helperText && <p className="text-center text-sm text-gray-600">{helperText}</p>}

      <input
        autoFocus
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="z. B. Glurak, Pikachu VMAX ..."
        className="w-full rounded-full border-2 border-poke-blue/40 px-4 py-2 text-center text-lg outline-none focus:border-poke-blue"
      />

      <div className="mt-1 flex w-full gap-3">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-full bg-gray-200 px-4 py-2 font-bold text-gray-700 transition hover:bg-gray-300"
          >
            Zurück
          </button>
        )}
        <button
          type="submit"
          disabled={!value.trim()}
          className="flex-1 rounded-full bg-poke-red px-4 py-2 font-bold text-white shadow-md transition hover:bg-poke-red-dark disabled:opacity-40"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
