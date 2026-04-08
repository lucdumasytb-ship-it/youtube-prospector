import { useState, useCallback, useMemo } from "react";
import { Hero } from "@/components/Hero";
import { Header } from "@/components/Header";
import { ApiKeyDialog } from "@/components/ApiKeyDialog";
import { SearchBar, type SearchFilters } from "@/components/SearchBar";
import { ResultsGrid } from "@/components/ResultsGrid";
import { ExportButton } from "@/components/ExportButton";
import { useApiKey } from "@/hooks/use-api-key";
import { useSearch } from "@/hooks/use-search";

export default function App() {
  const { apiKey, setApiKey, clearApiKey } = useApiKey();
  const { channels, loading, error, nextPageToken, search, loadMore } =
    useSearch();
  const [dialogOpen, setDialogOpen] = useState(!apiKey);
  const [lastFilters, setLastFilters] = useState<SearchFilters | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const filteredChannels = useMemo(() => {
    if (!lastFilters?.minVideosPerMonth) return channels;
    return channels.filter(
      (ch) => ch.uploadsPerMonth >= lastFilters.minVideosPerMonth!,
    );
  }, [channels, lastFilters?.minVideosPerMonth]);

  const handleSearch = useCallback(
    (filters: SearchFilters) => {
      if (!apiKey) {
        setDialogOpen(true);
        return;
      }
      setLastFilters(filters);
      setHasSearched(true);
      search({
        query: filters.query,
        apiKey,
        language: filters.language === "all" ? "" : filters.language,
        minSubscribers: filters.minSubscribers,
        maxSubscribers: filters.maxSubscribers,
      });
    },
    [apiKey, search],
  );

  const handleLoadMore = useCallback(() => {
    if (!lastFilters || !apiKey) return;
    loadMore({
      query: lastFilters.query,
      apiKey,
      language: lastFilters.language === "all" ? "" : lastFilters.language,
      minSubscribers: lastFilters.minSubscribers,
      maxSubscribers: lastFilters.maxSubscribers,
    });
  }, [lastFilters, apiKey, loadMore]);

  return (
    <div className="min-h-screen bg-ivory">
      <Header onApiKeyClick={() => setDialogOpen(true)} hasApiKey={!!apiKey} />

      <ApiKeyDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        apiKey={apiKey}
        onSave={setApiKey}
        onClear={clearApiKey}
      />

      {/* Hero — only shown before first search */}
      {!hasSearched && <Hero />}

      {/* Search section — dark block */}
      <SearchBar onSearch={handleSearch} loading={loading} />

      {/* Results section */}
      {hasSearched && (
        <section className="mx-auto max-w-6xl space-y-6 px-4 py-12">
          {error && (
            <div className="border border-auburn/50 bg-auburn/5 p-4 font-sans text-sm text-auburn">
              {error}
            </div>
          )}

          <div className="flex items-center justify-between">
            {filteredChannels.length > 0 && (
              <p className="font-sans text-sm text-night/60">
                {filteredChannels.length} chaîne
                {filteredChannels.length > 1 ? "s" : ""} trouvée
                {filteredChannels.length > 1 ? "s" : ""}
              </p>
            )}
            <ExportButton channels={filteredChannels} />
          </div>

          <ResultsGrid channels={filteredChannels} />

          {nextPageToken && !loading && (
            <div className="flex justify-center">
              <button
                onClick={handleLoadMore}
                className="border border-night px-8 py-3 font-heading text-sm font-bold text-night transition-colors hover:border-auburn hover:text-auburn"
              >
                Charger plus
              </button>
            </div>
          )}

          {loading && channels.length > 0 && (
            <div className="flex justify-center py-4">
              <p className="font-sans text-sm text-night/40">Chargement...</p>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
