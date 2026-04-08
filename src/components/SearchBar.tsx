import { useState } from "react";
import { Search } from "lucide-react";

const LANGUAGES = [
  { value: "", label: "Toutes" },
  { value: "fr", label: "Français" },
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "pt", label: "Português" },
  { value: "de", label: "Deutsch" },
  { value: "it", label: "Italiano" },
  { value: "ja", label: "日本語" },
  { value: "ko", label: "한국어" },
];

export interface SearchFilters {
  query: string;
  language: string;
  minSubscribers: number | undefined;
  maxSubscribers: number | undefined;
  minVideosPerMonth: number | undefined;
}

interface SearchBarProps {
  onSearch: (filters: SearchFilters) => void;
  loading: boolean;
}

export function SearchBar({ onSearch, loading }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("");
  const [minSub, setMinSub] = useState("");
  const [maxSub, setMaxSub] = useState("");
  const [minVids, setMinVids] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch({
      query: query.trim(),
      language,
      minSubscribers: minSub ? parseInt(minSub, 10) : undefined,
      maxSubscribers: maxSub ? parseInt(maxSub, 10) : undefined,
      minVideosPerMonth: minVids ? parseFloat(minVids) : undefined,
    });
  };

  return (
    <section className="w-full bg-night px-4 py-16 md:py-20">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-10 text-center font-heading text-3xl font-bold tracking-[-0.02em] text-ivory md:text-4xl">
          Rechercher des chaînes
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Main search row */}
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="mb-1.5 block font-sans text-sm text-ivory/70">
                Mot-clé ou niche
              </label>
              <input
                type="text"
                placeholder="fitness, gaming, cuisine..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="h-11 w-full rounded-sm border border-auburn bg-ivory px-3 font-sans text-sm text-night placeholder:text-night/40 focus:outline-none focus:ring-2 focus:ring-auburn"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={loading || !query.trim()}
                className="flex h-11 items-center gap-2 rounded-sm bg-auburn px-6 font-heading text-sm font-bold text-ivory transition-colors hover:bg-auburn/90 disabled:opacity-50"
              >
                <Search className="h-4 w-4" />
                {loading ? "Recherche..." : "Rechercher"}
              </button>
            </div>
          </div>

          {/* Filters row */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div>
              <label className="mb-1.5 block font-sans text-sm text-ivory/70">
                Langue
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="h-11 w-full rounded-sm border border-auburn bg-ivory px-3 font-sans text-sm text-night focus:outline-none focus:ring-2 focus:ring-auburn"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.value || "all"} value={lang.value}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block font-sans text-sm text-ivory/70">
                Abonnés min
              </label>
              <input
                type="number"
                placeholder="10 000"
                value={minSub}
                onChange={(e) => setMinSub(e.target.value)}
                min={0}
                className="h-11 w-full rounded-sm border border-auburn bg-ivory px-3 font-sans text-sm text-night placeholder:text-night/40 focus:outline-none focus:ring-2 focus:ring-auburn"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-sans text-sm text-ivory/70">
                Abonnés max
              </label>
              <input
                type="number"
                placeholder="500 000"
                value={maxSub}
                onChange={(e) => setMaxSub(e.target.value)}
                min={0}
                className="h-11 w-full rounded-sm border border-auburn bg-ivory px-3 font-sans text-sm text-night placeholder:text-night/40 focus:outline-none focus:ring-2 focus:ring-auburn"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-sans text-sm text-ivory/70">
                Vidéos min/mois
              </label>
              <input
                type="number"
                placeholder="4"
                value={minVids}
                onChange={(e) => setMinVids(e.target.value)}
                min={0}
                step={0.1}
                className="h-11 w-full rounded-sm border border-auburn bg-ivory px-3 font-sans text-sm text-night placeholder:text-night/40 focus:outline-none focus:ring-2 focus:ring-auburn"
              />
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
