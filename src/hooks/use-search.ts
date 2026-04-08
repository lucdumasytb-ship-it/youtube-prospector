import { useState, useCallback } from "react";
import { searchChannels, type SearchParams } from "@/lib/youtube";
import type { Channel } from "@/types/channel";

interface SearchState {
  channels: Channel[];
  loading: boolean;
  error: string | null;
  nextPageToken?: string;
}

export function useSearch() {
  const [state, setState] = useState<SearchState>({
    channels: [],
    loading: false,
    error: null,
  });

  const search = useCallback(
    async (params: Omit<SearchParams, "pageToken">) => {
      setState({ channels: [], loading: true, error: null });
      try {
        const result = await searchChannels(params);
        setState({
          channels: result.channels,
          loading: false,
          error: null,
          nextPageToken: result.nextPageToken,
        });
      } catch (e) {
        setState({
          channels: [],
          loading: false,
          error: e instanceof Error ? e.message : "Erreur inconnue",
        });
      }
    },
    [],
  );

  const loadMore = useCallback(
    async (params: Omit<SearchParams, "pageToken">) => {
      if (!state.nextPageToken) return;
      setState((prev) => ({ ...prev, loading: true }));
      try {
        const result = await searchChannels({
          ...params,
          pageToken: state.nextPageToken,
        });
        setState((prev) => ({
          channels: [...prev.channels, ...result.channels],
          loading: false,
          error: null,
          nextPageToken: result.nextPageToken,
        }));
      } catch (e) {
        setState((prev) => ({
          ...prev,
          loading: false,
          error: e instanceof Error ? e.message : "Erreur inconnue",
        }));
      }
    },
    [state.nextPageToken],
  );

  return { ...state, search, loadMore };
}
